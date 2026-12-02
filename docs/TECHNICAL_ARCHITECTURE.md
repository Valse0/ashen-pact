# Ashen-Pact Technical Architecture

**Status:** Approved direction — 2026-12-02  
**Targets:** Desktop browser + Android  
**Duel orientation:** Landscape  
**Engine:** Phaser 3 + TypeScript + Vite  
**Android packaging:** Capacitor, introduced after the browser MVP is stable

## 1. Architectural decisions

- One shared codebase serves desktop browsers and Android.
- Phaser is responsible for 2D rendering, scenes, input and presentation.
- The rules engine is plain TypeScript and must not depend on Phaser, DOM APIs or rendering state.
- Card definitions are data, not hard-coded scene logic. The approved 98-card pool and revision pack remain the source of truth.
- Game state changes only through validated commands/actions. Rendering observes state; it does not decide rules.
- The first playable milestone is a local hot-seat duel. Online multiplayer is explicitly out of scope for the first MVP.
- Landscape is the duel layout. Menus and deck-building may adapt to available screen dimensions, but the duel itself remains landscape-first.
- Touch and mouse input share the same action layer. Keyboard shortcuts may be added for desktop convenience.

## 2. Runtime layers

### Presentation
Phaser scenes render the menu, deck selection and duel board. UI components display cards, zones, dice, AP, HP, phases, logs and prompts. Animations never determine game outcomes.

### Application layer
Coordinates player actions, phase progression, turn transitions, prompts and save/load boundaries. It translates UI input into engine commands and exposes state snapshots to the renderer.

### Rules engine
Pure deterministic TypeScript modules own:
- duel state and player state
- deck, hand, graveyard and field zones
- turn and phase progression
- four-die AP generation, reroll and AP cap
- summon legality and per-turn limits
- battle resolution and direct attacks
- card effect execution through explicit, testable effect handlers
- win/loss conditions

The engine must not import Phaser, browser APIs or UI modules.

### Content layer
Typed card schemas, validated card data, archetypes, effect definitions and deck validation. Natural-language card text remains player-facing text; executable behavior is represented by explicit effect data/handlers. Never infer effect behavior from card prose at runtime.

### Platform layer
Vite builds the browser game. Capacitor wraps the same production web build for Android after the browser MVP is verified. Platform-specific code stays behind a small adapter boundary.

## 3. Proposed source layout

```text
src/
  app/                 # application orchestration and command handling
  content/
    cards/             # validated active card data
    archetypes/
    schemas/
  engine/
    state/
    phases/
    dice/
    actions/
    combat/
    effects/
    rules/
  scenes/
    boot/
    menu/
    deck-builder/
    duel/
  ui/
    components/
    layouts/
    input/
  platform/
    browser/
    android/
  styles/
tests/
  engine/
  content/
  integration/
assets/
  curated/
reports/
docs/
```

This is a logical structure, not a mandate to create every folder immediately. Add folders when the first implementation task needs them.

## 4. Core data and state rules

- Use stable card IDs as identity; card names are display text.
- A card instance on the field is distinct from its immutable card definition.
- Zones store card-instance IDs or typed instances, never Phaser objects.
- Each duel is reproducible from a recorded seed and explicit player actions.
- Randomness is injected into the engine; tests can supply deterministic RNG.
- Every action returns a success/failure result with a structured reason.
- Costs are validated and paid before effect resolution unless an approved rule explicitly says otherwise.
- Effects are registered by explicit effect IDs and implemented incrementally. Unsupported effects must be marked unsupported, not silently treated as implemented.
- No card, rule or revision is changed as a side effect of technical implementation.

## 5. Landscape layout and responsive behavior

- Design the duel board around two opposing player areas, each with five Monster Zones and three shared Spell/Trap/Relic Zones.
- Keep both players' HP/AP, phase and turn indicators readable at phone landscape sizes.
- The active player's hand is the primary interaction area; the opponent's hand remains concealed.
- Card detail inspection uses a focused overlay/zoom rather than shrinking all cards until text is unreadable.
- Desktop uses the same layout logic with more spacing, not a separate board implementation.
- Establish a minimum supported viewport during UI prototyping; do not claim all devices are supported until tested.

## 6. Testing strategy

1. Unit tests for pure rules: dice bounds, AP carry/cap/reroll, draws, summon limits, combat outcomes and victory conditions.
2. Content validation tests: exactly the approved active card set, unique IDs, required fields, valid effect references.
3. Integration tests: complete deterministic duels from seeded state/action sequences.
4. Browser tests with Playwright: boot, menu navigation, deck selection, duel actions, overlays and resize behavior.
5. Android smoke test after Capacitor is introduced: launch, landscape lock, touch input, safe areas and resume behavior.

A passing build is not evidence that the rules are correct. Report unit, integration and browser results separately.

## 7. Delivery sequence

1. Audit existing rule/card/simulation sources and uploaded assets.
2. Produce a curated asset shortlist and record licenses/source paths.
3. Scaffold the minimal Phaser + TypeScript + Vite application.
4. Implement and test the pure rules engine before polished board visuals.
5. Connect a minimal landscape duel board to the engine.
6. Add card effects in controlled batches with tests and explicit coverage status.
7. Add local opponent logic only after deterministic human-vs-human hot-seat play works.
8. Add animation, audio and visual polish.
9. Wrap with Capacitor and test Android landscape/touch behavior.
10. Consider online play only after the local MVP is stable.

## 8. Explicit non-goals for the first MVP

- Online multiplayer, matchmaking, accounts or servers.
- Monetization, ads or in-app purchases.
- A 3D board or mandatory Blender pipeline.
- Separate native Android and desktop implementations.
- Rewriting or balancing the approved card set during engine work.

## 9. Known rules requiring owner decisions

The Rulebook v0.2 explicitly leaves several items provisional/open, including first-player tie handling, battle-position changes, response/chain timing, exact extra-attack pricing, deck-building duplicate limits and some summon procedure details. Implement only approved foundations; isolate unresolved rules behind explicit policy/configuration seams and report them for owner decision before they affect gameplay.
