/**
 * Ashen-Pact Dice and AP Economy Engine Module
 */
class DiceEngine {
  constructor(rng) {
    this.rng = rng;
  }

  rollFour() {
    return [
      this.rng.int(0, 250),
      this.rng.int(0, 250),
      this.rng.int(0, 250),
      this.rng.int(0, 250)
    ];
  }

  sumRoll(roll) {
    return roll.reduce((a, b) => a + b, 0);
  }

  rollAP(carriedAP, hasReroll, wantReroll = false, cardExtraReroll = false) {
    let dice = this.rollFour();
    let sum = this.sumRoll(dice);
    let rerollUsed = false;

    // Optional AI/card reroll strategy
    if (hasReroll && (wantReroll || (sum < 300 && cardExtraReroll))) {
      dice = this.rollFour();
      sum = this.sumRoll(dice);
      rerollUsed = true;
    }

    let newAP = carriedAP + sum;
    if (newAP > 1500) newAP = 1500;

    return {
      dice,
      sum,
      newAP,
      rerollUsed
    };
  }
}

module.exports = { DiceEngine };
