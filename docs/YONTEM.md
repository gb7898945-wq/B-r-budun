# YÖNTEM (görsel ve mekanik nasıl yapılır)
İlgili: docs/GORSEL.md, docs/MEKANIK.md, docs/KURALLAR.md, docs/KOD.md, docs/TEKNIK.md, docs/GORUNTU.md, docs/ETKILESIM.md, docs/KARAKTER.md
Yönetici: DURUM.md. Burada değişen karar ilgili dosyayla çelişirse ikisini de düzelt.
Sayılar hedeftir, telefonda FPS ile denenir.

## Y1. Hız
- Tekrarlanan nesneler (ot, ağaç, taş, koyun) InstancedMesh.
- Uzakta basit model (LOD), sis ile görüş sınırı.
- Arazi parçalar hâlinde yüklenir ve kaldırılır (ö: 100 x 100 m).
- Çizim çağrısı ö: 100 altı. Piksel oranı en fazla 2; FPS düşerse 1,5 / 1.
- Gölge yalnız yakında, ö: 1024 harita; uzakta sahte temas gölgesi.
- Modeller glTF + Meshopt, dokular KTX2, ö: en fazla 1024 piksel.

## Y2. Gerçekçi görüntü (etki sırasıyla)
1. Güneş ve gökyüzü rengi, ton eşleme (ACES), mesafe sisi
2. Gerçek zemin dokuları (ambientCG, Poly Haven: CC0), eğime göre ot, toprak, kaya
3. Rüzgârda sallanan ot ve ağaç (shader ile)
4. İyi iskeletli animasyon: yürüme, topallama, savaş
5. Kar, yağmur, toz parçacıkları; kamera çevresinde
6. Ayak sesi, rüzgâr, ateş sesi

## Y3. Modeller
- Önce basit şekil, oynanış çalışınca model.
- Yalnız lisansı uygun dosya; kaynak ve lisans model/KAYNAK.md'ye yazılır.
- Depo herkese açık: ham dosyasının dağıtılması yasak modeller (ör. Mixamo için şartları kontrol et) yüklenmez.

## Y4. Etkileşim
- Bakılan şeyin yanında tek düğme: konuş, topla, kes, bin, sağ, onar, ateş yak.
- Fizik: önce kendi basit kodumuz (arazi yüksekliği, çarpışma daireleri, düşme, ok yolu). Yetmezse Rapier denenir ve FPS ölçülür.
- Uzaktaki kişi ve hayvan seyrek güncellenir.

## Y5. İnsan ve hayvan animasyonu
- İskelet yalnız yakındaki az sayıda karakterde (ö: en fazla 10).
- Orta mesafe: seyrek güncelleme. Kalabalık ve sürü: iskeletsiz (parça parça hareket veya dokuya pişirilmiş animasyon).

## Y6. Takılmayı önleme
- Ağır üretim karelere bölünür; kare içinde yeni nesne oluşturulmaz; model ve dokular önceden yüklenir.
- Mümkünse ekran görüntüsüyle kontrol et, ama onay telefonda yapılır.

## Normal harita (karar)
Gerçekçiliğe geçerken yüzey kabartısı normal haritayla verilir. Fotoğrafları kullanıcı verir; renk ve normal harita bunlardan hazırlanır. Normal harita yalnız ışıkta kabartı hissi verir, şekli (dış hattı) değiştirmez.
