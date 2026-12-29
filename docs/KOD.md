# KOD (hangi dosya ne yapar)
Belge yeri: docs/ (raporlar docs/raporlar/); DURUM.md ana sayfada.
İlgili: docs/KURALLAR.md, docs/YONTEM.md, docs/KARAKTER.md
Yönetici: DURUM.md. Burada değişen karar ilgili dosyayla çelişirse ikisini de düzelt.
Yeni kod dosyası açıldıkça buraya bir satır eklenir.

| Dosya | İşi | Kullandığı dosyalar |
|---|---|---|
| index.html | Sayfa, three.js bağlantısı | js/ana.js |
| js/ana.js | Sahne, kamera, çizim döngüsü | three, js/dunya.js, js/fps.js, js/kisi/karakter.js, js/hareket.js, js/bakis.js, js/cubuk.js, js/kisi/npc.js, js/konusma.js, js/odun.js, js/kilic.js, js/kisi/haydut.js, js/can.js, js/yuz_paneli.js |
| js/dunya.js | Gökyüzü, ışık, sis | three |
| js/arazi.js | Arazi yüksekliği, dere, patika, çam ağaçları, parça yükleme | three |
| js/oba.js | Oba yapıları, ateş, yapılarla çarpışma | three |
| js/fps.js | FPS göstergesi | yok |
| js/kisi/karakter.js | Ayrıntılı insan modeli, yürüme ve koşma | three, BufferGeometryUtils |
| js/girdi.js | Klavye ve hareket çubuğunun ortak girdi durumu | yok |
| js/hareket.js | Yürüme/koşma, yön kameraya göre | three, js/girdi.js |
| js/bakis.js | Takip kamerası; ekranı sürükleyince döner | yok |
| js/cubuk.js | Sol parmak hareket çubuğu | js/girdi.js |
| js/kisi/npc.js | Obadaki kişiler: yer, yakınlık, yüzünü dönme | js/kisi/karakter.js |
| js/odun.js | Kuru dallar, "Topla" düğmesi, sayaç | three |
| js/konusma.js | "Konuş" düğmesi, konuşma kutusu, güven | veri/sozler.json |
| js/kilic.js | Talim kılıcı, yönlü vuruş, talim kazığı, hayduta isabet | three |
| js/kisi/haydut.js | Haydut: fark etme, takip, sopa saldırısı, sendeleme, aman dileme | three, js/kisi/karakter.js |
| js/can.js | Kahramanın canı, düşme, obada uyanma | yok |
| veri/sozler.json | Kişilerin sözleri ve seçenekleri | yok |
| js/gunluk.js | Oyun saati, gök ve ışık, zaman hızlandırma | three |
| js/kisi/yuz.js | Kahramanın saçı, kaşı, bıyığı, sakalı, örgüsü, sallanan küpesi | three, model/er_yuz.json |
| js/kisi/gercek.js | Kahramana gerçek insan modeli, hareketler, kılıç kolu | three, GLTFLoader, js/kisi/yuz.js, js/kisi/bicim.js, model/ |
| js/kisi/bicim.js | Yüz biçimi (köşe ve normal; UV aynı), gerilme ölçümü | three |
| js/yuz_paneli.js | "Yüz" düğmesi, kaydırıcılar, parmakla dönen yüz kamerası | three, js/kisi/bicim.js |

