// Teşhis ekranı, rapor kopyalama, ayrı ayrı kapatma anahtarları ve otomatik test (K2.3-T).
const ANAHTARLAR = [["kas", "Kas sistemi"], ["cozucu", "Kesişme çözücü"], ["yumusat", "Ters yüzey yumuşatma"],
  ["oran", "Bel/kalça sınırı"], ["keskin", "Yüksek ekran çözünürlüğü"]];
const TESTLER = [["Hepsi açık", {}], ["Kas sistemi kapalı", { kas: false }], ["Kesişme çözücü kapalı", { cozucu: false }],
  ["Yumuşatma kapalı", { yumusat: false }], ["Bel/kalça sınırı kapalı", { oran: false }], ["Ekran çözünürlüğü 1", { keskin: false }],
  ["Hafif mod (hepsi kapalı)", { kas: false, cozucu: false, yumusat: false, oran: false, keskin: false }]];
const ms = (x) => (x === undefined ? "ölçülmedi" : x < 10 ? `${x.toFixed(1)} ms` : `${Math.round(x)} ms`);
const tam = (x) => (Number.isFinite(x) && x > 0 ? Math.round(x) : "-");
const bekle = (s) => new Promise((r) => setTimeout(r, s));
const kareBekle = () => new Promise((r) => requestAnimationFrame(r));

