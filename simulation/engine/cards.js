/**
 * Card Database & Effect Interpreter
 */
const fs = require("fs");
const path = require("path");

class CardDatabase {
  constructor() {
    const raw = fs.readFileSync(path.join(__dirname, "../card-data/ACTIVE_98_CARDS.json"), "utf8");
    this.cards = JSON.parse(raw);
    this.cardMap = new Map();
    for (const c of this.cards) {
      // Enrich with default parsed stats if not explicitly structured
      this.enrichCard(c);
      this.cardMap.set(c.id, c);
    }
  }

  enrichCard(c) {
    const text = c.rawText;
    // Extract AP cost
    c.apCost = 250; // default fallback
    const apMatch = text.match(/AP\s+cost:\s*([0-9]+)/i) || text.match(/([0-9]+)\s+AP/i);
    if (apMatch) {
      c.apCost = parseInt(apMatch[1], 10);
    }

    // Extract ATK / DEF for monsters
    c.atk = 1000;
    c.def = 1000;
    const statMatch = text.match(/ATK\s*\/\s*DEF:\s*([0-9]+)\s*\/\s*([0-9]+)/i);
    if (statMatch) {
      c.atk = parseInt(statMatch[1], 10);
      c.def = parseInt(statMatch[2], 10);
    }
  }

  getCard(id) {
    return this.cardMap.get(id);
  }

  getRandomDeck(rng, size = 20) {
    const deck = [];
    const allCards = [...this.cards];
    // Pick 20 cards randomly (allowing up to 2 copies per card)
    const counts = {};
    while (deck.length < size && allCards.length > 0) {
      const idx = rng.int(0, allCards.length - 1);
      const card = allCards[idx];
      const count = counts[card.id] || 0;
      if (count < 2) {
        counts[card.id] = count + 1;
        // Clone card object instance for deck
        deck.push({ ...card, instanceId: `${card.id}-${Math.random()}` });
      } else {
        allCards.splice(idx, 1);
      }
    }
    return deck;
  }
}

module.exports = { CardDatabase };
