# K2.1 raporu: anatomi ve şekillendirme kalite kontrolü (26.12.2026)
İlgili: docs/KARAKTER.md, docs/raporlar/ATOLYE_RAPOR.md
Taban: GitHub c84a08a. Telefonda DENENMEDİ. Ana oyun dosyaları değişmedi.

## Yöntem
- Kadın ve erkek ayrı: ön, çapraz, yan, arka; yüz, göz, ayak yakın görüntüleri (bilgisayarda yazılımsal tarayıcı).
- Her yüz/vücut sürgüsü en az ve en çok; orta değer; köken 0/1, yaş; hepsi birlikte uçta.
- Sayısal: kesişen üçgen çiftleri (komşu olmayanlar), ters dönen yüzey, UV, ağ açıklığı.

## Sağlam çıkanlar
- Ağ: 26.756 üçgen, açık ya da çoklu kenar yok.
- UV: 0-1 dışı köşe, sıfır alanlı ya da ters üçgen yok; 1024 ızgarada üst üste binme yok.
- 24 bölge sürgüsünün verisi mpfb2 kaynağıyla (0.002 dm içinde) aynı: 23'ü doğrudan; "Göz kıvrımı"nda eksi yön kaynaktaki "out", artı yön "in" (dosya adlandırmasıyla tutarlı).
- İncelenen ırk, yaş, kilo, kas hacmi hedefleri (asya, kafkas, asya.yas, kilo+, kas+) kaynakla aynı.
- Gözler: bakılan açılarda ve en yüksek kısıklıkta göz küresinin kapaktan taştığı görülmedi.

## Düzeltilenler
1. Dudak: "Alt dudak" +0.5 üstünde dudak ağları birbirine giriyordu (erkek 1.0'da 96 çift). Üst sınır 0.4.
2. Gözle görülen uç bozulmaları için sınır (sayısal değil, görsel karar):
   - Alın yüksekliği en çok 0.5 (koni kafa)
   - Elmacık en çok 0.5 (yumru)
   - Çene çıkıntısı en çok 0.6 (yumru)
   - Göz kıvrımı en az -0.5 (iç köşede büzülme)
   - Baldır en çok 0.6 (balon görünümü)
3. İç giysinin tırtıklı kenarı: artık piksel başına hesaplanıyor (js/atolye/giysi.js).
4. WebGL bağlamı kaybolunca (taklit edildi) kas haritası siliniyordu: yeniden çiziliyor.

## Düzeltilmeyen, bilinen sorunlar
- Kadın modelinde ayak parmakları temel durumda kesişiyor (22 çift); kaynak veriden.
- Erkekte köken 0 ucunda baş bölgesinde 30 çift kesişme, kadında köken uçlarında baş/gövdede birkaç çift; ekranda belirgin bir bozulma görmedim.
- Her şey aynı anda en azda: gövde ağır bozuluyor (erkek 459 kesişen çift, 366 ters yüzey). Tek tek sürgüler sınırlansa da birleşik uçlar sınırlanmadı.
- Hedefler doğrusal toplanıyor; MakeHuman'ın birleşik kas+kilo hedefleri kullanılmıyor.
- Erkekte göğüs çevresi en çokta göğüs kadınsı bir biçim alıyor (sınır konmadı; değerlendirme gerekli).
- Göz dokusunun irisi koyu kızıl-kahve (kaynak dokunun rengi).
- Saç, kaş, kirpik, diş, cilt dokusu yok.

## Kas sisteminin anatomik doğruluğu
- Grupların yeri genel olarak doğru bölgede; karın ve sırt en okunaklı.
- Anatomik model DEĞİL: elle yerleştirilmiş iğ biçimleri. Başlangıç/bitiş kemik noktaları, kas örtüşmesi ve yağ tabakası yok.
- Göğüs lif çizgileri kaburga gibi okunabiliyor; kol, bacak, boyun şematik; yüz kasları gerçekçi değil.
- Kadında kaslar erkekle aynı güçte; yağ tabakası farkı yok.
- Gerçek anatomik doğruluk için heykel tabanlı normal harita gerekir; bu yeni iş olur.

## Test edilemeyenler
- Gerçek telefon: FPS, bellek, dokunma, sürgü sürüklerken takılma, ekran kartı farkları.
- Eklemlerin hareket altında bozulması: atölyede iskelet ve animasyon yok, yalnız duruş (A pozu) incelendi.
- Sürgülerin bütün ikili/üçlü birleşimleri.
- Ağız içi (ağız kapalı), kulak içi ve parmak araları her sürgüde yakından gözle incelenmedi.
