# TEKNİK (hangi yazılım, hangi araç, kim, ne zaman)
İlgili: docs/KURALLAR.md, docs/KOD.md, docs/YONTEM.md, docs/GORUNTU.md, docs/ETKILESIM.md, docs/SAVAS.md, docs/SES.md
Yönetici: DURUM.md. Burada değişen karar ilgili dosyayla çelişirse ikisini de düzelt.
"(ö)" öneridir, denenip ayarlanır. "[A2]" docs/PLAN.md aşama numarasıdır.

## T0. Değişmez teknik kararlar
- three.js 0.160.0 (sürüm sabit), ES modülleri, anlaşılır Türkçe isimler.
- Dosyalar tek işli olur. 200 satır bir sınır değil hedeftir; uzayan dosya işine göre ikiye bölünür.
- Her karede yeni nesne oluşturulmaz.
- Ağır üretim parça parça yapılır, oyun donmaz.
- Yeni özellik telefonda FPS'e bakılarak onaylanır.
- Dosya değişince index.html veya import içindeki ?v= numarası artırılır.

## T1. Belge haritası
Tek kaynak: DURUM.md "Belge haritası".

## T2. Yazılım yığını
| Ne | Seçim | Ne için |
|---|---|---|
| Dil | JavaScript (ES modülleri), HTML, CSS, GLSL | Oyun, arayüz, gölgelendirici |
| 3B | three.js 0.160.0 (sabit) | Sahne, model, ışık |
| Çizim | WebGL (WebGLRenderer) | Telefonlarda yaygın. WebGPU şimdilik kullanılmaz |
| Fizik | Kendi basit kodumuz; yetmezse Rapier | YONTEM Y4 |
| Ses | Web Audio (three.js PositionalAudio) | Yönlü ses |
| Kayıt | IndexedDB | Dünya değişiklikleri büyük olur [A2] |
| Yayın | GitHub Pages | Derleme adımı yok |
| Arayüz | HTML/CSS katmanı | Can, harita, yön, düğmeler |

## T3. Araçlar (her şey telefondan; bilgisayar gerektiren araç kullanılmaz)
| Araç | İş |
|---|---|
| Kodla üretim (prosedürel) | Arazi, çadır, ot, taş, eşya, insan ve hayvanın ilk modelleri; ilk tercih (görünüş için docs/KURALLAR.md "Oyun" gerçekçilik kararı önceliklidir) |
| EZ-Tree (MIT lisanslı, tarayıcı) | Ağaç üretme; telefonda rahat çalıştığı denenecek |
| Hazır CC0 model ve animasyon | Küçük dosya, gerçekçi görünümlü olanlar; lisansı kaydedilir |
| ambientCG, Poly Haven | CC0 doku ve gökyüzü; küçük boy indirilir |
| Photopea (tarayıcı) | Doku düzenleme |
| Telefon ses kaydedici | Ses kaydı |
| GitHub (tarayıcı) | Dosya yükleme, yayın |

Blender yalnız Claude'un kendi çalışma ortamında, ekransız (Python `bpy` paketi) kullanılabilir; kullanıcıdan istenmez (28.12 denendi, GLB çıktısı alındı; yeni oturumda yeniden kurulur). MakeHuman uygulaması ve gltf-transform plana alınmaz; MakeHuman'ın hazır ağ verisi kullanılır (docs/KARAKTER.md). Model küçültme gerekirse kodla, Blender'la ya da küçük hazır dosyayla çözülür.

## T3b. Claude ücretsiz planıyla çalışma
- Mesaj hakkı sınırlıdır: her seferinde tek görev; onaydan sonra sıradaki görev yalnız sunulur, açık başlama onayı olmadan yapılmaz (docs/KURALLAR.md "Onay protokolü").
- Yalnız gereken dosyalar gönderilir; bütün depo zip'i gerekmedikçe yüklenmez.
- Kod dosyaları küçük tutulur  (T0), yalnız değişen dosya verilir.
- Hak azalınca "kapat" yazılır (docs/KURALLAR.md "Teslim").

## T4. Kod düzeni (plan; dosya açılınca docs/KOD.md'ye yazılır)
- js/cekirdek/: döngü, zaman, kayıt, girdi
- js/dunya/: arazi, gok, hava, bitki, su
- js/oba/: cadir, ates, hayvan
- js/kisi/: karakter, animasyon, davranis, konusma
- js/savas/: vurus, ok, hasar
- js/etkilesim/: kazma, kesme, toplama, uretim
- js/ses/ (kod), ses/ (dosyalar)
- veri/: esyalar.json, tarifler.json, kisiler.json, sozler.json. Sayılar koda gömülmez, buradan okunur.

## T5. Kim, ne zaman, neden
| İş | Kim | Ne zaman |
|---|---|---|
| Karar (nasıl olsun) | Kullanıcı | Görevden önce |
| Kod ve md yazma | Yapay zekâ | Her görevde |
| GitHub'a yükleme, telefonda deneme, "çalıştı" demek | Kullanıcı | Her görev sonunda |
| Ses kaydı | Kullanıcı ve gönüllüler (izinli) | [A3-A4] |
| Model ve doku seçimi, lisans kaydı | Yapay zekâ önerir, kullanıcı yükler | [A2-A4] |

Yeni oturum: DURUM.md "Yeni oturumda okuma talimatı".

## T6. İnternetsiz oyun ve grafik ayarı
- İlk yüklemeden sonra internetsiz oynanır (service worker) [A4].
- Grafik ayarı: düşük, orta, otomatik.
