# K2 raporu
İlgili: docs/KARAKTER.md, DURUM.md

## Varlıklar (hepsi CC0)
- Ağ, şekil hedefleri, dudak maskesi: makehumancommunity/mpfb2 (LICENSE.ASSETS.md)
- Göz ağı ve dokusu: makehumancommunity/makehuman (CC0 başlıklı)
- MakeHuman program kodu (AGPL) kullanılmadı.
- Cilt dokusu, saç, kaş, kirpik, diş, giysi YOK. Ten ve iç giysi köşe rengiyle boyalı.

## Denenen (bilgisayar tarayıcısı taklidi, telefon değil)
- Erkek ve kadın: ön, yan, arka, yüz görüntüsü; sayfa hatası yok.
- Kaydırıcılar uçlara çekildi: hata yok (uçlardaki görünüş gözle incelenmedi).
- Gözle: temel anatomi düzgün, iki cinsiyet ayrı. İç giysi kenarı tırtıklı.
- Cilt dokusu olmadığı için doku bozulması henüz sınanamaz.

## Animasyona bağlanma (K3) — araştırma, denenmedi
| Bip01 | MakeHuman game_engine |
|---|---|
| Pelvis, Spine, Spine1, Spine2, Neck, Head | pelvis, spine_01, spine_02, spine_03, neck_01, head |
| L/R Clavicle, UpperArm, Forearm, Hand | clavicle, upperarm, lowerarm, hand (_l/_r) |
| L/R Thigh, Calf, Foot, Toe0 | thigh, calf, foot, ball (_l/_r) |
- Ana kemiklerin hepsinin karşılığı var; gövdenin 13380 köşesinin tamamında CC0 ağırlık var.
- Kemik eksenleri ve duruş farklı (MakeHuman A duruşu): dönüşler doğrudan kopyalanamaz, dinlenme duruşu farkıyla çevrilmeli (retarget).
- Konum izleri (~80) yeni boya uymaz: leğen dışındakiler atılmalı, leğen boyla ölçeklenmeli.
- Yüz kemikleri (çene, dudak, göz kapağı) game_engine iskeletinde yok; mimik ayrı iş.
- Eklem yerleri her biçimde joint-* köşelerinden yeniden hesaplanmalı.

## K2 geri bildirimi (telefonda denenmedi)
- Eklendi: parmakla kamera, kas belirginliği (12 bölge), göz kısıklığı (mpfb2 eye-height ve eyefold hedefleri, CC0).
- Kaslar elle yerleştirilmiş kabartmadır, anatomik tarama değildir; yakından şematik görünebilir. Gerçek fotoğraf gerçekliği için K6'da normal harita gerekir.
- Bilgisayarda dokunma taklidiyle denendi; hız ölçümü telefon için geçerli değil.
- K3'te kas yerleri temel ağ koordinatına bağlı olduğu için animasyonla birlikte hareket etmelidir (denenmedi).

## Kaslar, ikinci sürüm (telefonda denenmedi)
- 18 grup; iğ biçimli kaslar ağ yüzeyine ışınla oturtulur. Elle yerleştirildi, tarama verisi değil; kol ve boyun yakından şematik kalabiliyor.
- 2048 yarım hassasiyetli harita kullanır; telefonda bellek ve FPS'e bakılacak.
