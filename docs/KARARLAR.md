# KARARLAR (alınan dersler ve eski kararlar)
İlgili: DURUM.md, docs/KURALLAR.md, docs/raporlar/GECMIS_KAYIT.md
Yönetici: DURUM.md. Yalnız ilgili başlık okunur. Kayıt kuralları: docs/KURALLAR.md "Ders kaydı".

## El ve parmak
### İlk parmak denemesi (28.12)
- Tür: beğenilmedi (kullanıcı)
- Denenen: parmak bükümünün ilk sürümü.
- Sonuç: uçlar kanca gibi, sol el eski hâlinde, yapıda bozulma.
- Ders: uç boğum aşırı bükülmez; iki el birlikte bakılır.
- Sonra: parmak kemikleri iki ele bağlandı; Kılıç vur sonradan onaylandı.
- Kaynak: GECMIS_KAYIT "K3 iki el + kol ağırlıkları".

## Omuz, kol, dirsek
### Kılıç vur onaylanmadı (28.12)
- Tür: kullanıcı reddi (telefon)
- Sonuç: sağ kol bozuk, parmaklar plastik gibi uzuyor.
- Ders: vuruşta kol ve parmak esnemesine yakından bakılır.
- Sonra: kemik ve ağırlık düzeltmeleriyle Kılıç vur onaylandı (bu kayıt güncel bir hata değildir).
- Kaynak: GECMIS_KAYIT "K3 sağ el parmakları".

### Ok at: gövde dönüşü, yanak teması, dirsek, kiriş (29.12)
- Tür: kabul edilmiş mevcut durum (kullanıcı onayı, telefon, v38)
- Denenen: (1) ok atışında gövde dönüşü kalça/bel/göğüs/boyun/baş arasında yeniden paylaştırıldı (göğüs payı %100->%90, başa %8 pay verildi) - boyun/göğüs esnemesini azalttı, kullanıcı kabul edilebilir buldu. (2) Kiriş elinin yanak hedef noktası yüzeyin biraz önüne itildi - el artık yanağa değiyor, içine girmiyor. (3) Sağ dirseğin kutup (bend) yönü yukarı/dışarı kaydırıldı - pazının omuza katlanmasını giderdi. (4) Kiriş eli ve kirişin üst parçası için, baş merkezli bir "yasak küre"ye (IK hedefi / çizim noktası bu kürenin içine her girdiğinde yüzeyine itilir) dayalı yol-boyunca çakışma önleme eklendi - yalnız bitiş noktasını değil, hareketin bütün ara anlarını kapsar.
- Sonuç: 4 kullanıcı testi (v35-v38) sonunda hepsi onaylandı; görev [x].
- Ders: yüz/baş çevresindeki çakışmalar (el, kiriş gibi ince nesneler) AĞIRLIK değiştirmeden, yalnızca IK hedefini veya çizim noktasını bir "yasak küre"ye göre itmekle çözülebilir; bu yöntem göğüs-kol ağırlık denemesindeki yırtılma riskini taşımaz çünkü ağ/ağırlık dosyasına dokunmaz. Yalnız bitiş noktasını düzeltmek yetmez; ara pozisyonlar (hareketin tamamı) ayrıca kontrol edilmeli. Aynı teknik ileride Kiriş boğma gibi kirişle ilgili başka hareketlerde de kullanılabilir.
- Kaynak: DURUM.md geçmişi (bu sohbet, 29.12, v34-v38).

### Yürüyüşte omuz: göğüs-kol geçiş ağırlığı (28.12)
- Tür: başarısız deney
- Denenen: göğüs-kol geçiş ağırlığını 3 kez değiştirmek.
- Sonuç: her seferinde ağ yırtılması ya da kalıcı şekil bozukluğu; hepsi geri alındı.
- Ders: aynı ağırlık değişikliği aynı biçimde yinelenmez.
- İşe yarayan: koltuk altı ağırlıklarını komşu köşelerle yumuşatmak (k3.js koltukYumusat); Yürü onaylandı.
- Kaynak: GECMIS_KAYIT "K3 omuz/ayak", "K3 koltuk altı".

