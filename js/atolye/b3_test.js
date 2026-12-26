// B3 tam test: geometri (gerçek B2 koduyla), WebGL görüntüleri, performans; sonuç tek ZIP. B2 dosyaları değişmez.
import * as THREE from "three";
import { zipYap } from "./zip.js?v=1";
import { boyunTestKur } from "./b3_boyun_test.js?v=1";

const SURUM = "B3.1-TAM-TEST-1", TOL = 1e-4; // model birimi (dm): 0,01 mm
const HIZ = new URLSearchParams(location.search).has("hizli") ? 0.1 : 1; // yalnız geliştirme denemesi
const KASLAR = ["omuz", "gogus", "sirt", "karin", "ustkol", "onkol", "uyluk", "baldir"];
const KALIN = "measure-neck-circ|decr";
const CINS = [["e", "erkek"], ["k", "kadin"]], YON = { on: 0, yan: 90, arka: 180 };
const kare = () => new Promise(requestAnimationFrame);
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const yuvarla = (x) => Math.round(x * 10) / 10;
const surguler = (boyun, kalin, kas) => ({ "b.boyun": boyun, [KALIN]: kalin, ...Object.fromEntries(KASLAR.map((k) => [`b.${k}`, kas])) });
// [kod, ad, boyun, kalınlık, kaslar, yönler]
const SENARYO = [["A", "Temel", 0, 0, 0, ["on", "yan", "arka"]], ["B", "Boyun maksimum", 1, 0, 0, ["on", "yan", "arka"]],
  ["C", "Boyun kalınlığı", 0, 1, 0, ["on", "yan"]], ["D", "Boyun + kalınlık", 1, 1, 0, ["on", "yan"]],
  ["E", "Tüm kaslar", 0, 0, 1, ["on", "yan", "arka"]], ["F", "Tüm kaslar + boyun", 1, 0, 1, ["on", "yan", "arka"]]];
const GEOMETRI = [["temel", {}], ["kilo+1", { kilo: 1 }], ["kilo-1", { kilo: -1 }], ["kas hacmi+1", { kas: 1 }], ["kas hacmi-1", { kas: -1 }],
  ["tüm kaslar 1", surguler(0, 0, 1)], ["boyun kalınlığı 1", { [KALIN]: 1 }], ["boyun kalınlığı -1", { [KALIN]: -1 }],
  ["hepsi birlikte", { kilo: 1, kas: 1, ...surguler(0, 1, 1) }], ["zayıf + kaslar", { kilo: -1, ...surguler(0, 0, 0.5) }]];

const sonlu = (A) => A.reduce((n, x) => n + (Number.isFinite(x) ? 0 : 1), 0);
function fark(a, b) {
  let enCok = 0, top = 0, farkli = 0;
  for (let i = 0; i < a.length; i += 3) {
    const d = Math.hypot(a[i] - b[i], a[i + 1] - b[i + 1], a[i + 2] - b[i + 2]);
    enCok = Math.max(enCok, d); top += d; if (d > TOL) farkli++;
  }
  return { koseSayisi: a.length / 3, enBuyukFark: enCok, ortalamaFark: top / (a.length / 3), farkliKose: farkli };
}

// Gerçek B2 sayfasını gizli çerçevede çalıştırır: kaynak okunur, sonuna yalnız okuma kancası eklenir (dosya değişmez)
async function b2Ac() {
  const tam = (p) => new URL(p, location.href).href, metin = async (p) => { const r = await fetch(tam(p)); if (!r.ok) throw new Error(`${p} okunamadı`); return r.text(); };
  const modul = tam("js/atolye/atolye_b2.js");
  const kod = (await metin("js/atolye/atolye_b2.js"))
    .replace(/from "\.\/([^"]+)"/g, (_, d) => `from "${new URL(d, modul).href}"`).replaceAll("import.meta.url", JSON.stringify(modul)) +
    `\nwindow.__b2 = { async hesapla(c, d) { cins = c; durum[c] = { ...d }; iptal(); bellek.clear(); sonAnahtar = ""; guncelle();
      const t = performance.now(); while (!bellek.has(anahtarBul())) { if (performance.now() - t > 40000) throw new Error("B2 zaman aşımı"); await new Promise((r) => setTimeout(r, 40)); }
      return P.slice(); } };`;
  const url = URL.createObjectURL(new Blob([kod], { type: "text/javascript" }));
  const html = (await metin("karakter-atolyesi-b2.html")).replace(/src="js\/atolye\/atolye_b2\.js[^"]*"/, `src="${url}"`);
  const f = Object.assign(document.createElement("iframe"), { srcdoc: html });
  f.style.cssText = "position:fixed;left:-500px;width:200px;height:300px";
  document.body.append(f);
  const kapat = () => { f.contentDocument?.querySelector("canvas")?.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(); f.remove(); URL.revokeObjectURL(url); };
  const t = performance.now();
  while (!f.contentWindow?.__b2) { if (performance.now() - t > 40000) { kapat(); throw new Error("B2 sayfası açılamadı"); } await bekle(100); }
  return { hesapla: (c, d) => f.contentWindow.__b2.hesapla(c, d), kapat };
}

