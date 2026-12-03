# Asset Pack Inventory and Fit

Inventory of the existing top-level `assets/` source material. Archives and loose source assets were inspected read-only. “Fit” describes visual/functional suitability for Ashen Pact, not a legal clearance opinion. Individual archive license documents remain authoritative; unknown terms stay unknown.

## Selected combination

| Game use | Selected source | Fit and placement |
|---|---|---|
| Main screen, board surface, buttons, player emblems and typography | Classic Dark Fantasy RPG UI Kit | Best overall tone match: dark iron, antique gold and parchment, and a purpose-made title frame. Reused for both menu and board so they read as one game. CC0 UI graphics; bundled fonts are OFL. |
| Card faces and visible card stats | AshenDeck CardFrames Sampler | Purpose-built attack/support frames, back, cost/stat badges and card emblems. Frame carries the decoration; Ashen Pact's own runtime data supplies every displayed name, type, cost and combat stat. The sampler has one common frame per family, so rarity is intentionally not implied. |
| Initiative/action dice visuals | DICE | Directly relevant animated dice artwork. Used as visual dice and animated during the click-to-begin initiative roll; numeric results and AP remain game state, not baked into the art. The archive does not provide a clear license in its readme, so terms are recorded as unknown. |
| UI and play sounds | Card Battle Pixel UI + SFX Kit | Dedicated short selection, placement, combat, resource and victory cues. Only a small OGG subset is copied. Visually its pixel UI is a weaker match than the selected iron/gold kit, so its UI graphics/font are not mixed into the screen. |

## Full source inventory

| Source | Contents / class | Compatibility decision |
|---|---|---|
| `Classic Dark Fantasy RPG UI Kit.zip` | Dark fantasy panels, title frame, buttons, HUD globes, icons, SVGs and Cinzel/Crimson fonts | **Selected** for menu, board, HUD, buttons and fonts; strongest coherent fit. CC0 graphics; font files OFL 1.1. |
| `AshenDeck_CardFrames_Sampler_v1.0.1.zip` | Card attack/skill frames, back, cost/stat badges, emblems and sigils | **Selected** for Ashen Pact card rendering. The visual family is card-specific and its fields are populated from the approved runtime data. Custom royalty-free license permits project use; no standalone redistribution. |
| `AshenDeck_StatusIcons_Lite_v1.0.1.zip` | Twelve status icons in PNG variants and atlas form | **Good future fit** for card effects/status display because the style matches AshenDeck frames. No status/effect family is currently implemented, so icons are not loaded. Custom royalty-free license permits project use; no standalone redistribution; AI-assisted creation disclosed in archive. |
| `DICE.zip` | Animated die GIFs, dice backgrounds and assorted dice-game controls | **Selected in part** for dice visuals. Image style is distinct from the board, so limited to the initiative/action-dice feature. Included readme requests credit to `clovertea.itch.io` / Cloverwing, but gives no license terms; usage terms remain unknown. |
| `card_battle-kit_v1.0.zip` | Pixel card-battle UI, pixel font, and OGG/WAV SFX | **Selected in part** for SFX only. Pixel UI clashes with the iron/gold screen direction. Archive license permits game/app use; standalone redistribution prohibited. |
| `card_battle_ui_v1.0.zip` | OGG SFX and demo for card battle UI | **Compatible alternative** for sounds, but overlaps the selected kit's SFX. Avoid duplicating the same sound library in runtime. License permits commercial use/modification; redistribution prohibited. |
| `pixel-ui-kit_v1.0.zip` | Pixel card-battle panels, slots, buttons, bars, controls and symbols | **Partial fit** for a pixel-art direction. Existing four extracted textures are preserved but the refreshed scene uses the coherent dark-fantasy panels instead. Custom license allows project use; no standalone redistribution. |
| `deckbuilder-ui-kit-free-sampler.zip` | Obsidian card frames, card backs, buttons, counters, zone markers, and background | **Partial fit** for a more modern obsidian deck-builder. Some background and card backs are disclosed as AI-generated; avoid mixing with the chosen classic RPG art direction. Royalty-free commercial use; no standalone redistribution. |
| `Card_Game_Frames_and_Icons_v1.0.zip` | Smooth card frames, cost gems, stat badges, backs, slots and type banners | **Good alternate card UI**, but AshenDeck better matches this game's darker card face and is already integrated. License permits commercial use/modification; no standalone redistribution. |
| `painterly-monster-cards-free-assets.zip` | Ten finished cards and frameless monster paintings plus metadata | **Do not use as current card faces.** Finished cards have unrelated names, placeholder costs/stats/rules and a different game identity. Frameless pictures could only be used if a specific Ashen Pact card were deliberately art-matched and verified; none is mapped now. License permits project use and prohibits raw redistribution. AI-generated disclosure is included. |
| `Elemental_Magic_VFX_LITE.zip` | Pixel/HD elemental spell effects and frame sequences | **Potential future fit** for effects once supported Ashen Pact spells have matching visuals. No current supported effect use; do not add decorative effects that imply unsupported card behavior. Readme inspected; license terms not established in this pass. |
| `Shikashi's Fantasy Icons Pack v2.zip` | Fantasy icon sheets and decorative backgrounds | **Potential later icon source**, but style is brighter/cartoon-like and less coherent with the selected iron UI. Attribution/license terms need confirmation from its included text before runtime use. |
| `CardPacks.zip` | One card-pack PNG and one Aseprite source | **Unclassified for runtime use:** file names do not establish the card contents or terms; source art not mapped to approved cards. Preserve pending visual and license review. |
| `cardSHEENfx.7z` | Card sheen effect source | **Potential future card polish**; not extracted because current scene does not need it and this environment has no 7z reader. License not checked. |
| `cardRIPfx.7z` | Card rip effect source | **Potential future card polish**; not extracted because current scene does not need it and this environment has no 7z reader. License not checked. |
| `pixelCardAssest.png`, `pixelCardAssest_V01.png` | Loose pixel card art/asset sheets | **Not selected:** no verified card mapping, and the visual language does not match the integrated frames. License/attribution unknown. |
| `cardBacks.png`, `cardbacks4092021.png` | Loose card-back images | **Not selected:** no advantage over the chosen card back; provenance/license not established here. |
| `cardripFX_spritesheet.png` | Loose card transition/effect sheet | **Potential later interaction effect**, not required for core play and license/provenance unknown. |
| `CardPackage.png` | Loose card/package image | **Not selected:** appears to be a presentation sheet rather than an individual runtime card asset. License/provenance unknown. |
| `squareCircle_vector.png` | Loose vector-like UI/symbol artwork | **Not selected:** no established in-game purpose and license/provenance unknown. |

## Runtime subset

Only the selected files documented in [`public/assets/ASSET_MANIFEST.md`](../public/assets/ASSET_MANIFEST.md) are copied into runtime assets. No card artwork from an unrelated set is being presented as an Ashen Pact card. The current cards use pack frames and data-backed labels/stat badges; custom Ashen Pact illustrations remain a separate art task.
