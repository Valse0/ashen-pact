# Gemini CLI — Ashen Pact Game Implementation Brief

You are the implementation agent for Ashen Pact. Turn the existing repository into the first genuinely playable local card duel. The owner has approved the architecture and game direction. Do not redesign them.

## Mandatory reading before edits
Read completely: `GEMINI_START_HERE.md`, `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/IMPLEMENTATION_ROADMAP.md`, `docs/RULEBOOK.md`, `card-collection/CORE_SET/CORE_SET_100.md`, `card-collection/REVISION/CORE_100_REVISION_PACK_V1.md`, `card-collection/CORE_SET/README.md`, `card-collection/REVISION/README.md`, `card-collection/REJECTION_CANDIDATE/REJECTED_FROM_ACTIVE_POOL.md`, `simulation/README.md`, `simulation/GEMINI.md`, `simulation/card-data/CARD_COVERAGE.md`, and `simulation/card-data/ACTIVE_98_CARDS.json`. Then inspect the actual tree, scaffold and asset archives. Do not infer missing information.

## Fixed architecture — not negotiable
- Phaser 3 + strict TypeScript + Vite + Capacitor 7.
- One shared codebase: PC desktop browser and Android app.
- Duel board landscape, logical resolution 1600×900, proportional FIT scaling.
- Phaser is presentation/input only. Pure TypeScript domain modules own rules and state.
- First playable release is local/offline hot-seat. No backend or online multiplayer.
- Do not add React, Electron, Tauri, another engine, or speculative frameworks.

## Mission and priority
Build a small complete playable vertical slice, not a static mockup and not a sprawling unfinished architecture. Prioritize in this order:
1. Verify scaffold and authoritative data.
2. Build/test pure game domain.
3. Render the landscape duel board and wire real interactions.
4. Complete local two-player turn loop and baseline combat.
5. Add active card effects incrementally.
6. Verify desktop browser and Android packaging/input.

## Phase A — inspect and verify data
1. Install dependencies; generate and commit the package lock.
2. Inspect `simulation/card-data/ACTIVE_98_CARDS.json` schema and confirm exactly 98 unique active IDs. Check excluded IDs and the 11 rejected IDs against the rejection document. Do not assume the 100-card provisional selection is the playable 98.
3. Trace active cards to source and revision overlay. Preserve IDs, original text, revised text, type, archetypes, stats, costs, summon requirements, triggers, targets, durations, destinations and provenance.
4. Create a typed runtime adapter under `src/cards/data/`. Never rewrite the source snapshot or card documents. Keep raw effect text alongside parsed fields. Unknown/ambiguous parsing must be flagged, not guessed.

## Phase B — domain model first; no Phaser imports
Use small modules under `src/game/`. Suggested boundaries (adjust only if a smaller structure is clearly better):
- `domain/`: CardDefinition, CardInstance, PlayerState, DuelState, Zone, BattlePosition, TurnPhase, EffectStatus.
- `state/`: duel creation, state invariants and controlled transitions.
- `rules/`: legal action checks, draw/hand rules, card play, summon and attack restrictions.
- `dice/`: injectable seeded RNG; four independent integers 0–250; baseline once-per-duel full reroll; explicit card-granted rerolls when supported.
- `ap/`: roll sum, carried AP, 1500 cap, payment and insufficient-funds rejection.
- `turns/`: Draw, AP, Upkeep, Main 1, Battle, Main 2, End; first-player first-turn exceptions.
- `combat/`: attack-vs-attack, attack-vs-defense, face-down defender reveal, direct attacks and per-turn attack tracking.
- `effects/`: effect registry/status model. Unsupported effects must remain explicit; never silently substitute generic behavior.
- `services/`: application use-cases connecting domain actions to the UI.
All of this must run in tests without Phaser or a browser. Use deterministic injected randomness; avoid hidden global random calls.

## Phase C — assets and board presentation
1. Inspect existing archives in `assets/`; do not bulk extract everything.
2. Select a coherent dark-fantasy stone-table direction. Preserve all original archives.
3. Extract only files actually used to `public/assets/`. Create `public/assets/ASSET_MANIFEST.md` with source archive/path, extracted path, use, and license/attribution status. Mark unknown licenses as unknown; do not imply commercial clearance.
4. Create the board in Phaser scenes. Opponent is at the top, local player at the bottom. Both sides are symmetric and have exactly five Monster Zones and three shared Spell/Trap/Relic Zones. Add a clear center divider, four dice/AP readout, turn/phase indicator, deck/hand/graveyard/exile access and player HUD.
5. Background/decor may be image-based. Zone slots, card frames, counters, text, HUD, selection/hover/touch feedback and interactions should be code-rendered and responsive.
6. Support mouse/keyboard on PC and touch on Android. No essential hover-only actions. Make targets comfortable on phone landscape and text readable.

