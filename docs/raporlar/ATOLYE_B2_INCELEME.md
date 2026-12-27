# K2 / B2 inceleme raporu (26.12.2026)
İlgili: docs/raporlar/ATOLYE_K23B2_RAPOR.md, docs/raporlar/ATOLYE_TEST_RAPOR.md, docs/raporlar/KAS_DEGERLENDIRME.md, docs/KARAKTER.md

Kod değişmedi. K2 onaylanmadı, K3'e geçilmedi.
Kaynak: güncel proje ZIP'i (depoyla aynı) ve Samsung A16 test ZIP'i (26.12, "tamamlandı", uyarı yok).
İncelenen görüntüler: erkek temel, yeni 1, güçlü doğal, eski 1; kadın temel, yeni 1, güçlü doğal. Diğer 9 levha ayrıntılı incelenmedi.

## 1. Mevcut durum (kodda doğrulandı)
- B2 sayfası `kas.js` ve `kas_verisi.js` yüklemiyor. Eski kabartma ayrılmış.
- 8 bölge, MPFB2 hazır hedefleriyle gerçek yüzeyi değiştiriyor:

| Bölge | Köşe | En çok / ortalama kayma, sürgü 1 (cm) | Kadın payı |
|---|---|---|---|
| Göğüs | 863 | 4,2 / 1,5 | 0,35 |
| Sırt (kanat) | 868 | 2,9 / 0,8 | 0,50 |
| Omuz | 474 | 1,9 / 0,6 | 0,60 |
| Karın (yalnız sıkılık) | 175 | 0,9 / 0,3 | 0,70 |
| Üst kol | 638 | 2,1 / 0,5 | 0,60 |
| Ön kol | 474 | 1,3 / 0,5 | 0,60 |
| Uyluk | 948 | 2,0 / 0,6 | 0,70 |
| Baldır | 596 | 3,7 / 1,0 | 0,50 (erkek 0,65) |

(Kayma değerleri pay uygulanmadan önceki hedef değerleridir.)
- Kilo 1'de bölge etkisi yarıya iner.
- Kadın ve erkek: temel beden hedefleri ayrı; 8 bölge hedefi ortak, yalnız çarpan farklı.
- Teşhis iki parça:
  - "Tam test (ZIP)": 14 performans ayarı, 16 görüntü levhası, rapor.md/json.
  - B2 sayfasındaki "Teşhis": FPS, en uzun donma, işlem süreleri, bellek (JS), 4 aç/kapat anahtarı, 6 adımlı kısa test, rapor kopyalama. Ayrıca "Elle ölçüm".

## 2. Doğru çalışanlar
- Yeni sistemde halka, şerit, boyalı oluk yok.
- Göğüs, omuz, sırt genişliği, kol ve baldır farkı görünüyor.
- "Güçlü doğal" (erkek) incelenenler içinde en inandırıcı görünüm (benim görüşüm).
- Boşta ve döndürmede 60 FPS.

## 3. Anatomik sorunlar (görüntülerden)
| Bölge | Gözlem |
|---|---|
| Boyun | Hiç değişmiyor. Göğüs, omuz ve kol büyüyünce ince kalıyor. En belirgin eksik. |
| Trapez | Boyundan omuza düz bir iniş; kas kütlesi yok. |
| Omuz-göğüs | Geçiş yumuşak ve genel olarak doğal; omuz-göğüs oluğu zayıf. |
| Karın | 0 ile 1 arasında fark neredeyse seçilmiyor. Orta çizgi, kiriş olukları, yan dişler yok. |
| Sırt | Kanat genişliyor; üst sırt tek düz kabarıklık, kürek kemiği kenarı okunmuyor. |
| Üst kol | Ön kas hacmi görünüyor; arka kol ayrımı seçilmiyor. |
| Ön kol | Sürgü 1'de dirsek altı şişkin, bileğe göre ani. |
| Kalça | Hedef yok, değişmiyor. İç giysi biçimi ayrıca gizliyor. |
| Uyluk | Dış çizgi değişiyor; ön bacak kasları ayrışmıyor. |
| Baldır | Sürgü 1'de yuvarlak, balon eğilimi var. |

Kadın:
- Sürgü 1'de kol ve baldır gövdeden daha kaslı duruyor (göğüs payı 0,35, kol 0,6).
- Güçlü doğalda fark çok hafif.
- Meme ucu göğüs örtüsünün içinden belli oluyor; örtü yüzeye boyanmış.
- İki cinsiyette: iç giysi kenarları tırtıklı, kasık biçimi şorttan belli.

Eski sistem (erkek 1): boyunda ipler, karında bloklar, halkalar. Yeni sistemle birleştirilmemeli.

