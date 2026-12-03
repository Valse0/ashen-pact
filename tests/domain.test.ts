import { describe, expect, it } from "vitest";
import { CARD_DEFINITIONS } from "../src/cards/data/cards";
import { attackDirect, attackMonster, changeBattlePosition, summonMonster } from "../src/game/domain/actions";
import { advancePhase, confirmHandoff, createDuel, drawCard, payAP, rerollActionDice, rollActionDice } from "../src/game/domain/duel";
import { seededRandom } from "../src/game/domain/random";

function monsterIndex(state: ReturnType<typeof createDuel>, owner: 0 | 1, id: string): number {
  return state.players[owner].monsters.findIndex((card) => card?.definition.id === id);
}

function definition(id: string) {
  const found = CARD_DEFINITIONS.find((card) => card.id === id);
  if (!found) throw new Error(`Missing test card ${id}`);
  return found;
}

describe("active runtime card data", () => {
  it("preserves all 98 unique active IDs and excludes rejected cards", () => {
    expect(CARD_DEFINITIONS).toHaveLength(98);
    expect(new Set(CARD_DEFINITIONS.map((card) => card.id)).size).toBe(98);
    expect(CARD_DEFINITIONS.every((card) => card.rawText.length > 0)).toBe(true);
    expect(CARD_DEFINITIONS.some((card) => ["GEM-003", "GEM-006", "GEM-010", "GEM-016", "GEM-020", "GEM-025", "GEM-026", "GEM-037", "GEM-049", "GEM-047", "QW-003"].includes(card.id))).toBe(false);
  });

  it("uses revised type and stat text for the completed Meta AI cards", () => {
    expect(definition("MA-001")).toMatchObject({ type: "Monster", attack: 900, defense: 1200, apCost: 150 });
    expect(definition("MA-038")).toMatchObject({ type: "Trap", apCost: 400 });
    expect(definition("MA-048")).toMatchObject({ type: "Spell", apCost: 700 });
  });

  it("uses explicit card text when the snapshot's normalized type field conflicts", () => {
    expect(definition("AP-CG-020").type).toBe("Spell");
    expect(definition("CL-022").type).toBe("Relic");
    expect(definition("GEM-008").type).toBe("Spell");
    expect(definition("QW-024").type).toBe("Relic");
  });
});

