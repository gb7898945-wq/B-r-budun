# DURUM (yeni oturum önce burayı okur)

## Proje
Börü Budun: Göktürk döneminde geçen 3B, tek oyunculu, açık dünya oyunu (three.js; bilgisayar ve telefon tarayıcısı). Hafızasını kaybetmiş bir er, fırtınada Asena'nın yol göstermesiyle bir obaya sığınır.
Depo: https://github.com/gb7898945-wq/B-r-budun (mevcut kodun üzerine devam edilir).
**Kullanıcının bilgisayarı ve klavyesi yok:** yazma, yükleme ve deneme yalnız telefondan (test telefonu Samsung Galaxy A16), Claude ücretsiz planıyla.

## Güncel aşama (28.12.2026)
- Aşama 1 bitti. Aşama 2 sürüyor (docs/PLAN.md). Karakter işi K sırasıyla yürüyor (docs/KARAKTER.md): K1, K2 onaylı; **K3 sürüyor**.
- K3'te onaylanan hareketler: Dur, Yürü, Koş, Koş -> Dur, Kılıç vur, Ok at.
- Bilinen eksikler: haydut yapıların içinden geçebiliyor; 600 m'deki dört gözcü noktası yok (2.3); kahraman oba içinde kılıç taşıyor (OBA töre 12, ileride); dallar ve kişiler yer yüksekliğini okumuyor (oba düz olduğu için sorun yok).

## Aktif görev
- [~] **K3: Kılıç savun / omuz-boyun çökmesi** - köprücük kemiği eklendi, telefon testi bekliyor (?v=43): https://gb7898945-wq.github.io/B-r-budun/karakter-atolyesi-k3.html
- Kayıt: docs/KARARLAR.md KR-025. Telefonda: Kılıç savun, Ok at, Kılıç vur (omuz üstü, omuz ucu, boyun kökü, koltuk altı), Ok at'ta elin yanağa değişi, akıcılık.
- Doğrulanan (yalnız bilgisayar tarayıcısı): çökme azaldı; Dur/Yürü/Koş köşe köşe aynı; üst kol baş/gövdeye girmiyor. A16'da denenmedi; FPS ve açılış süresi ölçülmedi.
- Bilinen kalan: omuz ucunda küçük çukur-yumru; Ok at'ta sağ kürek çevresinde esneme biraz arttı; köprücük onaylı Kılıç vur ve Ok at'ın görünüşünü de değiştirir.
- Dosyalar: atolye/js/k3.js, k3_dovus.js, k3_parmak.js, k3_film.js, karakter-atolyesi-k3.html.

### Bekleyen (ayrı görev)
- [~] **Film aracı v4: ZIP indir** - onay bekliyor. Kareler tek tek (klasörlü) + toplu sayfalar tek ZIP'te. Yalnız paketleme; film aracı kodu beden ve hareketi değiştirmez. Bilgisayarda (başsız tarayıcı) denendi; A16'da denenmedi. Dosyalar: atolye/js/k3_film.js, k3.js, karakter-atolyesi-k3.html (şimdi ?v=43 ile yüklenir). Geri dönüş: atolye/js/k3.js içinde `k3_film.js?v=5` yerine `k3_film_v3_yedek.js?v=1`.

### Kılıç savun geçmişi
- v38 reddedildi: ön kol burulması, mekanik hareket (docs/KARARLAR.md "Kılıç savun").
- v39: bilek dönüşü kısa yoldan; kaldırma, darbeyi karşılama, gevşeme, iniş; hafif gövde ve diz katkısı; daha yumuşak çıkış.
- v40 (onaylanmadı, yaması kaldırıldı): kalkık sağ omzun üstündeki çukur için yalnız bu harekette açılan düzeltici biçim (docs/KARARLAR.md "Kılıç savun: sağ omuz çukuru").

## Son onaylanan görev
- [x] Film + esneme aracı v3 (6 açı, boyun-omuz sabit yakın çekimi) - 29.12, telefonda çalıştı, bütün açılardan görüntü alındı. Kılıç savun'un onayı DEĞİLDİR.
- [x] K3: Ok at (Türk usulü) - 29.12, A16, v38. Gövde/kalça/bacak/ayak yana dönüşü, kiriş elinin yanağa yaklaşması (yüze girmeden), sağ dirsek/omuz (pazı katlanması gidermiş), kiriş çizgisinin üst kısmı (göz hizasından geçmeden) - hepsi onaylandı. Ayrıntı: docs/KARARLAR.md "Ok at: gövde dönüşü, yanak teması, dirsek, kiriş".

