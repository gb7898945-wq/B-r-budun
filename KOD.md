# KOD (hangi dosya ne yapar)
İlgili: KURALLAR.md, YONTEM.md
Yönetici: DURUM.md. Burada değişen karar ilgili dosyayla çelişirse ikisini de düzelt.
Yeni kod dosyası açıldıkça buraya bir satır eklenir.

| Dosya | İşi | Kullandığı dosyalar |
|---|---|---|
| index.html | Sayfa, three.js bağlantısı | js/ana.js |
| js/ana.js | Sahne, kamera, çizim döngüsü | three, js/dunya.js, js/fps.js, js/kisi/karakter.js, js/hareket.js |
| js/dunya.js | Gökyüzü, ışık, zemin | three |
| js/fps.js | FPS göstergesi | yok |
| js/kisi/karakter.js | Basit şekilli kahraman | three |
| js/hareket.js | Klavye ile yürüme/koşma, karakteri ve kamerayı taşır | three |
