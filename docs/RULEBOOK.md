# Ashen-Pact — Rulebook

**Status:** Foundational draft, version 0.2. Accepted foundations are distinguished from provisional rules that still need playtesting.

## 1. Game overview
Ashen-Pact is a two-player fantasy card duel. Players use Monsters, Spells, Traps, and Relics. Its defining resource mechanic is four independent 0–250 dice rolled together; their sum contributes to the active player's Action Point (AP) pool.

## 2. Victory and health
- Each player starts with 3000 HP.
- A player loses when their HP reaches 0 or less.
- **Provisional:** A player who must draw from an empty deck loses.

## 3. Deck and hand
- Each duel deck contains 20 cards.
- The initial shared collection target is 100 cards; this is not the size of an individual deck.
- Each player draws 5 cards at the start.
- A player normally draws 1 card at the start of their turn.
- Maximum hand size is 7. If already at 7, the player does not draw; there is no automatic discard.
- Used, destroyed, tributed, or discarded cards normally go to their owner's Graveyard.
- Graveyard cards remain there unless an effect explicitly moves them.

## 4. First player
- Both players roll to determine who goes first; the higher result starts. **Provisional:** reroll ties.
- Both players start with 5 cards.
- The first player does not draw on their first turn and cannot attack during that turn.
- The second player draws normally on their first turn and may enter the Battle Phase.

## 5. Turn sequence
Recommended sequence:
1. Draw Phase — draw 1 card if required and hand capacity allows.
2. AP Phase — roll four independent 0–250 dice simultaneously, add their total (0–1000) to carried AP, subject to the 1500 AP cap.
3. Upkeep Phase — pay costs for active cards that explicitly require upkeep.
4. Main Phase 1 — summon, play Spells, set Traps, change legal battle positions, and activate legal effects.
5. Battle Phase — declare and resolve attacks, subject to restrictions.
6. Main Phase 2 — continue legal plays and activations.
7. End Phase — resolve end-of-turn effects and carry remaining AP forward.

Exact response windows and effect-chain timing are a later rules pass.

## 6. Action Points
- At the start of each turn, the active player rolls four independent dice simultaneously. Each die has 251 equally likely results: any integer from 0 through 250.
- Add the sum of all four dice (0–1000) to unspent AP from the previous turn.
- The AP reserve cannot exceed 1500.
- The expected dice total is 500 AP per turn; actual results vary from 0 to 1000.
- Unspent AP carries over, up to the cap.
- AP pays for deployment, activated abilities, extra attacks, and any other cost explicitly printed on a card.
- Deployment costs and ability costs are separate when a card specifies both.
- A player cannot pay a cost they cannot afford.

**Provisional reroll rule:** Each player may reroll all four dice together once per duel. The second total must be accepted; the player cannot choose the higher total. Card effects may grant further dice manipulation.

## 7. Primary card types
1. **Monster:** a field creature with ATK, DEF, battle position, deployment/summon requirements, and optional effects.
2. **Spell:** a one-shot or continuous magical effect.
3. **Trap:** normally set face-down and activated in response to a defined condition.
4. **Relic:** an artifact, equipment, weapon, armor, talisman, device, or other significant object. Relics may be Normal, Continuous, Quick, or Equipment cards; their text defines how they enter, remain in, attach to, or leave the field.

### 7.1 Relics
- Relics use the shared Spell/Trap/Relic Zones; they do not create extra field slots.
- A Relic must state whether it is Normal, Continuous, Quick, or Equipment.
- Equipment Relics must identify a legal Monster to equip to and define what happens if that Monster leaves the field.
- Normal and Quick Relics normally go to the Graveyard after resolving. Continuous and Equipment Relics remain on the field while their text permits it.
- Exact equip limits, replacement rules, and response windows remain open for a later rules pass.

Every card must declare at least one **Archetype**. A card may belong to more than one archetype. Archetypes may represent mythology, species, factions, cultures, magical disciplines, historical motifs, or other coherent themes.

Legendary, Forbidden, Egyptian, Dragon, and similar labels may be rarity/status or archetype tags. Fusion, Tribute, and Ritual are summon methods, not additional primary card types.

## 8. Field and summoning limits
**Accepted field layout for each player:**
- 5 Monster Zones.
- 3 shared Spell/Trap/Relic Zones.
- A Deck area and Graveyard.

**Accepted summoning limits:**
- Each player has 1 Normal Summon per turn.
- Special Summons are allowed when an effect or summon procedure permits them.
- General limit: maximum 2 Monster summons per player per turn, including the Normal Summon. Specific card effects may explicitly override this.
- Pay a Monster's AP deployment cost when summoned unless its text says otherwise.
- Monsters may be summoned in face-up Attack Position, face-up Defense Position, or face-down Defense Position when the summon procedure permits it.
- A Monster summoned this turn may attack during that turn unless a card effect or a specific summon procedure says otherwise.
- A face-down Defense Position Monster is revealed automatically when attacked. Its DEF is then used to resolve that battle.
- Face-down Monsters conceal their identity and statistics until revealed.

### Summon methods
- Normal Summon — uses the once-per-turn Normal Summon allowance.
- Special Summon — performed through a card effect or defined condition.
- Tribute Summon — one or more field Monsters are offered to summon a stronger Monster.
- Fusion Summon — required materials are combined/used to summon a Fusion Monster.
- Ritual Summon — a Ritual Spell or defined ritual condition is fulfilled.

Each method must state its materials, source locations, AP costs, and timing. Material destinations must be explicit.

