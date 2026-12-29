# KARARLAR (alınan dersler ve eski kararlar)
İlgili: DURUM.md, docs/KURALLAR.md, docs/raporlar/GECMIS_KAYIT.md
Yönetici: DURUM.md. Önce dizin, sonra yalnız ilgili kayıtlar okunur. Kayıt kuralları: docs/KURALLAR.md "Ders kaydı".

## Karar dizini
Önce bu tabloyu tara; yalnız ilgili KR kayıtlarını oku. KR = karar kaydı (K1-K10 aşamalarıyla karıştırma).

Sınıflar: Ret, Düzeltme, Onay, Tekrarlanan tercih, Varsayım; ayrıca Başarısız deney, Kanıtlanmış hata, İptal, Açık istek. Şu an ayrı "Tekrarlanan tercih" kaydı yok.

| No | Sınıf | Etiket | Konu |
|---|---|---|---|
| KR-001 | Ret | #el | İlk parmak denemesi |
| KR-002 | Ret | #kol #el | Kılıç vur: bozuk kol, uzayan parmak |
| KR-003 | Onay | #yüz #kol #kiriş | Ok at: onaylanan yöntem |
| KR-004 | Başarısız deney | #omuz #ağırlık | Göğüs-kol ağırlık değişikliği |
| KR-005 | Ret | #kol #bilek | Kılıç savun: burulma, mekanik hareket |
| KR-006 | Geçersiz (yerini KR-025 aldı) | #omuz | Sağ omuz çukuru: yüzey yaması |
| KR-007 | Başarısız deney | #ayak | Ayak bandını fazla genişletmek |
| KR-008 | Onay | #kas | Kas sistemi şimdilik yeterli |
| KR-009 | Ret | #kas #görünüş | Yapıştırma gibi duran kaslar |
| KR-010 | İptal | #kas | B4 kas sertliği / lif denemesi |
| KR-011 | Kanıtlanmış hata (giderildi) | #performans | Kas sürgüsünde donma |
| KR-012 | Kanıtlanmış hata (giderildi) | #performans | Boşa yinelenen beden hesabı |
| KR-013 | Ret | #el #kavrama | Gevşek ve hatalı kılıç kavraması |
| KR-014 | Düzeltme | #bilek #el | Ters dönen bilek, altta kalan başparmak |
| KR-015 | Düzeltme | #kol #dirsek | Ön kol burulması ve sert dirsek çizgisi |
| KR-016 | Ret | #yürüme #ayak #omuz | Sahte görünen yürüme/koşma ve sorunlu hareketler |
| KR-017 | Açık istek (o iş için) | #süreç #plan | Kod yazmadan önce adım adım plan |
| KR-018 | Onay (açık tercih) | #süreç #onay | Sıradaki görev açık onaysız başlamaz |
| KR-019 | Onay (açık tercih) | #süreç #dürüstlük | Önce incele; yapılmayanı yapılmış gösterme |
| KR-020 | Onay (mevcut karar) | #görünüş #performans | Gerçekçilik ve öncelik sırası |
| KR-021 | Varsayım | #el #kol #omuz | Beden bozulmalarına özellikle dikkat ediliyor olabilir |
| KR-022 | Değişti (KR-026) | #süreç #teslim | ZIP yok, dosyalar ayrı teslim |
| KR-023 | Ret | #omuz #boyun | Kılıç savun v40: boyun-omuz geçişinde çökme |
| KR-024 | Onay (açık tercih) | #süreç #deformasyon | Bölge, komşu geçişleriyle birlikte ele alınır |
| KR-025 | Düzeltme (telefon onayı bekliyor) | #omuz #iskelet | Köprücük kemiği |
| KR-026 | Onay (açık tercih) | #süreç #teslim | Ayrı dosyalar ve ayrıca tek ZIP |
| KR-027 | Kanıtlanmış hata (giderildi) | #süreç #sürüm | Eski paket üzerinde çalışma |

