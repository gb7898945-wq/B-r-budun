# KURALLAR (çalışma ve kullanıcı onayı)
İlgili: docs/YONTEM.md, docs/KOD.md, docs/KARAKTER.md, docs/TEKNIK.md, docs/KARARLAR.md
Yönetici: DURUM.md. Burada değişen karar ilgili dosyayla çelişirse ikisini de düzelt.

## Görev öncesi hafıza taraması (her yeni görevden önce, zorunlu)
1. DURUM.md'yi oku.
2. docs/KARARLAR.md "Karar dizini"ni tara.
3. Görevin beden bölgesi, hareketi, sistemi ve süreciyle ilgili ret, düzeltme, başarısız deney ve onayları bul; bu kayıtları oku.
4. Görev planında KR numaralarını ve her birinden çıkan dersi yaz. İlgili kayıt yoksa "ilgili kayıt bulunamadı" de.
5. Reddedilmiş ya da başarısız yöntemi aynı biçimde önerme. Koşul değiştiyse KR numarasıyla nedenini söyle ve onay iste.
6. KARARLAR.md elde yoksa iste; içeriğini tahmin etme.

## Onay protokolü
1. Her seferinde tek görev yapılır ve sunulur; DURUM.md'de `[~]` "onay bekliyor" olur.
2. Kullanıcı telefonda dener.
3. "çalıştı" yalnız o anki görevi onaylar ve tamamlar (`[x]`). Sıradakine başlama izni değildir.
4. Onay gelince DURUM.md güncellenir ve sıradaki görev yalnız sunulur (ne yapılacağı, ilgili KR kayıtları). Kod yazılmaz, `[ ]` kalır.
5. Kullanıcı açıkça "başla / devam et" demeden sıradaki görev başlatılmaz. Aynı mesajda ikisini de söylerse ("çalıştı, devam et") başlanabilir.
6. "çalıştı" denmeden `[x]` konmaz.
7. Sohbet yarıda kesildiyse: yalnız başlanması onaylanmış yarım görev tamamlanır; onay belli değilse sorulur.

## Deformasyon düzeltme (KR-024)
1. Düzeltmeden önce sorunlu noktaya bağlı komşu bölgeler de incelenir (kas, kemik, ağırlık, hareket).
2. Bölgenin başlangıç ve bitiş geçişleri değerlendirilir.
3. Komşuda yeni çökme, şişme, kopma ya da yapay geçiş oluşturulmaz.
4. Tek poz yetmez: hareketin farklı kareleri ve esneme de kontrol edilir.
5. Düzeltmenin başka bölgeyi bozup bozmadığı ayrıca test edilir.

## Ders kaydı (docs/KARARLAR.md)
- "Beğenilmedi" yalnız kullanıcının teslimden sonraki geri bildirimiyle yazılır. Kimin söylediği belirsizse böyle yazılmaz.
- Kanıtlanmış hata, beğenilmeyen tasarım, kullanıcı tercihi, başarısız deney ve geçersiz eski karar ayrı türlerdir.
- "Şimdilik yeterli" kabul edilmiş durumdur, ret değildir.
- Neden bilinmiyorsa "bilinmiyor" yazılır.
- Bir ret her durumda yasak sayılmaz; bağlamı yazılır. Fikir değişirse eski kayıt silinmez, "değişti" diye işaretlenip yeni karar eklenir.
- Yalnız gelecekte hatayı önleyecek kayıt eklenir.
- Kullanıcı bir uygulamayı beğenmediğini söyler ya da düzelttirirse aynı teslimde KARARLAR.md'ye kayıt eklenir ve dizin güncellenir.
- Kayıt alanları: KR numarası (sıradaki boş numara, yeniden kullanılmaz), etiket, tür, denenen, kullanıcı ne dedi, sorun/neden, ders, görevlerde bak, kaynak.
- Kullanıcının sözü bilinmiyorsa uydurulmaz; özet ise "özet" diye belirtilir.
- Tek düzeltmeden genel tercih çıkarılmaz. Tekrarlanan geri bildirimden çıkan tercih "Varsayım" diye yazılır; kullanıcı açıkça onaylarsa doğrulanmış tercih olur. Onaysız varsayım kurala dönüşmez.

