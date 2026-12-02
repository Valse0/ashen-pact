# Ashen-Pact — Card Design Framework

**Status:** Framework only. No individual cards are defined here.

## 1. Four primary card types
- **Monsters:** field units with ATK, DEF, summon method/cost, and optional effects.
- **Spells:** one-shot or continuous magical effects.
- **Traps:** set cards with defined triggers and response timing.
- **Support:** AP, dice, draw, deck, Graveyard, and field utility.

Special status labels and summon methods do not create new primary card types.

## 2. Standard card record
Every future card entry should include the relevant fields:
- Card ID and name
- Primary type
- Archetype tag(s)
- Rarity/status tag(s), if any
- Short lore/flavor text
- Complete rules text
- AP deployment or activation cost
- ATK and DEF, for Monsters
- Summon method and materials, where applicable
- Activation timing and target, where applicable
- Duration and destination after resolution
- Balance notes
- Design source/contributor

## 3. Type-specific requirements
**Monsters:** ATK, DEF, summon classification, materials/conditions, AP summon cost, ability cost, upkeep cost if any, attack restrictions.

**Spells:** Normal or Continuous classification, activation timing, targets, duration, AP cost, destination.

**Traps:** Normal or Continuous classification, set requirements, trigger/activation condition, response window, AP cost, resolution and destination.

**Support:** define the AP, dice, draw, deck, Graveyard, summon, or field system it affects.

## 4. Independent card proposals
Each contributor creates 40 candidate cards:
- 10 Monsters
- 10 Spells
- 10 Traps
- 10 Support cards

Initial contributors:
- ChatGPT: 40
- Grok: 40
- Meta AI: 40
- Gemini: 40
- Claude: 40

Total: 200 candidate cards before review. These are proposals, not an automatic final 200-card collection. Contributors should work independently and should not see the other submissions during ideation.

## 5. Quality checklist
Review every candidate for:
1. Clear rules text.
2. Meaningful strategic role.
3. Rulebook compatibility or a clearly stated exception.
4. Appropriate AP cost and summon requirements.
5. Counterplay and limitations.
6. Useful archetype synergy where appropriate.
7. No accidental infinite loops or repeatable free actions.
8. Distinctiveness from other candidates.

## 6. Balance principle
Do not price cards by ATK/DEF alone. Consider effect strength, reliability, timing, duration, summon materials, field presence, and AP economy. Exact numerical balance belongs to a later testing phase.