## El ve parmak
### KR-001 · İlk parmak denemesi (28.12)
- Tür: beğenilmedi (kullanıcı)
- Denenen: parmak bükümünün ilk sürümü.
- Sonuç: uçlar kanca gibi, sol el eski hâlinde, yapıda bozulma.
- Ders: uç boğum aşırı bükülmez; iki el birlikte bakılır.
- Sonra: parmak kemikleri iki ele bağlandı; Kılıç vur sonradan onaylandı.
- Kaynak: GECMIS_KAYIT "K3 iki el + kol ağırlıkları".
- Etiket: #el
- Kullanıcı ne dedi: İlk sürümü beğenmedi (arşivdeki özet; kendi sözü kayıtlı değil).
- Görevlerde bak: parmak, el, kavrama içeren her hareket

## Omuz, kol, dirsek
### KR-002 · Kılıç vur onaylanmadı (28.12)
- Tür: kullanıcı reddi (telefon)
- Sonuç: sağ kol bozuk, parmaklar plastik gibi uzuyor.
- Ders: vuruşta kol ve parmak esnemesine yakından bakılır.
- Sonra: kemik ve ağırlık düzeltmeleriyle Kılıç vur onaylandı (bu kayıt güncel bir hata değildir).
- Kaynak: GECMIS_KAYIT "K3 sağ el parmakları".
- Etiket: #kol #el
- Kullanıcı ne dedi: Telefonda onaylamadı: sağ kol bozuk, parmaklar plastik gibi uzuyor (arşiv özeti).
- Görevlerde bak: vuruş ve kol hareketleri
- Denenen: Kılıç vur hareketinin o günkü sürümü.

### KR-003 · Ok at: gövde dönüşü, yanak teması, dirsek, kiriş (29.12)
- Tür: kabul edilmiş mevcut durum (kullanıcı onayı, telefon, v38)
- Denenen: (1) ok atışında gövde dönüşü kalça/bel/göğüs/boyun/baş arasında yeniden paylaştırıldı (göğüs payı %100->%90, başa %8 pay verildi) - boyun/göğüs esnemesini azalttı, kullanıcı kabul edilebilir buldu. (2) Kiriş elinin yanak hedef noktası yüzeyin biraz önüne itildi - el artık yanağa değiyor, içine girmiyor. (3) Sağ dirseğin kutup (bend) yönü yukarı/dışarı kaydırıldı - pazının omuza katlanmasını giderdi. (4) Kiriş eli ve kirişin üst parçası için, baş merkezli bir "yasak küre"ye (IK hedefi / çizim noktası bu kürenin içine her girdiğinde yüzeyine itilir) dayalı yol-boyunca çakışma önleme eklendi - yalnız bitiş noktasını değil, hareketin bütün ara anlarını kapsar.
- Sonuç: 4 kullanıcı testi (v35-v38) sonunda hepsi onaylandı; görev [x].
- Ders: yüz/baş çevresindeki çakışmalar (el, kiriş gibi ince nesneler) AĞIRLIK değiştirmeden, yalnızca IK hedefini veya çizim noktasını bir "yasak küre"ye göre itmekle çözülebilir; bu yöntem göğüs-kol ağırlık denemesindeki yırtılma riskini taşımaz çünkü ağ/ağırlık dosyasına dokunmaz. Yalnız bitiş noktasını düzeltmek yetmez; ara pozisyonlar (hareketin tamamı) ayrıca kontrol edilmeli. Aynı teknik ileride Kiriş boğma gibi kirişle ilgili başka hareketlerde de kullanılabilir.
- Kaynak: DURUM.md geçmişi (bu sohbet, 29.12, v34-v38).
- Etiket: #yüz #kol #kiriş
- Kullanıcı ne dedi: Telefonda onayladı; boyun/göğüs esnemesini kabul edilebilir buldu.
- Görevlerde bak: ok, kiriş boğma, yüze yakın nesne
- Kaynak notu: GECMIS_KAYIT bu işi v33'e kadar içerir; v34-v38 ayrıntısı arşivde doğrulanamıyor.

