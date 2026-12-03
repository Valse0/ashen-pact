# Ashen Pact — Asset Inventory & Visual Architecture Audit

**İnceleme tarihi:** 2026-12-03  |  **Kapsam:** salt okunur depo taraması; kod, manifest, kaynak belgeleri, arşiv içeriği ve aktif kart snapshotı. Hiçbir proje girdisi bu audit sırasında değiştirilmedi.

## 1. Executive Summary

### Sayısal envanter

| Ölçüt | Kanıtlanmış sayı | Sayım tanımı |
|---|---:|---|
| Asset envanter kaydı | 1101 | `assets/` ve `public/assets/` medya/font/atlas dosyaları (36) + açılabilen ZIP arşivlerinin tüm dosya üyeleri (1065); 7z konteynerleri filesystem kaydıdır, iç üyeleri sayıya dahil değildir. |
| Paket | 15 | `assets/` altındaki ZIP ve 7z paketleri. ZIP içeriği sayıldı; iki 7z içeriği araç yokluğu nedeniyle okunamadı. |
| Aktif kullanılan asset | 25 | BootScene preload veya CSS font-face ile doğrudan yüklenen runtime dosyaları. |
| Kullanılmayan runtime asset | 4 | `public/assets/pixel-ui-kit/...` içindeki dosyalar; kodda hiç çağrılmıyor. |
| Kısmen entegre paket | 5 | Bir bölümü runtime’a alınan: AshenDeck frames, Classic Dark Fantasy UI, DICE, card_battle-kit, pixel-ui-kit. Arşivdeki diğer üyeler doğrudan kullanılmıyor. |
| Eksik UI kategorisi (çekirdek) | 3 | Oyun tahtası arka planı, karta özgü illüstrasyon koleksiyonu, Spell/Trap/Relic için ayrı çerçeve koleksiyonu. |
| İllüstrasyonu doğrulanamayan aktif kart | 98 / 98 | Aktif 98 ID’den hiçbiriyle eşleşen görsel/runtime referansı yok. |
| Aktif kart havuzu | 98 | `simulation/card-data/ACTIVE_98_CARDS.json`; kaynak okunmuş, değiştirilmemiş. |

Bu sayımdaki “asset envanter kaydı” medya türündeki gevşek dosyaları ve ZIP içi tüm medya dışı doküman/config üyelerini değil, **ZIP’lerin tüm dosyalarını** ve dışarıdaki medya/font dosyalarını kapsar. Böylece paket lisansları ve atlas JSON’ları da listelenir. 7z içeriği sayısı bilinmiyor. Aktiflik yalnızca kodda gerçek yükleme referansı demektir; arşivdeki özgün kopyalar runtime’da kullanılmıyor.

### Kısa değerlendirme

Proje tutarlı bir koyu fantezi UI ailesini menü ve oyun sahnesinde kullanıyor; kart yüzleri veri metnini ortak bir Monster ve ortak bir destek çerçevesine yerleştiriyor. Kart illüstrasyonu yok. Arka plan gerçek çizilmiş tahta görseli değil, koyu gradient ve panellerden oluşuyor. Paket havuzunda uygun alternatif çerçeveler, arka yüzler, ikonlar, efektler ve on kartlık ilişkisiz painterly örnek paketi var; bunlar Ashen Pact kartlarıyla doğrulanmış eşleşme oluşturmuyor.

## 2. Asset Package Inventory

| Paket | Kaynak | Üye dosya | Görsel/işitsel kayıt | İçerik / uygunluk / lisans |
|---|---|---:|---:|---|
| `AshenDeck_CardFrames_Sampler_v1.0.1.zip` | `assets/AshenDeck_CardFrames_Sampler_v1.0.1.zip` | 56 (52 medya/atlas) | 38 görsel; 0 ses | Card frame/back, cost/stat badges, attack/skill sigils and panels; UI’ye çok uygun. Aktif kullanılan. Custom royalty-free; ticari proje kullanımı, ham dosya yeniden dağıtımı yasak. |
| `AshenDeck_StatusIcons_Lite_v1.0.1.zip` | `assets/AshenDeck_StatusIcons_Lite_v1.0.1.zip` | 41 (38 medya/atlas) | 37 görsel; 0 ses | 12 durum ikonu, 32/64/128 PNG ve atlas. Durum etkileri gösterimi için uygun; şu an efekt/ikon kullanımı yok. Custom royalty-free; yeniden dağıtım yasak; AI-assisted disclosure var. |
| `CardPacks.zip` | `assets/CardPacks.zip` | 2 (2 medya/atlas) | 1 görsel; 0 ses | Aseprite kaynağı ve PNG; kart veri ID eşleşmesi veya lisans doğrulanmadı. İçerik gözle doğrulanmadan kullanım uygunluğu belirsiz. |
| `Card_Game_Frames_and_Icons_v1.0.zip` | `assets/Card_Game_Frames_and_Icons_v1.0.zip` | 77 (75 medya/atlas) | 74 görsel; 0 ses | 74 PNG ve spritesheet JSON: 5 creature rarity frame, full-art frame, 5 tip banner, backs, icons, slots, gems. Alternatif UI olarak uygun; mevcut yönden farklı. Lisans dosyası commercial use/modification, standalone redistribution yasak diyor. |
| `Classic Dark Fantasy RPG UI Kit.zip` | `assets/Classic Dark Fantasy RPG UI Kit.zip` | 228 (222 medya/atlas) | 217 görsel; 0 ses | 119 PNG, 98 SVG, fontlar, paneller/buttons/HUD. En iyi genel tema eşleşmesi; 11 çıkarılmış dosya runtime’da. README grafikler CC0, Cinzel/Crimson font OFL 1.1. |
| `DICE.zip` | `assets/DICE.zip` | 48 (47 medya/atlas) | 47 görsel; 0 ses | 42 GIF ve 5 PNG. Oyun zarları için uygun; iki GIF kullanılıyor. Cloverwing/clovertea.itch.io kredisi isteniyor; net lisans koşulu yok. |
| `Elemental_Magic_VFX_LITE.zip` | `assets/Elemental_Magic_VFX_LITE.zip` | 161 (160 medya/atlas) | 160 görsel; 0 ses | 160 PNG efekt/frame dosyası; VFX üretimine uygun, fakat kart etkileri henüz entegre değil. Lisans koşulu doğrulanamadı. |
| `Shikashi's Fantasy Icons Pack v2.zip` | `assets/Shikashi's Fantasy Icons Pack v2.zip` | 18 (17 medya/atlas) | 17 görsel; 0 ses | 17 PNG ikon/görsel. Stil mevcut UI’den daha parlak; sonra aday olabilir. Lisans/atıf belgesi doğrulanmadı. |
| `cardRIPfx.7z` | `assets/cardRIPfx.7z` | bilinmiyor | bilinmiyor | Arşiv içeriği bu ortamda okunamadı; kaynak/provenans/lisans doğrulanamadı. |
| `cardSHEENfx.7z` | `assets/cardSHEENfx.7z` | bilinmiyor | bilinmiyor | Arşiv içeriği bu ortamda okunamadı; kaynak/provenans/lisans doğrulanamadı. |
| `card_battle-kit_v1.0.zip` | `assets/card_battle-kit_v1.0.zip` | 203 (196 medya/atlas) | 95 görsel; 83 ses | Pixel UI bileşenleri, bitmap font ve SFX. Beş OGG ses seçilmiş, piksel UI görselleri runtime’da eski kopya olarak kalmış. Custom lisans game/app kullanımına izin veriyor; tek başına yeniden dağıtım yasak. |
| `card_battle_ui_v1.0.zip` | `assets/card_battle_ui_v1.0.zip` | 88 (84 medya/atlas) | 0 görsel; 83 ses | Ses koleksiyonu + demo; alternatif olarak uygun fakat seçilen seslerle örtüşüyor. README/license commercial use and modification permits; redistribution prohibited. |
| `deckbuilder-ui-kit-free-sampler.zip` | `assets/deckbuilder-ui-kit-free-sampler.zip` | 28 (26 medya/atlas) | 26 görsel; 0 ses | 26 PNG: arka plan, obsidian frame/backs, düğme, counter, zone, ikonlar. UI alternatifi; AI arka plan ve bazı kart backs açıklaması var. Royalty-free ticari kullanım; raw redistribution yasak. |
| `painterly-monster-cards-free-assets.zip` | `assets/painterly-monster-cards-free-assets.zip` | 28 (23 medya/atlas) | 22 görsel; 0 ses | 10 painterly canavar illüstrasyonu, 10 hazır örnek kart, metadata/contact sheet. Yalnızca ileride tek tek, doğrulanmış tema eşlemesiyle kullanılabilir; 98 kartın hiçbiriyle eşleşmiyor. Ticari proje kullanımı; ham asset dağıtımı yasak; AI disclosure mevcut. |
| `pixel-ui-kit_v1.0.zip` | `assets/pixel-ui-kit_v1.0.zip` | 87 (84 medya/atlas) | 83 görsel; 0 ses | 82 pixel PNG + preview GIF/config. Dört 20×20/48×16 dosya runtime klasöründe, fakat sahne kodu yüklemiyor; güncel iron/gold stile karışmamalı. Custom kullanım lisansı; kaynak dosya redistribution yasak. |

Paket bazında tam üye listesi ve dosya boyutu “3. Complete Asset File Inventory” bölümündedir. Paketlerin varlığı oyunda kullanım kanıtı değildir.

## 3. Complete Asset File Inventory

### 3.1 Depoda doğrudan bulunan medya/font dosyaları

| Proje yolu | Tür | Boyut | Görsel boyutu / açıklama | Kullanım |
|---|---|---:|---|---|
| `assets/CardPackage.png` | PNG | 1,475,922 B | 849×2829; alpha channel; loose candidate/source; content not mapped | UNUSED (source/unloaded) |
| `assets/cardBacks.png` | PNG | 169,727 B | 440×690; alpha channel; loose candidate/source; content not mapped | UNUSED (source/unloaded) |
| `assets/cardbacks4092021.png` | PNG | 37,784 B | 904×412; alpha channel; loose candidate/source; content not mapped | UNUSED (source/unloaded) |
| `assets/cardripFX_spritesheet.png` | PNG | 19,405 B | 886×434; alpha channel; loose candidate/source; content not mapped | UNUSED (source/unloaded) |
| `assets/pixelCardAssest.png` | PNG | 31,957 B | 720×299; alpha channel; loose candidate/source; content not mapped | UNUSED (source/unloaded) |
| `assets/pixelCardAssest_V01.png` | PNG | 39,121 B | 720×613; alpha channel; loose candidate/source; content not mapped | UNUSED (source/unloaded) |
| `assets/squareCircle_vector.png` | PNG | 3,112,960 B | 4114×2115; alpha channel; loose candidate/source; content not mapped | UNUSED (source/unloaded) |
| `public/assets/ashen-deck/back_common_sm.png` | PNG | 145,942 B | 256×358; alpha channel; card frame/badge/emblem/back | ACTIVE — direct runtime reference |
| `public/assets/ashen-deck/badge_cost_common.png` | PNG | 5,896 B | 64×64; alpha channel; card frame/badge/emblem/back | ACTIVE — direct runtime reference |
| `public/assets/ashen-deck/badge_stat_common.png` | PNG | 5,128 B | 64×64; alpha channel; card frame/badge/emblem/back | ACTIVE — direct runtime reference |
| `public/assets/ashen-deck/emblem_attack.png` | PNG | 5,461 B | 64×64; alpha channel; card frame/badge/emblem/back | ACTIVE — direct runtime reference |
| `public/assets/ashen-deck/emblem_skill.png` | PNG | 4,975 B | 64×64; alpha channel; card frame/badge/emblem/back | ACTIVE — direct runtime reference |
| `public/assets/ashen-deck/frame_common_attack_sm.png` | PNG | 64,664 B | 256×358; alpha channel; card frame/badge/emblem/back | ACTIVE — direct runtime reference |
| `public/assets/ashen-deck/frame_common_skill_sm.png` | PNG | 63,047 B | 256×358; alpha channel; card frame/badge/emblem/back | ACTIVE — direct runtime reference |
| `public/assets/audio/attack_hit_01.ogg` | OGG | 4,881 B | —; sound effect | ACTIVE — direct runtime reference |
| `public/assets/audio/card_select_01.ogg` | OGG | 4,278 B | —; sound effect | ACTIVE — direct runtime reference |
| `public/assets/audio/card_slam_01.ogg` | OGG | 4,511 B | —; sound effect | ACTIVE — direct runtime reference |
| `public/assets/audio/mana_gain_01.ogg` | OGG | 4,996 B | —; sound effect | ACTIVE — direct runtime reference |
| `public/assets/audio/victory_fanfare_01.ogg` | OGG | 12,451 B | —; sound effect | ACTIVE — direct runtime reference |
| `public/assets/dark-fantasy-ui/Cinzel[wght].ttf` | TTF | 125,468 B | —; UI texture or font | ACTIVE — direct runtime reference |
| `public/assets/dark-fantasy-ui/CrimsonText-Regular.ttf` | TTF | 107,200 B | —; UI texture or font | ACTIVE — direct runtime reference |
| `public/assets/dark-fantasy-ui/btn_crimson_normal.png` | PNG | 28,246 B | 256×72; alpha channel; UI texture or font | ACTIVE — direct runtime reference |
| `public/assets/dark-fantasy-ui/btn_primary_normal.png` | PNG | 25,764 B | 256×72; alpha channel; UI texture or font | ACTIVE — direct runtime reference |
| `public/assets/dark-fantasy-ui/divider_ornate_gold.png` | PNG | 4,948 B | 512×32; alpha channel; UI texture or font | ACTIVE — direct runtime reference |
| `public/assets/dark-fantasy-ui/globe_bezel_ornate.png` | PNG | 74,242 B | 256×256; alpha channel; UI texture or font | ACTIVE — direct runtime reference |
| `public/assets/dark-fantasy-ui/globe_liquid_cobalt.png` | PNG | 27,165 B | 256×256; alpha channel; UI texture or font | ACTIVE — direct runtime reference |
| `public/assets/dark-fantasy-ui/globe_liquid_crimson.png` | PNG | 26,583 B | 256×256; alpha channel; UI texture or font | ACTIVE — direct runtime reference |
| `public/assets/dark-fantasy-ui/panel_iron_dark.png` | PNG | 78,991 B | 256×256; alpha channel; UI texture or font | ACTIVE — direct runtime reference |
| `public/assets/dark-fantasy-ui/panel_recessed_well.png` | PNG | 41,667 B | 192×192; alpha channel; UI texture or font | ACTIVE — direct runtime reference |
| `public/assets/dark-fantasy-ui/title_screen_frame.png` | PNG | 190,475 B | 512×320; alpha channel; UI texture or font | ACTIVE — direct runtime reference |
| `public/assets/dice/diceroll_black.gif` | GIF | 1,924 B | 18×18; GIF transparency may be present (not decoded frame-by-frame); animated die visual | ACTIVE — direct runtime reference |
| `public/assets/dice/diceroll_red.gif` | GIF | 1,912 B | 18×18; GIF transparency may be present (not decoded frame-by-frame); animated die visual | ACTIVE — direct runtime reference |
| `public/assets/pixel-ui-kit/card_battle/button_wide_normal.png` | PNG | 201 B | 48×16; alpha channel; pixel UI texture | UNUSED (source/unloaded) |
| `public/assets/pixel-ui-kit/card_battle/button_wide_pressed.png` | PNG | 193 B | 48×16; alpha channel; pixel UI texture | UNUSED (source/unloaded) |
| `public/assets/pixel-ui-kit/card_battle/slot_idle.png` | PNG | 158 B | 20×20; alpha channel; pixel UI texture | UNUSED (source/unloaded) |
| `public/assets/pixel-ui-kit/card_battle/slot_selected.png` | PNG | 133 B | 20×20; alpha channel; pixel UI texture | UNUSED (source/unloaded) |

PNG alpha bilgisi dosya header’ındaki color type/tRNS kaydından çıkarıldı; JPG/WebP/SVG’lerin tümünde pixel-level alpha decode edilmedi. Arşiv içi dosyalar için boyutlar ZIP central directory uncompressed size’dır; image dimensions tüm 1.000+ kayıt için decode edilmedi. Kaynak `.7z` içeriği envanter dışında kalır.

### 3.2 Arşiv üyelerinin tam dosya listesi

Aşağıda açılabilen 13 ZIP’in her dosya üyesi, arşiv yolu ve sıkıştırılmamış byte boyutuyla listelenmiştir. `.7z` içerikleri listelenemedi. Üye dosyaları ayrıca oyun kodunda doğrudan yüklenen dosya değildir; kaynak paket içeriğidir.

