# Task — Build and Run the 98-Card Ashen-Pact Simulator

## 1. Objective

Build an isolated, reproducible simulation environment for Ashen-Pact and use it to run 1,000 simulated duels. The purpose is to discover:

- cards and combinations with unusually high or low performance;
- dominant archetypes and strategies;
- AP economy and tempo problems;
- oppressive locks, infinite/repeating loops, and non-games;
- unclear or contradictory card/rule interactions;
- simulator coverage gaps that prevent trustworthy conclusions.

This is a **diagnostic balance study**, not a release certification.

## 2. Authoritative inputs

Read these files before implementation:

1. `../docs/RULEBOOK.md`
2. `../card-collection/CORE_SET/CORE_SET_100.md`
3. `../card-collection/REVISION/CORE_100_REVISION_PACK_V1.md`
4. `../card-collection/CORE_SET/README.md`
5. `../card-collection/REVISION/README.md`
6. `../card-collection/REJECTION_CANDIDATE/REJECTED_FROM_ACTIVE_POOL.md`

Use original contributor source files only to resolve provenance or source details when needed. All source files outside this folder are read-only.

### Active card pool

- Exactly 98 cards.
- The original 100-card random selection record remains intact.
- Exclude `GEM-006` and `GEM-037`.
- Exclude all 11 IDs listed in the rejection file.
- Do not include any other cards from the 300-card source pool.
- Where a selected card has a revision in `CORE_100_REVISION_PACK_V1.md`, use the revised definition as the active text.
- Do not modify source or revision card text.

Create `card-data/ACTIVE_98_CARDS.json` (or equivalent) as a normalized, self-contained local snapshot. Include source path and whether the definition is original or revised. Also create `card-data/CARD_COVERAGE.md` showing all 98 IDs and effect implementation status.

## 3. Rules to model

Implement the explicit foundations in the Rulebook:

### Duel setup
- Two players, each starts at 3000 HP.
- Each deck contains 20 cards.
- Initial hand is 5 cards per player.
- Maximum hand size is 7.
- Each player normally draws 1 at the start of their turn if hand capacity allows.
- Empty-deck loss is provisional; document the exact chosen timing.
- First player is determined by a dice comparison; ties reroll (provisional).
- First player does not draw on their first turn and cannot attack during that turn.
- Second player draws normally on their first turn.

### Turn order
1. Draw Phase
2. AP Phase
3. Upkeep Phase
4. Main Phase 1
5. Battle Phase
6. Main Phase 2
7. End Phase

Document how priority/response windows are approximated because the Rulebook does not yet define a full chain system.

### AP economy
- Roll four independent dice simultaneously.
- Each die is an integer from 0 through 250 inclusive.
- Add the sum (0–1000) to carried AP.
- AP reserve cap is 1500.
- Unspent AP carries over.
- Each player may reroll all four dice together once per duel; the second result must be accepted.
- Card-specific dice effects must be represented exactly when supported. In particular, inspect `QW-040 — Gambler's Recast`: it grants an additional once-per-duel full reroll that does not consume the normal reroll. Treat this as a card mechanic, not as permission to alter the baseline rule.

### Field and summoning
- 5 Monster Zones per player.
- 3 shared Spell/Trap/Relic Zones per player (the Rulebook says each player has three shared zones; model them separately per player).
- 1 Normal Summon per turn.
- General maximum 2 Monster summons per player per turn, including Normal Summon; explicit card text may override.
- Pay printed AP deployment cost unless the card says otherwise.
- Monsters summoned this turn may attack unless a card/summon rule says otherwise.
- Face-down Defense Monsters flip face-up when attacked; use DEF.
- Monsters have ATK and DEF, not personal HP.

### Battle
- Attack Position vs Attack Position: compare ATK; lower is destroyed and its controller loses the difference; tie destroys both, no damage.
- Attack Position vs Defense Position: compare attacker's ATK to defender's DEF; if ATK is higher, defender is destroyed and its controller loses difference; if DEF is higher, attacker is destroyed and its controller loses difference; tie: neither is destroyed and no damage.
- Direct attack only when opponent controls no Monsters unless an effect explicitly allows it.
- Each Monster normally attacks once per turn; extra attacks require explicit permission/cost.
- Model card effects that modify these rules.

### Other rule modules
- Trap triggers and the provisional same-turn-set restriction.
- Continuous card upkeep and upkeep failure.
- Graveyard ownership and card movement.
- Stored-card state and release rules.
- Frost Marker limits, ATK reduction, freeze duration and cleanup.
- Fusion and Ritual procedures when used by active cards.
- Equipment attachment and cleanup.
- Effect costs paid before resolution unless card says otherwise.
- Card-specific timing, target, duration, destination, and once-per-turn/duel limits.

## 4. Unresolved rules: do not hide them

The Rulebook explicitly leaves some items open, including effect response/chain timing, battle-position changes, duplicate-card limits, precise extra-attack pricing, empty-deck loss timing, and some summon procedures.

Create `ASSUMPTIONS.md` with each unresolved item, chosen simulator assumption, rationale, and expected impact. Keep assumptions conservative and simple. Do not silently convert assumptions into official rules. Where different assumptions could materially change balance, run a sensitivity test if practical and report the difference.

For example, duplicate-card limits are not yet defined. State the deck generator's chosen policy and make it configurable rather than pretending it is official.

## 5. Deck generation and AI