### KR-004 · Yürüyüşte omuz: göğüs-kol geçiş ağırlığı (28.12)
- Tür: başarısız deney
- Denenen: göğüs-kol geçiş ağırlığını 3 kez değiştirmek.
- Sonuç: her seferinde ağ yırtılması ya da kalıcı şekil bozukluğu; hepsi geri alındı.
- Ders: aynı ağırlık değişikliği aynı biçimde yinelenmez.
- İşe yarayan: koltuk altı ağırlıklarını komşu köşelerle yumuşatmak (k3.js koltukYumusat); Yürü onaylandı.
- Kaynak: GECMIS_KAYIT "K3 omuz/ayak", "K3 koltuk altı".
- Etiket: #omuz #ağırlık
- Kullanıcı ne dedi: bilinmiyor
- Görevlerde bak: omuz/ağırlık düzeltmesi

### KR-005 · Kılıç savun: ön kol burulması ve mekanik hareket (29.12)
- Tür: kullanıcı reddi (telefon, v38) + kanıtlanmış hata
- Denenen: elin yönü her karede kılıcın dünyadaki yönünden hesaplanıyordu; hazır -> siper -> bekle -> hazır.
- Sonuç: ön kol ıslak çamaşır gibi burulmuş; hareket yapay. Ölçüm: ön kol tek karede 144° (1/60 sn) dönüyor, el 85° yerine ters yönden dolanıyor.
- Ders: ara karelerde bilek, dünya yönünden değil iki ucun ön kola göre dönüşünden kısa yolla hesaplanır. Yalnız sıçramayı yumuşatmak çözüm değil.
- Yeni düzeltme (v39): henüz telefonda denenmedi, onaylı sayılmaz.
- Etiket: #kol #bilek
- Kullanıcı ne dedi: Telefonda (v38) reddetti: ön kol burulmuş, hareket yapay (kayıt özeti).
- Görevlerde bak: savunma, kalkan, bilek dönüşü olan hareketler

### KR-006 · Kılıç savun: sağ omuz çukuru (29.12)
- Tür: kullanıcının istediği düzeltme; v40 henüz telefonda denenmedi, onaylı sayılmaz.
- Neden: köprücük kemiği yok; omuz üstü köşeler göğüs ve üst kol arasında paylaşılıyor, kol yaklaşık 92° kalkınca düz ortalama yüzeyi içeri çökertiyor.
- Denenen, yeterli olmayan (yalnız bellekte): ağırlık yumuşatma (3,1 -> 2,2 cm), yarım kemik (değişmedi), kaba köprücük denemesi (1,9-2,2 cm ve yeni tümsek).
- Uygulanan: siper duruşunda yumuşatılmış yüzey yüklemede bir kez hesaplanıp biçim hedefi olarak saklanır (k3.js omuzDuzelt); etkisi siper payı kadar açılır. Kemik ve ağırlık değişmez.
- Ders: yalnız bir duruşta görülen çökmede, onaylı hareketlerin ortak ağırlığı yerine o duruşa bağlı düzeltici biçim kullanılabilir.
- Etiket: #omuz
- Kullanıcı ne dedi: Bu düzeltmeyi istedi (kendi sözü kayıtlı değil).
- Görevlerde bak: kolun yükseldiği hareketler (kalkan savun/vur)
- Durum (29.12): değişti. v40 telefonda onaylanmadı (KR-023); yama v43'te kaldırıldı, yerini KR-025 aldı.

### KR-023 · Kılıç savun v40: boyun-omuz geçişinde çökme (29.12)
- Tür: kullanıcı reddi (telefon, v40)
- Denenen: sağ omuz çukuru çevresinde (yarıçap 0,9 dm) yumuşatmayla üretilen düzeltici biçim (KR-006).
- Kullanıcı ne dedi: Boyun ile omuz arasındaki, omuza bağlanan geçişte çökme var; önceki çukurun azalması bunu çözmüyor (özet).
- Sorun: bilgisayar ölçümünde siper karesinde bu hat dinlenmeye göre yaklaşık 3 cm alçalıyor; düzeltme merkezi omuzun dış ucunda. Neden çıkarımı: köprücük hareketi yok, eklemin iç-üstündeki kol ağırlıklı köşeler kol kalkınca aşağı iniyor.
- Ders: tek çukur noktasına yumuşatma yapılmaz; yumuşatma eksik hacmi üretmez. Film aracının kamerası sağ omzu göstermiyor, esneme haritası çökmeyi ölçmüyor.
- Etiket: #omuz #boyun
- Görevlerde bak: kolun yükseldiği hareketler