#### `AshenDeck_CardFrames_Sampler_v1.0.1.zip` — 56 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `AshenDeck_CardFrames_Sampler/Atlas/badges_atlas.json` | JSON | 401 B |
| `AshenDeck_CardFrames_Sampler/Atlas/badges_atlas.png` | PNG | 34,098 B |
| `AshenDeck_CardFrames_Sampler/Atlas/emblems_atlas.json` | JSON | 393 B |
| `AshenDeck_CardFrames_Sampler/Atlas/emblems_atlas.png` | PNG | 32,466 B |
| `AshenDeck_CardFrames_Sampler/CHANGELOG.txt` | TXT | 194 B |
| `AshenDeck_CardFrames_Sampler/Crests/128x80/crest_common.png` | PNG | 15,436 B |
| `AshenDeck_CardFrames_Sampler/Crests/256x160/crest_common.png` | PNG | 43,725 B |
| `AshenDeck_CardFrames_Sampler/Icons/128/badge_cost_common.png` | PNG | 17,253 B |
| `AshenDeck_CardFrames_Sampler/Icons/128/badge_stat_common.png` | PNG | 15,139 B |
| `AshenDeck_CardFrames_Sampler/Icons/128/emblem_attack.png` | PNG | 15,275 B |
| `AshenDeck_CardFrames_Sampler/Icons/128/emblem_skill.png` | PNG | 15,486 B |
| `AshenDeck_CardFrames_Sampler/Icons/128/sigil_common.png` | PNG | 17,422 B |
| `AshenDeck_CardFrames_Sampler/Icons/64/badge_cost_common.png` | PNG | 5,896 B |
| `AshenDeck_CardFrames_Sampler/Icons/64/badge_stat_common.png` | PNG | 5,128 B |
| `AshenDeck_CardFrames_Sampler/Icons/64/emblem_attack.png` | PNG | 5,461 B |
| `AshenDeck_CardFrames_Sampler/Icons/64/emblem_skill.png` | PNG | 4,975 B |
| `AshenDeck_CardFrames_Sampler/Icons/64/sigil_common.png` | PNG | 5,787 B |
| `AshenDeck_CardFrames_Sampler/LICENSE.txt` | TXT | 3,067 B |
| `AshenDeck_CardFrames_Sampler/NINE_SLICE_GUIDE.md` | MD | 6,226 B |
| `AshenDeck_CardFrames_Sampler/PNG_1024x1432/back_common_xl.png` | PNG | 1,597,031 B |
| `AshenDeck_CardFrames_Sampler/PNG_1024x1432/frame_common_attack.9slice.json` | JSON | 165 B |
| `AshenDeck_CardFrames_Sampler/PNG_1024x1432/frame_common_attack_xl.png` | PNG | 691,409 B |
| `AshenDeck_CardFrames_Sampler/PNG_1024x1432/frame_common_full.9slice.json` | JSON | 162 B |
| `AshenDeck_CardFrames_Sampler/PNG_1024x1432/frame_common_full_xl.png` | PNG | 536,113 B |
| `AshenDeck_CardFrames_Sampler/PNG_1024x1432/frame_common_skill.9slice.json` | JSON | 164 B |
| `AshenDeck_CardFrames_Sampler/PNG_1024x1432/frame_common_skill_xl.png` | PNG | 682,784 B |
| `AshenDeck_CardFrames_Sampler/PNG_1024x1432/mask_art_window_xl.png` | PNG | 7,455 B |
| `AshenDeck_CardFrames_Sampler/PNG_256x358/back_common_sm.png` | PNG | 145,942 B |
| `AshenDeck_CardFrames_Sampler/PNG_256x358/frame_common_attack.9slice.json` | JSON | 161 B |
| `AshenDeck_CardFrames_Sampler/PNG_256x358/frame_common_attack_sm.png` | PNG | 64,664 B |
| `AshenDeck_CardFrames_Sampler/PNG_256x358/frame_common_full.9slice.json` | JSON | 159 B |
| `AshenDeck_CardFrames_Sampler/PNG_256x358/frame_common_full_sm.png` | PNG | 51,296 B |
| `AshenDeck_CardFrames_Sampler/PNG_256x358/frame_common_skill.9slice.json` | JSON | 160 B |
| `AshenDeck_CardFrames_Sampler/PNG_256x358/frame_common_skill_sm.png` | PNG | 63,047 B |
| `AshenDeck_CardFrames_Sampler/PNG_256x358/mask_art_window_sm.png` | PNG | 977 B |
| `AshenDeck_CardFrames_Sampler/PNG_32/badge_cost_common_32.png` | PNG | 2,052 B |
| `AshenDeck_CardFrames_Sampler/PNG_32/badge_stat_common_32.png` | PNG | 1,776 B |
| `AshenDeck_CardFrames_Sampler/PNG_32/crest_common_32.png` | PNG | 1,772 B |
| `AshenDeck_CardFrames_Sampler/PNG_32/emblem_attack_32.png` | PNG | 1,961 B |
| `AshenDeck_CardFrames_Sampler/PNG_32/emblem_skill_32.png` | PNG | 1,772 B |
| `AshenDeck_CardFrames_Sampler/PNG_32/sigil_common_32.png` | PNG | 1,942 B |
| `AshenDeck_CardFrames_Sampler/PNG_512x716/back_common.png` | PNG | 501,903 B |
| `AshenDeck_CardFrames_Sampler/PNG_512x716/frame_common_attack.9slice.json` | JSON | 158 B |
| `AshenDeck_CardFrames_Sampler/PNG_512x716/frame_common_attack.png` | PNG | 211,996 B |
| `AshenDeck_CardFrames_Sampler/PNG_512x716/frame_common_full.9slice.json` | JSON | 156 B |
| `AshenDeck_CardFrames_Sampler/PNG_512x716/frame_common_full.png` | PNG | 169,309 B |
| `AshenDeck_CardFrames_Sampler/PNG_512x716/frame_common_skill.9slice.json` | JSON | 157 B |
| `AshenDeck_CardFrames_Sampler/PNG_512x716/frame_common_skill.png` | PNG | 207,653 B |
| `AshenDeck_CardFrames_Sampler/PNG_512x716/mask_art_window.png` | PNG | 2,450 B |
| `AshenDeck_CardFrames_Sampler/Panels/1024x400/panel_rules_common.9slice.json` | JSON | 161 B |
| `AshenDeck_CardFrames_Sampler/Panels/1024x400/panel_rules_common_xl.png` | PNG | 303,750 B |
| `AshenDeck_CardFrames_Sampler/Panels/256x100/panel_rules_common.9slice.json` | JSON | 160 B |
| `AshenDeck_CardFrames_Sampler/Panels/256x100/panel_rules_common_sm.png` | PNG | 28,090 B |
| `AshenDeck_CardFrames_Sampler/Panels/512x200/panel_rules_common.9slice.json` | JSON | 157 B |
| `AshenDeck_CardFrames_Sampler/Panels/512x200/panel_rules_common.png` | PNG | 96,480 B |
| `AshenDeck_CardFrames_Sampler/README.txt` | TXT | 6,539 B |

#### `AshenDeck_StatusIcons_Lite_v1.0.1.zip` — 41 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `AshenDeck_StatusIcons_Lite/Atlas/status_icons_atlas.json` | JSON | 1,304 B |
| `AshenDeck_StatusIcons_Lite/Atlas/status_icons_atlas.png` | PNG | 247,645 B |
| `AshenDeck_StatusIcons_Lite/CHANGELOG.txt` | TXT | 144 B |
| `AshenDeck_StatusIcons_Lite/LICENSE.txt` | TXT | 3,143 B |
| `AshenDeck_StatusIcons_Lite/PNG_128/icon_bleed_128.png` | PNG | 17,207 B |
| `AshenDeck_StatusIcons_Lite/PNG_128/icon_block_128.png` | PNG | 23,078 B |
| `AshenDeck_StatusIcons_Lite/PNG_128/icon_burn_128.png` | PNG | 23,998 B |
| `AshenDeck_StatusIcons_Lite/PNG_128/icon_energy_gain_128.png` | PNG | 27,439 B |
| `AshenDeck_StatusIcons_Lite/PNG_128/icon_frozen_128.png` | PNG | 15,362 B |
| `AshenDeck_StatusIcons_Lite/PNG_128/icon_poison_128.png` | PNG | 13,577 B |
| `AshenDeck_StatusIcons_Lite/PNG_128/icon_regen_128.png` | PNG | 24,529 B |
| `AshenDeck_StatusIcons_Lite/PNG_128/icon_strength_128.png` | PNG | 18,098 B |
| `AshenDeck_StatusIcons_Lite/PNG_128/icon_stun_128.png` | PNG | 19,251 B |
| `AshenDeck_StatusIcons_Lite/PNG_128/icon_thorns_128.png` | PNG | 28,694 B |
| `AshenDeck_StatusIcons_Lite/PNG_128/icon_vulnerable_128.png` | PNG | 19,737 B |
| `AshenDeck_StatusIcons_Lite/PNG_128/icon_weakness_128.png` | PNG | 9,977 B |
| `AshenDeck_StatusIcons_Lite/PNG_32/icon_bleed_32.png` | PNG | 1,858 B |
| `AshenDeck_StatusIcons_Lite/PNG_32/icon_block_32.png` | PNG | 2,315 B |
| `AshenDeck_StatusIcons_Lite/PNG_32/icon_burn_32.png` | PNG | 2,446 B |
| `AshenDeck_StatusIcons_Lite/PNG_32/icon_energy_gain_32.png` | PNG | 2,579 B |
| `AshenDeck_StatusIcons_Lite/PNG_32/icon_frozen_32.png` | PNG | 1,772 B |
| `AshenDeck_StatusIcons_Lite/PNG_32/icon_poison_32.png` | PNG | 1,642 B |
| `AshenDeck_StatusIcons_Lite/PNG_32/icon_regen_32.png` | PNG | 2,551 B |
| `AshenDeck_StatusIcons_Lite/PNG_32/icon_strength_32.png` | PNG | 2,006 B |
| `AshenDeck_StatusIcons_Lite/PNG_32/icon_stun_32.png` | PNG | 2,056 B |
| `AshenDeck_StatusIcons_Lite/PNG_32/icon_thorns_32.png` | PNG | 2,702 B |
| `AshenDeck_StatusIcons_Lite/PNG_32/icon_vulnerable_32.png` | PNG | 2,032 B |
| `AshenDeck_StatusIcons_Lite/PNG_32/icon_weakness_32.png` | PNG | 1,306 B |
| `AshenDeck_StatusIcons_Lite/PNG_64/icon_bleed_64.png` | PNG | 5,321 B |
| `AshenDeck_StatusIcons_Lite/PNG_64/icon_block_64.png` | PNG | 6,998 B |
| `AshenDeck_StatusIcons_Lite/PNG_64/icon_burn_64.png` | PNG | 7,490 B |
| `AshenDeck_StatusIcons_Lite/PNG_64/icon_energy_gain_64.png` | PNG | 8,052 B |
| `AshenDeck_StatusIcons_Lite/PNG_64/icon_frozen_64.png` | PNG | 4,954 B |
| `AshenDeck_StatusIcons_Lite/PNG_64/icon_poison_64.png` | PNG | 4,479 B |
| `AshenDeck_StatusIcons_Lite/PNG_64/icon_regen_64.png` | PNG | 7,789 B |
| `AshenDeck_StatusIcons_Lite/PNG_64/icon_strength_64.png` | PNG | 5,812 B |
| `AshenDeck_StatusIcons_Lite/PNG_64/icon_stun_64.png` | PNG | 6,041 B |
| `AshenDeck_StatusIcons_Lite/PNG_64/icon_thorns_64.png` | PNG | 8,646 B |
| `AshenDeck_StatusIcons_Lite/PNG_64/icon_vulnerable_64.png` | PNG | 5,870 B |
| `AshenDeck_StatusIcons_Lite/PNG_64/icon_weakness_64.png` | PNG | 3,442 B |
| `AshenDeck_StatusIcons_Lite/README.txt` | TXT | 3,372 B |

#### `CardPacks.zip` — 2 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `CardPacks.png` | PNG | 209,111 B |
| `CardPackage.aseprite` | ASEPRITE | 770,578 B |

#### `Card_Game_Frames_and_Icons_v1.0.zip` — 77 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `LICENSE.txt` | TXT | 565 B |
| `README.md` | MD | 1,249 B |
| `example_scene.png` | PNG | 336,437 B |
| `spritesheet.json` | JSON | 7,600 B |
| `spritesheet.png` | PNG | 390,917 B |
| `PNG/card_backs/back_blue.png` | PNG | 30,223 B |
| `PNG/card_backs/back_gold.png` | PNG | 23,883 B |
| `PNG/card_backs/back_green.png` | PNG | 22,174 B |
| `PNG/card_backs/back_purple.png` | PNG | 42,346 B |
| `PNG/card_backs/back_red.png` | PNG | 31,264 B |
| `PNG/cost_gems/cost_0.png` | PNG | 3,993 B |
| `PNG/cost_gems/cost_1.png` | PNG | 3,156 B |
| `PNG/cost_gems/cost_2.png` | PNG | 3,995 B |
| `PNG/cost_gems/cost_3.png` | PNG | 4,162 B |
| `PNG/cost_gems/cost_4.png` | PNG | 3,679 B |
| `PNG/cost_gems/cost_5.png` | PNG | 3,973 B |
| `PNG/cost_gems/cost_6.png` | PNG | 4,103 B |
| `PNG/cost_gems/cost_7.png` | PNG | 3,701 B |
| `PNG/cost_gems/cost_8.png` | PNG | 4,203 B |
| `PNG/cost_gems/cost_9.png` | PNG | 4,119 B |
| `PNG/frames/frame_creature_common.png` | PNG | 9,707 B |
| `PNG/frames/frame_creature_epic.png` | PNG | 9,793 B |
| `PNG/frames/frame_creature_legendary.png` | PNG | 9,594 B |
| `PNG/frames/frame_creature_rare.png` | PNG | 9,585 B |
| `PNG/frames/frame_creature_uncommon.png` | PNG | 9,236 B |
| `PNG/frames/frame_fullart_common.png` | PNG | 8,298 B |
| `PNG/frames/frame_fullart_epic.png` | PNG | 8,391 B |
| `PNG/frames/frame_fullart_legendary.png` | PNG | 8,024 B |
| `PNG/frames/frame_fullart_rare.png` | PNG | 8,165 B |
| `PNG/frames/frame_fullart_uncommon.png` | PNG | 7,965 B |
| `PNG/frames/playing_card_blank.png` | PNG | 2,704 B |
| `PNG/gems/gem_blue.png` | PNG | 2,927 B |
| `PNG/gems/gem_green.png` | PNG | 2,922 B |
| `PNG/gems/gem_purple.png` | PNG | 2,994 B |
| `PNG/gems/gem_red.png` | PNG | 2,908 B |
| `PNG/gems/gem_white.png` | PNG | 2,810 B |
| `PNG/gems/gem_yellow.png` | PNG | 3,001 B |
| `PNG/icons/icon_attack.png` | PNG | 2,054 B |
| `PNG/icons/icon_coin.png` | PNG | 3,984 B |
| `PNG/icons/icon_deck.png` | PNG | 2,759 B |
| `PNG/icons/icon_defense.png` | PNG | 2,248 B |
| `PNG/icons/icon_discard.png` | PNG | 1,917 B |
| `PNG/icons/icon_draw.png` | PNG | 1,435 B |
| `PNG/icons/icon_drop.png` | PNG | 2,125 B |
| `PNG/icons/icon_energy.png` | PNG | 2,415 B |
| `PNG/icons/icon_flame.png` | PNG | 2,130 B |
| `PNG/icons/icon_health.png` | PNG | 2,238 B |
| `PNG/icons/icon_leaf.png` | PNG | 1,788 B |
| `PNG/icons/icon_magic.png` | PNG | 2,998 B |
| `PNG/icons/icon_skull.png` | PNG | 3,036 B |
| `PNG/icons/icon_speed.png` | PNG | 1,780 B |
| `PNG/name_plates/plate_dark.png` | PNG | 2,071 B |
| `PNG/name_plates/plate_metal.png` | PNG | 1,607 B |
| `PNG/name_plates/plate_scroll.png` | PNG | 1,797 B |
| `PNG/rarity_gems/rarity_common.png` | PNG | 1,846 B |
| `PNG/rarity_gems/rarity_epic.png` | PNG | 1,846 B |
| `PNG/rarity_gems/rarity_legendary.png` | PNG | 1,863 B |
| `PNG/rarity_gems/rarity_rare.png` | PNG | 1,817 B |
| `PNG/rarity_gems/rarity_uncommon.png` | PNG | 1,799 B |
| `PNG/slots/slot_empty.png` | PNG | 3,210 B |
| `PNG/slots/slot_highlight.png` | PNG | 6,733 B |
| `PNG/slots/slot_selected.png` | PNG | 5,999 B |
| `PNG/stat_badges/badge_attack.png` | PNG | 5,368 B |
| `PNG/stat_badges/badge_attack_blank.png` | PNG | 3,893 B |
| `PNG/stat_badges/badge_defense.png` | PNG | 5,587 B |
| `PNG/stat_badges/badge_defense_blank.png` | PNG | 3,875 B |
| `PNG/stat_badges/badge_health.png` | PNG | 5,212 B |
| `PNG/stat_badges/badge_health_blank.png` | PNG | 3,823 B |
| `PNG/suits/suit_club.png` | PNG | 2,399 B |
| `PNG/suits/suit_diamond.png` | PNG | 2,498 B |
| `PNG/suits/suit_heart.png` | PNG | 2,871 B |
| `PNG/suits/suit_spade.png` | PNG | 2,395 B |
| `PNG/type_banners/banner_creature.png` | PNG | 3,704 B |
| `PNG/type_banners/banner_hero.png` | PNG | 2,697 B |
| `PNG/type_banners/banner_item.png` | PNG | 2,321 B |
| `PNG/type_banners/banner_spell.png` | PNG | 2,701 B |
| `PNG/type_banners/banner_trap.png` | PNG | 2,527 B |

