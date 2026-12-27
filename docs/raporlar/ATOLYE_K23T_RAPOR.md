# K2.3-T raporu: telefonda performans teşhisi (26.12.2026)
İlgili: docs/raporlar/ATOLYE_K23P_RAPOR.md
Test telefonu: Samsung Galaxy A16. Bu sürüm telefonda DENENMEDİ. Ana oyun dosyaları değişmedi. K3'e geçilmedi.

## Eklenenler
- Ekranın sol üstünde sürekli: anlık FPS, kare süresi, ortalama, en düşük FPS, en uzun donma, 100 ms ve 500 ms üstü sayıları.
- "Teşhis" düğmesi: işlem süreleri, bellek, GPU süresi, en uzun takılmalar ve o sırada yapılan iş.
- "Performans raporunu kopyala".
- Elle anahtarlar: kas sistemi, kesişme çözücü, ters yüzey yumuşatma, bel/kalça sınırı, yüksek ekran çözünürlüğü. Sayfa yenilenince hepsi açılır.
- "Otomatik test": 7 ayarda aynı sürgü hareketlerini yapar; sonra ayarları geri getirir.
- Desteklenmeyen ölçüm "desteklenmiyor" yazar. Önceki sürümdeki tahmini doku belleği kaldırıldı.

## Sayıların sınırı
- Bellek yalnız tarayıcının JS yığınıdır; ekran kartı belleği ölçülemez.
- GPU süresi birçok telefonda desteklenmez; desteklenirse 30 karede bir ölçülür.
- "Ana iş parçacığı meşgul" tarayıcının uzun görev bildirimindendir. "o sırada" listesi aynı anda ölçülen işlerdir; tek başına neden kanıtı değildir.
- Model şekillendirme, bel/kalça sınırı ve yumuşatmayı birlikte kapsar.
- Kas açılışındaki yükleme süresi işlemci tarafıdır; ekran kartının bitirme süresi takılma sayaçlarına yansır.

## Bilgisayar tarayıcısında denendi (yazılımsal ekran kartı; A16 için kanıt değil)
- Bilerek oluşturulan 0,7 sn'lik donma yakalandı.
- Otomatik test sonuna kadar çalıştı, rapor panoya kopyalandı, sayfa hatası yok.
- Bu makinede kas sistemi kapanınca FPS yaklaşık 25'ten 40'a çıktı; diğer tek tek kapatmalar belirgin fark vermedi.

## Darboğaz
A16 için henüz BİLİNMİYOR. Bu sürümde hız düzeltmesi yapılmadı. Otomatik test raporu gelince:
- Yalnız "Kas sistemi kapalı" belirgin hızlıysa: kas gölgelendiricisinde piksel başına 6 doku okuması 2'ye indirilir.
- "Ekran çözünürlüğü 1" belirgin hızlıysa: varsayılan piksel oranı yeniden ayarlanır.
- "Kesişme çözücü / yumuşatma / oran" kapalıyken takılma bitiyorsa: o hesap ele alınır.
- Takılmalarda ana iş parçacığı meşgul ve ölçülen işlem yoksa: ölçüm noktaları genişletilir.
