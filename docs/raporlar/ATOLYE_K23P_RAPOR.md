# K2.3-P raporu: mobil performans düzeltmesi (26.12.2026)
İlgili: docs/KARAKTER.md, docs/raporlar/ATOLYE_K23_RAPOR.md
Gerçek telefonda DENENMEDİ. Ana oyun dosyaları ve model/ verisi değişmedi. K2 onaylanmadı, K3'e geçilmedi.

## Donmanın nedeni
- Her kas sürgüsü olayında 2048x2048 kas haritası, bütün kas parçalarını hesaplayan büyük bir gölgelendiriciyle 9 kez çiziliyordu.
- Aynı olayda beden de baştan hesaplanıyor, kesişme çözücüsü ana ekranda yeniden çalışıyordu.
- Sekme değiştirmek de bedeni ve çözücüyü yeniden çalıştırıyordu.

## Yapılanlar
1. Kas alanı (hangi noktaya hangi kas ne kadar etki eder) arka planda bir kez hesaplanır (atolye/js/kas_isci.js). Sürgü yalnız şiddetleri değiştirir: 9 ağır geçiş yerine 1 hafif geçiş.
2. Kas sürgüsü bedeni ve çözücüyü çalıştırmaz. Sekme değiştirmek hiçbir şey hesaplamaz.
3. Beden sürgüsü olayları kare başına bir hesaba indirildi.
4. Kesişme çözücü Web Worker'da (atolye/js/kesisme_isci.js). Yeni beden işleminde süren hesap iptal edilir, eski sonuç kullanılmaz.
5. Aynı ayara dönülünce hesaplanmaz (son 8 beden saklanır).
6. Kalite: Düşük / Orta / Yüksek. Panelin altında "Ölçüm" bölümü ve "Ölçümü kopyala" düğmesi.

| Kalite | Kas dokusu | Ekran piksel oranı (en çok) | Kas doku belleği (ekran kartı, tahmini) |
|---|---|---|---|
| Düşük | 512 | 1 | 6 MB |
| Orta (telefonda varsayılan) | 1024 | 1,5 | 25 MB |
| Yüksek | telefonda 1536, bilgisayarda 2048 | 2 | 56 / 100 MB |

- Telefon bellek bilgisi 2 GB ve altı bildirirse Düşük seçilir. Bilgisayarda varsayılan Yüksek. Seçim hatırlanır.
- Ayrıca işlemci belleğinde bir kopya tutulur (ekran bağlamı kaybolursa diye): yaklaşık 4 / 17 / 38 / 68 MB.
- Eski sürümün kas haritası 32 MB idi.
- Orta'da ekran görüntüsü eskisinden biraz yumuşaktır (piksel oranı 2 yerine 1,5). Yüksek 2'ye döner.

## Ölçüm (bilgisayarda, ekran kartı yazılımla taklit edilen tarayıcı)
Sayılar telefon için ölçü değildir; eski/yeni karşılaştırması içindir.

| | K2.3 | K2.3-P (Orta) |
|---|---|---|
| Tek kas sürgüsü olayı, ekran çizilene kadar | 14,0-14,3 sn | 85-105 ms |
| İlk kas dokunuşunda en uzun kare | (her dokunuş yukarıdaki gibi) | 113 ms |
| Sürüklerken en uzun kare (kas, kilo, boy) | ölçülmedi | 78-82 ms |
| Kas alanı ilk hesabı (arka planda) | - | 0,6-0,9 sn (Yüksek 2048: 1,6 sn) |
| Kas yerlerinin oturtulması (açılışta, ekranda) | açılışta vardı | 0,35 sn (2048: 0,5 sn) |
| Beden hesabı (ekranda) | ölçülmedi | 6-31 ms |
| Kesişme çözücü | ekranı kilitler | arka planda, çoğunlukla 80-135 ms |

- FPS (yazılımsal): 19-36. JS belleği: Düşük 21, Orta 34, Yüksek 2048 83 MB.

## Görünüş denetimi (eski ve yeni, tüm kaslar açık, erkek ve kadın)
- Yüksek 2048: farklı piksel oranı %0,02-0,04 (pratikte aynı).
- Orta, telefon boyutu: %0,18-0,25. Lif çizgileri biraz daha yumuşak.
- Düşük: gözle yalnız erkek, önden bakıldı; daha yumuşak, lif çizgisi yok.
- Kas yerleri, yükseklikleri, kadın çarpanları, kilo soluklaştırması, sürgü sınırları ve çözücü kodu aynı.
- Ekran bağlamı kaybı (taklit) ve art arda kalite değişimi sonrası görüntü aynı. Bağlam kaybından sonra konsolda zararsız "delete" uyarıları çıkıyor.

## Kalan sorunlar
- İlk kas açılışında ve kalite değişiminde kaslar hazır olana kadar görünmez (telefonda birkaç saniye olabilir); ekran donmaz, panelde yazı çıkar.
- Boy/kilo hesabı hâlâ ana ekranda. Kullanıcı testinde sorun çıkmadığı için taşınmadı.
- Açılışta kas yerlerinin oturtulması kısa bir bekleme yapar.
- atolye.js 323 satır oldu (hedef 200); sonra bölünebilir.
- docs/raporlar/ATOLYE_K23_RAPOR.md'deki anatomi ve aşırı birleşim sorunları aynen duruyor.

## Test edilemeyenler
Gerçek telefon: FPS, donma süresi, bellek, ısınma, dokunarak sürükleme, dar ekranda panel. iPhone/Safari ve WebGL2'siz eski cihazlar.

## Telefonda denenecekler
1. Atölyeyi aç, "Ölçüm"ü aç.
2. "Karın" sürgüsünü ilk kez oynat; kaslar kaç saniyede geliyor, ekran donuyor mu?
3. Birkaç kas sürgüsünü hızlı sürükle.
4. Boy ve kilo sürükle; hemen ardından yeniden sürükle.
5. Orta ve Yüksek'i karşılaştır.
6. "Ölçümü kopyala" ile sonucu sohbete yapıştır.
