# ASHEN-PACT — 50 KARTLIK BAĞIMSIZ ADAY KOLEKSİYON

**Kart ID öneki:** `CL` (Claude) — CL-001 … CL-050
**Ölçek:** 3000 HP · AP: 4 zar × (0–250), ortalama ~500 AP/tur, üst sınır 1500 AP · 20 kartlık deste

---

## 1. Tasarım Yaklaşımım

**Temel fikir:** Her arketip, oyunun bir kaynağını ya da kuralını farklı bir yöne zorlar. Böylece 50 kart "aynı oyunun 8 farklı kutusu" gibi hissettirir:

| Arketip | Zorladığı kaynak / kural |
|---|---|
| Ashen Pact | HP'yi para gibi harcamak (risk / ödül) |
| Sunken Sun | Graveyard'ı yakıt olarak kullanmak |
| Frostbound | Rakibin yaratıklarını yavaş yavaş zayıflatmak (kontrol) |
| Verdant Court | Pozisyon oyunları, yanıltma, sürü |
| Cogwork Reliquary | Equipment Relic motoru, AP dönüşümü |
| Hollow Choir | Rakibin AP'sine ve elindeki kartlara baskı |
| Aurelian Order | HP kazanımı, koruma, savunma |
| Wyrmhoard | Büyük çağırma (Tribute) ve Relic "hazinesi" |

**Ölçek mantığı (3000 HP):**
- Doğrudan saldırı hasarı = ATK olduğundan ATK değerleri HP'nin kabaca %15–35'i aralığında tutuldu. Normal bir orta yaratık (ATK 1000–1400) tek başına ~%35–45 HP götürür; düello 3–5 isabetle bitmelidir.
- **Hiçbir yaratığın basılı ATK'sı 2800'ü geçmez.** Bu yüzden tek bir doğrudan vuruşla (3000) düello bitmez. Bunu aşabilen tek kombinasyon bilinçli bir risk/ödül kombinasyonudur (bkz. Bölüm 6).
- Savaş hasarı = ATK farkı olduğundan, 100'lük adımlarla yazılmış değerler kullanıldı.
- HP maliyetleri 200–600 aralığındadır (HP'nin ~%7–20'si): gerçek bir bedel ama intihar değil.

**AP mantığı (ortalama gelir ~500, üst sınır 1500, tur başına en fazla 2 çağırma):**

| Kart sınıfı | Yaklaşık AP maliyeti |
|---|---|
| ATK ≤ 600 yaratık | 100 |
| ATK 700–1000 yaratık | 150 – 200 |
| ATK 1100–1400 yaratık (efektli) | 250 – 300 |
| ATK 1600–1900 yaratık (1 Tribute) | 350 – 700 |
| ATK 2000–2800 yaratık (2 Tribute / özel çağırma) | 650 – 900 |
| Spell / Trap | 150 – 350 |
| Relic | 150 – 400 |

Tuzak ve Quick Relic gibi rakip turunda aktive edilen kartlar için AP rezervinde **önceden tasarruf** gerekir (AP yalnızca kendi turunda artar). Bu, "AP'yi harca mı, sakla mı?" gerilimini bilerek yaratır. Tüm AP değerleri **ilk tasarım önerisidir**.

**Genel kurallar:** Yeni temel kural icat etmedim. Kartlarda geçen birkaç kısa terim (HP öde, Banish, Frost Marker, Upkeep) aşağıdaki sözlükte tanımlıdır; kartlar aynı terimi her yerde aynı anlamda kullanır.

### Kart Metni Sözlüğü

- **HP öde (X):** Maliyettir, hasar sayılmaz. Ödeme HP'yi 1'in altına düşürecekse ödenemez (HP ödeyerek kendini öldüremezsin).
- **Tur başına 1 kez:** O kartın kendisi için (kopya başına) geçerlidir.
- **Banish:** Kartı oyundan kalıcı çıkarmak; Graveyard'a gitmez, geri getirilemez.
- **Upkeep (X AP):** Kartın sahibi kendi Upkeep Phase'inde X AP öder; ödemezse kart Graveyard'a gönderilir.
- **Etki hasarı:** Kart efektiyle HP kaybettirmek; savaş hasarı sayılmaz.
- **Frost Marker:** Üzerinde bulunduğu yaratığın ATK'sını ve DEF'ini marker başına 150 azaltır. ATK'sı 0'a veya altına düşen yaratık yok edilir. Yaratık sahadan ayrılırsa markerlar kalkar.
- **Tribute Summon:** Normal Summon hakkını kullanır; Tribute'lar sahadan Graveyard'a gönderilir ve AP maliyeti ayrıca ödenir.
- **Fusion / Ritual Summon:** Özel çağırmadır (Special Summon sayılır). Yaratık elden çağrılır; malzemeler kartta yazan alandan kullanılır (ek bir "Extra Deck" yoktur).
- **Equipment Relic:** Takıldığı sürece 1 Spell/Trap/Relic Zone işgal eder. Bir yaratığa en fazla 2 Equipment Relic takılabilir.

---

## 2. 50 Kartın Dağılımı

**Türe göre:**

| Tür | Adet |
|---|---|
| Monster | 26 |
| Spell | 7 |
| Trap | 8 |
| Relic | 9 |
| **Toplam** | **50** |

**Nadirliğe göre:** Common 15 · Rare 22 · Epic 8 · Legendary 5

**Arketipe göre (ana arketip):**

| Arketip | Kart ID | Adet | M / S / T / R |
|---|---|---|---|
| Ashen Pact | 001–008 | 8 | 5 / 1 / 1 / 1 |
| Sunken Sun | 009–015 | 7 | 4 / 1 / 1 / 1 |
| Frostbound | 016–022 | 7 | 4 / 1 / 1 / 1 |
| Verdant Court | 023–028 | 6 | 3 / 1 / 1 / 1 |
| Cogwork Reliquary | 029–034 | 6 | 3 / 0 / 0 / 3 |
| Hollow Choir | 035–040 | 6 | 3 / 1 / 2 / 0 |
| Aurelian Order | 041–045 | 5 | 2 / 1 / 1 / 1 |
| Wyrmhoard | 046–050 | 5 | 2 / 1 / 1 / 1 |

Relic ağırlığı bilinçlidir: Relic, oyunun en özgün türü olduğu için 9 farklı çalışma biçimi denendi (Equipment, Continuous, Quick, Normal benzeri tek kullanımlıklar).

---

## 3. Arketipler

1. **Ashen Pact (Demons / Fire / Curses)** — Gücü HP'den satın alan sözleşme arketipi. Kartlar HP öder, karşılığında kart çeker, AP kazanır, ek saldırı yapar. *Güçlü:* hız, kart avantajı. *Zayıf:* HP düştükçe kırılgan; Aurelian/Frostbound'un yavaş baskısına karşı zamanı yok.
2. **Sunken Sun (Ancient Egyptian / Undead / Graveyard)** — Graveyard'ı kaynak olarak kullanır: kartları gömer, geri çağırır, Banish ederek güçlenir. *Güçlü:* dayanıklılık, geri dönüş. *Zayıf:* Graveyard karşıtı kartlar (Void Maw), erken hız.
3. **Frostbound (Ice / Beasts)** — Frost Marker'larla rakip yaratıkları eritir. *Güçlü:* sahayı yavaşça kontrol eder. *Zayıf:* hızlı ve yüksek ATK'lı oyunlara karşı geç kalır.
4. **Verdant Court (Fae / Nature)** — Pozisyonlarla oynar: yaratıkları face-down yapar, saldırıları savunmaya çevirir, sürü büyütür. *Güçlü:* esneklik. *Zayıf:* düşük ham güç, Spell/Trap yok eden kartlar.
5. **Cogwork Reliquary (Constructs / Alchemy)** — Equipment Relic motoru. Relic arar, takar, Graveyard'a gönderip AP'ye çevirir. *Güçlü:* tek yaratığı devleştirir. *Zayıf:* Relic yok edilirse veya yaratık ölürse kayıp büyük.
6. **Hollow Choir (Shadow / Void / Spirits)** — Rakibin AP'sine, elindeki kartlara ve Graveyard'ına baskı kurar. *Güçlü:* rakibin planını bozar. *Zayıf:* kendi başına baskı zayıf; cevap kartlarına AP ayırmak gerekir.
7. **Aurelian Order (Angels / Sacred Order / Celestial)** — HP kazanır, saldırıları iptal eder, yaratıklarını korur. *Güçlü:* uzun oyun. *Zayıf:* kapanış gücü düşük.
8. **Wyrmhoard (Dragons / Royal / Norse Mythology)** — Büyük çağırma arketipi: Tribute ile dev ejderhalar çağırır, Relic'lerden güç alır. *Güçlü:* yüksek tavan. *Zayıf:* hazırlık yavaş; Tribute Summon'a karşı tuzaklar.

