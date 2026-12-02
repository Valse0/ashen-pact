# ASHEN-PACT — BAĞIMSIZ 50 KART ADAY KOLEKSİYONU
**Tasarımcı Notu:** Bu koleksiyon tamamen bağımsız üretilmiştir. Başka yapay zekâ tasarımlarından etkilenmemiştir.

---

## 1. Tasarım Yaklaşımı

- **HP Ölçeği:** Başlangıç canı 3000 olduğu için ATK/DEF değerleri yüzler-binler bandına çekildi. Doğrudan saldırı ve savaş farkları anlamlı hasar üretecek şekilde ayarlandı.
- **AP Ekonomisi:** Ortalama 500 AP/tur, üst limit 1500. Düşük maliyetli kartlar (80-180 AP) erken oyunda oynanabilir, yüksek etkili kartlar (300-700+ AP) veya özel koşullar gerektirir.
- **Strateji Çeşitliliği:** Swarm, big-monster, kontrol, graveyard recursion, equipment/relic sinerjisi, AP manipülasyonu ve trap-heavy control aynı anda desteklenecek şekilde tasarlandı.
- **Arketip Odaklı Sinerji:** 5 ana arketip + birkaç köprü kart. Her arketipin güçlü ve zayıf yönü var.
- **Denge Felsefesi:** Güçlü efektler maliyet, koşul, kullanım limiti veya risk ile dengelendi. Sonsuz döngü ve bedelsiz kaynak üretiminden kaçınıldı.

---

## 2. Kart Türlerine Göre Dağılım

| Tür       | Adet |
|-----------|------|
| Monster   | 22   |
| Spell     | 12   |
| Trap      | 8    |
| Relic     | 8    |
| **Toplam**| **50**|

---

## 3. Oluşturulan Arketipler

1. **Ashen Legion**  
   Ölümsüz savaşçılar ve küllerden doğan lejyon. Swarm, fedakârlık ve graveyard etkileşimi. Zayıf yönü: yüksek DEF’li tek hedeflere karşı kırılgan.

2. **Emberforge**  
   Ateş elementalleri ve demirci ruhlar. Yüksek ATK, burn ve kendini feda ederek güçlenme. Zayıf yönü: düşük DEF ve kontrol kartlarına açık.

3. **Frostveil**  
   Buz ve sis. Kontrol, pozisyon değiştirme, savunma ve yavaşlatma. Zayıf yönü: düşük ham saldırı gücü.

4. **Void Cult**  
   Boşluk kültü. Special Summon, Fusion-benzeri çağrılar, graveyard recursion ve risk-ödül. Zayıf yönü: malzeme bağımlılığı ve yüksek AP maliyeti.

5. **Reliquary**  
   Kadim eserler ve ekipman. Relic + Equipment sinerjisi, ATK/DEF boost, AP manipülasyonu. Zayıf yönü: alan sınırlılığı (3 Spell/Trap/Relic zone).

Köprü kartlar birden fazla arketipe ait olabilir.

---

## 4. 50 Kart

### AI-001 — Ashen Footman
- **Type:** Monster
- **Archetype:** Ashen Legion
- **Rarity:** Common
- **ATK / DEF:** 420 / 280
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 110
- **Effect:** Bu yaratık çağrıldığında, Graveyard’ındaki 1 Ashen Legion yaratığını seçebilirsin. O yaratığı Special Summon et (bu çağrı tur başına 2 yaratık sınırına sayılmaz). Bu efekt tur başına bir kez kullanılabilir.
- **Lore:** “Küllerinden doğan ilk adım, lejyonun sonu değildir.”
- **Design Notes:** Swarm başlangıç kartı. Düşük maliyet + küçük recursion. Erken oyunda saha doldurma aracı. Zayıf yönü düşük istatistikler.

### AI-002 — Cinder Shieldbearer
- **Type:** Monster
- **Archetype:** Ashen Legion
- **Rarity:** Common
- **ATK / DEF:** 310 / 520
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 130
- **Effect:** Bu yaratık Defense Position’dayken, rakibin yaratıkları bu yaratığa saldırmak zorundadır (eğer mümkünse).
- **Lore:** “Kalkanı küllerle doludur; vuran yanar, vuramayan boğulur.”
- **Design Notes:** Taunt benzeri koruma. Swarm’ı korur. Yüksek DEF sayesinde erken-mid oyunda dayanıklı.

### AI-003 — Ashen Legionnaire
- **Type:** Monster
- **Archetype:** Ashen Legion
- **Rarity:** Rare
- **ATK / DEF:** 680 / 410
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 210
- **Effect:** Bu yaratık bir savaşta yok edildiğinde, elinden veya Graveyard’ından 1 Ashen Legion yaratığını 150 AP ödeyerek Special Summon edebilirsin.
- **Lore:** “Düşmek, sadece bir sonraki savaşçının doğuşudur.”
- **Design Notes:** Ölümden fayda. Swarm’ı sürdürülebilir kılar.

