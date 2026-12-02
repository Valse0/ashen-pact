# Ashen-Pact — Core 100 Revision Pack v1.0

**Purpose:** Authoritative revision overlay for selected Core 100 cards flagged in the static audit.
**Scope:** Only flagged, incomplete, or rules-dependent cards are revised here. The random 100-card draw is unchanged. The 11 cards excluded from the active pool remain excluded.
**Source integrity:** Contributor submissions remain untouched. Where a source contained only a short concept summary, the complete text below is a creative completion based on that concept, not a recovered original.

## Global rules added by this revision

### Frost Markers
- A Monster can have at most 3 Frost Markers.
- Each Frost Marker reduces that Monster's ATK by 100 (minimum 0). DEF is unchanged.
- When a Monster receives its third Frost Marker, it becomes **Frozen**: it cannot declare an attack during its controller's next Battle Phase.
- At the end of that controller's next turn, remove all Frost Markers from it. If the Monster leaves the field earlier, remove them immediately.
- Further Frost Markers cannot be placed on a Frozen Monster. This prevents permanent attack locks and marker stacking loops.

### Fusion / Ritual / stored cards
- A Fusion Monster used by a card effect must be in its owner's hand unless the effect explicitly names another source. Fusion materials are sent from the stated zones to their owners' Graveyards before the Fusion Monster is placed in an open Monster Zone. The Fusion Monster's printed AP cost is paid unless the enabling effect says otherwise.
- A Ritual Summon must state its required materials, their source zones, their combined ATK threshold, destination, and AP cost. Unless stated otherwise, Ritual materials come from the controller's field or hand and go to their owners' Graveyards.
- Cards stored beneath a Relic are in a **Stored** state: they are neither in the Graveyard nor banished, cannot be targeted or used by other effects, and retain their owner's identity. When the Relic leaves the field, all cards stored beneath it go to their owners' Graveyards.

---

## A. ChatGPT revisions

### AP-CG-018 — Starforged Chimera
- **Type:** Monster — Fusion
- **Archetype:** Celestial Beasts, Greek Mythology
- **Rarity:** Legendary
- **ATK / DEF:** 1170 / 1080
- **Summon:** Fusion Summon from your hand; **AP cost:** 600.
- **Materials:** 2 different Beast Monsters you control. Send both materials to their owners' Graveyards, then summon this card from your hand to an open Monster Zone.
- **Effect:** Once per turn, pay 200 AP: choose one opposing face-up Monster; it loses 180 ATK until the End Phase. If this card was Fusion Summoned this turn, it may make one additional attack this turn by paying 250 AP. This additional attack does not bypass other attack restrictions.
- **Lore:** Three ancient instincts share one body beneath a sky of falling stars.
- **Revision:** Defines the Fusion Monster's source, material source, destination, and placement.

### AP-CG-032 — Debt Collector's Knock
- **Type:** Trap — Normal
- **Archetype:** Undead, Merchant, Curses
- **Rarity:** Rare
- **AP cost:** 200.
- **Trigger:** When your opponent pays 100 or more AP as a single cost to activate a card or effect.
- **Effect:** Your opponent loses 150 HP. You gain 75 AP, subject to the 1500 AP reserve cap. Send this Trap to the Graveyard after resolution.
- **Lore:** Every extravagant purchase attracts attention.
- **Revision:** Corrects the implausible 10 AP threshold while preserving the original tax-and-reward design.

### AP-CG-047 — Pharaoh's Scale
- **Type:** Relic — Normal
- **Archetype:** Ancient Egyptian, Judgment, Royal Relics
- **Rarity:** Epic
- **AP cost:** 250.
- **Effect:** Choose one face-up Monster on the field. Until the End Phase, whenever that Monster's controller pays AP for a card or effect, that player loses 100 HP for each full 100 AP paid in that single payment (maximum 300 HP loss per payment). This loss is effect damage, not a cost. Send this Relic to the Graveyard after resolution.
- **Lore:** The scales weigh more than gold; they weigh every choice.
- **Revision:** Replaces the original 900 HP per 75 AP scaling with a capped, meaningful tax that cannot casually decide the duel from one ordinary activation.

---

## B. Claude Frostbound package

