/**
 * AI Policies for Ashen-Pact Simulation
 */
class AIStrategy {
  static decideAction(player, opponent, phase) {
    // Returns action: { type: 'summon' | 'attack' | 'end' | 'none', cardIndex?, targetIndex? }
    if (phase === "Main1" || phase === "Main2") {
      // Try to summon a monster if we have AP and open monster zone and haven't hit sum limit
      if (!player.normalSummonUsed && player.monsterSummonsThisTurn < 2) {
        const monsterIndex = player.hand.findIndex(c => c.type === "Monster" && player.ap >= (c.apCost || 200));
        if (monsterIndex !== -1) {
          return { type: "summon", cardIndex: monsterIndex };
        }
      }
      return { type: "end" };
    }

    if (phase === "Battle") {
      // Find a monster that hasn't attacked
      const attackerIndex = player.monsterZones.findIndex(m => m !== null && !m.hasAttacked);
      if (attackerIndex !== -1) {
        return { type: "attack", attackerIndex };
      }
      return { type: "end" };
    }

    return { type: "end" };
  }
}

module.exports = { AIStrategy };