#### `Classic Dark Fantasy RPG UI Kit.zip` — 228 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `Classic Dark Fantasy RPG UI Kit/README.txt` | TXT | 13,197 B |
| `Classic Dark Fantasy RPG UI Kit/fonts/Cinzel-OFL.txt` | TXT | 4,383 B |
| `Classic Dark Fantasy RPG UI Kit/fonts/Cinzel[wght].ttf` | TTF | 125,468 B |
| `Classic Dark Fantasy RPG UI Kit/fonts/CrimsonText-Bold.ttf` | TTF | 112,796 B |
| `Classic Dark Fantasy RPG UI Kit/fonts/CrimsonText-OFL.txt` | TXT | 4,393 B |
| `Classic Dark Fantasy RPG UI Kit/fonts/CrimsonText-Regular.ttf` | TTF | 107,200 B |
| `Classic Dark Fantasy RPG UI Kit/fonts/CrimsonText-SemiBold.ttf` | TTF | 111,176 B |
| `Classic Dark Fantasy RPG UI Kit/godot_theme/classic_rpg_theme.tres` | TRES | 30,493 B |
| `Classic Dark Fantasy RPG UI Kit/godot_theme/demo_hud.tscn` | TSCN | 22,069 B |
| `Classic Dark Fantasy RPG UI Kit/godot_theme/theme_setup_notes.txt` | TXT | 3,523 B |
| `Classic Dark Fantasy RPG UI Kit/metadata/nine_slice_margins.json` | JSON | 50,927 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/btn_crimson_disabled.png` | PNG | 23,685 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/btn_crimson_hover.png` | PNG | 29,240 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/btn_crimson_normal.png` | PNG | 28,246 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/btn_crimson_pressed.png` | PNG | 28,082 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/btn_primary_disabled.png` | PNG | 23,685 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/btn_primary_hover.png` | PNG | 29,278 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/btn_primary_normal.png` | PNG | 25,764 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/btn_primary_pressed.png` | PNG | 25,736 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/btn_square_disabled.png` | PNG | 9,491 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/btn_square_hover.png` | PNG | 11,833 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/btn_square_normal.png` | PNG | 10,807 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/btn_square_pressed.png` | PNG | 10,739 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/tab_active.png` | PNG | 12,521 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/tab_hover.png` | PNG | 13,039 B |
| `Classic Dark Fantasy RPG UI Kit/png/buttons_tabs/tab_inactive.png` | PNG | 12,971 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/checkbox_checked.png` | PNG | 3,010 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/checkbox_disabled.png` | PNG | 1,467 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/checkbox_hover.png` | PNG | 1,466 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/checkbox_unchecked.png` | PNG | 1,675 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/dropdown_disabled.png` | PNG | 953 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/dropdown_hover.png` | PNG | 2,511 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/dropdown_normal.png` | PNG | 2,620 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/dropdown_pressed.png` | PNG | 2,509 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/glyph_arrow_left.png` | PNG | 1,524 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/glyph_arrow_right.png` | PNG | 1,548 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/glyph_checkmark.png` | PNG | 1,524 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/glyph_close.png` | PNG | 2,030 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/glyph_info.png` | PNG | 952 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/glyph_minus.png` | PNG | 474 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/glyph_plus.png` | PNG | 1,334 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/glyph_settings.png` | PNG | 2,682 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/input_disabled.png` | PNG | 869 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/input_focus.png` | PNG | 2,577 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/input_normal.png` | PNG | 2,095 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/loading_bar_fill.png` | PNG | 779 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/loading_bar_track.png` | PNG | 2,527 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/radio_checked.png` | PNG | 4,229 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/radio_hover.png` | PNG | 2,912 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/radio_unchecked.png` | PNG | 3,061 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/scrollbar_grabber_hover_v.png` | PNG | 1,869 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/scrollbar_grabber_v.png` | PNG | 2,357 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/scrollbar_track_v.png` | PNG | 1,549 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/slider_fill.png` | PNG | 430 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/slider_grabber_hover.png` | PNG | 2,084 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/slider_grabber_normal.png` | PNG | 2,042 B |
| `Classic Dark Fantasy RPG UI Kit/png/controls_widgets/slider_track.png` | PNG | 1,457 B |
| `Classic Dark Fantasy RPG UI Kit/png/cursors/cursor_gauntlet.png` | PNG | 3,194 B |
| `Classic Dark Fantasy RPG UI Kit/png/cursors/cursor_interact.png` | PNG | 2,704 B |
| `Classic Dark Fantasy RPG UI Kit/png/cursors/cursor_locked.png` | PNG | 3,769 B |
| `Classic Dark Fantasy RPG UI Kit/png/cursors/cursor_spell.png` | PNG | 5,793 B |
| `Classic Dark Fantasy RPG UI Kit/png/cursors/cursor_sword.png` | PNG | 3,416 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/bar_fill_health.png` | PNG | 691 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/bar_fill_mana.png` | PNG | 690 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/bar_fill_stamina.png` | PNG | 681 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/bar_fill_xp.png` | PNG | 633 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/bar_frame.png` | PNG | 18,304 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/bar_track.png` | PNG | 15,959 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/boss_bar_frame.png` | PNG | 52,913 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/cooldown_overlay_radial.png` | PNG | 1,234 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/globe_bezel_ornate.png` | PNG | 74,242 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/globe_glass_overlay.png` | PNG | 60,329 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/globe_liquid_cobalt.png` | PNG | 27,165 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/globe_liquid_crimson.png` | PNG | 26,583 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/globe_liquid_emerald.png` | PNG | 26,016 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/globe_liquid_gold.png` | PNG | 27,776 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/globe_preview_hp.png` | PNG | 79,283 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/globe_preview_mp.png` | PNG | 79,956 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/globe_socket_back.png` | PNG | 64,244 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/hotbar_endcap_left.png` | PNG | 15,264 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/hotbar_endcap_right.png` | PNG | 15,214 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/minimap_circle_frame.png` | PNG | 73,346 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/minimap_marker_boss.png` | PNG | 2,101 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/minimap_marker_chest.png` | PNG | 1,535 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/minimap_marker_portal.png` | PNG | 2,411 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/minimap_marker_quest.png` | PNG | 2,582 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/minimap_player_arrow.png` | PNG | 1,977 B |
| `Classic Dark Fantasy RPG UI Kit/png/hud_bars_globes/minimap_square_frame.png` | PNG | 66,798 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/equip_amulet.png` | PNG | 4,527 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/equip_belt.png` | PNG | 1,550 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/equip_boots.png` | PNG | 2,492 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/equip_chest.png` | PNG | 5,165 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/equip_gloves.png` | PNG | 3,573 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/equip_helm.png` | PNG | 4,564 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/equip_ring.png` | PNG | 5,527 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/equip_shield.png` | PNG | 4,231 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/equip_weapon.png` | PNG | 3,869 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/rarity_common.png` | PNG | 2,662 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/rarity_epic.png` | PNG | 2,628 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/rarity_legendary.png` | PNG | 2,456 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/rarity_rare.png` | PNG | 2,556 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/rarity_uncommon.png` | PNG | 2,696 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/skill_link_active.png` | PNG | 497 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/skill_link_inactive.png` | PNG | 218 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/skill_node_active.png` | PNG | 7,487 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/skill_node_available.png` | PNG | 5,502 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/skill_node_locked.png` | PNG | 4,272 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/skill_node_normal.png` | PNG | 5,197 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/slot_hover.png` | PNG | 22,273 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/slot_locked.png` | PNG | 24,588 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/slot_normal.png` | PNG | 22,100 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/slot_selected.png` | PNG | 22,508 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/status_frame_buff.png` | PNG | 1,669 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/status_frame_debuff.png` | PNG | 1,653 B |
| `Classic Dark Fantasy RPG UI Kit/png/slots_inventory/status_frame_neutral.png` | PNG | 1,686 B |
| `Classic Dark Fantasy RPG UI Kit/png/windows_panels/dialog_frame.png` | PNG | 15,965 B |
| `Classic Dark Fantasy RPG UI Kit/png/windows_panels/divider_ornate_gold.png` | PNG | 4,948 B |
| `Classic Dark Fantasy RPG UI Kit/png/windows_panels/header_ribbon_gold.png` | PNG | 38,012 B |
| `Classic Dark Fantasy RPG UI Kit/png/windows_panels/panel_iron_dark.png` | PNG | 78,991 B |
| `Classic Dark Fantasy RPG UI Kit/png/windows_panels/panel_parchment_clean.png` | PNG | 43,480 B |
| `Classic Dark Fantasy RPG UI Kit/png/windows_panels/panel_parchment_framed.png` | PNG | 92,742 B |
| `Classic Dark Fantasy RPG UI Kit/png/windows_panels/panel_recessed_well.png` | PNG | 41,667 B |
| `Classic Dark Fantasy RPG UI Kit/png/windows_panels/panel_stone_ornate.png` | PNG | 82,076 B |
| `Classic Dark Fantasy RPG UI Kit/png/windows_panels/panel_tooltip.png` | PNG | 43,716 B |
| `Classic Dark Fantasy RPG UI Kit/png/windows_panels/title_screen_frame.png` | PNG | 190,475 B |
| `Classic Dark Fantasy RPG UI Kit/previews/all_assets_preview.png` | PNG | 768,437 B |
| `Classic Dark Fantasy RPG UI Kit/previews/hud_gameplay_mockup.png` | PNG | 1,865,320 B |
| `Classic Dark Fantasy RPG UI Kit/previews/itch_card_thumbnail.png` | PNG | 290,310 B |
| `Classic Dark Fantasy RPG UI Kit/previews/itch_cover_banner.png` | PNG | 683,486 B |
| `Classic Dark Fantasy RPG UI Kit/previews/menus_and_skill_tree_preview.png` | PNG | 1,226,572 B |
| `Classic Dark Fantasy RPG UI Kit/svg/buttons_tabs/btn_crimson_disabled.svg` | SVG | 3,071 B |
| `Classic Dark Fantasy RPG UI Kit/svg/buttons_tabs/btn_crimson_hover.svg` | SVG | 3,076 B |
| `Classic Dark Fantasy RPG UI Kit/svg/buttons_tabs/btn_crimson_normal.svg` | SVG | 3,083 B |
| `Classic Dark Fantasy RPG UI Kit/svg/buttons_tabs/btn_crimson_pressed.svg` | SVG | 3,083 B |
| `Classic Dark Fantasy RPG UI Kit/svg/buttons_tabs/btn_primary_disabled.svg` | SVG | 3,071 B |
| `Classic Dark Fantasy RPG UI Kit/svg/buttons_tabs/btn_primary_hover.svg` | SVG | 3,076 B |
| `Classic Dark Fantasy RPG UI Kit/svg/buttons_tabs/btn_primary_normal.svg` | SVG | 3,075 B |
| `Classic Dark Fantasy RPG UI Kit/svg/buttons_tabs/btn_primary_pressed.svg` | SVG | 3,075 B |
| `Classic Dark Fantasy RPG UI Kit/svg/buttons_tabs/btn_square_disabled.svg` | SVG | 3,065 B |
| `Classic Dark Fantasy RPG UI Kit/svg/buttons_tabs/btn_square_hover.svg` | SVG | 3,070 B |
| `Classic Dark Fantasy RPG UI Kit/svg/buttons_tabs/btn_square_normal.svg` | SVG | 3,069 B |
| `Classic Dark Fantasy RPG UI Kit/svg/buttons_tabs/btn_square_pressed.svg` | SVG | 3,069 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/checkbox_checked.svg` | SVG | 3,005 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/checkbox_disabled.svg` | SVG | 2,847 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/checkbox_hover.svg` | SVG | 2,847 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/checkbox_unchecked.svg` | SVG | 2,853 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/dropdown_disabled.svg` | SVG | 2,922 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/dropdown_hover.svg` | SVG | 2,933 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/dropdown_normal.svg` | SVG | 2,940 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/dropdown_pressed.svg` | SVG | 2,933 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/glyph_arrow_left.svg` | SVG | 2,776 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/glyph_arrow_right.svg` | SVG | 2,776 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/glyph_checkmark.svg` | SVG | 2,776 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/glyph_close.svg` | SVG | 2,747 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/glyph_info.svg` | SVG | 2,778 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/glyph_minus.svg` | SVG | 2,720 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/glyph_plus.svg` | SVG | 2,741 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/glyph_settings.svg` | SVG | 2,937 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/input_disabled.svg` | SVG | 2,847 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/input_focus.svg` | SVG | 2,970 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/input_normal.svg` | SVG | 2,851 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/loading_bar_fill.svg` | SVG | 3,112 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/loading_bar_track.svg` | SVG | 2,851 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/radio_checked.svg` | SVG | 2,934 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/radio_hover.svg` | SVG | 2,815 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/radio_unchecked.svg` | SVG | 2,821 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/scrollbar_grabber_hover_v.svg` | SVG | 3,062 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/scrollbar_grabber_v.svg` | SVG | 3,061 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/scrollbar_track_v.svg` | SVG | 2,728 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/slider_fill.svg` | SVG | 2,777 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/slider_grabber_hover.svg` | SVG | 2,895 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/slider_grabber_normal.svg` | SVG | 2,895 B |
| `Classic Dark Fantasy RPG UI Kit/svg/controls_widgets/slider_track.svg` | SVG | 2,826 B |
| `Classic Dark Fantasy RPG UI Kit/svg/cursors/cursor_gauntlet.svg` | SVG | 2,935 B |
| `Classic Dark Fantasy RPG UI Kit/svg/cursors/cursor_interact.svg` | SVG | 3,069 B |
| `Classic Dark Fantasy RPG UI Kit/svg/cursors/cursor_locked.svg` | SVG | 2,957 B |
| `Classic Dark Fantasy RPG UI Kit/svg/cursors/cursor_spell.svg` | SVG | 3,058 B |
| `Classic Dark Fantasy RPG UI Kit/svg/cursors/cursor_sword.svg` | SVG | 3,257 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/bar_fill_health.svg` | SVG | 3,111 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/bar_fill_mana.svg` | SVG | 3,111 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/bar_fill_stamina.svg` | SVG | 3,111 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/bar_fill_xp.svg` | SVG | 3,111 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/cooldown_overlay_radial.svg` | SVG | 2,894 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/globe_liquid_cobalt.svg` | SVG | 3,713 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/globe_liquid_crimson.svg` | SVG | 3,713 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/globe_liquid_emerald.svg` | SVG | 3,713 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/globe_liquid_gold.svg` | SVG | 3,713 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/minimap_marker_boss.svg` | SVG | 2,958 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/minimap_marker_chest.svg` | SVG | 2,883 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/minimap_marker_portal.svg` | SVG | 2,793 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/minimap_marker_quest.svg` | SVG | 2,865 B |
| `Classic Dark Fantasy RPG UI Kit/svg/hud_bars_globes/minimap_player_arrow.svg` | SVG | 2,811 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/equip_amulet.svg` | SVG | 2,863 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/equip_belt.svg` | SVG | 2,821 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/equip_boots.svg` | SVG | 2,821 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/equip_chest.svg` | SVG | 2,884 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/equip_gloves.svg` | SVG | 2,881 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/equip_helm.svg` | SVG | 2,929 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/equip_ring.svg` | SVG | 2,967 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/equip_shield.svg` | SVG | 2,845 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/equip_weapon.svg` | SVG | 2,846 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/rarity_common.svg` | SVG | 3,301 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/rarity_epic.svg` | SVG | 3,301 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/rarity_legendary.svg` | SVG | 3,301 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/rarity_rare.svg` | SVG | 3,301 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/rarity_uncommon.svg` | SVG | 3,301 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/skill_link_active.svg` | SVG | 2,723 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/skill_link_inactive.svg` | SVG | 2,718 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/skill_node_active.svg` | SVG | 3,098 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/skill_node_available.svg` | SVG | 2,965 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/skill_node_locked.svg` | SVG | 2,960 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/skill_node_normal.svg` | SVG | 2,964 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/slot_hover.svg` | SVG | 3,138 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/slot_locked.svg` | SVG | 3,133 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/slot_normal.svg` | SVG | 3,137 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/slot_selected.svg` | SVG | 3,139 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/status_frame_buff.svg` | SVG | 2,936 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/status_frame_debuff.svg` | SVG | 2,936 B |
| `Classic Dark Fantasy RPG UI Kit/svg/slots_inventory/status_frame_neutral.svg` | SVG | 2,936 B |
| `Classic Dark Fantasy RPG UI Kit/svg/windows_panels/dialog_frame.svg` | SVG | 4,681 B |
| `Classic Dark Fantasy RPG UI Kit/svg/windows_panels/divider_ornate_gold.svg` | SVG | 3,127 B |
| `Classic Dark Fantasy RPG UI Kit/svg/windows_panels/panel_iron_dark.svg` | SVG | 4,681 B |
| `Classic Dark Fantasy RPG UI Kit/svg/windows_panels/panel_parchment_clean.svg` | SVG | 3,160 B |
| `Classic Dark Fantasy RPG UI Kit/svg/windows_panels/panel_parchment_framed.svg` | SVG | 4,756 B |
| `Classic Dark Fantasy RPG UI Kit/svg/windows_panels/panel_recessed_well.svg` | SVG | 2,949 B |
| `Classic Dark Fantasy RPG UI Kit/svg/windows_panels/panel_stone_ornate.svg` | SVG | 4,681 B |
| `Classic Dark Fantasy RPG UI Kit/svg/windows_panels/panel_tooltip.svg` | SVG | 2,949 B |
| `Classic Dark Fantasy RPG UI Kit/svg/windows_panels/title_screen_frame.svg` | SVG | 4,681 B |