export function panelKur(teshis, uyg, cizer, kutu) {
  const stil = document.createElement("style");
  stil.textContent = `#fps{white-space:pre;font:12px ui-monospace,monospace;background:#0008;padding:3px 6px;border-radius:5px;pointer-events:none}
    #tdugme{position:absolute;right:6px;top:6px}
    #teshis{position:absolute;inset:0;overflow:auto;background:#1d1c1af2;padding:8px;display:none;z-index:2}
    #teshis pre{white-space:pre-wrap;font:12px ui-monospace,monospace;user-select:text}#teshis textarea{width:100%;height:30vh}
    #perde{position:fixed;inset:0;z-index:9;display:none;flex-direction:column;justify-content:flex-end;align-items:center;padding:16px;text-align:center}
    #perde span{background:#000c;padding:8px 12px;border-radius:8px;margin-bottom:6px}`;
  document.head.append(stil);
  const yeni = (tip, ust, ozellik = {}) => { const e = Object.assign(document.createElement(tip), ozellik); ust.append(e); return e; };
  const ac = yeni("button", kutu, { id: "tdugme", textContent: "Teşhis" }), ekran = yeni("div", kutu, { id: "teshis" });
  const perde = yeni("div", document.body, { id: "perde" }), ilerleme = yeni("span", perde);
  let testSonucu = "", calisiyor = false, vazgec = false, yazi = null;

  function bellek() {
    const m = performance.memory;
    return m ? `JS yığını ${Math.round(m.usedJSHeapSize / 1048576)} MB (ekran kartı belleği bu sayıda yok)` : "tarayıcı desteklemiyor";
  }
  const satir = (ad, etiket) => {
    const k = teshis.islemler.get(ad);
    return `${etiket}: ${k ? `son ${ms(k.son)}, en çok ${ms(k.enCok)}, ${k.say} kez` : "ölçülmedi"}`;
  };
  const gpu = (ad, etiket) => (teshis.gpuVar ? satir(ad, etiket) : `${etiket}: desteklenmiyor`);
  function olcumler() {
    const t = teshis.toplam;
    return [`FPS anlık ${tam(teshis.anlik)} · ortalama ${tam(t.ort)} · en düşük (1 sn'lik) ${tam(t.enDusuk)}`,
      `Kare süresi: ${ms(teshis.kareMs || undefined)}`,
      `En uzun donma: ${ms(t.enUzun)} · 100 ms üstü takılma: ${t.t100} · 500 ms üstü donma: ${t.t500}`,
      satir("şekillendirme", "Model şekillendirme"), satir("ağ güncelleme", "Ağ güncelleme (normal, göz)"),
      satir("kas hesaplama", "Kas hesaplama (ekran iş parçacığı)"), gpu("GPU: kas birleştirme", "Kas birleştirme (GPU)"),
      satir("kesişme düzeltme", "Kesişme düzeltme (arka planda)"), satir("kas haritası", "Kas haritası oluşturma (arka planda)"),
      satir("kas haritası yükleme", "Kas haritasını ekran kartına yükleme"), satir("kas yerleri", "Kas yerleri (açılışta, ekranda)"),
      gpu("GPU: bir karenin çizimi", "GPU süresi (bir kare)"), `Bellek: ${bellek()}`].join("\n");
  }
  const anlat = (t) => {
    const ana = !teshis.uzunGorevVar ? "bilinmiyor" : t.ana === null ? "uzun görev görülmedi (çizim/GPU olabilir)" : ms(t.ana);
    return `${ms(t.ms)} | ana iş parçacığı meşgul: ${ana} | o sırada: ${t.islem.join(", ") || "ölçülen işlem yok"}`;
  };
  function takilmalar() {
    if (!teshis.takilmalar.length) return "100 ms üstü takılma yok.";
    return "En uzun takılmalar:\n" + [...teshis.takilmalar].sort((a, b) => b.ms - a.ms).map((t) => `- ${(t.son / 1000).toFixed(1)}. sn: ${anlat(t)}`).join("\n");
  }
  async function cihaz() {
    const gl = cizer.getContext(), e = gl.getExtension("WEBGL_debug_renderer_info");
    let model = "";
    try { const u = await navigator.userAgentData?.getHighEntropyValues(["model", "platformVersion"]); if (u) model = `${u.model || "model gizli"}, Android/OS ${u.platformVersion}`; } catch {}
    return [`Cihaz: ${model || "tarayıcı model bildirmiyor"}`, `Tarayıcı: ${navigator.userAgent}`,
      `Ekran kartı: ${e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : "bildirilmiyor"}`,
      `Ekran: ${screen.width}x${screen.height}, piksel oranı ${devicePixelRatio} (çizimde ${cizer.getPixelRatio()}) · çizim alanı ${cizer.domElement.width}x${cizer.domElement.height}`,
      `Çekirdek: ${navigator.hardwareConcurrency ?? "?"} · bildirilen bellek: ${navigator.deviceMemory ? navigator.deviceMemory + " GB sınıfı" : "bildirilmiyor"}`].join("\n");
  }
  async function rapor() {
    const kapali = ANAHTARLAR.filter(([k]) => !uyg.ayar[k]).map(([, ad]) => ad);
    return ["BOZKIR KARAKTER ATÖLYESİ — PERFORMANS RAPORU (K2.3-T)", new Date().toLocaleString("tr-TR"), await cihaz(),
      `Kalite: ${uyg.kaliteAdi()} · kapalı parçalar: ${kapali.join(", ") || "yok"}`,
      `Sayfa açılalı: ${Math.round(performance.now() / 1000)} sn`, "", olcumler(), "", takilmalar(), "",
      testSonucu || "Otomatik test çalıştırılmadı."].join("\n");
  }
  async function kopyala(dugme) {
    const metin = await rapor();
    try { await navigator.clipboard.writeText(metin); dugme.textContent = "Kopyalandı ✓"; }
    catch { // pano izni yoksa metin seçili olarak gösterilir
      const a = yeni("textarea", ekran, { value: metin, readOnly: true }); a.select(); a.scrollIntoView();
      dugme.textContent = "Aşağıdaki metni seçip kopyala";
    }
  }

  // Aynı hareketler her ayarda yinelenir: bekleme, kas, kilo, boy
  async function surukle(f, sure) {
    const t0 = performance.now();
    while (!vazgec) { const t = Math.min(1, (performance.now() - t0) / sure); f(t); if (t === 1) return; await kareBekle(); }
  }
  async function test() {
    calisiyor = true; vazgec = false; ekran.style.display = "none"; perde.style.display = "flex";
    const dur = yeni("button", perde, { textContent: "Testi durdur", onclick: () => (vazgec = true) });
    const eski = uyg.durumAl(), eskiAyar = { ...uyg.ayar }, sonuc = [];
    let gizlendi = false;
    const oncesi = `TEST BAŞLAMADAN ÖNCEKİ KULLANIM\n${olcumler()}\n${takilmalar()}`;
    const izle = () => (gizlendi ||= document.hidden);
    document.addEventListener("visibilitychange", izle);
    try {
      ilerleme.textContent = "Kas haritası ölçülüyor… telefona dokunma";
      uyg.uygula({ kas: true, cozucu: true, yumusat: true, oran: true, keskin: true });
      uyg.kasAyarla(1); await bekle(300);
      teshis.bolumBasla(); uyg.haritaYenile();
      for (let i = 0; i < 300 && !uyg.haritaHazir() && !vazgec; i++) await bekle(100);
      await bekle(700);
      const h = teshis.bolumBitir();
      sonuc.push(`Kas haritası: oluşturma ${ms(h.islem.get("kas haritası"))} (arka planda), yükleme ${ms(h.islem.get("kas haritası yükleme"))}, bu sırada en uzun donma ${ms(h.enUzun)}` +
        (h.takilma ? `\n  takılma: ${anlat(h.takilma)}` : ""));
      for (let i = 0; i < TESTLER.length && !vazgec; i++) {
        const [ad, kapat] = TESTLER[i];
        ilerleme.textContent = `Test ${i + 1}/${TESTLER.length}: ${ad} — telefona dokunma`;
        uyg.uygula({ kas: true, cozucu: true, yumusat: true, oran: true, keskin: true, ...kapat });
        uyg.durumKoy({}); await bekle(1500); // ayar değişiminin kendi takılması sayılmaz
        teshis.bolumBasla(); await bekle(2000); const bos = teshis.bolumBitir();
        teshis.bolumBasla(); await surukle((t) => uyg.kasAyarla(t), 2000); const kas = teshis.bolumBitir();
        teshis.bolumBasla();
        await surukle((t) => uyg.surgu("kilo", t), 1500); await surukle((t) => uyg.surgu("boy", -t), 1500); await bekle(2000);
        const beden = teshis.bolumBitir(), s = beden.islem.get("şekillendirme"), k = beden.islem.get("kesişme düzeltme");
        const enKotu = [kas, beden].map((x) => x.takilma).filter(Boolean).sort((a, b) => b.ms - a.ms)[0];
        const b = (x) => `FPS ${tam(x.ort)}, en uzun ${ms(x.enUzun)}, >100: ${x.t100}, >500: ${x.t500}`;
        sonuc.push(`[${ad}]\n  boşta: ${b(bos)}\n  kas sürgüsü: ${b(kas)}\n  kilo+boy: ${b(beden)}\n  şekillendirme en çok ${ms(s)} · kesişme en çok ${ms(k)}` +
          (teshis.gpuVar ? ` · GPU kare ${ms(beden.islem.get("GPU: bir karenin çizimi"))}` : "") +
          (enKotu ? `\n  en kötü takılma: ${anlat(enKotu)}` : ""));
      }
    } finally {
      teshis.bolumBitir(); document.removeEventListener("visibilitychange", izle);
      uyg.uygula(eskiAyar); uyg.durumKoy(eski); dur.remove();
      perde.style.display = "none"; calisiyor = false;
      teshis.sifirla(); // üstteki sayaçlar testten sonraki normal kullanımı göstersin
    }
    testSonucu = "OTOMATİK TEST" + (vazgec ? " (yarıda kesildi)" : "") + (gizlendi ? " (UYARI: test sırasında uygulama arka plana alındı, sayılar güvenilmez)" : "") + "\n" + sonuc.join("\n") + "\n\n" + oncesi;
    goster();
  }

  function goster() {
    ekran.innerHTML = ""; ekran.style.display = "block";
    yeni("button", ekran, { textContent: "Kapat", onclick: () => { ekran.style.display = "none"; yazi = null; } });
    yeni("button", ekran, { textContent: "Otomatik testi başlat (~1 dk)", onclick: test });
    const k = yeni("button", ekran, { textContent: "Performans raporunu kopyala" }); k.onclick = () => kopyala(k);
    yeni("button", ekran, { textContent: "Sayaçları sıfırla", onclick: () => { teshis.sifirla(); testSonucu = ""; goster(); } });
    yeni("div", ekran, { textContent: "Elle deneme: bir parçayı kapat, Kapat'a bas, sürgüleri oynat." });
    for (const [anahtar, ad] of ANAHTARLAR)
      yeni("button", ekran, { textContent: `${ad}: ${uyg.ayar[anahtar] ? "açık" : "KAPALI"}`, className: uyg.ayar[anahtar] ? "acik" : "",
        onclick: () => { uyg.uygula({ [anahtar]: !uyg.ayar[anahtar] }); teshis.sifirla(); goster(); } });
    yazi = yeni("pre", ekran); guncelle();
  }
  function guncelle() { if (yazi) yazi.textContent = `${olcumler()}\n\n${takilmalar()}\n\n${testSonucu}`; }
  ac.onclick = () => (ekran.style.display === "block" ? (ekran.style.display = "none", (yazi = null)) : goster());

  const rozet = kutu.querySelector("#fps");
  setInterval(() => {
    if (document.hidden) return;
    const t = teshis.toplam;
    rozet.textContent = `${tam(teshis.anlik)} FPS · ${tam(teshis.kareMs)} ms\nort ${tam(t.ort)} · en az ${tam(t.enDusuk)}\ndonma en çok ${Math.round(t.enUzun)} ms\n>100: ${t.t100} · >500: ${t.t500}`;
    if (!calisiyor) guncelle();
  }, 1000);
}