### Kılıç savun: ön kol burulması ve mekanik hareket (29.12)
- Tür: kullanıcı reddi (telefon, v38) + kanıtlanmış hata
- Denenen: elin yönü her karede kılıcın dünyadaki yönünden hesaplanıyordu; hazır -> siper -> bekle -> hazır.
- Sonuç: ön kol ıslak çamaşır gibi burulmuş; hareket yapay. Ölçüm: ön kol tek karede 144° (1/60 sn) dönüyor, el 85° yerine ters yönden dolanıyor.
- Ders: ara karelerde bilek, dünya yönünden değil iki ucun ön kola göre dönüşünden kısa yolla hesaplanır. Yalnız sıçramayı yumuşatmak çözüm değil.
- Yeni düzeltme (v39): henüz telefonda denenmedi, onaylı sayılmaz.

### Kılıç savun: sağ omuz çukuru (29.12)
- Tür: kullanıcının istediği düzeltme; v40 henüz telefonda denenmedi, onaylı sayılmaz.
- Neden: köprücük kemiği yok; omuz üstü köşeler göğüs ve üst kol arasında paylaşılıyor, kol yaklaşık 92° kalkınca düz ortalama yüzeyi içeri çökertiyor.
- Denenen, yeterli olmayan (yalnız bellekte): ağırlık yumuşatma (3,1 -> 2,2 cm), yarım kemik (değişmedi), kaba köprücük denemesi (1,9-2,2 cm ve yeni tümsek).
- Uygulanan: siper duruşunda yumuşatılmış yüzey yüklemede bir kez hesaplanıp biçim hedefi olarak saklanır (k3.js omuzDuzelt); etkisi siper payı kadar açılır. Kemik ve ağırlık değişmez.
- Ders: yalnız bir duruşta görülen çökmede, onaylı hareketlerin ortak ağırlığı yerine o duruşa bağlı düzeltici biçim kullanılabilir.

## Yürüme ve ayak
### Ayak parmağı geçiş bandını fazla genişletmek (28.12)
- Tür: başarısız deney
- Denenen: bant 0.4-1.45.
- Sonuç: bir karede esneme x27.5; geri alındı.
- Ders: bandı genişletmek tek başına çözüm değil. Kullanılan değer 0.55-1.3.
- Kaynak: GECMIS_KAYIT "K3 omuz/ayak".

## Kas ve beden
### Güncel durum: kas sistemi şimdilik yeterli (28.12)
- Tür: kabul edilmiş mevcut durum
- Karar: mevcut kas sistemi korunur; kullanıcı istemeden kas işine dönülmez.
- Kaynak: GECMIS_KAYIT "K3" (K2 onayı).

### Eski kas görünüşü (26.12)
- Tür: geçersiz eski karar (yerini yeni sistem aldı; güncel durum yukarıda)
- Kayıt: görünüş beğenilmedi; yuvarlak parçalardan yapılan kaslar yapıştırma gibi duruyordu.
- Ders: kas biçimi gerçek yüzey hedefleriyle verilir; eski yuvarlak parça sistemi yeni sistemle birleştirilmez.
- Kaynak: KAS_DEGERLENDIRME, ATOLYE_B2_INCELEME.

### B4 kas sertliği / lif denemesi (27.12)
- Tür: iptal edilen deney
- Neden: bilinmiyor.
- Ders: yeniden denenecekse önce kullanıcıya sorulur.
- Kaynak: GECMIS_KAYIT "B4".

## Performans
### Kas sürgüsünde donma (26.12)
- Tür: kanıtlanmış hata (telefonda görüldü), giderildi
- Neden: her sürgü olayında büyük kas haritası 9 kez çiziliyor, beden ve kesişme baştan hesaplanıyordu.
- Ders: ağır hesap bir kez ve arka planda yapılır; sürgü yalnız şiddeti değiştirir.
- Sonuç: sonraki A16 denemesinde 60 FPS, takılma yok.
- Kaynak: ATOLYE_K23P_RAPOR, GECMIS_KAYIT "K2.3-T".

### Boşa yinelenen beden hesabı (26.12)
- Tür: kanıtlanmış hata (kod çalıştırılarak görüldü), oran_b3.js'de giderildi
- Neden: kısılacak sürgü yokken de ikili arama yapılıyor, beden 9 kez hesaplanıyordu.
- Ders: sonuç değişmeyecekse arama yapılmaz. oran.js'de eski davranış duruyor.
- Kaynak: ATOLYE_B2_INCELEME, ATOLYE_B3_RAPOR.
