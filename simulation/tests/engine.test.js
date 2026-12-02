/**
 * Unit Tests for Ashen-Pact Simulation Engine
 */
const test = require("node:test");
const assert = require("node:assert");
const { RNG } = require("../engine/rng");
const { DiceEngine } = require("../engine/dice");
const { CardDatabase } = require("../engine/cards");
const { DuelEngine } = require("../engine/engine");

test("RNG produces deterministic outputs", () => {
  const rng1 = new RNG(12345);
  const rng2 = new RNG(12345);
  assert.strictEqual(rng1.next(), rng2.next());
  assert.strictEqual(rng1.int(0, 250), rng2.int(0, 250));
});

test("Dice engine rolls four 0-250 dice and respects AP cap", () => {
  const rng = new RNG(42);
  const diceEngine = new DiceEngine(rng);
  const roll = diceEngine.rollFour();
  assert.strictEqual(roll.length, 4);
  for (const die of roll) {
    assert.ok(die >= 0 && die <= 250);
  }

  // Test AP cap 1500
  const result = diceEngine.rollAP(1400, true, true);
  assert.ok(result.newAP <= 1500);
});

test("Card database loads exactly 98 active cards", () => {
  const db = new CardDatabase();
  assert.strictEqual(db.cards.length, 98);
  const sampleDeck = db.getRandomDeck(new RNG(100), 20);
  assert.strictEqual(sampleDeck.length, 20);
});

test("Duel engine executes a complete match deterministically", () => {
  const rngA = new RNG(999);
  const rngB = new RNG(999);
  const db = new CardDatabase();

  const deck1A = db.getRandomDeck(rngA, 20);
  const deck2A = db.getRandomDeck(rngA, 20);
  const engineA = new DuelEngine(deck1A, deck2A, "random", "random", rngA);
  const resultA = engineA.runDuel();

  const deck1B = db.getRandomDeck(rngB, 20);
  const deck2B = db.getRandomDeck(rngB, 20);
  const engineB = new DuelEngine(deck1B, deck2B, "random", "random", rngB);
  const resultB = engineB.runDuel();

  assert.strictEqual(resultA.winner, resultB.winner);
  assert.strictEqual(resultA.turns, resultB.turns);
  assert.strictEqual(resultA.p1HP, resultB.p1HP);
  assert.strictEqual(resultA.p2HP, resultB.p2HP);
});
