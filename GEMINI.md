# Ashen-Pact — Gemini CLI instructions

Follow `AGENTS.md` as the governing workflow. Read `tools/mcp/README.md`, `docs/TECHNICAL_ARCHITECTURE.md` and `plan.md` before work.

## Owner-approved technical direction
- Desktop browser + Android from one shared codebase.
- Landscape duel layout.
- Phaser 3 + TypeScript + Vite.
- Capacitor is deferred until the browser MVP is stable.
- The rules engine must remain pure TypeScript and independent of Phaser/UI.
- Online multiplayer is out of scope for the first MVP.

Do not change this architecture without the owner's approval. Do not start broad gameplay implementation until the asset audit and the first implementation task plan are reviewed. The next work is to inspect asset archives visually, create contact sheets, record licenses and recommend a coherent curated subset. Do not select assets by filename alone.

## Source-of-truth rules
- The approved Rulebook, active card set and revision pack are authoritative.
- Never invent, simplify, silently reinterpret or silently omit rules or card effects.
- The current simulation report overstates card-effect and AI coverage. Inspect source code; do not present its 1,000 matches as card-balance evidence.
- Mark card effects honestly as implemented, partial or unsupported.
- Do not modify approved cards/rules, delete/move uploaded assets, or silently alter scope.

## MCP use
- Task Master: maintain task graph, dependencies and acceptance criteria.
- Context7: retrieve current Phaser, TypeScript, Vite and Capacitor docs when needed.
- Playwright: browser interaction and regression tests after a runnable build exists.
- Sequential Thinking: support complex analysis; verify claims against source/tests.
- Blender: optional only if a 3D asset workflow is justified; it is not a project dependency.

Verify MCP connectivity with Gemini CLI `/mcp list`. Report disconnected servers and prerequisites; never claim a tool is connected unless verified. Never store secrets in the repository.

## Evidence and reporting
Inspect before changing. Make the smallest scoped change, run focused tests, report exact commands/results, and update `plan.md` and `reports/`. Do not claim builds, tests, asset reviews or simulations succeeded without evidence. Work on the feature branch; never push directly to main.