### AI-004 — Emberblade Veteran
- **Type:** Monster
- **Archetype:** Ashen Legion / Emberforge
- **Rarity:** Rare
- **ATK / DEF:** 790 / 360
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 240
- **Effect:** Bu yaratık saldırdığında, rakip oyuncu 120 HP kaybeder (doğrudan hasar).
- **Lore:** “Kılıcı hem eti hem ruhu keser.”
- **Design Notes:** Küçük burn ile desteklenmiş agresif yaratık. Ashen + Ember köprüsü.

### AI-005 — Legion Captain Veyra
- **Type:** Monster
- **Archetype:** Ashen Legion
- **Rarity:** Epic
- **ATK / DEF:** 950 / 620
- **Summon Method:** Tribute Summon
- **Summon Requirements:** 1 Ashen Legion yaratığı feda et
- **AP Cost:** 320
- **Effect:** Bu yaratık çağrıldığında, sahadaki diğer tüm Ashen Legion yaratıklarına +180 ATK ver. Bu bonus sürekli kalır.
- **Lore:** “Veyra’nın emriyle lejyon tekrar yürür.”
- **Design Notes:** Swarm lordu. Tribute maliyeti + orta AP ile dengeli.

### AI-006 — Ashen Phoenix Revenant
- **Type:** Monster
- **Archetype:** Ashen Legion / Emberforge
- **Rarity:** Legendary
- **ATK / DEF:** 1450 / 900
- **Summon Method:** Special Summon
- **Summon Requirements:** Graveyard’ından 3 Ashen Legion veya Emberforge yaratığı çıkararak çağır (bu işlem AP maliyeti dışında yapılır)
- **AP Cost:** 480
- **Effect:** Bu yaratık yok edildiğinde, onu 200 AP ödeyerek aynı pozisyonda Special Summon edebilirsin. Bu efekt düello başına bir kez kullanılabilir.
- **Lore:** “Küllerinden doğanlar asla gerçekten ölmez.”
- **Design Notes:** Yüksek maliyetli, güçlü ve bir kez dirilen boss. Graveyard etkileşimini ödüllendirir.

### AI-007 — Spark Imp
- **Type:** Monster
- **Archetype:** Emberforge
- **Rarity:** Common
- **ATK / DEF:** 380 / 190
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 90
- **Effect:** Bu yaratık çağrıldığında, rakip oyuncu 80 HP kaybeder.
- **Lore:** “Küçük kıvılcım, büyük yangının başlangıcıdır.”
- **Design Notes:** Erken burn + düşük maliyet. Aggro araç.

### AI-008 — Flamewrought Brute
- **Type:** Monster
- **Archetype:** Emberforge
- **Rarity:** Common
- **ATK / DEF:** 710 / 280
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 190
- **Effect:** Bu yaratık saldırırken, kendi DEF değerini 100 azaltabilir; eğer yaparsa +220 ATK kazanır (sadece o savaş için).
- **Lore:** “Zırhını yakarak daha sert vurur.”
- **Design Notes:** Risk-ödül saldırı. Düşük DEF’i daha da riske atar.

### AI-009 — Emberforge Smith-Spirit
- **Type:** Monster
- **Archetype:** Emberforge
- **Rarity:** Rare
- **ATK / DEF:** 540 / 480
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 200
- **Effect:** Upkeep Phase’inde 80 AP ödeyebilirsin. Ödersen, bu yaratığa bağlı bir Equipment Relic’in etkisini bu tur iki kez uygulayabilirsin (eğer varsa).
- **Lore:** “Ruh hâlâ demiri dövüyor.”
- **Design Notes:** Equipment sinerjisi. Reliquary ile iyi çalışır.

### AI-010 — Inferno Colossus
- **Type:** Monster
- **Archetype:** Emberforge
- **Rarity:** Epic
- **ATK / DEF:** 1280 / 650
- **Summon Method:** Tribute Summon
- **Summon Requirements:** 2 yaratık feda et (en az biri Emberforge olmalı)
- **AP Cost:** 410
- **Effect:** Bu yaratık bir savaşta yok ettiğinde, rakip oyuncu ek 200 HP kaybeder.
- **Lore:** “Yürüdüğü yerde taş bile erir.”
- **Design Notes:** Güçlü beatstick + ek hasar. Tribute maliyeti dengeleyici.

### AI-011 — Cinderwyrm Hatchling
- **Type:** Monster
- **Archetype:** Emberforge / Dragonkin
- **Rarity:** Rare
- **ATK / DEF:** 620 / 410
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 180
- **Effect:** Bu yaratık sahadayken, Emberforge yaratıkların ATK değeri +90 olur.
- **Lore:** “Yavru bile alev saçar.”
- **Design Notes:** Küçük lord etkisi. Swarm veya mid-range Ember desteğini güçlendirir.

