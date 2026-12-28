# DURUM (yeni yapay zekâ önce burayı okur)

## Oyun
3D, tek oyunculu, açık dünya Göktürk oyunu. Hafızasını kaybetmiş bir er, fırtınada Asena'nın yol göstermesiyle bir obaya sığınır. three.js, bilgisayar ve telefon tarayıcısı. Depo: https://github.com/gb7898945-wq/B-r-budun
Depodaki mevcut kodun üzerine devam edilir.
Çalışma ortamı: yalnız telefon, Claude ücretsiz planı (docs/TEKNIK.md T3, T3b).
**Önemli:** Kullanıcının fiziksel klavyesi ve bilgisayarı yok; kod yazma, GitHub'a yükleme ve oyunu deneme dahil her şey telefon tarayıcısından yapılır. Oyunun hedef kitlesi bilgisayar ve telefon olabilir, ama geliştirme ve test tamamen telefon + dokunmatik ekran ile yürür. Klavye gerektiren bir görev (ör. 1.2.2) yazıldığında, kullanıcının o anda telefonda test edebileceği bir yol (geçici dokunmatik düğme vb.) da birlikte verilir; yalnızca kod yazılıp "bilgisayarda dene" denmez.

## Sohbet düzeni (yapay zekâ bunu kendiliğinden uygular)
**Başlarken**
1. SIRADAKİ GÖREV'e bak. Aşağıdaki rehberden yalnız gereken dosya ve bölümü seç.
2. Gerekenleri tek mesajda iste. Görmediğin içeriği tahmin etme.

**Çalışırken**
3. Yalnız sıradaki görevi yap. Kısa, Türkçe, adım adım anlat.
4. Kullanıcı "çalıştı" demeden tik koyma. Kodu verilmiş, onay bekleyen görev `[~]` ve "onay bekliyor" ile gösterilir.
- Kullanıcı "çalıştı" deyince yalnız tik için DURUM.md verme: aynı cevapta sıradaki görevi yap. O görevle verilen DURUM.md'de onaylanan `[x]`, yeni yapılan `[~]` olur.

**Sohbet yarıda kesildiyse**
- DURUM.md'de tiki olmayan sıradaki görev bitmemiş sayılır. Depodaki ilgili dosyaları iste, eksik veya yarım mı kontrol et, görevi tamamla.

**Bitirirken (kullanıcı istemeden)**
5. Değişen her dosyayı tam ver: kodlar ve md'ler. Kodu sohbete açık yazma, indirilebilir dosya olarak sun. Hangi klasöre yükleneceğini yaz.
6. DURUM.md'yi güncelle: tik, sıradaki görev, dosyalar, hata, son not.
7. Yeni dosya açıldıysa docs/KOD.md'ye, yeni karar çıktıysa ilgili md'ye ekle.
8. Kullanıcı "kapat" derse (hakkı azaldıysa) yarım işi "Son not"a yaz ve güncel DURUM.md'yi ver.

## Teslimde bağlantılar (her zaman)
- Verilen her dosya grubunun yanında yükleneceği klasörün tıklanır yükleme bağlantısı yazılır (kullanıcı tıklar, sayfa açılır, dosyaları yükler).
- Her teslimde atölye bağlantısı da verilir: https://gb7898945-wq.github.io/B-r-budun/karakter-atolyesi.html
- K2.3-B deneme sayfası: https://gb7898945-wq.github.io/B-r-budun/deney/karakter-atolyesi-b.html
- K2.3-B2 sayfası: https://gb7898945-wq.github.io/B-r-budun/karakter-atolyesi-b2.html
- B3 deneme sayfası: https://gb7898945-wq.github.io/B-r-budun/karakter-atolyesi-b3.html
- K3 hareket sayfası: https://gb7898945-wq.github.io/B-r-budun/karakter-atolyesi-k3.html
- Eski atölye (yedek): https://gb7898945-wq.github.io/B-r-budun/deney/karakter-atolyesi-eski.html
- Karışım atölye 0: https://gb7898945-wq.github.io/B-r-budun/karisim-atolye0.html
- Otomatik test sayfası: https://gb7898945-wq.github.io/B-r-budun/deney/karakter-atolyesi-test.html
- Yeni bir klasör açılırsa bağlantısı buraya eklenir.