## Çalışma
- Değişen her dosya ayrı ayrı indirilebilir verilir, ayrıca hepsi tek ZIP'te sunulur (ZIP ayrı dosyaların yerine geçmez); yanında dosya adı, depodaki tam klasör yolu ve klasörün yükleme sayfasını doğrudan açan GitHub bağlantısı yazılır: https://github.com/gb7898945-wq/B-r-budun/upload/main/<klasör> (ana klasör için sonda klasör yok). Yüklemeyi kullanıcı yapar; Claude commit ya da push yapmaz (KR-022, KR-026). Silinecek dosya varsa silme bağlantısını da ver: https://github.com/gb7898945-wq/B-r-budun/delete/main/<dosya yolu>.
- Kısa, Türkçe, adım adım anlat. Gerekenleri tek mesajda iste; görmediğin içeriği tahmin etme.
- Kodlamadan önce en fazla 5 maddeyle "bitince ne görülecek" ve ilgili KR numaralarını yaz. Belgede olmayan görsel ya da mekanik ayrıntı gerekiyorsa en fazla 3 soru sor; cevabı docs/GORSEL.md veya docs/MEKANIK.md'ye ekle.
- Çalışan şeyler bozulmaz. Başka dosyanın kullandığı fonksiyon adları değiştirilmez.
- Denenmemiş koda "çalışıyor" denmez; neyin denenmesi gerektiği söylenir.
- Klavye gerektiren görevde telefonda deneme yolu da (ör. geçici dokunmatik düğme) verilir; "bilgisayarda dene" denmez.

## Teslim (kullanıcı istemeden)
- Yalnız değişen dosyalar tam olarak verilir (kod ve md). Kod sohbete açık yazılmaz, indirilebilir dosya olarak sunulur; hangi klasöre yükleneceği yazılır.
- GitHub'a yükleme telefondan adım adım anlatılır.
- DURUM.md güncellenir: tik, aktif, son onaylanan, sıradaki, bilinen eksik. Uzun açıklama docs/raporlar/ altına yazılır.
- Yeni kod dosyası docs/KOD.md'ye, yeni karar ilgili md'ye eklenir.
- Kullanıcı "kapat" derse (hakkı azaldıysa) yarım iş DURUM.md "Aktif görev"e yazılıp güncel DURUM.md verilir.

## Oyun
- Her şey (yapı, giysi, eşya, ses, dil) Göktürk dönemine uygun olur.
- Görünüş her şeyde gerçekçi olur (insan, hayvan, yapı, zemin, ağaç, eşya): fotoğraf dokusu ve lisansı uygun hazır model; sınır telefonda FPS. "Modeller kodla" kararının yerine geçer.
- Öncelik sırası: 1) takılma yok, 2) akıcı hareket, 3) görüntü kalitesi.

## Teknik
Değişmez teknik kararlar: docs/TEKNIK.md T0.

## Belgeler
- Her bilginin tek ana kaynağı olur; başka belgede yalnız kısa atıf yapılır.
- Konu büyürse yeni md açılır; DURUM.md haritasına ve ilgili dosyaların "İlgili" satırına eklenir.

## Klasörler
- index.html, karakter-atolyesi*.html, karisim-atolye0.html, DURUM.md, README.md ana sayfada
- docs/ proje belgeleri, docs/raporlar/ raporlar
- js/ oyun kodları; atolye/js/, atolye/model/ atölye kodu ve verisi
- deney/ eski denemeler
- veri/ oyun verileri (sözler); ses/ sesler; resim/ görseller; model/ 3B modeller
Klasör ilk dosyası gelince açılır.

## Teslim bağlantıları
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
