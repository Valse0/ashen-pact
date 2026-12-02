# Ashen-Pact — Card Collection Management

**Status:** Management structure established; card review and placement have not started.

## Purpose

This directory manages the journey from the original candidate submissions to the approved Ashen-Pact card collections. It is a catalogue and decision system; it does not replace or overwrite original contributor files.

## Current planning target

The currently verified candidate pool contains **300 cards** from six contributors.

| Destination | Target | Meaning |
|---|---:|---|
| Core Set | 100 | Balanced cards approved by the project owner for the initial collection |
| Future Pool | 200 | Cards retained for later releases, expansions, or future revision |
| **Total** | **300** | Current candidate pool |

These are planning targets, not automatic placements. The review must establish the strongest possible initial collection. The owner may approve a different distribution if the evidence justifies it.

## Directory guide

- [CORE_SET](CORE_SET/README.md) — cards approved by the owner for the initial collection.
- [FUTURE_POOL](FUTURE_POOL/README.md) — retained candidates intended for later releases.
- [REVISION](REVISION/README.md) — cards whose concepts are promising but need development before a placement decision.
- [CARD_MASTER_INDEX.md](CARD_MASTER_INDEX.md) — central registry and status ledger.

## Non-negotiable preservation and approval rules

1. Original contributor submissions under `card-candidates/` are immutable source records. Never edit, delete, or move them as part of review.
2. Every candidate keeps its original card ID and contributor/source attribution.
3. No AI, agent, reviewer, or automated process may permanently reject or delete a card.
4. The project owner is the **only person who can make the final decision to exclude a card**.
5. Reviewers may recommend Core Set, Future Pool, Revision, or Exclusion Candidate, but recommendations are not decisions.
6. A card marked Exclusion Candidate remains preserved and cannot be treated as deleted or finally rejected.
7. Do not copy cards into the playable `cards/` catalogue until the owner approves their placement and the reviewed card text is ready.
8. Do not silently change card mechanics, costs, names, IDs, or lore. Proposed revisions must be documented and approved.

## Card lifecycle

`Unreviewed → Reviewed → Owner Decision Pending → Core Set / Future Pool / Revision / Owner-Approved Exclusion`

A card may move between Core Set, Future Pool, and Revision after further review. Keep its history in the master index. Only an explicit owner decision can mark a card as excluded.

## Review sequence

1. Verify the complete inventory and source files.
2. Audit each card individually.
3. Audit interactions, combos, loops, archetype coverage, and collection-level balance.
4. Prepare a proposed 100-card Core Set and a proposed 200-card Future Pool.
5. Present the recommendations and reasons to the owner.
6. Apply placements only after the owner's decisions.
7. Prepare approved, canonical card records for the existing `cards/monsters/`, `cards/spells/`, `cards/traps/`, and `cards/support/` catalogues.

**Current state:** No cards have been placed, approved, revised, or excluded by this system yet.