| Klasör | Yükleme bağlantısı |
|---|---|
| Ana sayfa (index.html, karakter-atolyesi*.html, DURUM.md, README.md) | https://github.com/gb7898945-wq/B-r-budun/upload/main |
| deney | https://github.com/gb7898945-wq/B-r-budun/upload/main/deney |
| docs/ (proje belgeleri) | https://github.com/gb7898945-wq/B-r-budun/upload/main/docs |
| docs/raporlar/ (atölye raporları) | https://github.com/gb7898945-wq/B-r-budun/upload/main/docs/raporlar |
| js | https://github.com/gb7898945-wq/B-r-budun/upload/main/js |
| atolye/js | https://github.com/gb7898945-wq/B-r-budun/upload/main/atolye/js |
| js/kisi | https://github.com/gb7898945-wq/B-r-budun/upload/main/js/kisi |
| veri | https://github.com/gb7898945-wq/B-r-budun/upload/main/veri |
| model | https://github.com/gb7898945-wq/B-r-budun/upload/main/model |
| atolye/model | https://github.com/gb7898945-wq/B-r-budun/upload/main/atolye/model |

## Hangi görevde hangi dosya (yalnız bunları iste)
| Görev | İste |
|---|---|
| Her kod görevi | docs/KURALLAR.md, docs/KOD.md, ilgili kod dosyası |
| Görsel, hız, model, etkileşim | YONTEM ilgili başlık |
| 1.1 | GORSEL G1, G4, G5 |
| 1.2 | GORSEL G2, G3; MEKANIK M1 |
| 1.3 | GORSEL G7 |
| 1.4 | KISILER, HIKAYE; MEKANIK M5, M6 |
| 1.5 | MEKANIK M2, M3; KAHRAMAN |
| 2.1 | harita, DOGA, GORSEL G5 |
| 2.2 | harita, OBA, GORSEL G2 |
| 2.3-2.4 | KISILER, HIKAYE; MEKANIK M5, M6 |
| 2.5 | MEKANIK M9 |
| 2.6 | HIKAYE, GORSEL G4 |
| Karakter atölyesi (K1-K10) | KARAKTER |
| Yazılım, araç, iş bölümü | TEKNIK |
| Işık, gök, arazi, ağaç, renk | GORUNTU |
| Kazma, odun, ateş, çadır, üretim | ETKILESIM |
| Savaş | SAVAS |
| Ses ve konuşma | SES |
| Hazır kütüphane seçimi | DEPOLAR |
| Aşama 3-4 | PLAN, sonra oradaki konuya uyan dosya |

Dosyayı parça parça okuyabiliyorsan önce yalnız başlıklara bak, sonra tablodaki bölümü (ör. G3, M1) oku. Okuyamıyorsan yalnız gereken dosyayı iste.

## Görevi anlama
Kodlamadan önce en fazla 5 maddeyle "bitince ne görülecek" yaz. Dosyalarda yazmayan bir görsel ya da mekanik ayrıntı gerekiyorsa en fazla 3 soru sor; cevabı docs/GORSEL.md veya docs/MEKANIK.md'ye ekle.

Her md'nin başında "İlgili" satırı vardır. O dosyaları yalnız görev gerektiriyorsa iste.

**Yeni md:** Konu büyürse oluştur, bu tabloya ve ilgili dosyaların "İlgili" satırına ekle. Aynı bilgiyi iki dosyada tutma.

