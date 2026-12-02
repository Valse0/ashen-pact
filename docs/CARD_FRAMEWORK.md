# Ashen-Pact — Card Design Framework

**Status:** Active candidate-card standard. Individual card values are proposals and require balance testing.

**Current AP baseline:** Four independent 0–250 dice are rolled together each turn (0–1000 total; 500 average). The AP pool carries over and is capped at 1500. Candidate AP costs must be designed for this economy.

## 1. Four primary card types
- **Monsters:** field units with ATK, DEF, summon method/cost, and optional effects.
- **Spells:** one-shot or continuous magical effects.
- **Traps:** set cards with defined triggers and response timing.
- **Relics:** artifacts, equipment, weapons, armor, talismans, devices, and other magical or historical objects. Relics may be one-shot, continuous, or Equipment cards.

Special status labels and summon methods do not create new primary card types.

## 2. Mandatory card information
Every candidate must include:
- Card ID and name
- Primary type
- **At least one Archetype** (multiple archetypes are allowed)
- Rarity/status tag
- Short lore/flavor text or thematic description
- Complete rules text
- AP deployment or activation cost
- ATK and DEF for Monsters
- Summon method and materials, where applicable
- Activation timing and target, where applicable
- Duration and destination after resolution
- Balance/design notes where a value or interaction needs testing
- Design source/contributor

## 3. Type-specific requirements
**Monsters:** ATK, DEF, summon classification, materials/conditions, AP summon cost, ability cost, upkeep cost if any, attack restrictions.

**Spells:** Normal or Continuous classification, activation timing, targets, duration, AP cost, destination.

**Traps:** Normal or Continuous classification, set requirements, trigger/activation condition, response window, AP cost, resolution and destination.

**Relics:** state whether the card is Normal, Continuous, Quick, or Equipment; define its zone/equip target, activation timing, AP cost, duration, and destination. Relics may support AP, dice, draw, deck, Graveyard, summon, or field systems when their theme is expressed as an actual artifact.

## 4. Independent AI card challenge
Each contributor creates **exactly 50 candidate cards**. The distribution among Monsters, Spells, Traps, and Relics is entirely the contributor's choice. There is no requirement to produce 10 of each type.

Initial five contributors:
- ChatGPT: 50
- Claude: 50
- Gemini: 50
- Grok: 50
- Meta AI: 50

The original challenge therefore contains **250 candidate cards**. DeepSeek was added as an additional contributor with a separate 50-card submission, bringing the current six-contributor target to **300 candidate cards**. These are proposals, not an automatic final collection.

Current repository inventory: ChatGPT 50, Gemini 50, Meta AI 50, DeepSeek 50, Claude 0, Grok 0. The original submissions remain preserved; AP1000 migrations are versioned separately.

Contributors should work independently and should not see the other submissions during ideation. All contributors receive the same concise game brief and card-record requirements.

## 5. Quality checklist
Review every candidate for:
1. Clear rules text.
2. Meaningful strategic role.
3. Rulebook compatibility or a clearly stated exception.
4. Appropriate AP cost and summon requirements.
5. Counterplay and limitations.
6. Useful archetype identity and synergy where appropriate.
7. No accidental infinite loops or repeatable free actions.
8. Distinctiveness from other candidates.
9. Appeal and memorability for players.

## 6. Balance principle
Do not price cards by ATK/DEF alone. Consider effect strength, reliability, timing, duration, summon materials, field presence, and AP economy. Exact numerical balance belongs to a later testing phase.

## 7. Candidate review and selection
- Preserve every AI's original submission in its own folder.
- Identify duplicates and near-duplicates across all submissions.
- Compare the strongest versions of similar concepts; retain the best design or merge only when it clearly improves the result.
- Evaluate cards for quality, not by which AI produced them.
- Build the final collection size and type/archetype distribution after review and playtesting, not in advance.
