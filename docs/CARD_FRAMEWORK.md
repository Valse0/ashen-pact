# Ashen-Pact — Card Design Framework

**Status:** Active candidate-card standard. Individual card values remain proposals until reviewed and approved.

**Current AP baseline:** Four independent 0–250 dice are rolled together each turn (0–1000 total; 500 average). Unspent AP carries over and the AP pool is capped at 1500. The current Rulebook is authoritative when a candidate document contains older assumptions.

## 1. Four primary card types

- **Monsters:** Field units with ATK, DEF, summon method/cost, and optional effects.
- **Spells:** One-shot or continuous magical effects.
- **Traps:** Set cards with defined triggers and response timing.
- **Relics:** Artifacts, equipment, weapons, armor, talismans, devices, and other magical or historical objects. Relics may be one-shot, continuous, or Equipment cards.

Special status labels and summon methods do not create new primary card types.

## 2. Mandatory card information

Every candidate should include:
- Card ID and name.
- Primary type.
- At least one archetype; multiple archetypes only with a clear reason.
- Rarity/status tag where applicable.
- Short lore/flavor text or thematic description.
- Complete rules text.
- AP deployment or activation cost.
- ATK and DEF for Monsters.
- Summon method and materials, where applicable.
- Activation timing and target, where applicable.
- Duration and destination after resolution.
- Balance/design notes where a value or interaction needs testing.
- Design source/contributor.

Missing fields should be recorded as audit issues, not silently invented.

## 3. Type-specific requirements

**Monsters:** ATK, DEF, summon classification, materials/conditions, AP summon cost, ability cost, upkeep cost if any, and attack restrictions.

**Spells:** Normal or Continuous classification, activation timing, targets, duration, AP cost, and destination.

**Traps:** Normal or Continuous classification, set requirements, trigger/activation condition, response window, AP cost, resolution, and destination.

**Relics:** State whether the card is Normal, Continuous, Quick, or Equipment; define its zone/equip target, activation timing, AP cost, duration, and destination. Relics may support AP, dice, draw, deck, Graveyard, summon, or field systems when the theme is expressed as an actual artifact.

## 4. Candidate submission history

The current reported candidate pool contains six completed 50-card submissions:
- ChatGPT: 50
- Claude: 50
- Gemini: 50
- Meta AI: 50
- DeepSeek: 50
- Qwen: 50

**Reported total: 300 candidates.** Grok has no submission in this total. Verify exact files, IDs, versions, and counts during the inventory phase.

Original submissions must remain unchanged. AP1000 adaptations and proposed revisions must be stored as separate, traceable versions.

## 5. Quality checklist

Review every candidate for:
1. Clear and complete rules text.
2. Meaningful strategic role.
3. Rulebook compatibility or a clearly stated exception.
4. Appropriate AP cost and summon requirements.
5. Counterplay and limitations.
6. Useful archetype identity and synergy where appropriate.
7. No accidental infinite loops or repeatable free actions.
8. Distinctiveness from other candidates.
9. Appeal, memorability, and potential to contribute to the shared world.

## 6. Balance principle

Do not price cards by ATK/DEF alone. Consider effect strength, reliability, timing, duration, summon materials, field presence, AP economy, and counterplay. Exact numerical balance belongs to the audit and playtesting phases.

## 7. Review, selection, and owner authority

- Preserve every original submission and its source attribution.
- Identify duplicates and near-duplicates across all submissions.
- Evaluate cards without favoring a particular AI contributor.
- Review individual cards and cross-card interactions.
- Prepare recommendations for the initial Core Set, Future Pool, Revision Queue, or Exclusion Candidate status.
- The current planning target is 100 cards for the initial Core Set and 200 cards retained for future releases.
- These are targets, not automatic placements or quotas by contributor.
- No card may be permanently excluded, deleted, or silently rewritten by an AI or agent.
- The project owner is the sole final authority on card inclusion, revision, and exclusion.

See [Card Balance Audit](CARD_BALANCE_AUDIT.md) and the [Card Collection Management](../card-collection/README.md) system.
