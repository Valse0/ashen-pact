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

## Visual and asset pass — 2026-12-02

### Implemented

- Inspected source archive inventories and available license/readme documents without modifying source material under `assets/`. Added `docs/ASSET_PACK_CLASSIFICATION.md` with fit decisions for every archive and loose asset found at the asset root.
- Reworked the menu to use the dark-fantasy title frame and a click/tap `ROLL FOR INITIATIVE` entry with dice motion before deterministic duel setup. Board panels, dividers, controls, life emblems and fonts use the matching Classic Dark Fantasy UI family.
- Replaced plain hand rectangles with separate AshenDeck Monster/support frames. Cards show data-backed name, type, a rules-text excerpt and AP cost; Monsters also show ATK/DEF. Selected-card details show the longer raw/revised effect text and coverage status. The opponent's opening hand is represented by hidden card backs.
- Added four action-dice visual slots, roll values and a total/reserve readout. Integrated card selection, placement, AP, combat and victory audio cues from the card battle sound pack.
- Extracted only selected assets listed in `public/assets/ASSET_MANIFEST.md`; source archives remain untouched. Dice archive licensing remains unknown. No unrelated painterly card faces were used because their baked-in names, stats, costs and text do not belong to Ashen Pact.

### Limitations

- The DICE archive's included readme did not provide license terms. License status needs confirmation before distribution.
- Dice GIFs are visual dice. Numeric values shown in play come from deterministic game rules; they are not read from image frames. The opening motion presents the existing first-player roll.
- Card frame art is generic; no verified Ashen Pact-specific illustration mapping was found. Effects remain unsupported as documented above.

### Changed paths in this pass

- `src/game/scenes/BootScene.ts`, `src/styles.css`
- `public/assets/ASSET_MANIFEST.md`, `public/assets/dark-fantasy-ui/`, `public/assets/ashen-deck/`, `public/assets/dice/`, `public/assets/audio/`
- `docs/ASSET_PACK_CLASSIFICATION.md`, `docs/IMPLEMENTATION_NOTES.md`

### Verification

- `npm run typecheck`: exit 127, `tsc: not found`.
- `npm test`: exit 127, `vitest: not found`.
- `npm run build`: exit 127, `tsc: not found`.
- Retried `npm install` with approved network access; it exited 146 after npm reported `ETIMEDOUT` while reading from the registry. No `node_modules/` or `package-lock.json` was produced, so the three code checks remain unverified in this environment.
- `git diff --check` passed. A runtime asset path check confirmed all 25 manifest-listed files are present.
- Android packaging/device verification remains unavailable and was not attempted in this visual pass.

## Board UI/UX pass — 2026-12-03

### Implemented

- Repositioned the duel into distinct rival, center-control, and active-player bands. Opponent and active Monster Zones remain five each; their shared support rows remain three each. Dice and action controls stay in the center strip between the rows.
- Improved zone wells with inner surfaces and state borders, added compact zone labels, and kept the player summaries and hand away from the center controls.
- Reworked the hand presentation to show evenly spaced, selected cards with data-backed type, AP, Monster stats, and a short rules excerpt. Tapping a selected card opens a larger detail view; long text can be read by scrolling. The detail view strips lottery/source/provenance and revision metadata and states honestly when the effect is unsupported.
- Replaced one-line deck/grave/exile messages with inspectable card lists. Selecting a listed card opens the same full detail view. Clicking occupied active support zones opens the card detail; empty support zones still accept legal set/play intents.
- Added phase/next-phase text, current AP and dice total/reserve, and consistent hover/press/disabled button states. The once-per-duel reroll remains the existing full four-die reroll. No individual die-change rule exists in the current domain.
- Adjusted the existing domain test fixture so the empty-deck loss assertion performs a required draw with room in hand. This aligns the test with the existing hand-cap behavior and does not change game rules.
- Scoped Vitest's include pattern to `tests/**/*.test.ts`, so the read-only legacy CommonJS suite under `simulation/` is not incorrectly loaded by Vitest in this ESM app.

### Changed paths

- `src/game/scenes/BootScene.ts`
- `vite.config.ts`
- `tests/domain.test.ts`
- `package.json`
- `package-lock.json`
- `docs/IMPLEMENTATION_NOTES.md`

No card data, rules, balance values, simulation files, source archives, or runtime assets were changed in this pass.

### Verification

- `npm install`: completed; produced `package-lock.json`. npm reported 7 audit findings (3 moderate, 2 high, 2 critical); no automatic dependency changes were applied.
- `npm run typecheck`: passed.
- `npm test`: passed, 1 test file / 15 tests.
- `npm run build`: passed. Vite reports a 1.62 MB minified JavaScript chunk (377 kB gzip) over its 500 kB advisory threshold.
- `git diff --check`: passed.
- The board retains the 1600×900 Phaser `Scale.FIT` configuration. No browser screenshot, alternate viewport, physical Android device, touch interaction, card overlay interaction, or Vercel deployment was available for runtime verification. Android orientation/package verification remains outstanding.