export function testKur(a) {
  const dugme = Object.assign(document.createElement("button"), { textContent: "TAM TESTİ BAŞLAT" });
  dugme.style.cssText = "position:absolute;right:6px;top:52px;z-index:2;background:#8a6a32;font-weight:bold";
  a.kutu.append(dugme);
  boyunTestKur(a);
  let calisiyor = false, gizlendi = 0, vazgec = false;
  document.addEventListener("visibilitychange", () => { if (calisiyor && document.hidden) gizlendi++; });
  const denetle = () => { if (vazgec) throw new Error("Kullanıcı durdurdu"); };
  async function ayarla(c, d) {
    denetle(); a.ayarla(c, d);
    const t = performance.now();
    while (!a.hazir()) { denetle(); if (performance.now() - t > 40000) throw new Error("B3 hesabı zaman aşımı"); await bekle(40); }
  }

  const G = 960, Y = 1000, UST = 170, cekim = [new THREE.PerspectiveCamera(30, 560 / 830, 0.03, 50), new THREE.PerspectiveCamera(30, 400 / 830, 0.03, 50)];
  // Gerçek WebGL çizimi: render ile aynı görevde 2B tuvale kopyalanır, sonra boş/siyah olmadığı denetlenir
  async function cek(cad, s, yon, sira, cerceve) {
    await kare();
    const [kod, ad] = s, tuval = Object.assign(document.createElement("canvas"), { width: G, height: Y });
    const c = tuval.getContext("2d", { willReadFrequently: true });
    c.fillStyle = "#1d1c1a"; c.fillRect(0, 0, G, Y);
    const oran = a.cizer.getPixelRatio(), r = THREE.MathUtils.degToRad(YON[yon]), dolu = [];
    a.cizer.setPixelRatio(1);
    [[0, 560, cerceve.boy / 2, cerceve.boy * 1.12], [560, 400, cerceve.boyun, 0.66]].forEach(([x, w, hy, yuk], i) => {
      const k = cekim[i], u = yuk / (2 * Math.tan(THREE.MathUtils.degToRad(15)));
      a.cizer.setSize(w, 830, false);
      k.position.set(Math.sin(r) * u, hy, Math.cos(r) * u); k.lookAt(0, hy, 0);
      a.cizer.render(a.sahne, k);
      c.drawImage(a.cizer.domElement, x, UST, w, 830);
      const p = c.getImageData(x, UST, w, 830).data;
      let n = 0, top = 0;
      for (let j = 0; j < p.length; j += 4 * 37) { top++; if (p[j] + p[j + 1] + p[j + 2] > 30 && Math.abs(p[j] - 85) + Math.abs(p[j + 1] - 82) + Math.abs(p[j + 2] - 75) > 24) n++; }
      dolu.push(n / top);
    });
    a.cizer.setPixelRatio(oran); a.boyutGeri();
    const v = a.degerler(), f = (x) => (+x).toFixed(2);
    c.fillStyle = "#fff"; c.font = "bold 30px system-ui";
    c.fillText(`${cad === "erkek" ? "ERKEK" : "KADIN"} | B3.1 | ${kod}. ${ad} | ${yon === "on" ? "ÖN" : yon.toUpperCase()} | #${sira}`, 14, 36);
    c.font = "21px system-ui";
    [`Boyun: ${f(v.boyun)} (uygulanan ${f(v.boyunUygulanan)}; çevre payı ${f(v.cevrePayi)}) · Boyun kalınlığı: ${f(v.kalinlik)} (uygulanan ${f(v.kalinlikUygulanan)})`,
      `Kaslar sürgü: ${KASLAR.map((k) => `${k} ${f(v.kas[k])}`).join(" · ")}`,
      `Kaslar uygulanan: ${KASLAR.map((k) => f(v.kasUygulanan[k])).join(" / ")}`,
      `Kilo: ${f(v.kilo)} · Boy sürgüsü: ${f(v.boy)} · Boy: ${v.boyCm} cm · Kas hacmi: ${f(v.kasHacmi)} · ${SURUM}`]
      .forEach((m, i) => c.fillText(m, 14, 68 + i * 29, G - 28));
    const gecerli = dolu[0] > 0.02 && dolu[1] > 0.05 && !a.cizer.getContext().isContextLost();
    const blob = await new Promise((ok) => tuval.toBlob(ok, "image/png"));
    if (!blob) throw new Error("PNG oluşturulamadı");
    return { blob, kayit: { sira, cinsiyet: cad, senaryo: kod, yon, degerler: v, karakterPikselOrani: dolu.map((x) => +x.toFixed(3)), gecerli } };
  }

  async function geometriAsamasi(s, ilerle) {
    ilerle("Geometri: B2 sayfası açılıyor", 0);
    const b2 = await b2Ac();
    try {
      let n = 0;
      for (const [c, cad] of CINS) for (const [ad, d] of GEOMETRI) {
        ilerle(`Geometri: ${cad} ${ad}`, 2 + (++n) * 1.4);
        const eski = await b2.hesapla(c, d); await ayarla(c, { ...d, "b.boyun": 0 });
        const f = fark(eski, a.P);
        s.geometri.push({ cinsiyet: cad, durum: ad, surguler: d, ...f, gecersizB2: sonlu(eski), gecersizB3: sonlu(a.P), gecti: f.farkliKose === 0 && !sonlu(eski) && !sonlu(a.P) });
      }
      // Karşı kontrol: boyun 1 fark vermiyorsa ölçüm güvenilmez
      for (const [c, cad] of CINS) {
        const eski = await b2.hesapla(c, {}); await ayarla(c, { "b.boyun": 1 });
        const f = fark(eski, a.P);
        s.karsiKontrol.push({ cinsiyet: cad, ...f });
        if (!f.farkliKose) s.hatalar.push(`${cad}: karşı kontrol fark bulmadı`);
      }
    } finally { b2.kapat(); }
  }

  async function goruntuAsamasi(s, dosya, ilerle) {
    let sira = 0;
    for (const [c, cad] of CINS) {
      await ayarla(c, surguler(0, 0, 0));
      const boy = a.boyYuksekligi(), cerceve = { boy, boyun: boy * 0.84 }; // cinsiyet başına sabit kadraj
      for (const sn of SENARYO) {
        try {
          await ayarla(c, surguler(sn[2], sn[3], sn[4]));
          const gecersiz = sonlu(a.P) + sonlu(a.normaller());
          if (gecersiz) s.hatalar.push(`${cad} ${sn[0]}: ${gecersiz} geçersiz sayı`);
          for (const yon of sn[5]) {
            ilerle(`Görüntü: ${cad} ${sn[0]} ${yon}`, 32 + (++sira) * 0.9);
            const { blob, kayit } = await cek(cad, sn, yon, sira, cerceve);
            const ad = sn[0] === "A" ? `boyun_0_${yon}` : sn[0] === "B" ? `boyun_1_${yon}` : `diger_senaryolar/${sn[0]}_${yon}`;
            kayit.dosya = `Gorseller/${cad}/${ad}.png`;
            if (!kayit.gecerli) s.hatalar.push(`${kayit.dosya}: 3B karakter görünmüyor (siyah/boş)`);
            s.goruntuler.push(kayit); dosya(kayit.dosya, blob);
          }
        } catch (e) { denetle(); s.hatalar.push(`Görüntü ${cad} ${sn[0]}: ${e.message}`); }
      }
    }
  }

  async function karsilastir(s, dosyalar, dosya) {
    const bul = (ad) => dosyalar.find((d) => d.ad.endsWith(ad))?.blob;
    for (const [, cad] of CINS) for (const yon of Object.keys(YON)) {
      const iki = [bul(`${cad}/boyun_0_${yon}.png`), bul(`${cad}/boyun_1_${yon}.png`)];
      if (!iki[0] || !iki[1]) continue;
      const t = Object.assign(document.createElement("canvas"), { width: 800, height: Y }), c = t.getContext("2d");
      for (const [i, b] of iki.entries()) {
        const im = await createImageBitmap(b); // yalnız boyun yakın çekimi ve değer başlığı
        c.drawImage(im, 560, UST, 400, 830, i * 400, UST, 400, 830); c.drawImage(im, 0, 0, G, UST, i * 400, 90, 400, 71); im.close();
      }
      c.fillStyle = "#fff"; c.font = "bold 28px system-ui"; const deger = (n) => s.goruntuler.find((g) => g.dosya.endsWith(`${cad}/boyun_${n}_${yon}.png`)).degerler.boyun.toFixed(2);
      c.fillText(`${cad.toUpperCase()} ${yon.toUpperCase()} · sol: Boyun ${deger(0)} · sağ: Boyun ${deger(1)}`, 14, 50);
      dosya(`Gorseller/karsilastirmalar/${cad}_boyun_${yon}.png`, await new Promise((ok) => t.toBlob(ok, "image/png")));
    }
  }

  async function olc(ms, f) {
    const ara = [], t0 = await kare(); let once = t0;
    for (;;) {
      const t = await kare(); denetle(); ara.push(t - once); once = t;
      const u = Math.min(1, (t - t0) / (ms * HIZ)); f?.(u, t - t0); if (u === 1) break;
    }
    const top = ara.reduce((x, y) => x + y, 0), sirali = [...ara].sort((x, y) => x - y), ust = (n) => ara.filter((x) => x > n).length;
    let n = 0, sure = 0, enDusuk = Infinity;
    for (const x of ara) { n++; sure += x; if (sure >= 1000) { enDusuk = Math.min(enDusuk, n * 1000 / sure); n = sure = 0; } }
    return { sureSn: yuvarla(top / 1000), kare: ara.length, ortalamaFps: yuvarla(ara.length * 1000 / top), enDusukFps1sn: Number.isFinite(enDusuk) ? yuvarla(enDusuk) : "ölçülmedi",
      ortalamaKareMs: yuvarla(top / ara.length), yuzde95Ms: yuvarla(sirali[Math.floor(sirali.length * 0.95)]), enUzunMs: yuvarla(sirali.at(-1)),
      ust33: ust(33), ust50: ust(50), ust100: ust(100), ust500: ust(500) };
  }
  async function performansAsamasi(s, ilerle) {
    const dalga = (u) => Math.round((0.5 - 0.5 * Math.cos(u * Math.PI * 4)) * 50) / 50; // 0→1→0, iki kez
    const don = (u) => a.kamerayaBak(u * Math.PI * 2, 4.3), yak = (u) => a.kamerayaBak(0, 4.3 - 3.2 * dalga(u));
    const oyna = (anahtarlar) => (u) => anahtarlar.forEach((k) => a.surgu(k, dalga(u)));
    const kas = KASLAR.map((k) => `b.${k}`), hepsi = [...kas, "b.boyun"];
    const L = [["1 Boşta", "e"], ["2 Kamera döndürme", "e", don], ["3 Yakınlaştırma", "e", yak], ["4 Erkek kas", "e", oyna(kas)],
      ["5 Kadın kas", "k", oyna(kas)], ["6 Erkek boyun", "e", oyna(["b.boyun"])], ["7 Kadın boyun", "k", oyna(["b.boyun"])],
      ["8 Erkek tüm kas + boyun", "e", oyna(hepsi)], ["8 Kadın tüm kas + boyun", "k", oyna(hepsi)]];
    ilerle("Performans: ısınma", 62); await ayarla("e", surguler(0, 0, 0)); a.bak(); await olc(5000);
    for (const [i, [ad, c, f]] of L.entries()) {
      ilerle(`Performans: ${ad}`, 64 + i * 3.6);
      try {
        await ayarla(c, surguler(0, 0, 0)); a.bak(); await olc(1500);
        const once = a.hesapSayisi(), gizli = gizlendi; a.teshis.bolumBasla(); a.hesapMs(true);
        const o = await olc(8000, f), b = a.teshis.bolumBitir();
        s.performans.push({ senaryo: ad, ...o, geometriHesapSayisi: a.hesapSayisi() - once, toplamHesapMs: yuvarla(a.hesapMs(true)),
          enUzunIslemMs: Object.fromEntries([...(b?.islem ?? [])].map(([k, v]) => [k, yuvarla(v)])), arkaPlanaAlindi: gizlendi > gizli,
          jsBellekMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : "bilinmiyor" });
      } catch (e) { denetle(); s.hatalar.push(`Performans ${ad}: ${e.message}`); }
    }
  }

  function markdown(s) {
    const tablo = (b, L) => [`| ${b.join(" | ")} |`, `|${b.map(() => "---").join("|")}|`, ...L.map((l) => `| ${l.join(" | ")} |`)].join("\n");
    const resim = (cad) => s.goruntuler.filter((g) => g.cinsiyet === cad).map((g) => `- ${g.senaryo} ${g.yon}: [${g.dosya}](${g.dosya}) ${g.gecerli ? "" : "GEÇERSİZ"}`).join("\n");
    const perf = s.performans.map((p) => [p.senaryo, p.ortalamaFps, p.enDusukFps1sn, p.ortalamaKareMs, p.yuzde95Ms, p.enUzunMs, p.ust33, p.ust50, p.ust100, p.ust500]);
    return [`# B3 tam test raporu`, `## 1. Sürüm\n${SURUM} · ${s.tarih} · durum: ${s.durum}`,
      `## 2. Cihaz ve tarayıcı\n${Object.entries(s.cihaz).map(([k, v]) => `- ${k}: ${v}`).join("\n")}`,
      `## 3. Senaryolar\n${SENARYO.map((x) => `- ${x[0]}. ${x[1]}: boyun ${x[2]}, kalınlık ${x[3]}, kaslar ${x[4]}`).join("\n")}`,
      `## 4. Kadın görüntüleri\n${resim("kadin")}`, `## 5. Erkek görüntüleri\n${resim("erkek")}`,
      `## 6. B2-B3 eşitliği (boyun 0)\nTolerans: ${TOL} model birimi (0,01 mm). Farklar model birimi (dm).\n\n${tablo(["Model", "Durum", "En büyük", "Ortalama", "Farklı köşe", "NaN/Inf B2/B3", "Sonuç"],
        s.geometri.map((g) => [g.cinsiyet, g.durum, g.enBuyukFark.toExponential(2), g.ortalamaFark.toExponential(2), g.farkliKose, `${g.gecersizB2}/${g.gecersizB3}`, g.gecti ? "GEÇTİ" : "KALDI"]))}`,
      `Karşı kontrol (B2 ile boyun 1, fark beklenir): ${s.karsiKontrol.map((k) => `${k.cinsiyet} ${k.farkliKose} köşe`).join(", ")}`,
      `## 7. Boyun ve boyun kalınlığı\nİki çevre payının toplamı 1'i geçmez; kalınlık 1 iken boyun sürgüsü yalnız enseyi ekler (senaryo D). Görsel değerlendirme C ve D görüntüleriyle elle yapılır.`,
      `## 8. Performans (gerçek cihaz ölçümü)\n${tablo(["Senaryo", "FPS", "En düşük", "Kare ms", "%95", "En uzun", ">33", ">50", ">100", ">500"], perf)}`,
      `## 9. Hesaplama sayıları\n${tablo(["Senaryo", "Beden hesabı", "Toplam ana iş parçacığı ms"], s.performans.map((p) => [p.senaryo, p.geometriHesapSayisi, p.toplamHesapMs]))}`,
      `## 10. Hatalar ve uyarılar\n${[...s.hatalar, ...s.uyari].map((x) => `- ${x}`).join("\n") || "Yok"}`,
      `## 11. Kontroller\n- Geometri: ${s.geometri.filter((g) => g.gecti).length}/${CINS.length * GEOMETRI.length} geçti\n- Görüntü (boş/siyah değil): ${s.goruntuler.filter((g) => g.gecerli).length}/32 geçti\n- Performans: ${s.performans.length}/9 ölçüldü (geçme eşiği tanımlı değil)`].join("\n\n");
  }

  async function calistir() {
    calisiyor = true; vazgec = false; gizlendi = 0;
    const perde = document.createElement("div"), yazi = document.createElement("p");
    perde.style.cssText = "position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:16px;text-align:center;text-shadow:0 0 4px #000";
    const dur = Object.assign(document.createElement("button"), { textContent: "Testi durdur", onclick: () => (vazgec = true) });
    perde.append(yazi, dur); document.body.append(perde);
    const ilerle = (m, y) => (yazi.textContent = `%${Math.round(y)} · ${m} · telefona dokunma`);
    let kilit; try { kilit = await navigator.wakeLock?.request("screen"); } catch {}
    const gl = a.cizer.getContext(), ek = gl.getExtension("WEBGL_debug_renderer_info");
    const s = { surum: SURUM, tarih: new Date().toISOString(), durum: "tamamlandı", uyari: [], hatalar: [], geometri: [], karsiKontrol: [], goruntuler: [], performans: [],
      cihaz: { tarayici: navigator.userAgent, ekran: `${screen.width}x${screen.height}`, pikselOrani: devicePixelRatio, kalite: a.kalite(),
        ekranKarti: ek ? gl.getParameter(ek.UNMASKED_RENDERER_WEBGL) : "bilinmiyor", cekirdek: navigator.hardwareConcurrency ?? "bilinmiyor", bellekGB: navigator.deviceMemory ?? "bilinmiyor" } };
    if (HIZ !== 1) s.uyari.push("Kısaltılmış geliştirme denemesi; performans sayıları geçersiz");
    const dosyalar = [], dosya = (ad, blob) => dosyalar.push({ ad, blob }), eski = a.sakla();
    const hata = (e) => s.hatalar.push(String(e.message ?? e));
    const dinle = (e) => hata(e.error ?? e.reason ?? e); addEventListener("error", dinle); addEventListener("unhandledrejection", dinle);
    for (const [ad, asama] of [["Geometri", () => geometriAsamasi(s, ilerle)], ["Görüntü", () => goruntuAsamasi(s, dosya, ilerle)],
      ["Karşılaştırma", () => karsilastir(s, dosyalar, dosya)], ["Performans", () => performansAsamasi(s, ilerle)]]) {
      try { denetle(); await asama(); } catch (e) { hata(`${ad}: ${e.message}`); if (vazgec) break; }
    }
    a.teshis.bolumBitir(); a.geri(eski); kilit?.release();
    removeEventListener("error", dinle); removeEventListener("unhandledrejection", dinle);
    if (gizlendi) s.uyari.push("Ekran kapandı veya sekme arka plana alındı; performans güvenilmez");
    if (vazgec) s.durum = "kullanıcı durdurdu"; else if (s.hatalar.length || s.geometri.some((g) => !g.gecti)) s.durum = "tamamlandı, başarısız kontrol var";
    ilerle("ZIP hazırlanıyor", 98); dur.remove();
    try {
      const json = (ad, o) => dosya(ad, new Blob([JSON.stringify(o, null, 1)])), md = (ad, t) => dosya(ad, new Blob([t]));
      md("ATOLYE_B3_RAPOR.md", markdown(s)); json("test_sonuclari.json", s); json("cihaz_bilgileri.json", s.cihaz); json("hata_kaydi.json", { hatalar: s.hatalar, uyari: s.uyari });
      json("Performans/fps_sonuclari.json", s.performans);
      json("Performans/hesaplama_sureleri.json", s.performans.map(({ senaryo, geometriHesapSayisi, toplamHesapMs, enUzunIslemMs }) => ({ senaryo, geometriHesapSayisi, toplamHesapMs, enUzunIslemMs })));
      md("Performans/performans_ozeti.md", s.performans.map((p) => `- ${p.senaryo}: ${p.ortalamaFps} FPS, %95 ${p.yuzde95Ms} ms, en uzun ${p.enUzunMs} ms`).join("\n"));
      json("Geometri/b2_b3_karsilastirma.json", { tolerans: TOL, sonuclar: s.geometri });
      json("Geometri/koordinat_farklari.json", s.geometri.map(({ cinsiyet, durum, enBuyukFark, ortalamaFark, farkliKose }) => ({ cinsiyet, durum, enBuyukFark, ortalamaFark, farkliKose })));
      const zip = await zipYap(dosyalar.map((d) => ({ ad: `B3_TAM_TEST/${d.ad}`, blob: d.blob })));
      const bag = Object.assign(document.createElement("a"), { href: URL.createObjectURL(zip), download: `B3_TAM_TEST_${s.tarih.slice(0, 16).replace(/[-:T]/g, "")}.zip`, textContent: `ZIP indir (${(zip.size / 1048576).toFixed(1)} MB)` });
      bag.style.cssText = "background:#8a6a32;color:#fff;padding:14px 18px;border-radius:8px";
      yazi.textContent = `%100 · Test ${s.durum} · ${s.goruntuler.length} görüntü`;
      perde.append(bag, Object.assign(document.createElement("button"), { textContent: "Kapat", onclick: () => { URL.revokeObjectURL(bag.href); perde.remove(); calisiyor = false; } }));
    } catch (e) { yazi.textContent = `ZIP hazırlanamadı: ${e.message} (kapatmak için dokun)`; perde.onclick = () => { perde.remove(); calisiyor = false; }; }
  }
  dugme.onclick = () => { if (!calisiyor) calistir(); };
}
