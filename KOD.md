# KOD (hangi dosya ne yapar)
İlgili: KURALLAR.md, YONTEM.md
Yönetici: DURUM.md. Burada değişen karar ilgili dosyayla çelişirse ikisini de düzelt.
Yeni kod dosyası açıldıkça buraya bir satır eklenir.

| Dosya | İşi | Kullandığı dosyalar |
|---|---|---|
| index.html | Sayfa, three.js bağlantısı, (GEÇİCİ) test düğmeleri | js/ana.js, js/test_dugmeleri.js |
| js/ana.js | Sahne, kamera, çizim döngüsü | three, js/dunya.js, js/fps.js, js/kisi/karakter.js, js/hareket.js |
| js/dunya.js | Gökyüzü, ışık, zemin | three |
| js/fps.js | FPS göstergesi | yok |
| js/kisi/karakter.js | Basit şekilli kahraman | three |
| js/girdi.js | Klavye ve (GEÇİCİ) dokunmatik düğmelerin ortak girdi durumu | yok |
| js/hareket.js | Yürüme/koşma, karakteri ve kamerayı taşır | three, js/girdi.js |
| js/test_dugmeleri.js | GEÇİCİ: dokunmatik test düğmelerini girdi.js'e bağlar. 1.3.1'de bu dosya, index.html'deki düğmeler ve bu satır silinir. | js/girdi.js |