### KR-025 · Omuz-boyun çökmesi: gerçek köprücük kemiği (29.12, v43)
- Tür: kullanıcının onayladığı ("başla") düzeltme; telefonda denenmedi, onaylı sayılmaz.
- Neden: köprücük kemiği yoktu; hazır ağırlıktaki köprücük payı göğse bağlanıyordu, kol kalkınca omuz ucu aşağı ve içe gidiyordu.
- Tekrar etme: tek duruşa yüzey yaması (KR-006, KR-023); A/B/C hacim ekleme (onaylanmadı: V çentiği derinleşti, deltoidde yumru-çukur); göğüs-kol ağırlığını elle değiştirmek (KR-004).
- Uygulanan: iki yanda köprücük kemiği; kol aşağı-dikeyden 45°-140° açılırken omuz eklemi en çok 30° yükselir; dirsek hesabı yükselen eklemden yapılır. Yalnız dövüş hareketlerinde açılır.
- İşe yarayan yöntem: köprücük payı ayrı kanal olarak taşınır, göğüs ağırlığından ayrılır (k3.js kopruDagit). Köprücük dönmezken göğüsle aynı olduğu için Dur/Yürü/Koş köşe köşe aynı kalır. Dört ağırlık yeri dolu köşeler 16 basamaklı ara kemiklere bağlanır.
- Yalnız bilgisayarda ölçülen: Kılıç savun omuz ucu çukuru 3,7 -> 1,4 cm; Kiriş boğma 4,5 -> 1,3 cm; Ok at sağ 3,7 -> 2,2 cm; üst kol baş/gövdeye girmiyor.
- Bilinen kalan: omuz ucunda (deltoid kökü) yakın çekimde küçük çukur-yumru; Ok at'ta sağ kürek/koltuk altı ve boyunda bazı küçük kenarların esnemesi arttı (KR-024 madde 3-5 açısından telefonda bakılmalı); kürek kemiği ayrı değil. Kılıç vur dirsek esnemesi v40'ta da vardı.
- Etiket: #omuz #iskelet #ağırlık
- Kullanıcı ne dedi: "başla" (uygulama onayı).
- Görevlerde bak: kolun yükseldiği her hareket, omuz ağırlığı

## Yürüme ve ayak
### KR-007 · Ayak parmağı geçiş bandını fazla genişletmek (28.12)
- Tür: başarısız deney
- Denenen: bant 0.4-1.45.
- Sonuç: bir karede esneme x27.5; geri alındı.
- Ders: bandı genişletmek tek başına çözüm değil. Kullanılan değer 0.55-1.3.
- Kaynak: GECMIS_KAYIT "K3 omuz/ayak".
- Etiket: #ayak
- Kullanıcı ne dedi: bilinmiyor
- Görevlerde bak: yürüme, koşma, ayak ağırlığı

## Kas ve beden
### KR-008 · Güncel durum: kas sistemi şimdilik yeterli (28.12)
- Tür: kabul edilmiş mevcut durum
- Karar: mevcut kas sistemi korunur; kullanıcı istemeden kas işine dönülmez.
- Kaynak: GECMIS_KAYIT "K3" (K2 onayı).
- Etiket: #kas
- Kullanıcı ne dedi: K2 onayıyla mevcut kas sistemi kabul edildi.
- Görevlerde bak: kas veya beden işi (istenmeden açma)
- Denenen: mevcut kas sistemi.
- Ders: kullanıcı istemeden kas işine dönülmez.