### AI-012 — Frostveil Scout
- **Type:** Monster
- **Archetype:** Frostveil
- **Rarity:** Common
- **ATK / DEF:** 340 / 390
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 100
- **Effect:** Bu yaratık çağrıldığında, rakibin 1 Attack Position yaratığını Defense Position’a çevirebilirsin.
- **Lore:** “Sis içinde yaklaşır, soğukla engeller.”
- **Design Notes:** Erken kontrol aracı. Pozisyon manipülasyonu.

### AI-013 — Icebound Sentinel
- **Type:** Monster
- **Archetype:** Frostveil
- **Rarity:** Common
- **ATK / DEF:** 290 / 610
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 140
- **Effect:** Bu yaratık Defense Position’dayken, rakip yaratıklar bu yaratığa saldıramaz (başka hedefleri yoksa doğrudan saldırı yapabilirler).
- **Lore:** “Buzdan duvar, iradeden güçlüdür.”
- **Design Notes:** Soft taunt / koruma. Frostveil duvar stratejisini destekler.

### AI-014 — Glacial Mage
- **Type:** Monster
- **Archetype:** Frostveil
- **Rarity:** Rare
- **ATK / DEF:** 510 / 470
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 220
- **Effect:** Main Phase’de 150 AP ödeyerek rakibin 1 yaratığını bir sonraki turuna kadar “Frozen” yapabilirsin (saldıramaz ve pozisyon değiştiremez).
- **Lore:** “Dokunduğu her şey yavaşlar.”
- **Design Notes:** Aktif kontrol. AP maliyeti ile dengeli.

### AI-015 — Frostveil Archon
- **Type:** Monster
- **Archetype:** Frostveil
- **Rarity:** Epic
- **ATK / DEF:** 780 / 980
- **Summon Method:** Tribute Summon
- **Summon Requirements:** 1 Frostveil yaratığı feda et
- **AP Cost:** 350
- **Effect:** Bu yaratık sahadayken, rakibin yaratıkları savaşta yok edildiğinde, o yaratığın sahibi 150 HP kaybeder (ek hasar).
- **Lore:** “Buzun adaleti soğuktur.”
- **Design Notes:** Kontrol + cezalandırma. Yüksek DEF ile dayanıklı.

### AI-016 — Absolute Zero
- **Type:** Monster
- **Archetype:** Frostveil
- **Rarity:** Legendary
- **ATK / DEF:** 0 / 1600
- **Summon Method:** Special Summon
- **Summon Requirements:** Sahadaki 2 Frostveil yaratığını feda ederek çağır
- **AP Cost:** 420
- **Effect:** Bu yaratık Defense Position’da kaldığı sürece, rakip oyuncu her tur başında 180 HP kaybeder. Bu yaratık Attack Position’a geçemez.
- **Lore:** “Sıcaklığın bittiği yer.”
- **Design Notes:** Saf kontrol duvarı. Sıfır ATK riski, sürekli hasar ödülü.

### AI-017 — Void Acolyte
- **Type:** Monster
- **Archetype:** Void Cult
- **Rarity:** Common
- **ATK / DEF:** 400 / 300
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 120
- **Effect:** Bu yaratık Graveyard’a gittiğinde, destenden 1 Void Cult kartı çekebilirsin (eğer çekersen 50 AP öde).
- **Lore:** “Boşluğa hizmet etmek, kendini feda etmektir.”
- **Design Notes:** Küçük value + arketip tutarlılığı.

### AI-018 — Rift Walker
- **Type:** Monster
- **Archetype:** Void Cult
- **Rarity:** Rare
- **ATK / DEF:** 670 / 450
- **Summon Method:** Special Summon
- **Summon Requirements:** Elinden 1 kartı Graveyard’a atarak çağır
- **AP Cost:** 180
- **Effect:** Bu yaratık çağrıldığında, rakibin sahadaki 1 yüzüstü kartını açabilirsin.
- **Lore:** “Yırtıklardan geçer, sırları görür.”
- **Design Notes:** Bilgi + Special Summon esnekliği.

### AI-019 — Void Harbinger
- **Type:** Monster
- **Archetype:** Void Cult
- **Rarity:** Epic
- **ATK / DEF:** 920 / 580
- **Summon Method:** Special Summon
- **Summon Requirements:** Graveyard’ından 2 Void Cult yaratığını çıkararak çağır
- **AP Cost:** 310
- **Effect:** Bu yaratık sahadayken, Special Summon ile çağırdığın yaratıklar aynı tur saldırabilir (kural istisnası).
- **Lore:** “Boşluk kapıları açıldığında, zaman bile eğilir.”
- **Design Notes:** Special Summon odaklı arketipi hızlandırır.

