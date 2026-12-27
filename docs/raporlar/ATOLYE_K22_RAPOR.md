# K2.2 raporu: birleşik sürgü deformasyonları (26.12.2026)
İlgili: docs/KARAKTER.md, docs/raporlar/ATOLYE_K21_RAPOR.md
Telefonda DENENMEDİ. Ana oyun dosyaları ve model/ verisi değişmedi. Yeni özellik yok. K2 onaylanmadı, K3'e geçilmedi.

## Yapılanlar
1. Kadın ayak parmakları: 158 köşeye en çok 0,4-0,8 mm düzeltme.
2. Köken uçları (ve kadın göğsü, çene; erkek göğsü, az kas): küçük hazır düzeltmeler (js/atolye/duzeltme_verisi.js).
3. Birleşik etki sınırı (js/atolye/duzeltme.js). Toplam sınırı aşınca ilgili sürgüler aynı oranda kısılır:
   yüz sürgüleri toplamı 2; vücut eksi yön 2, artı yön 6 (kilo ve kas hacmi dahil).
   Kısa boy yaş etkisini, yaş göz kısıklığını en çok %40 azaltır.
4. Ters dönen yüzey, sürgü bırakıldıkça yerel olarak yumuşatılır (en çok 10 tur).
5. Erkek göğüs çevresi en çok 0,4; kilo ya da kas hacmi artınca payı ayrıca %60'a kadar azalır.

**Davranış değişikliği:** sürgü göstergesi aynı kalır ama çok sayıda sürgü birlikte açılınca her birinin etkisi zayıflar.

## Ölçüm (bilgisayarda, tarayıcıda çalışan gerçek kod)
Cinsiyet başına 28 birleşim: hepsi en az/en çok × yaş × köken (12) + 16 rastgele. Ayarlamada kullanılmayan rastgele tohum (7).
Kesişen üçgen çifti (ortalama / en kötü / hiç kesişmeyen):

| | Önce | Sonra |
|---|---|---|
| Erkek | 163,5 / 985 / 7 | 4,4 / 28 / 21 |
| Kadın | 191,5 / 1337 / 0 | 9,8 / 129 / 25 |
| Ters yüzey ort., erkek / kadın | 106 / 113 | 0,1 / 2,4 |

- Temel bedenlerde kesişme 0 (kadında önce 22).
- Tek sürgü uçlarında (boy, kilo, kas, yaş, köken, göğüs, çene) kesişme 0. Öbür sürgüler tek tek bu turda yeniden ölçülmedi.
- Sayfa hatası yok. Sürgü güncellemesi bilgisayarda ortalama 11-15 ms, en çok 45 ms (telefonda daha yavaş olabilir).
- Görüntüyle bakılan: erkek göğsü, kadın ayağı (tek açı), en kötü kadın birleşimi.

## Kalan sorunlar
- Kadında en kötü birleşim (129 çift): göğüs yanı / koltuk altı (göğüs ve üst kol en çok, omuz ve kilo en az, kas en çok).
- Kesişme sıfır olsa da uç birleşimler anatomik olarak abartılı görünüyor (çok dar bel, çok geniş kalça). Sayı görüntü kalitesini tek başına ölçmez.
- Erkekte bazı uç birleşimlerde baş bölgesinde en çok 28 çift.
- MakeHuman'ın birleşik kas+kilo hedefleri hâlâ kullanılmıyor; sınırlar bunun yerine geçmez.

## Kas sistemi: yöntemin sınırları (kod değişmedi; kas.js incelemesi)
- Kaslar temel ağda bir kez yerleştiriliyor; kadın ve erkek aynı yerleri, aynı şiddeti kullanıyor.
- Kadında göğüs kası kabartısı meme üstüne çiziliyor; yağ tabakası yok.
- Yapılabilir (ayrı görev): cinsiyete göre grup başına şiddet çarpanı, kadında göğüs grubunu memenin üstünde sınırlama, kiloyla kası soluklaştırma.
- Yapılamaz: gerçek başlangıç/bitiş, kas örtüşmesi, hareketle kasılma. Bunun için cinsiyete ayrı, heykelden üretilmiş normal harita gerekir (K6 ile).

## Test edilemeyenler
Gerçek telefon (FPS, bellek, sürgü takılması), hareket altında eklemler, bütün sürgü birleşimleri.