### KR-009 · Eski kas görünüşü (26.12)
- Tür: geçersiz eski karar (yerini yeni sistem aldı; güncel durum yukarıda)
- Kayıt: görünüş beğenilmedi; yuvarlak parçalardan yapılan kaslar yapıştırma gibi duruyordu.
- Ders: kas biçimi gerçek yüzey hedefleriyle verilir; eski yuvarlak parça sistemi yeni sistemle birleştirilmez.
- Kaynak: KAS_DEGERLENDIRME, ATOLYE_B2_INCELEME.
- Etiket: #kas #görünüş
- Kullanıcı ne dedi: Görünüşü beğenmedi.
- Görevlerde bak: kas, beden biçimi
- Denenen: yuvarlak parçalardan yapılan kaslar.

### KR-010 · B4 kas sertliği / lif denemesi (27.12)
- Tür: iptal edilen deney
- Neden: bilinmiyor.
- Ders: yeniden denenecekse önce kullanıcıya sorulur.
- Kaynak: GECMIS_KAYIT "B4".
- Etiket: #kas
- Kullanıcı ne dedi: bilinmiyor
- Görevlerde bak: kas, lif, sertlik
- Denenen: B4 kas sertliği / lif denemesi.

## Performans
### KR-011 · Kas sürgüsünde donma (26.12)
- Tür: kanıtlanmış hata (telefonda görüldü), giderildi
- Neden: her sürgü olayında büyük kas haritası 9 kez çiziliyor, beden ve kesişme baştan hesaplanıyordu.
- Ders: ağır hesap bir kez ve arka planda yapılır; sürgü yalnız şiddeti değiştirir.
- Sonuç: sonraki A16 denemesinde 60 FPS, takılma yok.
- Kaynak: ATOLYE_K23P_RAPOR, GECMIS_KAYIT "K2.3-T".
- Etiket: #performans
- Kullanıcı ne dedi: Telefonda yaklaşık 1 dk donma görüldü (arşiv).
- Görevlerde bak: sürgü, ağır hesap
- Denenen: her sürgü olayında haritayı ve bedeni yeniden hesaplamak.

### KR-012 · Boşa yinelenen beden hesabı (26.12)
- Tür: kanıtlanmış hata (kod çalıştırılarak görüldü), oran_b3.js'de giderildi
- Neden: kısılacak sürgü yokken de ikili arama yapılıyor, beden 9 kez hesaplanıyordu.
- Ders: sonuç değişmeyecekse arama yapılmaz. oran.js'de eski davranış duruyor.
- Kaynak: ATOLYE_B2_INCELEME, ATOLYE_B3_RAPOR.
- Etiket: #performans
- Kullanıcı ne dedi: Kullanıcı bildirimi değil; kod çalıştırılarak bulundu.
- Görevlerde bak: beden hesabı, arama döngüleri
- Denenen: kısılacak sürgü yokken de ikili arama.

## Arşivden aktarılan geri bildirimler

### KR-013 · Gevşek ve hatalı kılıç kavraması
- Tür: kullanıcı geri bildirimi (A16), 28.12
- Denenen: parmakla kavramanın art arda sürümleri.
- Kullanıcı ne dedi: Tutuş gevşek; sıkma yanlış, serçe parmağı hatalı (arşiv özeti).
- Sorun: parmaklar sapı inandırıcı sarmıyordu.
- Ders: kavrama telefonda yakından kontrol edilir; yalnız bilgisayarda bakmak onay sayılmaz.
- Etiket: #el #kavrama
- Görevlerde bak: kılıç, yay, kalkan tutuşu
- Kaynak: GECMIS_KAYIT "K3 sıkı kavrama", "K3 kavrama 3".

### KR-014 · Ters dönen bilek, altta kalan başparmak
- Tür: A16 görüntülerinde görülen hata, 28.12
- Denenen: Kılıç vur sonu bilek ve tutuş.
- Kullanıcı ne dedi: bilinmiyor (A16 görüntüleri var)
- Sorun: bilek ters dönüyor, başparmak sapla parmakların altında.
- Ders: bilek dönüşü sınırlanır; başparmak sapın üstünden sarar.
- Etiket: #bilek #el
- Görevlerde bak: vuruş, savunma, silah tutuşu
- Kaynak: GECMIS_KAYIT "K3 bilek ve tutuş".