## Phase D — first complete playable loop
Implement and test:
- Two local players, 3000 HP each.
- 20-card decks, 5-card opening hands, maximum hand size 7.
- First player determined by dice; tie behavior is provisional and must be recorded.
- First player skips the first draw and cannot attack during that first turn; second player draws normally and may battle.
- Turn order: Draw → AP → Upkeep → Main 1 → Battle → Main 2 → End.
- Four independent 0–250 dice; total 0–1000; add carried AP; cap at 1500; baseline once-per-duel full reroll (second result accepted).
- Five Monster Zones and three shared Spell/Trap/Relic Zones per player.
- One Normal Summon per turn; normally maximum two Monster summons per turn, unless explicit card text overrides.
- Face-up Attack, face-up Defense and permitted face-down Defense placements.
- Draw, play/set, AP payment, explicit upkeep and graveyard movement.
- Baseline battle math exactly as written in Rulebook: Attack-vs-Attack lower ATK is destroyed and its controller loses the difference; tie destroys both with no damage. Attack-vs-Defense higher value destroys the lower-side Monster and its controller loses the difference; tie neither is destroyed and no damage. Direct attack only when opponent has no Monsters unless an effect allows it.
- Each Monster normally attacks once per turn; additional attacks require explicit permission/cost.
- Local hot-seat turn handoff and a readable event log.
Every visible essential control must work; no decorative fake buttons.

## Rule values and caution
- HP 3000; deck 20; opening hand 5; max hand 7.
- AP dice 4 × integer 0–250; reserve cap 1500.
- Zones: 5 Monsters + 3 shared Spell/Trap/Relic per player.
- Monsters have ATK/DEF, not personal HP.
- 1 Normal Summon and general maximum 2 Monster summons per turn.
- Keep accepted rules distinct from provisional/undefined rules. Record each implementation assumption in `docs/IMPLEMENTATION_NOTES.md` with rationale and effect on play.
- Do not invent a complicated chain/priority system. Implement the smallest reversible interpretation of unspecified timing.

## Phase E — effects and honest coverage
Do not attempt all 98 card effects before the basic duel loop works. Then implement by effect family, with tests. Maintain a coverage table that marks each active card as implemented, partial, unsupported, or not reviewed. Preserve exact raw text. Never claim full effect coverage unless implemented and tested. No card text/cost/stat balancing without explicit owner approval.

## Phase F — verification
Run and report actual results for:
- `npm run typecheck`
- `npm test`
- `npm run build`
Add tests for 98-card data integrity, initial state, deck/hand limits, dice range/sum/replay/reroll, AP cap/payment, phase order, first-turn rules, zones, summon limits, face-down reveal, attack outcomes and direct attacks. Fix regressions. Do not fabricate test output.
For Android: generate native project once, sync, configure landscape activity/manifest, and test on a physical device if available. Do not claim physical verification if unavailable. If Android SDK/device is unavailable, finish all web verification and write exact remaining Android steps.

## Absolute prohibitions
- Do not modify, rename, move, delete, reformat or regenerate existing `cards/`, `card-candidates/`, `card-collection/`, rule/design/lore documents, revision files, simulation files, or existing `assets/` archives.
- Do not restore excluded cards or include any rejected IDs.
- Do not edit `simulation/card-data/ACTIVE_98_CARDS.json`.
- Do not rebalance or rewrite card text/costs/stats.
- Do not bulk extract assets or ignore licensing.
- Do not add online multiplayer, backend, accounts, ads, purchases, analytics or cloud saves.
- Do not change the approved architecture.

## Work discipline
Work autonomously on ordinary engineering details. Prefer small, testable increments. Keep dependencies minimal. Do not ask the owner to approve every file or ordinary implementation decision. If a genuine source contradiction blocks a rule, document it and continue with the unambiguous parts. If context/time is running low, stop at a clean checkpoint and write exact continuation instructions in `docs/IMPLEMENTATION_NOTES.md`; never leave half-written files.

## Required final report
List: actual playable features; exact created/changed paths; commands run and their real outputs; typecheck/test/build status; 98-card integrity and effect coverage counts; assets extracted and license status; assumptions/limitations; Android verification status; and the single next step.

Start by reading the mandatory files and inspecting the scaffold. Implement Phase A and the pure domain core before building the full board UI.
