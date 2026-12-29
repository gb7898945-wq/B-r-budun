# KURALLAR (çalışma ve kullanıcı onayı)
İlgili: docs/YONTEM.md, docs/KOD.md, docs/KARAKTER.md, docs/TEKNIK.md, docs/KARARLAR.md
Yönetici: DURUM.md. Burada değişen karar ilgili dosyayla çelişirse ikisini de düzelt.

## Onay protokolü
1. Her seferinde tek görev yapılır ve sunulur; DURUM.md'de `[~]` "onay bekliyor" olur.
2. Kullanıcı telefonda dener.
3. "çalıştı" iki anlama gelir: sunulan görev onaylandı **ve** sıradakine geçilebilir.
4. Onay gelince yalnız tik için DURUM.md verilmez: aynı cevapta sıradaki görev yapılır. O teslimdeki DURUM.md'de onaylanan `[x]`, yeni yapılan `[~]` olur.
5. "çalıştı" denmeden `[x]` konmaz, sıradakine geçilmez.
6. Sohbet yarıda kesildiyse: tiki olmayan sıradaki görev bitmemiş sayılır; ilgili dosyalar istenir, eksik kontrol edilip tamamlanır.

## Ders kaydı (docs/KARARLAR.md)
- "Beğenilmedi" yalnız kullanıcının teslimden sonraki geri bildirimiyle yazılır. Kimin söylediği belirsizse böyle yazılmaz.
- Kanıtlanmış hata, beğenilmeyen tasarım, kullanıcı tercihi, başarısız deney ve geçersiz eski karar ayrı türlerdir.
- "Şimdilik yeterli" kabul edilmiş durumdur, ret değildir.
- Neden bilinmiyorsa "bilinmiyor" yazılır.
- Bir ret her durumda yasak sayılmaz; bağlamı yazılır. Fikir değişirse eski kayıt silinmez, "değişti" diye işaretlenip yeni karar eklenir.
- Yalnız gelecekte hatayı önleyecek kayıt eklenir.

## Çalışma
- Dosya teslim ederken HER ZAMAN yükleneceği klasörün GitHub bağlantısını ver: https://github.com/gb7898945-wq/B-r-budun/upload/main/<klasör> (ana klasör için sonda klasör yok). Silinecek dosya varsa silme bağlantısını da ver: .../delete/main/<dosya yolu>.
- Kısa, Türkçe, adım adım anlat. Gerekenleri tek mesajda iste; görmediğin içeriği tahmin etme.
- Kodlamadan önce en fazla 5 maddeyle "bitince ne görülecek" yaz. Belgede olmayan görsel ya da mekanik ayrıntı gerekiyorsa en fazla 3 soru sor; cevabı docs/GORSEL.md veya docs/MEKANIK.md'ye ekle.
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