### KR-015 · Ön kol burulması ve sert dirsek çizgisi
- Tür: A16 görülen hata, 28.12 (v25-v26)
- Denenen: dirsek bükümü ve burulma kemiği.
- Kullanıcı ne dedi: bilinmiyor (A16 sonucu: v26 burulmayı giderdi, sert kıvrım kaldı)
- Sorun: ön kol burulup inceliyor; dirsekte sert çizgi.
- Ders: dirsek menteşe gibi bükülür; dirsek çevresi yakından bakılır.
- Etiket: #kol #dirsek
- Görevlerde bak: kolun büküldüğü hareketler
- Kaynak: GECMIS_KAYIT "K3 ön kol burulması", "K3 dirsek kıvrımı".

### KR-016 · Sahte görünen yürüme/koşma ve sorunlu hareketler
- Tür: kullanıcı geri bildirimi, 28.12
- Denenen: K3 hareket aktarımı.
- Kullanıcı ne dedi: Sayfa telefonda iyi, yürüme/koşma sahte; sonra tüm hareketler sorunlu bulundu (arşiv özeti).
- Sorun: telefonda diz bükülürken bozulma, parmak ucunda yürüme görüldü.
- Ders: hareketler tek tek düzeltilir ve telefonda ayrı ayrı onaylanır. Yürü, Koş, Koş -> Dur sonradan onaylandı.
- Etiket: #yürüme #ayak #omuz
- Görevlerde bak: yeni hareket, yürüme, koşma
- Kaynak: GECMIS_KAYIT "K3 hareket 2", "yürüme+koşma 2", "K3 sırayla düzeltme".

### KR-017 · Kod yazmadan önce adım adım plan
- Tür: kullanıcı isteği, 28.12
- Denenen: yürüyüşte omuz üzerine 3 başarısız deneme (KR-004).
- Kullanıcı ne dedi: Yeni sohbet kod yazmadan önce adım adım plan sunup onay alsın.
- Sorun: art arda deneme sonuç vermedi.
- Ders: bu istek omuz işi için yazıldı; genel onay kuralı KR-018.
- Etiket: #süreç #plan
- Görevlerde bak: omuz işi, tekrar başarısız olan düzeltmeler
- Kaynak: GECMIS_KAYIT "K3 omuz/ayak - YARIM".

## Doğrulanmış tercihler (kullanıcı açıkça söyledi)

### KR-018 · Sıradaki görev açık onaysız başlamaz
- Tür: açık kullanıcı kararı, 29.12
- Denenen: "çalıştı" sonrası sıradaki görevi aynı cevapta yapma kuralı.
- Kullanıcı ne dedi: "Çalıştı" yalnız o görevi onaylar; sonraki görev sunulur, açık onay olmadan başlanmaz.
- Sorun: otomatik geçiş istenmiyor.
- Ders: docs/KURALLAR.md "Onay protokolü". Eski otomatik geçiş kuralı: değişti.
- Etiket: #süreç #onay
- Görevlerde bak: her görev sonu
- Kaynak: kullanıcı talimatı (29.12 hafıza düzenleme sohbeti).

### KR-019 · Önce incele; yapılmayanı yapılmış gösterme
- Tür: açık kullanıcı kararı, 29.12
- Denenen: yok (çalışma protokolü).
- Kullanıcı ne dedi: Önce incele ve teşhis sun; onaysız kapsam genişletme; yapılmayan test, çalıştırılmayan kod, yapılmayan değişiklik bildirilmez.
- Sorun: yanlış rapor ve kapsam taşması riski.
- Ders: mevcut belgeler iyileştirilir, gereksiz yeni md açılmaz, önemli kayıt silinmez.
- Etiket: #süreç #dürüstlük
- Görevlerde bak: her görev
- Kaynak: kullanıcı talimatı (29.12 hafıza düzenleme sohbeti).

