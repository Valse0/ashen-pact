# Implementation Roadmap

## Milestone 0 — Foundation
- Phaser 3 + TypeScript + Vite scaffold; Capacitor config; 1600×900 landscape FIT canvas.
- Agent guardrails and Gemini implementation brief.
- Existing design/source/simulation/assets remain untouched.

## Milestone 1 — Runtime data and domain
- Verify the 98-card snapshot, IDs, exclusions, source/revision provenance.
- Build typed runtime adapters without changing source data.
- Implement state, zones, legality, deterministic dice/AP, phases and baseline combat as pure TypeScript.
- Add tests for invariants and rule foundations.

## Milestone 2 — Board presentation
- Symmetric landscape board: opponent top, local player bottom.
- Five Monster Zones + three shared Spell/Trap/Relic Zones per player.
- HUD, deck/hand/graveyard, dice/AP, phase controls and card interactions.
- Inspect asset archives; extract only selected used assets and document licensing.

## Milestone 3 — Playable local loop
- Setup, opening hands, first-player rules, draw/AP/upkeep/main/battle/end phases.
- Summon limits, AP costs, card placement, graveyard movement and baseline battle.
- Local hot-seat turn handoff and readable event log.

## Milestone 4 — Effects
- Implement effects incrementally by family; preserve raw card text.
- Explicitly track implemented/partial/unsupported effects and add tests.
- No balance changes without owner approval.

## Milestone 5 — Platform verification
- Desktop browser and Android touch tests.
- Capacitor sync, landscape configuration, safe-area/scaling/lifecycle/performance checks on a physical Android device.

## Definition of first playable
A user can start a local duel, play legal cards, roll AP dice, summon monsters, pass turns and resolve baseline attacks on desktop browser and Android touch, with repeatable automated tests.
