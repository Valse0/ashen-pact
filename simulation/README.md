# Ashen-Pact Simulation Workspace

Standalone, deterministic simulator for the 98 active Core Set cards of Ashen-Pact.

## Commands

- **Run unit tests:**
  ```bash
  node --test tests/engine.test.js
  ```
- **Run smoke test / simulation batch (1,000 duels):**
  ```bash
  node scripts/run_simulation.js
  ```

## Structure
- `card-data/`: Normalized 98 active card snapshot (`ACTIVE_98_CARDS.json`) and coverage matrix (`CARD_COVERAGE.md`).
- `engine/`: Core game state, turn flow, AP dice economy, and battle rules.
- `ai/`: AI strategy decision logic.
- `tests/`: Automated unit and determinism tests.
- `results/`: Machine-readable match results and summary metrics (`match_results.json`, `summary_metrics.json`).
- `reports/`: Comprehensive balance and rules evaluation reports.
- `ASSUMPTIONS.md`: Documented provisional rule choices.
