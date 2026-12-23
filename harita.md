# HARİTA TASARIMI (Taslak 1)

## 1. Oyunun özeti
- 3D, tek oyunculu, açık dünya: görev, keşif, savaş, inşa, rütbe
- Göktürk dönemi, Orta Asya, gerçek coğrafyaya uygun (küçültülmüş ölçek)
- Kahraman: hafızasını kaybetmiş bir er. Sırrı: savaşta, sığındığı obanın kağanını o öldürdü
- Oyuncu bu sırrı baştan bilmez, parça parça hatırlar

## 2. Dünya aşamaları
1. Ötüken vadisi (ilk sürüm, 8 x 8 km)
2. Orhun boyu ve Altaylar
3. Gobi ve Tanrı Dağları
4. Çin sınırı ve İpek Yolu
5. Batıya açılan yollar

## 3. İlk harita: Ötüken vadisi
Koordinat: merkez (0,0) obadır. +X doğu, +Z kuzey, birim metre.

| Bölge | Konum (X, Z) | İçerik | Açılma |
|---|---|---|---|
| Kağanın obası | 0, 0 | Merkez, görevler, inşa | Başlangıç |
| Dere | 0, -300 | Su, balık, donmuş geçit | Başlangıç |
| Çam ormanı (kuzeye bakan yamaç) | -1500, 800 | Odun, geyik, kurt | Başlangıç |
| Bozkır vadisi | 500, -1800 | Kaçan atlar ve koyunlar | 1. bölüm |
| Haydut geçidi | 2500, 600 | Haydut kampı | 2. bölüm |
| Rakip oba | -2800, -2200 | Ticaret veya savaş | 3. bölüm |
| Kurt tepesi | -800, 2800 | Asena, rüyalar, hatıralar | Güvene bağlı |
| Eski savaş alanı | 3200, -3000 | Sırrın kanıtları | Hikâyenin sonu |

Arazi: kuzeyde Hangay Dağları yükselir, güneye doğru vadi açılır. Ağaçlar çoğunlukla kuzeye bakan yamaçlardadır.

## 4. Oba planı
- 25 çadır, 9'u yıkık, yaklaşık 120 kişi
- Ortada katunun otağı ve tuğ direği
- Güneyde giriş ve karşılama ateşi
- Doğuda demirci, batıda boş ağıllar, kuzeyde kamın çadırı
- Kapılar doğuya bakar

## 5. Kişiler (isimler öneridir)
| Kişi | Rolü | Derdi / görevi |
|---|---|---|
| Ay Katun | Obayı yönetir | Kağandan haber bekliyor |
| Buğra Alp | Kağanın sağ kolu | Kahramandan şüpheleniyor |
| Kam Ana | Bilge | Rüyalar, Asena |
| Temir Usta | Demirci | Demir ve kömür lazım |
| Selen | Avcı | Açlık için av |
| Tonga | Çocuk | Kayıp tayını arıyor |

## 6. Görev akışı
- **Bölüm 1, güven:** odun getir, çadır onar, avlan, tayı bul, sürüyü topla
- **Bölüm 2, haydutlar:** nöbet tut, iz sür, geçidi temizle. Onbaşı olursun
- **Bölüm 3, rakip obalar:** elçilik, ittifak veya savaş. Yüzbaşı olursun
- **Bölüm 4, Çinliler:** büyük savaş, sırrın ortaya çıkışı

**Güven puanı (0–100):** 25 silah verilir, 50 otağa girebilirsin, 75 birlik emanet edilir. Sır açığa çıkınca oyuncu bir seçim yapar: itiraf, inkâr veya kefaret.

## 7. Savaş ve rütbe
- Kılıç, yay, mızrak, atlı savaş, birlik yönetimi
- Er (emir alır), Onbaşı (10), Yüzbaşı (100), Binbaşı (1000), Tümen başı (10.000)
- Kalabalık ordular temsili gösterilir (ekranda en fazla 50 asker)

## 8. İnşa
- Önce obayı onar: çadır, ağıl, ocak
- Sonra geliştir: demirhane, gözetleme kulesi, çit
- İleride dış karakollar

## 9. Açılış sineması
1. Kara ekran, rüzgâr ve kılıç sesleri, kanlı bir yüz
2. Kahraman tipide uyanır, hiçbir şey hatırlamaz
3. Asena belirir ve yol gösterir
4. Obanın ateşleri görünür, Asena kaybolur
5. Katun onu misafir eder, ama önce ateşten atlamasını ister
6. Atlarken bir hatıra parlar: yere düşen tuğ

## 10. Teknik notlar (Claude Code için)
- Babylon.js, bilgisayar ve telefon tarayıcısı, dokunmatik kontrol
- Harita 500 x 500 m parçalar hâlinde yüklenir
- Bölge ve görev verileri ayrı JSON dosyalarında tutulur

**Yapım sırası**
1. Düz arazide yürüyen karakter ve kamera
2. Vadi arazisi ve oba
3. Konuşma ve ilk görev
4. Açılış sineması
5. Savaş, sonra inşa ve rütbe
