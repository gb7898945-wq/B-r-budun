// Tam otomatik test: ÖNCE performans, SONRA görüntü; sonuç tek ZIP (PNG + rapor.md + rapor.json).
import * as THREE from "three";
import { zipYap } from "../atolye/js/zip.js?v=1";

const HIZ = new URLSearchParams(location.search).has("hizli") ? 0.15 : 1; // yalnız geliştirme denemesi
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const kareBekle = () => new Promise((r) => requestAnimationFrame(r));
const ikiKare = async () => { await kareBekle(); await kareBekle(); };
const CINS = [["e", "erkek"], ["k", "kadin"]];
const AYARLAR = [["temel", "yeni", 0, 0], ["eski_05", "eski", 0.5, 0], ["eski_1", "eski", 1, 0], ["yeni_05", "yeni", 0.5, 0],
  ["yeni_1", "yeni", 1, 0], ["birlikte_05", "birlikte", 0.5, 0], ["birlikte_1", "birlikte", 1, 0]];
const EK_GORUNTU = [["yeni_guclu_dogal", "yeni", 0.5, 0.4]];
const SISTEM_ADI = { eski: "Eski kabartma", yeni: "Yeni B (hazır hedef)", birlikte: "Eski + Yeni birlikte" };

function ozet(a) {
  if (!a.length) return null;
  const s = [...a].sort((x, y) => x - y), top = a.reduce((x, y) => x + y, 0), say = (n) => a.filter((x) => x > n).length;
  const y = (x) => Math.round(x * 10) / 10;
  return { sureSn: y(top / 1000), kare: a.length, fps: y((a.length * 1000) / top), yuzde95Ms: y(s[Math.floor(s.length * 0.95)]),
    enUzunMs: y(s.at(-1)), ust25: say(25), ust50: say(50), ust100: say(100), ust500: say(500) };
}