### CL-016 — Rimewhisker Lynx
- **Type:** Monster
- **Archetype:** Frostbound, Beasts
- **Rarity:** Common
- **AP cost:** 100; **ATK / DEF:** 500 / 400.
- **Summon:** Normal Summon; no additional requirement.
- **Effect:** Once per battle, when this Monster battles another Monster, place 1 Frost Marker on the opposing Monster before battle damage is calculated.
- **Lore:** Its pawprints bloom into blue flowers.

### CL-017 — Glacier Mammoth
- **Type:** Monster
- **Archetype:** Frostbound, Beasts
- **Rarity:** Common
- **AP cost:** 250; **ATK / DEF:** 1100 / 1400.
- **Summon:** Normal Summon.
- **Effect:** While this card is in Defense Position, when an opponent's Monster attacks it, place 2 Frost Markers on the attacking Monster before battle damage is calculated.
- **Lore:** It leaves frozen rivers in its wake.

### CL-018 — Winter's Reckoner
- **Type:** Monster
- **Archetype:** Frostbound
- **Rarity:** Epic
- **AP cost:** 500; **ATK / DEF:** 1700 / 1000.
- **Summon:** Tribute Summon; tribute 1 Monster you control.
- **Effect:** When Tribute Summoned, you may pay 100 AP; place 1 Frost Marker on each opposing Monster. This effect can be activated only once per summon.
- **Lore:** Winter counts every month and every life.

### CL-019 — Auroral Empress Vyrnholt
- **Type:** Monster
- **Archetype:** Frostbound, Royal
- **Rarity:** Legendary
- **AP cost:** 900; **ATK / DEF:** 2400 / 1900.
- **Summon:** Tribute Summon; tribute 2 Monsters you control, at least one of which must be Frostbound.
- **Effect:** Upkeep: pay 100 AP during each of your Upkeep Phases or send this card to the Graveyard. Once per turn, pay 200 AP: place 1 Frost Marker on an opposing Monster. Opposing Monsters that are Frozen cannot declare attacks, as defined by the Frost Marker rule.
- **Lore:** The aurora does not warm; it imprisons.

### CL-020 — Permafrost Snare
- **Type:** Trap — Normal
- **Archetype:** Frostbound
- **Rarity:** Rare
- **AP cost:** 200.
- **Trigger:** When an opponent declares an attack with a Monster.
- **Effect:** Place 2 Frost Markers on the attacking Monster and end that attack. The attacker is still considered to have used its attack for the turn. Send this Trap to the Graveyard after resolution.
- **Lore:** Ice is a patient hunter.

### CL-021 — Whiteout
- **Type:** Spell — Continuous
- **Archetype:** Frostbound
- **Rarity:** Epic
- **AP cost:** 300.
- **Effect:** During each of your End Phases, place 1 Frost Marker on each opposing Monster that already has at least 1 Frost Marker. Upkeep: pay 100 AP during your Upkeep Phase. If you control no Frostbound Monster when upkeep is due, or cannot pay, send this card to the Graveyard.
- **Lore:** White makes everything equal.

### CL-022 — Rimeheart Shard
- **Type:** Relic — Equipment
- **Archetype:** Frostbound
- **Rarity:** Rare
- **AP cost:** 150 to equip.
- **Equip target:** One face-up Frostbound Monster you control.
- **Effect:** The equipped Monster gains 300 ATK. Once per battle, after it battles an opposing Monster, if that Monster survives, place 1 Frost Marker on it. If the equipped Monster leaves the field, send this Relic to the Graveyard.
- **Lore:** The glacier's heart still beats, only slowly.

---

## C. Gemini dependency repair

### GEM-005 — Vaelgor, Sovereign of Cinders
- **Type:** Monster — Fusion
- **Archetype:** Pyreborn, Dragons, Ashen Crypt
- **Rarity:** Legendary
- **ATK / DEF:** 2300 / 1700
- **Summon:** Fusion Summon from your hand; **AP cost:** 900.
- **Materials:** 1 Pyreborn Monster and 1 Dragon Monster you control. They must be two different cards. Send both to their owners' Graveyards, then summon Vaelgor from your hand to an open Monster Zone.
- **Effect:** When Fusion Summoned, deal 200 HP damage to your opponent. Once per turn, pay 200 AP: one opposing face-up Monster loses 300 ATK until the End Phase. If this card destroys a Monster by battle, you may gain 100 AP (subject to the reserve cap).
- **Lore:** The last ember of a dead dynasty learned to wear the shape of a dragon.
- **Revision:** Removes the dependency on excluded, title-only GEM-006. No excluded card is restored or required.

