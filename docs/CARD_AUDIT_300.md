# Ashen-Pact — Full Candidate Pool Audit (300 Cards)

**Audit date:** 2026-12-02  
**Scope:** All six contributor files, the 300 unique card IDs, the current Rulebook v0.2, and the selected Core 100 registry.

## Inventory verification

| Contributor | Expected | IDs found | Full card definitions | Summary-only | Title-only |
|---|---:|---:|---:|---:|---:|
| ChatGPT | 50 | 50 | 50 | 0 | 0 |
| Claude | 50 | 50 | 50 | 0 | 0 |
| DeepSeek | 50 | 50 | 50 | 0 | 0 |
| Gemini | 50 | 50 | 41 | 0 | 9 |
| Meta AI | 50 | 50 | 0 | 50 | 0 |
| Qwen | 50 | 50 | 50 | 0 | 0 |
| **Total** | **300** | **300** | **241** | **50** | **9** |

All six namespaces contain 50 unique IDs. The 300 entries are present, but the source quality is not uniform: 241 have detailed card text, Meta AI has 50 compact summaries only, and Gemini has 9 title-only entries.

## Actions taken

1. **11 cards excluded from the active candidate pool** — 9 incomplete Gemini entries, Gemini GEM-047 (Trap trigger missing), and Qwen QW-003 (direct HP damage incorrectly assigned to a Monster with no personal HP).
2. **DeepSeek corrected** — DS-049 now grants 50 AP, matching its design note; the stale ID-prefix header now says DS-.
3. **Revision queue created** — records missing rule definitions, unclear procedures, and balance risks without rewriting original submissions.
4. **Original submissions preserved** — no original candidate file was deleted.

See:
- `card-collection/REJECTION_CANDIDATE/REJECTED_FROM_ACTIVE_POOL.md`
- `card-collection/REVISION/REVISION_QUEUE.md`

## Core rules used for the audit

- 3000 starting HP.
- Four simultaneous independent 0–250 dice; 0–1000 AP per roll, expected 500; 1500 AP reserve cap; unspent AP carries over.
- 20-card duel deck; 5-card opening hand; draw 1 per turn; maximum hand 7.
- Five Monster Zones and three shared Spell/Trap/Relic Zones.
- One Normal Summon per turn; maximum two Monster summons per turn including the Normal Summon, unless a card explicitly overrides the limit.
- Monsters have ATK and DEF, but no personal HP.
- Every Trap must define its trigger or activation condition.
- Equipment Relics must identify a legal equip target and define what happens when the equipped Monster leaves.
- Fusion, Tribute, and Ritual procedures must define materials, source locations, AP costs, and timing.

## High-priority Core 100 flags

The selected 100 remains the owner's random selection; it has not been silently replaced with a new draw.

| Card ID(s) | Finding | Status |
|---|---|---|
| GEM-006, GEM-037 | Title-only source entries | Excluded from active pool |
| MA-001, MA-005, MA-009, MA-010, MA-014, MA-016, MA-018, MA-020, MA-026, MA-032, MA-034, MA-038, MA-046, MA-048 | Meta AI compact summaries only | Incomplete; not playtest-ready |
| CL-016–CL-020 | Depend on undefined Frost Marker mechanic | Rules revision required |
| AP-CG-018 | Fusion Monster source/placement not specified | Summon procedure revision required |
| AP-CG-047 | 900 HP loss per 75 AP paid may be lethal after ordinary actions | Mandatory balance review |

The other selected cards remain candidates, not final release approvals.

## Detailed findings by contributor

### ChatGPT — 50 detailed entries

No card was automatically rejected in this source. Three entries need follow-up:
- AP-CG-018: Fusion summon source/placement is missing.
- AP-CG-032: the 10 AP trigger threshold is unusually low relative to the current AP scale; confirm intent.
- AP-CG-047: the 900 HP per 75 AP penalty is extremely severe and needs balance testing.

### Claude — 50 detailed entries

The main systemic issue is the Frost Marker package, CL-016 through CL-022. The marker mechanic is not defined in Rulebook v0.2. The cards are retained in the revision queue rather than rejected because the mechanic can be specified.

### DeepSeek — 50 detailed entries

No card was excluded. The DS-049 AP gain mismatch and stale ID-prefix header were corrected in the AP1000 source file. Other effects that explicitly override the summon limit are allowed by Rulebook §8; they are not treated as errors merely for exceeding the general limit.

### Gemini — 41 detailed entries, 9 title-only entries

GEM-003, GEM-006, GEM-010, GEM-016, GEM-020, GEM-025, GEM-026, GEM-037, and GEM-049 contain only a title in the available source: no type, cost, stats/procedure, or effect. All nine are excluded from the active candidate pool. GEM-047 is also excluded because it is a Trap without a defined trigger. GEM-005 depends on the missing GEM-006 Fusion enabler and is not playable until that dependency is repaired.

### Meta AI — 50 summary-only entries

Both available Meta AI files contain abbreviated one-line summaries, not complete card definitions. The referenced full-format source is not present in the repository. All 50 concepts are preserved, but none can be certified as implementation-ready. They must remain on source-completeness hold until full card text is provided.

### Qwen — 50 detailed entries

QW-003 is excluded because it assigns HP damage to an opposing Monster, although Monsters have no personal HP. QW-004, QW-014, QW-031, QW-040, QW-042, and QW-048 are retained in the revision queue for wording, rules-state, or terminology clarification.

## Final status

- **300** source entries inventoried.
- **241** detailed card definitions reviewed.
- **50** Meta AI concepts require full text.
- **9** Gemini entries lack card definitions.
- **11** cards excluded from the active candidate pool.
- **1** card effect corrected in the DeepSeek AP1000 file.
- **No original contributor submission was deleted.**

A static audit cannot establish final balance. The next pass should complete the missing source text and rules glossary before any release deck is locked.


## Core 100 revision pass

On 2026-12-02, the flagged Core 100 text/rules issues were addressed in `card-collection/REVISION/CORE_100_REVISION_PACK_V1.md`. The 14 selected Meta AI summaries were completed as draft card definitions. Frost Marker, Stored-card, Fusion, and Ritual procedure defaults were added to `docs/RULEBOOK.md`. The original random draw remains intact; two selected cards (GEM-006 and GEM-037) are excluded, leaving 98 active candidates. The 11 exclusions remain outside the active pool. This is a text/rules revision pass, not playtest balance approval.