## Şu an
- Son not (28.12, K3 ok at, Türk usulü): [x] Kılıç vur ONAYLANDI (A16). Ok at yeniden düzenlendi: gövde yan, yay kolu uzanık, kiriş sağ gözün altında yanağa çekilir, mandal (başparmak kirişte, işaret parmağı üstünde kilit), ok yayın sağından ve yay elinin üstünden geçer. atolye/js/k3.js, k3_dovus.js, k3_parmak.js. Bilgisayar ortamındaki tarayıcıda bakıldı. [~] ONAY BEKLİYOR (A16): Ok at. Sayfa ?v=33.
- Son not (28.12, K3 kavrama 3): A16 görüntülerinde sıkma yanlış, serçe parmağı hatalı bulundu. Parmaklar sırayla birbirine yanaşıyor (yana dönüş eklendi), uç boğum orta boğuma bağlı, serçe yüzük parmağının altında sarıyor, sap biraz inceltildi (0.16). atolye/js/k3_parmak.js, k3_dovus.js. Bilgisayar ortamındaki tarayıcıda altı yönden bakıldı. [~] ONAY BEKLİYOR (A16). Sayfa ?v=32.
- Son not (28.12, K3 sıkı kavrama): tutuş gevşek bulundu. Parmak açıları artık gerçek deri noktalarından hesaplanıyor, boğumlar sapa bastırıyor, sap avuç etine daha çok gömülüyor (atolye/js/k3_parmak.js, SIKI değeri). Bilgisayar ortamındaki tarayıcıda bakıldı. [~] ONAY BEKLİYOR (A16). Sayfa ?v=31.
- Son not (28.12, K3 avuçla kavrama): kılıç yalnız parmaklarla tutuluyordu. Sap artık avuçta çapraz yatıyor, parmaklar boğum boğum sarıyor. atolye/js/k3_parmak.js kavrama türleri: guc (kılıç, yay, kalkan), yumruk, okCek (başparmak çekişi, Ok at sağ el), cimdik ve kanca (hazır, henüz harekette yok). Bilgisayar ortamındaki tarayıcıda Kılıç vur, Yumruk, Ok at elleri yakından bakıldı. [~] ONAY BEKLİYOR (A16). Sayfa ?v=30.
- Son not (28.12, K3 bilek ve tutuş): A16 görüntülerinde Kılıç vur sonunda bilek ters dönüyordu, başparmak sapla parmakların altında kalıyordu. Vuruş sonunda namlu ön kolla aynı doğrultuya gelmiyor, bileğin dönüşü sınırlandı (atolye/js/k3_dovus.js); sap tutarken başparmak işaret parmağının üstünden sarıyor, parmak uçları daha çok kapanıyor (atolye/js/k3_parmak.js). Bilgisayar ortamındaki tarayıcıda yalnız Kılıç vur bakıldı: en yüksek esneme omuz x2.6, dirsek x2.1. [~] ONAY BEKLİYOR (A16): Kılıç vur. Sayfa ?v=29.
- Son not (28.12, K3 dirsek kıvrımı): v26 A16'da çalıştı, ön kol burulması giderildi; iki dirsekte sert kıvrım çizgisi vardı. Dirsek çevresinde ağırlıklar yumuşatıldı (atolye/js/k3.js). Bilgisayar ortamındaki tarayıcıda Kılıç vur en yüksek esneme x3.4 -> x2.6. [~] ONAY BEKLİYOR (A16). Sayfa ?v=27. Sırada: Ok at göğüs bozulması.
- Son not (28.12, K3 ön kol burulması): A16'da v25'te ön kol burulup inceliyordu. Dirsek menteşe gibi bükülecek şekilde düzeltildi (atolye/js/k3_dovus.js), üst kola burulma kemiği eklendi. Bilgisayar ortamındaki tarayıcıda yakın çekimde ön kol düzeldi; dirsek içi kıvrımda esneme x3.4-3.7 görünüyor. Ok at göğüs x8.9 (sırada). [~] ONAY BEKLİYOR (A16): Kılıç vur. Sayfa ?v=26.
- Son not (28.12, K3 iki el + kol ağırlıkları): kullanıcı ilk parmak denemesini beğenmedi (uçlar kanca gibi, sol el eski, yapıda bozulma). İki ele parmak kemiği bağlandı, uç boğum bükümü azaltıldı, omuz-kol-el ağırlığı MPFB2'den alındı (atolye/model/kol.json), ön kola burulma kemiği eklendi. Bilgisayar ortamındaki tarayıcıda en yüksek esneme: Kılıç vur x8.5 -> x3.2, Kalkan savun x1.7, Ok at x7.4 (göğüs, düzeltilecek). [~] ONAY BEKLİYOR (A16): Kılıç vur, iki el. Sayfa ?v=25.
- Son not (28.12, K3 sağ el parmakları): Kılıç vur telefonda ONAYLANMADI (sağ kol bozuk, parmaklar plastik gibi uzuyor). 1. adım: sağ ele MPFB2 parmak kemikleri ve ağırlıkları bağlandı (atolye/js/k3_parmak.js, atolye/model/el_r.json); parmak sapa değince duruyor, kılıç yönü elin sap eksenine bağlandı. Bilgisayar ortamındaki tarayıcıda yalnız Kılıç vur denendi. [~] ONAY BEKLİYOR (A16). Sayfa ?v=24. Onaydan sonra 2. adım: sağ dirsek ve omuz (dirsek x6.0 duruyor); sonra sol el ve diğer hareketler.
- Son not (28.12, K3 kılıç vur): dirsekler aşırı katlanıyordu; yalnız bu hareketin el hedefleri açıldı (k3_dovus.js). Bilgisayar ortamındaki tarayıcıda en yüksek esneme x19.4 -> x6.5. Ağırlıklar değişmedi. [~] ONAY BEKLİYOR: A16'da Kılıç vur. Sırada kılıç savun. Sol el bele yaslı görünüyordu, yanda serbest duruyor. Sayfa ?v=23.
- Son not (28.12, K3 koşu dizi): diz bükülme geçişi genişletildi (k3.js EKLEM 0.6 -> 0.8). Bilgisayar ortamındaki tarayıcıda diz: Koş x6.2 -> x4.9, Yürü x3.6 -> x2.7, Koş -> Dur x2.4 -> x2 altı. Koşuda arka koltuk altı x4.4 duruyor. [x] ONAYLANDI (28.12, A16): Koş ve Koş -> Dur. Sayfa ?v=21.
- Son not (28.12, K3 koltuk altı): yürürken omuz esnemesi için koltuk altında kemik ağırlıkları komşu köşelerle yumuşatıldı (atolye/js/k3.js, koltukYumusat; omuz üstü değişmez). Bilgisayar ortamındaki tarayıcıda en yüksek esneme: Yürü x11.4 -> x2.7, Dur x3.0 -> x2.6, Koş x3.8 -> x4.4 (bozuk nokta sayısı 116 -> 47). Dövüş hareketlerinde hâlâ yüksek (x8.5-x19), ayrı iş. [x] ONAYLANDI (28.12, A16): Yürü; ayak x3.6, boyun x1.7 kabul. Sayfa ?v=20.
- Son not (28.12, K3 omuz/ayak - YARIM, yeni sohbete devredildi): "🎞 Film + esneme" ile A16'da sırayla test ediliyor.
  - Dur: doğrulandı, k3.js ORİJİNAL haliyle (hiç değişiklik yok) kabul edildi — omuz x1.6-x1.9, boyun hafif sarı, kabul edilen küçük eksiklik.
  - Yürü/ayak: ayak bileği-parmak geçiş bandı (k3.js, "Ayak parmağı" bloğu) 0.75-1.1 → 0.55-1.3 yapıldı, x6.7 → x3.6'ya düştü, v19'da A16 doğrulaması BEKLENİYOR. Daha da genişletmek (0.4-1.45) denendi, bir karede x27.5'e sıçradı, geri alındı — bandı daha çok genişletmek çözüm değil, 0.55-1.3'te durulacak.
  - Yürü/omuz: x11.9 (Dur'daki x1.6'dan çok kötü, kol sallanınca ortaya çıkıyor). 3 kez denendi (göğüs-kola geçiş ağırlığı), her seferinde ya mesh yırtılması ya kalıcı şekil bozukluğu çıktı, hepsi geri alındı. SIRADAKİ: yeni sohbet kod yazmadan önce adım adım plan sunup onay alacak (kullanıcı bunu istedi).
  - Koş ve Koş → Dur: yalnız bir kez görüldü (ayak lekesi x7.6/x4.0, omuz da var), üç-görsel testiyle tam doğrulanmadı.
  - Vuruş hareketleri (k3_dovus.js ile ilgili atalet/takip notları, bir önceki oturumdan): bu oturumda hiç test edilmedi.
  - Dosyalar: atolye/js/k3.js (ayak bandı değişikliği var, omuzda değişiklik YOK), karakter-atolyesi-k3.html (?v=19).
  - Yeni sohbet: SIRADAKİ GÖREV'den devam et, bu notu oku, A16 sonucunu bekle.
