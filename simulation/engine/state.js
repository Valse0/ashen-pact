/**
 * Duel State Representation
 */
class PlayerState {
  constructor(deckCards, style = "random") {
    this.hp = 3000;
    this.ap = 0;
    this.deck = [...deckCards]; // array of card objects
    this.hand = []; // array of card objects
    this.graveyard = []; // array of card objects
    this.monsterZones = [null, null, null, null, null]; // 5 zones
    this.relicZones = [null, null, null]; // 3 zones
    this.normalSummonUsed = false;
    this.monsterSummonsThisTurn = 0;
    this.hasReroll = true;
    this.style = style;
    this.stats = {
      cardsDrawn: 0,
      cardsPlayed: 0,
      summons: 0,
      attacks: 0,
      apRolled: 0,
      apSpent: 0,
      apWastedAtCap: 0
    };
  }

  shuffleDeck(rng) {
    for (let i = this.deck.length - 1; i > 0; i--) {
      const j = rng.int(0, i);
      [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
    }
  }

  drawCard() {
    if (this.deck.length === 0) return false;
    const card = this.deck.shift();
    this.stats.cardsDrawn++;
    if (this.hand.length < 7) {
      this.hand.push(card);
    } else {
      // hand full: discard excess
      this.graveyard.push(card);
    }
    return true;
  }
}

class DuelState {
  constructor(deck1, deck2, style1, style2, seed) {
    this.player1 = new PlayerState(deck1, style1);
    this.player2 = new PlayerState(deck2, style2);
    this.activePlayer = 1; // 1 or 2
    this.turnNumber = 1;
    this.phase = "Draw"; // Draw, AP, Upkeep, Main1, Battle, Main2, End
    this.gameOver = false;
    this.winner = null;
    this.finishReason = null;
    this.log = [];
  }

  pushLog(message) {
    this.log.push(`T${this.turnNumber} P${this.activePlayer} [${this.phase}]: ${message}`);
  }
}

module.exports = { PlayerState, DuelState };
