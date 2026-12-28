# GÖRÜNTÜ (gerçekçilik nasıl yapılır)
İlgili: docs/GORSEL.md, docs/YONTEM.md Y1-Y3, docs/DOGA.md, docs/TEKNIK.md
Yönetici: DURUM.md. Burada değişen karar ilgili dosyayla çelişirse ikisini de düzelt.
Tüm sayılar ve renk kodları (ö): telefonda denenir.

## R1. Çizim zinciri [1.1-2.1]
- WebGL, fizik tabanlı malzeme (MeshStandardMaterial): renk, normal (pürüz), roughness (matlık), AO (çukur gölgesi) dokuları.
- sRGB renk, ACES ton eşleme, pozlama güneşe göre.
- Ağır ekran efektleri (SSAO, bloom, alan derinliği) telefonda kapalı.

## R2. Işık ve gölge
- Gündüz: DirectionalLight (güneş) + HemisphereLight (gök ve yer yansıması).
- Gece: ay ışığı soluk mavi; aysız gecede çok az ortam ışığı.
- Ateş ve meşale: PointLight, turuncu, hafif titreme; aynı anda en fazla 3 gerçek ışık, gerisi parlayan doku.
- Gölge: güneşten tek gölge haritası 1024, kahramanı izler. Uzakta temas gölgesi. Geniş alan yetmezse CSM denenir.

## R3. Gökyüzü ve bulut [3.8]
- Gök: güneş yüksekliğine göre renk değiştiren kubbe (shader; three.js Sky denenebilir).
- Bulut: kubbede kayan gürültü (noise) katmanı, iki ayrı hız. Kaplama oranı hava durumundan gelir (DOGA). Hacimli bulut yok.
- Bulut gölgesi: zemine kayan hafif karartma dokusu.
- Yıldız: nokta bulutu. Ay: evreli doku.
- Sis: rengi ufukla aynı.

## R4. Hava
- Yağmur, kar, toz: kamera çevresinde parçacık; rüzgâr yönüne eğilir.
- Islaklık: roughness düşer, renk koyulaşır. Kar: yukarı bakan yüzeyler aklaşır (shader).
- Şimşek: kısa ışık patlaması; gök gürültüsü uzaklığa göre gecikir.

## R5. Arazi [2.1]
- Yükseklik haritası + gürültü; docs/harita.md bölgeleri elle yerleştirilir. 100 x 100 m parçalar.
- Doku karışımı eğim, yükseklik, nem ile: ot, kuru ot, toprak, kaya, kar, çamur.
- Tekrarı kırmak için iki ölçekte doku ve renk oynatma.

## R6. Ağaç, ot, taş, su
- Ağaç (çam, kayın, söğüt): EZ-Tree veya Blender (Claude kendi ortamında çalıştırır, docs/TEKNIK.md); 3-4 çeşit, rastgele boy ve yön. Hazır ağaç ağır olabilir: yakın (ö: 3-5 bin üçgen), orta, uzak (düz resim).
- Rüzgâr: vertex shader; gövde az, dal orta, yaprak çok sallanır. Hepsi ortak rüzgâr değerini kullanır.
- Ot: InstancedMesh demetleri, yalnız yakında; geçen kişi otu yana yatırır.
- Taş: birkaç model, döndürülüp ölçeklenir.
- Dere: akan normal dokusu, kıyıda köpük, sığda dip görünür. Kışın buz.

## R7. Canlılar ve hareket
- İskelet animasyonu (AnimationMixer), geçişler yumuşak: dur, yürü, koş, topalla, vur, düş.
- Ayak yere basar: yürüme hızı animasyona eşlenir; yamaçta ayak düzeltme (IK) sonraki aşama.
- Kumaş ve saç: fizik benzetimi yok, kemikle hafif salınım.
- At: dörtnal, tırıs, adeta ayrı animasyon.
- Yara ve kir: doku üstüne leke katmanı. Kan: belirgin, sıçrama parçacığı ve yerde iz (GORSEL G6).

## R8. Renk skalası (ö)
| Yer | Renk |
|---|---|
| Gök mavisi (süs, doğu) | #4A90C8 |
| Türk kırmızısı (süs) | #E30A17 |
| Kızıl (güney yönü) | #B03A2E |
| Kara (kuzey) | #1E1C1A |
| Ak keçe / batı | #E8E2D0 |
| Boz keçe | #8E877A |
| Sarı (merkez) | #D9A520 |
| Bozkır otu | #8A8550 |
| Kuru ot | #B7A264 |
| Toprak | #7A5C3E |
| Kaya | #77746C |
| Çam | #2F4A32 |
| Gündüz gök | #9FBFD9 |
| Gün batımı | #E08A4A |
| Gece | #0E1626 |
Doğa renkleri soluk, süs renkleri canlı olur.

## R9. Terimler
Render: görüntü çizme. Shader: ekran kartında çalışan küçük program. Doku: yüzeye giydirilen resim. LOD: uzakta basit model. Parçacık: kar, kıvılcım gibi küçük çok sayıda parça. Rig: iskelet. IK: elin, ayağın hedefe yerleşmesi.
