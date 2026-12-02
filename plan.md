# Ashen-Pact — Implementation Plan

**Current branch:** `infrastructure/mcp-foundation`  
**Architecture decision:** Phaser 3 + TypeScript + Vite; desktop browser + Android; landscape duel; Capacitor after browser MVP.

## Current phase: Audit and preparation

- [x] Confirm target platforms and landscape duel orientation.
- [x] Select shared-codebase architecture.
- [x] Inspect Rulebook v0.2 and record provisional/open rules.
- [x] Inspect simulation source and identify unsupported claims.
- [ ] Verify Gemini CLI MCP connections on the development machine.
- [ ] Inspect uploaded asset archives visually; create contact sheets.
- [ ] Record asset licenses, source paths and intended usage.
- [ ] Create a curated shortlist without moving/deleting original uploads.
- [ ] Review active card data and effect complexity for implementation planning.

## Phase 1: Minimal playable foundation

- [ ] Create minimal Phaser + TypeScript + Vite project scaffold.
- [ ] Add strict TypeScript, linting and test runner.
- [ ] Define typed card-definition and card-instance schemas.
- [ ] Implement deterministic RNG and four-die AP module.
- [ ] Implement duel/player state and zone model.
- [ ] Implement turn/phase state machine.
- [ ] Implement draw, summon legality and AP payment.
- [ ] Implement attack/defense/direct battle resolution.
- [ ] Add focused unit tests for every approved rule above.

## Phase 2: First playable duel

- [ ] Build landscape duel board with 5 Monster Zones and 3 back-row zones per player.
- [ ] Add hand, deck, graveyard, HP, AP, dice and phase UI.
- [ ] Connect UI actions to validated engine commands.
- [ ] Complete deterministic local hot-seat match flow.
- [ ] Run Playwright browser tests and record screenshots/results.

## Phase 3: Card effects and opponent

- [ ] Categorize all active cards by effect mechanic and complexity.
- [ ] Implement effect handlers in small tested batches.
- [ ] Keep effect coverage honest: implemented, partial, unsupported.
- [ ] Add local AI only after human-vs-human hot-seat rules are stable.

## Phase 4: Presentation and Android

- [ ] Integrate curated assets and animation.
- [ ] Add audio and accessibility/readability pass.
- [ ] Add Capacitor Android wrapper.
- [ ] Verify landscape lock, touch input, safe areas and app resume on device.

## Guardrails

- Do not edit approved card text or rules without owner approval.
- Do not treat the existing 1,000-match simulation as card-balance evidence; its AI and effect coverage are incomplete.
- Do not claim asset review until archives have been opened and visuals inspected.
- Do not add online multiplayer, monetization or 3D requirements to the first MVP.
- Work on this feature branch; do not merge to main without owner approval.