#### `DICE.zip` — 48 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `DICE/black1.gif` | GIF | 1,610 B |
| `DICE/blue1.gif` | GIF | 1,642 B |
| `DICE/diceroll.gif` | GIF | 2,037 B |
| `DICE/diceroll_black.gif` | GIF | 1,924 B |
| `DICE/diceroll_blue.gif` | GIF | 1,926 B |
| `DICE/diceroll_gray.gif` | GIF | 1,924 B |
| `DICE/diceroll_green.gif` | GIF | 1,924 B |
| `DICE/diceroll_pink.gif` | GIF | 1,925 B |
| `DICE/diceroll_purple.gif` | GIF | 1,920 B |
| `DICE/diceroll_red.gif` | GIF | 1,912 B |
| `DICE/diceroll_yellow.gif` | GIF | 1,925 B |
| `DICE/freebies/DiceBG.png` | PNG | 9,697 B |
| `DICE/freebies/dicerolllogo.gif` | GIF | 6,244 B |
| `DICE/freebies/lightswitch.gif` | GIF | 1,129 B |
| `DICE/freebies/mascotbob2happy.gif` | GIF | 1,478 B |
| `DICE/freebies/mascothatflip.gif` | GIF | 4,505 B |
| `DICE/freebies/minusbigpress.gif` | GIF | 985 B |
| `DICE/freebies/MINUSPRESS.gif` | GIF | 886 B |
| `DICE/freebies/morebuttons.png` | PNG | 558 B |
| `DICE/freebies/plusbigpress.gif` | GIF | 1,011 B |
| `DICE/freebies/PLUSPRESS.gif` | GIF | 930 B |
| `DICE/freebies/sliderpress.gif` | GIF | 1,069 B |
| `DICE/freebies/sliderpress.png` | PNG | 318 B |
| `DICE/freebies/TOTAL.png` | PNG | 4,087 B |
| `DICE/freebies/transparentbuttonsquare.png` | PNG | 3,312 B |
| `DICE/freebies/VerticalCoinFlip.gif` | GIF | 3,125 B |
| `DICE/freebies/VerticalCoinFlip2.gif` | GIF | 3,126 B |
| `DICE/freebies/VerticalCoinFlip3.gif` | GIF | 2,988 B |
| `DICE/freebies/voicebubble.gif` | GIF | 987 B |
| `DICE/gray1.gif` | GIF | 1,660 B |
| `DICE/green1.gif` | GIF | 1,642 B |
| `DICE/greenyellow.gif` | GIF | 1,642 B |
| `DICE/pink1.gif` | GIF | 1,637 B |
| `DICE/purple1.gif` | GIF | 1,651 B |
| `DICE/red1.gif` | GIF | 1,681 B |
| `DICE/rotatingdice.gif` | GIF | 2,724 B |
| `DICE/selectrainbow.gif` | GIF | 1,341 B |
| `DICE/white1.gif` | GIF | 1,612 B |
| `DICE/wingdice_blue.gif` | GIF | 3,799 B |
| `DICE/wingdice_green.gif` | GIF | 3,799 B |
| `DICE/wingdice_grey.gif` | GIF | 3,799 B |
| `DICE/wingdice_pink.gif` | GIF | 3,799 B |
| `DICE/wingdice_pinkish.gif` | GIF | 3,799 B |
| `DICE/wingdice_purple.gif` | GIF | 3,799 B |
| `DICE/wingdice_rotate.gif` | GIF | 3,684 B |
| `DICE/wingdice_sparkle.gif` | GIF | 7,208 B |
| `DICE/wingdice_yellow.gif` | GIF | 3,799 B |
| `DICE/zRead Me.txt` | TXT | 282 B |

#### `Elemental_Magic_VFX_LITE.zip` — 161 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_11.png` | PNG | 793 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_10.png` | PNG | 900 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_08.png` | PNG | 1,080 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_02.png` | PNG | 504 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_07.png` | PNG | 1,138 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_06.png` | PNG | 1,208 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_03.png` | PNG | 719 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_01.png` | PNG | 381 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_00.png` | PNG | 238 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_04.png` | PNG | 908 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_12.png` | PNG | 592 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_05.png` | PNG | 1,095 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_13.png` | PNG | 382 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_pixel/wind_powerup_09.png` | PNG | 1,024 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_11.png` | PNG | 18,383 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_10.png` | PNG | 22,976 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_08.png` | PNG | 28,871 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_02.png` | PNG | 12,632 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_07.png` | PNG | 27,909 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_06.png` | PNG | 25,610 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_03.png` | PNG | 15,767 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_01.png` | PNG | 9,659 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_00.png` | PNG | 4,660 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_04.png` | PNG | 19,781 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_12.png` | PNG | 14,103 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_05.png` | PNG | 23,068 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_13.png` | PNG | 9,132 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/frames_hd/wind_powerup_09.png` | PNG | 26,694 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/wind_powerup_pixel_sheet_64px_14f.png` | PNG | 7,841 B |
| `Elemental_Magic_VFX_LITE/Wind/wind_powerup/wind_powerup_sheet_192px_14f.png` | PNG | 259,563 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_pixel/water_shield_04.png` | PNG | 1,413 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_pixel/water_shield_06.png` | PNG | 1,489 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_pixel/water_shield_11.png` | PNG | 1,333 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_pixel/water_shield_01.png` | PNG | 1,490 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_pixel/water_shield_09.png` | PNG | 1,464 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_pixel/water_shield_10.png` | PNG | 1,465 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_pixel/water_shield_02.png` | PNG | 1,388 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_pixel/water_shield_07.png` | PNG | 1,534 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_pixel/water_shield_03.png` | PNG | 1,470 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_pixel/water_shield_00.png` | PNG | 1,476 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_pixel/water_shield_05.png` | PNG | 1,280 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_pixel/water_shield_08.png` | PNG | 1,361 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_hd/water_shield_04.png` | PNG | 36,766 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_hd/water_shield_06.png` | PNG | 33,548 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_hd/water_shield_11.png` | PNG | 36,035 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_hd/water_shield_01.png` | PNG | 33,735 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_hd/water_shield_09.png` | PNG | 35,467 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_hd/water_shield_10.png` | PNG | 36,580 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_hd/water_shield_02.png` | PNG | 33,041 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_hd/water_shield_07.png` | PNG | 33,621 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_hd/water_shield_03.png` | PNG | 35,651 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_hd/water_shield_00.png` | PNG | 33,441 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_hd/water_shield_05.png` | PNG | 36,263 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/frames_hd/water_shield_08.png` | PNG | 32,906 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/water_shield_pixel_sheet_64px_12f.png` | PNG | 12,152 B |
| `Elemental_Magic_VFX_LITE/Water/water_shield/water_shield_sheet_192px_12f.png` | PNG | 392,761 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_pixel/lightning_impact_11.png` | PNG | 96 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_pixel/lightning_impact_03.png` | PNG | 1,844 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_pixel/lightning_impact_01.png` | PNG | 759 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_pixel/lightning_impact_08.png` | PNG | 105 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_pixel/lightning_impact_10.png` | PNG | 96 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_pixel/lightning_impact_00.png` | PNG | 441 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_pixel/lightning_impact_09.png` | PNG | 96 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_pixel/lightning_impact_06.png` | PNG | 978 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_pixel/lightning_impact_07.png` | PNG | 156 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_pixel/lightning_impact_04.png` | PNG | 1,837 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_pixel/lightning_impact_05.png` | PNG | 1,546 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_pixel/lightning_impact_02.png` | PNG | 1,536 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_hd/lightning_impact_11.png` | PNG | 223 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_hd/lightning_impact_03.png` | PNG | 32,630 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_hd/lightning_impact_01.png` | PNG | 17,871 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_hd/lightning_impact_08.png` | PNG | 30,978 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_hd/lightning_impact_10.png` | PNG | 16,537 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_hd/lightning_impact_00.png` | PNG | 9,623 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_hd/lightning_impact_09.png` | PNG | 19,179 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_hd/lightning_impact_06.png` | PNG | 33,040 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_hd/lightning_impact_07.png` | PNG | 32,145 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_hd/lightning_impact_04.png` | PNG | 33,396 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_hd/lightning_impact_05.png` | PNG | 33,574 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/frames_hd/lightning_impact_02.png` | PNG | 27,748 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/lightning_impact_pixel_sheet_64px_12f.png` | PNG | 7,994 B |
| `Elemental_Magic_VFX_LITE/Lightning/lightning_impact/lightning_impact_sheet_192px_12f.png` | PNG | 293,924 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_pixel/holy_aura_01.png` | PNG | 944 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_pixel/holy_aura_06.png` | PNG | 893 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_pixel/holy_aura_00.png` | PNG | 951 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_pixel/holy_aura_07.png` | PNG | 914 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_pixel/holy_aura_04.png` | PNG | 906 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_pixel/holy_aura_02.png` | PNG | 943 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_pixel/holy_aura_05.png` | PNG | 883 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_pixel/holy_aura_10.png` | PNG | 931 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_pixel/holy_aura_08.png` | PNG | 855 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_pixel/holy_aura_09.png` | PNG | 893 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_pixel/holy_aura_11.png` | PNG | 969 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_pixel/holy_aura_03.png` | PNG | 926 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_hd/holy_aura_01.png` | PNG | 25,289 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_hd/holy_aura_06.png` | PNG | 25,644 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_hd/holy_aura_00.png` | PNG | 25,139 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_hd/holy_aura_07.png` | PNG | 25,817 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_hd/holy_aura_04.png` | PNG | 25,845 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_hd/holy_aura_02.png` | PNG | 24,824 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_hd/holy_aura_05.png` | PNG | 24,743 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_hd/holy_aura_10.png` | PNG | 24,713 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_hd/holy_aura_08.png` | PNG | 25,813 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_hd/holy_aura_09.png` | PNG | 25,579 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_hd/holy_aura_11.png` | PNG | 25,883 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/frames_hd/holy_aura_03.png` | PNG | 25,413 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/holy_aura_sheet_192px_12f.png` | PNG | 290,696 B |
| `Elemental_Magic_VFX_LITE/Holy/holy_aura/holy_aura_pixel_sheet_64px_12f.png` | PNG | 7,284 B |
| `Elemental_Magic_VFX_LITE/README.txt` | TXT | 1,307 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_10.png` | PNG | 2,999 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_14.png` | PNG | 110 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_00.png` | PNG | 96 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_04.png` | PNG | 2,565 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_03.png` | PNG | 1,924 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_07.png` | PNG | 3,006 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_06.png` | PNG | 2,898 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_02.png` | PNG | 1,216 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_05.png` | PNG | 2,939 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_08.png` | PNG | 3,062 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_13.png` | PNG | 1,644 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_12.png` | PNG | 2,292 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_11.png` | PNG | 2,890 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_15.png` | PNG | 96 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_09.png` | PNG | 2,865 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_pixel/arcane_arcane_circle_01.png` | PNG | 581 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/arcane_arcane_circle_sheet_192px_16f.png` | PNG | 530,548 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_10.png` | PNG | 41,092 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_14.png` | PNG | 36,009 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_00.png` | PNG | 4,334 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_04.png` | PNG | 37,991 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_03.png` | PNG | 30,098 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_07.png` | PNG | 44,258 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_06.png` | PNG | 43,382 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_02.png` | PNG | 21,861 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_05.png` | PNG | 42,819 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_08.png` | PNG | 43,680 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_13.png` | PNG | 33,202 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_12.png` | PNG | 36,510 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_11.png` | PNG | 40,744 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_15.png` | PNG | 223 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_09.png` | PNG | 42,387 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/frames_hd/arcane_arcane_circle_01.png` | PNG | 12,338 B |
| `Elemental_Magic_VFX_LITE/Arcane/arcane_arcane_circle/arcane_arcane_circle_pixel_sheet_64px_16f.png` | PNG | 26,560 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/fire_projectile_sheet_192px_8f.png` | PNG | 102,961 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_pixel/fire_projectile_05.png` | PNG | 538 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_pixel/fire_projectile_07.png` | PNG | 503 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_pixel/fire_projectile_03.png` | PNG | 488 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_pixel/fire_projectile_01.png` | PNG | 521 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_pixel/fire_projectile_04.png` | PNG | 524 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_pixel/fire_projectile_00.png` | PNG | 523 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_pixel/fire_projectile_02.png` | PNG | 516 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_pixel/fire_projectile_06.png` | PNG | 502 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_hd/fire_projectile_05.png` | PNG | 14,009 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_hd/fire_projectile_07.png` | PNG | 13,948 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_hd/fire_projectile_03.png` | PNG | 13,326 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_hd/fire_projectile_01.png` | PNG | 13,136 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_hd/fire_projectile_04.png` | PNG | 13,700 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_hd/fire_projectile_00.png` | PNG | 13,511 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_hd/fire_projectile_02.png` | PNG | 13,236 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/frames_hd/fire_projectile_06.png` | PNG | 13,912 B |
| `Elemental_Magic_VFX_LITE/Fire/fire_projectile/fire_projectile_pixel_sheet_64px_8f.png` | PNG | 2,183 B |

#### `Shikashi's Fantasy Icons Pack v2.zip` — 18 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `Shikashi's Fantasy Icons Pack v2/#1 - Transparent Icons.png` | PNG | 114,704 B |
| `Shikashi's Fantasy Icons Pack v2/#2 - Transparent Icons & Drop Shadow.png` | PNG | 128,017 B |
| `Shikashi's Fantasy Icons Pack v2/Background 1a.png` | PNG | 118,540 B |
| `Shikashi's Fantasy Icons Pack v2/Background 1b.png` | PNG | 126,514 B |
| `Shikashi's Fantasy Icons Pack v2/Background 2.png` | PNG | 109,322 B |
| `Shikashi's Fantasy Icons Pack v2/BG 10.png` | PNG | 107,574 B |
| `Shikashi's Fantasy Icons Pack v2/BG 11.png` | PNG | 101,890 B |
| `Shikashi's Fantasy Icons Pack v2/BG 3a.png` | PNG | 131,987 B |
| `Shikashi's Fantasy Icons Pack v2/BG 3b.png` | PNG | 139,507 B |
| `Shikashi's Fantasy Icons Pack v2/BG 3c.png` | PNG | 136,798 B |
| `Shikashi's Fantasy Icons Pack v2/BG 4a.png` | PNG | 164,860 B |
| `Shikashi's Fantasy Icons Pack v2/BG 4b.png` | PNG | 164,923 B |
| `Shikashi's Fantasy Icons Pack v2/BG 5.png` | PNG | 123,896 B |
| `Shikashi's Fantasy Icons Pack v2/BG 6.png` | PNG | 124,132 B |
| `Shikashi's Fantasy Icons Pack v2/BG 7.png` | PNG | 123,995 B |
| `Shikashi's Fantasy Icons Pack v2/BG 8.png` | PNG | 114,131 B |
| `Shikashi's Fantasy Icons Pack v2/BG 9.png` | PNG | 134,150 B |
| `Shikashi's Fantasy Icons Pack v2/Shikashi's Fantasy Icons Pack.txt` | TXT | 3,649 B |