### AI-020 — The Unmade
- **Type:** Monster
- **Archetype:** Void Cult
- **Rarity:** Legendary
- **ATK / DEF:** 1600 / 1100
- **Summon Method:** Fusion Summon (özel)
- **Summon Requirements:** Sahadan veya Graveyard’dan 3 Void Cult yaratığını “malzeme” olarak çıkararak çağır. Bu çağrı tur başına 2 yaratık sınırına sayılmaz.
- **AP Cost:** 550
- **Effect:** Bu yaratık bir savaşta yok edildiğinde, malzemelerinden 1’ini seçip Special Summon edebilirsin.
- **Lore:** “Hiçlikten doğan, her şeyi yutar.”
- **Design Notes:** Yüksek tavanlı boss. Malzeme maliyeti ağır.

### AI-021 — Relic Guardian
- **Type:** Monster
- **Archetype:** Reliquary
- **Rarity:** Rare
- **ATK / DEF:** 580 / 720
- **Summon Method:** Normal Summon
- **Summon Requirements:** Yok
- **AP Cost:** 200
- **Effect:** Bu yaratık sahadayken, senin Equipment Relic’lerin yok edilemez (sadece yaratık yok olduğunda düşer).
- **Lore:** “Eserler ona emanet, o da eserlere.”
- **Design Notes:** Equipment koruması. Reliquary omurgası.

### AI-022 — Living Armor Construct
- **Type:** Monster
- **Archetype:** Reliquary / Constructs
- **Rarity:** Epic
- **ATK / DEF:** 850 / 950
- **Summon Method:** Special Summon
- **Summon Requirements:** Sahadaki 1 Equipment Relic’i yok ederek çağır
- **AP Cost:** 280
- **Effect:** Bu yaratık, yok ettiğin Equipment Relic’in ATK/DEF bonuslarını kalıcı olarak kazanır.
- **Lore:** “Zırh canlandı, ruhu eserin içinde.”
- **Design Notes:** Equipment’i monstere dönüştürme. İlginç dönüşüm mekaniği.

### AI-023 — Ember Surge
- **Type:** Spell
- **Archetype:** Emberforge
- **Rarity:** Common
- **Classification:** Normal
- **AP Cost:** 120
- **Activation Time:** Main Phase
- **Effect:** Hedef 1 Emberforge yaratığı +350 ATK kazanır (bu tur sonuna kadar). O yaratık bu tur ek bir saldırı yapabilir (100 AP ek maliyetle).
- **After Resolution:** Graveyard
- **Lore:** “Alev bir an için kontrolsüz büyür.”
- **Design Notes:** Tempo ve ek saldırı. Aggro aracı.

### AI-024 — Ashen Reinforcement
- **Type:** Spell
- **Archetype:** Ashen Legion
- **Rarity:** Common
- **Classification:** Normal
- **AP Cost:** 140
- **Activation Time:** Main Phase
- **Effect:** Destenden veya Graveyard’dan 1 Common Ashen Legion yaratığını Special Summon et. Bu çağrı tur başına 2 yaratık sınırına sayılır.
- **After Resolution:** Graveyard
- **Lore:** “Lejyon asla yalnız yürümez.”
- **Design Notes:** Swarm tutarlılığı.

### AI-025 — Frost Lock
- **Type:** Spell
- **Archetype:** Frostveil
- **Rarity:** Rare
- **Classification:** Normal
- **AP Cost:** 180
- **Activation Time:** Main Phase
- **Effect:** Rakibin 1 yaratığını bir sonraki End Phase’ine kadar Frozen yap (saldıramaz, pozisyon değiştiremez, efekt aktive edemez).
- **After Resolution:** Graveyard
- **Lore:** “Hareket, buzun en büyük düşmanıdır.”
- **Design Notes:** Güçlü tek hedef kontrol.

### AI-026 — Void Offering
- **Type:** Spell
- **Archetype:** Void Cult
- **Rarity:** Rare
- **Classification:** Normal
- **AP Cost:** 100
- **Activation Time:** Main Phase
- **Effect:** Elinden 1 kartı Graveyard’a at. Sonra destenden 2 kart çek. Bu tur içinde Special Summon yaparsan, o yaratık +200 ATK kazanır.
- **After Resolution:** Graveyard
- **Lore:** “Boşluğa verilen, katlanarak döner.”
- **Design Notes:** Kart avantajı + Special Summon sinerjisi.

### AI-027 — Relic Awakening
- **Type:** Spell
- **Archetype:** Reliquary
- **Rarity:** Epic
- **Classification:** Normal
- **AP Cost:** 220
- **Activation Time:** Main Phase
- **Effect:** Graveyard’ındaki 1 Relic’i eline al. Eğer o Relic bir Equipment ise, hemen bir yaratığa takabilirsin (ek AP maliyeti yok).
- **After Resolution:** Graveyard
- **Lore:** “Eski güçler tekrar uyanır.”
- **Design Notes:** Relic recursion. Güçlü value.

