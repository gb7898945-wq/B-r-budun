# DURUM (yeni yapay zekâ önce burayı okur)

## Oyun
3D, tek oyunculu, açık dünya Göktürk oyunu. Hafızasını kaybetmiş bir er, fırtınada Asena'nın yol göstermesiyle bir obaya sığınır. three.js, bilgisayar ve telefon tarayıcısı. Depo: https://github.com/gb7898945-wq/B-r-budun
İlk sohbette KURALLAR.md'yi de iste. harita.md ve PLAN.md yalnızca gerekirse istenir. Depodaki mevcut kodun üzerine devam edilir.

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

## Dosya rehberi
| Dosya | İçinde ne var | Ne zaman istenir |
|---|---|---|
| KURALLAR.md | Çalışma ve teknik kurallar | İlk kod yazımında |
| KOD.md | Kod dosyaları ve görevleri | Koda dokunmadan önce |
| harita.md 1 | Oyun özeti | Hikâyeye dokunan işlerde |
| harita.md 2-4 | Dünya, vadi, oba | 2.1, 2.2 |
| harita.md 5-6 | Kişiler, görevler, güven | 1.4, 2.3, 2.4 |
| harita.md 7-8 | Savaş, rütbe, inşa | 1.5, Aşama 3 |
| harita.md 9 | Açılış sineması | 2.6 |
| harita.md 10 | Yön ve renkler | Pusula, mini harita |
| GERCEKCILIK.md | Gerçekçilik kuralları, ilgili bölüm | Görüntü, karakter, hava, savaş, kişi, hayvan işlerinde |
| KAHRAMAN.md | Karakter, yaralar, at, beceri | 1.2, 1.5, karakter ve at işleri |
| DOGA.md | Hava, doğa olayları, yada taşı | Hava, arazi, taş işleri |
| OBA.md | Oba hayatı ve inanç | 2.2, 2.3, törenler |
| HIKAYE.md | Sır, bölümler, sonlar | Görev, konuşma, sinema işleri |
| KISILER.md | Kişilikler, bağlar | Konuşma, görev, kişi işleri |
| PLAN.md | Sonraki aşamalar | Aşama bitince |

**Yeni md:** Bir konu büyürse (ör. KISILER.md, GOREVLER.md, SESLER.md, HATALAR.md) kullanıcıya nedenini söyle, dosyayı oluştur ve bu rehbere ekle. Aynı bilgiyi iki dosyada tutma.

## Şu an
- SIRADAKİ GÖREV: 1.1.3
- Dosyalar: index.html, js/ana.js, js/dunya.js, js/fps.js (bkz. KOD.md)
- Bilinen hata: yok
- Son not: 1.1.2 onaylandı; 1.1.3 teslim edildi, deneme bekliyor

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
