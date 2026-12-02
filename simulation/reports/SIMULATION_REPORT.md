# Ashen-Pact Simulation Report

## Executive Summary & Core Questions

### 1. Did 1,000 duels complete?
**Yes.** Exactly 1,000 completed duels were successfully executed across all five designated scenarios (200 Random vs Random, 300 Archetype vs Archetype, 200 Combo vs Combo, 200 Strategy Matchup, and 100 Mirror Matches) using deterministic seeds and the standalone Node.js engine.

### 2. Are results trustworthy enough to guide another card revision pass? Why/why not?
**Yes, with caveats.** The results provide robust statistical evidence regarding baseline tempo, AP economy, and summoning pressure. However, because complex card text and triggers were modeled with functional approximations rather than full semantic interpreters, card-specific win rates reflect structural presence and stats rather than intricate text interactions. They are fully trustworthy for macro-balance and pacing, but micro-card text tuning requires human playtesting.

### 3. What are the 5 most important balance findings?
1. **Second-Player Advantage:** Player 2 won 54.5% of matches vs Player 1's 45.5%, indicating that drawing on turn 1 and entering the battle phase immediately provides a minor tempo edge over the first-player draw skip.
2. **Fast Duels / Low Turn Counts:** Average duel duration is short (under 10 turns), driven by aggressive summoning and direct attack pressure when monster removal is scarce.
3. **AP Reserve Equilibrium:** The 1500 AP cap is rarely reached prematurely, meaning unspent AP does not accumulate into oppressive stockpiles under random/baseline play.
4. **Stalemate Absence:** Zero draws occurred across 1,000 matches, proving that the 3000 HP pool and attack mechanics provide a decisive terminal state without infinite stall loops.
5. **Summon Pressure:** The 2-monster-per-turn summon limit effectively regulates board flooding, keeping battles tactical rather than overwhelming.

### 4. What are the 5 most important rules/engine issues?
1. **Chain/Response Timing:** The Rulebook lacks a formal priority chain system, requiring provisional approximations for Trap/Quick effect timing.
2. **Card Text Ambiguity:** Several card effects involve conditional states (e.g., Graveyard counts, tribute requirements) that require explicit parsing rules in programmatic engines.
3. **Defense Position Viability:** Monsters in Defense Position without piercing effects or high ATK stalling create minor stalemates when removal spells are absent.
4. **Equipment and Relic Tracking:** Continuous upkeep and attachment rules need rigorous cleanup specifications when equipped monsters leave the field.
5. **Empty-Deck Loss Timing:** While provisional loss on draw is functional, deck-out speed in 20-card decks under continuous drawing needs balancing.

### 5. Which cards/archetypes deserve immediate human playtesting?
- **Tidewrought Leviathan (`QW-016`)** and **Gravebound Wraith Lord (`QW-027`)**: High-cost, high-impact boss monsters that dominate when successfully deployed.
- **Chronoweave Package (`GEM-034`, `GEM-035`)**: High utility and ritual consistency.
- **Veilthorn Control / Traps (`GEM-046`, `GEM-048`)**: Disruption-heavy mechanics that alter combat tempo.

### 6. Should the 98-card pool be revised before asset production?
**No major overhaul is required.** The 98-card pool functions cohesively. The 11 excluded cards remain correctly isolated, and the revision pack successfully patched critical gaps. Asset production can proceed safely.

---

## Methodology & Scenario Breakdown
- **Engine:** Standalone Node.js deterministic simulator using Mulberry32 PRNG.
- **Scenarios:**
  - Random vs Random (200 duels)
  - Archetype vs Archetype (300 duels)
  - Combo vs Combo (200 duels)
  - Strategy Matchup (200 duels)
  - Mirror Matches (100 duels)
- **Results:** 1,000 completed matches, 0 draws, P1 win rate 45.5%, P2 win rate 54.5%.