### AI-028 — Cinder Storm
- **Type:** Spell
- **Archetype:** Emberforge
- **Rarity:** Epic
- **Classification:** Normal
- **AP Cost:** 280
- **Activation Time:** Main Phase
- **Effect:** Rakibin tüm yaratıklarına 250 hasar ver (DEF’e bakılmaz, yaratık yok olmaz). Sonra rakip oyuncu 150 HP kaybeder.
- **After Resolution:** Graveyard
- **Lore:** “Gökyüzü ateş yağdırır.”
- **Design Notes:** Board damage + yüz hasarı. Board clear değil, baskı aracı.

### AI-029 — Eternal Vigil
- **Type:** Spell
- **Archetype:** Frostveil / Reliquary
- **Rarity:** Rare
- **Classification:** Continuous
- **AP Cost:** 160
- **Activation Time:** Main Phase
- **Upkeep Cost:** 60 AP
- **Effect:** Sahadaki Frostveil yaratıkların DEF değeri +150 olur. Upkeep ödenmezse bu kart yok edilir.
- **After Resolution:** Sahada kalır (Continuous)
- **Lore:** “Gözler hiç kapanmaz.”
- **Design Notes:** Sürekli savunma buff’ı. Upkeep ile dengeli.

### AI-030 — Legion’s March
- **Type:** Spell
- **Archetype:** Ashen Legion
- **Rarity:** Epic
- **Classification:** Continuous
- **AP Cost:** 200
- **Activation Time:** Main Phase
- **Effect:** Her Upkeep Phase’inde, eğer sahanda 3 veya daha fazla Ashen Legion yaratığı varsa, 1 Ashen Legion yaratığını Graveyard’dan Special Summon edebilirsin (100 AP ek maliyet). Bu kart sahadan ayrılırsa, bu tur çağırdığın yaratıklar yok edilir.
- **After Resolution:** Sahada kalır
- **Lore:** “Yürüyüş bitmez.”
- **Design Notes:** Swarm motoru. Riskli ama güçlü.

### AI-031 — Void Rift
- **Type:** Spell
- **Archetype:** Void Cult
- **Rarity:** Legendary
- **Classification:** Normal
- **AP Cost:** 350
- **Activation Time:** Main Phase
- **Effect:** Sahadaki 1 yaratığı (senin veya rakibin) Graveyard’a gönder. Sonra o yaratığın sahibi desteden 1 kart çeker. Bu efekti kullandıktan sonra bu tur Special Summon yapamazsın.
- **After Resolution:** Graveyard
- **Lore:** “Bir kapı açılır, bir hayat kapanır.”
- **Design Notes:** Targeted removal + kısıtlama. Güçlü ama pahalı ve cezalı.

### AI-032 — Forge Blessing
- **Type:** Spell
- **Archetype:** Emberforge / Reliquary
- **Rarity:** Rare
- **Classification:** Normal
- **AP Cost:** 150
- **Activation Time:** Main Phase
- **Effect:** Hedef 1 Equipment Relic’in sağladığı ATK veya DEF bonusunu bu tur iki katına çıkar.
- **After Resolution:** Graveyard
- **Lore:** “Demirci ruhu bir kez daha dokunur.”
- **Design Notes:** Equipment güçlendirici. Combo potansiyeli yüksek.

### AI-033 — Mist Veil
- **Type:** Spell
- **Archetype:** Frostveil
- **Rarity:** Common
- **Classification:** Quick (senin turunda da rakibin turunda da)
- **AP Cost:** 90
- **Activation Time:** Herhangi bir zamanda (Quick)
- **Effect:** Bu tur boyunca senin yaratıkların savaşta yok edilemez (hasar hala alınır).
- **After Resolution:** Graveyard
- **Lore:** “Sis, ölüleri bile saklar.”
- **Design Notes:** Koruma. Erken-mid oyunda hayatta kalma aracı.

### AI-034 — Ashen Counterstrike
- **Type:** Trap
- **Archetype:** Ashen Legion
- **Rarity:** Common
- **Classification:** Normal
- **AP Cost:** 80
- **Trigger:** Rakibin yaratığı saldırı ilan ettiğinde
- **Effect:** Saldıran yaratığın ATK değerini bu savaş için 300 azalt. Eğer bu yüzden yok edilirse, rakip oyuncu 100 HP kaybeder.
- **After Resolution:** Graveyard
- **Lore:** “Lejyon karşı koyar.”
- **Design Notes:** Basit ama etkili savaş tuzağı.

