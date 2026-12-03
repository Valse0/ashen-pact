# Implementation Notes

## First playable checkpoint — 2026-12-02

### Implemented

- Kept the approved Phaser 3 + strict TypeScript + Vite + Capacitor 7 foundation and 1600×900 FIT canvas.
- Added a typed adapter for the read-only 98-card snapshot. It retains each source `rawText` and imports the matching approved revision section separately when one exists.
- Verified 98 unique active IDs, all 98 appear in the provisional Core 100 selection, the only two selected-but-inactive IDs are GEM-006 and GEM-037, and none of the 11 rejected IDs is active.
- Parsed runtime types from explicit card text: 43 Monsters, 21 Spells, 16 Traps and 18 Relics. All 98 have a parseable AP cost; every Monster has ATK/DEF. Two Monsters do not have a parsed summon method and remain unavailable for summoning.
- Added pure TypeScript duel setup, seeded randomness, opening hands, 20-card decks, 3000 HP, 5 Monster Zones, 3 shared support zones, draw/hand cap, AP dice/reserve/reroll, phase progression, Normal Summon restrictions, face-down defense reveal, baseline combat, direct attacks, Graveyard movement, winner detection and event log.
- Added a Phaser hot-seat board with player handoff curtain, clickable cards/zones, Monster summoning, face-down Trap setting, phase controls, attack mode and dice reroll.
- Extracted four UI textures from the existing pixel UI archive. The table, cards, labels and counters are drawn in Phaser. See `public/assets/ASSET_MANIFEST.md`.
- Added domain tests and a 98-card runtime effect coverage matrix. No card-specific effects are implemented; the UI and rules reject unresolved effects rather than executing no-op substitutes.

### Source conflicts and assumptions

- The Core Set README still describes the 14 selected Meta AI cards as summaries/source-completeness holds, while the approved revision pack provides complete draft text for those cards. The runtime uses the revision pack where present and preserves the source snapshot text alongside it. The revision pack labels these drafts as not balance-tested or release-approved.
- The active snapshot's top-level schema has only ID, name, contributor, type, provenance and raw text. Nine Meta AI entries have `type: Unknown`; their types and fields are read from the revision pack when it supplies them. Any field that cannot be read remains unknown; a Monster with missing ATK/DEF cannot be summoned or used in battle.
- **Source conflict:** 31 of the snapshot's top-level `type` values disagree with the card's own `Type` declaration in `rawText` or its approved revision section (including AP-CG-020, CL-022, GEM-008, QW-024 and others). The typed adapter uses the explicit card declaration in raw/revised text as the runtime type and retains the original snapshot record unchanged. This is recorded rather than silently treating the snapshot's `type` field as canonical.
- The Rulebook says the higher first-player roll starts and ties reroll, but does not specify the die. The simulator assumption uses one 0–250 roll per player and rerolls ties. This only determines the starting player.
- The Rulebook leaves deck construction unresolved. The first playable uses the first 20 cards with a known runtime type and AP cost from the active snapshot as the same deterministic sample deck for both players. This is a temporary setup choice, not a deck-building rule.
- Empty-deck loss is provisional in the Rulebook. The first playable ends the duel when a required draw cannot be made.
- Special Summons, Tribute/Fusion/Ritual procedures, upkeep effects, spell effects, trap triggers, relic effects and effect timing are not implemented. Only explicitly identified Normal Summons are allowed. Traps can be set but do not activate.
- Battle-position changes follow the simulator's provisional convention: once per turn in a Main Phase, only if the Monster was not summoned or attacked that turn. This is reversible and is not asserted as a finalized Rulebook rule.

### Verification status

- `npm install` was attempted but could not reach `https://registry.npmjs.org/` (`EAI_AGAIN`); no lockfile or dependencies were produced.
- `npm run typecheck` exited 127 (`tsc: not found`); `npm test` exited 127 (`vitest: not found`); `npm run build` exited 127 (`tsc: not found`). The checks cannot run until dependencies are installed.
- Android native project has not been generated; no Android SDK/device verification was available.
- PixelLab is registered in the global Codex config at `/root/.codex/config.toml` with the user-supplied endpoint and bearer credential. The current agent session did not expose its tools after configuration; restart/reload Codex to discover and use them. The current board uses the inspected local pixel UI textures instead.

### Next step

Restore npm registry access, run dependency installation to create `package-lock.json`, then run and fix the three required web checks before proceeding to more card-effect families.