## Sıradaki görev
- [ ] K3: Kalkan savun. Ardından sırayla: Kalkan vur, Yumruk, El savun, Kiriş boğma (ok atılan yayın kirişiyle, yay elde; "yasak küre" tekniği burada da işe yarayabilir).

## Bekleyen onaylar
"çalıştı" yalnız **aktif görevi** onaylar; aşağıdakiler ayrıca adıyla onaylanır.
- [~] 2.3.4.2 kahraman yüzü ve parmakla döndürme (telefonda denenmedi).
- [~] K3 atalet ve takip hareketi (A16'da canlı izlenecek).
- Eski atölye denemelerinin (B, B2, K2.3 teşhisleri, test düğmeleri) onay kaydı yok; işaretleri değiştirilmedi (docs/raporlar/GECMIS_KAYIT.md).

## Değişmez teknik kararlar (ana kaynak: docs/TEKNIK.md T0)
- three.js 0.160.0 sabit, ES modülleri, anlaşılır Türkçe isimler; dışa açık fonksiyon adları değişmez.
- Her karede yeni nesne yok; ağır üretim parçalı; dosya değişince ?v= artar.
- Öncelik: takılma yok > akıcı hareket > görüntü kalitesi. Her şey Göktürk dönemine uygun ve gerçekçi (docs/KURALLAR.md "Oyun").

## Çalışma ve onay protokolü (ayrıntı: docs/KURALLAR.md)
1. Claude tek görevi yapar ve sunar: görev `[~]` "onay bekliyor".
2. Kullanıcı telefonda dener.
3. Kullanıcı "çalıştı" der: o görev onaylanır, `[x]` olur.
4. Claude sıradaki görevi yalnız sunar; görev `[ ]` kalır.
5. Kullanıcı açıkça "başla / devam et" demeden yeni göreve başlanmaz.
"çalıştı" yalnız o anki görevi onaylar; "çalıştı" denmeden `[x]` konmaz.

## Yeni oturumda okuma talimatı
1. Bu dosyayı oku; aktif görevi ve sırayı belirle.
2. docs/KARARLAR.md "Karar dizini"ni tara, görevle ilgili KR kayıtlarını oku ve planda numaralarını yaz (docs/KURALLAR.md "Görev öncesi hafıza taraması"). Aşağıdaki haritadan yalnız o görevin belgelerini (mümkünse yalnız ilgili başlığı) iste veya aç.
3. Kod dosyasını yalnız görev gerektiriyorsa aç; hangisi olduğuna docs/KOD.md'den bak.
4. Deponun tamamını tarama, ZIP'i yeniden inceleme, ilgisiz dosya ve eski rapor açma.
5. İş bitince yalnız etkilenen belgeleri güncelle.
Görmediğin içeriği tahmin etme. Belgelerin "İlgili" satırındaki dosyaları yalnız görev gerektiriyorsa aç.

## Belge haritası
Aksi yazmadıkça belgeler docs/ altındadır.

| Görev | Oku |
|---|---|
| Her yeni görev | KURALLAR, KARARLAR dizini ve ilgili KR kayıtları |
| Her kod görevi | KURALLAR, KOD, ilgili kod dosyası |
| Bir işi düzeltmek ya da yeniden denemek | KARARLAR, ilgili KR kayıtları |
| Karakter atölyesi (K1-K10) | KARAKTER |
| Aşama planı, açık alt görevler, beklenen dosyalar | PLAN |
| Görsel, hız, model, etkileşim yöntemi | YONTEM ilgili başlık |
| Yazılım, araç, iş bölümü | TEKNIK |
| 1.x düzeltmeleri | GORSEL, MEKANIK, KAHRAMAN, KISILER, HIKAYE ilgili başlık |
| 2.1 Vadi | harita, DOGA, GORSEL G5 |
| 2.2 Oba | harita, OBA, GORSEL G2 |
| 2.3-2.4 Kişiler, görevler | KISILER, HIKAYE, MEKANIK M5, M6 |
| 2.5 Kayıt | MEKANIK M9 |
| 2.6 Açılış sineması | HIKAYE, GORSEL G4 |
| Işık, gök, arazi, ağaç, renk | GORUNTU |
| Kazma, odun, ateş, çadır, üretim | ETKILESIM |
| Savaş | SAVAS |
| Ses ve konuşma | SES |
| Hazır kütüphane | DEPOLAR |
| Aşama 3-4 | PLAN, sonra konuya uyan belge |
| Lisans kaydı | model/KAYNAK.md, atolye/model/LISANS_CC0.md |
| Geçmiş (yalnız gerekirse) | raporlar/GECMIS_KAYIT, oradan ilgili ATOLYE_* / KAS_DEGERLENDIRME |
