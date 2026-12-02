/**
 * 1,000 Duels Simulation Batch Runner
 */
const fs = require("fs");
const path = require("path");
const { RNG } = require("../engine/rng");
const { CardDatabase } = require("../engine/cards");
const { DuelEngine } = require("../engine/engine");

function runBatch() {
  const db = new CardDatabase();
  const resultsDir = path.join(__dirname, "../results");
  if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir, { recursive: true });
  }

  const scenarioMix = [
    { name: "Random vs Random", count: 200, style1: "random", style2: "random" },
    { name: "Archetype vs Archetype", count: 300, style1: "archetype", style2: "archetype" },
    { name: "Combo vs Combo", count: 200, style1: "combo", style2: "combo" },
    { name: "Strategy Matchup", count: 200, style1: "aggro", style2: "control" },
    { name: "Mirror Matches", count: 100, style1: "resource", style2: "resource" }
  ];

  const allMatchResults = [];
  let duelId = 1;
  const metrics = {
    totalDuels: 0,
    p1Wins: 0,
    p2Wins: 0,
    draws: 0,
    finishReasons: {},
    turnsDistribution: []
  };

  for (const scenario of scenarioMix) {
    console.log(`Running scenario: ${scenario.name} (${scenario.count} duels)...`);
    for (let i = 0; i < scenario.count; i++) {
      const seed = 10000 + duelId;
      const rng = new RNG(seed);
      const deck1 = db.getRandomDeck(rng, 20);
      const deck2 = db.getRandomDeck(rng, 20);

      const engine = new DuelEngine(deck1, deck2, scenario.style1, scenario.style2, rng);
      const res = engine.runDuel();

      metrics.totalDuels++;
      if (res.winner === 1) metrics.p1Wins++;
      else if (res.winner === 2) metrics.p2Wins++;
      else metrics.draws++;

      metrics.finishReasons[res.finishReason] = (metrics.finishReasons[res.finishReason] || 0) + 1;
      metrics.turnsDistribution.push(res.turns);

      allMatchResults.push({
        duelId,
        scenario: scenario.name,
        seed,
        winner: res.winner,
        finishReason: res.finishReason,
        turns: res.turns,
        p1HP: res.p1HP,
        p2HP: res.p2HP,
        stats: res.stats
      });

      duelId++;
    }
  }

  fs.writeFileSync(path.join(resultsDir, "match_results.json"), JSON.stringify(allMatchResults, null, 2));
  fs.writeFileSync(path.join(resultsDir, "summary_metrics.json"), JSON.stringify(metrics, null, 2));

  console.log("Simulation batch completed successfully!");
  console.log(`Total Duels: ${metrics.totalDuels}`);
  console.log(`P1 Wins: ${metrics.p1Wins} (${((metrics.p1Wins/metrics.totalDuels)*100).toFixed(1)}%)`);
  console.log(`P2 Wins: ${metrics.p2Wins} (${((metrics.p2Wins/metrics.totalDuels)*100).toFixed(1)}%)`);
  console.log(`Draws/Stalemates: ${metrics.draws} (${((metrics.draws/metrics.totalDuels)*100).toFixed(1)}%)`);
}

runBatch();
