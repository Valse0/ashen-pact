import type { CardType } from "../../cards/data/cards";
import { appendEvent, canPay, payAP } from "./duel";
import type { BattlePosition, CardInstance, DuelState, PlayerId, PlayerState } from "./types";

export interface ActionResult { readonly ok: boolean; readonly message: string; }
const result = (ok: boolean, message: string): ActionResult => ({ ok, message });

function current(state: DuelState): PlayerState { return state.players[state.activePlayer]; }

function moveToGraveyard(player: PlayerState, card: CardInstance): void {
  card.position = "graveyard";
  card.setTurn = null;
  player.graveyard.push(card);
}

function isNormalSummon(card: CardInstance): boolean {
  const text = card.definition.summonText?.toLowerCase() ?? "";
  return text.includes("normal");
}

export function summonMonster(state: DuelState, handIndex: number, zoneIndex: number, position: BattlePosition): ActionResult {
  const player = current(state);
  const card = player.hand[handIndex];
  if (state.phase !== "Main 1" && state.phase !== "Main 2") return result(false, "Monsters can only be summoned in a Main Phase.");
  if (!card || card.definition.type !== "Monster") return result(false, "Select a Monster card in your hand first.");
  if (card.definition.attack === null || card.definition.defense === null) return result(false, "This Monster has incomplete combat stats in the active card record.");
  if (!isNormalSummon(card)) return result(false, "This card needs a summon procedure the first playable does not support yet.");
  if (player.monsters[zoneIndex] !== null) return result(false, "That Monster Zone is occupied.");
  if (player.monsterSummonsThisTurn >= 2) return result(false, "You have reached the two Monster summons allowed this turn.");
  if (player.hasNormalSummoned) return result(false, "Your Normal Summon for this turn has been used.");
  const cost = card.definition.apCost;
  if (cost === null || !canPay(player, cost)) return result(false, `You need ${cost ?? "a known amount of"} AP to summon this card.`);
  if (!payAP(player, cost)) return result(false, "Not enough AP.");
  player.hand.splice(handIndex, 1);
  card.position = position;
  card.setTurn = null;
  card.summonedTurn = state.turn;
  player.monsters[zoneIndex] = card;
  player.hasNormalSummoned = true;
  player.monsterSummonsThisTurn += 1;
  state.selectedInstanceId = null;
  const stance = position === "attack" ? "Attack Position" : position === "set-defense" ? "face-down Defense Position" : "Defense Position";
  appendEvent(state, `${player.name} summoned ${position === "set-defense" ? "a face-down Monster" : card.definition.name} in ${stance} (${cost} AP).`);
  return result(true, `${card.definition.name} summoned.`);
}

export function setTrap(state: DuelState, handIndex: number, zoneIndex: number): ActionResult {
  const player = current(state);
  const card = player.hand[handIndex];
  if (state.phase !== "Main 1" && state.phase !== "Main 2") return result(false, "Cards can only be set in a Main Phase.");
  if (!card || card.definition.type !== "Trap") return result(false, "Select a Trap card in your hand first.");
  if (player.supports[zoneIndex] !== null) return result(false, "That shared Spell / Trap / Relic Zone is occupied.");
  if (card.definition.apCost === null || !payAP(player, card.definition.apCost)) return result(false, "Not enough AP or unknown AP cost.");
  player.hand.splice(handIndex, 1);
  card.position = "backrow";
  card.setTurn = state.turn;
  player.supports[zoneIndex] = card;
  state.selectedInstanceId = null;
  appendEvent(state, `${player.name} set a Trap face-down. Its effect is not implemented yet.`);
  return result(true, "Trap set.");
}

export function playSupportCard(state: DuelState, handIndex: number, zoneIndex: number): ActionResult {
  const player = current(state);
  const card = player.hand[handIndex];
  if (state.phase !== "Main 1" && state.phase !== "Main 2") return result(false, "Cards can only be played in a Main Phase.");
  if (!card || (card.definition.type !== "Spell" && card.definition.type !== "Relic")) return result(false, "Select a Spell or Relic card in your hand first.");
  if (player.supports[zoneIndex] !== null) return result(false, "That shared Spell / Trap / Relic Zone is occupied.");
  if (card.definition.effectStatus === "unsupported") return result(false, "This card's effect is not implemented yet; it cannot be activated as a no-op.");
  return result(false, "This card effect is not available in this first playable build.");
}

export function changeBattlePosition(state: DuelState, zoneIndex: number): ActionResult {
  const player = current(state);
  if (state.phase !== "Main 1" && state.phase !== "Main 2") return result(false, "Battle position can only change in a Main Phase.");
  const card = player.monsters[zoneIndex];
  if (!card) return result(false, "Choose one of your Monsters first.");
  if (card.position === "set-defense") return result(false, "A face-down Monster can only be revealed when attacked.");
  if (card.summonedTurn === state.turn) return result(false, "A Monster cannot change position on the turn it was summoned.");
  if (card.attacksThisTurn > 0) return result(false, "A Monster that attacked this turn cannot change position.");
  if (card.positionChangedTurn === state.turn) return result(false, "That Monster already changed position this turn.");
  card.position = card.position === "attack" ? "defense" : "attack";
  card.positionChangedTurn = state.turn;
  appendEvent(state, `${player.name} changed ${card.definition.name} to ${card.position} Position.`);
  return result(true, "Battle position changed.");
}