#### `card_battle-kit_v1.0.zip` — 203 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `card_battle-kit_v1.0/cover_1280x720.png` | PNG | 10,550 B |
| `card_battle-kit_v1.0/cover_630x500.png` | PNG | 7,173 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/victory_fanfare_01.wav` | WAV | 102,840 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_select_03.wav` | WAV | 3,612 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_select_04.wav` | WAV | 3,632 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_hover_04.wav` | WAV | 3,280 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_hover_03.wav` | WAV | 3,436 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_slam_05.wav` | WAV | 4,568 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/attack_hit_01.wav` | WAV | 6,142 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/defeat_low_01.wav` | WAV | 80,364 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/attack_hit_06.wav` | WAV | 3,188 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/mana_gain_02.wav` | WAV | 4,988 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/mana_gain_05.wav` | WAV | 6,940 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/victory_fanfare_02.wav` | WAV | 102,796 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_draw_03.wav` | WAV | 6,904 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_draw_04.wav` | WAV | 3,628 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_slam_01.wav` | WAV | 3,812 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_slam_06.wav` | WAV | 3,228 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/mana_gain_04.wav` | WAV | 6,288 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/mana_gain_03.wav` | WAV | 5,608 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_draw_05.wav` | WAV | 6,120 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_hover_06.wav` | WAV | 3,600 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_draw_02.wav` | WAV | 4,310 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_hover_01.wav` | WAV | 4,232 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_select_01.wav` | WAV | 3,640 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_select_06.wav` | WAV | 3,628 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/victory_fanfare_03.wav` | WAV | 102,816 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_slam_02.wav` | WAV | 3,088 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/defeat_low_02.wav` | WAV | 81,832 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/attack_hit_05.wav` | WAV | 6,360 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/attack_hit_02.wav` | WAV | 3,410 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/mana_gain_06.wav` | WAV | 8,476 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/mana_gain_01.wav` | WAV | 4,404 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_slam_03.wav` | WAV | 5,304 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_slam_04.wav` | WAV | 3,324 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_draw_01.wav` | WAV | 3,312 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_hover_02.wav` | WAV | 3,470 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_hover_05.wav` | WAV | 3,328 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_select_05.wav` | WAV | 3,628 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/card_select_02.wav` | WAV | 3,628 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/attack_hit_03.wav` | WAV | 3,984 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/defeat_low_03.wav` | WAV | 81,964 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/wav/attack_hit_04.wav` | WAV | 3,124 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/mana_gain_04.ogg` | OGG | 5,143 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/mana_gain_03.ogg` | OGG | 4,952 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_hover_06.ogg` | OGG | 4,574 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/victory_fanfare_01.ogg` | OGG | 12,451 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_draw_03.ogg` | OGG | 4,740 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_draw_04.ogg` | OGG | 4,803 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_slam_01.ogg` | OGG | 4,511 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_slam_06.ogg` | OGG | 4,498 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/attack_hit_06.ogg` | OGG | 4,673 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/defeat_low_01.ogg` | OGG | 14,222 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/attack_hit_01.ogg` | OGG | 4,881 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/mana_gain_02.ogg` | OGG | 4,906 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/mana_gain_05.ogg` | OGG | 5,095 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_select_05.ogg` | OGG | 4,311 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_select_02.ogg` | OGG | 4,302 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/victory_fanfare_03.ogg` | OGG | 11,607 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_hover_03.ogg` | OGG | 4,490 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/mana_gain_06.ogg` | OGG | 5,218 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/mana_gain_01.ogg` | OGG | 4,996 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_hover_04.ogg` | OGG | 4,515 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_select_01.ogg` | OGG | 4,278 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_select_06.ogg` | OGG | 4,328 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_slam_05.ogg` | OGG | 4,633 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_slam_02.ogg` | OGG | 4,526 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/attack_hit_02.ogg` | OGG | 4,690 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/attack_hit_05.ogg` | OGG | 4,945 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/defeat_low_02.ogg` | OGG | 14,643 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_hover_05.ogg` | OGG | 4,540 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_hover_02.ogg` | OGG | 4,471 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/victory_fanfare_02.ogg` | OGG | 11,870 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/attack_hit_04.ogg` | OGG | 4,623 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/defeat_low_03.ogg` | OGG | 16,614 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/attack_hit_03.ogg` | OGG | 4,788 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_slam_03.ogg` | OGG | 4,707 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_slam_04.ogg` | OGG | 4,578 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_draw_01.ogg` | OGG | 4,452 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_draw_05.ogg` | OGG | 4,889 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_draw_02.ogg` | OGG | 4,608 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_select_03.ogg` | OGG | 4,288 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_select_04.ogg` | OGG | 4,311 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/ogg/card_hover_01.ogg` | OGG | 4,674 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/README.md` | MD | 1,052 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/demo.html` | HTML | 10,022 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/demo.mp3` | MP3 | 145,272 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/manifest.csv` | CSV | 2,875 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/build_info.json` | JSON | 509 B |
| `card_battle-kit_v1.0/sfx/card_battle_ui/license.txt` | TXT | 488 B |
| `card_battle-kit_v1.0/build_info.json` | JSON | 970 B |
| `card_battle-kit_v1.0/README.md` | MD | 2,377 B |
| `card_battle-kit_v1.0/license.txt` | TXT | 539 B |
| `card_battle-kit_v1.0/font/FactoryPixel-Regular.ttf` | TTF | 12,788 B |
| `card_battle-kit_v1.0/font/FactoryPixel-Bold.bdf` | BDF | 9,717 B |
| `card_battle-kit_v1.0/font/card_battle/solid_bold/sample.png` | PNG | 2,224 B |
| `card_battle-kit_v1.0/font/card_battle/solid_bold/sheet.png` | PNG | 1,029 B |
| `card_battle-kit_v1.0/font/card_battle/solid_bold/metrics.json` | JSON | 10,114 B |
| `card_battle-kit_v1.0/font/card_battle/solid_bold/card_battle-solid_bold.fnt` | FNT | 8,252 B |
| `card_battle-kit_v1.0/font/card_battle/solid/sample.png` | PNG | 2,180 B |
| `card_battle-kit_v1.0/font/card_battle/solid/card_battle-solid.fnt` | FNT | 8,252 B |
| `card_battle-kit_v1.0/font/card_battle/solid/sheet.png` | PNG | 1,023 B |
| `card_battle-kit_v1.0/font/card_battle/solid/metrics.json` | JSON | 10,115 B |
| `card_battle-kit_v1.0/font/card_battle/outline/sample.png` | PNG | 3,277 B |
| `card_battle-kit_v1.0/font/card_battle/outline/card_battle-outline.fnt` | FNT | 8,287 B |
| `card_battle-kit_v1.0/font/card_battle/outline/sheet.png` | PNG | 1,764 B |
| `card_battle-kit_v1.0/font/card_battle/outline/metrics.json` | JSON | 10,152 B |
| `card_battle-kit_v1.0/font/card_battle/shadow/card_battle-shadow.fnt` | FNT | 8,258 B |
| `card_battle-kit_v1.0/font/card_battle/shadow/sample.png` | PNG | 2,992 B |
| `card_battle-kit_v1.0/font/card_battle/shadow/metrics.json` | JSON | 10,121 B |
| `card_battle-kit_v1.0/font/card_battle/shadow/sheet.png` | PNG | 1,513 B |
| `card_battle-kit_v1.0/font/card_battle/shadow_bold/sheet.png` | PNG | 1,424 B |
| `card_battle-kit_v1.0/font/card_battle/shadow_bold/card_battle-shadow_bold.fnt` | FNT | 8,258 B |
| `card_battle-kit_v1.0/font/card_battle/shadow_bold/sample.png` | PNG | 2,960 B |
| `card_battle-kit_v1.0/font/card_battle/shadow_bold/metrics.json` | JSON | 10,120 B |
| `card_battle-kit_v1.0/font/card_battle/outline_bold/metrics.json` | JSON | 10,150 B |
| `card_battle-kit_v1.0/font/card_battle/outline_bold/sample.png` | PNG | 3,184 B |
| `card_battle-kit_v1.0/font/card_battle/outline_bold/card_battle-outline_bold.fnt` | FNT | 8,286 B |
| `card_battle-kit_v1.0/font/card_battle/outline_bold/sheet.png` | PNG | 1,653 B |
| `card_battle-kit_v1.0/font/FactoryPixel-Bold.ttf` | TTF | 12,572 B |
| `card_battle-kit_v1.0/font/FactoryPixel-Regular.bdf` | BDF | 9,720 B |
| `card_battle-kit_v1.0/ui/card_battle/radio_checked.png` | PNG | 170 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_lock_light.png` | PNG | 119 B |
| `card_battle-kit_v1.0/ui/card_battle/slot_idle.png` | PNG | 158 B |
| `card_battle-kit_v1.0/ui/card_battle/manifest.csv` | CSV | 2,805 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_minus_dark.png` | PNG | 95 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_arrow_dark.png` | PNG | 107 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_arrow_light.png` | PNG | 107 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_minus_light.png` | PNG | 95 B |
| `card_battle-kit_v1.0/ui/card_battle/panel_sunken_cut.png` | PNG | 333 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_cross_dark.png` | PNG | 179 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_cursor_light.png` | PNG | 116 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_check_gold.png` | PNG | 119 B |
| `card_battle-kit_v1.0/ui/card_battle/panel_flat.png` | PNG | 173 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_heart_gold.png` | PNG | 135 B |
| `card_battle-kit_v1.0/ui/card_battle/button_square_pressed.png` | PNG | 148 B |
| `card_battle-kit_v1.0/ui/card_battle/bar_frame_64x12.png` | PNG | 125 B |
| `card_battle-kit_v1.0/ui/card_battle/button_wide_disabled.png` | PNG | 185 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_coin_dark.png` | PNG | 146 B |
| `card_battle-kit_v1.0/ui/card_battle/scroll_track_v.png` | PNG | 132 B |
| `card_battle-kit_v1.0/ui/card_battle/panel_window.png` | PNG | 316 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_shield_dark.png` | PNG | 119 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_shield_light.png` | PNG | 119 B |
| `card_battle-kit_v1.0/ui/card_battle/button_wide_normal.png` | PNG | 201 B |
| `card_battle-kit_v1.0/ui/card_battle/button_square_normal.png` | PNG | 154 B |
| `card_battle-kit_v1.0/ui/card_battle/radio_unchecked.png` | PNG | 151 B |
| `card_battle-kit_v1.0/ui/card_battle/input_field.png` | PNG | 193 B |
| `card_battle-kit_v1.0/ui/card_battle/radio_disabled.png` | PNG | 151 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_chevron_dark.png` | PNG | 139 B |
| `card_battle-kit_v1.0/ui/card_battle/bar_fill_solid_64x12.png` | PNG | 118 B |
| `card_battle-kit_v1.0/ui/card_battle/dropdown.png` | PNG | 184 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_plus_light.png` | PNG | 111 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_coin_gold.png` | PNG | 145 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_coin_light.png` | PNG | 146 B |
| `card_battle-kit_v1.0/ui/card_battle/slider_thumb_pressed.png` | PNG | 156 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_key_light.png` | PNG | 133 B |
| `card_battle-kit_v1.0/ui/card_battle/checkbox_disabled.png` | PNG | 172 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_star_light.png` | PNG | 139 B |
| `card_battle-kit_v1.0/ui/card_battle/slider_thumb.png` | PNG | 166 B |
| `card_battle-kit_v1.0/ui/card_battle/bar_frame_32x8.png` | PNG | 105 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_chevron_light.png` | PNG | 139 B |
| `card_battle-kit_v1.0/ui/card_battle/divider_thin.png` | PNG | 73 B |
| `card_battle-kit_v1.0/ui/card_battle/panel_window_cut.png` | PNG | 358 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_shield_gold.png` | PNG | 118 B |
| `card_battle-kit_v1.0/ui/card_battle/checkbox_checked.png` | PNG | 177 B |
| `card_battle-kit_v1.0/ui/card_battle/slider_groove.png` | PNG | 123 B |
| `card_battle-kit_v1.0/ui/card_battle/checkbox_unchecked.png` | PNG | 124 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_chevron_gold.png` | PNG | 138 B |
| `card_battle-kit_v1.0/ui/card_battle/divider_heading.png` | PNG | 94 B |
| `card_battle-kit_v1.0/ui/card_battle/scroll_arrow_down.png` | PNG | 157 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_menu_light.png` | PNG | 98 B |
| `card_battle-kit_v1.0/ui/card_battle/titlebar.png` | PNG | 107 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_star_gold.png` | PNG | 138 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_cross_light.png` | PNG | 179 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_key_gold.png` | PNG | 132 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_plus_dark.png` | PNG | 111 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_check_light.png` | PNG | 118 B |
| `card_battle-kit_v1.0/ui/card_battle/scroll_thumb_v.png` | PNG | 152 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_menu_dark.png` | PNG | 98 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_cursor_dark.png` | PNG | 116 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_lock_gold.png` | PNG | 118 B |
| `card_battle-kit_v1.0/ui/card_battle/scroll_arrow_up.png` | PNG | 152 B |
| `card_battle-kit_v1.0/ui/card_battle/input_field_line.png` | PNG | 125 B |
| `card_battle-kit_v1.0/ui/card_battle/button_square_disabled.png` | PNG | 142 B |
| `card_battle-kit_v1.0/ui/card_battle/slot_selected.png` | PNG | 133 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_arrow_gold.png` | PNG | 106 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_minus_gold.png` | PNG | 94 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_heart_light.png` | PNG | 136 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_check_dark.png` | PNG | 118 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_heart_dark.png` | PNG | 136 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_cross_gold.png` | PNG | 179 B |
| `card_battle-kit_v1.0/ui/card_battle/divider_double.png` | PNG | 84 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_plus_gold.png` | PNG | 111 B |
| `card_battle-kit_v1.0/ui/card_battle/button_close.png` | PNG | 159 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_key_dark.png` | PNG | 133 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_star_dark.png` | PNG | 139 B |
| `card_battle-kit_v1.0/ui/card_battle/bar_fill_striped_64x12.png` | PNG | 127 B |
| `card_battle-kit_v1.0/ui/card_battle/panel_sunken.png` | PNG | 286 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_menu_gold.png` | PNG | 97 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_lock_dark.png` | PNG | 119 B |
| `card_battle-kit_v1.0/ui/card_battle/sym_cursor_gold.png` | PNG | 115 B |
| `card_battle-kit_v1.0/ui/card_battle/button_wide_pressed.png` | PNG | 193 B |
| `card_battle-kit_v1.0/preview_9slice.gif` | GIF | 29,233 B |