- atolye/js/, atolye/model/ : MakeHuman karakter atölyesi (K2-K3, oyundan bağımsız)
- deney/karakter-atolyesi-b.html, deney/atolye_b.js, deney/kas_b.js, atolye/js/olcum_b.js, deney/b_hedef.* : K2.3-B denemesi (hazır biçim hedefleri, elle ölçüm)
- karakter-atolyesi-b2.html, atolye/js/atolye_b2.js, teshis_panel_b2.js, atolye/model/b2_hedef.* : K2.3-B2 (yalnız hazır hedefler, eski kabartma yok; olcum_b.js ortak)
- deney/karakter-atolyesi-test.html, deney/atolye_test.js, deney/oto_test.js, atolye/js/zip.js : otomatik performans ve görüntü testi, ZIP çıktısı (B2 dosyalarını da kullanır: b2_hedef.*, teshis_panel_b2.js)
- karakter-atolyesi-b3.html, atolye/js/atolye_b3.js, oran_b3.js, atolye/model/b3_hedef.* : K2 deneysel B3 (bel/kalça araması düzeltmesi, "Boyun Biçimi" sürgüsü: s = 0.50·m·b·(1 - 0.5·max(0,kilo)), s·(0.8·D + 1.0·H + 0.4·E), m: erkek 1, kadın 0.6; K+/K− "Boyun kalınlığı"; kaynak ve lisans atolye/model/LISANS_CC0.md; diğer veriler B2 ile ortak). "Meme boyutu" sürgüsü yalnız kadında (-1..1, b3_hedef meme-kucuk / meme-buyuk); "Popo boyutu" yalnız kadında (popo-kucuk / popo-buyuk)
- atolye/js/karin.js : B3 "Karın kası" sürgüsü; yalnız ışıkta kabartma, köşeler değişmez, kilo arttıkça kaybolur.
- atolye/js/dengele.js : B3 sayfasında birlikte yükselen sürgüleri kısar (bölge payı 1.5, kol boyu)
- karisim-atolye0.html, atolye/js/atolye_karisim0.js, kas_karisim.js : B3 hacmi + eski kas bağlantı yerleşimi (kas_isci.js, kas_verisi.js ortak)
- karakter-atolyesi.html : ana atölye; atolye/js/atolye_karisim0.js yükler. Eski atölye (atolye.js, kas.js): deney/karakter-atolyesi-eski.html
- karakter-atolyesi-k3.html, atolye/js/k3.js : K3; atölye bedeni (atolye_karisim0.js k3Kopru) kendi iskeletine bağlanır, er.glb Bip01 hareket yönleri aktarılır
- atolye/js/k3_dovus.js : K3 dövüş hareketleri (anahtar duruşlar) ve basit silah modelleri
- atolye/js/k3_teshis.js : K3 otomatik hareket çekimi ve paylaşımı
- atolye/js/k3_el.js : ESKİ parmak kıvırma, artık kullanılmıyor (silinebilir)
- atolye/js/k3_parmak.js : K3 omuz-kol-el ağırlığı, iki elin parmak kemikleri, sapa sarma; verisi atolye/model/kol.json (MPFB2, CC0)
- atolye/js/k3_film.js : K3 film şeridi (12 kare, 6 açı, çaprazda el ve kılıç yolu), esneme haritası, yakın çekimler (boyun-omuz dahil), ZIP paketleme (zip.js); yalnız görüntüler
- atolye/js/k3_film_v3_yedek.js : ZIP öncesi film aracı (geri dönüş için, kullanılmıyor)
- atolye/js/k3_film_v2_yedek.js : önceki film aracı (geri dönüş için, kullanılmıyor)
- atolye/js/b3_test.js : B3 sayfasının tam testi (B2 sayfasını gizli çerçevede okur; zip.js kullanır)
- atolye/js/b3_boyun_test.js : B3 hedefli boyun testi (b3_test.js yükler)
- atolye/js/kas.js : kas belirginliği (arka planda hazırlanan alan, sürgü değişince tek GPU geçişiyle birleştirilir)
- atolye/js/kas_isci.js : kas alanını arka planda hesaplayan Web Worker
- atolye/js/kas_verisi.js : kas gruplarının yerleri (başlangıç-bitiş noktaları, kalınlık, yükseklik)
- atolye/js/duzeltme.js, duzeltme_verisi.js : birleşik sürgü sınırı, kesişme düzeltmeleri, ters yüzey gevşetme
- atolye/js/kesisme.js : sürgü durunca kesişme çözücü
- atolye/js/kesisme_isci.js : çözücüyü arka planda çalıştıran Web Worker
- atolye/js/teshis.js : FPS, takılma ve işlem süresi ölçümü
- atolye/js/teshis_panel.js : teşhis ekranı, rapor kopyalama, test anahtarları, otomatik test
- atolye/js/oran.js : bel/kalça oranı sınırı
- atolye/js/giysi.js : atölyedeki iç giysinin piksel başına boyanması
- atolye/js/kamera.js : atölyede parmakla döndürme, yakınlaşma, çift dokunuş
- deney/insan-deneme.html : gerçek insan modeli denemesi
