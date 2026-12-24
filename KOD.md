# KOD (hangi dosya ne yapar)
İlgili: KURALLAR.md, YONTEM.md
Yönetici: DURUM.md. Burada değişen karar ilgili dosyayla çelişirse ikisini de düzelt.
Yeni kod dosyası açıldıkça buraya bir satır eklenir.

| Dosya | İşi | Kullandığı dosyalar |
|---|---|---|
| index.html | Sayfa, three.js bağlantısı | js/ana.js | Sahne, kamera, çizim döngüsü | three, js/dunya.js, js/fps.js, js/kisi/karakter.js, js/hareket.js, js/bakis.js, js/cubuk.js |
| js/dunya.js | Gökyüzü, ışık, zemin | three |
| js/fps.js | FPS göstergesi | yok |
| js/kisi/karakter.js | Basit şekilli kahraman | three |
| js/girdi.js | Klavye ve hareket çubuğunun ortak girdi durumu | yok |
| js/hareket.js | Yürüme/koşma, yön kameraya göre | three, js/girdi.js |
| js/bakis.js | Takip kamerası; ekranı sürükleyince döner | yok |
| js/cubuk.js | Sol parmak hareket çubuğu | js/girdi.js |
