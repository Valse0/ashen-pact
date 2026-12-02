# Repository Agent Instructions

- Follow `docs/ARCHITECTURE.md` and `docs/GEMINI_GAME_IMPLEMENTATION_PROMPT.md`.
- The Rulebook and approved active card/revision documents are authoritative. If sources conflict, record the conflict in `docs/IMPLEMENTATION_NOTES.md`; do not silently decide.
- **Read-only:** `cards/`, `card-candidates/`, `card-collection/`, existing design docs including `docs/RULEBOOK.md`, `simulation/`, and all existing files in `assets/`. Never rename, move, delete, reformat, regenerate, or rebalance this material.
- Application code belongs in `src/`; tests in `tests/`; technical docs in `docs/`; selected runtime assets in `public/assets/`.
- Keep pure TypeScript game rules independent of Phaser. Phaser scenes render state and forward player intents; they are not the rules authority.
- Strict TypeScript, deterministic logic, small modules, minimal dependencies. No backend, login, online multiplayer, ads, payments, analytics, or cloud dependency in MVP.
- Inspect before editing. Test with `npm run typecheck`, `npm test`, and `npm run build`. Never fabricate results.
- Maintain `docs/IMPLEMENTATION_NOTES.md` and finish with changed paths, real test results, limitations, and next step.
