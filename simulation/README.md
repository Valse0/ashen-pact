# Ashen-Pact Simulation Workspace

This directory is the only permitted write area for the Gemini CLI simulation task.

## Goal

Build a reproducible, rules-aware simulator for the **98 active Core Set candidates** and run **1,000 simulated duels**. Produce evidence-based balance and rules reports.

## Source-of-truth files (read-only)

- `../docs/RULEBOOK.md`
- `../card-collection/CORE_SET/CORE_SET_100.md`
- `../card-collection/REVISION/CORE_100_REVISION_PACK_V1.md`
- `../card-collection/CORE_SET/README.md`
- `../card-collection/REVISION/README.md`

The Core Set file preserves the original random draw of 100. The active pool is 98: `GEM-006` and `GEM-037` are excluded. The 11 cards in `../card-collection/REJECTION_CANDIDATE/REJECTED_FROM_ACTIVE_POOL.md` are excluded and must not be restored. Revision-pack text overrides the corresponding original card text. Original contributor files must remain untouched.

## Working rules

1. Read `GEMINI.md` and `TASK.md` before doing any work.
2. Write, create, edit, and delete files only inside this `simulation/` directory.
3. Do not modify or generate commits to any file outside this directory.
4. Do not change card text, costs, stats, effects, the Rulebook, the Core Set, or the revision pack. Report suspected problems; do not silently repair them.
5. Do not claim a card or rule is implemented unless there is code and a test proving it.
6. Keep every match reproducible from its seed. Record seeds and simulator version in reports.
7. Clearly distinguish implemented rules, provisional assumptions, approximations, and unsupported effects.
8. Do not use a simulation result as proof of real-world balance. Explain model limitations.

## Expected deliverables

See `TASK.md`. At minimum, create a local normalized 98-card snapshot, a simulator, tests, reproducible scenario/deck generation, raw machine-readable results, and concise Markdown reports.

## Suggested commands

The implementation should provide simple commands documented in its own `package.json` or README. Prefer Node.js built-ins and zero external dependencies so it can run without changing the repository's root setup.