---

## 4. Kartlar

### ASHEN PACT

### CL-001 — Cinder-Bound Acolyte
- **Type:** Monster
- **Archetype:** Ashen Pact, Demons
- **Rarity:** Common
- **AP Cost:** 100
- **ATK / DEF:** 600 / 400
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Bu kart Normal Summon edildiğinde, 300 HP öde (efekt AP maliyeti: 0): Destenden 1 "Ashen Pact" Spell veya Trap kartını elinize al. (Tur başına 1 kez; el 7 karttaysa bu efekt kullanılamaz.)
- **Lore:** Her sözleşme bir çırağın parmak izini taşır; bu çırağın parmakları çoktan kül oldu.
- **Design Notes:** Arketipin arama kartı. Zayıf gövde ve HP bedeli, aramayı "bedelsiz" olmaktan çıkarır. Rakip için zayıf bir hedef olduğundan genelde ilk sırada feda edilir; bu da Tribute olarak değer katar.

### CL-002 — Emberfang Hound
- **Type:** Monster
- **Archetype:** Ashen Pact, Beasts
- **Rarity:** Common
- **AP Cost:** 150
- **ATK / DEF:** 900 / 300
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Senin HP'n rakibin HP'sinden en az 500 düşükse bu kart +400 ATK kazanır. (Sürekli efekt; AP maliyeti yok.)
- **Lore:** Borçlu olan düştükçe o daha çok aç kalır.
- **Design Notes:** Geri dönüş (comeback) mekaniği. Ashen Pact HP harcadıkça otomatik tetiklenir; diğer arketiplerde de oynanabilir ucuz bir gövdedir. Rakip HP'yi korursa etkisizdir.

### CL-003 — Ledger Imp
- **Type:** Monster
- **Archetype:** Ashen Pact, Demons
- **Rarity:** Common
- **AP Cost:** 150
- **ATK / DEF:** 400 / 500
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Main Phase'te, tur başına 1 kez (AP maliyeti 0): 300 HP öde; 150 AP kazan (AP üst sınırı olan 1500'ü aşamaz). Bu efekti kullandığın tur bu kart saldıramaz.
- **Lore:** Şeytanın muhasebecisi: her kuruşun karşılığı kandır.
- **Design Notes:** HP'yi AP'ye çeviren acil durum valfi. 2:1 oranı ve tur başına 1 kez sınırı döngüyü engeller; bedelsiz kaynak üretimi yok. AP sıkışıklığında üst basamak yaratıkları erkene çeker.

### CL-004 — Vow-Eater Marauder
- **Type:** Monster
- **Archetype:** Ashen Pact, Warriors
- **Rarity:** Rare
- **AP Cost:** 350
- **ATK / DEF:** 1600 / 700
- **Summon Method:** Tribute Summon
- **Summon Requirements:** Sahandan 1 yaratık Tribute edilir.
- **Effect:** Bu kart savaşta bir yaratığı yok ettikten sonra, tur başına 1 kez, 250 AP ve 300 HP öde: Bu kart bu Battle Phase'te 1 kez daha saldırabilir.
- **Lore:** Yeminlerini yiyerek semirir; her zaferde yeni bir borç doğar.
- **Design Notes:** Ek saldırıyı hem AP hem HP ile pahalı tutar. Kazanılan savaş şartı olduğu için kendi başına bir tehdit değil, ancak sahayı temizlediğinde doğrudan hasarla düelloyu hızlandırır.

### CL-005 — Ashen Regent Malvorath
- **Type:** Monster
- **Archetype:** Ashen Pact, Demons
- **Rarity:** Legendary
- **AP Cost:** 750
- **ATK / DEF:** 2400 / 1600
- **Summon Method:** Tribute Summon
- **Summon Requirements:** 2 Tribute (en az biri Ashen Pact yaratığı) ve 500 HP öde. HP ödenemiyorsa çağırma yapılamaz.
- **Effect:**
  1. Senin HP'n 1500 veya altındaysa bu kart +400 ATK kazanır.
  2. Upkeep (100 AP). Ödenmezse Graveyard'a gider.
  3. Bu kart savaşta bir yaratığı yok ettiğinde rakip ayrıca 500 etki hasarı alır.
