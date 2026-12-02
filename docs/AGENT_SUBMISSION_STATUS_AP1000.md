# Ashen-Pact — Agent Submission & AP1000 Migration Audit

**Audit date:** 2026-12-02  
**Repository:** `Valse0/Ashen-Pact`  
**Scope:** Card-submission inventory and AP1000 compatibility review. Original candidate files are preserved.

## 1. Submission status

| Contributor | Cards found | Status | Notes |
|---|---:|---|---|
| ChatGPT | 50 | Complete | `card-candidates/chatgpt/40_CARDS.md`; already uses 3000 HP and AP1000. |
| Claude (Sonnet 5.5) | 50 | Complete | `card-candidates/claude/50_CARDS.md`; submitted directly for 3000 HP and four-dice AP1000. |
| Gemini | 50 | Complete | Original submission preserved; use separate AP1000 V2. |
| Meta AI | 50 | Complete | Original submission preserved; use separate AP1000 V2. Source is a compact card-summary list, not full card-by-card rules text. |
| Grok | 0 | Awaiting submission | Placeholder only; expected submission is 50 cards. |
| DeepSeek | 50 | Complete (additional) | Original submission preserved; use separate AP1000 V2. |

**Total:** 250 submitted cards out of 300 across the six contributor folders.  
**Original five-agent challenge:** 200/250 submitted; Grok is the only missing original contributor. DeepSeek is an additional 50-card contribution.

## 2. AP1000 baseline

- Four independent dice are rolled simultaneously.
- Each die produces an integer from 0 through 250.
- Total AP generated per turn: 0–1000; expected average: 500 AP.
- Unspent AP carries over; reserve cap: 1500 AP.
- Each player has one full four-dice reroll per duel; the reroll result must be accepted.
- Starting HP is 3000.
- Monster ATK/DEF and HP damage/healing values are not changed by AP migration.

## 3. Current files to use

- ChatGPT: `card-candidates/chatgpt/40_CARDS.md` (already AP1000).
- Claude: `card-candidates/claude/50_CARDS.md` (submitted directly for AP1000).
- Gemini: `card-candidates/gemini/gemini50card_AP1000_V2.md`.
- Meta AI: `card-candidates/meta-ai/metaai50card_AP1000_V2.md`.
- DeepSeek: `card-candidates/deepseek/deepseek_AP1000_V2.md`.
- Grok: pending.

For the older D40/60-economy submissions, AP costs, AP gains, AP losses/taxes, and AP upkeep values were migrated to the ×25 scale. HP, ATK, and DEF values were retained. Card-specific dice effects were adapted where identified rather than treating the four-dice total as one D40 roll. Original submissions remain unchanged.

## 4. Claude compatibility note

Claude's 50-card file declares the current 3000-HP scale and four independent 0–250 dice, with 500 average AP and a 1500 AP reserve cap. It contains one obsolete D40/60-system reference in its assumptions section, immediately followed by an explicit statement that the current four-dice system is authoritative. This is a documentation remnant, not evidence that the card set uses the old economy. The card set has 50 unique IDs (CL-001 through CL-050).

Claude's design notes flag several high-impact interactions for playtesting, including a potential 3300-ATK direct-attack combination, recurring HP gain, Graveyard lockout, broad Spell/Trap/Relic suppression, and AP-cost reduction chains. These should be included in the later balance audit.

## 5. Existing AP1000 migration notes

### Gemini
- GEM-033: low-roll bonus checks whether the four-dice total is 250 AP or less.
- GEM-038: overflow storage uses the 1500 AP cap and its stated storage limits.
- GEM-039: reduces the opponent's next four-dice total by 200 AP, minimum 0.
- GEM-040: rerolls one selected die, not the entire four-dice set.
- GEM-041: high-roll condition is a total of at least 600 AP.

### Meta AI
- AI-006: low-roll lock checks a four-dice total below 250 AP.
- AI-013: AP gamble is +375/-250 AP.
- AI-025: rerolls the opponent's highest die.
- AI-032: remains 0 AP; pays 1200 HP for 550 AP and a card, once per duel, with no Battle Phase that turn.
- AI-038: AP loss is 200 AP.
- AI-042: AP total adjustment is +100/-100; 300 HP upkeep retained.
- AI-044: extra attack costs 250 AP.
- AI-050: +125 AP to the first AP Phase total and one additional duel reroll.

### DeepSeek
- AP deployment, activated-effect, AP-generation, AP-tax, and upkeep values were moved to the ×25 scale.
- Its AP engine remains proportionally priced against the 500-average / 1500-cap economy.
- Its 3000-HP combat values were retained.

## 6. Review cautions and next steps

- AP1000 compatibility is not the same as final balance approval.
- The ×25 conversion preserves source cost ratios; it does not prove that the candidate pools are balanced against one another.
- Meta AI's submission remains a concise summary and needs full effect text before production-ready implementation.
- Claude's submission is AP1000-oriented but has not yet received a full card-by-card rules and balance audit.
- Run duplicate detection, archetype overlap review, AP efficiency checks, summon-limit checks, and combo/loop/counterplay review across all 250 cards before selecting the final collection.
- Grok is the only outstanding contributor in the original five-agent challenge.
