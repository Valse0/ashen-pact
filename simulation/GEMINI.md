# Gemini CLI Instructions — Ashen-Pact Simulation

You are working inside `Ashen-Pact/simulation/`. This is a strict sandbox by repository convention: **all writes must remain under the current directory**.

## Mission

Complete the work described in `TASK.md`: build a small, auditable, reproducible simulator for the 98 active Core Set cards, validate it with tests, run 1,000 duels, and report card/rule/balance findings.

## Non-negotiable boundaries

- Before coding, read all source-of-truth files listed in `README.md` and inspect the repository's current state.
- Treat all source files outside `simulation/` as read-only.
- Never edit root package files, game code, card source files, Rulebook, revision pack, master index, or any other project files.
- Do not run formatters or scripts that might rewrite files outside this directory.
- Do not add dependencies to the repository root. Prefer Node.js built-ins.
- Do not restore excluded cards. The active card pool is exactly 98 IDs. `GEM-006` and `GEM-037` are excluded from the selected 100; the other 9 rejected cards are also excluded.
- The revision overlay takes precedence over original card text for revised IDs. Keep original and revised text traceable in the local snapshot.
- Do not rebalance cards or rewrite their effects. Report suspected overpowered, weak, ambiguous, or unimplemented cards only.
- Do not invent certainty. If a rule is unspecified, record the assumption in `ASSUMPTIONS.md`, explain why it was needed, and show how it may affect results.
- Never fabricate test results or claim 1,000 matches completed unless raw output confirms it.

## Working method

1. **Inventory first:** identify exactly 98 active unique card IDs and verify exclusions. Create a normalized local snapshot under `simulation/card-data/`. Preserve card IDs, names, type, archetypes, stats, costs, summon requirements, triggers, effects, durations, and source/revision provenance. Flag missing or ambiguous fields; do not infer silently.
2. **Rules audit:** translate the Rulebook into an explicit implementation checklist. Separate accepted foundations from provisional rules and unresolved items.
3. **Design the smallest reliable engine:** use a clear state model and deterministic seeded random number generator. Keep the simulator standalone. Prefer plain JavaScript/ES modules and Node's built-in test runner unless a strong reason requires otherwise.
4. **Implement in layers:** core turn/phase flow, AP economy, zones, draw/hand/deck, summon limits, battle, card effects, then AI policies. Add tests as each layer is implemented.
5. **Effect coverage:** account for all 98 active cards. For any effect that cannot be implemented faithfully, mark it unsupported/approximate and exclude that card from claims requiring full fidelity. Do not quietly replace its effect with a generic one.
6. **Validate before scale:** run unit tests, deterministic replay checks, invariant checks, and a small smoke batch. Fix simulator bugs before the full batch.
7. **Run exactly 1,000 completed duels** across the scenario mix in `TASK.md`, unless a documented blocker makes this impossible. If fewer complete, report the exact count and reason.
8. **Analyze:** report win rates with sample sizes, confidence intervals where appropriate, card usage and outcomes, deck/archetype performance, AP/HP/turn economy, draw/empty-deck outcomes, repeated loops/locks, and anomalies. Do not rank a card from tiny samples without warning.
9. **Final review:** ensure every output is inside this directory, all commands work from this directory, and reports link to raw data and known limitations.

## Required quality gates

- Exactly 98 active unique card IDs in the snapshot; zero excluded IDs.
- No card text is silently altered.
- Every implemented effect has at least one meaningful test or is explicitly classified as untested.
- Same seed + same simulator version + same inputs produce identical results.
- Match logs are sufficient to reproduce and investigate a result.
- The report distinguishes engine defects from card/rule design problems.
- Reports state clearly that simulated AI matches are not human playtests.

Work autonomously within these boundaries. Do not ask the owner to approve ordinary implementation decisions; document reasonable assumptions and continue. Stop only for a genuine blocker that cannot be resolved without changing files outside this directory.