- Son not (28.12, K3 atalet ve takip hareketi): vuruş temas anına hızlanıp sonra yavaşlıyor; gövde önden, kol ve silah arkadan gelip hafif aşıyor (k3_dovus.js yaylar); koşudan durunca kollar ve baş geriden oturuyor (k3.js). Teşhis karesi hareketi göstermez, telefonda canlı izlenecek. [~] ONAY BEKLİYOR.
- Son not (28.12, K3 koşu kolları): kullanıcının yeni teşhis görüntüleri bilgisayar ortamındakiyle aynı çıktı. Koşuda eller karnın ve kasığın önünden geçiyordu, kollar dışa açıldı (k3.js). [~] ONAY BEKLİYOR.
- Son not (28.12, K3 el ve tutuş): parmaklar tek tek bükülüyor (yumruk kapanıyor), avuç yönü ayarlandı, kılıç/yay/kalkan avucun içine alındı, kalkan ve gard yüzün altına indi (k3_el.js, k3_dovus.js). Teşhis görüntüleri bilgisayar ortamındaki tarayıcıda üretilip bakıldı. Kalan: vuruşlar biraz sert, rakip yok. [~] ONAY BEKLİYOR, A16'da denenmedi.
- Son not (28.12, K3 teşhis 2): yüzü kapatan el/kalkan/yay konumları aşağı alındı, yumruk daha çok kapanıyor. [~] ONAY BEKLİYOR, A16'da denenmedi.
- Son not (28.12, K3 teşhis düzeltmeleri): teşhis sayfalarındaki sorunlar giderildi: el hedefli kol hesabı (k3_dovus.js), parmak kıvırma (k3_el.js), ayak parmağı bükülmesi, kalkan/kılıç yeri, ok, yayın kendisiyle boğma. Kalan: vuruşlar biraz sert, rakip yok. [~] ONAY BEKLİYOR, A16'da denenmedi.
- Son not (28.12, K3 teşhis): K3 sayfasına '📷 Teşhis görüntüsü' düğmesi eklendi (atolye/js/k3_teshis.js): tüm hareketleri önden ve yandan çeker, Paylaş ile gönderilir. Bilinen sorunlar: parmaklar açık/gergin, ayak parmak ucu bükülmüyor. [~] ONAY BEKLİYOR.
- Son not (28.12, yürüme+koşma 2): telefonda diz bükülürken bozulma ve parmak ucunda yürüme görüldü; diz/dirsek/bilek ağırlığı eklemde paylaştırıldı, ayak tabanı düz bırakıldı. [~] ONAY BEKLİYOR.
- Son not (28.12, K3 sırayla düzeltme): tüm hareketler sorunlu bulundu; tek tek düzeltilecek. 1) yürüme+koşma: tabanlar yere oturtuldu [~] ONAY BEKLİYOR. Sırada: kılıç vur, kılıç savun, ok at, kalkan savun, kalkan vur, yumruk, el savun, boğma. Boğma, ok atılan yayın kendisiyle (yayın kirişiyle, yay elde) yapılacak.
- Son not (28.12, K3 dövüş): geçişler yumuşatıldı, kalkış/duruş salınımı eklendi; 8 dövüş hareketi (atolye/js/k3_dovus.js): kılıç vur/savun, ok at, kalkan savun/vur, yumruk, el savun, kiriş boğma. Parmaklar henüz kapanmıyor. [~] ONAY BEKLİYOR, A16'da denenmedi.
- Son not (28.12, K3 hareket 2): sayfa telefonda iyi bulundu, yürüme/koşma sahte göründü; aktarım burulmayı da taşıyacak şekilde değişti, ayak hızına bağlı zemin eklendi. [~] ONAY BEKLİYOR, A16'da denenmedi.
- Son not (28.12, K3): K2 onaylandı, kas sistemi şimdilik yeterli (kas işine dönülmez). karakter-atolyesi-k3.html: atölye bedeni iskelete bağlı, er.glb Bip01 dur/yuru/kos hareketi aktarılıyor (atolye/js/k3.js). [~] ONAY BEKLİYOR, A16'da denenmedi.
- Son not (28.12, ana atölye): karakter-atolyesi.html artık Karışım kodunu (atolye/js/atolye_karisim0.js) açıyor; eski atölye deney/karakter-atolyesi-eski.html. [x] ONAYLANDI (28.12).
- Son not (28.12): Karışım atölye 0'a eski atölyedeki El ve Ayak kasları taşındı. [x] ONAYLANDI (28.12).
- Son not (27.12, Karışım atölye 0): boyun, trapez ve yüz kası sürgüleri eklendi; trapez sürgüsü artık omuz-boyun arasına hacim de veriyor. [x] ONAYLANDI (28.12).
- Son not (27.12, Karışım atölye 0): ayrı sayfa karisim-atolye0.html; B3 hacmi + eski atölyenin kas bağlantı yerleşimi (lif yok, oluk soluk). [x] ONAYLANDI (28.12).
- [x] ONAYLANDI (27.12): B3 sürgü dengeleme.
- Son not (27.12, sürgü dengeleme): B3 sayfasında birlikte yükselen sürgüler otomatik kısılıyor (atolye/js/dengele.js). Tek sürgü kısılmaz. [x] onaylandı.
- [x] ONAYLANDI (27.12): B3 Boyun Biçimi, Meme boyutu, Popo boyutu, Karın kası; depo temizliği (sayfalar telefonda açılıyor).
- SIRADAKİ GÖREV: docs/KARAKTER.md K3 telefonda onay — şu an "Film + esneme" ile tek tek hareket testi sürüyor (yukarıdaki "K3 kılıç vur" notuna bak). 2.3.4.2 parmakla döndürme de telefonda onay bekliyor.
- Karakter işi: 2.3.4.2 - 2.3.4.4 artık docs/KARAKTER.md sırasıyla yürür.
- Dosyalar: index.html, js/ana.js, js/arazi.js, js/oba.js, js/girdi.js, js/hareket.js, js/bakis.js, js/cubuk.js, js/konusma.js, js/odun.js, js/kilic.js, js/can.js, js/kisi/karakter.js, js/kisi/npc.js, js/kisi/haydut.js, js/gunluk.js, js/kisi/gercek.js, js/kisi/yuz.js, js/kisi/bicim.js, js/yuz_paneli.js, veri/sozler.json (bkz. docs/KOD.md)
- Bilinen hata/eksik: Haydut yapıların içinden geçebiliyor. 600 m'deki dört gözcü noktası henüz yok (kişilerle, 2.3). Kahraman oba içinde kılıç taşıyor (OBA töre 12, ileride). js/kisi/kilic.js kullanılmıyor (js/kilic.js'nin kopyası), silinebilir. Dallar ve kişiler yer yüksekliğini okumuyor (oba düz olduğu için sorun yok).
- Son not (27.12, depo temizligi 3): eski denemeler (B atolyesi, test sayfasi, insan denemesi) deney/ altina tasindi. ONAYLANDI [x] (27.12).
- Önceki not (27.12, depo temizligi 2): atölye kodu atolye/js/, verisi atolye/model/ altına taşındı; sayfa adresleri aynı. ONAY BEKLİYOR [~]: sayfalar telefonda denenmedi.
- Önceki not (27.12): B3 sayfasına "Karın kası" sürgüsü eklendi (kadın ve erkek). ONAY BEKLİYOR [~], A16'da denenmedi.
- Önceki not (27.12): B3 sayfasına yalnız kadında "Popo boyutu" sürgüsü eklendi. ONAY BEKLİYOR [~], A16'da denenmedi.
- Önceki not (27.12): B4 kas sertliği / lif denemesi İPTAL edildi ve silindi. B3 sayfasına yalnız kadında "Meme boyutu" sürgüsü eklendi. ONAY BEKLİYOR [~], A16'da denenmedi.
- Önceki not (27.12, B3 Boyun Biçimi %50): neck-scale-depth-incr ve neck-scale-horiz-decr (MPFB2 30c159e, CC0) b3_hedef'e eklendi; sürgü "Boyun Biçimi", Tüm kaslar dışında; çevre payı sınırı kalktı. ONAY BEKLİYOR [~], A16'da denenmedi. Dosyalar GitHub'da (f2d5840); birleşik geometri testi tekrarlandı, D/H lisans kaydı ve docs/KOD.md güncellendi.
- Önceki not (27.12, B3 boyun testi 2. aşama): B3 sayfasına "BOYUN TESTİ (2. aşama)" düğmesi eklendi (atolye/js/b3_boyun_test.js; kalınlık -1/0/1 x boyun 0/1, erkek-kadın, ZIP), ONAY BEKLİYOR [~]. Bilgisayar tarayıcısında 36 görüntü, tekrar 12/12 aynı, boyun sürgüsü 6/6 durumda geometriyi değiştirdi; A16'da denenmedi. Kalınlık 1 iken boyun yalnız enseyi ekliyor (önden neredeyse görünmüyor). B3 geometrisi değişmedi.
- Önceki not (27.12, B3 tam test): B3 sayfasına "TAM TESTİ BAŞLAT" düğmesi eklendi (atolye/js/b3_test.js; geometri, 32 WebGL görüntüsü, performans, ZIP), ONAY BEKLİYOR [~]. Bilgisayar tarayıcısında (yazılımsal ekran kartı, kısaltılmış süre) tamamlandı: B2-B3 boyun 0 farkı 20/20 durumda 0, 32/32 görüntü dolu. A16'da denenmedi. Sıradaki: kullanıcı A16'da testi çalıştırır, ZIP'i değerlendirmeye gönderir. B3, anatomik hedefler, oran.js, oran_b3.js, B2 değişmedi; trapez (B3.2) ve K3'e geçilmedi.
- Önceki not (26.12, B3): B3.0 + B3.1 yapıldı (docs/raporlar/ATOLYE_B3_RAPOR.md), ONAY BEKLİYOR [~]: karakter-atolyesi-b3.html, telefonda denenmedi. Sıradaki: kullanıcı yalnız B3 özelliklerini dener (tam ZIP testi istenmez). Trapez B3.2 (özel geometrik hedef, yuvarlak parça/yapıştırma yok), kadın oranları B5. K3'e geçilmez.
- Önceki not (26.12, inceleme): A16 "Tam test (ZIP)" tamamlandı, tekrar istenmez. Rapor: docs/raporlar/ATOLYE_B2_INCELEME.md. Kod değişmedi. Sıradaki: kullanıcı ChatGPT ile değerlendirir; öneri B3.0 + B3.1 ayrı sayfada. K2 onaylanmadı, K3'e geçilmez.
- Önceki not: Otomatik test eklendi (docs/raporlar/ATOLYE_TEST_RAPOR.md), ONAY BEKLİYOR [~]: karakter-atolyesi-test.html. Sıradaki: kullanıcı A16'da "Tam test (ZIP)" çalıştırır, ZIP'i Claude ve ChatGPT'ye gönderir; B3 sonucuna göre. K3'e geçilmez.
- Önceki not: K2.3-B2 (docs/raporlar/ATOLYE_K23B2_RAPOR.md), ONAY BEKLİYOR [~]: karakter-atolyesi-b2.html; eski kabartma yok, 8 bölge hazır hedefle. B telefonda olumlu başlangıç sayıldı, K2 onaylanmadı. Sıradaki: kullanıcı A16'da B2'yi dener; onaydan sonra B3 (boyun, kalça). Normal harita sonra. K3'e geçilmez.
- Önceki not: K2.3-B denemesi yapıldı (docs/raporlar/ATOLYE_K23B_RAPOR.md), ONAY BEKLİYOR [~], telefonda denenmedi. Ayrı sayfa: karakter-atolyesi-b.html; çalışan atölye değişmedi. Sıradaki: kullanıcı A16'da dener, "Elle ölçüm" raporunu gönderir. Normal harita ve CC BY / BY-SA henüz yok. K3'e geçilmez.
- Önceki not: K2.3-T Samsung A16'da denendi: 60 FPS, takılma yok; çalışan sürüm KORUNUR. Kas görünüşü beğenilmedi; değerlendirme docs/raporlar/KAS_DEGERLENDIRME.md. Kullanıcı ChatGPT ile karar verene kadar kod değişmez. K3'e geçilmez.
- Önceki not: K2.3-T teşhis sistemi eklendi (docs/raporlar/ATOLYE_K23T_RAPOR.md), ONAY BEKLİYOR [~]. Test telefonu Samsung Galaxy A16. Sıradaki: kullanıcı "Otomatik test" + "Performans raporunu kopyala" sonucunu gönderir; darboğaz o rapora göre düzeltilir. K3'e geçilmez.
- Önceki not: K2.3-P performans düzeltmesi yapıldı (docs/raporlar/ATOLYE_K23P_RAPOR.md), ONAY BEKLİYOR [~], gerçek telefonda denenmedi. Kullanıcı telefonda deneyip "Ölçüm" sonucunu gönderecek. K2 onaylanmadı; K3'e geçilmez.
- Önceki not: K2.3 (docs/raporlar/ATOLYE_K23_RAPOR.md). Telefonda kas sürgülerinde yaklaşık 1 dk donma görüldü; K2.3-P bunun için yapıldı.
- Önceki not: K2.2 birleşik sürgü düzeltmeleri (docs/raporlar/ATOLYE_K22_RAPOR.md).
- Önceki not: K2.1 kalite kontrolü (docs/raporlar/ATOLYE_K21_RAPOR.md).
- Önceki not: Kas sistemi yeniden yazıldı (18 grup; atolye/js/kas.js + kas_verisi.js; harita sürgü değişince bir kez hesaplanır), ONAY BEKLİYOR [~], telefonda denenmedi.
- Önceki not (26.12): K2 geri bildirimi uygulandı, ONAY BEKLİYOR [~] (telefonda denenmedi): parmakla kamera (atolye/js/kamera.js), 12 bölgede kas belirginliği (atolye/js/kas.js), göz kısıklığı. Telefonda FPS'e bakılacak. Kullanıcı onaylamadan K3'e geçilmez.
- Önceki not (K2): K2 yapıldı, ONAY BEKLİYOR [~]: karakter-atolyesi.html + atolye/js + atolye/model (ayrıntı docs/raporlar/ATOLYE_RAPOR.md). Telefonda denenmedi. Kullanıcı değerlendirmeden K3'e geçilmez.
- Önceki not (yüz): 2.3.4.2 sürüyor. Kullanıcının seçtiği 6 sayı (40, 25, 45, 35, 60, 20) varsayılan yapıldı. Yüz panelinde Önden/Çapraz/Yandan düğmeleri kaldırıldı; üstte parmak sürüklenince kamera başın çevresinde döner (arkası dahil, yukarı/aşağı da). "Özgün yüz" hepsini 0 yapar. Bilgisayar ortamındaki tarayıcıda dokunma taklidiyle denendi, telefonda denenmedi.
  - Sıradaki: kullanıcı telefonda dener. Sonra aşağıdaki "Kalan (yüz)" işleri (yandan bakınca örgü düz şerit gibi görünüyor).
  - Kalan (yüz): boyun kalınlaştırma (gövde ağıyla birlikte), saç/sakal/bıyık/kaş tel tutamları (hair cards), 3D sarılı örgü, küpe yeri ve kalınlığı, kulak şekli.
  - Kalan (kişiler): yalnız kahraman biçimlendiriliyor; kişiler ve haydut karakter.js ile üretiliyor (2.3.4.3).
  - Kullanıcıdan beklenen: 8 ayrı tel tutamlı hair card atlası + normal harita (beyaz zemin).