- **Lore:** Kral olmak için tahtını değil, kendi canını rehin verdi.
- **Design Notes:** Arketipin kapanışı. Güçlü tarafı HP düştükçe artması; zayıf tarafı HP bedeli, 2 Tribute ve Upkeep. Rakibin tek bir tuzağı (Cinderfall'un tersi gibi) tüm yatırımı alabilir.

### CL-006 — Blood Ledger
- **Type:** Spell
- **Classification:** Continuous
- **Archetype:** Ashen Pact, Curses
- **Rarity:** Rare
- **AP Cost:** 200
- **Effect:**
  - **Aktivasyon zamanı:** Main Phase 1 veya 2 (oynandığında sahaya konur; 1 Spell/Trap/Relic Zone işgal eder).
  - **Hedef:** Yok.
  - **Etki:** Her Main Phase 1'de, tur başına 1 kez, 500 HP öde: 1 kart çek. HP'n 1000 veya altındaysa veya elin 7 karttaysa kullanılamaz.
  - **Süre:** Sahada kaldığı sürece.
  - **Sonrası:** Yok edilirse Graveyard.
- **Lore:** Defterin her sayfası sahibinin kanıyla yazılır; sayfalar hiç bitmez.
- **Design Notes:** Arketipin kart çekme motoru. Güçlü: kart avantajı. Zayıf: HP alt sınırı sayesinde otomatik intihar yok ama HP baskısı artar. Dikkat noktası: HP kazandıran kartlarla (Aurelian) birleşimi.

### CL-007 — Cinderfall Contract
- **Type:** Trap
- **Classification:** Normal
- **Archetype:** Ashen Pact
- **Rarity:** Rare
- **AP Cost:** 250
- **Trigger:** Rakibin bir yaratığı saldırı bildirdiğinde.
- **Effect:**
  - **Aktivasyon zamanı:** Saldırı bildiriminde (kurulduğu turdan sonra).
  - **Hedef:** Saldıran yaratık.
  - **Etki:** 600 HP öde: Saldıran yaratığı yok et ve rakibe 500 etki hasarı ver.
  - **Süre:** Anlık.
  - **Sonrası:** Graveyard.
- **Lore:** İmza atan kişi, saldıranı da sözleşmeye dahil eder.
- **Design Notes:** Pahalı ama güçlü bir kontrol tuzağı (250 AP + 600 HP). Saldırıya girmeye cesaret eden en büyük yaratığı götürür. HP düşükse kullanılamaz: bu da arketipe doğal bir zayıflık verir.

### CL-008 — Brand of the Debtor
- **Type:** Relic
- **Classification:** Equipment
- **Archetype:** Ashen Pact, Curses
- **Rarity:** Rare
- **AP Cost:** 150
- **Equip Target:** Bir Ashen Pact yaratığı.
- **Effect:** Takılı yaratık +500 ATK kazanır. Her End Phase'inde 200 HP öde; ödemezsen veya ödeyemezsen bu Relic Graveyard'a gider. Takılı yaratık sahadan ayrılırsa Relic Graveyard'a gider. (1 Spell/Trap/Relic Zone işgal eder.)
- **Lore:** Alnındaki mühür her gün biraz daha derine yanar.
- **Design Notes:** Basit ama bedelli Equipment. Yaratığı hızla tehdit hâline getirir; her tur HP faturası vardır. Regent ile birleşimi bilinçli bir risk (Bölüm 6).

---

### SUNKEN SUN

### CL-009 — Canopic Scribe
- **Type:** Monster
- **Archetype:** Sunken Sun, Undead
- **Rarity:** Common
- **AP Cost:** 100
- **ATK / DEF:** 500 / 600
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Bu kart Normal Summon edildiğinde (efekt AP maliyeti: 0): Destenden ATK'sı 800 veya altındaki 1 Sunken Sun yaratığını Graveyard'a gönder. (Tur başına 1 kez.)
- **Lore:** Ölülerin isimlerini kil kavanozlara yazar; kavanozlar yeniden dirilişin anahtarıdır.
- **Design Notes:** Arketipin Graveyard doldurucusu. Kendi başına kart avantajı sağlamaz ama Anubite Reckoner ve Neferkhet'in kapısını açar. Void Maw karşısında zayıf kalır.

### CL-010 — Sandwrapped Sentinel
- **Type:** Monster
- **Archetype:** Sunken Sun, Undead
- **Rarity:** Common
- **AP Cost:** 150
- **ATK / DEF:** 700 / 1000
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Bu kart savaşta yok edilip Graveyard'a gönderildiğinde, o turun End Phase'inde 150 AP öde: Bu kartı Defense Position'da Special Summon et. Bu şekilde çağrılmışsa sahadan ayrıldığında oyundan çıkarılır (Banish). (Tur başına 1 kez; her kopya yalnızca bir kez geri döner.)
- **Lore:** Sargıları çürüdü, nöbeti çürümedi.
- **Design Notes:** İkinci hayatı olan engel yaratığı. Banish koşulu, sonsuz geri dönüşü engeller. Tribute fodder olarak da değerli.

### CL-011 — Anubite Reckoner
- **Type:** Monster
- **Archetype:** Sunken Sun, Warriors
- **Rarity:** Rare
- **AP Cost:** 300
- **ATK / DEF:** 1300 / 900
- **Summon Method:** Special Summon
- **Summon Requirements:** Elden çağrılır. Graveyard'ında en az 3 Sunken Sun kartı bulunmalıdır.
- **Effect:** Tur başına 2 kez (AP maliyeti 0): Graveyard'ından 1 Sunken Sun kartını Banish et; bu kart bu turun sonuna kadar +400 ATK kazanır.
- **Lore:** Kalbi tartan, yük ağırsa ağırlığı kılıcına katar.
- **Design Notes:** Graveyard'ı kaynak olarak harcayan vurucu. Maksimum ATK 2100'dür. Güçlü: tek turluk patlama. Zayıf: yakıt tükenir, Banish geri dönüşü azaltır.

### CL-012 — Pharaoh Neferkhet, the Sun-Drowned
- **Type:** Monster
- **Archetype:** Sunken Sun, Royal
- **Rarity:** Legendary
- **AP Cost:** 700
- **ATK / DEF:** 1200+ / 1600 (ATK formülle belirlenir)
- **Summon Method:** Ritual Summon
- **Summon Requirements:** Elden çağrılır. 700 AP öde ve Graveyard'ından 3 Sunken Sun kartını Banish et (en az biri Monster olmalı).
- **Effect:**
  1. Bu kartın ATK'sı = 1200 + 100 × (Graveyard'ındaki Sunken Sun kartı sayısı; en fazla 15 sayılır). Maksimum 2700.
  2. Bu kart sahadayken senin Graveyard'ına bir Sunken Sun yaratığı gönderildiğinde rakip 150 etki hasarı alır (tur başına en fazla 3 kez).
- **Lore:** Güneş onu boğdu; o güneşi gömdü.
- **Design Notes:** Arketipin finali. Ritual bedeli (3 kart Banish) Graveyard'ı tüketir, sonra yeniden doldurmak gerekir. Güçlü: büyüyen ATK. Zayıf: Graveyard'ı etkileyen kartlara karşı çok savunmasız.

### CL-013 — Tomb's Reply
- **Type:** Trap
- **Classification:** Normal
- **Archetype:** Sunken Sun
- **Rarity:** Common
- **AP Cost:** 250
- **Trigger:** Senin bir Sunken Sun yaratığın savaşta yok edildiğinde.
- **Effect:**
  - **Aktivasyon zamanı:** Yaratık Graveyard'a gönderildikten hemen sonra.
  - **Hedef:** Graveyard'ındaki ATK'sı 1000 veya altındaki 1 Sunken Sun yaratığı.
  - **Etki:** Hedefi Defense Position'da Special Summon et.
  - **Süre:** Anlık.
  - **Sonrası:** Graveyard.
- **Lore:** Mezar cevap vermez, ama bir kez vermişse bir daha susmaz.
- **Design Notes:** Savaş kaybını telafi eden ucuz bir tuzak. Çağırma sınırını (2) etkiler. Yalnızca savaşta tetiklenir; efektle yok edilmeye karşı koruma sağlamaz.

### CL-014 — Weighing of the Heart
- **Type:** Spell
- **Classification:** Normal
- **Archetype:** Sunken Sun
- **Rarity:** Rare
- **AP Cost:** 250
- **Effect:**
  - **Aktivasyon zamanı:** Main Phase 1 veya 2.
  - **Hedef:** Rakibin ATK'sı, Banish edilen yaratığın ATK'sından düşük veya eşit olan 1 yaratığı.
  - **Etki:** Graveyard'ından 1 Monster'ı Banish et; hedefi yok et.
  - **Süre:** Anlık.
  - **Sonrası:** Graveyard.
- **Lore:** Kalp tüyden ağırsa canavar da ağırdır.
- **Design Notes:** Graveyard'ı yakıt olarak kullanan seçici kaldırma. Banish ettiğin yaratığın gücüne bağlı olduğu için güçlü hedefler için güçlü yakıt gerekir.

### CL-015 — Ankh of the Second Breath
- **Type:** Relic
- **Classification:** Quick
- **Archetype:** Sunken Sun, Sacred Order
- **Rarity:** Epic
- **AP Cost:** 300
- **Effect:**
  - **Aktivasyon zamanı:** Elden aktive edilebilir; bir Sunken Sun yaratığın savaşta yok edileceği anda.
  - **Hedef:** Savaştaki Sunken Sun yaratığı.
  - **Etki:** O yaratığın yok edilmesini ve ondan kaynaklanan savaş hasarını iptal et.
  - **Süre:** Anlık.
  - **Sonrası:** Banish (oyundan çıkar). Alan işgal etmez.
