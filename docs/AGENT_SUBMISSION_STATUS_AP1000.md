# Ashen-Pact — Agent Submission & AP1000 Migration Audit

**Audit date:** 2026-12-02  
**Repository:** `Valse0/Ashen-Pact`  
**Scope:** Card-submission inventory and AP1000 migration. Original candidate files are preserved.

## 1. Submission status

| Contributor | Cards found | Status | Notes |
|---|---:|---|---|
| ChatGPT | 50 | Complete | `card-candidates/chatgpt/40_CARDS.md`; title and contents identify a 50-card set. AP1000 values are already present. |
| Gemini | 50 | Complete | `card-candidates/gemini/gemini50card.md`; separate AP1000 V2 created. |
| Meta AI | 50 | Complete | `card-candidates/meta-ai/metaai50card.md`; separate AP1000 V2 created. Source is a compact card-summary list, not full card-by-card rules text. |
| DeepSeek | 50 | Complete (additional) | `card-candidates/deepseek/deepseek.md`; separate AP1000 V2 created. |
| Claude | 0 | Missing | Only a placeholder README exists. |
| Grok | 0 | Missing | Only a placeholder README exists. |

**Total:** 200 submitted cards out of 300 across the six contributor folders.  
**Original five-agent challenge:** 150/250 submitted; DeepSeek is an additional 50-card contributor.

## 2. AP1000 baseline applied

- Four independent dice are rolled simultaneously.
- Each die produces an integer from 0 through 250.
- Total AP generated per turn: 0–1000; expected average: 500 AP.
- Unspent AP carries over; reserve cap: 1500 AP.
- One personal full four-dice reroll per duel; the reroll result must be accepted.
- Starting HP remains 3000.
- Monster ATK/DEF and HP damage/healing values are not changed by AP migration.

## 3. AP1000 migration files

The original submissions remain unchanged. Updated copies:

- ChatGPT: `card-candidates/chatgpt/40_CARDS.md` (already AP1000).
- Gemini: `card-candidates/gemini/gemini50card_AP1000_V2.md`.
- Meta AI: `card-candidates/meta-ai/metaai50card_AP1000_V2.md`.
- DeepSeek: `card-candidates/deepseek/deepseek_AP1000_V2.md`.

For the old D40/60 economy submissions, AP costs, AP gains, AP losses/taxes, and AP upkeep values were scaled by ×25. HP, ATK, and DEF values were retained. The migrations also replace old D40/60 references with the four-dice/1500-cap system and adapt card-specific dice effects rather than treating a four-dice total as a single D40.

## 4. Card-specific dice adaptations

### Gemini
- GEM-033: low-roll bonus now checks whether the four-dice total is 250 AP or less; the probability is approximately 4.27%.
- GEM-038: overflow storage uses the 1500 AP cap, stores up to 250 AP per overflow event, and holds up to 300 AP.
- GEM-039: the opponent's next four-dice total is reduced by 200 AP, with a floor of 0.
- GEM-040: rerolls one selected die, not the entire four-dice set.
- GEM-041: high-roll condition is a total of at least 600 AP (approximately 25.34% probability).

### Meta AI
- AI-006: the low-roll lock checks a four-dice total below 250 AP.
- AI-013: AP gamble becomes +375/-250 AP.
- AI-025: rerolls the opponent's highest die.
- AI-032: remains 0 AP; pays 1200 HP for 550 AP and a card, once per duel, with no Battle Phase that turn.
- AI-038: AP loss is 200 AP.
- AI-042: AP total adjustment is +100/-100; 300 HP upkeep retained.
- AI-044: extra attack costs 250 AP.
- AI-050: +125 AP to the first AP Phase total and one additional duel reroll.

### DeepSeek
- AP deployment, activated-effect, AP-generation, AP-tax, and upkeep values were moved to the ×25 scale.
- Its AP engine remains proportionally priced against the new 500-average/1500-cap economy.
- Its 3000-HP combat values were retained.

## 5. Review cautions

- AP1000 V2 files are candidate migrations, not final balance approvals.
- The AP1000 cost conversion preserves each contributor's original AP-cost ratios; it does not make all four candidate pools globally balanced against one another.
- Meta AI's submission is a concise 50-card summary. It still needs full effect text before it can be treated as a production-ready card specification.
- Claude and Grok remain the only missing 50-card submissions.
- Final card selection should still include duplicate detection, archetype overlap review, AP efficiency checks, summon-limit checks, and loop/counterplay review.

