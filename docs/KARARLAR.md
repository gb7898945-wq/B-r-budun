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

### Yürüyüşte omuz: göğüs-kol geçiş ağırlığı (28.12)
- Tür: başarısız deney
- Denenen: göğüs-kol geçiş ağırlığını 3 kez değiştirmek.
- Sonuç: her seferinde ağ yırtılması ya da kalıcı şekil bozukluğu; hepsi geri alındı.
- Ders: aynı ağırlık değişikliği aynı biçimde yinelenmez.
- İşe yarayan: koltuk altı ağırlıklarını komşu köşelerle yumuşatmak (k3.js koltukYumusat); Yürü onaylandı.
- Kaynak: GECMIS_KAYIT "K3 omuz/ayak", "K3 koltuk altı".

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
