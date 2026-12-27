# K2.3 raporu: kesişme, oran, kas ve uygulanan değerler (26.12.2026)
İlgili: docs/KARAKTER.md, docs/raporlar/ATOLYE_K22_RAPOR.md
Telefonda DENENMEDİ. Ana oyun dosyaları ve model/ verisi değişmedi. K2 onaylanmadı, K3'e geçilmedi.

## Yapılanlar
1. Kesişme çözücü (atolye/js/kesisme.js): sürgü durunca kesişen üçgenleri bulur, o bölgeyi yumuşatır ya da hafifçe içeri çeker.
2. Bel/kalça çevre oranı sınırı (atolye/js/oran.js): erkek 0,74-0,98, kadın 0,65-0,85. Aşılırsa bel, kalça, V, karın, uyluk sürgüleri kısılır.
   Nötr beden: erkek 0,76, kadın 0,69. Aralık sanatsal seçimdir, antropometri tablosundan alınmadı.
3. Kas: kadında grup başına daha düşük şiddet (kas.js, KADIN_CARPAN). İki cinsiyette kilo artınca kas en çok %50 soluklaşır.
4. Kadında göğüs kası kabartması meme bölgesinde kapatılır.
5. Her sürgünün yanında uygulanan değer yazar; kısılmışsa sarı. Kas sürgülerinde de çarpanlı değer görünür.
   Oran sınırı ve kesişme sonucu panelin üstünde yazar.

## Ölçüm (bilgisayar tarayıcısı)
Cinsiyet başına 28 birleşimlik iki küme (12 uç + 16 rastgele; tohum 7 ve 11). Kesişen üçgen çifti: ortalama / en kötü / hiç kesişmeyen.

| | K2.2 (tohum 7) | K2.3 (tohum 7) | K2.3 (tohum 11) |
|---|---|---|---|
| Erkek | 4,4 / 28 / 21 | 0 / 0 / 28 | 0 / 0 / 28 |
| Kadın | 9,8 / 129 / 25 | 2,3 / 64 / 27 | 0 / 0 / 28 |

- Temel bedenlerde ve tek sürgü uçlarında (bütün sürgüler) kesişme 0.
- Çözücünün yerel kayması: ortalama 0,3-1 mm, en çok 14 mm (kadın, aşırı birleşim).
- Sayfa hatası yok.

## Kalan sorunlar
- Kadında bir aşırı birleşimde gövdede 64 çift kalıyor. Panel kalan sayıyı gösterir.
- Aşırı birleşimler (kısa boy + en az omuz + en çok kas ve göğüs) hâlâ gerçek insan gibi görünmüyor.
- Ters dönen yüzey sıfır değil (ortalama 0,1-2, en çok 12).
- Çözücü bilgisayarda yaklaşık 0,5 sn (en çok 2 sn) sürüyor ve o sırada ekran donuyor. Telefonda birkaç saniye olabilir.
- Kaslar hâlâ şematik: kol ve omuzda şerit gibi, karında ayrık yastık gibi görünüyor. Kadın/erkek farkı şiddet ve göğüs maskesiyle sınırlı; başlangıç/bitiş yerleri aynı.

## Test edilemeyenler
- Gerçek telefon: FPS, bellek, çözücü süresi, dokunma, panelin dar ekranda görünüşü.
- Kas açıkken FPS: yazılımsal tarayıcıda 0-1 FPS göründü, telefon için ölçü değil ama mutlaka bakılmalı.
- Gözle yalnız dört durum, tek açıdan incelendi; yüz yakından ve arkadan bakılmadı.
- Hareket altında eklemler (iskelet henüz yok), bütün sürgü birleşimleri.
