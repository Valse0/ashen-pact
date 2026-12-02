# Ashen-Pact Simulator Assumptions

This document records provisional assumptions made where the Rulebook leaves behavior unspecified or open. These choices are implemented in the simulator to ensure determinism and reproducibility. None of these assumptions are official Ashen-Pact rules.

## 1. First-Player Selection and Ties
- **Rulebook status:** Provisional / unresolved.
- **Simulator choice:** Both players roll 1 die (0–250). If tied, reroll until a strict inequality decides who goes first.
- **Reason:** Simple, deterministic, and avoids arbitrary coin flips.
- **Impact risk:** Low.

## 2. Empty-Deck Loss Timing
- **Rulebook status:** Provisional.
- **Simulator choice:** If a player is required to draw a card during their Draw Phase and their Deck is empty, they lose immediately.
- **Reason:** Standard card game convention.
- **Impact risk:** Medium (affects deck-out/mill strategies).

## 3. Response Windows and Chain Resolution
- **Rulebook status:** Unresolved.
- **Simulator choice:** Simplified event-driven action/response check: active player priority in Main Phase, immediate Quick/Trap response when trigger conditions are met. No complex multi-link stacks implemented; instant effects resolve immediately.
- **Reason:** Keeps the standalone Node.js engine robust and manageable.
- **Impact risk:** Medium.

## 4. Same-Turn Trap Activation
- **Rulebook status:** Provisional.
- **Simulator choice:** Traps cannot be activated during the same turn they are set (face-down), unless a card effect explicitly allows it.
- **Reason:** Matches Rulebook default and standard Yu-Gi-Oh-style convention.
- **Impact risk:** Low.

## 5. Battle-Position Changes
- **Rulebook status:** Unresolved.
- **Simulator choice:** Each Monster may change its battle position once per turn during Main Phase 1 or 2, provided it was not summoned or attacked this turn.
- **Reason:** Standard convention.
- **Impact risk:** Low.

## 6. Duplicate Card Limits and Deck Construction
- **Rulebook status:** Unresolved.
- **Simulator choice:** Decks contain exactly 20 cards drawn from the 98 active card pool. Maximum 2 copies of any unique card ID per deck.
- **Reason:** Balances variety and card availability in a 20-card deck.
- **Impact risk:** Medium.

## 7. Summon Limit Overrides
- **Rulebook status:** Unresolved.
- **Simulator choice:** Maximum 2 Monster summons per player per turn (including Normal Summon), unless an explicit card effect overrides it.
- **Reason:** Follows Rulebook guideline.
- **Impact risk:** Medium.

## 8. Fusion and Ritual Materials & AP Payment Timing
- **Rulebook status:** Provisional.
- **Simulator choice:** AP cost and material requirements (hand/field) must be fully paid/tributed at the moment of activation/summon. Materials go to the owner's Graveyard.
- **Reason:** Prevents illegal states and ensures atomic resolution.
- **Impact risk:** Low.

## 9. Effect Target Legality and Disappearing Targets
- **Rulebook status:** Unresolved.
- **Simulator choice:** If a targeted card leaves the field or becomes illegal before resolution, the effect fizzles (does not resolve).
- **Reason:** Standard rulings.
- **Impact risk:** Low.

## 10. Multiple Simultaneous Triggers and Ordering
- **Rulebook status:** Unresolved.
- **Simulator choice:** Active player's triggers resolve first, followed by the non-active player's triggers in AP-order.
- **Reason:** Deterministic tie-breaking.
- **Impact risk:** Low.

## 11. Hand-Size Behavior when Drawing Multiple Cards
- **Rulebook status:** Accepted / Provisional.
- **Simulator choice:** Hand size is capped at 7. If an effect draws cards that would exceed 7, excess cards are discarded to the Graveyard immediately.
- **Reason:** Enforces the 7-card hand limit rule.
- **Impact risk:** Low.

## 12. AP Cap Handling and AP Granting Effects
- **Rulebook status:** Accepted.
- **Simulator choice:** AP reserve is capped at 1500. Any AP gained that exceeds 1500 is discarded (does not accumulate).
- **Reason:** Direct implementation of Rulebook rule.
- **Impact risk:** Low.

## 13. Turn Cap and Stalemate Handling
- **Rulebook status:** Unresolved.
- **Simulator choice:** Matches are capped at 50 turns per player (100 total turns). If neither player's HP reaches 0 by turn 100, the duel ends in a draw (stalemate).
- **Reason:** Prevents infinite non-terminating loops from hanging simulations.
- **Impact risk:** Low.

## 14. Approximated Card Effects
- **Rulebook status:** Unresolved / Complex.
- **Simulator choice:** Complex conditional effects or text ambiguities are mapped to functional approximations (e.g. ATK/DEF buffs, damage dealing, card drawing, destroying targets, summoning from graveyard) modeled in the engine. Cards with unresolvable text are treated as vanilla or basic effect cards with standard AP costs.
- **Reason:** Allows execution of 1,000 duels without unhandled exceptions.
- **Impact risk:** Medium.