#### `card_battle_ui_v1.0.zip` — 88 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `card_battle_ui_v1.0/license.txt` | TXT | 488 B |
| `card_battle_ui_v1.0/build_info.json` | JSON | 509 B |
| `card_battle_ui_v1.0/README.md` | MD | 1,052 B |
| `card_battle_ui_v1.0/demo.html` | HTML | 10,022 B |
| `card_battle_ui_v1.0/ogg/card_select_06.ogg` | OGG | 4,328 B |
| `card_battle_ui_v1.0/ogg/card_select_01.ogg` | OGG | 4,278 B |
| `card_battle_ui_v1.0/ogg/card_hover_04.ogg` | OGG | 4,515 B |
| `card_battle_ui_v1.0/ogg/mana_gain_01.ogg` | OGG | 4,996 B |
| `card_battle_ui_v1.0/ogg/mana_gain_06.ogg` | OGG | 5,218 B |
| `card_battle_ui_v1.0/ogg/card_hover_03.ogg` | OGG | 4,490 B |
| `card_battle_ui_v1.0/ogg/defeat_low_02.ogg` | OGG | 14,643 B |
| `card_battle_ui_v1.0/ogg/card_draw_02.ogg` | OGG | 4,608 B |
| `card_battle_ui_v1.0/ogg/card_draw_05.ogg` | OGG | 4,889 B |
| `card_battle_ui_v1.0/ogg/card_hover_06.ogg` | OGG | 4,574 B |
| `card_battle_ui_v1.0/ogg/mana_gain_03.ogg` | OGG | 4,952 B |
| `card_battle_ui_v1.0/ogg/mana_gain_04.ogg` | OGG | 5,143 B |
| `card_battle_ui_v1.0/ogg/card_hover_01.ogg` | OGG | 4,674 B |
| `card_battle_ui_v1.0/ogg/card_select_04.ogg` | OGG | 4,311 B |
| `card_battle_ui_v1.0/ogg/card_select_03.ogg` | OGG | 4,288 B |
| `card_battle_ui_v1.0/ogg/victory_fanfare_02.ogg` | OGG | 11,870 B |
| `card_battle_ui_v1.0/ogg/attack_hit_01.ogg` | OGG | 4,881 B |
| `card_battle_ui_v1.0/ogg/defeat_low_01.ogg` | OGG | 14,222 B |
| `card_battle_ui_v1.0/ogg/attack_hit_06.ogg` | OGG | 4,673 B |
| `card_battle_ui_v1.0/ogg/card_draw_04.ogg` | OGG | 4,803 B |
| `card_battle_ui_v1.0/ogg/card_draw_03.ogg` | OGG | 4,740 B |
| `card_battle_ui_v1.0/ogg/card_slam_06.ogg` | OGG | 4,498 B |
| `card_battle_ui_v1.0/ogg/card_slam_01.ogg` | OGG | 4,511 B |
| `card_battle_ui_v1.0/ogg/card_select_02.ogg` | OGG | 4,302 B |
| `card_battle_ui_v1.0/ogg/victory_fanfare_03.ogg` | OGG | 11,607 B |
| `card_battle_ui_v1.0/ogg/card_select_05.ogg` | OGG | 4,311 B |
| `card_battle_ui_v1.0/ogg/mana_gain_05.ogg` | OGG | 5,095 B |
| `card_battle_ui_v1.0/ogg/mana_gain_02.ogg` | OGG | 4,906 B |
| `card_battle_ui_v1.0/ogg/attack_hit_05.ogg` | OGG | 4,945 B |
| `card_battle_ui_v1.0/ogg/attack_hit_02.ogg` | OGG | 4,690 B |
| `card_battle_ui_v1.0/ogg/card_slam_02.ogg` | OGG | 4,526 B |
| `card_battle_ui_v1.0/ogg/card_slam_05.ogg` | OGG | 4,633 B |
| `card_battle_ui_v1.0/ogg/card_hover_02.ogg` | OGG | 4,471 B |
| `card_battle_ui_v1.0/ogg/card_hover_05.ogg` | OGG | 4,540 B |
| `card_battle_ui_v1.0/ogg/victory_fanfare_01.ogg` | OGG | 12,451 B |
| `card_battle_ui_v1.0/ogg/card_slam_04.ogg` | OGG | 4,578 B |
| `card_battle_ui_v1.0/ogg/card_slam_03.ogg` | OGG | 4,707 B |
| `card_battle_ui_v1.0/ogg/card_draw_01.ogg` | OGG | 4,452 B |
| `card_battle_ui_v1.0/ogg/attack_hit_03.ogg` | OGG | 4,788 B |
| `card_battle_ui_v1.0/ogg/defeat_low_03.ogg` | OGG | 16,614 B |
| `card_battle_ui_v1.0/ogg/attack_hit_04.ogg` | OGG | 4,623 B |
| `card_battle_ui_v1.0/wav/mana_gain_03.wav` | WAV | 5,608 B |
| `card_battle_ui_v1.0/wav/card_hover_02.wav` | WAV | 3,470 B |
| `card_battle_ui_v1.0/wav/card_hover_05.wav` | WAV | 3,328 B |
| `card_battle_ui_v1.0/wav/mana_gain_04.wav` | WAV | 6,288 B |
| `card_battle_ui_v1.0/wav/attack_hit_03.wav` | WAV | 3,984 B |
| `card_battle_ui_v1.0/wav/defeat_low_03.wav` | WAV | 81,964 B |
| `card_battle_ui_v1.0/wav/attack_hit_04.wav` | WAV | 3,124 B |
| `card_battle_ui_v1.0/wav/card_draw_02.wav` | WAV | 4,310 B |
| `card_battle_ui_v1.0/wav/card_select_04.wav` | WAV | 3,632 B |
| `card_battle_ui_v1.0/wav/card_draw_05.wav` | WAV | 6,120 B |
| `card_battle_ui_v1.0/wav/card_select_03.wav` | WAV | 3,612 B |
| `card_battle_ui_v1.0/wav/card_hover_04.wav` | WAV | 3,280 B |
| `card_battle_ui_v1.0/wav/mana_gain_05.wav` | WAV | 6,940 B |
| `card_battle_ui_v1.0/wav/mana_gain_02.wav` | WAV | 4,988 B |
| `card_battle_ui_v1.0/wav/card_hover_03.wav` | WAV | 3,436 B |
| `card_battle_ui_v1.0/wav/card_draw_04.wav` | WAV | 3,628 B |
| `card_battle_ui_v1.0/wav/card_select_02.wav` | WAV | 3,628 B |
| `card_battle_ui_v1.0/wav/card_draw_03.wav` | WAV | 6,904 B |
| `card_battle_ui_v1.0/wav/card_select_05.wav` | WAV | 3,628 B |
| `card_battle_ui_v1.0/wav/card_slam_06.wav` | WAV | 3,228 B |
| `card_battle_ui_v1.0/wav/card_slam_01.wav` | WAV | 3,812 B |
| `card_battle_ui_v1.0/wav/defeat_low_02.wav` | WAV | 81,832 B |
| `card_battle_ui_v1.0/wav/attack_hit_05.wav` | WAV | 6,360 B |
| `card_battle_ui_v1.0/wav/attack_hit_02.wav` | WAV | 3,410 B |
| `card_battle_ui_v1.0/wav/victory_fanfare_01.wav` | WAV | 102,840 B |
| `card_battle_ui_v1.0/wav/card_select_06.wav` | WAV | 3,628 B |
| `card_battle_ui_v1.0/wav/card_select_01.wav` | WAV | 3,640 B |
| `card_battle_ui_v1.0/wav/card_slam_02.wav` | WAV | 3,088 B |
| `card_battle_ui_v1.0/wav/card_slam_05.wav` | WAV | 4,568 B |
| `card_battle_ui_v1.0/wav/attack_hit_01.wav` | WAV | 6,142 B |
| `card_battle_ui_v1.0/wav/defeat_low_01.wav` | WAV | 80,364 B |
| `card_battle_ui_v1.0/wav/attack_hit_06.wav` | WAV | 3,188 B |
| `card_battle_ui_v1.0/wav/victory_fanfare_02.wav` | WAV | 102,796 B |
| `card_battle_ui_v1.0/wav/mana_gain_01.wav` | WAV | 4,404 B |
| `card_battle_ui_v1.0/wav/mana_gain_06.wav` | WAV | 8,476 B |
| `card_battle_ui_v1.0/wav/victory_fanfare_03.wav` | WAV | 102,816 B |
| `card_battle_ui_v1.0/wav/card_slam_04.wav` | WAV | 3,324 B |
| `card_battle_ui_v1.0/wav/card_slam_03.wav` | WAV | 5,304 B |
| `card_battle_ui_v1.0/wav/card_draw_01.wav` | WAV | 3,312 B |
| `card_battle_ui_v1.0/wav/card_hover_06.wav` | WAV | 3,600 B |
| `card_battle_ui_v1.0/wav/card_hover_01.wav` | WAV | 4,232 B |
| `card_battle_ui_v1.0/manifest.csv` | CSV | 2,875 B |
| `card_battle_ui_v1.0/demo.mp3` | MP3 | 145,272 B |

#### `deckbuilder-ui-kit-free-sampler.zip` — 28 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `frames/frame-artifact-common.png` | PNG | 21,153 B |
| `frames/frame-creature-rare.png` | PNG | 29,504 B |
| `frames/frame-hero-uncommon.png` | PNG | 28,587 B |
| `frames/frame-spell-mythic.png` | PNG | 27,100 B |
| `card-backs/back-lotus-a.png` | PNG | 60,469 B |
| `card-backs/back-moons-a.png` | PNG | 301,464 B |
| `icons/icon-coin-obsidian.png` | PNG | 8,478 B |
| `icons/icon-heart-obsidian.png` | PNG | 4,726 B |
| `icons/icon-mana-crystal-obsidian.png` | PNG | 4,747 B |
| `icons/icon-poison-obsidian.png` | PNG | 4,174 B |
| `icons/icon-shield-obsidian.png` | PNG | 5,197 B |
| `icons/icon-sword-obsidian.png` | PNG | 3,057 B |
| `buttons/button-pill-hover.png` | PNG | 14,576 B |
| `buttons/button-pill-normal.png` | PNG | 8,373 B |
| `buttons/button-pill-pressed.png` | PNG | 7,941 B |
| `buttons/button-tab-wide-active.png` | PNG | 2,540 B |
| `counters/pip-gem-empty.png` | PNG | 1,710 B |
| `counters/pip-gem-filled.png` | PNG | 1,746 B |
| `counters/slot-circle-obsidian.png` | PNG | 6,663 B |
| `counters/slot-hex-obsidian.png` | PNG | 3,934 B |
| `zones/zone-deck-occupied.png` | PNG | 14,863 B |
| `zones/zone-discard-empty.png` | PNG | 6,227 B |
| `zones/zone-hand-occupied.png` | PNG | 18,136 B |
| `overlays/glow-violet.png` | PNG | 59,989 B |
| `overlays/select-ring-gold.png` | PNG | 13,761 B |
| `backgrounds/background-obsidian.png` | PNG | 2,728,088 B |
| `README.md` | MD | 1,729 B |
| `LICENSE.md` | MD | 370 B |

#### `painterly-monster-cards-free-assets.zip` — 28 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `painterly-monster-cards-free-v1.0/AI_DISCLOSURE.txt` | TXT | 260 B |
| `painterly-monster-cards-free-v1.0/LICENSE.txt` | TXT | 469 B |
| `painterly-monster-cards-free-v1.0/MANIFEST.csv` | CSV | 1,374 B |
| `painterly-monster-cards-free-v1.0/README.md` | MD | 2,829 B |
| `painterly-monster-cards-free-v1.0/cards.csv` | CSV | 1,722 B |
| `painterly-monster-cards-free-v1.0/cards.json` | JSON | 3,714 B |
| `painterly-monster-cards-free-v1.0/art/004_spider_queen.png` | PNG | 1,437,132 B |
| `painterly-monster-cards-free-v1.0/art/069_griffin.png` | PNG | 1,340,252 B |
| `painterly-monster-cards-free-v1.0/art/094_lich.png` | PNG | 1,329,978 B |
| `painterly-monster-cards-free-v1.0/art/104_tentacle_horror.png` | PNG | 1,287,379 B |
| `painterly-monster-cards-free-v1.0/art/151_mummy_pharaoh.png` | PNG | 1,262,333 B |
| `painterly-monster-cards-free-v1.0/art/183_yeti_elder.png` | PNG | 1,415,338 B |
| `painterly-monster-cards-free-v1.0/art/224_twin_flame_hound.png` | PNG | 1,236,147 B |
| `painterly-monster-cards-free-v1.0/art/255_ancient_dragon.png` | PNG | 1,363,297 B |
| `painterly-monster-cards-free-v1.0/art/259_phoenix.png` | PNG | 1,262,184 B |
| `painterly-monster-cards-free-v1.0/art/260_kraken.png` | PNG | 1,218,879 B |
| `painterly-monster-cards-free-v1.0/back/card_back.png` | PNG | 560,211 B |
| `painterly-monster-cards-free-v1.0/cards/004_spider_queen.png` | PNG | 926,269 B |
| `painterly-monster-cards-free-v1.0/cards/069_griffin.png` | PNG | 823,065 B |
| `painterly-monster-cards-free-v1.0/cards/094_lich.png` | PNG | 831,604 B |
| `painterly-monster-cards-free-v1.0/cards/104_tentacle_horror.png` | PNG | 849,007 B |
| `painterly-monster-cards-free-v1.0/cards/151_mummy_pharaoh.png` | PNG | 801,946 B |
| `painterly-monster-cards-free-v1.0/cards/183_yeti_elder.png` | PNG | 881,893 B |
| `painterly-monster-cards-free-v1.0/cards/224_twin_flame_hound.png` | PNG | 780,495 B |
| `painterly-monster-cards-free-v1.0/cards/255_ancient_dragon.png` | PNG | 864,419 B |
| `painterly-monster-cards-free-v1.0/cards/259_phoenix.png` | PNG | 869,174 B |
| `painterly-monster-cards-free-v1.0/cards/260_kraken.png` | PNG | 796,013 B |
| `painterly-monster-cards-free-v1.0/contact_sheets/all_10_cards.png` | PNG | 1,213,349 B |

#### `pixel-ui-kit_v1.0.zip` — 87 dosya

| Arşiv içi yol | Tür | Boyut |
|---|---|---:|
| `pixel-ui-kit_v1.0/README.md` | MD | 1,058 B |
| `pixel-ui-kit_v1.0/preview_9slice.gif` | GIF | 29,233 B |
| `pixel-ui-kit_v1.0/cover_630x500.png` | PNG | 7,173 B |
| `pixel-ui-kit_v1.0/cover_1280x720.png` | PNG | 10,550 B |
| `pixel-ui-kit_v1.0/license.txt` | TXT | 486 B |
| `pixel-ui-kit_v1.0/card_battle/sym_star_light.png` | PNG | 139 B |
| `pixel-ui-kit_v1.0/card_battle/scroll_arrow_down.png` | PNG | 157 B |
| `pixel-ui-kit_v1.0/card_battle/slider_thumb.png` | PNG | 166 B |
| `pixel-ui-kit_v1.0/card_battle/slot_selected.png` | PNG | 133 B |
| `pixel-ui-kit_v1.0/card_battle/sym_cursor_light.png` | PNG | 116 B |
| `pixel-ui-kit_v1.0/card_battle/divider_thin.png` | PNG | 73 B |
| `pixel-ui-kit_v1.0/card_battle/bar_frame_32x8.png` | PNG | 105 B |
| `pixel-ui-kit_v1.0/card_battle/sym_plus_light.png` | PNG | 111 B |
| `pixel-ui-kit_v1.0/card_battle/panel_sunken_cut.png` | PNG | 333 B |
| `pixel-ui-kit_v1.0/card_battle/sym_arrow_light.png` | PNG | 107 B |
| `pixel-ui-kit_v1.0/card_battle/sym_coin_light.png` | PNG | 146 B |
| `pixel-ui-kit_v1.0/card_battle/sym_minus_light.png` | PNG | 95 B |
| `pixel-ui-kit_v1.0/card_battle/sym_chevron_light.png` | PNG | 139 B |
| `pixel-ui-kit_v1.0/card_battle/sym_cursor_gold.png` | PNG | 115 B |
| `pixel-ui-kit_v1.0/card_battle/sym_plus_dark.png` | PNG | 111 B |
| `pixel-ui-kit_v1.0/card_battle/checkbox_disabled.png` | PNG | 172 B |
| `pixel-ui-kit_v1.0/card_battle/sym_menu_light.png` | PNG | 98 B |
| `pixel-ui-kit_v1.0/card_battle/sym_star_gold.png` | PNG | 138 B |
| `pixel-ui-kit_v1.0/card_battle/sym_menu_dark.png` | PNG | 98 B |
| `pixel-ui-kit_v1.0/card_battle/checkbox_unchecked.png` | PNG | 124 B |
| `pixel-ui-kit_v1.0/card_battle/sym_lock_gold.png` | PNG | 118 B |
| `pixel-ui-kit_v1.0/card_battle/dropdown.png` | PNG | 184 B |
| `pixel-ui-kit_v1.0/card_battle/scroll_track_v.png` | PNG | 132 B |
| `pixel-ui-kit_v1.0/card_battle/scroll_arrow_up.png` | PNG | 152 B |
| `pixel-ui-kit_v1.0/card_battle/input_field_line.png` | PNG | 125 B |
| `pixel-ui-kit_v1.0/card_battle/sym_heart_light.png` | PNG | 136 B |
| `pixel-ui-kit_v1.0/card_battle/button_wide_normal.png` | PNG | 201 B |
| `pixel-ui-kit_v1.0/card_battle/sym_star_dark.png` | PNG | 139 B |
| `pixel-ui-kit_v1.0/card_battle/sym_check_light.png` | PNG | 118 B |
| `pixel-ui-kit_v1.0/card_battle/radio_disabled.png` | PNG | 151 B |
| `pixel-ui-kit_v1.0/card_battle/sym_plus_gold.png` | PNG | 111 B |
| `pixel-ui-kit_v1.0/card_battle/slot_idle.png` | PNG | 158 B |
| `pixel-ui-kit_v1.0/card_battle/sym_cursor_dark.png` | PNG | 116 B |
| `pixel-ui-kit_v1.0/card_battle/panel_window.png` | PNG | 316 B |
| `pixel-ui-kit_v1.0/card_battle/sym_cross_light.png` | PNG | 179 B |
| `pixel-ui-kit_v1.0/card_battle/radio_checked.png` | PNG | 170 B |
| `pixel-ui-kit_v1.0/card_battle/button_square_pressed.png` | PNG | 148 B |
| `pixel-ui-kit_v1.0/card_battle/sym_menu_gold.png` | PNG | 97 B |
| `pixel-ui-kit_v1.0/card_battle/sym_lock_dark.png` | PNG | 119 B |
| `pixel-ui-kit_v1.0/card_battle/panel_sunken.png` | PNG | 286 B |
| `pixel-ui-kit_v1.0/card_battle/titlebar.png` | PNG | 107 B |
| `pixel-ui-kit_v1.0/card_battle/divider_heading.png` | PNG | 94 B |
| `pixel-ui-kit_v1.0/card_battle/slider_thumb_pressed.png` | PNG | 156 B |
| `pixel-ui-kit_v1.0/card_battle/panel_flat.png` | PNG | 173 B |
| `pixel-ui-kit_v1.0/card_battle/sym_chevron_gold.png` | PNG | 138 B |
| `pixel-ui-kit_v1.0/card_battle/sym_lock_light.png` | PNG | 119 B |
| `pixel-ui-kit_v1.0/card_battle/divider_double.png` | PNG | 84 B |
| `pixel-ui-kit_v1.0/card_battle/checkbox_checked.png` | PNG | 177 B |
| `pixel-ui-kit_v1.0/card_battle/button_close.png` | PNG | 159 B |
| `pixel-ui-kit_v1.0/card_battle/sym_shield_gold.png` | PNG | 118 B |
| `pixel-ui-kit_v1.0/card_battle/sym_key_dark.png` | PNG | 133 B |
| `pixel-ui-kit_v1.0/card_battle/panel_window_cut.png` | PNG | 358 B |
| `pixel-ui-kit_v1.0/card_battle/button_wide_pressed.png` | PNG | 193 B |
| `pixel-ui-kit_v1.0/card_battle/button_square_disabled.png` | PNG | 142 B |
| `pixel-ui-kit_v1.0/card_battle/sym_cross_dark.png` | PNG | 179 B |
| `pixel-ui-kit_v1.0/card_battle/sym_heart_gold.png` | PNG | 135 B |
| `pixel-ui-kit_v1.0/card_battle/sym_coin_dark.png` | PNG | 146 B |
| `pixel-ui-kit_v1.0/card_battle/sym_check_gold.png` | PNG | 119 B |
| `pixel-ui-kit_v1.0/card_battle/sym_minus_dark.png` | PNG | 95 B |
| `pixel-ui-kit_v1.0/card_battle/sym_arrow_dark.png` | PNG | 107 B |
| `pixel-ui-kit_v1.0/card_battle/input_field.png` | PNG | 193 B |
| `pixel-ui-kit_v1.0/card_battle/bar_fill_striped_64x12.png` | PNG | 127 B |
| `pixel-ui-kit_v1.0/card_battle/sym_chevron_dark.png` | PNG | 139 B |
| `pixel-ui-kit_v1.0/card_battle/radio_unchecked.png` | PNG | 151 B |
| `pixel-ui-kit_v1.0/card_battle/slider_groove.png` | PNG | 123 B |
| `pixel-ui-kit_v1.0/card_battle/scroll_thumb_v.png` | PNG | 152 B |
| `pixel-ui-kit_v1.0/card_battle/button_wide_disabled.png` | PNG | 185 B |
| `pixel-ui-kit_v1.0/card_battle/sym_shield_dark.png` | PNG | 119 B |
| `pixel-ui-kit_v1.0/card_battle/sym_key_gold.png` | PNG | 132 B |
| `pixel-ui-kit_v1.0/card_battle/sym_shield_light.png` | PNG | 119 B |
| `pixel-ui-kit_v1.0/card_battle/sym_heart_dark.png` | PNG | 136 B |
| `pixel-ui-kit_v1.0/card_battle/manifest.csv` | CSV | 2,805 B |
| `pixel-ui-kit_v1.0/card_battle/sym_check_dark.png` | PNG | 118 B |
| `pixel-ui-kit_v1.0/card_battle/sym_coin_gold.png` | PNG | 145 B |
| `pixel-ui-kit_v1.0/card_battle/bar_fill_solid_64x12.png` | PNG | 118 B |
| `pixel-ui-kit_v1.0/card_battle/sym_cross_gold.png` | PNG | 179 B |
| `pixel-ui-kit_v1.0/card_battle/bar_frame_64x12.png` | PNG | 125 B |
| `pixel-ui-kit_v1.0/card_battle/sym_arrow_gold.png` | PNG | 106 B |
| `pixel-ui-kit_v1.0/card_battle/sym_minus_gold.png` | PNG | 94 B |
| `pixel-ui-kit_v1.0/card_battle/sym_key_light.png` | PNG | 133 B |
| `pixel-ui-kit_v1.0/card_battle/button_square_normal.png` | PNG | 154 B |
| `pixel-ui-kit_v1.0/build_info.json` | JSON | 154 B |

