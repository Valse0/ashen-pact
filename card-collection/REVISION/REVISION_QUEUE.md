# Ashen-Pact — 300-Card Revision Queue

**Status:** Initial full-pool audit completed. These entries are not automatically rejected; they need clarification, rule support, or balance review before implementation.

## ChatGPT

| Card ID | Issue | Required action |
|---|---|---|
| AP-CG-018 — Starforged Chimera | Fusion materials are named, but the source/zone from which the Fusion Monster itself is summoned is not stated. The rulebook requires summon-material sources and destinations to be explicit. | Define where Fusion Monsters are stored and where this card is summoned from; confirm material destination. |
| AP-CG-032 — Debt Collector's Knock | Trigger threshold is “10 or more AP”, far below the normal 100–600 AP costs in this pool. | Confirm whether 10 AP is intentional or a scale typo; do not silently change it. |
| AP-CG-047 — Pharaoh's Scale | Loses 900 HP for every 75 AP paid by the chosen Monster's controller. Ordinary card costs can therefore cause 1,800–2,700 HP loss very quickly. | Mandatory balance review; not classified as a rules error or permanently rejected. |

## Claude

| Card IDs | Issue | Required action |
|---|---|---|
| CL-016–CL-022 | Frost Marker is used and accumulated, but the core rulebook does not define what a Frost Marker is, whether markers stack, how long they last, or how they are removed. CL-019/CL-021 make this especially important because markers can prevent attacks indefinitely. | Add a concise Frost Marker rules entry or revise the affected effects to define placement, duration, stacking, and removal. |

## Gemini

| Card ID | Issue | Required action |
|---|---|---|
| GEM-005 — Vaelgor, Sovereign of Cinders | Its Fusion procedure requires GEM-006, which is title-only and excluded. | Restore/rewrite GEM-006 before GEM-005 can be played. |
| GEM-047 — Hex of Enfeeblement | Excluded from active pool; included here for traceability. | A replacement must state an actual trigger/activation condition. |

## Qwen

| Card ID | Issue | Required action |
|---|---|---|
| QW-004 — Ashborn Inferno Drake | Says all opposing Monsters take 300 HP damage, then clarifies that the damage is actually direct damage to the opponent. Monsters have no personal HP. | Rewrite as one unambiguous 300 HP effect to the opponent, or define a different valid effect. |
| QW-014 — Tidewrought Coral Sentinel | Describes a “cannot pass this Monster” / attack-through mechanic, implying lanes or blocking order that the field rules do not define. | Reword as a clear attack-redirection/guard effect using the existing five Monster Zones, or add an explicit rule. |
| QW-031 — Ossuary Lantern | Stores destroyed Monsters under the Relic in a “banish pile”, then moves them to the Graveyard when the Relic leaves. This creates a new storage state without defining ownership, targeting, or interaction. | Define the stored-card state and whether those cards count as banished, in the Graveyard, or neither. |
| QW-040 — D40 Gambler's Die | The title says D40, but the game uses four independent 0–250 dice. | Rename the card to match the actual four-dice mechanic. The effect itself is allowed by the rulebook's card-based dice manipulation exception. |
| QW-042 — Trickster's Bargain | Explicitly moves a card from its owner's hand to the opponent's Graveyard. This is an unusual cross-owner placement and needs ownership/control handling. | Confirm that the effect intentionally allows an opponent's Graveyard to contain a card owned by the other player, and define who may use it. |
| QW-048 — Shadowbind Assassin | Places one of your cards face-down in the opponent's back row as a “shadow mark”. The removal condition is stated, but control, visibility, and interaction with that occupied zone need clarification. | Define the shadow mark as a tracked card state and state whether it occupies one of the opponent's three back-row slots. |

## Meta AI — entire source set

All 50 Meta AI entries in both available files are summaries, not complete card definitions. The repository does not contain the referenced full-format card file. This means costs, triggers, targets, durations, destinations, and summon procedures cannot be reliably audited.

**Required action:** Keep all 50 original concepts preserved, but mark them “incomplete / not playtest-ready” until full card text is supplied. This is a source-completeness hold, not a judgment that all 50 concepts are bad.

## DeepSeek — correction applied

- DS-049 — Cindervault Core: its effect said “gain 2 additional AP”, while its own design note explicitly said “+50 AP per turn”. Corrected the effect to **50 additional AP**.
- Updated the stale file header from `Card ID Prefix: AI-` to `Card ID Prefix: DS-`.
- No other DeepSeek card text was changed.

## Audit boundaries

This was a static source/rules audit, not a balance playtest. “No issue found” means no clear structural contradiction was found in the submitted text; it does not mean the card is balanced or approved for release. Original source files are preserved.


## Resolution update — Core 100 Revision Pack v1.0

The following flagged items now have complete revision text in `card-collection/REVISION/CORE_100_REVISION_PACK_V1.md`:

- ChatGPT: AP-CG-018, AP-CG-032, AP-CG-047.
- Claude: CL-016–CL-022.
- Gemini: GEM-005 dependency repaired without restoring GEM-006.
- Qwen: QW-003, QW-004, QW-014, QW-031, QW-040 (renamed Gambler's Recast), QW-042, QW-048.
- Meta AI: all 14 selected Core 100 cards completed from their summary concepts: MA-001, MA-005, MA-009, MA-010, MA-014, MA-016, MA-018, MA-020, MA-026, MA-032, MA-034, MA-038, MA-046, MA-048.
- DeepSeek: DS-049's +50 AP correction remains in effect.

The Rulebook now defines Frost Markers, Stored cards, and default Fusion/Ritual procedure requirements. Original contributor source files remain preserved. The 11 excluded cards remain excluded.

**Status:** Text/rules revision pass completed for the flagged Core 100 cards. Not balance-tested; playtesting and final approval remain open.