- **Lore:** Bir anahtar kapıyı iki kez açmaz, ama bir kez herkese yeter.
- **Design Notes:** Quick Relic örneği: hazırda AP bekletmeyi gerektirir. Tek kullanımlık olduğu için tekrarlanamaz. Rakibe karşılık verme şansı vermeyen bir "iptal" olduğundan pahalı tutuldu.

---

### FROSTBOUND

### CL-016 — Rimewhisker Lynx
- **Type:** Monster
- **Archetype:** Frostbound, Beasts
- **Rarity:** Common
- **AP Cost:** 100
- **ATK / DEF:** 500 / 400
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Bu kart bir savaşa girdiğinde (saldırırken veya saldırıya uğrarken), hasar hesabından önce karşıdaki yaratığa 1 Frost Marker koy. (AP maliyeti 0.)
- **Lore:** Pençesi dokunduğu yeri mavi bir çiçeğe çevirir.
- **Design Notes:** Küçük gövdeyle büyük baskı: tek marker bile küçük ATK farklarını belirler. Ortalama yaratıklara karşı etkili, devlere karşı sembolik.

### CL-017 — Glacier Mammoth
- **Type:** Monster
- **Archetype:** Frostbound, Beasts
- **Rarity:** Common
- **AP Cost:** 250
- **ATK / DEF:** 1100 / 1400
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Bu kart Defense Position'dayken saldırıya uğradığında, hasar hesabından önce saldıran yaratığa 2 Frost Marker koy.
- **Lore:** Yürüdükçe geride dondurulmuş nehirler bırakır.
- **Design Notes:** Savunma duvarı. Saldıranı kalıcı olarak zayıflatır, bu yüzden rakip saldırmakta tereddüt eder. Yüksek ATK'lı yaratıklar karşısında hâlâ yok olabilir.

### CL-018 — Winter's Reckoner
- **Type:** Monster
- **Archetype:** Frostbound
- **Rarity:** Epic
- **AP Cost:** 500
- **ATK / DEF:** 1700 / 1000
- **Summon Method:** Tribute Summon
- **Summon Requirements:** Sahandan 1 Tribute.
- **Effect:** Bu kart Tribute Summon edildiğinde 100 AP öde: Rakibin tüm yaratıklarına 1 Frost Marker koy.
- **Lore:** Kış sayılır, gelen her ay bir yaratığın yaşamını eksiltir.
- **Design Notes:** Tek hamlelik toplu baskı. Zayıf ATK'lı sürüleri eritebilir (Verdant Court). AP + Tribute maliyeti sayesinde tek başına oyun bitirmez.

### CL-019 — Auroral Empress Vyrnholt
- **Type:** Monster
- **Archetype:** Frostbound, Royal
- **Rarity:** Legendary
- **AP Cost:** 900
- **ATK / DEF:** 2400 / 1900
- **Summon Method:** Tribute Summon
- **Summon Requirements:** 2 Tribute (en az biri Frostbound yaratığı).
- **Effect:**
  1. Upkeep (100 AP). Ödenmezse Graveyard'a gider.
  2. Üzerinde Frost Marker bulunan rakip yaratıklar saldıramaz.
  3. Tur başına 1 kez, 200 AP öde: Rakibin 1 yaratığına 1 Frost Marker koy.
- **Lore:** Auroranın ışığı ısıtmaz; hapseder.
- **Design Notes:** Kontrol arketipinin finali. Güçlü: marker'lı yaratıklar tamamen susar. Zayıf: yüksek Upkeep, Epic–Legendary maliyeti ve efekt kaldırma. Dikkat: Whiteout ile birleşimi (Bölüm 6).

### CL-020 — Permafrost Snare
- **Type:** Trap
- **Classification:** Normal
- **Archetype:** Frostbound
- **Rarity:** Rare
- **AP Cost:** 200
- **Trigger:** Rakibin bir yaratığı saldırı bildirdiğinde.
- **Effect:**
  - **Aktivasyon zamanı:** Saldırı bildirimi.
  - **Hedef:** Saldıran yaratık.
  - **Etki:** Hedefe 2 Frost Marker koy ve saldırıyı iptal et (yaratık yine de bu tur saldırmış sayılır).
  - **Süre:** Anlık (markerlar kalıcı).
  - **Sonrası:** Graveyard.
- **Lore:** Buz, sabırlı bir avcıdır.
- **Design Notes:** Saldırıyı durduran ve kalıcı iz bırakan tuzak. Marker'lar bu kartı normal "saldırı iptali" tuzaklarından üstün yapar.

### CL-021 — Whiteout
- **Type:** Spell
- **Classification:** Continuous
- **Archetype:** Frostbound
- **Rarity:** Epic
- **AP Cost:** 300
- **Effect:**
  - **Aktivasyon zamanı:** Main Phase 1 veya 2 (1 Spell/Trap/Relic Zone işgal eder).
  - **Hedef:** Yok.
  - **Etki:** Her End Phase'inde (yalnızca kendi turunda) rakibin Frost Marker taşıyan her yaratığına 1 Frost Marker daha koy. Upkeep (100 AP). Kontrolünde Frostbound yaratığın yoksa Upkeep'te bu kart Graveyard'a gönderilir.
  - **Süre:** Sahada kaldığı sürece.
  - **Sonrası:** Graveyard.
- **Lore:** Beyaz, her şeyi eşitler.
- **Design Notes:** Marker'ları sürekli büyütür; rakip bu kartı yok etmek zorundadır. Frostbound yaratık şartı ve Upkeep bunu dengeler.

### CL-022 — Rimeheart Shard
- **Type:** Relic
- **Classification:** Equipment
- **Archetype:** Frostbound
- **Rarity:** Rare
- **AP Cost:** 150
- **Equip Target:** Bir Frostbound yaratığı.
- **Effect:** Takılı yaratık +300 ATK kazanır. Takılı yaratık bir savaşa girdiğinde, hasar hesabından sonra karşıdaki yaratık hayattaysa ona 1 Frost Marker koy. Takılı yaratık sahadan ayrılırsa bu Relic Graveyard'a gider. (1 Spell/Trap/Relic Zone işgal eder.)
- **Lore:** Buzulun kalbi hâlâ atıyor; yalnızca yavaş.
- **Design Notes:** Frostbound'a gelen basit ama etkili Equipment. Küçük yaratıkları Marker taşıyıcısına çevirir.

---

### VERDANT COURT

