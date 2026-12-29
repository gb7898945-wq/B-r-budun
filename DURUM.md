# DURUM (yeni oturum önce yalnız burayı okur)

## Proje
Börü Budun: Göktürk döneminde geçen 3B, tek oyunculu, açık dünya oyunu (three.js; bilgisayar ve telefon tarayıcısı). Hafızasını kaybetmiş bir er, fırtınada Asena'nın yol göstermesiyle bir obaya sığınır.
Depo: https://github.com/gb7898945-wq/B-r-budun (mevcut kodun üzerine devam edilir).
**Kullanıcının bilgisayarı ve klavyesi yok:** yazma, yükleme ve deneme yalnız telefondan (test telefonu Samsung Galaxy A16), Claude ücretsiz planıyla.

## Güncel aşama (28.12.2026)
- Aşama 1 bitti. Aşama 2 sürüyor (docs/PLAN.md). Karakter işi K sırasıyla yürüyor (docs/KARAKTER.md): K1, K2 onaylı; **K3 sürüyor**.
- K3'te onaylanan hareketler: Dur, Yürü, Koş, Koş -> Dur, Kılıç vur.
- Bilinen eksikler: haydut yapıların içinden geçebiliyor; 600 m'deki dört gözcü noktası yok (2.3); kahraman oba içinde kılıç taşıyor (OBA töre 12, ileride); dallar ve kişiler yer yüksekliğini okumuyor (oba düz olduğu için sorun yok).

## Aktif görev
- [~] **K3: Ok at (Türk usulü)** - v37 telefon testi yapıldı (el yolu düzeldi, onaylı); kiriş için yeni deneme (v38) hazırlandı, henüz test edilmedi. Sayfa ?v=38: https://gb7898945-wq.github.io/B-r-budun/karakter-atolyesi-k3.html
- Kullanıcı tarifi (28.12, ekran görüntüleriyle): Türk tekniği; isabet için yan durur, oku yanağa kadar çeker, el gözün hemen altında yanağa bastırılır.
- v37 telefon testi (29.12): el hareketi düzeldi, yanağın içinden geçmiyor - BU DÜZELTME KORUNACAK, dokunulmuyor. Ancak kirişin, elin tuttuğu noktanın ÜSTÜNDEKİ kısmı göz hizasından yüzün içinden geçiyordu (yalnız el değil, kirişin kendisi de kontrol edilmeliydi).
- v38 (deneme, test bekliyor): kiriş çizimi 3 düz noktadan (üst uç, el noktası, alt uç) 4 noktaya çıkarıldı (atolye/js/k3_dovus.js, silahKoy). Üst uç ile el noktası arasındaki segmentin baş merkezine en yakın noktası bir küreye (yarıçap 1.0 dm) girerse araya bir kıvrım noktası eklenip küre yüzeyine itiliyor; girmiyorsa kıvrım noktası düz çizginin ortasında kalıyor (görünüşte fark yok). Baş konumu artık gerçek kemik dönüşünden alınıyor (k3.js, kemik[4]), durus()'teki yaklaşık hesaptan değil. El hareketi (nisanAl, yasak küre), dirsek kutbu (rp), yay geometrisi ve ok yönüne dokunulmadı.
- Doğrulayabildiğim: kod okunarak kirişin önceden yalnızca 3 düz noktayla çizildiği ve üst segmentin hiç kontrol edilmediği doğrulandı. Görsel/telefon testi yapılamadığından küre yarıçapının (1.0 dm) pratikte yeterli olup olmadığı doğrulanamadı.
- Telefonda özellikle bakılacak: kirişin üst kısmı artık göz/yüz hizasından geçiyor mu, el hareketi (v37) hâlâ bozulmadı mı, omuz (v36) hâlâ bozulmadı mı.
- Dosyalar: atolye/js/k3.js (son objesine gerçek baş konumu eklendi), k3_dovus.js (kiriş çizimi 4 noktaya çıkarıldı, kıvrım hesabı eklendi), k3_parmak.js.
- Tekrar etme (docs/KARARLAR.md): parmak ucunu kanca gibi aşırı bükme; göğüs-kol geçiş ağırlığında yırtılma yapan eski denemeyi yineleme (bu yüzden tüm düzeltmeler ağırlığa değil IK/çizim noktalarına yapıldı).

## Son onaylanan görev
- [x] K3: Kılıç vur (28.12, A16).

## Sıradaki görev
- [ ] K3: Kılıç savun. Ardından sırayla: Kalkan savun, Kalkan vur, Yumruk, El savun, Kiriş boğma (ok atılan yayın kirişiyle, yay elde).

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
4. Claude aynı cevapta sıradaki görevi yapıp sunar; yeni görev `[~]` olur. Döngü sürer.
"çalıştı" denmeden `[x]` konmaz ve sıradakine geçilmez.

## Yeni oturumda okuma talimatı
1. Yalnız bu dosyayı oku ve aktif görevi belirle.
2. Aşağıdaki haritadan yalnız o görevin belgelerini (mümkünse yalnız ilgili başlığı) iste veya aç.
3. Kod dosyasını yalnız görev gerektiriyorsa aç; hangisi olduğuna docs/KOD.md'den bak.
4. Deponun tamamını tarama, ZIP'i yeniden inceleme, ilgisiz dosya ve eski rapor açma.
5. İş bitince yalnız etkilenen belgeleri güncelle.
Görmediğin içeriği tahmin etme. Belgelerin "İlgili" satırındaki dosyaları yalnız görev gerektiriyorsa aç.

## Belge haritası
Aksi yazmadıkça belgeler docs/ altındadır.

| Görev | Oku |
|---|---|
| Her kod görevi | KURALLAR, KOD, ilgili kod dosyası |
| Bir işi düzeltmek ya da yeniden denemek | KARARLAR, yalnız ilgili başlık |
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