---

## D. Meta AI — completed Core 100 cards

The following are complete playable versions based on the short concepts in the Meta AI summary file. Values and full effect text are newly authored where the source summary did not specify them.

### MA-001 — Ember Squire
- **Type:** Monster; **Archetype:** Emberforged, Warriors; **Rarity:** Common.
- **AP cost:** 150; **ATK / DEF:** 900 / 1200; **Summon:** Normal Summon.
- **Effect:** While equipped with an Equipment Relic, this Monster gains 300 ATK. If it is destroyed by battle while equipped, draw 1 card, if your hand has fewer than 7 cards. This effect triggers only once per turn.
- **Lore:** A young smith-knight who trusts the weight of a borrowed blade.

### MA-005 — Frostveil Wallkeeper
- **Type:** Monster; **Archetype:** Frostveil, Guardians; **Rarity:** Rare.
- **AP cost:** 300; **ATK / DEF:** 600 / 2600; **Summon:** Normal Summon.
- **Effect:** While this card is face-up in Defense Position, your other Frostveil Monsters cannot declare attacks. Once per turn, when an opponent's Monster attacks, you may pay 100 AP; reduce the attacker's ATK by 200 for that battle.
- **Lore:** The wall does not advance. It simply refuses to fall.

### MA-009 — Ashen Lich Marrow
- **Type:** Monster — Ritual; **Archetype:** Ashen Crypt, Undead; **Rarity:** Epic.
- **AP cost:** 650; **ATK / DEF:** 2000 / 2000.
- **Ritual Summon:** Activate Rite of Marrow (MA-030); send Undead/Gravebound Monsters from your hand and/or field whose combined printed ATK is at least 1800 to their owners' Graveyards, then Ritual Summon this card from your hand to an open Monster Zone. Pay this card's AP cost as part of the Ritual.
- **Effect:** Once during each of your End Phases, you may return 1 Monster with 500 or less printed ATK from your Graveyard to your hand. You cannot activate another effect of Ashen Lich Marrow that turn.
- **Lore:** Marrow remembers every name the grave has swallowed.

### MA-010 — Aetheric Acolyte
- **Type:** Monster; **Archetype:** Aetheric, Celestial Order; **Rarity:** Common.
- **AP cost:** 175; **ATK / DEF:** 1000 / 1000; **Summon:** Normal Summon.
- **Effect:** If this card is sent from your field to your Graveyard as Tribute for a Tribute or Ritual Summon, gain 250 AP. This effect resolves after the summon procedure and is limited to once per turn.
- **Lore:** The smallest oath can power the greatest miracle.

### MA-014 — Pactbound Scholar
- **Type:** Monster; **Archetype:** Pactbound, Scholars; **Rarity:** Rare.
- **AP cost:** 325; **ATK / DEF:** 1200 / 1500; **Summon:** Normal Summon.
- **Effect:** Once per turn during your Main Phase, pay 400 HP as a cost (you cannot pay this cost if it would reduce you to 0 HP); gain 200 AP. This is a cost, not damage, and cannot be prevented by damage-reduction effects.
- **Lore:** He learned that every answer has a price.

### MA-016 — Ashen Drake Whelp
- **Type:** Monster; **Archetype:** Ashborn, Dragons; **Rarity:** Common.
- **AP cost:** 200; **ATK / DEF:** 1200 / 900; **Summon:** Normal Summon.
- **Effect:** When this card is destroyed and sent from the field to your Graveyard, you may reveal the top 3 cards of your Deck. Add 1 Dragon Monster among them to your Graveyard, then place the remaining revealed cards on the bottom of your Deck in any order. If none is a Dragon Monster, place all 3 on the bottom.
- **Lore:** It has not learned to fly, but already dreams in flame.

### MA-018 — Gravebound Ferryman
- **Type:** Monster; **Archetype:** Gravebound, Spirits; **Rarity:** Common.
- **AP cost:** 225; **ATK / DEF:** 1100 / 1300; **Summon:** Normal Summon.
- **Effect:** When Normal Summoned, you may reveal 1 Common Monster in your Graveyard and return it to your hand. You cannot summon a card with that name this turn.
- **Lore:** He ferries the forgotten back to the living.

