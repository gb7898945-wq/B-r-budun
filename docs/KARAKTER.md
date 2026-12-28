# KARAKTER (serbest karakter atölyesi: analiz, karar, sıra)
İlgili: docs/KOD.md, docs/YONTEM.md, docs/KURALLAR.md, docs/KAHRAMAN.md
Yönetici: DURUM.md.

## Hedef
1. Yüz: mevcut 6 kaydırıcı + kafa, alın, çene çıkıntısı, burun, göz, kaş, dudak/ağız, kulak.
2. Vücut: boy, kilo, omuz, göğüs/sırt, bel/karın, kalça/bacak, kol/el, boyun. Bölgeler bağımsız, bağlantılar doğal.
3. Kadın ve erkek ayrı anatomik temel (küçültülmüş erkek değil).
4. Saç/örgü, sakal/bıyık, ten ve göz rengi, yaş, cilt ayrıntısı, yara izi, küpe ve aksesuar.
5. Doku bozulmaz; kemik, skinWeight ve giysi yeni ölçüye uyar.
6. Telefon öncelikli, FPS izlenir.
7. Karakterin bütün özellikleri kaydedilir, yüklenir, oyunda kullanılır.
Kural: küçük sıralı görevler, her biri denenir; çalışan sistemler, fonksiyon adları ve dosya bağlantıları korunur.

8. Kas belirginliği hacimden ayrı ayarlanır: yüz, omuz, göğüs, karın, kaburga üstü, bel-kasık, sırt, pazı, ön kol, el, üst ve alt bacak.
9. Göz kısıklığı: göz kapağından (yaş, güneş, coğrafya) gelir; çekik göz değildir.
10. Kamera: parmakla döndürme ve istenen noktaya yakınlaşma, görünüm düğmesi yok.

## Mevcut altyapı (ölçüldü)
- er.glb: Rocketbox erkek. Gövde 2602, kafa 1668, saç 427 köşe; toplam 7440 üçgen. Morph target: 0. İskelet: 80 eklem (çene, dudak, kaş, yanak, göz kapağı dahil). Dokular 1024.
- Gövde ağı giyinik: altında çıplak vücut yok, giysi dokuya boyalı. Kaftan eteği ve kuşak kodla ekleniyor (gercek.js).
- dur/yuru/kos: her birinde yaklaşık 80 konum izi. Bu izler kemik boylarını sabitler; boy ve uzuv değişecekse kök ve leğen dışındaki konum izleri ayıklanmalı ya da ölçeklenmeli.
- bicim.js: kafada köşe kaydırma + normal döndürme, UV aynı. Seçilen değerlerde en çok %23 uzama.
- Kişiler ve haydut kodla yapılan modeli kullanıyor (karakter.js).

## Yeterlilik
Mevcut model hedefe YETMEZ.
| İstek | Mevcut modelle |
|---|---|
| Yüz genişliği, çene, elmacık | Olur (yapıldı) |
| Burun, göz, dudak, kulak | Kaba olur; her biri elle bölge kodu ister |
| Kilo, göğüs, bel, kalça | Zayıf: giysi gövdenin kendisi |
| Boy, uzuv | Kemik ölçeği + animasyon izi düzeltmesi ister |
| Kadın, çocuk | Ayrı model gerekir |
| Yaş | Yalnız doku ile |

## Seçenekler
| | MakeHuman temel ağı | Rocketbox'ta kalmak |
|---|---|---|
| Biçim | Hazır hedefler (burun, göz, ağız, kulak, gövde, cinsiyet, yaş, kilo, boy) | Her özellik elle yazılır |
| Kadın | Aynı ağda ayrı anatomik hedefler | Ayrı hazır model (MIT), aynı iskelet |
| Doku | Ayrıca bulunmalı; mevcut yüz dokusu UV'sine uymaz | Hazır |
| Animasyon | Bip01 iskeletine yeniden bağlanmalı (asıl risk) | Hazır |
| Üçgen (gövde) | yaklaşık 26.800 | 7440 |
| Lisans | Varlıklar CC0 (github.com/makehumancommunity/mpfb2, LICENSE.ASSETS.md) | MIT |

## Teknik karar (öneri, K2 sonunda kesinleşir)
- Biçim: MakeHuman ağı + yalnız değişen köşeleri tutan hedef dosyaları. Kaydırıcı değişince işlemcide BİR KEZ uygulanır; her karede maliyet yok. GPU morph target yalnız gerekirse mimik için.
- Hareket: mevcut Bip01 iskeleti ve dur/yuru/kos korunur.
- K2 başarısız olursa: Rocketbox erkek + kadın + elle deformasyon.

## Sıra
- K1 [x] Analiz
- K2 [x] karakter-atolyesi.html (ayrı sayfa, oyuna dokunmaz): MakeHuman erkek/kadın ağı, birkaç kaydırıcı, FPS (28.12 onaylandı)
- K3 [~] Bip01 iskeletine bağlama, dur/yuru/kos (karar noktası): karakter-atolyesi-k3.html, onay bekliyor (hareket hareket durum: DURUM.md)
- K4 [ ] Bütün yüz kaydırıcıları
- K5 [ ] Vücut, boy, kilo, yaş; eklemler ölçüyle taşınır
- K6 [ ] Cilt dokusu, normal harita, ten ve göz rengi
- K7 [ ] Giysi: gövdeye bağlı, biçimle birlikte değişen
- K8 [ ] Saç, örgü, sakal, yara, küpe
- K9 [ ] Kayıt (birden çok karakter, dosyaya al/geri yükle), kahraman olarak oyuna bağlama
- K10 [ ] Kişiler ve haydut (az üçgenli kopya), çocuk

## Korunacaklar
karakterKur, canlandir, gercekKur (hazir, yuzBicimi, guncelle), bicimKur, yuz_paneli ve bütün oyun sistemleri. Eski kahraman, yenisi onaylanana kadar oyunda kalır.
