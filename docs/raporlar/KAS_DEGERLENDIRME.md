# Kas sistemi teknik değerlendirmesi (26.12.2026)
İlgili: docs/KARAKTER.md, docs/raporlar/ATOLYE_K23P_RAPOR.md, docs/raporlar/ATOLYE_K23T_RAPOR.md
Kod değişmedi. K2 onaylanmadı, K3'e geçilmedi. Karar: kullanıcı ve ChatGPT ile birlikte.
Ek görüntü: Kas_yakin_cekim.png (bütün kaslar 1, erkek; bilgisayarda yazılımsal ekran kartı, köşedeki FPS telefona ait değil).

## 1. Sonuç
Yapaylık ayar hatasından çok yöntemden geliyor: kaslar, düz bir beden üstüne elle yerleştirilmiş yuvarlak "sosisler". Sayıları kısmak iyileştirir ama gerçek anatomi vermez.

## 2. Ortak nedenler (kodda görülen)
1. **Biçim:** her kas, yuvarlak kesitli ve uçları yuvarlak parçalardan oluşur, parçaların en yükseği alınır. Yassı/yelpaze kas, kemiğe yapışma, kiriş, komşu kaslarla ortak sınır yok.
2. **Gölge ile biçim uyuşmuyor:** ışık kabartının tamamını (yaklaşık 1,1 kat) gösterir, yüzey ise yalnız dörtte biri kadar yükselir (kas.js: `egim *= 0.11`, `* 0.25`). Gölge "çıkıntı var" der, dış çizgi demez: yapıştırma hissi.
3. **Parmak izi halkaları:** "lif çizgisi" kasın eksenine uzaklığa göre dalgalanır (yaklaşık 5 mm aralıkla), lif yönünü izlemez. Göğüs ve karında iç içe halkalar görünür.
4. **Boyalı oluklar:** kas araları ayrıca %17'ye kadar koyulaştırılır.
5. **Deri ve yağ yok:** her kas aynı keskinlikte; deri dokusu, renk değişimi yok.
6. **Tek yerleşim:** yerler temel ağda bir kez bulunur; iki cinsiyet ve her beden aynı yerleri kullanır, sol-sağ tam simetrik. "Kas hacmi" (gerçek biçim) ile "Kas belirginliği" (kabartma) birbirinden habersizdir.

## 3. Şikayetlere göre
| Görünen | Neden | Olması gereken |
|---|---|---|
| Karın şişkin | 3 sıra ayrı, kalın, yuvarlak yastık + altta dördüncü; 6 mm yükseklik | Tek düz kas: ince orta çizgi ve 3 sığ kiriş oluğu; yanlar yumuşak |
| Göğüs altı çizgileri | Göğüs 3 ayrı yatay şerit; alt sınır tek bir yay değil; halkalar | Köprücük ve göğüs kemiğinden kola toplanan tek yelpaze; altta tek yumuşak kıvrım |
| Testere parmak gibi | 4 ayrı, havada duran kısa parça; 6 mm | Dış yan karınla iç içe geçen, yalnız 1-2 mm okunan eğik dişler; göğüs/sırt kenarının altından çıkar |
| Boyun şerit | Uçları yuvarlak dar zincirler; 8,5 mm; kemiğe ulaşmadan biter | Kulak arkasından göğüs kemiği ve köprücüğe kesintisiz, derinin altında kaybolan kas |
| Yüz | Yüz kasları ince ve yağ altında; dışarıdan kas olarak okunmaz | "Yüz kasları" sürgüsü kaldırılmalı; yerine elmacık, çene köşesi, yanak çukurluğu biçim sürgüsü |
| Sonradan eklenmiş | 2. bölümün 2, 4, 5, 6. maddeleri | Biçim önce gerçek yüzeyde, ayrıntı onun üstünde hafif |

## 4. Geçiş yolu

### A. Mevcut sistemi yumuşatmak
Halkaları kaldır, gölgeyi yüzeyle eşitle, koyulaştırmayı azalt, karın/testere/boyun yüksekliklerini düşür, yüz sürgüsünü kapat.
Ucuz ve düşük riskli; "daha az kötü" verir, gerçekçi vermez.

### B. Hazır heykel biçimleri (önerilen ilk adım)
Kullandığımız ağın kendi projesi MPFB2'de elle biçimlendirilmiş, CC0 hedefler var (depo dosya listesinden doğrulandı):
- kas × kilo birleşik hedefleri (`universal-...-maxmuscle-averageweight` gibi), erkek ve kadın ayrı. Şu an kullanılmıyor.
- bölge hedefleri: göğüs, sırt (kanat), omuz, üst kol, ön kol, üst bacak, alt bacak, karın sıkılığı. Şu an bunlardan yalnız karın sıkılığı kullanılıyor.

