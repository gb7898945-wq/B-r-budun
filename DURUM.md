# DURUM (yeni yapay zekâ önce burayı okur)

## Oyun
3D, tek oyunculu, açık dünya Göktürk oyunu. Hafızasını kaybetmiş bir er, fırtınada Asena'nın yol göstermesiyle bir obaya sığınır. three.js, bilgisayar ve telefon tarayıcısı. Depo: https://github.com/gb7898945-wq/B-r-budun
Depodaki mevcut kodun üzerine devam edilir.
Çalışma ortamı: yalnız telefon, Claude ücretsiz planı (TEKNIK.md T3, T3b).

## Sohbet düzeni (yapay zekâ bunu kendiliğinden uygular)
**Başlarken**
1. SIRADAKİ GÖREV'e bak. Aşağıdaki rehberden yalnız gereken dosya ve bölümü seç.
2. Gerekenleri tek mesajda iste. Görmediğin içeriği tahmin etme.

**Çalışırken**
3. Yalnız sıradaki görevi yap. Kısa, Türkçe, adım adım anlat.
4. Kullanıcı "çalıştı" demeden tik koyma.

**Sohbet yarıda kesildiyse**
- DURUM.md'de tiki olmayan sıradaki görev bitmemiş sayılır. Depodaki ilgili dosyaları iste, eksik veya yarım mı kontrol et, görevi tamamla.

**Bitirirken (kullanıcı istemeden)**
5. Değişen her dosyayı tam ver: kodlar ve md'ler. Hangi klasöre yükleneceğini yaz.
6. DURUM.md'yi güncelle: tik, sıradaki görev, dosyalar, hata, son not.
7. Yeni dosya açıldıysa KOD.md'ye, yeni karar çıktıysa ilgili md'ye ekle.
8. Kullanıcı "kapat" derse (hakkı azaldıysa) yarım işi "Son not"a yaz ve güncel DURUM.md'yi ver.

## Hangi görevde hangi dosya (yalnız bunları iste)
| Görev | İste |
|---|---|
| Her kod görevi | KURALLAR.md, KOD.md, ilgili kod dosyası |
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
| Yazılım, araç, iş bölümü | TEKNIK |
| Işık, gök, arazi, ağaç, renk | GORUNTU |
| Kazma, odun, ateş, çadır, üretim | ETKILESIM |
| Savaş | SAVAS |
| Ses ve konuşma | SES |
| Hazır kütüphane seçimi | DEPOLAR |
| Aşama 3-4 | PLAN, sonra oradaki konuya uyan dosya |

Dosyayı parça parça okuyabiliyorsan önce yalnız başlıklara bak, sonra tablodaki bölümü (ör. G3, M1) oku. Okuyamıyorsan yalnız gereken dosyayı iste.

## Görevi anlama
Kodlamadan önce en fazla 5 maddeyle "bitince ne görülecek" yaz. Dosyalarda yazmayan bir görsel ya da mekanik ayrıntı gerekiyorsa en fazla 3 soru sor; cevabı GORSEL.md veya MEKANIK.md'ye ekle.

Her md'nin başında "İlgili" satırı vardır. O dosyaları yalnız görev gerektiriyorsa iste.

**Yeni md:** Konu büyürse oluştur, bu tabloya ve ilgili dosyaların "İlgili" satırına ekle. Aynı bilgiyi iki dosyada tutma.

## Şu an
- SIRADAKİ GÖREV: 1.1.3
- Dosyalar: index.html, js/ana.js, js/dunya.js, js/fps.js (bkz. KOD.md)
- Bilinen hata: yok
- Son not: HIKAYE, KISILER, KAHRAMAN, OBA, harita, DOGA, MEKANIK, GORSEL soruları bitti. Teknik md'ler (TEKNIK, GORUNTU, ETKILESIM, SAVAS, SES) yazıldı; içlerindeki (ö) maddeleri kullanıcı onayı bekliyor. Kullanıcı isteyene kadar kodlamaya geçilmez.

## Beklenenler
- Gökbey Uluç'un harf tablosu (fotoğraf ya da ekran görüntüsü) -> GORSEL G9

## Bekleyen sorular (cevaplanınca ilgili md'ye yaz, buradan sil; parantez içi öneri)
29. Uyanınca ilk iş (Ay Katun ateşten atlatır, Kam Ana yarayı sarar, sonra uyku) -> HIKAYE
30. İlk görev (topallayarak ocağa kuru dal ve tezek getirmek) -> HIKAYE
31. İlk tanışılan kişiler sırası (Ay Katun, Kam Ana, Tonga, Temir Usta, Buğra Alp) -> HIKAYE
32. İlk bölüm süresi (1-2 saat) -> PLAN
33. Görev takibi (işaret yok; kişiler tarif eder, haritada kısa not) -> GORSEL
34. Görev reddedilebilir ya da başarısız olabilir mi (evet; güven düşer, hikâye tıkanmaz) -> MEKANIK M6
35. Konuşma seçeneklerinin etkisi (kişiler hatırlar) -> MEKANIK M5
36. Emeğin karşılığı (yemek, barınak, eşya, güven) -> MEKANIK M8
37. Ganimet paylaşımı (töreye göre toyda pay) -> OBA
38. Obanın ortak ambarı (yiyecek, yem, odun görünür biçimde azalıp artar) -> MEKANIK M7
39. Sürü büyümesi (yavrulama baharda; yem sınırı ekonomiyi frenler) -> MEKANIK M5
40. Kahramanın kendi malı, damgası (çadır alınca kendi damgası) -> OBA

## Aşama 1: Prototip
1.1 Temel sahne
- [x] 1.1.1 index.html ve klasörler, GitHub Pages'te açılıyor
- [x] 1.1.2 Düz zemin, ışık, gökyüzü rengi
- [ ] 1.1.3 FPS göstergesi

1.2 Karakter
- [ ] 1.2.1 Basit şekilden karakter
- [ ] 1.2.2 Klavye ile yürüme ve koşma
- [ ] 1.2.3 Fare ile dönen takip kamerası

1.3 Telefon
- [ ] 1.3.1 Sol parmak: hareket çubuğu
- [ ] 1.3.2 Sağ parmak: bakış
- [ ] 1.3.3 Ekran boyutuna uyum

1.4 İlk görev
- [ ] 1.4.1 Bir NPC ve konuşma kutusu
- [ ] 1.4.2 Odun toplama
- [ ] 1.4.3 Görevi teslim etme

1.5 İlk savaş
- [ ] 1.5.1 Kılıç vuruşu
- [ ] 1.5.2 Haydut: takip ve saldırı
- [ ] 1.5.3 Can ve yeniden başlama
