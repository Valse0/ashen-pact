import { getDeckEligibleCards } from "../../cards/data/cards";
import type { CardDefinition } from "../../cards/data/cards";
import type { CardInstance, DuelState, PlayerId, PlayerState, TurnPhase } from "./types";
import { seededRandom, type RandomSource } from "./random";

export const PHASES: readonly TurnPhase[] = ["Draw", "AP", "Upkeep", "Main 1", "Battle", "Main 2", "End"];
export const STARTING_HP = 3000;
export const DECK_SIZE = 20;
export const OPENING_HAND = 5;
export const MAX_HAND = 7;
export const AP_CAP = 1500;
const BASE_DECK = getDeckEligibleCards().slice(0, DECK_SIZE);

function newInstance(definition: CardDefinition, owner: PlayerId, id: string): CardInstance {
  return { instanceId: id, definition, owner, position: "deck", setTurn: null, summonedTurn: null, positionChangedTurn: null, attacksThisTurn: 0 };
}

function shuffle<T>(items: T[], random: RandomSource): T[] {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const other = random.nextInt(index + 1);
    [items[index], items[other]] = [items[other], items[index]];
  }
  return items;
}

function makePlayer(id: PlayerId, definitions: readonly CardDefinition[], instanceCounter: { value: number }, random: RandomSource): PlayerState {
  const deck: CardInstance[] = [];
  for (let index = 0; index < DECK_SIZE; index += 1) {
    const definition = definitions[index % definitions.length];
    deck.push(newInstance(definition, id, `card-${instanceCounter.value++}`));
  }
  return {
    id,
    name: id === 0 ? "PLAYER I" : "PLAYER II",
    hp: STARTING_HP,
    ap: 0,
    deck: shuffle(deck, random),
    hand: [],
    monsters: Array.from({ length: 5 }, () => null),
    supports: Array.from({ length: 3 }, () => null),
    graveyard: [],
    exile: [],
    hasNormalSummoned: false,
    monsterSummonsThisTurn: 0,
    hasUsedReroll: false,
    isFirstTurn: true,
  };
}

export function appendEvent(state: DuelState, message: string): void {
  state.events.unshift({ message, turn: state.turn });
  state.events = state.events.slice(0, 14);
}

export function drawCard(state: DuelState, playerId: PlayerId): boolean {
  const player = state.players[playerId];
  if (player.hand.length >= MAX_HAND) {
    appendEvent(state, `${player.name} already has the maximum hand size.`);
    return false;
  }
  const card = player.deck.pop();
  if (!card) {
    state.winner = playerId === 0 ? 1 : 0;
    appendEvent(state, `${player.name} loses: their deck is empty.`);
    return false;
  }
  card.position = "hand";
  player.hand.push(card);
  appendEvent(state, `${player.name} drew a card.`);
  return true;
}

export function rollActionDice(state: DuelState, random: RandomSource): void {
  const player = state.players[state.activePlayer];
  state.apBeforeRoll = player.ap;
  state.dice = [random.nextInt(251), random.nextInt(251), random.nextInt(251), random.nextInt(251)];
  const total = state.dice.reduce((sum, value) => sum + value, 0);
  player.ap = Math.min(AP_CAP, player.ap + total);
  appendEvent(state, `${player.name} rolled ${state.dice.join(" / ")} for ${total} AP.`);
}

export function rerollActionDice(state: DuelState, random: RandomSource): boolean {
  const player = state.players[state.activePlayer];
  if (state.phase !== "AP" || !state.dice || player.hasUsedReroll) return false;
  player.hasUsedReroll = true;
  state.dice = [random.nextInt(251), random.nextInt(251), random.nextInt(251), random.nextInt(251)];
  const totalAfter = state.dice.reduce((sum, value) => sum + value, 0);
  player.ap = Math.min(AP_CAP, state.apBeforeRoll + totalAfter);
  appendEvent(state, `${player.name} accepted a reroll: ${state.dice.join(" / ")} (${totalAfter} AP).`);
  return true;
}

export function createDuel(seed = 1, definitions: readonly CardDefinition[] = BASE_DECK): DuelState {
  if (definitions.length === 0) throw new Error("A duel needs at least one deck-eligible card.");
  const random = seededRandom(seed);
  const instanceCounter = { value: 0 };
  const players: [PlayerState, PlayerState] = [
    makePlayer(0, definitions, instanceCounter, random),
    makePlayer(1, definitions, instanceCounter, random),
  ];
  for (const player of players) {
    for (let draw = 0; draw < OPENING_HAND; draw += 1) {
      const card = player.deck.pop();
      if (card) { card.position = "hand"; player.hand.push(card); }
    }
  }
  let firstRoll = random.nextInt(251);
  let secondRoll = random.nextInt(251);
  while (firstRoll === secondRoll) {
    firstRoll = random.nextInt(251);
    secondRoll = random.nextInt(251);
  }
  const firstPlayer: PlayerId = firstRoll > secondRoll ? 0 : 1;
  const state: DuelState = {
    players, activePlayer: firstPlayer, firstPlayer, turn: 1, phase: "Draw", dice: null, apBeforeRoll: 0,
    selectedInstanceId: null, winner: null, handoffPending: false,
    events: [], nextInstance: instanceCounter.value, seed,
  };
  appendEvent(state, `First-player roll: Player I ${firstRoll}, Player II ${secondRoll}; ties reroll. ${players[firstPlayer].name} starts.`);
  appendEvent(state, "Both players drew their opening hands of five cards.");
  appendEvent(state, `${players[firstPlayer].name} skips the opening Draw Phase.`);
  if (firstPlayer === 0) players[firstPlayer].isFirstTurn = true;
  return state;
}

export function beginActiveTurn(state: DuelState): void {
  const player = state.players[state.activePlayer];
  state.phase = "Draw";
  state.dice = null;
  player.hasNormalSummoned = false;
  player.monsterSummonsThisTurn = 0;
  player.monsters.forEach((monster) => { if (monster) monster.attacksThisTurn = 0; });
  if (player.isFirstTurn && player.id === state.firstPlayer) appendEvent(state, `${player.name} skips the first turn draw.`);
  else drawCard(state, player.id);
}

export function advancePhase(state: DuelState, random: RandomSource): boolean {
  if (state.winner !== null || state.handoffPending) return false;
  const index = PHASES.indexOf(state.phase);
  if (state.phase === "End") {
    state.activePlayer = state.activePlayer === 0 ? 1 : 0;
    if (state.activePlayer === state.firstPlayer) state.turn += 1;
    state.players[state.activePlayer].isFirstTurn = false;
    state.handoffPending = true;
    appendEvent(state, `Pass the device to ${state.players[state.activePlayer].name}.`);
    return true;
  }
  state.phase = PHASES[index + 1];
  if (state.phase === "AP") rollActionDice(state, random);
  if (state.phase === "Battle" && state.players[state.activePlayer].isFirstTurn && state.activePlayer === state.firstPlayer) {
    appendEvent(state, "The first player cannot attack during their first turn.");
  }
  return true;
}

export function confirmHandoff(state: DuelState): void {
  if (!state.handoffPending) return;
  state.handoffPending = false;
  beginActiveTurn(state);
}

export function canPay(player: PlayerState, cost: number): boolean {
  return cost >= 0 && player.ap >= cost;
}

export function payAP(player: PlayerState, cost: number): boolean {
  if (!canPay(player, cost)) return false;
  player.ap -= cost;
  return true;
}
