# Ashen Pact — Technical Architecture

**Approved baseline:** PC + Android, landscape duel, local/offline first playable release.

## Stack
- Phaser 3 for game rendering, scenes, interaction and effects.
- TypeScript (strict) for game and application code.
- Vite for local development and web builds.
- Capacitor 7 to package the same web build for Android.
- PC target for this milestone is a desktop browser build; do not add Electron/Tauri.

## Separation
1. Domain: pure TypeScript rules, state transitions, legality, dice/AP, combat, effects and turn flow. No Phaser imports.
2. Presentation: Phaser scenes/renderers display state and forward player intents; they never decide rule legality.
3. Platform: browser/Capacitor lifecycle, orientation and input adjustments.

## Display and controls
- Logical canvas 1600×900 (16:9 landscape), proportional `Phaser.Scale.FIT`, centered.
- Mouse/keyboard on PC; touch on Android. Essential actions must not depend on hover.
- Keep controls and text readable within safe margins.
- Configure the generated Android activity for landscape and verify on a real device; do not claim it is done before verification.

## Rule foundations
Use `docs/RULEBOOK.md` as source of truth. Key values: 2 players, 3000 HP each, 20-card deck, 5-card opening hand, 7-card hand cap, four independent 0–250 dice per AP roll, AP reserve cap 1500, 5 Monster Zones and 3 shared Spell/Trap/Relic Zones per player, one Normal Summon and normally at most two Monster summons per turn. Monsters use ATK/DEF and have no personal HP. Provisional rules must remain explicitly provisional.

## Active cards
The simulator contains a 98-card active snapshot at `simulation/card-data/ACTIVE_98_CARDS.json`. Verify it against the Core Set, revision overlay and rejection list before importing. Preserve IDs, provenance and raw effect text. Never edit source documents or the snapshot; never restore excluded/rejected cards; never rebalance. Mark unsupported/uncertain effects honestly.

## Assets
Inspect archives under `assets/` before selecting files. Preserve all original archives. Extract only actually used assets to `public/assets/`; maintain `public/assets/ASSET_MANIFEST.md` with source archive/path, runtime path, purpose and license/attribution status. Do not assume commercial clearance. Board background/decor may be image-based; slots, cards, HUD, labels and interactions should be code-rendered and responsive.

## First playable milestone
A local hot-seat duel must start and run on PC browser and Android: setup, hands/decks, 3000 HP, board zones, dice/AP, turn phases, legal card play/summoning, AP payment, and baseline combat. AI, online multiplayer, accounts, monetization and extensive polish are not blockers.

## Android workflow
`npm run build` → `npm run android:add` once → `npm run cap:sync` → `npm run android:open`. Configure and physically verify landscape orientation after native project generation.

## Non-goals
No backend, accounts, online multiplayer, cloud save, payments, ads, analytics, live service, Electron/Tauri, or large meta-progression system in this milestone.