### CL-023 — Thistle-Crowned Sprite
- **Type:** Monster
- **Archetype:** Verdant Court, Fae
- **Rarity:** Common
- **AP Cost:** 100
- **ATK / DEF:** 400 / 600
- **Summon Method:** Normal Summon (face-down Defense Position'da da çağrılabilir)
- **Summon Requirements:** Yok.
- **Effect:** FLIP: Bu kart saldırıya uğrayıp açıldığında, saldıran yaratığın ATK'sı bu savaş boyunca 400 azalır. Ayrıca bu kart "Ysmerelda, Midsummer Sovereign" için Fusion malzemesidir.
- **Lore:** Dikenli tacı bir şakadır; ısırığı değil.
- **Design Notes:** Sürpriz savunmacı. Yeterince düşük ATK'lı saldırganları yenebilir; rakip face-down yaratığa saldırmadan önce iki kez düşünür.

### CL-024 — Rootweaver Dryad
- **Type:** Monster
- **Archetype:** Verdant Court, Nature
- **Rarity:** Rare
- **AP Cost:** 200
- **ATK / DEF:** 700 / 1000
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Tur başına 1 kez, 50 AP öde: Kendi sahandaki 1 yaratığın pozisyonunu değiştir (Battle Phase'te, saldırı yaptıktan sonra da olur). Bu efekt face-down yaratığı face-up yapmaz.
- **Lore:** Kökleri savaş alanının altında birbirine dolanır; hangisi kimin, bilinmez.
- **Design Notes:** "Saldır ve savunmaya geç" oyununu mümkün kılan arketip motoru. Kural istisnası: normalde saldırı sonrası pozisyon değiştirme olmaz; bu kart bunu bilinçli bir bedelle sağlar.

### CL-025 — Ysmerelda, Midsummer Sovereign
- **Type:** Monster
- **Archetype:** Verdant Court, Fae, Royal
- **Rarity:** Legendary
- **AP Cost:** 600
- **ATK / DEF:** 1400 / 1500
- **Summon Method:** Fusion Summon
- **Summon Requirements:** Elden çağrılır. Sahandan "Thistle-Crowned Sprite" + 1 başka Verdant Court yaratığını Graveyard'a gönder ve 600 AP öde.
- **Effect:**
  1. Bu kart, kontrolündeki diğer her yaratık için +250 ATK kazanır (maksimum 2400).
  2. Bu kart sahadan ayrıldığında, Graveyard'ından ATK'sı 800 veya altındaki 1 Fae yaratığını Defense Position'da Special Summon edebilirsin.
- **Lore:** Yaz ortasında dans eden herkes onun tebaasıdır.
- **Design Notes:** Sürü arketipinin kapanışı. Fusion malzemeleri sahadan gittiği için ilk anda zayıf başlar; sahayı doldurmak gerekir. Kural istisnası: Extra Deck olmadığı için Fusion elden çağrılır.

### CL-026 — Midsummer Mirage
- **Type:** Spell
- **Classification:** Normal
- **Archetype:** Verdant Court, Fae
- **Rarity:** Rare
- **AP Cost:** 200
- **Effect:**
  - **Aktivasyon zamanı:** Main Phase 1 veya 2.
  - **Hedef:** Rakibin 1 Attack Position yaratığı.
  - **Etki:** Hedefi face-down Defense Position'a çevir. Bu tur ve rakibin bir sonraki turu boyunca hedefin pozisyonu değiştirilemez.
  - **Süre:** 2 tur.
  - **Sonrası:** Graveyard.
- **Lore:** Orman kimseye ne olduğunu söylemez, yalnızca ne olmadığını gösterir.
- **Design Notes:** Rakibin vurucusunu kısa süreli devre dışı bırakır; face-down olduğu için saldırıya uğrayınca DEF değeri kullanılır, bu da saldırgan için tuzak olabilir.

### CL-027 — Briar Snare
- **Type:** Trap
- **Classification:** Normal
- **Archetype:** Verdant Court, Nature
- **Rarity:** Common
- **AP Cost:** 150
- **Trigger:** Rakibin bir yaratığı saldırı bildirdiğinde.
- **Effect:**
  - **Aktivasyon zamanı:** Saldırı bildirimi.
  - **Hedef:** Saldıran yaratık.
  - **Etki:** Saldırıyı iptal et ve saldıran yaratığı Defense Position'a çevir.
  - **Süre:** Anlık.
  - **Sonrası:** Graveyard.
- **Lore:** Çalılar saldırgana yol vermez; yalnızca dolanır.
- **Design Notes:** Ucuz ve temel savunma tuzağı. Kalıcı bir zararı yok, ama saldıranı Defense'e çevirerek bir sonraki turda hedef hâline getirir.

### CL-028 — Glamourglass Pipes
- **Type:** Relic
- **Classification:** Continuous
- **Archetype:** Verdant Court, Fae
- **Rarity:** Rare
- **AP Cost:** 200
- **Effect:** Main Phase'te, tur başına 1 kez, 100 AP öde: Elinden ATK'sı 800 veya altındaki 1 yaratığı face-down Defense Position'da Special Summon et (Special Summon sınırına sayılır). 1 Spell/Trap/Relic Zone işgal eder.
- **Lore:** Çalındığında duyulmaz; yalnızca yaratıkların gözleri açılır.
- **Design Notes:** Sürüyü hızlandıran Relic: Normal Summon hakkını harcamadan bir yaratık daha koymaya izin verir. Tur başına 2 çağırma sınırı yine geçerlidir.

---

### COGWORK RELIQUARY

### CL-029 — Brass Tinkerling
- **Type:** Monster
- **Archetype:** Cogwork Reliquary, Constructs
- **Rarity:** Common
- **AP Cost:** 100
- **ATK / DEF:** 500 / 600
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Bu kart Normal Summon edildiğinde 50 AP öde: Destenden 1 Equipment Relic'i elinize al. (Tur başına 1 kez; el 7 karttaysa kullanılamaz.)
- **Lore:** Her cıvata bir dilek, her dilek bir silah.
- **Design Notes:** Arketipin arama kartı; sadece Equipment Relic'e erişir, bu da ona dar ve kontrollü bir rol verir.

### CL-030 — Quicksilver Homunculus
- **Type:** Monster
- **Archetype:** Cogwork Reliquary, Alchemy
- **Rarity:** Rare
- **AP Cost:** 250
- **ATK / DEF:** 800 / 800
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Main Phase'te, tur başına 1 kez (AP maliyeti 0): Bu yaratığa takılı 1 Equipment Relic'i Graveyard'a gönder; 250 AP kazan (AP üst sınırı aşılamaz).
- **Lore:** Simya, eski bir silahı bile bir sonraki sözlüğe dönüştürür.
- **Design Notes:** Equipment'ı AP'ye dönüştüren motor. Tipik Equipment 150–250 AP olduğundan net kazanç küçüktür ama kart avantajı kaybedilir; yan etkisi yok.

### CL-031 — Gearwright Colossus
- **Type:** Monster
- **Archetype:** Cogwork Reliquary, Constructs
- **Rarity:** Epic
- **AP Cost:** 650
- **ATK / DEF:** 2000 / 1500
- **Summon Method:** Tribute Summon
- **Summon Requirements:** 2 Tribute (en az biri Construct).
- **Effect:**
  1. Takılı her Equipment Relic için +300 ATK ve +300 DEF kazanır (maksimum 2 Relic: +600 / +600).
  2. Bu kart sahadan ayrıldığında, takılı 1 Equipment Relic'i Graveyard yerine eline alabilirsin.
- **Lore:** Ne kadar çok eser takılırsa o kadar çok kendini bulur.
- **Design Notes:** Equipment arketipinin hedefi. Maksimum ATK 2600'dür. Güçlü: Relic kaybı yaşanmaz. Zayıf: tek yaratığa aşırı yatırım, tek bir yok etme tüm planı götürür.

### CL-032 — Athanor of Lead and Gold
- **Type:** Relic
- **Classification:** Continuous
- **Archetype:** Cogwork Reliquary, Alchemy
- **Rarity:** Rare
- **AP Cost:** 250
- **Effect:** Main Phase'te, tur başına 1 kez: Elinden 1 kartı Graveyard'a at; o kartın AP maliyetinin yarısı kadar AP kazan (50'ye yuvarla; en fazla 250). AP üst sınırı aşılamaz. 1 Spell/Trap/Relic Zone işgal eder.
- **Lore:** Kurşunu altına çevirirken sahibinin yarısını da yutar.
- **Design Notes:** Elinizdeki ağır kartları AP'ye dönüştürür. Her seferinde kart harcandığı için sonsuz döngü yok. Dikkat: Blood Ledger gibi kart çeken kartlarla hızlı AP biriktirme.

### CL-033 — Saint's Aegis
- **Type:** Relic
- **Classification:** Equipment
- **Archetype:** Cogwork Reliquary, Constructs
- **Rarity:** Common
- **AP Cost:** 150
- **Equip Target:** Herhangi bir yaratık.
- **Effect:** Takılı yaratık +300 DEF kazanır. Takılı yaratık savaşta yok edilecekse, bunun yerine bu Relic'i Graveyard'a gönderebilirsin (yaratık yok edilmez; savaş hasarı yine uygulanır). Takılı yaratık sahadan ayrılırsa Relic Graveyard'a gider. (1 Spell/Trap/Relic Zone işgal eder.)
- **Lore:** Her aziz bir kalkan bırakır; kalkan hep son darbeyi alır.
- **Design Notes:** Ucuz koruma. Her arketipte oynanabilir. Yaratık korunsa da HP hasarı alındığı için can kaybı olabilir.

### CL-034 — Governor's Gauntlet
- **Type:** Relic
- **Classification:** Equipment
- **Archetype:** Cogwork Reliquary, Constructs
- **Rarity:** Epic
- **AP Cost:** 250
- **Equip Target:** Bir Construct yaratığı.
- **Effect:** Takılı yaratık +200 ATK kazanır. Tur başına 1 kez, takılı yaratık bir saldırısını tamamladıktan sonra 150 AP öde: Bu yaratık bu Battle Phase'te 1 kez daha saldırabilir; sonrasında bu turun sonuna kadar DEF'i 0 olur. (1 Spell/Trap/Relic Zone işgal eder; yaratık sahadan ayrılırsa Graveyard.)
- **Lore:** Bu eldiven bir kez emir verdi; makineler hâlâ itaat ediyor.
- **Design Notes:** Ek saldırı kaynağı; AP ve savunma bedeliyle sınırlı. Colossus ile birleşince büyük ama kontrollü bir tehdit oluşturur.

---

### HOLLOW CHOIR

### CL-035 — Whispering Husk
- **Type:** Monster
- **Archetype:** Hollow Choir, Spirits
- **Rarity:** Common
- **AP Cost:** 100
- **ATK / DEF:** 500 / 500
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Bu kart sahadayken rakip, AP Phase'inde zar sonucundan 50 AP eksik kazanır (AP 0'ın altına inemez).
- **Lore:** Fısıltı duyulmaz ama cebindeki bozuk paralar azalır.
- **Design Notes:** Sürekli küçük AP baskısı. Birden fazla kopya yan yana oynanırsa biriken baskı; yine de her biri kolay hedef.

### CL-036 — Dirge-Veiled Cantor
- **Type:** Monster
- **Archetype:** Hollow Choir, Shadow
- **Rarity:** Rare
- **AP Cost:** 250
- **ATK / DEF:** 900 / 1000
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Bu kart sahadan Graveyard'a gönderildiğinde (AP maliyeti 0): Rakip elinden rastgele 1 kartı Graveyard'a atar.
- **Lore:** Ağıtı bittiğinde rakibin aklı da boşalır.
- **Design Notes:** El baskısı veren dayanıklı gövde. Rakip, bu yaratığı yok etmeden önce düşünür. Tribute olarak feda edildiğinde de tetiklenir.

### CL-037 — Void Maw, the Unstarred
- **Type:** Monster
- **Archetype:** Hollow Choir, Void
- **Rarity:** Epic
- **AP Cost:** 600
- **ATK / DEF:** 1800 / 700
- **Summon Method:** Tribute Summon
- **Summon Requirements:** 1 Tribute (Hollow Choir, Shadow veya Spirits yaratığı).
- **Effect:**
  1. Upkeep (50 AP).
  2. Bu kart sahadayken hiçbir oyuncu kart efektleriyle Graveyard'dan kart çağıramaz, elinize alamaz veya Graveyard'daki bir kartı hedef alamaz. (Kartlar normal şekilde Graveyard'a gitmeye devam eder.)
  3. Bu kart savaşta bir yaratığı yok ettiğinde, o yaratık Graveyard yerine Banish edilir.
- **Lore:** Yıldızlar ona dokunmaz; çünkü o yıldızlardan önce vardı.
- **Design Notes:** Graveyard karşıtı kart; Sunken Sun'ı doğrudan hedef alır ama sahibinin kendi Graveyard kartlarını da etkiler (simetrik). Düşük DEF ve Upkeep'i zayıflığıdır.

### CL-038 — Silence Between Notes
- **Type:** Trap
- **Classification:** Normal
- **Archetype:** Hollow Choir, Shadow
- **Rarity:** Epic
- **AP Cost:** 350
- **Trigger:** Rakip bir Spell, Trap veya Relic'i aktive ettiğinde (AP maliyeti ödendikten sonra).
- **Effect:**
  - **Aktivasyon zamanı:** Rakibin aktivasyonuna karşılık olarak.
  - **Hedef:** Aktive edilen kart.
  - **Etki:** Aktivasyonu iptal et ve o kartı Graveyard'a gönder. Rakip ödediği AP'yi geri alamaz.
  - **Süre:** Anlık.
  - **Sonrası:** Graveyard.
- **Lore:** Notaların arasındaki sessizlik en çok duyulandır.
- **Design Notes:** Pahalı ama güçlü karşı kart. Rakip turunda 350 AP bekletmek zorunludur; bu da arketipin AP baskısıyla çelişen bir bedeldir.

### CL-039 — Dread Crescendo
- **Type:** Spell
- **Classification:** Normal
- **Archetype:** Hollow Choir, Shadow
- **Rarity:** Rare
- **AP Cost:** 150
- **Effect:**
  - **Aktivasyon zamanı:** Main Phase 1; yalnızca sahanda Hollow Choir yaratığı varken.
  - **Hedef:** Rakibin AP rezervi.
  - **Etki:** Rakibin AP rezervi seninkinden fazlaysa rakip 400 AP kaybeder; değilse 200 AP kaybeder.
  - **Süre:** Anlık.
  - **Sonrası:** Graveyard.
- **Lore:** Bir koro susarsa, kalan herkes duyulur.
- **Design Notes:** AP biriktiren rakibi cezalandırır; AP harcayan rakibe karşı zayıf. Yalnızca bir kez etkili olduğundan döngü oluşmaz.

### CL-040 — Hollow Snare
- **Type:** Trap
- **Classification:** Normal
- **Archetype:** Hollow Choir, Void
- **Rarity:** Rare
- **AP Cost:** 250
- **Trigger:** Rakip bir Special Summon yaptığında.
- **Effect:**
  - **Aktivasyon zamanı:** Special Summon başarıyla tamamlanmadan önce.
  - **Hedef:** Çağrılacak yaratık.
  - **Etki:** Çağırmayı iptal et ve yaratığı Graveyard'a gönder (rakip AP'yi geri alamaz).
  - **Süre:** Anlık.
  - **Sonrası:** Graveyard.
- **Lore:** Boşluk, çağrıya cevap verir; ama istediğin gibi değil.
- **Design Notes:** Özel çağırmaya dayalı stratejilere (Sunken Sun, Fusion, Ritual) karşı güçlü. Normal ve Tribute Summon'a etkisizdir.

---

### AURELIAN ORDER

### CL-041 — Candle-Bearer Initiate
- **Type:** Monster
- **Archetype:** Aurelian Order, Sacred Order
- **Rarity:** Common
- **AP Cost:** 100
- **ATK / DEF:** 400 / 800
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:** Bu kart Normal Summon edildiğinde (AP maliyeti 0): 300 HP kazan.
- **Lore:** Mumu hiç yanmamış ama ışığı herkesin yolunu aydınlatır.
- **Design Notes:** Düşük güçlü ama istikrarlı can kazancı. Ashen Pact karşısında HP baskısı azaltır.

### CL-042 — Seraph of the Sixth Seal
- **Type:** Monster
- **Archetype:** Aurelian Order, Angels
- **Rarity:** Epic
- **AP Cost:** 700
- **ATK / DEF:** 1900 / 1700
- **Summon Method:** Tribute Summon
- **Summon Requirements:** 1 Tribute.
- **Effect:**
  1. Bu kart sahadayken Aurelian Order Spell, Trap ve Relic kartlarının AP maliyeti 50 azalır (en az 50).
  2. Tur başına 1 kez, rakip bir saldırı bildirdiğinde 200 AP öde: Saldırı hedefini bu karta çevir.
- **Lore:** Altıncı mührü bozmayan, yedincisini hiç açmaz.
- **Design Notes:** Arketipin direği. Maliyet düşürme ve saldırı yönlendirme bir arada; hedeflenebilir olduğu için efekt kaldırmaya karşı zayıf.

### CL-043 — Cathedral of Quiet Light
- **Type:** Spell
- **Classification:** Continuous
- **Archetype:** Aurelian Order, Celestial
- **Rarity:** Rare
- **AP Cost:** 250
- **Effect:**
  - **Aktivasyon zamanı:** Main Phase 1 veya 2 (1 Spell/Trap/Relic Zone işgal eder).
  - **Hedef:** Yok.
  - **Etki:** Her End Phase'inde (yalnızca kendi turunda), kontrolündeki Aurelian Order yaratık sayısı × 150 HP kazan (en fazla 600). Upkeep (50 AP).
  - **Süre:** Sahada kaldığı sürece.
  - **Sonrası:** Graveyard.
- **Lore:** Tavanı yoktur; ışık oradan girer.
- **Design Notes:** Uzun oyun can motoru. Yaratık sayısına bağlıdır, bu yüzden saha olmadan işlevsizdir.

### CL-044 — Sanctuary Writ
- **Type:** Trap
- **Classification:** Normal
- **Archetype:** Aurelian Order
- **Rarity:** Rare
- **AP Cost:** 200
- **Trigger:** Rakip doğrudan saldırı bildirdiğinde.
- **Effect:**
  - **Aktivasyon zamanı:** Doğrudan saldırı bildirimi.
  - **Hedef:** Saldıran yaratık.
  - **Etki:** Saldırıyı iptal et, saldıran yaratığı Defense Position'a çevir ve onun ATK'sının yarısı kadar HP kazan (50'ye yuvarla).
  - **Süre:** Anlık.
  - **Sonrası:** Graveyard.
- **Lore:** Kapıyı yazılı bir söz korur; kılıç yalnızca ona saygı duyar.
- **Design Notes:** Büyük doğrudan hasarı hem engeller hem iyileşmeye çevirir. Sahada yaratığı olan rakibe karşı tetiklenmez.

### CL-045 — Halo of Unbroken Vows
- **Type:** Relic
- **Classification:** Equipment
- **Archetype:** Aurelian Order, Angels
- **Rarity:** Rare
- **AP Cost:** 200
- **Equip Target:** Bir Aurelian Order yaratığı.
- **Effect:** Takılı yaratık +200 ATK ve +200 DEF kazanır, rakibin efektleriyle hedef alınamaz ve her End Phase'inde sana 100 HP kazandırır. Takılı yaratık sahadan ayrılırsa bu Relic Graveyard yerine eline döner. (1 Spell/Trap/Relic Zone işgal eder.)
- **Lore:** Halka kırılmaz; yalnızca başka başlara geçer.
- **Design Notes:** Yeniden kullanılabilir koruma. Efekt hedeflemesine karşı güçlü, ama alan kaldırma (area effect) kartlarına karşı savunmasız.

---

### WYRMHOARD

### CL-046 — Ember-Scaled Wyrmling
- **Type:** Monster
- **Archetype:** Wyrmhoard, Dragons
- **Rarity:** Common
- **AP Cost:** 150
- **ATK / DEF:** 800 / 600
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok.
- **Effect:**
  1. Bu kart, bir Dragon yaratığın Tribute Summon'u için 2 Tribute sayılır.
  2. Bu kart Tribute olarak Graveyard'a gönderildiğinde (AP maliyeti 0): Destenden 1 Relic'i elinize al. (Tur başına 1 kez; el 7 karttaysa kullanılamaz.)
- **Lore:** Henüz ateş üfleyemez; ama hazine koklamayı çoktan öğrendi.
- **Design Notes:** Arketipin köprüsü: Tribute ihtiyacını azaltır ve Relic getirir. Kural istisnası: bir yaratık 2 Tribute sayılır; bunun nedeni büyük çağırmaları erken oyuna taşımak.

### CL-047 — Nidhöggr, Hoard-Gnawer
- **Type:** Monster
- **Archetype:** Wyrmhoard, Dragons, Norse Mythology
- **Rarity:** Legendary
- **AP Cost:** 850
- **ATK / DEF:** 2200 / 1800
- **Summon Method:** Tribute Summon
- **Summon Requirements:** 2 Tribute (Ember-Scaled Wyrmling 2 Tribute sayılır).
- **Effect:**
  1. Kendi Spell/Trap/Relic Zone'larındaki her Relic için bu kart +200 ATK kazanır (maksimum +600; yani en fazla 2800).
  2. Bu kart savaşta bir yaratığı yok ettiğinde, rakibin bir Relic'ini yok edebilirsin.
- **Lore:** Dünya ağacının köklerini kemirir; hazinelerin bir kısmı hâlâ yerinde.
- **Design Notes:** Arketipin kapanışı. Cogwork Reliquary ile Relic odaklı birleşimleri kuvvetlidir. Güçlü: yüksek tavan. Zayıf: yüksek maliyet ve Wrath of the Hoard gibi Tribute karşıtı kartlar.

### CL-048 — Hoardkeeper's Decree
- **Type:** Spell
- **Classification:** Continuous
- **Archetype:** Wyrmhoard, Royal
- **Rarity:** Rare
- **AP Cost:** 250
- **Effect:**
  - **Aktivasyon zamanı:** Main Phase 1 veya 2 (1 Spell/Trap/Relic Zone işgal eder).
  - **Hedef:** Yok.
  - **Etki:** Dragon yaratıkların Tribute Summon AP maliyeti 200 azalır (en az 100). Upkeep (50 AP).
  - **Süre:** Sahada kaldığı sürece.
  - **Sonrası:** Graveyard.
- **Lore:** Kral kendi hazinesini bile kanunla korur.
- **Design Notes:** AP maliyeti indiren pahalı ve geçici bir kart. Hazırlık gerektiren arketip için bir hızlandırıcı.

### CL-049 — Wrath of the Hoard
- **Type:** Trap
- **Classification:** Normal
- **Archetype:** Wyrmhoard, Dragons
- **Rarity:** Rare
- **AP Cost:** 300
- **Trigger:** Rakip bir Tribute Summon yaptığında.
- **Effect:**
  - **Aktivasyon zamanı:** Tribute Summon sırasında.
  - **Hedef:** Çağrılan yaratık.
  - **Etki:** Çağırmayı iptal et ve yaratığı yok et. Tribute'lar geri gelmez; rakip AP'yi geri alamaz.
  - **Süre:** Anlık.
  - **Sonrası:** Graveyard.
- **Lore:** Ejderha, hazinesine uzanan eli yakmadan bırakmaz.
- **Design Notes:** Büyük çağırmalara ağır ceza; ama yalnızca Tribute Summon'a etkilidir. Rakibin hazırlığını boşa çıkarır, bu yüzden çok pahalıdır.

### CL-050 — Gjallar-Horn Shard
- **Type:** Relic
- **Classification:** Quick
- **Archetype:** Wyrmhoard, Norse Mythology, Warriors
- **Rarity:** Rare
- **AP Cost:** 250
- **Effect:**
  - **Aktivasyon zamanı:** Elden aktive edilebilir; rakip Battle Phase'e girdiğinde.
  - **Hedef:** Yok.
  - **Etki:** Bu Battle Phase boyunca rakibin yalnızca 1 yaratığı saldırabilir (rakip seçer).
  - **Süre:** O Battle Phase.
  - **Sonrası:** Graveyard. Alan işgal etmez.
- **Lore:** Boynuz bir kez çalınır; dünya bir an olduğu yerde durur.
- **Design Notes:** Sürü saldırılarını sınırlayan Quick Relic. Rakibin tek bir yaratığıyla saldırabilmesi için hazır AP gerektirir.

---

## 5. Önemli Kombinasyonlar ve Sinerjiler

1. **Acolyte → Blood Ledger → Cinderfall Contract (Ashen Pact):** Cinder-Bound Acolyte ile Spell/Trap getirilir; Blood Ledger kart çekişini sürdürür; HP baskısı Emberfang Hound ve Regent'i güçlendirir.
2. **Canopic Scribe → Anubite Reckoner → Neferkhet (Sunken Sun):** Graveyard doldurulur, Reckoner hızlı vurucu olur, Ritual yakıtı toplanır; Tomb's Reply kaybı telafi eder.
3. **Winter's Reckoner + Whiteout + Auroral Empress (Frostbound):** Marker'lar toplu atılır, Whiteout büyütür, Empress marker'lı yaratıkları saldırısız bırakır.
4. **Sprite + Dryad → Ysmerelda (Verdant Court):** Fusion malzemesi hazırlanır, Pipes ile hızlı sahayı doldurup Ysmerelda'nın ATK'sı artırılır.
5. **Tinkerling → Gearwright Colossus + Gauntlet/Aegis (Cogwork):** Relic arama, takma ve Colossus ile devleştirme; Homunculus ve Athanor AP dengesini sağlar.
6. **Whispering Husk + Dread Crescendo + Silence Between Notes (Hollow Choir):** AP gelirini kısmak, kalan AP'yi yakmak ve rakibin kart oynamasını engellemek.
7. **Cathedral + Halo + Candle-Bearer (Aurelian Order):** Sürekli can kazanımı; Seraph ile maliyet düşüşü ve saldırı yönlendirme.
8. **Wyrmling + Hoardkeeper's Decree + Nidhöggr (Wyrmhoard):** Erken Tribute, ucuz çağırma ve Relic'lerle büyüyen Nidhöggr.
9. **Çapraz arketip:** Quicksilver Homunculus + Brand of the Debtor/Halo gibi Equipment'ın dönüştürülmesi; Saint's Aegis her arketipte; Void Maw, Sunken Sun'a karşı doğal bir cevap.

---

## 6. Denge Açısından Dikkat Edilmesi Gereken Kartlar

- **Ashen Regent Malvorath + Brand of the Debtor:** HP ≤ 1500 iken ATK 2400 + 400 + 500 = 3300; rakibin sahası boşsa tek vuruşla düello biter. Bilinçli risk/ödül, ama izlenmeli. Gerekirse Brand +300 ATK'ya indirilebilir.
- **Blood Ledger:** Kart çekme motoru; HP alt sınırı (1000) yeterli bir fren mi test edilmeli.
- **Void Maw, the Unstarred:** Graveyard'a bağlı arketipleri (Sunken Sun) tamamen kapatabilir. Çok güçlü olduğu için maliyet ve Upkeep düşürülemez.
- **Silence Between Notes:** Rakibin Spell/Trap/Relic oynamasını tamamen durdurur; 350 AP bekletme maliyeti yeterli mi test edilmeli.
- **Auroral Empress + Whiteout:** Marker'lı yaratıkları tamamen susturur; rakibin saldırısı çok sınırlı kalır. Upkeep'ler (toplam 200 AP) ana denge aracıdır.
- **Dread Crescendo:** AP biriktiren rakipleri cezalandırır; geçmişte AP biriktirme planları için çok sert olabilir.
- **Gearwright Colossus + Governor's Gauntlet:** Ek saldırıyla yüksek hasar; DEF 0 bedeli bunu dengeler.
- **Seraph of the Sixth Seal:** AP maliyet düşürme zinciri oluşturabilir; "en az 50" sınırı bu yüzden eklendi.
- **Hollow Snare ve Wrath of the Hoard:** Çok spesifik karşı kartlar; sadece belirli çağırma türüne karşı olduğundan oyuncu tabanında kullanım dengesi gözlenmeli.

---

## 7. Belirsiz Kurallar ve Varsayımlarım

1. **Zar sistemi:** Belgede hem D40 (1–40, AP üst sınırı 60) hem de 4 zar × 0–250 (ortalama 500, üst sınır 1500) sistemi geçiyor. **Güncel olan 4 zar sistemini esas aldım.** Her zarı 0–250 aralığında eşit olasılıklı varsaydım.
2. **Tekrar atış:** Düello başına bir kez, dört zarın hepsi birlikte yeniden atılır; ikinci sonuç kabul edilir; iki sonuçtan yüksek olanı seçilemez.
3. **İlk oyuncu belirleme:** Dört zar toplamıyla yapılır; eşitlikte tekrar atılır. İlk oyuncu ilk turunda zar atar ve AP kazanır, ama kart çekmez ve saldıramaz.
4. **AP üst sınırı:** 1500'ü aşan AP kaybolur; kart efektleriyle kazanılan AP de bu sınırı aşamaz.
5. **Deste limiti:** Aynı isimde en fazla 3 kopya; Legendary kartlardan 1 kopya önerilir (belgede belirtilmedi).
6. **HP öde:** Maliyettir ve hasar sayılmaz; HP'yi 1'in altına düşürecek ödeme yapılamaz.
7. **Tuzak AP'si:** Tuzak ve Quick Relic aktivasyon maliyeti, aktivasyon anında kendi AP rezervinden ödenir. AP rezervi yalnızca sahibinin turunda artar.
8. **Quick Relic:** Kart metni aksini söylemedikçe elden aktive edilebilir; bu durumda alan işgal etmez ve etkisi çözüldükten sonra yazılı alana gider.
9. **Zincir / cevap verme:** Yu-Gi-Oh benzeri "son aktive edilen önce çözülür" mantığı varsayıldı.
10. **Çağırma iptali:** Çağırma iptal edildiğinde ödenen AP geri verilmez.
11. **Tribute Summon sayısı:** Tribute Summon, Normal Summon hakkını kullanır. Gereken Tribute sayısı her kartta ayrıca belirtilmiştir; genel bir ATK-Tribute tablosu yoktur.
12. **Fusion / Ritual:** Extra Deck olmadığı için bu yaratıklar elden çağrılır ve Special Summon sayılır; malzemeler kartta yazan alandan kullanılır.
13. **Equipment Relic alanı:** Takıldığı sürece 1 ortak Spell/Trap/Relic Zone işgal eder; bir yaratığa en fazla 2 Equipment takılabilir.
14. **El sınırı:** Tur sonunda elde 7'den fazla kart varsa fazlalık Graveyard'a atılır (belgede belirtilmedi). Kart efektleriyle arama veya çekme, el 7 kartken yapılamaz.
15. **Tur başına 1 kez:** Kopya başına geçerlidir; aynı isimli iki kopya ayrı ayrı kullanılabilir.
16. **Banish:** "Oyundan çıkarma" için sadece bu tanım kullanıldı; Banish edilen kartlar kalıcı olarak oyun dışıdır.
17. **Doğrudan saldırı sınırı:** Maksimum basılı ATK 2800'dür; bu yüzden tek doğrudan vuruş düelloyu bitirmez (Bölüm 6'daki bilinçli istisna dışında).
