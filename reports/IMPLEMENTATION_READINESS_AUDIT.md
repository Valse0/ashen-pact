# Implementation Readiness Audit

**Date:** 2026-12-02  
**Scope:** Read-only review of the existing simulation source and its published reports. No rules or card data changed.

## Verdict

The existing 1,000-match run is **not valid evidence for card balance or card-effect performance**. It may be retained as an early prototype for deterministic RNG and basic match-loop experimentation, but its executive report overstates what the simulator implements.

## Verified source findings

1. **One AI policy is used.** `simulation/ai/strategies.js` exports one `AIStrategy.decideAction` function. It does not branch on the supplied player strategy/style. Main phases search for a Monster to summon; Battle searches for an un-attacked Monster. There is no strategic opponent behavior represented by the named scenario labels.
2. **The implemented main-phase action is Monster summon only.** `runMainPhase` handles `summon` and then re-queries the same strategy. It has no execution path for Spell, Trap, Relic or card-effect actions.
3. **The second-summon rule is not implemented as documented.** The decision condition requires `!player.normalSummonUsed`, and the execution condition also requires `!p.normalSummonUsed`. Once the Normal Summon is used, a second Special Summon cannot occur through this path, even though the rulebook permits up to two Monster summons including the Normal Summon when a legal Special Summon exists.
4. **Combat against Defense Position is wrong.** In `runBattlePhase`, an attacker with ATK greater than defender DEF destroys the defender but applies no battle damage. When attacker ATK is lower than defender DEF, the code reduces the attacking player's HP but does not destroy the attacking Monster. Rulebook section 10 requires the opposite outcomes: defender takes the difference when ATK is higher; attacker is destroyed and its controller takes the difference when DEF is higher.
5. **Target selection is simplistic.** Every attacker targets the opponent's first occupied Monster Zone. No target selection policy or effect-aware combat evaluation is present.
6. **First-player tie behavior silently differs from the open rule.** The code gives Player 1 the first turn on equal single-die rolls (`roll1 >= roll2`), while Rulebook v0.2 lists tie reroll as provisional.
7. **Effect semantics are not implemented.** The reviewed engine contains no general card-effect interpreter/registry or response-chain system. The report itself admits approximations, but the coverage matrix labels every listed card `Implemented / Supported`, which is unsupported by the code.

## Report claims that must not be relied on

- Card-level win rates, card usage/inclusion conclusions, and archetype matchup conclusions.
- Claims that distinct AI styles were compared.
- Claims that all 98 active cards are implemented/supported.
- Claims that the results establish summon-pressure, card-combo or disruption balance.

## What remains potentially reusable

- Deterministic seeded RNG and reproducible run scaffolding.
- Four-die/AP prototype, subject to focused tests against Rulebook v0.2.
- Basic match logging and result aggregation, after validation.
- The existing 98-card JSON as a data-extraction input only; it is not proof of executable card effects.

## Required next steps

1. Keep this simulator separate from the production rules engine.
2. Build a new pure TypeScript rules engine from the authoritative Rulebook and typed active-card data.
3. Add unit tests for every approved base rule before adding card effects.
4. Create an honest effect coverage matrix with statuses: `implemented`, `partial`, `unsupported`.
5. Only rerun balance simulations after AI policies, legal action generation, effect handling and combat resolution are independently tested.