### MA-020 — Void Hound
- **Type:** Monster; **Archetype:** Void, Beasts; **Rarity:** Common.
- **AP cost:** 175; **ATK / DEF:** 1300 / 700; **Summon:** Normal Summon.
- **Effect:** Once per turn, pay 300 HP as a cost (you cannot pay if this would reduce you to 0 HP). This Monster may make a direct attack this turn even while your opponent controls Monsters. A direct attack made this way deals 650 HP, not its full ATK. This attack uses its normal attack for the turn.
- **Lore:** It runs between the cracks in the world.

### MA-026 — Ashen Pact Scroll
- **Type:** Spell — Normal; **Archetype:** Ashen Pact, Fusion, Void; **Rarity:** Rare.
- **AP cost:** 500.
- **Effect:** Fusion Summon 1 Fusion Monster from your hand using 2 face-up Monsters you control, one with the Void archetype and one with the Aetheric archetype. Send both materials to their owners' Graveyards. The summoned Fusion Monster cannot be destroyed by card effects until the End Phase of this turn. You must have an open Monster Zone.
- **Lore:** Two rival truths, bound by one burning signature.

### MA-032 — Void Bargain
- **Type:** Spell — Normal; **Archetype:** Void, Curses; **Rarity:** Epic.
- **AP cost:** 0; **Limit:** Once per duel.
- **Effect:** Pay 1200 HP as a cost (you cannot activate this card if you would reach 0 HP). Gain 550 AP, then draw 1 card if your hand has fewer than 7 cards. You cannot enter the Battle Phase this turn. Send this Spell to the Graveyard after resolution.
- **Lore:** The void never gives. It only lends.

### MA-034 — Shatter Relic
- **Type:** Spell — Normal; **Archetype:** Relicbreakers, Alchemy; **Rarity:** Rare.
- **AP cost:** 175.
- **Effect:** Target 1 face-up Relic or Continuous Spell/Trap on the field; destroy it. If it is destroyed, draw 1 card if your hand has fewer than 7 cards. Send this Spell to the Graveyard after resolution.
- **Lore:** Every masterpiece has a fault line.

### MA-038 — Aetheric Counter Seal
- **Type:** Trap — Normal; **Archetype:** Aetheric, Celestial Order; **Rarity:** Epic.
- **AP cost:** 400.
- **Trigger:** When your opponent activates a Spell or Relic effect.
- **Effect:** Negate that effect. If the card remains face-up on the field, it is not destroyed by this effect. Your opponent loses 200 AP (or all their remaining AP if they have less than 200). Send this Trap to the Graveyard after resolution.
- **Lore:** A single seal can silence an entire choir.

### MA-046 — Grave Titan
- **Type:** Monster; **Archetype:** Gravebound, Titans; **Rarity:** Epic.
- **AP cost:** 875; **ATK / DEF:** 2700 / 2300.
- **Special Summon:** Banish 3 Monster cards from your own Graveyard; pay 875 AP and Special Summon this card from your hand to an open Monster Zone.
- **Effect:** When Special Summoned, your opponent banishes 1 Monster card from their Graveyard, if possible. If a card is banished this way, your opponent loses 100 HP. This effect does not target.
- **Lore:** A mountain of forgotten names has learned to walk.

### MA-048 — Rite of Celestial Judgment
- **Type:** Spell — Ritual; **Archetype:** Celestial Order, Aetheric; **Rarity:** Epic.
- **AP cost:** 700.
- **Effect:** Ritual Summon Celestial Arbiter Solen (MA-047) from your hand. Send Celestial Order/Aetheric Monsters from your hand and/or field whose combined printed ATK is at least 2000 to their owners' Graveyards. If your current HP is 1500 or less when this Spell resolves, reduce this card's AP cost by 200. Pay the Ritual Monster's printed AP cost as well. You must have an open Monster Zone.
- **Lore:** The final verdict is written in light.

---

## E. Qwen corrections

### QW-003 — Ashborn Flamecaller
- **Effect (revised):** Once per turn during your Main Phase, pay 150 AP and Tribute 1 Ashborn Monster you control. Your opponent loses HP equal to half the Tributed Monster's printed ATK (rounded down). This effect targets the opponent, not a Monster. The Tributed Monster is sent to its owner's Graveyard.
- **Revision:** Removes the invalid reference to Monster HP.