### Limitations and next step

- Card effects remain unsupported as in the existing implementation; UI messaging does not imply they execute. Spell/Relic activation remains unavailable, and Exile has no current movement mechanic, so the real area is shown empty unless domain state contains cards.
- The detail view supports wheel scrolling on desktop and touch scroll interaction via the game pointer input still needs device verification.
- Next step: run the board in desktop and Android landscape at target and narrow landscape aspect ratios, confirm the detail/list interactions with mouse and touch, then address any measured layout defects.

## Menu and footer redesign — 2026-12-03

### Implemented

- Rebalanced the title screen into a left information/action column and a right dice vignette using the existing title frame, recessed panel, dice, emblems, button and divider assets. The three game facts now sit in their own compact panels.
- Reworked the duel footer into three clear areas: active-player summary on the left, a narrower centered hand rail, and deck/graveyard/exile access on the right. This removes the previous overlap between the player summary, hand cards and resource controls.
- Reduced hand card rendering to fit the available central rail while retaining the pack's card frames, emblems, stat badges and cost badges. Enlarged the shared button hit area for easier mouse and touch use.

### Changed paths

- `src/game/scenes/BootScene.ts`
- `docs/IMPLEMENTATION_NOTES.md`

### Verification

- `npm run typecheck`: passed.
- `npm test`: passed, 1 test file / 15 tests.
- `npm run build`: passed; Vite reports the existing large JavaScript chunk advisory (1,619.40 kB minified, 377.31 kB gzip).
- No runtime screenshot/device preview was available in the editing environment.

### Limitations and next step

- The title and footer have been adjusted at the approved 1600×900 logical size. Narrow landscape scaling and touch target feel still need a visual runtime pass.
- Next step: preview the menu and duel at desktop and Android landscape sizes, then tune any clipping or legibility issues found.

## Main menu and language support — 2026-12-03

### Implemented

- Added Spanish alongside the existing English and Turkish options in the shared translation helper, with language selection persisted in local storage.
- Added Spanish selection to both the title menu settings and in-duel settings. The selected language is shown in the settings view, and title-menu selection feedback is visible.
- Initially kept the supplied combined menu artwork as the title background; this was replaced in the follow-up asset correction below.
- Expanded translation coverage for the title menu, settings, board labels and common duel controls.

### Changed paths

- `src/i18n.ts`
- `src/game/scenes/BootScene.ts`
- `docs/IMPLEMENTATION_NOTES.md`

### Verification

- `npm run typecheck`: passed.
- `npm test`: passed, 1 test file / 15 tests.
- `npm run build`: passed; Vite reports the existing large JavaScript chunk advisory (1,627.14 kB minified, 380.23 kB gzip).
- `git diff --check`: passed.

### Limitations and next step

- Some dynamically composed event and card content remains in its source language; translation covers fixed interface strings and common phases/actions.
- Browser tab closing is controlled by the browser, so Quit provides guidance instead of forcibly closing the page.
- Next step at that checkpoint: inspect the title menu and language panel at desktop and mobile-landscape sizes.

## Layered title menu correction — 2026-12-03

### Implemented

- Replaced the combined title image as the active background with a newly generated 16:9 pixel-art landscape showing a ruined gothic castle, crimson moon, storm sky and misty terrain. The new background contains no text, logo, buttons, UI or foreground character.
- Extracted the supplied Ashen Pact wordmark to its own transparent PNG layer and kept the original combined image unchanged.
- Created a transparent three-frame menu-button sprite sheet for normal, hover and pressed states. The title screen uses those frames as clickable controls instead of painting black bars or backing rectangles in Phaser.
- Rendered the localized menu labels in Cinzel and wired the sprite sheet into the existing Play, Settings, Credits and Quit actions.
- Added all three menu assets to the runtime asset manifest with source and license notes.

### Changed paths

- `src/game/scenes/BootScene.ts`
- `public/assets/main-menu-landscape.png`
- `public/assets/main-menu-logo.png`
- `public/assets/main-menu-buttons.png`
- `public/assets/ASSET_MANIFEST.md`
- `docs/IMPLEMENTATION_NOTES.md`

### Assets and limitations

- The background was generated with PixelLab (one generation credit; job `7b47a418-a537-40c0-a6e9-37caa11665ef`). PixelLab's current terms should be checked before commercial distribution.
- The logo layer was extracted from the user-provided combined artwork. Its source license was not included, so preserve any rights/attribution requirements supplied with that image.
- The new title layout has not yet been inspected in a running browser at desktop or mobile-landscape sizes.

### Verification

- `npm run typecheck`: passed.
- `npm test`: passed, 1 test file / 15 tests.
- `npm run build`: passed; Vite reports the JavaScript chunk advisory (1,627.55 kB minified, 380.31 kB gzip).
- `git diff --check`: passed.

### Next step

- Visually inspect the new title layout in a running browser at desktop and mobile-landscape sizes, then adjust positions if needed.