### 3.3 Asset paketleri için bozukluk ve sınırlar

Açılabilen ZIP’ler Python ZIP okuyucusuyla listelendi; bütün arşivler tarama sırasında açılabildi. Bu, her image frame’in decode edilebilir olduğunu veya animasyonun görsel olarak doğru olduğunu garanti etmez. 7z’ler açılmadı; iç dosya sayısı ve hasar durumu bilinmiyor. Public runtime dosyalarının kaynak arşiv eşleşmesi `public/assets/ASSET_MANIFEST.md` içinde belgelenmiş.

## 4. Active Assets

| Asset grubu | TypeScript/CSS | Phaser key | Kullanıldığı yer | Durum |
|---|---|---|---|---|
| Dark fantasy UI textures (9 PNG) | `src/game/scenes/BootScene.ts` preload lines 34–42 | `title-frame`, `dark-panel`, `well-panel`, `gold-divider`, `btn-primary`, `btn-crimson`, `hp-bezel`, `hp-red`, `hp-blue` | Menü, oyuncu paneli, oyun sahnesi, yuvalar, modallar, düğmeler, can küreleri | ACTIVE |
| AshenDeck card UI (7 PNG) | `BootScene.ts` preload lines 43–49 | `card-frame-monster`, `card-frame-support`, `card-back`, `card-cost`, `card-stat`, `emblem-attack`, `emblem-skill` | Kart eli, rakip gizli el, monster ve destek el kartları, stat/cost/type işaretleri | ACTIVE |
| Dice (2 GIF) | `BootScene.ts` preload lines 50–51 | `die-black`, `die-red` | Menü zarları, action dice paneli, initiative display | ACTIVE |
| Sound effects (5 OGG) | `BootScene.ts` preload lines 52–56 | `sfx-select`, `sfx-slam`, `sfx-hit`, `sfx-mana`, `sfx-win` | Seçim, kart koyma, savaş, AP ve galibiyet olayları | ACTIVE |
| Fonts (2 TTF) | `src/styles.css` @font-face | CSS `Cinzel`, `Crimson` | Phaser text style fontFamily, uygulama metni | ACTIVE |

Aktif asset toplamı 25 farklı runtime dosyasıdır. Board/background ve slotların bir bölümü `BootScene` içindeki Graphics/Rectangle/Text çizimleriyle üretilir; bu kodla çizilenler asset dosyası değildir.

## 5. Unused Assets

| Dosya/paket | Kanıt | Görsel açıklama / olası kullanım |
|---|---|---|
| `public/assets/pixel-ui-kit/card_battle/button_wide_normal.png` | `src/` içinde referans yok | Piksel geniş düğme; 48×16 |
| `public/assets/pixel-ui-kit/card_battle/button_wide_pressed.png` | `src/` içinde referans yok | Piksel basılı düğme; 48×16 |
| `public/assets/pixel-ui-kit/card_battle/slot_idle.png` | `src/` içinde referans yok | Piksel boş yuva; 20×20 |
| `public/assets/pixel-ui-kit/card_battle/slot_selected.png` | `src/` içinde referans yok | Piksel seçili yuva; 20×20 |
| 12 ZIP arşivi + arşiv içeriği | `BootScene` preload / CSS içinde doğrudan path/key yok; seçilmiş kaynakların runtime dışı varyantları da yüklenmiyor | Full inventory §3.2. “Unused” burada mevcut build’de kullanılmıyor demektir; paketin gelecekteki uygunluğunu reddetmez. |
| `assets/` altındaki 7 loose source image | Kaynak dosya olarak duruyor; `src/` referansı yok | Çeşitli kart sheet/back/VFX/vector olası kaynakları; §3.1 boyut/description. |

Runtime’da kopyalanmış fakat kodda kullanılmayan yalnızca 4 asset vardır. Klasörde bulunan kaynak arşiv üyeleri “aktif” sayılmamıştır; raporun kullanım kategorisi çalışma zamanı yüklemeyi esas alır.

## 6. Partially Integrated Assets

| Paket | Kullanılan bölümü | Kullanılmayan/entegrasyonsuz bölüm |
|---|---|---|
| AshenDeck CardFrames Sampler | Monster ve support frame, back, badge, emblem 7 dosya | Full/XL çözünürlükler, sigil/crest, rules panel, atlas/büyük varyantlar; sanatsal card art assetleri değil |
| Classic Dark Fantasy RPG UI Kit | 9 texture + 2 font | Çok sayıda button state, icon, panel, SVG, HUD, widget, cursor ve Godot tema/demo bileşeni |
| DICE | İki 18×18 GIF | Kalan 40+ dice texture/frame; animasyon sprite sequence olarak değil küçültülmüş GIF image olarak |
| card_battle-kit_v1.0 | 5 OGG SFX | Pixel UI, WAV duplicates, bitmap font, additional OGGs |
| pixel-ui-kit_v1.0 | 4 textures extracted | **Scene usage zero**; retained runtime copies from earlier board implementation |

Beş kısmi paketin dışında kalan 10 paket doğrudan entegre değil: status icons, CardPacks, Card Game Frames, Card Battle UI, elemental VFX, Shikashi icons, 7z card effects, deckbuilder sampler ve painterly card art. Bunlar alternatif veya geleceğe yönelik kaynaklardır. Exact archive contents and license status are §§2–3.

## 7. Current UI Component Inventory

| UI element | Present? / implementation | Uses asset? / runtime status | Quality and redesign need |
|---|---|---|---|
| Main game background | Yes; dark gradient + nested rounded rectangles (`BootScene.background`, board also a large panel) | No dedicated battlefield background asset | Readable prototype structure; needs bespoke atmospheric background for finished art direction. |
| Duel board | Yes; `renderBoard`, `renderZones`, fixed 1600×900 coordinates | Panels/divider textures plus drawn shapes | Structural board exists; currently UI-on-flat-panel, not illustrated tabletop. |
| 5 monster slots + 3 shared support slots/player | Yes; 10 monster + 6 support slot instances per full board | `well-panel` reused and Phaser rectangles/text | Count correct; support zones are very short (50 px), no semantic art distinction; tune proportions visually. |
| Card frame collection | Two generic frames: Monster and all support | AshenDeck attack/skill | Yes, technically; Spell/Trap/Relic lack distinct frames and type-coded theming. |
| Monster / Spell / Trap / Relic cards | Text/cost/stats are data-driven; only Monster vs non-Monster frame split | Same frames; no illustration window populated | Types identified by text/emblem only; all 98 lack matched illustration. Redesign card face needed after artwork. |
| Card back | Opponent hand uses common back asset | `card-back` | Present and used; one generic design. |
| Card stats | Monster ATK/DEF badges in hand; in zones plain text | `card-stat` only in hand | Present; card hand scaled to 112px max, labels/rules text ~9–12px logical. Readability limited at 1600 canvas/FIT on phones. |
| AP/dice panel | Central panel, four die slots, total/reserve/message, controls | `dark-panel`, dice GIFs; text/buttons | Present; fixed central geometry. Dice ornament 18×18 source enlarged to 43×43, pixel softness likely. |
| Player health panels | Two player HUD instances, name/HP/AP/deck/GY/exile; globe icon | `dark-panel`, red/blue globe/bezel | Present and visible; one-line 12px density risks narrow-device legibility. |
| Buttons | Button image + text + separate transparent target; hover tint/click events | primary button; crimson loaded but no direct usage visible in inspected code | Present; design coherent, interactions code-rendered; visual state coverage limited (one normal texture reused). |
| Phase indicator | Turn + current/next phase labels | Phaser text only | Present; see overlap: fixed y 378/399, dice label begins y416; message also inside panel. Tight vertical separation. |
| Deck/grave/exile | Counters/buttons open overlay; overlay text list | primary button and dark/well panels | Functional list UI; no dedicated deck/grave/exile art/zone collection. |
| Card detail modal | Text modal with stats, status and scrollable text body | Generic dark/well panels/divider | Present; no card artwork displayed. Scroll cue conditional; fixed modal dimensions. |
| Icons | Monster/support emblem, cost/stat badge, HP globe | AshenDeck + dark fantasy assets | Small icon subset; no complete game semantic icon family (deck, discard, exile, types/target/status) integrated. |
| Sounds | Five OGG events | card_battle-kit source pack | Present; not all game interactions covered (draw/phase/hover/defeat absent from loaded set). |
| Fonts | Cinzel and Crimson Text loaded via CSS | Dark Fantasy pack | Strongly on-theme, OFL; body small text remains constrained by layout, not font absence. |
| Battlefield effects/particles | No effects in current visual scene confirmed | VFX archive exists but no code references | Missing current polish; avoid suggesting unimplemented rules through effect art. |

## 8. Card Artwork Audit — 98 Cards

### Sonuç

Aktif kartların illüstrasyon dosyası ve card-ID-to-art eşleme tablosu bulunamadı. `CARD_DEFINITIONS` `simulation/card-data/ACTIVE_98_CARDS.json` snapshotından ad/tür/metin/stat üretir; `BootScene` tür frame’i, ad, rules excerpt, AP ve Monster ATK/DEF basar. Kodda card ID ile `load.image`, atlas frame veya artwork path eşlemesi yoktur. Kartlar görsel illüstrasyonsuz, metin/stat ağırlıklıdır. Monster (attack frame/emblem) ile Spell/Trap/Relic (aynı skill frame/emblem) yalnızca iki görsel sınıfta ayrılır.

### 98 kartlık doğrulama tablosu

“Görsel eşleşme” hanesi tüm satırlarda **yok**: depoda ID/isimle kodlanmış runtime artwork mapping tespit edilmedi; painterly paketin generic 10 monster art’ı bu kartlara otomatik eşlenmedi. Tür sütunu snapshot’ın top-level type değeridir; Unknown kayıtların runtime adapter’da revision/raw text ile tipi çözümlenebilir.

| ID | Kart | Snapshot type | Doğrulanmış illüstrasyon |
|---|---|---|---|
| `AP-CG-001` | Sunscar Pharaoh | Monster | Yok |
| `AP-CG-002` | Asterion, Labyrinth Warden | Monster | Yok |
| `AP-CG-005` | The Hollow Bell-Ringer | Monster | Yok |
| `AP-CG-006` | Jade-Tusk Colossus | Monster | Yok |
| `AP-CG-009` | Moth of the Unwritten Name | Monster | Yok |
| `AP-CG-017` | Grave-Market Broker | Monster | Yok |
| `AP-CG-018` | Starforged Chimera | Monster | Yok |
| `AP-CG-020` | Labyrinth of Borrowed Steps | Monster | Yok |
| `AP-CG-022` | Verdant Reclamation | Monster | Yok |
| `AP-CG-030` | Tomb-Seal Protocol | Monster | Yok |
| `AP-CG-035` | Emergency AP Cell | Relic | Yok |
| `AP-CG-040` | Archive of Unfinished Wars | Spell | Yok |
| `AP-CG-041` | Crown of the Drowned King | Monster | Yok |
| `AP-CG-043` | Emberheart Crucible | Monster | Yok |
| `AP-CG-044` | Atlas of Vanished Roads | Spell | Yok |
| `AP-CG-047` | Pharaoh's Scale | Monster | Yok |
| `AP-CG-050` | The Unmaking Key | Spell | Yok |
| `CL-005` | Ashen Regent Malvorath | Monster | Yok |
| `CL-010` | Sandwrapped Sentinel | Monster | Yok |
| `CL-015` | Ankh of the Second Breath | Relic | Yok |
| `CL-016` | Rimewhisker Lynx | Monster | Yok |
| `CL-017` | Glacier Mammoth | Monster | Yok |
| `CL-018` | Winter's Reckoner | Monster | Yok |
| `CL-019` | Auroral Empress Vyrnholt | Monster | Yok |
| `CL-020` | Permafrost Snare | Trap | Yok |
| `CL-022` | Rimeheart Shard | Spell | Yok |
| `CL-024` | Rootweaver Dryad | Monster | Yok |
| `CL-027` | Briar Snare | Trap | Yok |
| `CL-030` | Quicksilver Homunculus | Monster | Yok |
| `CL-037` | Void Maw, the Unstarred | Monster | Yok |
| `CL-038` | Silence Between Notes | Spell | Yok |
| `CL-039` | Dread Crescendo | Spell | Yok |
| `CL-044` | Sanctuary Writ | Trap | Yok |
| `CL-045` | Halo of Unbroken Vows | Spell | Yok |
| `DS-002` | Ember Herald | Monster | Yok |
| `DS-003` | Ashen Drake | Monster | Yok |
| `DS-005` | Choir Acolyte | Monster | Yok |
| `DS-006` | Tide Caller | Monster | Yok |
| `DS-012` | Bloomweaver | Monster | Yok |
| `DS-016` | Wraith Sovereign | Monster | Yok |
| `DS-024` | Tidal Reverie | Spell | Yok |
| `DS-026` | Verdant Growth | Monster | Yok |
| `DS-028` | Ossuary Rite | Spell | Yok |
| `DS-029` | Gravewind | Spell | Yok |
| `DS-033` | Cinder Veil | Trap | Yok |
| `DS-035` | Tidal Barrier | Trap | Yok |
| `DS-036` | Chorus Echo | Spell | Yok |
| `DS-037` | Rooted Defense | Trap | Yok |
| `DS-039` | Vault Lockdown | Trap | Yok |
| `DS-042` | Emberfang Blade | Relic | Yok |
| `DS-046` | Thornmantle | Relic | Yok |
| `DS-050` | Forgeheart Gear | Relic | Yok |
| `GEM-008` | Kindle the Pyre | Monster | Yok |
| `GEM-011` | Brazier of Rekindling | Spell | Yok |
| `GEM-017` | Bulwark Formation | Spell | Yok |
| `GEM-018` | Citadel's Decree | Spell | Yok |
| `GEM-023` | Gravebound Reaper | Monster | Yok |
| `GEM-024` | Marrow Stitcher | Monster | Yok |
| `GEM-029` | Crypt Mist | Trap | Yok |
| `GEM-034` | Starlight Conduit | Monster | Yok |
| `GEM-035` | Aurelia, Oracle of the Astrolabe | Monster | Yok |
| `GEM-036` | Codex of Celestial Alignment | Spell | Yok |
| `GEM-039` | Temporal Paradox | Spell | Yok |
| `GEM-044` | Hexblade Phantom | Monster | Yok |
| `GEM-046` | Briar Snare | Trap | Yok |
| `GEM-048` | Mirror of Shattered Pacts | Spell | Yok |
| `MA-001` | Ember Squire | Unknown | Yok |
| `MA-005` | Frostveil Wallkeeper | Unknown | Yok |
| `MA-009` | Ashen Lich Marrow | Unknown | Yok |
| `MA-010` | Aetheric Acolyte | Unknown | Yok |
| `MA-014` | Pactbound Scholar | Unknown | Yok |
| `MA-016` | Ashen Drake Whelp | Unknown | Yok |
| `MA-018` | Gravebound Ferryman | Unknown | Yok |
| `MA-020` | Void Hound | Unknown | Yok |
| `MA-026` | Ashen Pact Scroll | Spell | Yok |
| `MA-032` | Void Bargain | Spell | Yok |
| `MA-034` | Shatter Relic | Spell | Yok |
| `MA-038` | Aetheric Counter Seal | Spell | Yok |
| `MA-046` | Grave Titan | Unknown | Yok |
| `MA-048` | Rite of Celestial Judgment | Spell | Yok |
| `QW-005` | Ashborn Ember Pact | Spell | Yok |
| `QW-007` | Ashen Crown | Relic | Yok |
| `QW-010` | Voidweaver Eclipse Serpent | Monster | Yok |
| `QW-013` | Mirror of Unmaking | Spell | Yok |
| `QW-016` | Tidewrought Leviathan | Monster | Yok |
| `QW-017` | Riptide Shift | Spell | Yok |
| `QW-019` | Tidewrought Current | Spell | Yok |
| `QW-020` | Iron Covenant Automaton | Monster | Yok |
| `QW-021` | Iron Covenant Forge Warden | Monster | Yok |
| `QW-023` | Forge Ignition | Spell | Yok |
| `QW-024` | Iron Covenant Warplate | Monster | Yok |
| `QW-027` | Gravebound Wraith Lord | Monster | Yok |
| `QW-028` | Gravebound Bone Colossus | Monster | Yok |
| `QW-029` | Rite of Unburial | Monster | Yok |
| `QW-035` | Divine Sanction | Spell | Yok |
| `QW-043` | Ashen Veil | Trap | Yok |
| `QW-045` | Fae Whisperwind | Monster | Yok |
| `QW-046` | Alchemist's Crucible | Relic | Yok |

