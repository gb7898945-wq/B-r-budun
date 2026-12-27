# KURALLAR
İlgili: docs/YONTEM.md, docs/KOD.md, docs/KARAKTER.md
Yönetici: DURUM.md. Burada değişen karar ilgili dosyayla çelişirse ikisini de düzelt.

## Çalışma
1. Her seferinde tek görev. Telefonda denenip onaylanmadan sıradakine geçilmez.
2. Çalışan şeyler bozulmaz. Başka dosyanın kullandığı fonksiyon adları değiştirilmez.
3. Yalnız değişen dosyalar tam olarak verilir.
4. Denenmemiş koda "çalışıyor" denmez; neyin denenmesi gerektiği söylenir.
5. GitHub'a yükleme telefondan adım adım anlatılır.

## Oyun
- Her şey (yapı, giysi, eşya, ses, dil) Göktürk dönemine uygun olur.
- Görünüş her şeyde gerçekçi olur (insan, hayvan, yapı, zemin, ağaç, eşya): fotoğraf dokusu ve lisansı uygun hazır model; sınır telefonda FPS. "Modeller kodla" kararının yerine geçer.
- Öncelik sırası: 1) takılma yok, 2) akıcı hareket, 3) görüntü kalitesi.

## Teknik
- three.js 0.160.0 (sürüm sabit), ES modülleri, anlaşılır Türkçe isimler.
- Dosyalar tek işli olur. 200 satır bir sınır değil hedeftir; uzayan dosya işine göre ikiye bölünür.
- Her karede yeni nesne oluşturulmaz.
- Ağır üretim parça parça yapılır, oyun donmaz.
- Yeni özellik telefonda FPS'e bakılarak onaylanır.
- Dosya değişince index.html veya import içindeki ?v= numarası artırılır.

## Klasörler
- index.html, DURUM.md ve README.md ana sayfada
- docs/ proje belgeleri, docs/raporlar/ atölye raporları
- js/ kodlar
- veri/ oyun verileri (sözler)
- ses/ sesler
- resim/ görseller
- model/ 3B modeller
Klasör ilk dosyası gelince açılır. Depodaki mevcut kodun üzerine devam edilir.