Build several understandable AI styles, not a single omniscient optimizer:

- **Baseline/random:** legal random choices with simple summon/attack heuristics.
- **Aggro:** prioritize board presence, attack pressure, and direct damage.
- **Control:** prioritize protection, negation, removal, and disabling effects.
- **Combo/archetype:** build around compatible archetypes and explicit card synergies.
- **Resource-aware:** preserve AP for high-impact plays and upkeep rather than spending immediately.

AI must obey legal costs, zones, turn limits, hand limits, triggers, and effect timing. It must not inspect hidden opponent cards or future deck order.

Decks must contain 20 cards selected from the active 98-card pool. Generate a balanced mixture of random decks and synergy-aware decks. Record each deck list and its generation method. Avoid building every deck from a perfect hand-picked list; the goal includes measuring average pool behavior.

## 6. 1,000-duel scenario mix

Run exactly 1,000 completed duels, using this target allocation:

| Scenario | Duels | Purpose |
|---|---:|---|
| Random vs Random | 200 | Baseline pool behavior |
| Archetype-focused vs Archetype-focused | 300 | Compare cohesive strategies |
| Combo-focused vs Combo-focused | 200 | Test explicit synergies and snowball potential |
| Strategy matchup (Aggro/Control/Resource-aware) | 200 | Test different AI policies |
| Mirror matches | 100 | Reduce matchup variance and inspect consistency |
| **Total** | **1,000** | |

Use multiple deterministic seeds. Record scenario, seed, player styles, deck IDs/lists, winner, finish reason, turn count, starting player, remaining HP/AP, and relevant event log.

If the simulator cannot finish 1,000 matches due to a genuine blocker, do not fabricate the missing results. Report completed/failed counts and exact causes.

## 7. Metrics and analysis

### Duel-level
- Wins/losses/draws by AI style, deck, archetype and scenario.
- Win rate with sample size; include confidence intervals where meaningful.
- Average, median, and distribution of turn count.
- Finish reason: HP depletion, empty deck, turn cap, draw, unresolved state.
- Average remaining HP and AP.
- AP rolled, spent, carried, wasted at cap, and reroll frequency.
- Summons per turn, attacks per turn, cards drawn/played/discarded.
- First-player advantage.

### Card-level
- Draw frequency, play frequency, summon/activation frequency.
- Win rate when included and when played, with sample sizes.
- Average turn first played.
- Effect trigger frequency and resolution outcomes.
- Cards frequently stranded in hand due to cost/condition.
- Cards rarely played despite being drawn.
- Cards that correlate with wins, losses, or long games.
- Card interactions/combos that repeatedly decide games.

Do not treat correlation as causation. Do not label a card overpowered solely from a tiny sample.

### System-level
- AP generation and cost curve sustainability.
- Whether 3000 HP creates the intended duel length.
- Whether 1500 AP reserve cap is reached too often.
- Whether dice variance overwhelms strategy.
- Dominant or irrelevant archetypes.
- Repeated locks, soft locks, infinite loops, and non-interactive states.
- Rules ambiguities or effects that cannot be implemented faithfully.
- AI bias and simulator blind spots.

## 8. Required deliverables

Create these under `simulation/`:

- `card-data/ACTIVE_98_CARDS.json` — normalized local snapshot.
- `card-data/CARD_COVERAGE.md` — 98-card implementation/coverage matrix.
- `engine/` — duel state, turn flow, AP, zones, battle, effects.
- `ai/` — deck builders and AI policies.
- `tests/` — deterministic, rules, card-effect, and invariant tests.
- `scenarios/` — reproducible scenario definitions.
- `results/` — raw machine-readable match results and summary data.
- `reports/SIMULATION_REPORT.md` — main findings and recommendations.
- `reports/CARD_BALANCE.md` — card-level analysis with sample sizes.
- `reports/RULES_AND_ENGINE_ISSUES.md` — ambiguities, contradictions, unsupported effects, and engine defects.
- `ASSUMPTIONS.md` — explicit provisional choices.
- `README.md` — exact setup, test, smoke-test, and 1,000-match commands.

Keep raw output compact enough to inspect. Use JSON/CSV as appropriate. Include simulator version and seeds.

## 9. Final report format

The first page of `SIMULATION_REPORT.md` must answer:

1. Did 1,000 duels complete?
2. Are results trustworthy enough to guide another card revision pass? Why/why not?
3. What are the 5 most important balance findings?
4. What are the 5 most important rules/engine issues?
5. Which cards/archetypes deserve immediate human playtesting?
6. Should the 98-card pool be revised before asset production?

For every recommendation, link it to match data, tests, or a clearly stated limitation. Separate:
- confirmed simulator defects;
- strong balance signals;
- weak/low-sample signals;
- unresolved rules assumptions;
- ideas for human playtesting.

## 10. Completion checklist

- [ ] All 98 active card IDs verified; no rejected/excluded cards.
- [ ] Revision overlay precedence applied.
- [ ] Local card snapshot and provenance created.
- [ ] Rule assumptions documented.
- [ ] Engine tests pass.
- [ ] Seeded replay is deterministic.
- [ ] Smoke tests pass.
- [ ] 1,000 completed duels run (or exact blocker reported).
- [ ] Raw results saved.
- [ ] Three required reports completed.
- [ ] All changes are confined to `simulation/`.
- [ ] Final response summarizes what was built, commands to run, test status, match count, key findings, and limitations.