## 9. Monster statistics and positions
- Monsters have ATK and DEF.
- Monsters may be in Attack Position or Defense Position.
- Monsters may be placed face-down in Defense Position.
- DEF does not automatically decrease after blocking an attack.
- In the baseline system, Monsters do not have a separate personal HP pool. Battles destroy Monsters and may transfer battle damage to their controller's HP.
- Battle-position changes should follow familiar Yu-Gi-Oh-style conventions; exact change frequency and restrictions remain a later rules pass.

## 10. Battle resolution

### Attack Position vs Attack Position
- Compare the two Monsters' ATK.
- The lower-ATK Monster is destroyed.
- Its controller loses HP equal to the difference.
- If ATK is equal, both Monsters are destroyed and neither player takes battle damage.

### Attack Position vs Defense Position
- Compare the attacker's ATK with the defender's DEF.
- If ATK is higher, the defending Monster is destroyed and its controller loses HP equal to the difference.
- If DEF is higher, the attacking Monster is destroyed and its controller loses HP equal to the difference.
- If ATK equals DEF, neither player takes battle damage and both Monsters survive.

### Direct attacks
- If the opponent controls no Monsters, an Attack Position Monster may attack directly and deal damage equal to its ATK to the opponent's HP.
- Effects may prevent or modify direct attacks.

### Attack limits
- Each Monster may declare 1 normal attack per turn.
- A Monster may make 1 additional attack by paying an AP cost, where permitted.
- Extra-attack AP cost should scale with power and/or the effect granting the attack.
- Card effects may grant more attacks or override the normal limit.
- Exact extra-attack prices are not fixed yet; they require card-level balance testing.

## 11. Spells
- Normal/one-shot Spells resolve and then go to the Graveyard unless their text says otherwise.
- Continuous Spells remain on the field while their conditions are met.
- Some continuous cards may require upkeep AP; the cost must be printed on the card.
- Not every continuous Spell needs upkeep.
- Activation timing, target, duration, and destination must be clear.

## 12. Traps
- Traps are normally set face-down before activation.
- Every Trap must define its trigger or activation condition.
- **Provisional, Yu-Gi-Oh-style default:** A Trap cannot be activated during the same turn it was set unless its effect explicitly allows it.
- If a Trap requires AP, its controller must be able to pay when it triggers.
- **Provisional:** If a mandatory trigger occurs but its AP cost cannot be paid, the Trap goes to the Graveyard without resolving.
- Continuous Traps may remain on the field if their text says so.

## 13. Graveyard
- Used, destroyed, tributed, or discarded cards normally go to their owner's Graveyard.
- Graveyard cards stay there unless an effect explicitly retrieves, revives, or moves them.
- The Graveyard is a strategic resource that cards may reference.

## 14. Effects and exceptions
- A card overrides a general rule only where its text explicitly says so.
- Effects must state timing, target, duration, cost, and destination where relevant.
- Costs are paid before resolution unless the effect says otherwise.
- Legendary or Forbidden status does not itself grant an ability; the card must state its actual effect.
- Where a familiar Yu-Gi-Oh-style convention is useful and does not conflict with Ashen-Pact's four-dice/AP system, prefer the familiar convention over inventing an unnecessary new rule.

## 13.1 Stored cards
Some card effects may place cards beneath a face-up Relic in a **Stored** state. Stored cards are neither in the Graveyard nor banished. They retain their owner's identity, cannot be targeted or used by other effects, and are not treated as cards in any public pile. If the Relic leaves the field, all cards stored beneath it are sent to their owners' Graveyards.

## 13.2 Frost Markers
- A Monster can have at most 3 Frost Markers.
- Each Frost Marker reduces that Monster's ATK by 100 (minimum 0); DEF is unchanged.
- When a Monster receives its third Frost Marker, it becomes Frozen and cannot declare an attack during its controller's next Battle Phase.
- At the end of that controller's next turn, remove all Frost Markers from it. If it leaves the field earlier, remove them immediately.
- Further Frost Markers cannot be placed on a Frozen Monster. Frost Markers do not stack beyond 3.

## 13.3 Fusion and Ritual procedure defaults
- A Fusion Monster summoned by an effect is summoned from the location stated by that effect. If no other location is stated, it must be in its owner's hand. Materials must come from the zones named by the effect and are sent to their owners' Graveyards before the Fusion Monster is placed in an open Monster Zone.
- A Ritual Summon must specify the Ritual Spell/condition, materials, source zones, combined printed ATK requirement (if any), material destination, and AP cost. Unless the card says otherwise, Ritual materials may come from the controller's hand and/or field and are sent to their owners' Graveyards.
- A Fusion or Ritual Monster must have an open Monster Zone available before its summon can resolve.

## 15. Open items for the next rules pass
- Tie procedure for deciding the first player.
- Whether the first player may use non-attack effects on their first turn (baseline assumption: yes).
- Exact battle-position change rules.
- Effect response windows and chain/timing system.
- Exact AP prices for summoning, abilities, upkeep, and extra attacks.
- Duplicate-card limits and deck-building restrictions.
- Empty-deck loss timing.
- Detailed material/AP rules for Tribute, Fusion, and Ritual Summons.
- Which card effects can exceed field and per-turn summon limits.
- Whether face-down Spell/Trap/Relic cards may be set in every shared back-row slot without type-specific restrictions.

**Design principle:** Keep the basic rules familiar and learnable. Add strategic depth through cards and archetypes rather than unnecessary base-rule complexity. Yu-Gi-Oh is the primary rules reference where practical; Ashen-Pact's four-dice/AP economy and its own balance remain original.
