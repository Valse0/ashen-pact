# Ashen-Pact agent operating rules

## Authority and source of truth
- The approved rulebook, active card set, and revision pack are authoritative. Read them before implementation.
- Never invent, simplify, silently reinterpret, or silently omit a game rule or card effect.
- If two sources conflict, stop and report the exact conflict with file paths and excerpts. Do not choose unilaterally.
- The project owner alone approves rule changes, card removal, balance changes, and scope changes.

## Required workflow
1. Inspect the repository and report its actual state before proposing implementation.
2. Maintain a task graph with Task Master and a human-readable `plan.md`.
3. Break work into small tasks with explicit acceptance criteria and dependencies.
4. For every task: inspect relevant source, implement the smallest change, run focused tests, run regression tests, and record evidence.
5. Keep `reports/` updated with test commands, outcomes, known limitations, and screenshots where relevant.
6. Use Context7 for framework/API documentation; cite the version and source used in internal reports.
7. Use Playwright to exercise the running game, not merely compile it.
8. Use visual inspection for all major asset and UI decisions. Generate contact sheets; compare palettes, linework, perspective, lighting, scale, transparency, and resolution. Do not select assets by filename alone.
9. Use Blender MCP only when a 3D workflow is actually selected and Blender is available.
10. Never claim a build, test, asset review, or simulation succeeded unless it was actually executed and evidence is recorded.

## Change safety
- Do not modify approved rules/cards while implementing the game.
- Do not delete, overwrite, rename, or move uploaded assets. Copy selected assets into a curated game-asset directory and record original source paths and licenses.
- Do not add large dependencies or change the game engine without documenting the trade-offs and getting owner approval.
- Keep all third-party MCP tools in `tools/mcp/` as submodules. Do not bundle their source into the game or ship it to players.
- Never commit secrets, API keys, tokens, private URLs, or local machine paths.
- Work on a feature branch; do not push directly to `main`.
- Before any destructive or broad refactor, produce a plan and wait for explicit owner approval.

## Definition of done
A task is done only when its acceptance criteria pass, relevant automated tests pass, browser/manual evidence is captured when applicable, documentation is updated, and remaining limitations are clearly listed.
