# K2 deneysel B3: performans mantığı + boyun (26.12.2026)
İlgili: docs/raporlar/ATOLYE_B2_INCELEME.md, docs/raporlar/ATOLYE_K23B2_RAPOR.md, docs/KARAKTER.md
Sayfa: karakter-atolyesi-b3.html. Telefonda DENENMEDİ, ONAY BEKLİYOR [~]. K2 onaylanmadı, K3'e geçilmedi.

## Dosyalar
| Dosya | Durum |
|---|---|
| karakter-atolyesi-b3.html | yeni |
| js/atolye/atolye_b3.js | yeni (atolye_b2.js kopyası) |
| js/atolye/oran_b3.js | yeni; yalnız B3 kullanır |
| model/atolye/b3_hedef.json, b3_hedef.bin | yeni (MPFB2 neck-back-scale-depth-incr, CC0) |
| DURUM.md, docs/KOD.md | yalnız kayıt |
B2, eski atölye, test sayfası ve ortak kod dosyaları değişmedi.

## Değişiklik 1: B3.0 (oran_b3.js, oranla)
- Kısılabilecek sürgü (bel, kalça, V gövde, karın, uyluk) yoksa ikili arama yapılmaz.
- Hepsini sıfırlamak da yetmiyorsa 2 hesapta durulur.
- Aramada bulunan en iyi beden saklanır, sonunda yeniden hesaplanmaz.
- Uyarı yalnız bir değer kısıldığında çıkar. Ekrana "beden hesabı: N kez" eklendi.

## Değişiklik 2: B3.1 (atolye_b3.js)
- "Boyun" sürgüsü: BOLGE, boyunEkle(), boyunCevrePayi(). "Tüm kaslar" ve "Güçlü doğal" boynu da kapsar.
- Çevre hedefi mevcut "Boyun kalınlığı" sürgüsüyle ortak: ikisinin toplamı 1'i geçmez. O sürgü 1 iken yeni sürgü yalnız enseyi ekler; ekranda yazılır.
- Kadın çarpanı 0,6 (deneme değeri). Kilo 1'de etki yarıya iner. B2 değerleri değişmedi.
- Ense hedefi 0,4 payla (BOYUN_ARKA). Planda tam paydı; boyun 1'de ensenin sırta geçişinde köşe oluştuğu için düşürüldü.

## Performans hesaplama sayısı (burada ölçüldü, telefon değil)
Bir sürgü değişiminde beden hesabı:
| Durum | B2 | B3 |
|---|---|---|
| Erkek, yalnız kas sürgüleri (0,5-1) | 9 | 1 |
| Erkek, bel/kalça/uyluk sürgüsü var ama sıfırlamak da yetmiyor | 9 | 2 |
| Gerçek arama gereken durum (denenen kadın örnekleri) | 9 | 9 |
| Sınır içinde | 1 | 1 |
oran.js ile oran_b3.js, cinsiyet başına 1500 rastgele sürgü birleşiminde karşılaştırıldı: geometri farkı 0.
Sürgüdeki FPS kazancı telefonda ölçülmedi.

## Geometri denetimi
- Boyun 0: B2 sayfası ile B3 sayfası 26 durumda (13 erkek, 13 kadın) 19158 köşede fark 0.
- Kesişme denetimi denenen bütün B3 durumlarında "Kesişme yok"; sayfa hatası yok.

| Boyun 0 → 1 | En çok kayma | Komşu köşeler arası en büyük fark |
|---|---|---|
| Erkek | 1,31 cm | 0,44 cm |
| Kadın | 0,79 cm | 0,27 cm |
| Erkek, Boyun kalınlığı 1 iken | 0,48 cm | 0,24 cm |

## Görüntüler
B3_ERKEK_boyun.png, B3_KADIN_boyun.png (yakın), B3_ERKEK_tam_boy.png, B3_KADIN_tam_boy.png. Ön, yan, arka. Yazılımsal ekran kartında alındı.

## Sınırlar
- Boyun etkisi ılımlı; tüm kaslar 1 iken boyun hâlâ ince sayılabilir. Kadında fark hafif.
- Trapez değişmedi (B3.2). Boynun yan kası (SCM) yok; hazır hedefler yalnız kalınlık verir.
- "Teşhis" raporunun başlığı B3 sayfasında da "K2.3-B2" yazar (ortak dosyaya dokunulmadı).

## Telefonda denenecek (yalnız B3; tam ZIP testi gerekmez)
1. Erkek, "Tüm kaslar", sonra Göğüs sürgüsünü sürükle: takılma var mı; "beden hesabı: 1 kez" yazıyor mu.
2. Boyun sürgüsünü 0-1 sürükle, ense ve çene altına yandan bak.
3. Kadında 2. adımı tekrarla.

## Geri dönüş
B2 aynen duruyor. B3'ün 6 yeni dosyası silinirse eski duruma dönülür.