### AI-035 — Ember Retaliation
- **Type:** Trap
- **Archetype:** Emberforge
- **Rarity:** Rare
- **Classification:** Normal
- **AP Cost:** 110
- **Trigger:** Senin bir yaratığın savaşta yok edildiğinde
- **Effect:** Rakip oyuncu yok edilen yaratığın ATK değerinin yarısı kadar HP kaybeder (aşağı yuvarlanır).
- **After Resolution:** Graveyard
- **Lore:** “Ölen alev bile yakar.”
- **Design Notes:** Ölümden hasar. Aggro/control hibrit.

### AI-036 — Absolute Chill
- **Type:** Trap
- **Archetype:** Frostveil
- **Rarity:** Rare
- **Classification:** Normal
- **AP Cost:** 130
- **Trigger:** Rakip bir yaratık çağırdığında
- **Effect:** O yaratığı Frozen yap (bir sonraki turuna kadar saldıramaz ve efekt kullanamaz).
- **After Resolution:** Graveyard
- **Lore:** “Yeni doğanlar bile donar.”
- **Design Notes:** Summon punish. Kontrol aracı.

### AI-037 — Void Snare
- **Type:** Trap
- **Archetype:** Void Cult
- **Rarity:** Epic
- **Classification:** Normal
- **AP Cost:** 160
- **Trigger:** Rakip bir Spell veya Trap aktive ettiğinde
- **Effect:** O kartın etkisini iptal et ve kartı Graveyard’a gönder. Sonra sen destenden 1 kart çek.
- **After Resolution:** Graveyard
- **Lore:** “Boşluk her şeyi yutar, hatta büyüyü bile.”
- **Design Notes:** Counter + value. Güçlü ama tek kullanımlık.

### AI-038 — Relic Ward
- **Type:** Trap
- **Archetype:** Reliquary
- **Rarity:** Rare
- **Classification:** Normal
- **AP Cost:** 100
- **Trigger:** Senin bir Relic’in yok edilmek üzereyken
- **Effect:** O Relic yok edilmez. Bunun yerine rakibin 1 yaratığını seçip 200 DEF azalt (minimum 0).
- **After Resolution:** Graveyard
- **Lore:** “Eserler korunur, koruyanlar ödüllendirilir.”
- **Design Notes:** Relic koruması + küçük debuff.

### AI-039 — Legion’s Last Stand
- **Type:** Trap
- **Archetype:** Ashen Legion
- **Rarity:** Epic
- **Classification:** Normal
- **AP Cost:** 180
- **Trigger:** Senin HP’n 800 veya altına düştüğünde
- **Effect:** Graveyard’ındaki tüm Ashen Legion yaratıklarını Special Summon et (maksimum 3). Bu çağrılar tur başına 2 yaratık sınırına sayılmaz. Bu yaratıklar bu tur saldırabilir.
- **After Resolution:** Graveyard
- **Lore:** “Son nefeste bile lejyon yürür.”
- **Design Notes:** Comeback mekanizması. Yüksek risk, yüksek ödül.

### AI-040 — Frozen Tomb
- **Type:** Trap
- **Archetype:** Frostveil
- **Rarity:** Legendary
- **Classification:** Continuous
- **AP Cost:** 250
- **Trigger:** Kurulduğu turdan sonraki herhangi bir zamanda (face-down)
- **Effect:** Aktive edildiğinde, rakibin 1 yaratığını seç. O yaratık sahadan çıkana kadar Frozen kalır ve efektleri iptal edilir. Bu kart sahadayken Upkeep’te 80 AP öde. Ödemezsen kart ve seçilen yaratık yok edilir.
- **After Resolution:** Sahada kalır
- **Lore:** “Sonsuz kışın mezarı.”
- **Design Notes:** Güçlü kilit. Upkeep ve risk ile dengeli.

### AI-041 — Mirror of Lost Ages
- **Type:** Relic
- **Archetype:** Reliquary
- **Rarity:** Epic
- **Classification:** Continuous
- **AP Cost:** 200
- **Effect:** Her Draw Phase’inde ekstra 1 kart çekebilirsin. Eğer çekersen, elindeki 1 kartı seçip destenin altına koy.
- **Lore:** “Geçmişi gösterir, geleceği ister.”
- **Design Notes:** Kart avantajı motoru. El yönetimi ister.

### AI-042 — Blade of the Ashen King
- **Type:** Relic
- **Archetype:** Ashen Legion / Reliquary
- **Rarity:** Rare
- **Classification:** Equipment
- **Equip Target:** Ashen Legion yaratığı
- **AP Cost:** 150
- **Effect:** Takılan yaratık +320 ATK kazanır. Bu yaratık bir savaşta yok ettiğinde, 1 Ashen Legion yaratığını Graveyard’dan eline alabilirsin.
- **When Monster Leaves:** Relic Graveyard’a gider
- **Lore:** “Kralın kılıcı hâlâ emir verir.”
- **Design Notes:** Swarm + değer. Klasik equipment.

