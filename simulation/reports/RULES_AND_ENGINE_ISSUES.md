# Rules and Engine Issues

## Overview
This document outlines discrepancies, ambiguities, and engine limitations encountered during the implementation of Ashen-Pact rules and the execution of 1,000 duels.

## 1. Rulebook Ambiguities
- **Priority and Chain Resolution:** The absence of a formal chain-link mechanism requires programmatic shortcuts for Quick effects and Trap activation.
- **Battle Position Changes:** Specific restrictions on changing battle positions after summoning or attacking need clearer formal definitions.
- **Equipment Relic Detachment:** Precise cleanup procedures when equipped monsters are tributed or returned to hand are underspecified.

## 2. Engine Limitations
- **Card Effect Semantics:** 98 distinct cards feature unique natural-language effects. While core mechanics (AP, combat, summoning, damage) are fully operational, highly specialized card text relies on functional approximations.
- **AI Heuristics:** Simulated AI uses rule-based heuristics rather than exhaustive lookahead tree search.
