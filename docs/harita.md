# HARİTA (nerede ne var)
İlgili: docs/OBA.md (oba hayatı), docs/DOGA.md (arazi olayları), docs/HIKAYE.md (bölgelerin açılışı), docs/GORSEL.md G2, G5
Yönetici: DURUM.md. Burada değişen karar ilgili dosyayla çelişirse ikisini de düzelt.

## 1. Oyunun özeti
- 3D, tek oyunculu, açık dünya: görev, keşif, savaş, inşa, rütbe
- Göktürk dönemi, Orta Asya, gerçek coğrafyaya uygun (küçültülmüş ölçek)
- Kahraman: hafızasını kaybetmiş bir er. Sırrı: savaşta, sığındığı obanın kağanını o öldürdü
- Oyuncu bu sırrı baştan bilmez, parça parça hatırlar

## 2. Dünya aşamaları
1. Ötüken vadisi (ilk sürüm, 8 x 8 km)
2. Orhun boyu ve Altaylar
3. Gobi ve Tanrı Dağları
4. Çin sınırı ve İpek Yolu
5. Batıya açılan yollar

## 3. İlk harita: Ötüken vadisi
Koordinat: merkez (0,0) obadır. +X doğu, +Z kuzey, birim metre.
Kodda (three.js) z = -Z yazılır (kuzey -z yönündedir); yoksa doğu ile batı ters düşer.

| Bölge | Konum (X, Z) | İçerik | Açılma |
|---|---|---|---|
| Kağanın obası | 0, 0 | Merkez, görevler, inşa | Başlangıç |
| Yaylak (yaz obası) | 1800, 3200 | Hangay yamacı, yaz otlağı; kışlak (0, 0) obasıdır | İlkbahar göçü |
| Toy alanı | 200, -450 | Dere kıyısında düzlük: yarış, güreş, toy, yaz başı Tengri töreni | Başlangıç |
| Dere | 0, -300 | Su, balık, donmuş geçit | Başlangıç |
| Çam ormanı (kuzeye bakan yamaç) | -1500, 800 | Odun, geyik, kurt | Başlangıç |
| Bozkır vadisi | 500, -1800 | Kaçan atlar ve koyunlar | 1. bölüm |
| Haydut geçidi | 2500, 600 | Haydut kampı | 2. bölüm |
| Rakip oba | -2800, -2200 | Ticaret veya savaş | 3. bölüm |
| Kurt tepesi | -800, 2800 | Asena, rüyalar, hatıralar | Güvene bağlı |
| Eski savaş alanı | 3200, -3000 | Sırrın kanıtları | Hikâyenin sonu |

Arazi: kuzeyde Hangay Dağları yükselir, güneye doğru vadi açılır. Ağaçlar çoğunlukla kuzeye bakan yamaçlardadır.

- (ö, 2.1) Oba çevresi 60 m düz. Güneybatıda (kodda x -190, z 170) çamlı bir tepe. Dere obanın yaklaşık 300 m güneyinde, yürüyerek geçilir.

## 4. Oba planı
- 25 çadır, 9'u yıkık, yaklaşık 120 kişi
- Ortada katunun otağı ve tuğ direği
- Güneyde giriş ve karşılama ateşi
- Doğuda demirci, batıda boş ağıllar, kuzeyde kamın çadırı
- Kapılar doğuya bakar

- Gözcüler: obanın dört yönünde, yaklaşık 600 m uzakta, yüksekçe dört nokta; göçte obayla birlikte taşınır

## 5. Yön ve renk
- Kuzey kara, güney kızıl, doğu gök, batı ak, merkez sarı.
- Haritada ve yön göstergesinde K/D/G/B harfi ya da kuzey, güney adları kullanılmaz; renk ve renk adı kullanılır.
- Ara yönlerde ayrı ad yazılmaz: bir renk ötekine yumuşak geçişle karışır. Ana yönde renk net, arada silik geçişli.
- Orhun Yazıtları'ndaki yön sözleri (bilgi): ilgerü doğu, birgerü güney, kurıgaru batı, yırgaru kuzey.

## 6. Rakip obalar
- İlk vadide bir rakip oba; sonraki bölgelerde artar.