### QW-004 — Ashborn Inferno Drake
- **Effect (revised):** When Tribute Summoned, your opponent loses 300 HP. When this Monster attacks a Defense Position Monster, resolve battle normally using ATK versus DEF; this card has no piercing or battle-rule override. After this Monster declares an attack, your opponent cannot declare another attack with a different Monster for the rest of that Battle Phase.
- **Revision:** Makes the 300 damage unambiguously affect the opposing player and removes the contradictory battle-damage wording.

### QW-014 — Tidewrought Coral Sentinel
- **Effect (revised):** While this Monster is face-up in Defense Position, your opponent cannot declare a direct attack. This does not prevent attacks against other Monsters you control. When this card is destroyed, choose 1 Tidewrought Monster you control; it gains 200 DEF permanently while it remains face-up on the field.
- **Revision:** Replaces undefined lanes/blocking order with a clear direct-attack restriction.

### QW-031 — Ossuary Lantern
- **Effect (revised):** When a Gravebound Monster you own would be sent from your field to the Graveyard, you may place it face-up beneath this Relic in the Stored state instead (maximum 5 cards). Stored cards are neither banished nor in the Graveyard and cannot be targeted or used by other effects. Once per turn during your Main Phase, pay 250 AP and send 1 stored Monster to its owner's Graveyard; choose 1 Gravebound Monster you control, which gains ATK equal to half the stored Monster's printed ATK (rounded down) until the End Phase. If this Relic leaves the field, send all cards stored beneath it to their owners' Graveyards.
- **Revision:** Defines ownership, storage, targeting, destination, and duration of the power bonus.

### QW-040 — Gambler's Recast
- **Type:** Relic — Quick; **Archetype:** Alchemy, Fate; **Rarity:** Rare.
- **AP cost:** 0.
- **Effect:** During your AP Phase, after rolling all four dice but before adding the result to your AP reserve, you may activate this card. Reroll all four dice once and accept the new total. This card can be used once per duel and does not consume your normal once-per-duel reroll. Send it to the Graveyard after resolution.
- **Revision:** Renames D40 to match the four 0–250 dice system and defines exact timing.

### QW-042 — Trickster's Bargain
- **Effect (revised):** Draw 2 cards, then choose 1 card from your hand and send it to your own Graveyard. If your hand has fewer than 2 open spaces, draw only until your hand reaches 7, then still send 1 card from your hand to your Graveyard. Send this Spell to the Graveyard after resolution.
- **Revision:** Preserves the draw-and-discard bargain without moving an owned card into the opponent's Graveyard.

### QW-048 — Shadowbind Assassin
- **Summon (revised):** Special Summon from your hand by paying 350 AP and sending 1 other card from your hand to your own Graveyard. Place a Shadow Mark counter on this card as a reminder; it does not occupy a Spell/Trap/Relic Zone and is not a card controlled by the opponent.
- **Effect (revised):** When Special Summoned, target 1 opposing face-up Monster; it loses 300 ATK until the End Phase. When Shadowbind Assassin leaves the field, remove its Shadow Mark counter. No card is placed in the opponent's back row.
- **Revision:** Keeps the sacrifice-and-debilitate identity while removing the ambiguous opponent-zone card.

---

## F. DeepSeek correction retained

### DS-049 — Cindervault Core
- **Effect correction:** Its once-per-turn AP gain is **50 AP**, matching the design note and corrected source text. No other effect is changed.

## Excluded cards remain excluded

The 11 IDs in `card-collection/REJECTION_CANDIDATE/REJECTED_FROM_ACTIVE_POOL.md` remain outside the active Core 100. This revision pack does not reinstate or replace them. In particular, GEM-006 and GEM-037 remain excluded; GEM-005 has been rewritten so it no longer depends on GEM-006.

## Validation status

- This pack resolves the listed text/rules ambiguities and completes the 14 selected Meta AI concepts into full card text.
- These cards are **rules-complete draft candidates**, not balance-tested or release-approved. The AP economy, damage output, draw velocity, control duration, and archetype interactions still require playtesting.
- No card has been added to or removed from the original random Core 100 selection.