## 4. Performans (A16)
| Ölçüm | Sonuç |
|---|---|
| Boşta / döndürme | 60 FPS (tek kare 33 ms: erkek yeni 0,5 boşta) |
| Sürgü, eski (erkek; kadın) | 58,5-59,5; 59,5 FPS |
| Sürgü, B2 erkek | 54-54,5 FPS; %95 33 ms; 11-12 kare >25 ms; >50 yok |
| Sürgü, B2 kadın | 59-60 FPS; en uzun 33 ms |
| Sürgü, birlikte | 50-59,5 FPS; en uzun 67 ms |
| Sürgü bırakınca tam hazır | yaklaşık 500-580 ms (350 ms bilinçli bekleme + işçide ~100 ms) |
| İlk kurulum (test sayfası) | 2550 ms; en uzun kare 168 ms (eski kas haritası 1822 ms) |

### Erkekte yavaşlığın nedeni (bulunan hata)
`oran.js` bel/kalça oranı sınır dışına çıkınca sürgüleri ikili aramayla kısıyor. Yalnız bel, kalça, V gövde, karın, uyluk çevresi sürgülerini kısabiliyor; B2 bölge sürgülerini kısamıyor.
Depo kodunu burada çalıştırdım (telefon ölçümü değil):
- Erkek, 8 bölge 0,25: beden 1 kez hesaplanıyor.
- Erkek, 0,5 / 0,75 / 1: **9 kez** hesaplanıyor; oran 0,73-0,71 kalıyor, hiçbir değer değişmiyor. 8 hesap boşa.
- Kadın, bütün değerlerde: 1 kez.
- Ekrandaki "Bel/kalça oranı sınırı devrede" yazısı bu durumda yanıltıcı.
A16'daki erkek-kadın farkıyla uyuşuyor. Düzeltmenin telefondaki kazancı ölçülmedi. "Birlikte" kadın 0,5'teki 50 FPS bununla açıklanmıyor.

### Ölçümün sınırları (testi tekrar istemiyorum)
- Test ayrı sayfada yapıldı; eski sistem de yüklüydü. B2 sayfasının kendi açılış süresi ölçülmedi.
- Çizim alanı 576x330, kalite Orta. Oyunda tam ekran farklı olur.
- FPS 60'ta sınırlı; boş pay ve ekran kartı belleği bilinmiyor.
- Hareketler otomatik; parmak gecikmesi yok. Her ölçüm yaklaşık 2 sn, tek kez; ısınma yok.
- Kesişme denetimi sonucu rapora yazılmıyor.
- Kilo, boy, yaş uçları ve tek tek bölgeler görüntülenmedi; kalça ve boyun arkası yakın çekimi yok.

## 5. Riskler
- Yeni boyun/kalça sürgüsü hesaba yük ekler; yukarıdaki hata durursa 9 katına çıkar.
- Kalça büyüyünce bel/kalça oranı düşer, sınır daha sık devreye girer.
- Boyun, baş ve trapez birleşiminde basamak oluşabilir (K3'te iskelet de buraya bağlanacak).
- 13 bin köşelik ağ ince ayrıntıyı (baklava, testere) taşımaz; bu ileride normal harita işi.

## 6. Aşamalı plan (her aşama ayrı onayla)
Çalışma ayrı bir B3 sayfasında yapılır; B2 ve eski atölye dokunulmadan kalır. Yeni sürgüler 0 iken beden B2 ile köşe köşe aynı olmalı (burada sayıyla denetlenir).

| Aşama | İş | Bitince görülecek |
|---|---|---|
| B3.0 | `oran.js`: kısacak sürgü yoksa ikili aramayı atla; yazıyı düzelt | Görünüş aynı, erkekte sürgü daha hafif |
| B3.1 | Boyun: hazır `measure-neck-circ` ve `neck-back-scale-depth` hedefleri "boyun" sürgüsüne | Boyun gövdeyle orantılı kalınlaşır |
| B3.2 | Trapez: hazır hedef yok (MPFB2 listesinde bulunmadı); küçük, yumuşak bir özel hedef üretilir | Boyun-omuz arasında eğimli kütle |
| B3.3 | Kalça: `buttocks-volume-incr`, gerekirse `pelvis-tone-incr` (hacim/sıkılık, kas hedefi değil; görünüşü denenmedi) | Yandan ve arkadan dolgun, doğal kalça |
| B4 | Geçişler: baldır ve ön kol sınırı, kürek çevresi | Balon ve ani şişme azalır |
| B5 | Kadın ve erkek ayrı: çarpanlar, örtü ve iç giysi kusurları | Her cinsiyet ayrı görüntüyle onaylanır |
| Sonra | Karın ve sırt ince ayrıntısı için normal harita | Ayrı karar |

SCM (boynun yan kası) için de hazır kas hedefi yok; B3.2'de ya da normal haritada ele alınır.

## 7. Önerilen sıradaki adım
B3.0 + B3.1, ayrı sayfada. Küçük, düşük riskli, en görünür eksiği (ince boyun) hedefliyor.

## ChatGPT ile karar verilecekler
1. Trapez için özel (elle üretilen) hedef kabul mü, yoksa normal haritaya mı bırakılsın?
2. Kadında göğüs/sırt payı artırılsın mı, yoksa kol/baldır payı mı azaltılsın?