## Beklenenler
- Normal harita için doku fotoğrafları (tam karşıdan, gölgesiz, düz ışıkta): keçe, deri, kumaş, ahşap, toprak -> 2.3.6, 2.3.7
- Kahraman için yüz ve giysi referans görselleri -> 2.3.4.2
- Gökbey Uluç'un harf tablosu (fotoğraf ya da ekran görüntüsü) -> GORSEL G9

## Aşama 1: Prototip
1.1 Temel sahne
- [x] 1.1.1 index.html ve klasörler, GitHub Pages'te açılıyor
- [x] 1.1.2 Düz zemin, ışık, gökyüzü rengi
- [x] 1.1.3 FPS göstergesi

1.2 Karakter
- [x] 1.2.1 Basit şekilden karakter
- [x] 1.2.2 Klavye ile yürüme ve koşma
- [x] 1.2.3 Fare ile dönen takip kamerası

1.3 Telefon
- [x] 1.3.1 Sol parmak: hareket çubuğu
- [x] 1.3.2 Sağ parmak: bakış
- [x] 1.3.3 Ekran boyutuna uyum

1.4 İlk görev
- [x] 1.4.1 Bir NPC ve konuşma kutusu
- [x] 1.4.2 Odun toplama
- [x] 1.4.3 Görevi teslim etme