Kart verileri olduğu gibi korunmuştur; bu rapor hiçbir kart içeriğini değiştirmez. `assets/painterly-monster-cards-free-assets.zip` içinde 10 unrelated monster artwork var, fakat hiçbirinin aktif ID/name ile verified mapping’i yok; 88 kalan kart için aynı paketten art yoktur. Envanter doğrulaması kart name search + TypeScript references + runtime public asset paths üzerinden yapılmıştır.

## 9. Technical UI Layout Audit

Kod ve sabit koordinat denetimi; screenshot/device rendering çalıştırılmadı. Bu nedenle aşağıdaki maddeler kaynak koddan çıkarılabilen risklerdir, görünür render bug’ı iddiası değildir.

| Alan | Kod bulgusu | Sınıflandırma |
|---|---|---|
| Responsive canvas | `src/game/config.ts`: 1600×900, `Phaser.Scale.FIT`, `CENTER_BOTH`; CSS canvas max-width/max-height | Oran korunur ve içerik sığar; dar ekranda tüm UI küçülür. Text/target size breakpoint ile büyütülmüyor; phone landscape readability risk. |
| Sabit koordinatlar | `BootScene.ts` x/y literal positions, panel sizes and zone gaps; no layout anchors/measurement system | Layout/design code issue. 16:9 target is fixed but alternate ratios show letterbox/overall scale. |
| Card hand | panel y=810, h=166; card max width 112, card height ~156; card center 789/800. On max hand seven, gap 120 = width+8 | Fits nominal horizontal area; narrow canvas scaling makes cards tiny. Rules excerpt uses 9px and names 12px. |
| HUD and hand overlap risk | hand header baseline y=713; active player HUD centered y=741 (panel 54 high); deck buttons y=741. Hand card frame extends down to about 878; hand panel extends y=727–893. HUD panel y=714–768 overlaps hand’s top area/header. | Strong code-geometry overlap risk between current player panel and hand/header region; because render order HUD precedes hand, hand elements may cover the HUD in overlapping area. |
| Dice panel and phase | phase y=378/399; action dice title y=416; panel center 455/height98; action dice label/buttons/message distributed y416–496 | Tight but no direct coordinate equality; message and panel text compete for vertical space. Phase-to-panel gap ~17 px. |
| Dice controls | left-side controls x118/302/485; right-side x968/1156, buttons about 154–180 wide | Controls surround center panel; fixed placements. Need screenshot validation for actual visual balance and touch target at FIT scale. |
| Player panels | Both at x=210, width350, y=91/741; bottom panel intersects hand top as above. Top name/life display x=112 with 12px data-dense text. | Visibility/layout density risk; no dynamic wrapping for long values. |
| Board zones | Monster row centers y=218 and 633; 152×88. Five x centers across gap166; support centers y316 and538, 154×50, x gap172. | Count and symmetry by construction. Support zones significantly shorter. They fit intended opponent/active half, but occupy uneven row spacing. |
| Battlefield center divider | y=432, width1460; dice panel centered y455 | Divider runs through same central band behind action panel (render ordering can create overlap); this is deliberate central composition but needs visual check. |
| Duplicate component construction | repeated `label`, `button`, `zone`, `playerHud`, but style and positions live within one large BootScene; menu/board/modal variants use independent fixed placements. | Refactor/layout code issue, not missing asset. |
| Card details / overlays | fixed 900×720 modal or 1500×780 overlay; log at fixed x=1460, truncates each event to 43 chars. | Text density and clipping/truncation code constraints. |
| Texture reuse | One dark panel and one recessed well stretched to many aspect ratios; primary button repeated; loaded crimson button appears unused. | Asset selection/reuse code issue; current 9-slice metadata is not visibly used in Phaser loader. Stretching can distort decoration if source is not 9-slice rendered. |
| Pixel density | 18×18 dice, 64px badges, 256×358 frame resized to 112px, bitmap-like small details | Source/design-resolution choice; not missing package assets. |

Sonuç: HUD/hand collision, fixed-coordinate layout, small hand typography and high-density panels are kod/yerleşim konularıdır. Battlefield art, card artwork, categorized card faces and specialized zone visuals are asset eksikleridir. Phaser scale FIT alone prevents crop at target aspect; it does not provide responsive reflow or preserve phone text size.

## 10. Missing Asset Categories

| Kategori | Mevcut kaynak | Eksik / uygun çözüm | Önerilen boyut ve format |
|---|---|---|---|
| 1. Battlefield background | Kodla çizilen düz koyu gradient/panel; deckbuilder archive has unrelated AI obsidian background | Ashen Pact’e özel masa/taş zemin illüstrasyonu yok | 1600×900 logical; 3200×1800 master PNG/WebP, opaque; keep active UI zones low contrast. |
| 2. Monster artwork | Painterly sample 10 generic unrelated monsters; no ID mapping | 98/98 active cards art unassigned; need bespoke or manually art-directed per card | Individual art window ~768×768 or portrait 2:3 image source, PNG/WebP; transparent PNG when subject cutout needed. |
| 3. Spell/Trap/Relic artwork | No active card artwork | 55 support cards need category card scenes. Determine exact type counts via runtime adapter if assigning art; no visuals now. | Square/portrait illustration sources; PNG/WebP. |
| 4. Card frame collection | AshenDeck attack + skill common frames; archive alternatives offer several frame types | Dedicated Spell/Trap/Relic frame variants and integrated art window collection absent; current frame does not show illustration aperture as used | Card 2:3; 512×716 or 1024×1432 PNG with alpha; nine-slice JSON only for scalable panels. |
| 5. Card back collection | AshenDeck common back in use; several archive alternatives | Current sufficient for one generic back; no faction/deck variants | 512×716 PNG/WebP, alpha if ornament/frame. |
| 6. Game icon collection | Attack/skill, stat/cost, HP orb; unused packs have broad collections | Dedicated deck/GY/exile/AP/phase/target/element/status icons not integrated; candidates include fantasy kits, license review required | 64×64 and 128×128 transparent PNG or coherent SVG set. |
| 7. HUD collection | Dark fantasy panel/globe kit actively used | Core HUD exists; no dedicated compact duel/AP/player panels or mobile landscape variants | Reusable 9-slice PNG+margin metadata or SVG, source around 512–1024 px. |
| 8. Button collection | Primary normal button; crimson normal loaded; archive includes button states | Hover/pressed/disabled state is mostly tint/alpha code, no state texture family integrated | 256×72+ per state or SVG, preserve nine-slice safe margins. |
| 9. Player panel collection | Generic dark panel + colored life orb | Existing enough for prototype; no player portrait/banner/faction frame and smaller responsive player strip | 512×128 or 1024×256 transparent/9-slice PNG. |
| 10. Dice interface | Two animated 18×18 dice GIF and generic panel | Dice visuals exist; high-res dice, AP readout/roll controls/selection state collection absent | 128×128 individual dice face or 512×512 sprite atlas; atlas PNG + JSON. |
| 11. Graveyard/Deck/Exile interface | Buttons and text modal via generic panels | No dedicated iconography, pile visuals or distinct panel states | 64–128 px transparent icons; 512–1024 px 9-slice panels. |
| 12. Background particles/VFX | 160-image elemental VFX package + two unopened card VFX packages; loose cardrip sheet | No VFX loaded; license and style/mapping require review; no background particle layer | Sprite atlas PNG/WebP with JSON or small transparent PNG sequences; keep effects off text/targets. |

Yukarıdaki kaynak adaylarının bulunması kullanım/uygunluk garantisi değildir. Lisans durumu bilinmeyen asset’i yayın veya dağıtım için seçmeden önce doğrulayın.

## 11. AI-generated Asset Production Brief

### Üretime uygunluk

Ana battle table, background, kart illüstrasyonları ve dekoratif çerçeveler görsel üretim için uygundur. HUD paneli, buton, slot ve ikonlar için AI çıktısı ancak düzenlenebilir, tutarlı state ailesi olarak tasarlanırsa değerlidir; tek raster görsel üzerinde metin/ikon üretmek UI okunaklılığını ve yeniden kullanımını bozar. Oyun metni, maliyet, ATK/DEF veya kurallar görselde rasterize edilmemeli; bunlar Phaser text/UI katmanında kalmalıdır.

### Ashen Pact ana savaş masası — teknik üretim brief’i

> **Canvas:** 16:9 yatay, kompozisyon 1600×900 logical canvas’te okunaklı; tercihen 3200×1800 master, crop-safe margins.
> **Atmosfer/palet:** dark fantasy, eskitilmiş taş, siyah demir/metal, kontrollü antik altın; düşük doygunluk, merkezde yeterli kontrast.
> **Simetri:** üst rakip ve alt yerel oyuncu bölgeleri aynı görsel dilde ve dengeli; yatay merkez ekseni.
> **Tahta:** üstte ve altta beş monster zone, her oyuncu için üç ortak support zone yerleştirmeye yetecek düz/temiz yüzeyler. Zone yerleri yalnızca düşük kontrastlı gravür/kenarlık ipucuyla tanımlanabilir; kart metni ve target hit-area görselden bağımsız kalmalı.
> **Orta alan:** zar ve aksiyon/AP paneli için geniş, görsel olarak sakin orta boşluk; divider çok düşük profilli.
> **Güvenli UI alanları:** üst/alt kenarlarda player HUD ve el kartı için ayrılmış boş bant; 16:9 dış oran crop/letterbox ve cihaz safe-area için kritik içerik kenara yaslanmamalı.
> **Okunabilirlik:** slotlar, kartlar, zar değerleri, phase labels ve buttons üstüne yüksek detay, parlak partikül, yazı benzeri şekil veya focal object koyma. UI overlay’leriyle rekabet etmeyen ışık ve doku.
> **Üretim çıktıları:** background-only master, seam/crop-safe; ayrıca aynı palet/stil guide ve boş bölge haritası. Üretim görselinde gerçek card content, logo, button label, stat, rune-yazı veya kart illüstrasyonu olmasın.

### Tek görseli Phaser’da kullanma / parçalama

Tek görsel backgrounds olarak kullanılabilir, fakat etkileşimli UI parçalarına dönüştürülmemelidir: resize, layout variant, text localization, hover/pressed/selected states ve erişilebilirlik zorlaşır. Background katmanında masa yüzeyi, kenar süsü, düşük kontrastlı ambient light/dust kullanılabilir.

**Ayrı runtime sprite/UI katmanları:** 5+3 slot/player, selected/hover/occupied/disabled states; card frame type variants; card backs; card art; HP/AP indicators; dice faces/roll animation; buttons and states; player panels; deck/grave/exile icons/panels; phase marker; foreground particles. Bunlar PNG/SVG/atlas + JSON ya da Phaser vector/text olarak kalmalı. Arka planın 9-slice, atlas veya ayrı sprite’a otomatik kesilmesi ancak kaynak katmanlı/objeler ayrılmış teslim edildiyse temiz yapılır; tek flattened generated image’dan kesmek çoğunlukla görsel tamiri ister.

## 12. Recommended Next Steps

1. UI collision’larını 1600×900 Phaser screenshot’ında doğrula; özellikle alt HUD (y≈741) ile hand header/card panel (y≈713–893) geometrisini düzeltmek kod/layout işi. Ayrıca phone landscape FIT ölçülerinde okunabilirlik ve touch target ölçüsünü incele.
2. Önce arka plan için art brief’i finalle, safe-area/slot map’ini sahne kodundan çıkartıp arka planın temiz alanlarıyla eşleştir; bir artwork seçip lisans/provenance kaydını tamamla.
3. Kart görsel politikasını belirle: 98 kart için tek tek art, seçilmiş key art + generated archetype/faction family ya da geçici no-art fallback. Hiçbir mevcut generic illüstrasyonu kart adına eşleme.
4. Frame/UI ailesini tek bir görsel dille tamamla: Monster/Spell/Trap/Relic ayrımları, back, iconography, player/AP/dice/zone components; önce mevcut paket lisanslarını ve aspect/alpha kalitesini gözden geçir.
5. Layout’u sabit koordinatlardan bölgesel layout helpers/safe areas’a taşı; hand/phase/HUD overlap, panel stretch, phone scale ve duplicate style’ları çöz.
6. VFX ve ek sesleri ancak ilgili efekt/interaction desteklendiğinde seç; lisans kontrolü ve manifest güncellemesiyle runtime’a al.
7. Son görsel pass’te desktop browser ve Android landscape ekran görüntülerini karşılaştır; gerçek cihaz okunabilirliği/taşma kararını kanıta dayandır.

### Özet: eksiklerin önceliği

1. Battlefield background (mevcut yok).
2. 98 aktif karta eşleşen artwork (98/98 eksik).
3. Spell/Trap/Relic’i ayırt eden card frame collection (yalnızca genel support frame).
4. Düello el/tahta yerleşiminde alt HUD–hand çakışma riski ve küçük kart metni (kod).
5. Deste/mezar/sürgün, AP/phase ve mobil player HUD için tamamlanmış ikon/panel state seti (mevcut parçalı kitler var, entegre değil).

**Hazır asset ile çözülebilecekler:** kart back/frame/badge, dark panel/button/font/globe, ikon seti ve bazı particle/sfx kaynakları; ancak license check ve tema tutarlılığı gerekir. **Özel AI/art üretimi uygun alanlar:** battle-table/background ve kart illüstrasyonları; çerçeveler/ikonlar ancak state seti ve teknik alfa/vektör gereksinimleri ayrı brief’lenirse. **Kodla çözülecekler:** alt HUD/hand overlap, fixed-coordinate responsive reflow, hand-card readability, text clipping, control arrangement ve nine-slice/state handling.

### Sınırlar

Bu audit runtime çalıştırma, screenshot capture veya cihaz testini içermedi; teknik yerleşim bulguları source geometry üzerinden risk olarak yazıldı. Görsel decoding kapsamı PNG/GIF header metadata ile sınırlı; JPEG/WebP alpha, bütün atlas frame coordinates, 7z dosyaları ve her asset’in ticari kullanım hakkı bağımsız doğrulanmadı. Repo’da mevcut rapor `docs/ASSET_PACK_CLASSIFICATION.md` ve runtime manifest ile tutarlı bir envanter kullanılmıştır.