### AI-043 — Heart of the Emberforge
- **Type:** Relic
- **Archetype:** Emberforge / Reliquary
- **Rarity:** Epic
- **Classification:** Equipment
- **Equip Target:** Herhangi bir yaratık
- **AP Cost:** 180
- **Effect:** Takılan yaratık +280 ATK ve +120 DEF kazanır. Bu yaratık savaşta yok edildiğinde, rakip oyuncu 200 HP kaybeder.
- **When Monster Leaves:** Relic Graveyard’a gider
- **Lore:** “Alevin kalbi, taşıyanı yakar.”
- **Design Notes:** Güçlü stat + ölüm hasarı.

### AI-044 — Veil of Eternal Frost
- **Type:** Relic
- **Archetype:** Frostveil / Reliquary
- **Rarity:** Rare
- **Classification:** Equipment
- **Equip Target:** Frostveil yaratığı
- **AP Cost:** 140
- **Effect:** Takılan yaratık +400 DEF kazanır. Bu yaratığa saldıran yaratıklar, savaştan sonra Frozen olur (bir sonraki turlarına kadar).
- **When Monster Leaves:** Relic Graveyard’a gider
- **Lore:** “Dokunan donar.”
- **Design Notes:** Savunma + ceza. Kontrol odaklı.

### AI-045 — Void Anchor
- **Type:** Relic
- **Archetype:** Void Cult / Reliquary
- **Rarity:** Legendary
- **Classification:** Continuous
- **AP Cost:** 280
- **Effect:** Sahadayken, her Special Summon yaptığında 80 AP geri kazanırsın. Bu kart sahadayken, tur başına en fazla 2 Special Summon yapabilirsin (kural sınırı değişir).
- **Lore:** “Boşluğu sabitleyen tek nesne.”
- **Design Notes:** Special Summon ekonomisi. Hem buff hem kısıtlama.

### AI-046 — Crown of the Silent Legion
- **Type:** Relic
- **Archetype:** Ashen Legion / Reliquary
- **Rarity:** Legendary
- **Classification:** Continuous
- **AP Cost:** 320
- **Effect:** Sahadaki Ashen Legion yaratıkların ATK değeri +150 olur. Her tur bir kez, 120 AP ödeyerek Graveyard’dan 1 Ashen Legion yaratığını Special Summon edebilirsin (sınırlara uyar).
- **Lore:** “Taç, ölülerin kralına aittir.”
- **Design Notes:** Arketip lord relic. Güçlü motor.

### AI-047 — Alchemist’s Crucible
- **Type:** Relic
- **Archetype:** Reliquary / Alchemy
- **Rarity:** Rare
- **Classification:** Normal (kullan-at)
- **AP Cost:** 160
- **Effect:** Elinden 1 Monster ve 1 Spell/Trap’i Graveyard’a at. Sonra destenden 1 Relic kartı çek ve hemen oynayabilirsin (ek AP maliyeti yarıya iner).
- **After Resolution:** Graveyard
- **Lore:** “Her şey dönüşür.”
- **Design Notes:** Tutor + indirim. Combo aracı.

### AI-048 — Timeworn Hourglass
- **Type:** Relic
- **Archetype:** Reliquary
- **Rarity:** Epic
- **Classification:** Quick
- **AP Cost:** 220
- **Effect:** Rakibin turunda aktive edilebilir. Bu tur rakibin Draw Phase’ini atla (kart çekmez). Sen bir sonraki turunda ekstra 1 kart çekersin.
- **After Resolution:** Graveyard
- **Lore:** “Zaman bir an için durur.”
- **Design Notes:** Tempo manipülasyonu. Güçlü ama pahalı.

### AI-049 — Dragonkin Emberwing
- **Type:** Monster
- **Archetype:** Emberforge / Dragonkin
- **Rarity:** Epic
- **ATK / DEF:** 1100 / 700
- **Summon Method:** Tribute Summon
- **Summon Requirements:** 1 Emberforge veya Dragonkin yaratığı feda et
- **AP Cost:** 360
- **Effect:** Bu yaratık doğrudan saldırı yaptığında, hasar 1.5 katına çıkar (aşağı yuvarlanır).
- **Lore:** “Kanatları alev, nefesi yok oluş.”
- **Design Notes:** Doğrudan saldırı uzmanı. Aggro finisher.

### AI-050 — Pactbound Sovereign
- **Type:** Monster
- **Archetype:** Void Cult / Ashen Legion
- **Rarity:** Legendary
- **ATK / DEF:** 1350 / 1050
- **Summon Method:** Special Summon
- **Summon Requirements:** Sahadaki 1 Ashen Legion ve 1 Void Cult yaratığını feda ederek çağır
- **AP Cost:** 450
- **Effect:** Bu yaratık sahadayken, senin tüm Special Summon’ların tur başına 2 sınırına sayılmaz. Bu yaratık yok edildiğinde, feda ettiğin yaratıklardan 1’ini seçip Special Summon edebilirsin.
- **Lore:** “İki yeminin tek hükümdarı.”
- **Design Notes:** Köprü efsanevi. Swarm + Special Summon hibrit stratejisini taçlandırır.