Gerçek yüzeyi değiştirir (dış çizgi de değişir), sürgü oynarken bir kez hesaplanır, kare başına maliyet eklemez.
Sınır: yaklaşık 13 bin köşe büyük kitleleri taşır; karın baklavası, testere gibi ince ayrıntıyı taşımaz. Bu hedeflerin görünüşünü henüz denemedim.

### C. Pişirilmiş anatomi normal haritası (ince ayrıntı)
Ayrıntı bir kez bilgisayarda hazırlanır, depoya harita olarak konur; telefon yalnız okur. Sürgüler bölge maskesiyle şiddeti ayarlar.

| Ayrıntının kaynağı | Artı | Eksi |
|---|---|---|
| C1. Benim yazacağım daha anatomik yüzeyler (yapışma yeri, yassı kas, ortak sınır) | Lisans derdi yok; kadın için de ayarlanır | Yine elle yapım; kalite tavanı belirsiz |
| C2. BodyParts3D taramasından aktarma (CC BY 4.0, kaynak yazılır) | Gerçek kas biçimleri | Yalnız erkek; derisiz kasları bizim deriye oturtmak zor ve riskli |
| C3. Z-Anatomy (CC BY-SA 4.0) | Düzenlenmiş, ayrı kaslar | Türetilen veri de aynı lisansla paylaşılmalı |
| C4. Sanatçı heykeli / satın alınan harita | En iyi görünüş | Para, lisans, ağımızın UV'sine uyarlama |

Kullanıcının bilgisayarı gerekmez: hazırlığı ben çalışma ortamımda betikle yapabilirim, kullanıcı yalnız dosya yükler. Heykel gibi elle sanat işi yapamam.

### Öneri
B, sonra yalnız gövdede C1 denemesi (karın, göğüs, testere, boyun). Sonuç yetmezse C2 denemesi. Kadın için güçlü kas ayrıntısı hedeflenmemeli; yağ tabakası nedeniyle şiddet düşük olmalı.

## 5. Akıcılığı korumak
A16 raporu (13:59): yedi ayarda 60 FPS, testte 100 ms üstü takılma yok, Yüksek kalitede. GPU süresi ölçülemediği ve FPS 60'ta sınırlandığı için boş pay bilinmiyor.

Kurallar:
1. Kas biçimi: yalnız geometri hedefi; her karede maliyet yok.
2. Ayrıntı haritasında eğim, yükseklik ve oluk tek dokuda saklanır: piksel başına kas okuması 5'ten 1'e iner (köşede 1 okuma kalır).
3. Sürgü değişince bugünkü gibi tek birleştirme geçişi.
4. Harita hazır geldiği için açılıştaki "kas yerleri" (A16: 805 ms) ve "kas haritası" (A16: 2,3 sn, arka planda) hesabı kalkar.
5. Doku: 1024 ile başlanır; 1536 yalnız farkı görülürse. Sıkıştırılmamış 1536² RGBA yaklaşık 9 MB (hesap), bugünkü düzenden küçük. İndirme boyutu henüz bilinmiyor.
6. B'nin ek veri boyutu hedef sayısına bağlı; küçük tutulur, ölçülüp yazılır.
7. Her adım A16'da "Otomatik test" ile geçilir: 60 FPS, 100 ms üstü takılma yok. Geçmezse geri alınır.

## 6. Beklenti sınırı
- Deri dokusu olmadan (K6) iyi kaslar da plastik görünür. Kas işinden sonra, gerekirse birlikte, deri rengi ve pürüzlülüğü ele alınmalı.
- Hareketle kasılma bu planda yok (iskelet K3'te).
- Gerçekçilik ancak referansla ölçülür: ön, yan, arka hedef görseller seçilmeli (ör. zayıf-kaslı savaşçı; vücut geliştirmeci değil).

## 7. Karar soruları
1. Hedef beden: yağsız ve belirgin mi, güçlü ama doğal kalınlıkta mı?
2. Depoya normal harita (veri dokusu) girsin mi? KURALLAR izin veriyor; eski "her şey kodla" kararıyla çelişiyor.
3. CC BY kaynak yazma şartı kabul mü? CC BY-SA (C3) istenir mi?
4. "Yüz kasları" sürgüsü kaldırılsın mı?
5. Önce A (hızlı yumuşatma) da yapılsın mı, doğrudan B'ye mi geçilsin?

## Kaynaklar
- MPFB2 varlık lisansı (CC0): github.com/makehumancommunity/mpfb2/blob/master/LICENSE.ASSETS.md
- MakeHuman lisans açıklaması: static.makehumancommunity.org/about/license.html
- BodyParts3D lisansı: dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
- Z-Anatomy lisansı: github.com/Z-Anatomy/The-blend
