# Ashen-Pact — Cards Excluded from the Active Candidate Pool

**Audit action:** Excluded under the project owner's instruction to remove clearly erroneous or incomplete cards directly.
**Important:** Original contributor files have NOT been deleted or rewritten. These entries remain preserved in their source submissions and may be recovered after a complete rewrite.

## Confirmed exclusions

| Card ID | Card name | Source | Reason |
|---|---|---|---|
| GEM-003 | Ashwing Drake | `card-candidates/gemini/gemini50card_AP1000_V2.md` | Title-only entry; no type, AP cost, stats, summon method, or effect |
| GEM-006 | Molten Confluence | Same | Title-only entry; also a required Fusion enabler for GEM-005 |
| GEM-010 | Sunfire Greatblade | Same | Title-only entry; no playable card definition |
| GEM-016 | Aegis Seraphina, Sanctum Avatar | Same | Title-only entry; no playable card definition |
| GEM-020 | Oathkeeper's Tower Shield | Same | Title-only entry; no playable card definition |
| GEM-025 | Dreadbone Lich | Same | Title-only entry; no playable card definition |
| GEM-026 | Morath, the Ashen Necrolord | Same | Title-only entry; no playable card definition |
| GEM-037 | Alchemical Transmutation | Same | Title-only entry; no playable card definition |
| GEM-049 | Crown of Bleeding Thorns | Same | Title-only entry; no playable card definition |
| GEM-047 | Hex of Enfeeblement | Same | Trap has no actual trigger/activation condition; the source only says “trigger window”, which does not define when it may activate |
| QW-003 | Ashborn Flamecaller | `card-candidates/qwen/qwen50.md` | Effect assigns direct HP damage to an opposing Monster, but Monsters have no personal HP in the core rules |

**Total excluded:** 11 cards.

## What “excluded” means

- These cards are removed from the active candidate pool and must not be used in deck construction or implementation.
- Their original submissions remain untouched.
- Exclusion is not deletion from the repository and does not prevent a future replacement card from using a new ID.
- GEM-005 remains in the revision queue because its Fusion procedure depends on the missing GEM-006. Do not treat GEM-005 as playable until that dependency is restored or redesigned.
