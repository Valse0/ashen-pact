Ashen-Pact — Bağımsız 50 Kartlık Koleksiyon Tasarımı
Bu belge, iki oyunculu fantastik kart düellosu oyunu Ashen-Pact için güncellenmiş 3000 HP başlangıç canı, four 0–250 dice zar tabanlı Action Point (AP) ekonomisi ve 20 kartlık deste yapısına göre sıfırdan tasarlanmış, ⁠GEM-001⁠ ile ⁠GEM-050⁠ arasında numaralandırılmış tam 50 özgün karttan oluşan eksiksiz koleksiyon tasarımını (⁠50_CARDS.md⁠) sunmaktadır. Koleksiyon; 23 Monster, 11 Spell, 7 Trap ve 9 Relic kartından oluşmakta olup beş ana arketip (Pyreborn, Aegis Citadel, Ashen Crypt, Chronoweave, Veilthorn) ile bunları birbirine bağlayan ikincil tematik etiketler (Dragons, Warriors, Sacred Order, Undead, Celestial, Alchemy, Shadow, Curses) etrafında yapılandırılmıştır. Tüm kartların temel AP maliyetleri 3 ile 600 AP aralığında, yaratıkların ATK ve DEF istatistikleri ise 400 ile 2500 aralığında dengelenmiştir.
3000 HP ölçeği, 4000 LP ile oynanan Speed Duel ve Duel Links formatlarına ilişkin strateji analizlerinde de gözlemlendiği üzere agresif saldırıları ve doğrudan can hasarını (burn) hızla belirleyici kılar. Bu nedenle koleksiyon, tek turda 3000 HP'yi sıfırlayabilecek kontrolsüz komboları (OTK) ve Yu-Gi-Oh benzeri oyunlarda avantaj patlamasına yol açtığı topluluk tartışmalarında vurgulanan "tur başına bir kez" (HOPT) kısıtı eksikliklerini önleyecek biçimde tasarlanmıştır. Aynı zamanda 20 kartlık ince destelerde Ritual ve Fusion gibi çok parçalı çağırma yöntemlerinin "ölü çekim" (dead draw) yüzünden tıkanmasını engellemek için arama, esnek çağırma alanı ve mezarlık geri dönüşüm mekanikleri doğrudan kart metinlerine yerleştirilmiştir. [1][2][3][4][5]
Temel kurallarda yer almayan ancak kart metinlerinin çalışabilmesi için zorunlu olan alan ve zamanlama boşlukları (örneğin Fusion yaratıkların 20 kartlık destede mi yoksa ayrı bir alanda mı duracağı, Quick Relic aktivasyon penceresi ve Tribute Summon'ın Normal Summon hakkını kullanıp kullanmadığı) son bölümde açıkça varsayım olarak tanımlanmıştır. Aşağıdaki yedi bölüm, koleksiyonun tasarım metodolojisinden tek tek 50 kartın tam şablonlarına ve denge analizine kadar tüm yapıyı kapsamlı biçimde sunmaktadır.
1. Tasarım Yaklaşımı
Koleksiyonun tasarım felsefesi üç temel matematiksel sütun üzerine kuruludur: four 0–250 dice/1500 AP ekonomisi, 20 kartlık hipergeometrik deste tutarlılığı ve 3000 HP savaş ölçeği. Oyuncu her tur başında her biri 0–250 arasında sonuç veren dört zar zarı atar; bu zarın beklenen ortalaması 500, standart sapması ise 11.54'tür. Oyuncunun düello başına bir kez sahip olduğu yeniden atış (reroll) hakkı, 20 veya daha düşük sonuçlarda kullanıldığında tek turluk beklenen AP kazancını 25.50'ye (+125 AP) çıkarır. İlk turda 375 AP veya daha düşük zar atma olasılığı %37.5 iken yeniden atışla %14.06'ya düşer; 625 AP maliyetli bir hamleyi ilk turda karşılama olasılığı ise yeniden atışsız %40.0, yeniden atışla %64.0 düzeyindedir. İki tur boyunca hiç AP harcamadan biriktirme senaryosunda dahi toplam AP'nin 50 ve üzerine çıkma olasılığı %31.0'da kalmaktadır. Bu veriler ışığında, erken oyun kartları 3–250 AP bandında (38 kart) yoğunlaştırılmış, 16–600 AP bandındaki üst düzey tehditler (8 kart) ise ya birikmiş AP gerektirecek ya da düşük maliyetli büyü ve tuzaklarla desteklenecek biçimde ölçeklendirilmiştir.
İkinci sütun olan 20 kartlık deste dinamiği, hem açılış tutarlılığını hem de kart kaybı riskini belirler. 20 kartlık bir destede ilk oyuncunun 5 kartlık başlangıç elinde tek kopyalık bir kartı görme olasılığı %25.0, iki kopyada %44.7, üç kopyada %60.1'dir; ikinci oyuncunun ilk tur çekimiyle oluşan 6 kartlık elinde bu oranlar sırasıyla %30.0, %52.1 ve %68.1'e yükselir. Buna karşın, A ve B gibi iki farklı parçayı aynı anda açılış elinde bulma olasılığı üçer kopyada bile ilk elde %33.3, ikinci oyuncuda %43.8 ile sınırlıdır. 20 kartlık formatlara dair oyuncu ve strateji analizleri, tek başına iş görmeyen ölü çekimlerin ve özellikle ikinci gitmeye uygun olmayan durumsal tek kopya kartların deste tutarlılığını bozarak maçların yaklaşık %10'unu daha deste kurma aşamasında kaybettirebildiğini belirtmektedir. Bu nedenle koleksiyondaki Fusion ve Ritual hatları (⁠GEM-006⁠, ⁠GEM-016⁠, ⁠GEM-027⁠, ⁠GEM-036⁠) ya büyü gerektirmeyen Contact Fusion mekaniğiyle, ya mezardan çağırma esnekliğiyle ya da hedef bulunamadığında deste karıştırma veya arama seçeneği sunan ikili efektlerle tasarlanmıştır. Ek kart çekimi olmadan ilk oyuncunun 16. turda, ikinci oyuncunun 15. turda destesi tükeneceği için mezarlık odaklı Ashen Crypt arketipine kartları destenin altına döndürme (⁠GEM-024⁠, ⁠GEM-026⁠) güvencesi eklenmiştir. [1][2][3][4][5]
Üçüncü sütun olan 3000 HP savaş ölçeği, yaratık istatistiklerinin ve doğrudan can etkilerinin agresif ama tek taraflı olmayan bir tempo üretmesini gerektirir. 3000 HP'nin %5'i 150 HP, %10'u 300 HP, %15'i 450 HP ve %20'si 600 HP'ye karşılık gelir. Doğrudan saldırı hasarı erken oyunda 600–1150 ATK, orta oyunda 1200–1850 ATK ve geç oyunda 1950–2500 ATK bandında tutulmuş; böylece ortalama bir düellonun 4 ila 7 tur arasında sonuçlanması hedeflenmiştir. Ayrıca, kart oyunu tasarım tartışmalarında oyuncuların en çok şikâyet ettiği sonsuz döngülerin oyunu kilitlemesini veya beraberliğe zorlamasını önlemek amacıyla kaynak üreten, mezarlıktan çağıran ve ekstra saldırı sağlayan her karta kesin "tur başına bir kez" veya "düello başına bir kez" sınırları ile net AP bedelleri tanımlanmıştır. [1][2][3][4][5]
2. 50 Kartın Türlere, Nadirliğe ve Kaynak Eğrisine Göre Dağılımı
Koleksiyonun 50 kartlık bütünü; oynanabilir 20 kartlık deste oranları (örneğin bir destede yaklaşık 10–13 yaratık ve 4–7 büyü/tuzak/Relic dengesi öneren topluluk yaklaşımları) gözetilerek yapılandırılmıştır. Tüm türler, nadirlik sınıfları, çağırma yöntemleri ve AP eğrisi aşağıda özetlenmiştir. [1][2][3][4][5]
Dağılım Boyutu
Kategori
Kart Sayısı
Koleksiyon Oranı
Tasarım Gerekçesi
Kart Türü
Monster
23
%46.0
Beş arketip için erken/orta/geç oyun savaş omurgası
Kart Türü
Spell
11
%22.0
Çağırma ritüelleri, tempo, arama ve sürekli alan baskısı
Kart Türü
Relic
9
%18.0
Ekipman, zar manipülasyonu ve kalıcı kaynak motorları
Kart Türü
Trap
7
%14.0
Savaş müdahalesi, konum kontrolü ve büyü/efekt engelleme
Nadirlik
Common
18
%36.0
Temel arketip başlatıcıları ve düşük maliyetli esnek araçlar
Nadirlik
Rare
16
%32.0
Arketip motorları, özel çağırmalar ve sinerji kilit taşları
Nadirlik
Epic
11
%22.0
Yüksek etkili taktiksel Relic'ler, tuzaklar ve Tribute boss'lar
Nadirlik
Legendary
5
%10.0
Arketip liderleri (4 boss yaratık ve 1 kader Relic'i)
Çağırma Yöntemi
Normal Summon
11
%47.8 (Yaratık)
4–250 AP aralığında güvenilir erken oyun kurulumu
Çağırma Yöntemi
Special Summon
4
%17.4 (Yaratık)
Koşula bağlı 11–325 AP tempo genişlemesi
Çağırma Yöntemi
Tribute Summon
4
%17.4 (Yaratık)
16–475 AP orta/geç oyun saha kırıcıları
Çağırma Yöntemi
Fusion Summon
2
%8.7 (Yaratık)
Büyülü Fusion (Vaelgor) ve Contact Fusion (Seraphina)
Çağırma Yöntemi
Ritual Summon
2
%8.7 (Yaratık)
Esnek Ritual yapıları (Morath ve Aurelia)

AP maliyet dağılımı incelendiğinde, 1–125 AP bandında 16 kart, 6–250 AP bandında 22 kart, 11–375 AP bandında 4 kart, 16–500 AP bandında 4 kart ve 21–650 AP bandında 4 kart yer almaktadır. Bu dağılım, düşük bir four 0–250 dice zarında dahi (örneğin 8–300 AP) oyuncunun en az bir anlamlı hamle yapabilmesini garanti ederken, yüksek maliyetli boss yaratıkların tek turda kolayca istiflenmesini engeller.
Arketip
Toplam Kart
Monster
Spell
Trap
Relic
Ana Strateji Kimliği
Pyreborn
11
5
3
1
2
Yüksek ATK, doğrudan can hasarı (burn) ve fedakarlık
Aegis Citadel
10
5
2
1
2
Yüksek DEF, pozisyon değişimi, karşı hasar ve iyileşme
Ashen Crypt
10
5
2
1
2
Kendi destesini öğütme, mezarlık geri dönüşümü ve yıpratma
Chronoweave
10
4
3
1
2
four 0–250 dice zar kontrolü, AP depolama ve deste üstü manipülasyonu
Veilthorn
9
4
1
3
1
Tuzak kontrolü, rakip AP/ATK düşürme ve lanetli Relic

3. Arketiplerin Kısa Açıklamaları
Pyreborn (11 kart), ateş ve ejderha temalı agresif bir saldırı (aggro/burn) arketipidir. Güçlü yönü düşük ve orta maliyetli yaratıklarla hızlı HP baskısı kurması, savaş dışı küçük hasarlarla rakibi menzile sokması ve ⁠GEM-006⁠ aracılığıyla 2500 ATK'lı ⁠GEM-005⁠ yaratığına ulaşabilmesidir. Zayıf yönü ise savunma değerlerinin düşük olması (400–800 DEF aralığı) ve el ile saha kaynaklarını hızla tüketmesidir.
Aegis Citadel (10 kart), kutsal düzen ve zırhlı savaşçılar etrafında kurulu savunma ve karşı saldırı arketipidir. Ashen-Pact savaş kuralı gereği saldıran yaratığın ATK değeri savunanın DEF değerinden düşük olduğunda saldıran yaratık yok edilip sahibi fark kadar HP kaybettiği için, yüksek DEF değerleri (950–2500 DEF) doğrudan öldürücü bir kalkana dönüşür. Güçlü yönü dayanıklılık, can yenileme ve ⁠GEM-016⁠ Contact Fusion çıkışıdır; zayıf yönü ise savaş dışı doğrudan yok etme etkilerine karşı yavaş kalması ve yüksek AP bakım gereksinimidir.
Ashen Crypt (10 kart), ölümsüzler ve ruhlar üzerine kurulu mezarlık (Graveyard) tabanlı yıpratma ve Ritual arketipidir. Kartlarını bilerek mezarlığa göndererek (⁠GEM-022⁠, ⁠GEM-023⁠) hem stat artışı elde eder hem de ⁠GEM-028⁠ ve ⁠GEM-026⁠ gibi canlandırma/Ritual hedeflerini hazırlar. Güçlü yönü uzun süreli kaynak dayanıklılığı ve 20 kartlık destede tükenmeyi önleyen geri döndürme döngüsüdür; zayıf yönü ise erken oyunda mezarlık dolmadan yavaş başlaması ve yoğun AP harcamasıdır.
Chronoweave (10 kart), simya ve göksel kehanet temalı AP ekonomisi ve deste kontrol arketipidir. Ashen-Pact'in özgün four 0–250 dice zar ve 1500 AP sınır mekanikleriyle doğrudan etkileşime girerek düşük zarları telafi eder (⁠GEM-033⁠), fazla AP'yi depolar (⁠GEM-038⁠) ve rakibin zarını bozar (⁠GEM-040⁠). Güçlü yönü tutarlılık ve kaynak avantajıdır; zayıf yönü ise doğrudan yaratık yok etme araçlarının azlığı ve saldırı gücünün diğer arketiplere kıyasla orta seviyede kalmasıdır.
Veilthorn (9 kart), gölge, lanet ve dikenli doğa temalı kontrol ve bozma (disruption) arketipidir. Rakibin AP rezervini eritir (⁠GEM-042⁠), yaratıklarını zayıflatıp saldırılarını ek AP vergisine bağlar (⁠GEM-047⁠) ve rakip yaratığa takılabilen lanetli Equipment Relic (⁠GEM-049⁠) ile cezalandırır. Güçlü yönü rakibin oyun planını kilitlemesi ve ⁠GEM-048⁠ ile sürpriz tepki verebilmesidir; zayıf yönü ise yaratık sayısının azlığı nedeniyle kendi tahtası boş kaldığında savunmasız kalabilmesidir.
Ek olarak, kartların taşıdığı ikincil arketip etiketleri (⁠Dragons⁠, ⁠Warriors⁠, ⁠Sacred Order⁠, ⁠Alchemy⁠, ⁠Celestial⁠, ⁠Shadow⁠, ⁠Spirits⁠, ⁠Graveyard⁠, ⁠Curses⁠) karma deste kurulumlarına izin verir. Örneğin ⁠GEM-010⁠ hem Pyreborn hem de Aegis Citadel savaşçılarınca kuşanılabilirken, ⁠GEM-029⁠ Shadow etiketi üzerinden Veilthorn kontrol desteleriyle doğal uyum sağlar.
4. 50 Kartlık Koleksiyon (GEM-001 – GEM-050)
Aşağıda koleksiyonun tamamı zorunlu kart şablonuna uygun olarak, tür, arketip, nadirlik, AP maliyeti, istatistikler, çağırma koşulları, eksiksiz oyun metni, hikâye (Lore) ve tasarım notlarıyla birlikte yer almaktadır.
GEM-001 — Cinder Whelp
￼ Type: Monster
￼ Archetype: Pyreborn / Dragons
￼ Rarity: Common
￼ AP Cost: 2500 AP (Summon), 75 AP (Effect)
￼ ATK / DEF: 700 / 400
￼ Summon Method: Normal Summon
￼ Summon Requirements: Main Phase 1 veya 2 sırasında 100 AP ödeyerek elden Normal Summon yapılır (tur başına 1 Normal Summon sınırına dahildir).
￼ Effect: Tur başına bir kez, Main Phase 1 veya 2 sırasında 75 AP ödeyip sahadaki bu açık kartı feda ederek (Graveyard'a göndererek) aktive edilebilir: Rakibine 250 HP doğrudan hasar ver. Eğer sahada başka bir "Pyreborn" yaratığın varsa 1 kart çek (el kapasitesi olan 7 kartı aşamaz). Kullanım sonrası bu kart Graveyard'a gider.
￼ Lore: Közden doğan en küçük ejderha bile alevini tüketirken çevresini küle boğar.
￼ Design Notes: Erken oyunda %92.5 (reroll ile %99.4) erişilebilirlik sunan açılış kartıdır. Tek başına sadece 250 HP hasar verip kart kaybeder; ancak başka bir Pyreborn yaratığıyla birlikte kart değişimi sağlayarak Fusion malzemesi hazırlığına hız kazandırır.
GEM-002 — Emberscale Lancer
￼ Type: Monster
￼ Archetype: Pyreborn / Warriors
￼ Rarity: Common
￼ AP Cost: 5000 AP
￼ ATK / DEF: 1150 / 600
￼ Summon Method: Normal Summon
￼ Summon Requirements: Main Phase 1 veya 2 sırasında 200 AP ödeyerek elden Normal Summon yapılır.
￼ Effect: Bu kart Normal Summon ile çağrıldığı tur, rakibinin sahasında Defense Position konumunda bir yaratık varsa bu kart End Phase'e kadar +300 ATK kazanır. Bu kart savaşta bir rakip yaratığı yok ettiğinde rakibine 150 HP ek hasar ver (tur başına bir kez).
￼ Lore: Kızgın pullardan dövülmüş mızrağı, en kalın kalkanların ardındaki eti bile dağlar.
￼ Design Notes: Pyreborn'un temel 1150 ATK'lık ön saflar savaşçısıdır. Ashen-Pact savaş kuralında Defense Position yaratığa karşı fazla ATK zaten HP farkı hasarı verdiğinden, +300 ATK bonusu onu 1450 ATK seviyesine çıkararak Aegis Citadel'in orta duvarlarını delmek için tasarlanmıştır.
GEM-003 — Ashwing Drake
GEM-004 — Ignis Marauder
￼ Type: Monster
￼ Archetype: Pyreborn / Dragons
￼ Rarity: Rare
￼ AP Cost: 10000 AP (Summon), 150 AP (Effect)
￼ ATK / DEF: 1850 / 800
￼ Summon Method: Tribute Summon
￼ Summon Requirements: Sahandaki 1 yaratığı feda edip (Graveyard'a gönderip) 400 AP ödeyerek Normal Summon hakkınla Tribute Summon yapabilirsin (tur başına 1 Normal Summon ve 2 çağırma sınırına dahildir).
￼ Effect: Tur başına bir kez, Main Phase 1 sırasında 150 AP ödeyerek aktive edilebilir: Rakibinin sahasındaki DEF değeri 1200 veya daha düşük olan 1 açık yaratığı hedefle, onu yok et (Graveyard'a gönder) ve rakibine 200 HP hasar ver. Bu efekti aktive ettiğin tur bu kart doğrudan saldırı (direct attack) yapamaz.
￼ Lore: Zayıf savunmaları bir nefesle kül eder, fakat ateşini boşaltınca yeniden soluklanması gerekir.
￼ Design Notes: Toplam 550 AP yatırım (16 Summon + 6 Effect) ve 1 feda karşılığında tekli yaratık temizliği sunar. Doğrudan saldırı kısıtı, saha temizleyip aynı anda 1850+200 = 2050 HP vurmasını engelleyen kritik denge frenidir.
GEM-005 — Vaelgor, Sovereign of Cinders
￼ Type: Monster
￼ Archetype: Pyreborn / Dragons
￼ Rarity: Legendary
￼ AP Cost: 13750 AP (Summon), 200 AP (Effect)
￼ ATK / DEF: 2500 / 1500
￼ Summon Method: Fusion Summon
￼ Summon Requirements: Yalnızca "Molten Confluence" (⁠GEM-006⁠) büyüsü aktive edilerek, elinden veya sahandan en az 1 "Dragons" yaratığı içeren 2 "Pyreborn" yaratığını malzeme olarak Graveyard'a gönderip 550 AP ödenerek elden veya desteden Fusion Summon ile çağrılabilir (tur başına 2 çağırma sınırına dahildir).
￼ Effect: Tur başına bir kez, Main Phase 1 sırasında 200 AP ödeyip elinden veya sahandan 1 "Pyreborn" kartını Graveyard'a göndererek aktive edilebilir: Rakibine 450 HP hasar ver ve bu kart End Phase'e kadar +300 ATK kazanır (2800 ATK). Bu kart savaşta bir yaratığı yok ettiğinde rakibine 200 HP ek hasar ver.
￼ Lore: Tahtı yanmış kemiklerden, tacı sönmeyen korlardan örülmüş kadim kül hükümdarı.
￼ Design Notes: Koleksiyonun en yüksek ATK değerine (2500) sahip lider yaratığıdır. Toplam kurulum maliyeti büyü dahil 650 AP ve 2 malzeme olduğu için genellikle iki turluk AP birikimi veya güçlü bir four 0–250 dice atışı gerektirir. Çoklu yıkım yerine tek hedefli yüksek baskı üretir.
GEM-006 — Molten Confluence
GEM-007 — Scorched Earth Pact
￼ Type: Spell
￼ Archetype: Pyreborn
￼ Rarity: Rare
￼ AP Cost: 4255 AP (Activation), 75 AP (Upkeep)
￼ Classification: Continuous
￼ Effect: Aktivasyon Zamanı: Main Phase 1 veya 2. Sahadaki Spell / Trap / Relic Zone alanlarından 1 tanesini işgal eder ve sahada kalır. Bakım Maliyeti (Upkeep Phase): Her tur kendi Upkeep Phase aşamanda 75 AP öde veya bu kartı yok et (Graveyard'a gönder). Hedef: Sahandaki tüm açık "Pyreborn" yaratıklar. Etki: Sahandaki açık tüm "Pyreborn" yaratıklar yalnızca kendi Battle Phase aşamanda +200 ATK kazanır. Ayrıca tur başına bir kez, kendi "Pyreborn" yaratıklarından biri savaşta veya kart efektiyle yok edilip Graveyard'a gönderildiğinde rakibine 250 HP hasar ver. Etki Süresi: Sahada kaldığı ve bakım maliyeti ödendiği sürece sürekli. Kullanım Sonrası: Yok edildiğinde Graveyard'a gider.
￼ Lore: Yakılan her karış toprak, düşmanın nefesini biraz daha kısan bir yemindir.
￼ Design Notes: Pyreborn saldırılarını agresif biçimde desteklerken yalnızca kendi Battle Phase'inde ATK vererek savunmada dayanıklılık kazandırmaz ve 75 AP bakım bedeliyle oyuncuyu AP baskısı altında tutar.
GEM-008 — Kindle the Pyre
￼ Type: Spell
￼ Archetype: Pyreborn
￼ Rarity: Common
￼ AP Cost: 2500 AP
￼ Classification: Normal
￼ Effect: Aktivasyon Zamanı: Main Phase 1 veya 2 (tur başına bir kez). Hedef: Elindeki veya destendeki 1 "Pyreborn" kartı. Etki: 100 AP öde, seçilen "Pyreborn" kartını Graveyard'a gönder (desteden seçtiysen desteni karıştır) ve rakibine 150 HP hasar ver; eğer gönderilen kart bir Monster ise +75 AP kazan (maksimum 1500 AP sınırını aşamaz). Etki Süresi: Anlık. Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Küçük bir kıvılcım, doğru rüzgârla koca bir orduyu uyandırabilir.
￼ Design Notes: Net maliyeti yaratık gönderildiğinde yalnızca 25 AP'ye inen bu kart, ⁠GEM-003⁠ Special Summon koşulunu ve ⁠GEM-011⁠ mezarlık havuzunu ilk turdan hazırlamak için tasarlanmış verimli bir destek büyüsüdür.
GEM-009 — Backdraft Detonation
￼ Type: Trap
￼ Archetype: Pyreborn
￼ Rarity: Common
￼ AP Cost: 3005 AP
￼ Classification: Normal
￼ Trigger: Rakibin açık bir "Pyreborn" yaratığına saldırdığında veya senin "Pyreborn" yaratığın rakibin bir kart efektiyle yok edildiğinde.
￼ Effect: Aktivasyon Zamanı: Savaş ilanı anında veya yok edilme sonrasında (kurulduğu tur aktive edilemez). Hedef: Saldıran rakip yaratık (saldırı tetiklediyse) veya rakip oyuncu. Etki: 125 AP öde; saldırı tetiklediyse saldırıyı durdur ve saldıran yaratığı yok et (Graveyard'a gönder), ardından rakibine 300 HP hasar ver. Etki Süresi: Anlık. Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Alevin içine uzanan her el, geri çekilmeye fırsat bulamadan patlamayla karşılaşır.
￼ Design Notes: Pyreborn'un kırılgan savunmasını cezalandırıcı bir tepkiyle korur. Koşulu mutlaka sahada bir Pyreborn bulunmasına bağlı olduğu için boş sahada işlevsiz kalır.
GEM-010 — Sunfire Greatblade
GEM-011 — Brazier of Rekindling
￼ Type: Relic
￼ Archetype: Pyreborn
￼ Rarity: Epic
￼ AP Cost: 5505 AP (Activation), 150 AP (Effect)
￼ Classification: Continuous
￼ Effect: Aktivasyon Zamanı: Main Phase 1 veya 2 sırasında 225 AP ödenir; 1 Spell / Trap / Relic Zone işgal eder. Etki: Tur başına bir kez, Main Phase 1 sırasında Graveyard'ında en az 2 "Pyreborn" kartı varsa 150 AP ödeyerek Graveyard'ındaki 1 "Pyreborn" yaratığı eline alabilirsin (el sınırı 7 karttır). Bu açık Relic rakibin bir kart efektiyle yok edilirse rakibine 300 HP hasar ver. Kullanım Sonrası: Yok edildiğinde Graveyard'a gider.
￼ Lore: Sönen küller bu sunakta toplandıkça ejderhaların nefesi asla tamamen dinmez.
￼ Design Notes: Pyreborn'un kaynak tükenmesi zayıflığını telafi eden geç oyun motorudur. Her geri dönüşüm 150 AP gerektirdiği ve çağrılan yaratığın kendi AP maliyeti de ödeneceği için sonsuz geri çağırma döngüsü oluşturmaz.
GEM-012 — Bastion Squire
￼ Type: Monster
￼ Archetype: Aegis Citadel / Warriors
￼ Rarity: Common
￼ AP Cost: 2500 AP (Summon), 100 AP (Effect)
￼ ATK / DEF: 400 / 950
￼ Summon Method: Normal Summon
￼ Summon Requirements: Main Phase 1 veya 2 sırasında 100 AP ödeyerek elden Attack Position veya face-down Defense Position konumunda Normal Summon yapılabilir.
￼ Effect: Tur başına bir kez, Main Phase 1 veya 2 sırasında 100 AP ödeyerek aktive edilebilir: Bu kartın savaş pozisyonunu değiştir (Attack ile Defense arasında) ve sahandaki 1 açık "Aegis Citadel" yaratığına rakibinin bir sonraki End Phase'ine kadar +250 DEF ver.
￼ Lore: Kalesinin kapısında nöbet tutan en genç muhafız bile adımını geri atmaz.
￼ Design Notes: Aegis Citadel'in 100 AP'lik düşük maliyetli başlangıç kalkanıdır. 950 DEF değeri (kendi efektiyle 1200 DEF) erken oyun saldırılarını geri sektirip rakibe karşı hasar ödetir.
GEM-013 — Ironclad Phalanx
￼ Type: Monster
￼ Archetype: Aegis Citadel / Warriors
￼ Rarity: Common
￼ AP Cost: 5000 AP (Summon), 100 AP (Protection Effect)
￼ ATK / DEF: 700 / 1450
￼ Summon Method: Normal Summon
￼ Summon Requirements: Main Phase 1 veya 2 sırasında 200 AP ödeyerek elden Normal Summon yapılır.
￼ Effect: Bu kart açık Defense Position konumundayken, tur başına bir kez bir kart efektiyle yok edilmek üzereyse yok edilmesini engellemek için 100 AP ödeyebilirsin.
￼ Lore: Birbirine kenetlenen demir kalkanlar, büyü fırtınalarını bile duvara çarpıp dağıtır.
￼ Design Notes: 1450 DEF ile erken/orta oyunda normal çağrılan pek çok saldırgan yaratığı durdurur. Efekt koruması 100 AP istediği için bedelsiz ölümsüzlük sunmaz, oyuncuyu AP rezervi saklamaya zorlar.
GEM-014 — Dawnward Sentinel
￼ Type: Monster
￼ Archetype: Aegis Citadel / Sacred Order
￼ Rarity: Rare
￼ AP Cost: 6755 AP
￼ ATK / DEF: 950 / 1750
￼ Summon Method: Special Summon
￼ Summon Requirements: Sahanda açık Defense Position konumunda başka bir "Aegis Citadel" yaratığın varsa ve kendi HP değerin 2200 veya altındaysa (ya da rakibin senden daha fazla yaratık kontrol ediyorsa), Main Phase 1 veya 2 sırasında 275 AP ödeyerek elinden Defense Position konumunda Special Summon yapabilirsin (tur başına 2 çağırma sınırına dahildir).
￼ Effect: Bu şekilde Special Summon edildiğinde 250 HP kazanırsın. Bu kart açık Defense Position konumundayken, sahanda başka bir "Aegis Citadel" yaratığı olduğu sürece rakibinin 1300 ATK veya daha düşük saldırı gücüne sahip yaratıkları doğrudan saldırı yapamaz (ancak yaratıklara saldırabilir).
￼ Lore: Şafağın ilk ışığı surlara vurduğunda, yorgun savunmacıların saflarına yenilmez bir nöbetçi katılır.
￼ Design Notes: Agresif destelere karşı geri dönüş aracıdır. 250 HP iyileşme (3000 HP'nin %8.3'ü) ve 1750 DEF duvarı ile hayatta kalma süresi kazandırır, ancak yüksek ATK'lı tehditlere karşı tek başına kilit kurmaz.
GEM-015 — High Warden Solarius
￼ Type: Monster
￼ Archetype: Aegis Citadel / Sacred Order
￼ Rarity: Epic
￼ AP Cost: 11250 AP (Summon), 125 AP (Effect)
￼ ATK / DEF: 1550 / 2150
￼ Summon Method: Tribute Summon
￼ Summon Requirements: Sahandaki 1 yaratığı feda edip 450 AP ödeyerek Normal Summon hakkınla Tribute Summon yapabilirsin (tur başına 1 Normal Summon ve 2 çağırma sınırına dahildir).
￼ Effect: Tur başına bir kez, Main Phase 1 sırasında 125 AP ödeyerek aktive edilebilir: Sahadaki açık en fazla 2 yaratığı (bu kart dahil) Defense Position konumuna çevir; ayrıca kural istisnası olarak bu kart bu tur açık Defense Position konumundayken savaşta ATK yerine DEF değerini (2150) kullanarak saldırabilir.
￼ Lore: Yüce Muhafız için kalkanın kendisi en ağır savaş çekicidir.
￼ Design Notes: Savunma odaklı destenin oyunu kapatabilmesi için tasarlanmış kritik saldırı köprüsüdür. Rakibin yüksek ATK / düşük DEF saldırganlarını Defense konumuna çevirip 2150 DEF ile üstlerinden geçerek fark hasarı vurabilir.
GEM-016 — Aegis Seraphina, Sanctum Avatar
GEM-017 — Bulwark Formation
￼ Type: Spell
￼ Archetype: Aegis Citadel
￼ Rarity: Common
￼ AP Cost: 3005 AP
￼ Classification: Normal
￼ Effect: Aktivasyon Zamanı: Main Phase 1 veya 2. Hedef: Sahandaki açık tüm "Aegis Citadel" yaratıklar. Etki: 125 AP öde; sahandaki açık tüm "Aegis Citadel" yaratıklar rakibinin bir sonraki End Phase'ine kadar +400 DEF kazanır. Eğer şu anda Defense Position konumunda en az 2 yaratık kontrol ediyorsan 1 kart çek (el sınırı 7 karttır). Etki Süresi: Rakibin End Phase'ine kadar. Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Borazan tek bir nota çaldığında tüm tabur kalkanlarını birbirine kilitler.
￼ Design Notes: Savunma duvarını geçici olarak yükselterek rakibi saldırı hesaplarında tuzağa düşürür veya tahtan kuruluyken kart avantajı sağlar.
GEM-018 — Citadel's Decree
￼ Type: Spell
￼ Archetype: Aegis Citadel / Sacred Order
￼ Rarity: Rare
￼ AP Cost: 5000 AP (Activation), 75 AP (Upkeep)
￼ Classification: Continuous
￼ Effect: Aktivasyon Zamanı: Main Phase 1 veya 2 sırasında 200 AP ödenir; 1 Spell / Trap / Relic Zone işgal eder. Bakım Maliyeti (Upkeep Phase): Her tur 75 AP öde veya bu kartı yok et (Graveyard'a gönder). Hedef: Sahandaki açık "Aegis Citadel" yaratıklar ve saldıran rakip. Etki: Rakibinin Attack Position konumundaki bir yaratığı senin Defense Position konumundaki "Aegis Citadel" yaratığına saldırdığında savunan yaratığın DEF değeri saldıranın ATK değerinden yüksekse, normal savaş farkı hasarına ek olarak rakibine 200 HP ek hasar ver (tur başına en fazla iki kez tetiklenir). Etki Süresi: Sahada kaldığı ve bakım maliyeti ödendiği sürece sürekli. Kullanım Sonrası: Yok edildiğinde Graveyard'a gider.
￼ Lore: Sur kapısına saldıran her kılıç, kılıç sahibinin kendi zırhına geri döner.
￼ Design Notes: Aegis Citadel'in pasif savunma stratejisini aktif bir HP eritme motoruna dönüştürür. Tur başına 2 tetiklenme sınırı ve 75 AP bakım bedeliyle dengelenmiştir.
GEM-019 — Counter-Strike Rampart
￼ Type: Trap
￼ Archetype: Aegis Citadel
￼ Rarity: Rare
￼ AP Cost: 3750 AP
￼ Classification: Normal
￼ Trigger: Rakibinin bir yaratığı senin Defense Position konumundaki (açık veya face-down) bir yaratığına saldırdığında.
￼ Effect: Aktivasyon Zamanı: Saldırı beyan edildiğinde (kurulduğu tur aktive edilemez). Hedef: Saldırıya uğrayan savunma yaratığın ve saldıran yaratık. Etki: 150 AP öde; eğer hedefin face-down ise önce açılır, ardından hasar hesaplamasından önce Battle Phase sonuna kadar +550 DEF kazanır. Savaş sonunda senin yaratığın hayatta kalırsa saldıran rakip yaratığı Defense Position konumuna çevir. Etki Süresi: Battle Phase sonuna kadar (pozisyon değişimi kalıcıdır). Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Gizlenen mazgal kapağı açıldığında, hücum eden süvari kendini kalkan duvarının içinde bulur.
￼ Design Notes: Ashen-Pact savaş kuralıyla doğrudan sinerji kurarak sürpriz bir savunma sıçramasıyla saldırganı yok edip rakibe yüksek HP farkı hasarı ödetebilir.
GEM-020 — Oathkeeper's Tower Shield
GEM-021 — Sanctum Bell of Vigilance
￼ Type: Relic
￼ Archetype: Aegis Citadel / Sacred Order
￼ Rarity: Epic
￼ AP Cost: 3750 AP
￼ Classification: Quick
￼ Effect: Aktivasyon Zamanı: Quick Relic — kendi Main Phase/Battle Phase'inde elinden, ya da önceden Spell / Trap / Relic Zone alanına face-down yerleştirdiysen rakibinin turunda Battle Phase sırasında veya bir Trap/efekte tepki olarak aktive edilebilir. Etki: 150 AP öde ve birini seç: (A) Senin açık bir "Aegis Citadel" yaratığını hedefleyen bir Trap kartının veya efektinin aktivasyonunu engelle ve onu Graveyard'a gönder; VEYA (B) Rakibinin Battle Phase'inde sahandaki 1 açık yaratığını Defense Position konumuna çevir ve +200 HP kazan. Etki Süresi: Anlık. Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Çanın tek bir gümüş yankısı, karanlıktaki pusuyu dağıtıp safları yeniden toplar.
￼ Design Notes: Savunma destelerinin en büyük zayıflığı olan bozma tuzaklarına karşı tepki verirken, saldırı sonrası açıkta kalan bir yaratığı hızla Defense konumuna çekerek hayat kurtarır.
GEM-022 — Ossuary Thrall
￼ Type: Monster
￼ Archetype: Ashen Crypt / Undead
￼ Rarity: Common
￼ AP Cost: 2500 AP
￼ ATK / DEF: 650 / 700
￼ Summon Method: Normal Summon
￼ Summon Requirements: Main Phase 1 veya 2 sırasında 100 AP ödeyerek elden Normal Summon yapılır.
￼ Effect: Bu kart savaşta veya bir kart efektiyle yok edilip Graveyard'a gönderildiğinde, destenin en üstündeki 2 kartı Graveyard'a gönder (destende 2'den az kart varsa kalanını gönder).
￼ Lore: Çöken her kemik yığını, mezarlığın derinliklerinde uyuyan daha büyük gölgeleri uyandırır.
￼ Design Notes: 100 AP maliyetle hem feda/savunma gövdesi sağlar hem de Ashen Crypt'in mezarlık motorunu besler.
GEM-023 — Gravebound Reaper
￼ Type: Monster
￼ Archetype: Ashen Crypt / Undead
￼ Rarity: Common
￼ AP Cost: 5000 AP (Summon), 100 AP (Effect)
￼ ATK / DEF: 1100 / 850
￼ Summon Method: Normal Summon
￼ Summon Requirements: Main Phase 1 veya 2 sırasında 200 AP ödeyerek elden Normal Summon yapılır.
￼ Effect: Graveyard'ındaki her 2 "Ashen Crypt" kartı için bu kart +100 ATK kazanır (en fazla +500 ATK, yani 1600 ATK). Tur başına bir kez, Main Phase 1 sırasında 100 AP ödeyerek aktive edilebilir: Destenden 1 "Ashen Crypt" kartını seçip Graveyard'a gönder, ardından desteni karıştır.
￼ Lore: Tırpanı mezar taşlarına vurdukça kadim ölülerin gücü zırhına siner.
￼ Design Notes: Kontrollü mezarlık hazırlığı ile 1600 ATK'a kadar ölçeklenen temel savaşçıdır.
GEM-024 — Marrow Stitcher
￼ Type: Monster
￼ Archetype: Ashen Crypt / Spirits
￼ Rarity: Rare
￼ AP Cost: 5505 AP (Summon), 150 AP (Effect)
￼ ATK / DEF: 900 / 1100
￼ Summon Method: Normal Summon
￼ Summon Requirements: Main Phase 1 veya 2 sırasında 225 AP ödeyerek elden Normal Summon yapılır.
￼ Effect: Tur başına bir kez, Main Phase 1 sırasında 150 AP ödeyip Graveyard'ındaki 1 "Ashen Crypt" yaratığını destenin en altına döndürerek aktive edilebilir: Graveyard'ından ATK değeri 900 veya daha düşük 1 "Ashen Crypt" Normal Summon yaratığını Defense Position konumunda Special Summon yap (tur başına 2 çağırma sınırına dahildir).
￼ Lore: Parçalanmış kemikleri ipekten ruh iplikleriyle yeniden dikerek mezarlığı canlı tutar.
￼ Design Notes: 20 kartlık destede deste tükenmesini önleyen en önemli mekaniklerden biridir. Bir yaratığı desteye geri koyup başka bir zayıf yaratığı sahaya çağırarak Tributer veya Ritual malzemesi oluşturur.
GEM-025 — Dreadbone Lich
GEM-026 — Morath, the Ashen Necrolord
GEM-027 — Rite of the Hollow Grave
￼ Type: Spell
￼ Archetype: Ashen Crypt
￼ Rarity: Rare
￼ AP Cost: 2500 AP
￼ Classification: Normal
￼ Effect: Aktivasyon Zamanı: Main Phase 1. Hedef: Elindeki ve/veya sahandaki 2 yaratık (en az 1 tanesi "Ashen Crypt" olmalıdır) ile elindeki veya Graveyard'ındaki 1 "Ashen Crypt" Ritual yaratığı. Etki: 100 AP öde, 2 yaratığı feda et (Graveyard'a gönder) ve Ritual yaratığının AP çağırma maliyetini (Morath için 525 AP) ödeyerek onu Attack veya Defense Position konumunda Ritual Summon yap. Etki Süresi: Anlık. Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Boş mezara dökülen kan, yalnızca ölümü değil, ölünün efendisini de geri çağırır.
￼ Design Notes: Self-mill ile Graveyard'a düşmüş Morath'ı bile oyuna sokabildiği için Ashen Crypt stratejisinin tutarlılığını katlar.
GEM-028 — Exhume the Fallen
￼ Type: Spell
￼ Archetype: Ashen Crypt / Graveyard
￼ Rarity: Common
￼ AP Cost: 3750 AP
￼ Classification: Normal
￼ Effect: Aktivasyon Zamanı: Main Phase 1 veya 2 (tur başına bir kez). Hedef: Graveyard'ındaki 1 "Ashen Crypt" Normal Summon veya Tribute Summon yaratığı (Ritual ve Fusion yaratıkları hedefleyemez). Etki: 150 AP öde; hedef yaratığı sahana Defense Position konumunda Special Summon yap (tur başına 2 çağırma sınırına dahildir). Bu şekilde çağrılan yaratık bu tur saldıramaz. Etki Süresi: Kalıcı (çağırma sonrası saldırı kısıtı bu tur geçerlidir). Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Toprak ne kadar sıkı örtülürse örtülsün, çağrıldığında kemikler yeniden ayağa kalkar.
￼ Design Notes: Hemen saldırıya katılamasa da Tribute (⁠GEM-025⁠), Ritual (⁠GEM-026⁠) veya ⁠GEM-024⁠ motoru için düşük maliyetli gövde sağlar.
GEM-029 — Crypt Mist
￼ Type: Trap
￼ Archetype: Ashen Crypt / Shadow
￼ Rarity: Common
￼ AP Cost: 3005 AP
￼ Classification: Normal
￼ Trigger: Rakibinin bir yaratığı doğrudan saldırı veya senin "Ashen Crypt" yaratığına saldırı beyan ettiğinde.
￼ Effect: Aktivasyon Zamanı: Saldırı beyanında (kurulduğu tur aktive edilemez). Hedef: Saldıran rakip yaratık. Etki: 125 AP öde; saldıran yaratığın ATK değeri End Phase'e kadar 500 azalır. Ayrıca aktive ettiğin anda Graveyard'ında en az 4 "Ashen Crypt" kartı varsa, bu savaş çözüldükten sonra rakibinin Battle Phase aşaması hemen sona erer. Etki Süresi: End Phase'e kadar. Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Mezarlıktan yükselen buz gibi sis, kılıçları ağırlaştırır ve hücumu boğar.
￼ Design Notes: Erken oyunda tek bir savaşı lehe çevirirken, geç oyunda Graveyard dolu olduğunda tüm Battle Phase'i durdurarak hayatta kalma garantisi verir.
GEM-030 — Soul-Siphon Urn
￼ Type: Relic
￼ Archetype: Ashen Crypt / Graveyard
￼ Rarity: Epic
￼ AP Cost: 5000 AP (Activation), 50 AP (Upkeep)
￼ Classification: Continuous
￼ Effect: Aktivasyon Zamanı: Main Phase 1 veya 2 sırasında 200 AP ödenir; 1 Spell / Trap / Relic Zone işgal eder. Bakım Maliyeti (Upkeep Phase): Her tur 50 AP öde veya bu kartı yok et (Graveyard'a gönder). Etki: Tur başına bir kez, herhangi bir oyuncunun sahasından bir yaratık Graveyard'a gönderildiğinde 150 HP kazan ve +50 AP elde et (maksimum 1500 AP sınırını aşamaz). Kullanım Sonrası: Yok edildiğinde Graveyard'a gider.
￼ Lore: Her düşen askerin son nefesi bu toprak testinin içinde hafif bir ışıltıya dönüşür.
￼ Design Notes: Bakım maliyeti (50 AP) ile kazanımı (tur başına bir kez +50 AP ve 150 HP) birbirini dengeler; yaratık takası yapılan turlarda maliyeti sıfırlayıp uzun oyunda HP avantajı üretir.
GEM-031 — Ashen Phylactery
￼ Type: Relic
￼ Archetype: Ashen Crypt
￼ Rarity: Rare
￼ AP Cost: 2500 AP
￼ Classification: Normal
￼ Effect: Aktivasyon Zamanı: Main Phase 1 (tur başına bir kez). Hedef: Destendeki veya Graveyard'ındaki 1 "Ashen Crypt" Ritual yaratığı veya 1 "Rite of the Hollow Grave" (⁠GEM-027⁠). Etki: 100 AP öde; hedef kartı eline al (desteden aldıysan desteni karıştır). Ek Kural İstisnası: Bu tur yalnızca "Ashen Crypt" yaratıkları için toplam tur başına yaratık çağırma sınırın +1 artar (2 yerine 3 olur; bu istisna tur başına en fazla bir kez uygulanabilir). Etki Süresi: Anlık (çağırma sınırı artışı bu End Phase'e kadar sürer). Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Çatlak filakteri açıldığında hem kayıp yazıt ortaya çıkar hem de mezar kapısı bir ruh için daha aralanır.
￼ Design Notes: Ritual tutarlılığını %25–30 bandından yüksek seviyelere taşırken koleksiyonda tur başına çağırma sınırını aşabilen tek kontrollü istisnadır.
GEM-032 — Flux Apprentice
￼ Type: Monster
￼ Archetype: Chronoweave / Alchemy
￼ Rarity: Common
￼ AP Cost: 2500 AP
￼ ATK / DEF: 600 / 800
￼ Summon Method: Normal Summon
￼ Summon Requirements: Main Phase 1 veya 2 sırasında 100 AP ödeyerek elden Normal Summon yapılır.
￼ Effect: Bu kart Normal Summon ile çağrıldığında +100 AP kazan (1500 AP sınırını aşamaz; tur başına bir kez) ve destenin en üstündeki 2 karta bakıp onları istediğin sırayla destenin en üstüne geri koy.
￼ Lore: Akışa dokunmayı öğrenen çırak, harcadığı tüm enerjiyi saniyeler içinde zamanın kıvrımından geri çeker.
￼ Design Notes: Çağırma maliyetini efekt yoluyla iade ederek net 0 AP'ye inen bir açılış ünitesidir. Zayıf istatistikleri (600/800) nedeniyle savaşta kırılgan olsa da destenin üstünü düzenleyerek sonraki çekimi güvenceye alır.
GEM-033 — Aether Golem
￼ Type: Monster
￼ Archetype: Chronoweave / Constructs
￼ Rarity: Common
￼ AP Cost: 6250 AP
￼ ATK / DEF: 1150 / 1300
￼ Summon Method: Normal Summon
￼ Summon Requirements: Main Phase 1 veya 2 sırasında 250 AP ödeyerek elden Normal Summon yapılır.
￼ Effect: Bu kart kendi AP Phase aşamanda sahanda açık duruyorsa ve four 0–250 dice zar atış sonucun 10 veya daha düşük gelirse (yeniden atış öncesi veya sonrası nihai sonuç olarak), tur başına bir kez +125 AP ek bonus kazan.
￼ Lore: Zaman düzensiz aktığında bu eter devi çatlakları kendi çekirdeğiyle mühürler.
￼ Design Notes: four 0–250 dice sisteminde %25 olasılıkla gerçekleşen düşük zar riskine karşı sigorta görevi görür ve 1300 DEF ile sağlam bir orta saha gövdesi sunar.
GEM-034 — Starlight Conduit
￼ Type: Monster
￼ Archetype: Chronoweave / Celestial
￼ Rarity: Rare
￼ AP Cost: 7500 AP (Summon), 100 AP (Effect)
￼ ATK / DEF: 1250 / 1400
￼ Summon Method: Special Summon
￼ Summon Requirements: Sahanda başka bir açık "Chronoweave" kartın varsa, Main Phase 1 veya 2 sırasında 300 AP ödeyerek elinden Special Summon ile çağrılabilir (tur başına 2 çağırma sınırına dahildir).
￼ Effect: Tur başına bir kez, Main Phase 1 veya 2 sırasında 100 AP ödeyerek aktive edilebilir: 1 kart çek, ardından elinden seçtiğin 1 kartı destenin en altına koy.
￼ Lore: Yıldız ışığını yalnızca toplamaz; gereksiz anıları geleceğe erteleyip en parlak anı şimdiki zamana çeker.
￼ Design Notes: Kart sayısını artırmadan el kalitesini iyileştirir ve 20 kartlık destede elde kalmış Ritual malzemelerini veya gereksiz parçaları aşağı atar.
GEM-035 — Aurelia, Oracle of the Astrolabe
￼ Type: Monster
￼ Archetype: Chronoweave / Celestial
￼ Rarity: Legendary
￼ AP Cost: 13005 AP (Summon), 150 AP (Effect), 200 AP (Negate)
￼ ATK / DEF: 2200 / 2100
￼ Summon Method: Ritual Summon
￼ Summon Requirements: Yalnızca "Codex of Celestial Alignment" (⁠GEM-036⁠) büyüsü aktive edilerek, toplam AP çağırma maliyeti en az 350 AP olan yaratıkları elinden ve/veya sahandan feda edip 525 AP ödenerek elinden Ritual Summon yapılabilir (tur başına 2 çağırma sınırına dahildir).
￼ Effect: Tur başına bir kez, Main Phase 1 sırasında 150 AP ödeyerek aktive edilebilir: Destenin en üstündeki 3 karta bak, 1 tanesini eline al (el sınırı 7 karttır), kalanları istediğin sırayla destenin üstüne veya altına yerleştir. Ayrıca düello başına bir kez, rakibin bir Trap kartı aktive ettiğinde 200 AP ödeyerek o Trap'in aktivasyonunu engelleyip Graveyard'a gönderebilirsin.
￼ Lore: Kırk yıldızın kesişimini gören kâhin, pusuların henüz kurulmadan dağılacağını bilir.
￼ Design Notes: Hem 2200/2100 dengeli istatistiklere sahip bir boss hem de tek kullanımlık Trap engelleme güvencesidir. Feda koşulunda toplam Summon AP maliyeti ≥ 14 şartı (⁠GEM-033⁠ + ⁠GEM-032⁠ gibi) Chronoweave'in yüksek/orta maliyetli yapısıyla örtüşür.
GEM-036 — Codex of Celestial Alignment
￼ Type: Spell
￼ Archetype: Chronoweave / Celestial
￼ Rarity: Rare
￼ AP Cost: 2500 AP
￼ Classification: Normal
￼ Effect: Aktivasyon Zamanı: Main Phase 1. Hedef: (A) seçeneğinde elindeki ve/veya sahandaki feda edilecek yaratıklar ile elindeki "Aurelia, Oracle of the Astrolabe" (⁠GEM-035⁠); (B) seçeneğinde destenin en üstündeki 4 kart. Etki: 100 AP öde ve iki seçenekten birini uygula: (A) Elinden ve/veya sahandan toplam Summon AP maliyeti en az 350 AP olan yaratıkları feda et ve 525 AP ödeyerek elindeki "Aurelia, Oracle of the Astrolabe" kartını Ritual Summon yap; VEYA (B) Elinde Aurelia yoksa destenin en üstündeki 4 kartı aç, içlerinden 1 "Chronoweave" Ritual yaratığı veya 1 "Chronoweave" Spell kartını eline al (el sınırı 7) ve kalanları destenin en altına koy. Etki Süresi: Anlık. Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Kitabın sayfaları ya büyük yıldızın inişini mühürler ya da arayan göze yolu gösterir.
￼ Design Notes: Tek başına çekildiğinde eldeki "ölü kart" sorununu tamamen ortadan kaldıran çift modlu Ritual büyüsüdür.
GEM-037 — Alchemical Transmutation
GEM-038 — Distilled Aether
￼ Type: Spell
￼ Archetype: Chronoweave / Alchemy
￼ Rarity: Epic
￼ AP Cost: 4255 AP
￼ Classification: Continuous
￼ Effect: Aktivasyon Zamanı: Main Phase 1 veya 2 sırasında 175 AP ödenir; 1 Spell / Trap / Relic Zone işgal eder. Hedef: Oyuncunun AP rezervi. Etki: Kendi AP Phase aşamanda four 0–250 dice zarın ve mevcut AP rezervinin toplamı 1500 AP sınırını aştığında, taşan miktarın en fazla 250 AP'lik kısmı kaybolmak yerine bu kartın üzerinde "Aether Charge" olarak depolanır (bu kart üzerinde aynı anda en fazla 300 AP birikebilir). Tur başına bir kez, Main Phase 1 veya 2 sırasında bu kartın üzerindeki tüm veya bir kısım AP'yi kendi AP rezervine aktarabilirsin (1500 AP sınırını aşamaz). Etki Süresi: Sahada kaldığı sürece sürekli. Kullanım Sonrası: Yok edildiğinde üzerindeki AP silinir ve kart Graveyard'a gider.
￼ Lore: Taşan eter şişelenmezse buharlaşır; şişelenirse en karanlık turun kurtarıcısı olur.
￼ Design Notes: 1500 AP tavanı nedeniyle boşa gidecek yüksek zarları kurtaran, ancak doğrudan sınırsız AP üretmeyen zarif bir rezerv yönetimi aracıdır.
GEM-039 — Temporal Paradox
￼ Type: Trap
￼ Archetype: Chronoweave
￼ Rarity: Epic
￼ AP Cost: 5000 AP
￼ Classification: Normal
￼ Trigger: Rakibin bir saldırı beyan ettiğinde veya bir Spell/Trap efekti aktive ettiğinde, senin rezervinde aktivasyon bedeli ödendikten sonra en az 250 AP kalabiliyorsa (aktivasyon öncesi en az 450 AP).
￼ Effect: Aktivasyon Zamanı: Tepki penceresinde (kurulduğu tur aktive edilemez). Hedef: Tetikleyen rakip saldırısı veya Spell/Trap kartı ile rakibin bir sonraki AP Phase aşaması. Etki: 200 AP öde; o saldırıyı veya Spell/Trap efektini engelle (Spell/Trap ise Graveyard'a gönder). Ek olarak, rakibinin bir sonraki AP Phase aşamasında atacağı dört zarın toplamı 200 AP azalır (toplam 0'ın altına inemez). Etki Süresi: Bir sonraki rakip AP Phase'ine kadar. Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Zaman çizgisi büküldüğünde hamle hiç yapılmamış sayılır, ama bedeli ertesi sabah ödenir.
￼ Design Notes: Hem bir hamleyi durdurur hem de rakibin sıradaki ekonomisini 200 AP kırpar. Çalışabilmesi için aktivasyon sonrası en az 250 AP rezerv şartı taşıdığından oyuncuyu tüm AP'sini turunda harcamamaya iter.
GEM-040 — Hourglass of Borrowed Fate
￼ Type: Relic
￼ Archetype: Chronoweave / Celestial
￼ Rarity: Legendary
￼ AP Cost: 3005 AP
￼ Classification: Quick
￼ Effect: Aktivasyon Zamanı: Quick Relic — kendi AP Phase aşamanda four 0–250 dice zarını attıktan hemen sonra elinden, veya önceden Spell / Trap / Relic Zone alanına face-down yerleştirdiysen rakibinin AP Phase aşamasında rakip four 0–250 dice zarını attıktan hemen sonra (tur başına en fazla bir kez) aktive edilebilir. Etki: 125 AP öde; aktif oyuncunun dört zarından birini seçip yeniden attır; yeni sonuç kabul edilir ve o oyuncu yeni sonucu kabul etmek zorundadır (bu efekt oyuncunun düello başına bir kez olan kişisel yeniden atış hakkını tüketmez; ancak kişisel yeniden atış hakkı daha önce kullanıldıysa bile tetiklenebilir). Etki Süresi: Anlık. Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Kum saati ters çevrildiğinde kader kendi sözünden döner; ne şanslı ne de talihsiz olan güvende kalır.
￼ Design Notes: four 0–250 dice sistemine doğrudan temas eden ikonik Legendary Relic'tir. Rakibin 38–40 gibi yıkıcı bir zarını bozabileceği gibi, kendi düşük zarını da ikinci bir şansla kurtarabilir. Tek kullanımlık olması nedeniyle oyunu tek başına kilitlemez.
GEM-041 — Astrolabe of the Fortieth Star
￼ Type: Relic
￼ Archetype: Chronoweave
￼ Rarity: Rare
￼ AP Cost: 3750 AP (Activation), 100 AP (Effect)
￼ Classification: Continuous
￼ Effect: Aktivasyon Zamanı: Main Phase 1 veya 2 sırasında 150 AP ödenir; 1 Spell / Trap / Relic Zone işgal eder. Etki: Kendi AP Phase aşamanda nihai four 0–250 dice zar sonucun 30 veya daha yüksekse (tur başına bir kez), 1 kart çek (el sınırı 7) ve 150 HP kazan. Ayrıca tur başına bir kez, Main Phase 1 sırasında 100 AP ödeyerek destenin en üstündeki 2 kartın sırasını yeniden düzenleyebilirsin. Kullanım Sonrası: Yok edildiğinde Graveyard'a gider.
￼ Lore: Kırkıncı yıldız doğduğunda pusulanın iğnesi hazineyi ve şifayı aynı anda gösterir.
￼ Design Notes: four 0–250 dice atışında %27.5 olasılığa sahip yüksek zar dilimini ek kart ve HP ödülüyle taçlandırırken, düşük zarlarda da 100 AP karşılığı üst deste düzenleme işlevi sunar.
GEM-042 — Nightshade Stalker
￼ Type: Monster
￼ Archetype: Veilthorn / Shadow
￼ Rarity: Common
￼ AP Cost: 3750 AP
￼ ATK / DEF: 950 / 550
￼ Summon Method: Normal Summon
￼ Summon Requirements: Main Phase 1 veya 2 sırasında 150 AP ödeyerek elden Normal Summon yapılır.
￼ Effect: Bu kart rakibine savaş hasarı (battle damage) verdiğinde, rakibinin mevcut AP rezervinden 75 AP eksilt (en fazla 0'a düşebilir).
￼ Lore: Zehirli hançeri yalnızca etten can almaz, büyüyü besleyen iradeyi de uyuşturur.
￼ Design Notes: Erken oyunda AP vergisi başlatan agresif gölge yaratığıdır. 550 DEF ile savunmada zayıf kaldığından yalnızca saldırı anında değer üretir.
GEM-043 — Gloomweaver Spider
￼ Type: Monster
￼ Archetype: Veilthorn / Beasts
￼ Rarity: Common
￼ AP Cost: 4255 AP
￼ ATK / DEF: 650 / 1100
￼ Summon Method: Normal Summon
￼ Summon Requirements: Main Phase 1 veya 2 sırasında 175 AP ödeyerek elden Attack Position veya face-down Defense Position konumunda Normal Summon yapılabilir.
￼ Effect: Bu kart Normal Summon ile çağrıldığında veya face-down Defense Position konumundan açıldığında (flip), rakibinin sahasındaki 1 açık yaratığı hedefle; o yaratık rakibinin bir sonraki End Phase'ine kadar 300 ATK kaybeder.
￼ Lore: Gölgelerden örülen yapışkan ağlar, en ağır baltayı bile yarı yolda durdurur.
￼ Design Notes: Face-down kapalı savunma mekaniğini ödüllendiren tuzakvari yaratıktır; saldırıya uğrayıp açıldığında saldıranın ATK değerini 300 düşürerek savaşı lehe çevirebilir.
GEM-044 — Hexblade Phantom
￼ Type: Monster
￼ Archetype: Veilthorn / Spirits
￼ Rarity: Rare
￼ AP Cost: 8005 AP (Summon), 100 AP (Effect)
￼ ATK / DEF: 1400 / 950
￼ Summon Method: Special Summon
￼ Summon Requirements: Rakibinin Spell / Trap / Relic Zone alanında en az 1 açık Continuous kart varsa (veya rakibin 500 AP ya da daha fazla rezerve sahipse), Main Phase 1 veya 2 sırasında 325 AP ödeyerek elinden Special Summon yapabilirsin (tur başına 2 çağırma sınırına dahildir).
￼ Effect: Tur başına bir kez, Main Phase 1 sırasında 100 AP ödeyerek aktive edilebilir: Rakibinin sahasındaki 1 açık Continuous Spell veya Continuous Relic kartını hedefle; o kartın tüm efektlerini bir sonraki Draw Phase'ine kadar etkisizleştir (negate).
￼ Lore: Başkasının kurduğu kalıcı efsunların arasından sızıp mühürlerini tek dokunuşla dondurur.
￼ Design Notes: Pyreborn, Aegis Citadel ve Chronoweave'in sürekli arka alan motorlarını (⁠GEM-007⁠, ⁠GEM-018⁠, ⁠GEM-038⁠, ⁠GEM-041⁠) geçici olarak susturan karşı-strateji (tech) yaratığıdır.
GEM-045 — Malakor, Tyrant of Thorns
￼ Type: Monster
￼ Archetype: Veilthorn / Curses
￼ Rarity: Epic
￼ AP Cost: 11755 AP (Summon), 125 AP (Effect)
￼ ATK / DEF: 1950 / 1400
￼ Summon Method: Tribute Summon
￼ Summon Requirements: Sahandaki 1 yaratığı feda edip 475 AP ödeyerek Normal Summon hakkınla Tribute Summon yapabilirsin (tur başına 1 Normal Summon ve 2 çağırma sınırına dahildir).
￼ Effect: Bu kart sahada açık durduğu sürece, rakibin her Spell veya Relic kartı aktive ettiğinde rakibine 200 HP hasar ver. Tur başına bir kez, Main Phase 1 sırasında 125 AP ödeyerek aktive edilebilir: Rakibinin sahasındaki 1 açık yaratığı hedefle; o yaratık End Phase'e kadar 400 ATK ve 400 DEF kaybeder.
￼ Lore: Dikenli tahtında oturan tiran için rakibin okuduğu her tılsım kendi etine batan bir çividir.
￼ Design Notes: Büyü ve Relic ağırlıklı destelere karşı ciddi bir yıpratma saati (tax) başlatır. 1950 ATK ile doğrudan tek vuruşta oyunu kapatmaz ama 400 stat kırma efektiyle 2200–2300'lük rakiplerin üstünden geçebilir.
GEM-046 — Briar Snare
￼ Type: Trap
￼ Archetype: Veilthorn / Nature
￼ Rarity: Common
￼ AP Cost: 2500 AP
￼ Classification: Normal
￼ Trigger: Rakibin Attack Position konumunda bir yaratığı Normal Summon veya Special Summon ile çağırdığında.
￼ Effect: Aktivasyon Zamanı: Çağırma çözüldükten hemen sonra (kurulduğu tur aktive edilemez). Hedef: Yeni çağrılan rakip yaratık. Etki: 100 AP öde; hedef yaratığı Defense Position konumuna çevir (bu tur tekrar pozisyon değiştiremez) ve rakibine 150 HP hasar ver. Etki Süresi: Pozisyon değişimi kalıcıdır, kilitleme End Phase'e kadardır. Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Atılan ilk adımın altında uyanan dikenler, hücuma geçecek ayağı daha yerdeyken bağlar.
￼ Design Notes: Yeni çağrılan yaratığın aynı tur saldırabilme kuralını düşük AP maliyetle sekteye uğratan temel kontrol tuzağıdır.
GEM-047 — Hex of Enfeeblement
￼ Type: Trap
￼ Archetype: Veilthorn / Curses
￼ Rarity: Common
￼ AP Cost: 3005 AP (Activation), 50 AP (Upkeep)
￼ Classification: Continuous
￼ Trigger: Rakibinin Main Phase 1 veya Battle Phase aşamasında sahasında en az 1 açık yaratık varken.
￼ Effect: Aktivasyon Zamanı: Tetiklenme penceresinde 125 AP ödenir (kurulduğu tur aktive edilemez); 1 Spell / Trap / Relic Zone işgal eder. Bakım Maliyeti (Upkeep Phase): Her tur kendi Upkeep Phase aşamanda 50 AP öde veya bu kartı yok et (Graveyard'a gönder). Hedef: Rakibin sahasındaki 1 açık yaratık. Etki: Hedef yaratık 450 ATK kaybeder ve sahibi her saldırı ilanı için ekstra 100 AP ödemedikçe saldıramaz. Etki Süresi: Hedef yaratık sahada kaldığı ve bakım maliyeti ödendiği sürece; hedef yaratık sahadan ayrıldığında bu Trap yok edilir ve Graveyard'a gider.
￼ Lore: Silahın ağırlığı iki katına çıkınca her darbe sahibinin nefesini keser.
￼ Design Notes: Sürekli bir AP vergisi ve ATK düşüşü uygulayarak rakibin boss yaratığını felç eder; ancak hedef feda edildiğinde veya yok edildiğinde bu tuzak da bozulur.
GEM-048 — Mirror of Shattered Pacts
￼ Type: Trap
￼ Archetype: Veilthorn / Shadow
￼ Rarity: Epic
￼ AP Cost: 5505 AP (or 350 AP same-turn exception)
￼ Classification: Normal
￼ Trigger: Rakibin bir Normal Spell veya Normal Relic kartı aktive ettiğinde.
￼ Effect: Aktivasyon Zamanı: Normal şartlarda kurulduğu tur aktive edilemez; ancak açık kural istisnası olarak +5 ek AP ödeyerek (toplam 350 AP) VEYA elinden 1 "Veilthorn" kartı atarak (225 AP + 1 atım) kurulduğu tur içinde de elinden/sahadan aktive edilebilir. Hedef: Rakibin aktive ettiği Normal Spell veya Normal Relic. Etki: 225 AP öde; hedef kartın aktivasyonunu engelle, onu Graveyard'a gönder ve rakibine 300 HP hasar ver. Etki Süresi: Anlık. Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Kırılan ayna yalnızca büyüyü yutmaz, anlaşmayı yapanın yüzünü de keser.
￼ Design Notes: Fusion (⁠GEM-006⁠) ve Ritual (⁠GEM-027⁠, ⁠GEM-036⁠) büyülerini durdurabilen yüksek risk-ödül engelleme tuzağıdır. Kurulduğu tur kullanılabilme istisnası, ağır ek bedelle (+125 AP veya kart kaybı) suistimale kapatılmıştır.
GEM-049 — Crown of Bleeding Thorns
GEM-050 — Shadowveil Grimoire
￼ Type: Spell
￼ Archetype: Veilthorn / Shadow
￼ Rarity: Rare
￼ AP Cost: 3750 AP
￼ Classification: Normal
￼ Effect: Aktivasyon Zamanı: Main Phase 1 veya 2 (tur başına bir kez). Hedef: (A) seçeneğinde destendeki 1 "Veilthorn" Trap veya "Curses" kartı; (B) seçeneğinde Graveyard'ındaki 1 "Veilthorn" Trap kartı. Etki: 150 AP öde ve birini seç: (A) Destenden 1 "Veilthorn" Trap veya "Curses" kartı bulup eline al (desteni karıştır); VEYA (B) Graveyard'ındaki 1 "Veilthorn" Trap kartını Spell / Trap / Relic Zone alanına face-down olarak yerleştir (özel metni aksini belirtmedikçe o tur aktive edilemez). Etki Süresi: Anlık. Kullanım Sonrası: Graveyard'a gider.
￼ Lore: Kara kapaklı kitabın her sayfasında bir yemin bozulur, unutulmuş bir tuzak yeniden kurulur.
￼ Design Notes: Veilthorn kontrol destelerinin kritik tuzaklara zamanında ulaşmasını veya yok edilen ⁠GEM-048⁠ ve ⁠GEM-047⁠ kartlarını geri kurmasını sağlar.
5. Önemli Kombinasyonlar ve Sinerjiler
Koleksiyon içi sinerjiler, tek bir arketip içindeki doğrusal zincirlerin yanı sıra ikincil etiketler üzerinden kurulan karma köprüler sayesinde çeşitlilik kazanır. 20 kartlık destede birden fazla sinerji rotasına sahip olmak, tek bir kombo bozulduğunda oyundan düşmeyi önler. [1][2][3][4]
Kombo Adı
İlgili Kartlar
Toplam AP Gereksinimi
Stratejik Çıktı ve Etki
Kül Patlaması Açılışı
GEM-008 + GEM-001 + GEM-003
475 AP net (550 AP harcama, +75 AP iade)
İlk turdan 150 HP hasar, mezarlığa Pyreborn, elde 1 çekim ve 1350 ATK saha
Güneş Kılıcı Vuruşu
GEM-002 + GEM-010 + GEM-007
24–775 AP
1800–2100 ATK ile savunma delme ve 200 AP'ye yaratığa ikinci saldırı
Kalkan Karşı Saldırısı
GEM-015 + GEM-018 + GEM-019
800 AP (2 turda kurulum)
Rakip saldırısını 2700 DEF duvara çarptırıp fark hasarı + 200 ek hasar vurma
Mezarlıktan Diriliş
GEM-022 + GEM-031 + GEM-027 + GEM-026
825 AP (2 turda kurulum)
Self-mill ile düşen Morath'ı filakteri üzerinden doğrudan mezarlıktan Ritual çağırma
Kader Kilidi Kontrolü
GEM-040 + GEM-039 + GEM-038
13–500 AP (+250 AP rezerv şartı)
Düşük AP'de bile rakibin yüksek four 0–250 dice zarını bozup saldırısını -200 AP vergiyle durdurma
Dikenli Lanet Sömürüsü
GEM-050 + GEM-047 + GEM-049
450 AP
Rakip boss'u -750 ATK'a düşürüp saldırısını 100 AP vergiye ve tur başı 250 HP kanamaya bağlama

En dikkat çekici arketip içi sinerji, Pyreborn hattında ⁠GEM-008⁠ (Kindle the Pyre) ile başlar: 100 AP ödeyip desteden bir Pyreborn yaratığı Graveyard'a gönderdiğinizde +75 AP geri kazanarak net 25 AP harcarsınız ve hemen ardından ⁠GEM-003⁠ (Ashwing Drake) için gereken "bu tur Pyreborn kartı Graveyard'a gitti" koşulunu yerine getirirsiniz. Bu hat aynı zamanda ⁠GEM-011⁠ (Brazier of Rekindling) mezarlık sayacını doldurur ve ⁠GEM-006⁠ (Molten Confluence) ile ⁠GEM-005⁠ (Vaelgor) çıkışına zemin hazırlar.
Ashen Crypt ve Veilthorn arasındaki "Shadow / Graveyard" çapraz sinerjisi ise farklı bir melez deste doğurur. ⁠GEM-022⁠ (Ossuary Thrall) ve ⁠GEM-023⁠ (Gravebound Reaper) desteyi hızla mezarlığa boşaltırken araya atılan ⁠GEM-046⁠ (Briar Snare) veya ⁠GEM-047⁠ (Hex of Enfeeblement) gibi tuzaklar ⁠GEM-050⁠ (Shadowveil Grimoire) aracılığıyla mezarlıktan doğrudan sahaya geri kurulabilir. Benzer biçimde, ⁠GEM-037⁠ (Alchemical Transmutation) ile elden atılan bir Pyreborn yaratığı Chronoweave-Pyreborn melezinde hem +200 AP ve 1 kart çekimi sağlar hem de ⁠GEM-003⁠ Special Summon tetikleyicisi olarak çalışır. Aegis Citadel ile Pyreborn ise "Warriors" etiketi üzerinden ⁠GEM-010⁠ (Sunfire Greatblade) ve ⁠GEM-020⁠ (Oathkeeper's Tower Shield) Relic'lerini paylaşarak orta menzilli (midrange) bir "Savaşçı" hibriti kurabilir.
6. Denge Açısından Dikkat Edilmesi Gereken Kartlar
Koleksiyon içindeki tüm kartlar HOPT/tur sınırı ve AP maliyetleriyle dengelenmiş olsa da, bazı kartların yüksek etki tavanı oyun testlerinde özellikle izlenmelidir.
Kart ID ve Adı
Potansiyel Denge Riski
Yerleşik Fren Mekanizması
Gerekirse Uygulanacak Ayar Kolu
GEM-005 — Vaelgor
2500 ATK + 450 burn + 200 bonus savaş hasarı
650 AP toplam maliyet + 2 malzeme + 200 AP efekt bedeli
Burn hasarı 450'den 350'ye çekilebilir
GEM-010 — Sunfire Greatblade
Ek saldırı ile hızlı saha temizliği ve yüksek baskı
Yalnızca yaratığa 1 ek saldırı (doğrudan yok) + 200 AP bedel
ATK bonusu +450 yerine +350 yapılabilir
GEM-016 — Aegis Seraphina
Büyü gerektirmeyen Contact Fusion + 450 HP şifa
600 AP + 2 sahadaki Aegis yaratığı feda bedeli
Şifa miktarı 450 yerine 350 HP olarak düşürülebilir
GEM-026 — Morath
Graveyard'dan da Ritual Summon edilebilme direnci
625 AP toplam bedel + her yıkım için 175 AP ve 2 mezarlık iadesi
Yıkım sonrası burn 350 yerine 200 HP yapılabilir
GEM-031 — Ashen Phylactery
Tur başına 2 çağırma sınırını 3'e çıkarma istisnası
Yalnızca "Ashen Crypt" yaratıkları ve tur başına bir kez şartı
İstisna yerine yalnızca Ritual Summon'ın sınırdan muaf tutulması
GEM-040 — Hourglass of Borrowed Fate
Rakibin toplamı 875–1000 olan yüksek zar sonucunu tek hamlede bozma
Quick Relic tek kullanımlık (Graveyard'a gider) + 125 AP
AP maliyeti 5'ten 7'ye çıkarılabilir
GEM-048 — Mirror of Shattered Pacts
Kurulduğu tur aktive edilebilen tuzak istisnası
+5 ek AP (350 AP) veya kart atma zorunluluğu
Aynı tur aktivasyonundaki burn (300 HP) kaldırılabilir

Özellikle dikkat edilmesi gereken nokta, ⁠GEM-005⁠ (Vaelgor) veya ⁠GEM-025⁠ (Dreadbone Lich) gibi kartların 3000 HP ölçeğindeki hızıdır. four 0–250 dice sisteminde iki tur üst üste 625+ AP üreten bir Pyreborn oyuncusu, ikinci veya üçüncü turda Vaelgor + efekt ile 2800 ATK saldırı + 450 burn üretebilir. Ancak bu senaryoda rakibin sahasında hiç yaratık ve arka alan tuzağı olmaması gerekir; zira ⁠GEM-009⁠, ⁠GEM-019⁠, ⁠GEM-029⁠, ⁠GEM-039⁠ veya ⁠GEM-046⁠ gibi 4–200 AP'lik tuzakların tümü bu tekil boss yatırımını ağır biçimde cezalandıracak şekilde konumlandırılmıştır. ⁠GEM-040⁠ (Hourglass of Borrowed Fate) ise oyunun şans faktörünü denetlese de psikolojik olarak rakibin en iyi zarını elinden aldığı için maliyetinin testlerde 125 AP ile 175 AP arasında hassas biçimde gözlenmesi önerilir.
7. Temel Kurallardaki Belirsizlikler ve Tasarım Varsayımları
Ashen-Pact'in mevcut temel kural taslağı öğrenmesi kolay bir iskelet sunmakla birlikte, kart metinlerinin yoruma kapalı biçimde çalışabilmesi için yedi alanda net tasarım varsayımları yapılmıştır. Bu varsayımlar sessizce yeni temel kural icat etmek yerine mevcut kuralların boşluklarını tanımlamak üzere aşağıda açıkça listelenmiştir.
Kural Alanı
Mevcut Kuraldaki Belirsizlik
Bu Koleksiyonda Alınan Tasarım Varsayımı
Fusion Yaratık Alanı
Saha düzeninde (Bölüm 5) Extra Deck alanı tanımlanmamıştır
Fusion yaratıklar 20 kartlık Main Deck içinde yer alır; GEM-006 el/desteden çağırır, GEM-016 elden Contact Fusion yapılır
Tribute vs Normal Summon
Tribute Summon'ın tur başına 1 Normal Summon hakkını tüketip tüketmediği belirsizdir
Klasik Yu-Gi-Oh referansına uygun olarak Tribute Summon, Normal Summon hakkını ve 2 çağırma sınırını kullanır
Quick Relic Zamanlaması
Quick Relic kartlarının elden mi yoksa yalnızca sahadan mı aktive edileceği açık değildir
Quick Relic'ler kendi turunda elden, rakip turunda ise önceden face-down kurulmuşsa Spell/Trap/Relic Zone'dan aktive edilir
Banish Alanının Yokluğu
Kurallarda yalnızca Deck, Hand ve Graveyard tanımlıdır; oyun dışı (Banish) alanı yoktur
Hiçbir kart Banish mekaniği kullanmaz; maliyet veya geri dönüşüm için kartlar Graveyard'a veya Deck en altına gönderilir
Equipment Relic Ayrılışı
Kuşanan yaratık sahadan ayrıldığında Equipment Relic'in akıbeti genel kuralda yazmaz
Yu-Gi-Oh standart kuralı benimsenmiş ve her Equipment Relic metninde "yaratık ayrılınca Graveyard'a gider" hükmü yazılmıştır
AP Sınırı ve Taşma
four 0–250 dice zarının 1500 AP sınırını aşan kısmının kaybolup kaybolmayacağı ayrıntılanmamıştır
Mevcut AP + four 0–250 dice toplamı 60'ta kesilir; yalnızca GEM-038 (Distilled Aether) açık efektiyle taşan AP'yi depolayabilir
Tepki ve Zincir Sırası
Trap ve Quick Relic'lerin aynı anda tetiklenmesinde öncelik/zincir kuralı belirtilmemiştir
Son aktive edilen tepki kartının ilk çözüldüğü (LIFO / Chain) standart sıra varsayılmış; anlık engellemeler net metinle yazılmıştır

Bu yedi varsayım sayesinde 50 kartın tamamı, herhangi bir hakem veya kural yorumu belirsizliğine yer bırakmadan doğrudan mevcut Ashen-Pact masaüstü kurallarıyla oynanabilir durumdadır. Özellikle Extra Deck bulunmaması nedeniyle Fusion ve Ritual yaratıkların 20 kartlık destede elde sıkışmasını önleyen ⁠GEM-006⁠, ⁠GEM-016⁠, ⁠GEM-027⁠ ve ⁠GEM-036⁠ mekanikleri, bu koleksiyonu doğrudan 20 kartlık ince deste gerçekliğine uyumlu kılan temel tasarım kararıdır. [1][2][3]

1, https://www.reddit.com/r/masterduel/comments/11ivn1d/what_do_you_think_is_the_worst_designed/ (what do you think is the worst designed card/archetype in the game)
2, https://ygoprodeck.com/article/speed-duels-early-meta-and-skills-34108 (Speed Duels - Early Meta and Skills - YGOPRODeck)
3, https://www.reddit.com/r/masterduel/comments/11ivn1d/what_do_you_think_is_the_worst_designed/ (what do you think is the worst designed card/archetype in the game)
4, https://steamcommunity.com/app/601510/discussions/0/1742231069945034836/?l=english (Help with building a deck :: Yu-Gi-Oh! Duel Links General Discussions)
5, https://www.reddit.com/r/DuelLinks/comments/7o3u0t/depending_on_archetype_more_than_20_cards_is/ (Depending on Archetype, more than 20 cards is better? : r/DuelLinks)
