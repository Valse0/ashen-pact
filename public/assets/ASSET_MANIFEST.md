# Runtime Asset Manifest

Only listed files are copied from the preserved source packs. The complete inventory and fit notes are in [`docs/ASSET_PACK_CLASSIFICATION.md`](../../docs/ASSET_PACK_CLASSIFICATION.md).

| Source archive/path | Runtime path | Purpose | License / attribution |
|---|---|---|---|
| `assets/Classic Dark Fantasy RPG UI Kit.zip` → `png/windows_panels/title_screen_frame.png` | `public/assets/dark-fantasy-ui/title_screen_frame.png` | Main menu frame | CC0 1.0; attribution optional. |
| Same → `png/windows_panels/panel_iron_dark.png`, `panel_recessed_well.png`, `divider_ornate_gold.png` | `public/assets/dark-fantasy-ui/` (same names) | Board panels, slots and dividers | CC0 1.0; attribution optional. |
| Same → `png/buttons_tabs/btn_primary_normal.png`, `btn_crimson_normal.png` | `public/assets/dark-fantasy-ui/` (same names) | Primary and disabled/secondary board controls | CC0 1.0; attribution optional. |
| Same → `png/hud_bars_globes/globe_bezel_ornate.png`, `globe_liquid_crimson.png`, `globe_liquid_cobalt.png` | `public/assets/dark-fantasy-ui/` (same names) | Player life emblems and color cues | CC0 1.0; attribution optional. |
| Same → `fonts/Cinzel[wght].ttf`, `fonts/CrimsonText-Regular.ttf` | `public/assets/dark-fantasy-ui/` (same names) | Display and body text | SIL Open Font License 1.1; license texts are in the source archive. |
| `assets/AshenDeck_CardFrames_Sampler_v1.0.1.zip` → `PNG_256x358/frame_common_attack_sm.png`, `frame_common_skill_sm.png`, `back_common_sm.png` | `public/assets/ashen-deck/` (same names) | Monster/support card frames and hidden card back | Custom royalty-free license in archive; commercial project use permitted, standalone redistribution prohibited; attribution appreciated. |
| Same → `Icons/64/badge_cost_common.png`, `badge_stat_common.png` | `public/assets/ashen-deck/` (same names) | AP cost and ATK/DEF badges | Same custom royalty-free license. |
| Same → `Icons/64/emblem_attack.png`, `emblem_skill.png` | `public/assets/ashen-deck/` (same names) | Monster and support card type markers | Same custom royalty-free license. |
| `assets/DICE.zip` → `DICE/diceroll_black.gif`, `DICE/diceroll_red.gif` | `public/assets/dice/` (same names) | Initiative and action-dice visual | The included readme requests credit to `clovertea.itch.io` / Cloverwing; no license terms were found, so usage terms remain unknown. |
| `assets/card_battle-kit_v1.0.zip` → `sfx/card_battle_ui/ogg/card_select_01.ogg`, `card_slam_01.ogg`, `attack_hit_01.ogg`, `mana_gain_01.ogg`, `victory_fanfare_01.ogg` | `public/assets/audio/` (same names) | Card selection, placement, combat, AP and win sounds | Archive custom license permits game/app use and modification; standalone redistribution prohibited. Copyright line names “the author” only. |
| PixelLab image generation, job `7b47a418-a537-40c0-a6e9-37caa11665ef` | `public/assets/main-menu-landscape.png` | Title-screen landscape background, no UI or foreground characters | Generated with PixelLab; review current service terms before distribution. |
| User-provided `public/assets/main-menu.png` → transparent foreground extraction | `public/assets/main-menu-logo.png` | Independent Ashen Pact title logo layer | Source asset license not provided; retain source attribution/permission requirements. |
| Original project-created pixel asset | `public/assets/main-menu-buttons.png` | Three-frame normal/hover/pressed ornamental title-menu button sprite sheet | Original project artwork, created for this game. |

The source archives remain unchanged. `pixel-ui-kit` files already present in this folder were used by the earlier board but are no longer loaded by the updated scene; they are retained untouched.
