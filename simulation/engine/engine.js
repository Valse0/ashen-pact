/**
 * Ashen-Pact Duel Engine
 */
const { DuelState } = require("./state");
const { DiceEngine } = require("./dice");
const { AIStrategy } = require("../ai/strategies");

class DuelEngine {
  constructor(deck1, deck2, style1, style2, rng) {
    this.rng = rng;
    this.diceEngine = new DiceEngine(rng);
    this.state = new DuelState(deck1, deck2, style1, style2);
  }

  runDuel() {
    // Setup decks
    this.state.player1.shuffleDeck(this.rng);
    this.state.player2.shuffleDeck(this.rng);

    // Initial draw (5 cards each)
    for (let i = 0; i < 5; i++) {
      this.state.player1.drawCard();
      this.state.player2.drawCard();
    }

    // Determine first player via dice comparison
    const roll1 = this.rng.int(0, 250);
    const roll2 = this.rng.int(0, 250);
    if (roll1 >= roll2) {
      this.state.activePlayer = 1;
      this.state.pushLog(`Player 1 wins first player roll (${roll1} vs ${roll2}).`);
    } else {
      this.state.activePlayer = 2;
      this.state.pushLog(`Player 2 wins first player roll (${roll2} vs ${roll1}).`);
    }

    // Main duel loop (max 100 turns / 50 per player)
    while (!this.state.gameOver && this.state.turnNumber <= 100) {
      this.executeTurn();
      if (this.state.gameOver) break;

      // Switch active player
      this.state.activePlayer = this.state.activePlayer === 1 ? 2 : 1;
      this.state.turnNumber++;
    }

    if (!this.state.gameOver) {
      this.state.gameOver = true;
      this.state.winner = 0; // Draw / stalemate
      this.state.finishReason = "TurnCapReached";
      this.state.pushLog("Duel reached maximum turn cap (100 turns) - Draw.");
    }

    return {
      winner: this.state.winner,
      finishReason: this.state.finishReason,
      turns: this.state.turnNumber,
      p1HP: this.state.player1.hp,
      p2HP: this.state.player2.hp,
      log: this.state.log,
      stats: {
        p1: this.state.player1.stats,
        p2: this.state.player2.stats
      }
    };
  }

  executeTurn() {
    const p = this.state.activePlayer === 1 ? this.state.player1 : this.state.player2;
    const opp = this.state.activePlayer === 1 ? this.state.player2 : this.state.player1;

    // Reset turn flags
    p.normalSummonUsed = false;
    p.monsterSummonsThisTurn = 0;
    for (const m of p.monsterZones) {
      if (m) m.hasAttacked = false;
    }

    // 1. Draw Phase
    this.state.phase = "Draw";
    if (this.state.turnNumber === 1 && this.state.activePlayer === 1) {
      this.state.pushLog("First player skips draw on turn 1.");
    } else {
      const drew = p.drawCard();
      if (!drew) {
        this.state.gameOver = true;
        this.state.winner = this.state.activePlayer === 1 ? 2 : 1;
        this.state.finishReason = "EmptyDeckDrawLoss";
        this.state.pushLog(`Player ${this.state.activePlayer} tried to draw from an empty deck and lost.`);
        return;
      }
    }

    // 2. AP Phase
    this.state.phase = "AP";
    const apResult = this.diceEngine.rollAP(p.ap, p.hasReroll, false, false);
    if (apResult.rerollUsed) p.hasReroll = false;
    p.ap = apResult.newAP;
    p.stats.apRolled += apResult.sum;
    this.state.pushLog(`Rolled dice [${apResult.dice.join(", ")}] sum ${apResult.sum}. AP is now ${p.ap}.`);

    // 3. Upkeep Phase
    this.state.phase = "Upkeep";
    // (Upkeep checks for continuous costs - simplified)

    // 4. Main Phase 1
    this.state.phase = "Main1";
    this.runMainPhase(p, opp);

    // 5. Battle Phase
    this.state.phase = "Battle";
    if (this.state.turnNumber === 1 && this.state.activePlayer === 1) {
      this.state.pushLog("First player cannot attack on turn 1.");
    } else {
      this.runBattlePhase(p, opp);
    }

    // 6. Main Phase 2
    this.state.phase = "Main2";
    this.runMainPhase(p, opp);

    // 7. End Phase
    this.state.phase = "End";
    this.state.pushLog(`End of turn. Remaining AP: ${p.ap}.`);
  }