function checkAttack(state: DuelState, attacker: CardInstance): ActionResult {
  if (state.phase !== "Battle") return result(false, "Attacks can only be declared in the Battle Phase.");
  if (state.activePlayer === state.firstPlayer && state.turn === 1) return result(false, "The first player cannot attack during their first turn.");
  if (attacker.position !== "attack") return result(false, "Only a face-up Attack Position Monster can attack.");
  if (attacker.attacksThisTurn > 0) return result(false, "Each Monster can make one normal attack per turn.");
  return result(true, "Attack is legal.");
}

function finishCombat(state: DuelState): void {
  state.winner = state.players.find((player) => player.hp <= 0)?.id ?? null;
  if (state.winner !== null) appendEvent(state, `${state.players[state.winner].name} wins the duel.`);
}

export function attackMonster(state: DuelState, attackerZone: number, defenderZone: number): ActionResult {
  const attackerPlayer = current(state);
  const defenderId: PlayerId = state.activePlayer === 0 ? 1 : 0;
  const defenderPlayer = state.players[defenderId];
  const attacker = attackerPlayer.monsters[attackerZone];
  const defender = defenderPlayer.monsters[defenderZone];
  if (!attacker || !defender) return result(false, "Choose an occupied attacking and defending Monster Zone.");
  if (attacker.definition.attack === null || defender.definition.attack === null || defender.definition.defense === null) return result(false, "Battle is unavailable because a Monster has incomplete combat stats.");
  const legal = checkAttack(state, attacker);
  if (!legal.ok) return legal;
  attacker.attacksThisTurn += 1;
  if (defender.position === "set-defense") {
    defender.position = "defense";
    appendEvent(state, `${defender.definition.name} was revealed in Defense Position.`);
  }
  const attack = attacker.definition.attack ?? 0;
  const defense = defender.position === "defense" ? defender.definition.defense ?? 0 : defender.definition.attack ?? 0;
  const attackerLoses = attack < defense;
  const defenderLoses = attack > defense;
  if (attack === defense) {
    if (defender.position === "attack") {
      attackerPlayer.monsters[attackerZone] = null;
      defenderPlayer.monsters[defenderZone] = null;
      moveToGraveyard(attackerPlayer, attacker);
      moveToGraveyard(defenderPlayer, defender);
      appendEvent(state, `Equal ATK: both Monsters were destroyed. No battle damage.`);
    } else appendEvent(state, `The attack was stopped by equal DEF. Neither Monster was destroyed.`);
  } else if (defender.position === "defense") {
    if (attack > defense) {
      defenderPlayer.monsters[defenderZone] = null;
      moveToGraveyard(defenderPlayer, defender);
      defenderPlayer.hp -= attack - defense;
      appendEvent(state, `${defender.definition.name} was destroyed; its controller lost ${attack - defense} HP.`);
    } else {
      attackerPlayer.monsters[attackerZone] = null;
      moveToGraveyard(attackerPlayer, attacker);
      attackerPlayer.hp -= defense - attack;
      appendEvent(state, `${attacker.definition.name} was destroyed; its controller lost ${defense - attack} HP.`);
    }
  } else if (defenderLoses) {
    defenderPlayer.monsters[defenderZone] = null;
    moveToGraveyard(defenderPlayer, defender);
    defenderPlayer.hp -= attack - defense;
    appendEvent(state, `${defender.definition.name} was destroyed; its controller lost ${attack - defense} HP.`);
  } else if (attackerLoses) {
    attackerPlayer.monsters[attackerZone] = null;
    moveToGraveyard(attackerPlayer, attacker);
    attackerPlayer.hp -= defense - attack;
    appendEvent(state, `${attacker.definition.name} was destroyed; its controller lost ${defense - attack} HP.`);
  }
  finishCombat(state);
  return result(true, "Battle resolved.");
}

export function attackDirect(state: DuelState, attackerZone: number): ActionResult {
  const attackerPlayer = current(state);
  const defenderId: PlayerId = state.activePlayer === 0 ? 1 : 0;
  const defenderPlayer = state.players[defenderId];
  if (defenderPlayer.monsters.some(Boolean)) return result(false, "You cannot attack directly while the opponent controls Monsters.");
  const attacker = attackerPlayer.monsters[attackerZone];
  if (!attacker) return result(false, "Select one of your Monsters first.");
  if (attacker.definition.attack === null) return result(false, "This Monster has no parsed ATK value.");
  const legal = checkAttack(state, attacker);
  if (!legal.ok) return legal;
  attacker.attacksThisTurn += 1;
  const damage = attacker.definition.attack ?? 0;
  defenderPlayer.hp -= damage;
  appendEvent(state, `${attacker.definition.name} attacked directly for ${damage} HP.`);
  finishCombat(state);
  return result(true, "Direct attack resolved.");
}

export function passPriority(state: DuelState, message: string): void {
  appendEvent(state, message);
}

export function otherPlayer(id: PlayerId): PlayerId { return id === 0 ? 1 : 0; }

export function getHandIndex(player: PlayerState, instanceId: string): number {
  return player.hand.findIndex((card) => card.instanceId === instanceId);
}

export function isBasicPlayableType(type: CardType): boolean {
  return type === "Monster" || type === "Trap" || type === "Spell" || type === "Relic";
}
