# MEKANİK (ne nasıl çalışır)
İlgili: docs/GORSEL.md, docs/YONTEM.md Y4-Y6, docs/KAHRAMAN.md, docs/DOGA.md, docs/HIKAYE.md, docs/ETKILESIM.md, docs/SAVAS.md
Yönetici: DURUM.md. Burada değişen karar ilgili dosyayla çelişirse ikisini de düzelt.
"(ö)" öneridir, denenip ayarlanır.

## M1. Hareket
- (ö) Yürüme 1,6 m/sn, koşma 5 m/sn, yaralı topallama 1 m/sn.
- (ö) Ani dönüş ve ani duruş yok, yumuşak hızlanma. Dik yamaç yavaşlatır.
- (ö) Telefonda hareket çubuğu sona kadar itilince koşulur.

## M2. Beden
- Açlık, susuzluk, üşüme, yorgunluk, uyku. Topallama, kanama, tedavi.
- Ağırlık sınırı ve at heybesi. Ölünce yaralı olarak obada uyanılır.

## M3. Savaş
- Yönlü vuruş, savuşturma, kaçınma. Her darbe tehlikeli.
- Kılıç ve ok yıpranır; oklar sınırlı, yerden toplanır.

- (ö) Vuruş denetimi: "Vur"a dokunmak üstten, sola ya da sağa kaydırmak o yandan vurur (klavye F, Z, C). Prototipte talim için tahta kılıç ve talim kazığı kullanılır; asıl kılıç hikâyede edinilir.
- (ö) Prototip haydudu: 10 m'de fark eder, 3,4 m/sn kovalar, sopayı 0,7 sn kaldırıp vurur (geri çekilen kurtulur), 18 m uzaklaşınca vazgeçer. Haydut 2,2 m içindeyken "Vur" kahramanı ona döndürür.
- (ö) Prototip canı: 100; sopa darbesi 25; 6 sn darbesiz kalınca saniyede 3 dolar; düşen obada 60 canla uyanır. Haydut 4 darbede aman diler, 30 sn saldırmaz. Eşya kaybı (M11) envanter gelince eklenecek.

## M4. At
- Bkz. docs/KAHRAMAN.md "At".

## M5. İnsan ve hayvan davranışı
- Kişiler uyur, yer, çalışır; yapılanları hatırlar.
- Hayvanlar: av izi, rüzgârla taşınan koku, sürü davranışı.
- Kaynaklar tükenir, mevsimle geri gelir.
- Oyunda bir gün 24 gerçek dakika sürer. İnsan modelleri kodla yapılır, hafif tutulur. ("Kodla" kısmının yerine docs/KURALLAR.md "Oyun" gerçekçilik kararı geçti.)

## M6. Güven ve rütbe
- Güven 0-100: 25 silah verilir, 50 otağa giriş, 75 birlik emaneti.
- (ö) Başlangıç güveni 10. Konuşmada dürüst söz +2, sert söz −3, görevi reddetmek −3, (ö) görevi teslim etmek +5.
- Er (emir alır), Onbaşı 10, Yüzbaşı 100, Binbaşı 1000, Tümen başı 10.000. Kalabalıklar temsili.

## M7. İnşa
- Malzeme taşınır, aşama aşama kurulur. Önce obayı onar (çadır, ağıl, ocak), sonra demirhane, kule, çit, karakollar.

## M8. Alışveriş
- Temel yol takas (koyun, at, kürk, keçe, demir). Değerli ödeme ipek. Sikke (Kaiyuan Tongbao, Soğd, gümüş) çoğunlukla tüccarlarla.

## M9. Zaman ve kayıt
- 1 gün 30 dakika, mevsim 10 gün, yıl 40 gün. Uyuyunca zaman ilerler. Zorluk seçeneği yok.
- AÇIK ÇELİŞKİ (gün süresi): burada 30 dk; M5, js/gunluk.js ve onaylı 2.3.3 ise 24 dk. Kullanıcı karar verecek.
- Otomatik tek kayıt: visibilitychange ve pagehide, önemli olaylar, uyku, 30 saniyede bir. Eski kayda dönülmez.

## M10. Töre, baskın, hayvan yakalama
- Kahraman ölümlük bir töre suçu işlerse idam edilir (gösterilmez), kayıt silinir, oyun baştan başlar. M2 ve M9'daki ölüm ve kayıt kurallarının istisnasıdır.
- Baskın: mevsimde en çok bir kez, ilk mevsimde yok. Gözcü haberinden sonra pusat ve at için yaklaşık 1 gerçek dakika hazırlık.
- Yaban hayvanı yakalama: iz sür, rüzgâr altından yaklaş, kementle yakala, birkaç gün alıştır. Günde en çok bir başarılı yakalama.

## M11. Beden, düşme, yaşlanma
- Açlık ve soğuk orta sertlikte.
- Savaşta düşünce zaman geçer, bazı eşya kaybolur (idam hariç, M10).
- Çocuklar büyür, yaşlılar ölebilir.

## M12. Kervan
- Tüccar kervanı mevsimde bir gelir; takas yapar, haber getirir (M8).

## M13. Kişi hafızası
- Her kişinin kendi hafızası vardır ve oyun kaydında tutulur.
- Kayıt: ne oldu, kim yaptı, ne zaman, nerede, kişi kendi mi gördü yoksa duydu mu, iyi mi kötü mü, ne kadar önemli.
- Konuşma seçenekleri, görev sonuçları, yardım, hırsızlık, töre suçu hatırlanır. Haber kişiden kişiye yayılır.
- Küçük olaylar zamanla unutulur; büyükleri (can kurtarma, ihanet, yalan) kalıcıdır.
- Davranışa etkisi: selam, söz, fiyat, yardım, güven. Hazır sözlerle yapılır (veri/sozler.json); internet ve canlı yapay zekâ gerekmez.

## M14. Ekonomi
- Emeğin karşılığı: yemek, barınak, eşya, güven.
- Obanın ortak ambarı: yiyecek, yem, odun gözle görülür biçimde azalıp artar.
- Sürü baharda yavrular; yem sınırı aşırı büyümeyi önler.