  runMainPhase(p, opp) {
    let action = AIStrategy.decideAction(p, opp, this.state.phase);
    let iterations = 0;
    while (action.type !== "end" && iterations < 5) {
      iterations++;
      if (action.type === "summon") {
        const card = p.hand[action.cardIndex];
        const cost = card.apCost || 200;
        const openZone = p.monsterZones.findIndex(z => z === null);
        if (p.ap >= cost && openZone !== -1 && !p.normalSummonUsed && p.monsterSummonsThisTurn < 2) {
          p.ap -= cost;
          p.stats.apSpent += cost;
          p.hand.splice(action.cardIndex, 1);
          p.monsterZones[openZone] = {
            ...card,
            position: "Attack",
            hasAttacked: false
          };
          p.normalSummonUsed = true;
          p.monsterSummonsThisTurn++;
          p.stats.summons++;
          this.state.pushLog(`Normal Summoned ${card.name} (ATK ${card.atk}/DEF ${card.def}) for ${cost} AP.`);
        }
      }
      action = AIStrategy.decideAction(p, opp, this.state.phase);
    }
  }

  runBattlePhase(p, opp) {
    let action = AIStrategy.decideAction(p, opp, "Battle");
    while (action.type === "attack") {
      const attacker = p.monsterZones[action.attackerIndex];
      if (!attacker || attacker.hasAttacked) break;
      attacker.hasAttacked = true;
      p.stats.attacks++;

      // Check opponent monsters
      const oppMonsters = opp.monsterZones.map((m, idx) => ({ m, idx })).filter(x => x.m !== null);
      if (oppMonsters.length === 0) {
        // Direct attack
        opp.hp -= attacker.atk;
        this.state.pushLog(`${attacker.name} declared a direct attack for ${attacker.atk} damage! Opponent HP: ${opp.hp}`);
        if (opp.hp <= 0) {
          this.state.gameOver = true;
          this.state.winner = this.state.activePlayer;
          this.state.finishReason = "HPDepletion";
          this.state.pushLog(`Player ${this.state.winner} wins by HP depletion.`);
          return;
        }
      } else {
        // Attack opponent's first monster
        const target = oppMonsters[0];
        const defMon = target.m;
        this.state.pushLog(`${attacker.name} (ATK ${attacker.atk}) attacks ${defMon.name} (ATK ${defMon.atk}/DEF ${defMon.def}) [${defMon.position}].`);

        if (defMon.position === "Attack") {
          if (attacker.atk > defMon.atk) {
            const diff = attacker.atk - defMon.atk;
            opp.hp -= diff;
            opp.monsterZones[target.idx] = null;
            opp.graveyard.push(defMon);
            this.state.pushLog(`${defMon.name} is destroyed. Opponent loses ${diff} HP. Opponent HP: ${opp.hp}`);
          } else if (attacker.atk < defMon.atk) {
            const diff = defMon.atk - attacker.atk;
            p.hp -= diff;
            p.monsterZones[action.attackerIndex] = null;
            p.graveyard.push(attacker);
            this.state.pushLog(`${attacker.name} is destroyed. Controller loses ${diff} HP. Player HP: ${p.hp}`);
          } else {
            // Tie
            p.monsterZones[action.attackerIndex] = null;
            opp.monsterZones[target.idx] = null;
            p.graveyard.push(attacker);
            opp.graveyard.push(defMon);
            this.state.pushLog(`Both monsters destroyed in tie.`);
          }
        } else {
          // Defense position
          if (attacker.atk > defMon.def) {
            opp.monsterZones[target.idx] = null;
            opp.graveyard.push(defMon);
            this.state.pushLog(`${defMon.name} in defense position is destroyed (no damage).`);
          } else if (attacker.atk < defMon.def) {
            const diff = defMon.def - attacker.atk;
            p.hp -= diff;
            this.state.pushLog(`${attacker.name} fails to breach DEF. Controller loses ${diff} HP.`);
          } else {
            this.state.pushLog(`Attack equals DEF; nothing happens.`);
          }
        }

        if (p.hp <= 0 || opp.hp <= 0) {
          this.state.gameOver = true;
          this.state.winner = p.hp <= 0 ? (this.state.activePlayer === 1 ? 2 : 1) : this.state.activePlayer;
          this.state.finishReason = "HPDepletion";
          return;
        }
      }

      action = AIStrategy.decideAction(p, opp, "Battle");
    }
  }
}

module.exports = { DuelEngine };