---

## 5. Önemli Kombinasyonlar ve Sinerjiler

- **Ashen Swarm Engine:** AI-001 + AI-003 + AI-024 + AI-030 + AI-042 + AI-046  
  Sürekli saha doldurma ve ölümden value.

- **Ember Aggro Burn:** AI-007 + AI-008 + AI-010 + AI-023 + AI-035 + AI-043  
  Hızlı hasar + ölüm cezası.

- **Frost Control Lock:** AI-012 + AI-014 + AI-016 + AI-025 + AI-036 + AI-040 + AI-044  
  Pozisyon ve hareket kontrolü ile rakibi felç etme.

- **Void Special Spam:** AI-017 + AI-018 + AI-019 + AI-020 + AI-026 + AI-045  
  Special Summon odaklı yüksek tavan.

- **Relic Toolbox:** AI-021 + AI-022 + AI-027 + AI-032 + AI-041 + AI-047  
  Equipment ve Continuous Relic’lerle değer üretme.

- **Comeback Package:** AI-039 + AI-006 + AI-046  
  Düşük HP’de lejyon patlaması.

---

## 6. Denge Açısından Dikkat Edilmesi Gereken Kartlar

| Kart ID | Risk Seviyesi | Açıklama |
|---------|---------------|----------|
| AI-006  | Yüksek       | Tek seferlik dirilme + yüksek istatistik. AP ve malzeme maliyeti izlenmeli. |
| AI-020  | Yüksek       | Fusion benzeri güçlü boss. Malzeme sayısı ve AP maliyeti kritik. |
| AI-030  | Orta-Yüksek  | Swarm motoru. Upkeep ve yok edilme cezası yeterli mi test edilmeli. |
| AI-039  | Yüksek       | Comeback potansiyeli çok yüksek. HP eşiği (800) ve maksimum 3 yaratık sınırı önemli. |
| AI-040  | Orta         | Sürekli kilit. Upkeep + karşılıklı yok olma riski dengeleyici. |
| AI-045  | Orta         | Special Summon ekonomisi. 2 Special Summon sınırı iyi bir kısıt. |
| AI-046  | Yüksek       | Arketip lordu. +150 ATK + recursion güçlü. |
| AI-050  | Yüksek       | Hibrit efsanevi. Sınır kaldırma etkisi geniş. |

Genel not: AP üst limiti 1500 ve ortalama 500 olduğu için 400+ AP’li kartlar gerçekten “büyük yatırım” hissi vermelidir. Testlerde bu kartların ne sıklıkla oynanabildiği izlenmeli.

---

## 7. Kurallardaki Belirsizlikler ve Varsayımlarım

1. **Tur başına 2 yaratık çağırma sınırı:** Normal + Special toplamı olarak yorumladım. Kart efektleri açıkça “bu sınıra sayılmaz” yazmadığı sürece sınır geçerlidir. Birçok kartımda bunu açıkça belirttim.

2. **Yeni çağrılan yaratığın aynı tur saldırması:** Kural “kart metni veya çağırma yöntemi aksini söylemiyorsa aynı tur saldırabilir” diyor. Bu yüzden varsayılan olarak aynı tur saldırabilir kabul ettim (Yu-Gi-Oh’daki klasik “summoning sickness” yok). Sadece özellikle kısıtlayan kartlarda belirttim.

3. **Equipment Relic’in yaratık yok olunca durumu:** Varsayılan olarak Graveyard’a gider kabul ettim. Kart metninde aksini söylemedikçe bu geçerlidir.

4. **Continuous kartların Upkeep maliyeti:** Ödenmezse kartın yok edileceğini varsaydım (aksi belirtilmedikçe).

5. **Frozen durumu:** Resmi bir durum olmadığı için kart metinlerinde açıkça tanımladım (saldıramaz, pozisyon değiştiremez, efekt aktive edemez).

6. **D40 yerine 4×0-250 sistemi:** Prompt’taki yeni sisteme göre tasarladım. Eski D40 referanslarını tamamen yok saydım.

7. **Face-down Defense Position:** Klasik kurallara uygun şekilde saldırıya uğradığında açılır kabul ettim.

8. **Relic Zone sınırı:** 3 ortak Spell/Trap/Relic zone olduğu için Continuous ve Equipment’lerin alan baskısı yarattığını göz önünde bulundurdum.

---

**Son Not:** Bu 50 kart, oynanabilir, sinerjik ve farklı stratejilere açık bir aday koleksiyondur. Daha sonraki dengeleme turlarında sayılar (ATK/DEF/AP) ayarlanabilir; mekanik iskelet sağlam tutulmuştur.

Koleksiyon tamamlanmıştır.