export function testKur(a) {
  const stil = document.createElement("style");
  stil.textContent = `#tamtest{position:absolute;right:6px;top:52px;z-index:1;background:#8a6a32}
    #otoperde{position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:16px;text-align:center}
    #otoperde span{background:#000d;padding:8px 12px;border-radius:8px;margin:4px}
    #otoperde a{font:inherit;background:#8a6a32;color:#fff;padding:14px 18px;border-radius:8px;text-decoration:none;margin:4px}`;
  document.head.append(stil);
  const dugme = Object.assign(document.createElement("button"), { id: "tamtest", textContent: "Tam test (ZIP)" });
  a.kutu.append(dugme);

  let vazgec = false, gizlendi = false, calisiyor = false;
  document.addEventListener("visibilitychange", () => { if (calisiyor && document.hidden) gizlendi = true; });
  const denetle = () => { if (vazgec) throw new Error("Kullanıcı durdurdu"); };

  // Her karede f(0..1) çağırıp kare aralıklarını toplar
  async function olc(ms, f) {
    const ara = []; ms *= HIZ;
    let t0 = await kareBekle(), onceki = t0;
    for (;;) {
      denetle();
      const t = await kareBekle(); ara.push(t - onceki); onceki = t;
      const u = Math.min(1, (t - t0) / ms); f?.(u);
      if (u === 1) return ozet(ara);
    }
  }
  async function hazirBekle() {
    const t0 = performance.now();
    await ikiKare();
    while (!a.hazir()) { denetle(); if (performance.now() - t0 > 30000) return false; await bekle(50); }
    await ikiKare(); return true;
  }
  // Sürgü tepki süresi: ayardan ilk kareye ve bütün arka plan işleri bitene kadar
  async function uygulaOlc(cins, sistem, seviye, kas) {
    a.bellekSil(); a.teshis.bolumBasla();
    const t0 = performance.now();
    a.uygula(cins, sistem, seviye, kas);
    await ikiKare(); const ilk = performance.now() - t0;
    const tamam = await hazirBekle(), tam = performance.now() - t0;
    const b = a.teshis.bolumBitir(), islem = Object.fromEntries([...b.islem].map(([k, v]) => [k, Math.round(v * 10) / 10]));
    return { ilkKareMs: Math.round(ilk), tamHazirMs: Math.round(tam), zamanAsimi: !tamam, enUzunKareMs: Math.round(b.enUzun), islemlerMs: islem };
  }
  function cevir(mesafe, oranY) {
    const boy = a.boyYuksekligi(), y = boy * oranY;
    return (u) => {
      const aci = u * Math.PI * 2;
      a.kamera.position.set(Math.sin(aci) * mesafe, y, Math.cos(aci) * mesafe); a.kamera.lookAt(0, y, 0);
    };
  }

  async function performansAsamasi(sonuc, ilerle) {
    ilerle("Isınma: kas haritası ve gölgelendiriciler hazırlanıyor");
    sonuc.ilkKurulum = await uygulaOlc("e", "eski", 1, 0);
    await uygulaOlc("e", "birlikte", 0.5, 0); await uygulaOlc("e", "yeni", 0.5, 0);
    let no = 0;
    for (const [c, cad] of CINS) for (const [ad, sistem, seviye, kas] of AYARLAR) {
      ilerle(`1/2 Performans ${++no}/14: ${cad} ${ad}`);
      const tepki = await uygulaOlc(c, sistem, seviye, kas);
      await bekle(500 * HIZ);
      const k = { cinsiyet: cad, ayar: ad, sistem, belirginlik: seviye, tepki };
      a.bak(); k.bosta = await olc(1500);
      k.donmeTamBoy = await olc(2000, cevir(4.3, 0.5));
      k.donmeYakin = await olc(2000, cevir(1.1, 0.72));
      a.bak();
      if (seviye > 0) { a.bellekSil(); k.surguSurukleme = await olc(2000, (u) => a.seviye(u)); await hazirBekle(); }
      sonuc.performans.push(k);
    }
  }

  // Yakın çekim hedefleri temel ağda bir kez seçilir, sonra bedenle birlikte kayar
  const enYakin = (p) => {
    let iyi = 0, uzak = Infinity;
    for (const k of a.vi) { const d = (a.temel[k * 3] - p[0]) ** 2 + (a.temel[k * 3 + 1] - p[1]) ** 2 + (a.temel[k * 3 + 2] - p[2]) ** 2; if (d < uzak) { uzak = d; iyi = k; } }
    return iyi;
  };
  const NOKTA = { yuz: enYakin([0, 7.1, 1.6]), boyun: enYakin([0, 5.9, 0.8]), gogus: enYakin([0, 4.4, 1.6]), karin: enYakin([0, 1.8, 1.6]),
    sirt: enYakin([0, 3.6, -1.2]), kol: enYakin([3.13, 3.49, 0.5]), diz: enYakin([1.58, -3.69, 0.8]), kalca: enYakin([1.1, 0.49, 1]) };
  function gorunumler() {
    const boy = a.boyYuksekligi(), n = (ad, xSifir = true) => {
      const k = NOKTA[ad] * 3;
      return new THREE.Vector3(xSifir ? 0 : a.P[k] * 0.1, a.P[k + 1] * 0.1 + a.yerY(), a.P[k + 2] * 0.1);
    };
    const tam = new THREE.Vector3(0, boy / 2, 0), h = boy * 1.15;
    const bacak = new THREE.Vector3(0, n("kalca").y / 2 + 0.03, 0);
    // [ad, hedef, yatay açı, görünen yükseklik (m)]; modelin sağı kameranın -x yönüdür
    return [["on", tam, 0, h], ["arka", tam, 180, h], ["sag", tam, -90, h], ["sol", tam, 90, h],
      ["45_derece", tam, 45, h], ["yuz", n("yuz"), 0, 0.34], ["boyun", n("boyun"), 30, 0.4], ["gogus", n("gogus"), 0, 0.6],
      ["karin", n("karin"), 0, 0.6], ["sirt", n("sirt"), 180, 0.75], ["kol", n("kol", false), 30, 0.85], ["bacaklar", bacak, 0, n("kalca").y * 1.2]];
  }
  const W = 400, Y = 500, UST = 90;
  const cekim = new THREE.PerspectiveCamera(30, W / Y, 0.03, 50);
  async function levha(cad, ad, sistem, seviye, kas) {
    const tuval = Object.assign(document.createElement("canvas"), { width: W * 4, height: UST + Y * 3 }), c = tuval.getContext("2d");
    c.fillStyle = "#1d1c1a"; c.fillRect(0, 0, tuval.width, tuval.height);
    c.fillStyle = "#fff"; c.font = "bold 30px system-ui";
    c.fillText(`${cad.toUpperCase()} · ${SISTEM_ADI[sistem]} · belirginlik ${seviye} · kas hacmi ${kas} · kilo 0`, 16, 38);
    c.font = "20px system-ui"; c.fillText(a.ayarYazisi(), 16, 72, tuval.width - 32);
    const liste = gorunumler();
    const oran = a.cizer.getPixelRatio();
    a.cizer.setPixelRatio(1); a.cizer.setSize(W, Y, false);
    liste.forEach(([gad, hedef, aci, yuk], i) => {
      const d = yuk / (2 * Math.tan(THREE.MathUtils.degToRad(15))), r = THREE.MathUtils.degToRad(aci);
      cekim.position.set(hedef.x + Math.sin(r) * d, hedef.y, hedef.z + Math.cos(r) * d); cekim.lookAt(hedef);
      a.cizer.render(a.sahne, cekim);
      const x = (i % 4) * W, y = UST + Math.floor(i / 4) * Y;
      c.drawImage(a.cizer.domElement, x, y, W, Y); // çizimle aynı görevde okunmalı
      c.fillStyle = "#000b"; c.fillRect(x, y, W, 30); c.fillStyle = "#ffd68a"; c.font = "18px system-ui";
      c.fillText(`${gad} | ${sistem} ${seviye}`, x + 8, y + 21);
    });
    a.cizer.setPixelRatio(oran); a.boyutGeri();
    const blob = await new Promise((r) => tuval.toBlob(r, "image/png"));
    if (!blob) throw new Error("PNG oluşturulamadı");
    return { ad: `goruntu/${cad}_${ad}.png`, blob };
  }
  async function goruntuAsamasi(dosyalar, ilerle) {
    let no = 0;
    for (const [c, cad] of CINS) for (const [ad, sistem, seviye, kas] of [...AYARLAR, ...EK_GORUNTU]) {
      ilerle(`2/2 Görüntü ${++no}/16: ${cad} ${ad}`);
      a.uygula(c, sistem, seviye, kas); await hazirBekle();
      dosyalar.push(await levha(cad, ad, sistem, seviye, kas));
    }
  }

  function markdown(s) {
    const h = (o) => (o ? `${o.fps} / ${o.yuzde95Ms} / ${o.enUzunMs}` : "-");
    const satir = s.performans.map((k) => `| ${k.cinsiyet} | ${k.ayar} | ${k.tepki.ilkKareMs} | ${k.tepki.tamHazirMs} | ${h(k.bosta)} | ${h(k.donmeTamBoy)} | ${h(k.donmeYakin)} | ${h(k.surguSurukleme)} |`);
    return ["# Karakter atölyesi otomatik test raporu", "", `Durum: ${s.durum}`, ...(s.uyari.length ? s.uyari.map((u) => `- UYARI: ${u}`) : []),
      "", "## Cihaz", ...Object.entries(s.cihaz).map(([k, v]) => `- ${k}: ${v}`),
      "", `İlk kurulum (kas haritası, ısınma): tam hazır ${s.ilkKurulum?.tamHazirMs ?? "-"} ms, en uzun kare ${s.ilkKurulum?.enUzunKareMs ?? "-"} ms`,
      "", "## Performans", "Hücreler: FPS / %95 kare ms / en uzun kare ms. Tepki: ilk kare ve arka plan işleri bitene kadar (ms). Arka plan beklemesine kesişme çözücünün 350 ms gecikmesi dahildir.",
      "", "| Model | Ayar | İlk kare | Tam hazır | Boşta | Dönme (tam boy) | Dönme (yakın) | Sürgü sürükleme |", "|---|---|---|---|---|---|---|---|", ...satir,
      "", "Ayrıntılar (>25/50/100/500 ms sayıları, işlem süreleri) rapor.json içinde. FPS ekran yenileme hızıyla sınırlıdır; ekran kartı belleği ölçülemez.",
      "Görüntüler performans bittikten sonra alındı. Işık yönlü olduğu için sağ ve sol görünümün aydınlığı farklıdır."].join("\n");
  }

  async function calistir() {
    calisiyor = true; vazgec = false; gizlendi = false;
    const perde = Object.assign(document.createElement("div"), { id: "otoperde" }), yazi = document.createElement("span");
    const dur = Object.assign(document.createElement("button"), { textContent: "Testi durdur", onclick: () => (vazgec = true) });
    perde.append(yazi, dur); document.body.append(perde);
    const ilerle = (m) => (yazi.textContent = `${m} · telefona dokunma`);
    let kilit = null; try { kilit = await navigator.wakeLock?.request("screen"); } catch {}
    const sonuc = { surum: "K2.3-TEST-1", tarih: new Date().toISOString(), durum: "tamamlandı", uyari: [], cihaz: a.cihaz(), ilkKurulum: null, performans: [] };
    if (HIZ !== 1) sonuc.uyari.push("Kısaltılmış geliştirme denemesi");
    const dosyalar = [], eski = a.sakla();
    try {
      await performansAsamasi(sonuc, ilerle);
      await goruntuAsamasi(dosyalar, ilerle);
    } catch (e) { sonuc.durum = `yarıda kaldı: ${e.message}`; console.warn(e); }
    a.teshis.bolumBitir(); a.geri(eski); kilit?.release();
    if (gizlendi) sonuc.uyari.push("Test sırasında uygulama arka plana alındı; sayılar güvenilmez");
    sonuc.bellekSonunda = performance.memory ? `${Math.round(performance.memory.usedJSHeapSize / 1048576)} MB JS yığını` : "desteklenmiyor";
    dur.remove(); yazi.textContent = "ZIP hazırlanıyor…";
    try {
      const metin = (ad, t) => ({ ad, blob: new Blob([t]) });
      const zip = await zipYap([metin("rapor.md", markdown(sonuc)), metin("rapor.json", JSON.stringify(sonuc, null, 1)), ...dosyalar]);
      const z = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "");
      const bag = Object.assign(document.createElement("a"), { href: URL.createObjectURL(zip), download: `atolye_test_${z}.zip`,
        textContent: `ZIP indir (${(zip.size / 1048576).toFixed(1)} MB)` });
      yazi.textContent = `Test ${sonuc.durum} · ${dosyalar.length} görüntü`;
      const kapat = Object.assign(document.createElement("button"), { textContent: "Kapat", onclick: () => { URL.revokeObjectURL(bag.href); perde.remove(); calisiyor = false; } });
      perde.append(bag, kapat);
    } catch (e) { yazi.textContent = `ZIP hazırlanamadı: ${e.message}`; perde.onclick = () => { perde.remove(); calisiyor = false; }; }
  }
  dugme.onclick = () => { if (!calisiyor) calistir(); };
}