### KR-020 · Gerçekçilik ve öncelik sırası
- Tür: belgelerde kayıtlı karar
- Denenen: "modeller kodla" kararı (yerini aldı).
- Kullanıcı ne dedi: bilinmiyor (karar KURALLAR'da kayıtlı).
- Sorun: yok.
- Ders: ana kaynak docs/KURALLAR.md "Oyun".
- Etiket: #görünüş #performans
- Görevlerde bak: model, doku, görünüş, hız
- Kaynak: docs/KURALLAR.md "Oyun".

### KR-022 · ZIP yok, dosyalar ayrı teslim
- Tür: açık kullanıcı kararı, 29.12
- Denenen: güncellenen dosyaları ZIP olarak teslim etmek; yükleme (upload) bağlantısı vermek.
- Kullanıcı ne dedi: ZIP istemiyor; her değişen dosya ayrı indirilebilir olsun, klasör yolu ve yükleme sayfasını doğrudan açan bağlantı (upload/main) verilsin (önce istenen tree/main biçimi: değişti); yüklemeyi kendisi yapacak (özet).
- Sorun: bilinmiyor.
- Ders: ZIP hazırlanmaz; commit ve push yapılmaz. Eski yöntem: değişti.
- Etiket: #süreç #teslim
- Görevlerde bak: her teslim
- Kaynak: kullanıcı talimatı (29.12 hafıza düzenleme sohbeti).
- Durum (29.12, sonraki talimat): ZIP kısmı değişti, bkz. KR-026. Ayrı dosya, bağlantı ve commit/push yapmama geçerli.

### KR-024 · Bölge, komşu geçişleriyle birlikte ele alınır (29.12)
- Tür: açık kullanıcı kararı
- Kullanıcı ne dedi: Tek noktayı düzeltip çevresindeki bozulmaları görmezden gelme (özet).
- Ders: ana kaynak docs/KURALLAR.md "Deformasyon düzeltme".
- Etiket: #süreç #deformasyon
- Görevlerde bak: her deformasyon, ağırlık ve geometri işi

## Çıkarımlar (onaylanmadı, kural değildir)

### KR-021 · Beden bozulmalarına özellikle dikkat ediliyor olabilir
- Tür: VARSAYIM: KR-001, 002, 005, 013, 016 tekrarından çıkarım
- Denenen: yok.
- Kullanıcı ne dedi: Bunu genel bir tercih olarak söylemedi.
- Sorun: doğrulanmadı.
- Ders: teslimden önce el, kol, omuz yakın çekimde kontrol edilmesi önerilir; kullanıcı onaylamadan kurala çevrilmez.
- Etiket: #el #kol #omuz
- Görevlerde bak: hareket ve beden işleri
- Kaynak: bu belgedeki kayıtlar.

### KR-026 · Teslim biçimi: ayrı dosyalar ve ayrıca tek ZIP (29.12)
- Tür: açık kullanıcı kararı
- Kullanıcı ne dedi: Değişen her dosya ayrı indirilebilir ve gerçek GitHub klasör bağlantısıyla verilsin; ayrıca tamamı tek ZIP'te olsun. ZIP ayrı dosyaların yerine geçmez (devir notu).
- Ders: KR-022'nin "ZIP hazırlanmaz" kısmı değişti.
- Etiket: #süreç #teslim
- Görevlerde bak: her teslim
- Kaynak: devir notu ve yeni sohbet talimatı (29.12).

### KR-027 · Çalışmaya başlamadan paketin güncelliği doğrulanır (29.12)
- Tür: kanıtlanmış hata (giderildi)
- Denenen: v41, devir paketindeki eski hafıza ZIP'i (Film v3 öncesi, KR-021'de biten kayıtlar) üzerinde yapıldı.
- Kullanıcı ne dedi: İşlemler yeni ZIP'e (B-r-budun-main_19) yapılacaktı (özet).
- Sorun: v41 dosyaları yüklenseydi Film v4 ve KR-022/023/024 kaybolurdu. Belirti vardı: rapor KR-022/023'ten söz ediyordu, pakette yoktu.
- Ders: raporun andığı kayıt ya da sürüm pakette yoksa koda başlamadan güncel ZIP istenir.
- Etiket: #süreç #sürüm
- Görevlerde bak: yeni sohbette devralınan her iş