describe("duel foundations", () => {
  it("creates repeatable opening hands, 20-card decks, 3000 HP and fixed zones", () => {
    const first = createDuel(281);
    const replay = createDuel(281);
    expect(first.players.map((player) => player.hand.length)).toEqual([5, 5]);
    expect(first.players.map((player) => player.deck.length)).toEqual([15, 15]);
    expect(first.players.map((player) => player.hp)).toEqual([3000, 3000]);
    expect(first.players.map((player) => player.monsters.length)).toEqual([5, 5]);
    expect(first.players.map((player) => player.supports.length)).toEqual([3, 3]);
    expect(first.activePlayer).toBe(replay.activePlayer);
    expect(first.players.map((player) => player.hand.map((card) => card.instanceId))).toEqual(replay.players.map((player) => player.hand.map((card) => card.instanceId)));
  });

  it("caps draws at seven and treats an empty draw as a loss", () => {
    const state = createDuel(4);
    const player = state.players[state.activePlayer];
    while (player.hand.length < 7) expect(drawCard(state, player.id)).toBe(true);
    expect(drawCard(state, player.id)).toBe(false);
    player.deck = [];
    expect(drawCard(state, player.id)).toBe(false);
    expect(state.winner).toBe(player.id === 0 ? 1 : 0);
  });

  it("rolls four independent bounded dice deterministically and allows one full reroll", () => {
    const rng = seededRandom(10);
    const values = Array.from({ length: 4 }, () => rng.nextInt(251));
    expect(values).toHaveLength(4);
    expect(values.every((value) => Number.isInteger(value) && value >= 0 && value <= 250)).toBe(true);
    const state = createDuel(44);
    state.phase = "AP";
    state.dice = [0, 0, 0, 0];
    const player = state.players[state.activePlayer];
    expect(rerollActionDice(state, seededRandom(2))).toBe(true);
    expect(player.hasUsedReroll).toBe(true);
    expect(state.dice?.every((value) => value >= 0 && value <= 250)).toBe(true);
    expect(rerollActionDice(state, seededRandom(3))).toBe(false);
  });

  it("replaces a capped AP roll with the accepted reroll while preserving prior reserve", () => {
    const state = createDuel(45);
    const player = state.players[state.activePlayer];
    player.ap = 1499;
    state.phase = "AP";
    rollActionDice(state, { nextInt: () => 250 });
    expect(player.ap).toBe(1500);
    expect(rerollActionDice(state, { nextInt: () => 0 })).toBe(true);
    expect(player.ap).toBe(1499);
    expect(state.dice).toEqual([0, 0, 0, 0]);
  });

  it("rejects unaffordable AP costs and preserves the 1500 AP reserve cap in production roll path", () => {
    const state = createDuel(7);
    const player = state.players[state.activePlayer];
    expect(payAP(player, 1)).toBe(false);
    player.ap = 1499;
    state.phase = "AP";
    rollActionDice(state, { nextInt: () => 250 });
    expect(player.ap).toBe(1500);
  });

  it("enforces summon phase, AP and once-per-turn Normal Summon", () => {
    const state = createDuel(9, [definition("MA-001")]);
    const player = state.players[state.activePlayer];
    player.ap = 1500;
    state.phase = "Main 1";
    player.hand[0] = { ...player.hand[0], definition: definition("MA-001") };
    expect(summonMonster(state, 0, 0, "attack").ok).toBe(true);
    expect(summonMonster(state, 0, 1, "attack").ok).toBe(false);
  });

  it("allows a permitted face-down Defense placement", () => {
    const state = createDuel(10, [definition("MA-001")]);
    state.players[state.activePlayer].ap = 1500;
    state.phase = "Main 1";
    expect(summonMonster(state, 0, 0, "set-defense").ok).toBe(true);
    expect(state.players[state.activePlayer].monsters[0]?.position).toBe("set-defense");
  });

  it("keeps first-player first-turn attacks disabled and exposes the ordered phases", async () => {
    const { PHASES } = await import("../src/game/domain/duel");
    expect(PHASES).toEqual(["Draw", "AP", "Upkeep", "Main 1", "Battle", "Main 2", "End"]);
    const state = createDuel(11, [definition("MA-001")]);
    const first = state.players[state.firstPlayer];
    first.monsters[0] = { ...first.hand[0], definition: definition("MA-001"), position: "attack" };
    state.phase = "Battle";
    expect(attackDirect(state, 0).ok).toBe(false);
  });

  it("advances phases in order and permits one legal position change in a Main Phase", () => {
    const state = createDuel(13, [definition("MA-001")]);
    const player = state.players[state.activePlayer];
    state.phase = "Draw";
    advancePhase(state, seededRandom(2));
    expect(state.phase).toBe("AP");
    advancePhase(state, seededRandom(2)); expect(state.phase).toBe("Upkeep");
    advancePhase(state, seededRandom(2)); expect(state.phase).toBe("Main 1");
    player.monsters[0] = { ...player.hand[0], definition: definition("MA-001"), position: "attack", summonedTurn: null };
    expect(changeBattlePosition(state, 0).ok).toBe(true);
    expect(player.monsters[0]?.position).toBe("defense");
    expect(changeBattlePosition(state, 0).ok).toBe(false);
  });

  it("draws for the second player on their first turn and rolls AP in the AP phase", () => {
    const state = createDuel(14);
    const first = state.activePlayer;
    const second = first === 0 ? 1 : 0;
    state.phase = "End";
    advancePhase(state, seededRandom(6));
    expect(state.handoffPending).toBe(true);
    confirmHandoff(state);
    expect(state.activePlayer).toBe(second);
    expect(state.players[second].hand).toHaveLength(6);
    expect(state.phase).toBe("Draw");
    expect(state.dice).toBeNull();
    advancePhase(state, seededRandom(8));
    expect(state.phase).toBe("AP");
    expect(state.dice).toHaveLength(4);
  });

  it("resolves attack and direct attack damage and moves destroyed cards to their owner's Graveyard", () => {
    const state = createDuel(3, [definition("MA-001"), definition("MA-005")]);
    const attacker = state.players[state.activePlayer];
    const defender = state.players[state.activePlayer === 0 ? 1 : 0];
    const first = { ...attacker.hand[0], definition: definition("MA-001"), position: "attack" as const };
    const second = { ...defender.hand[0], definition: definition("MA-005"), position: "attack" as const };
    attacker.monsters[0] = first;
    defender.monsters[0] = second;
    state.phase = "Battle";
    if (state.activePlayer === state.firstPlayer) state.turn = 2;
    const damageBefore = defender.hp;
    expect(attackMonster(state, 0, 0).ok).toBe(true);
    expect(defender.hp).toBe(damageBefore - (first.definition.attack! - second.definition.attack!));
    expect(defender.graveyard).toContain(second);
    attacker.monsters[0] = { ...first, attacksThisTurn: 0 };
    defender.monsters.fill(null);
    const beforeDirect = defender.hp;
    expect(attackDirect(state, 0).ok).toBe(true);
    expect(defender.hp).toBe(beforeDirect - first.definition.attack!);
  });

  it("reveals set Defense Monsters and uses DEF for battle", () => {
    const state = createDuel(5, [definition("MA-001"), definition("MA-005")]);
    const attacker = state.players[state.activePlayer];
    const defender = state.players[state.activePlayer === 0 ? 1 : 0];
    const attackCard = { ...attacker.hand[0], definition: definition("MA-001"), position: "attack" as const };
    const defenseCard = { ...defender.hand[0], definition: definition("MA-005"), position: "set-defense" as const };
    attacker.monsters[0] = attackCard;
    defender.monsters[0] = defenseCard;
    state.phase = "Battle";
    if (state.activePlayer === state.firstPlayer) state.turn = 2;
    const hpBefore = attacker.hp;
    expect(attackMonster(state, 0, 0).ok).toBe(true);
    expect(defenseCard.position).toBe("defense");
    expect(attacker.hp).toBe(hpBefore - ((defenseCard.definition.defense ?? 0) - attackCard.definition.attack!));
  });
});