1.5 İlk savaş
- [x] 1.5.1 Kılıç vuruşu
- [x] 1.5.2 Haydut: takip ve saldırı
- [x] 1.5.3 Can ve yeniden başlama

## Aşama 2: Küçük ama tam bir bölüm
- [x] 2.1 Vadi: yükseklikler, dere, orman, patika
- [x] 2.2 Oba: çadırlar, otağ, ağıl, ateş

2.3 Kişiler
- [x] 2.3.1 Kişiler obada yerlerinde
- [x] 2.3.2 Konuşmalar
- [x] 2.3.3 Günlük hayat (bir gün 24 dk)
- [ ] 2.3.4 Daha iyi insan modeli ve yürüyüş
  - [x] 2.3.4.1 Kahraman gerçek modelde: durma, yürüme, koşma, kılıç
  - [~] 2.3.4.2 Yüz ve giysi Göktürk dönemine uyarlanır (yüz: onay bekliyor; giysi: kaldı)
  - [ ] 2.3.4.3 Erkek kişiler ve haydut
  - [ ] 2.3.4.4 Kadınlar ve çocuk (yeni model gerekir)
  - Not: insan-deneme.html beğenildi (Rocketbox, model/). Yüz Göktürk dönemine uyarlanacak (elmacık, göz, ten, saç, bıyık); giysi düzeltilecek. Kullanıcı referans görsel verecek.
- [ ] 2.3.5 Gerçekçi ışık, güneş gölgesi, renk tonu
- [ ] 2.3.6 Gerçek dokulu zemin, ağaç, ot, dere
- [ ] 2.3.7 Gerçek dokulu çadır, keçe, ahşap, eşya
