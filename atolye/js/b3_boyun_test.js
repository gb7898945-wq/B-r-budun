// 2. aşama hedefli boyun testi: yalnız okur ve dener; B3 geometrisini ve ayarlarını değiştirmez.
import * as THREE from "three";
import { zipYap } from "./zip.js?v=1";

const TOL = 1e-4; // model birimi (1 = 10 cm), yani 0,01 mm
const KALIN = "measure-neck-circ|decr", CINS = [["e", "erkek"], ["k", "kadin"]], YON = [["on", 0], ["yan", 90], ["arka", 180]];
const SENARYO = [0, 1, -1].flatMap((t) => [0, 1].map((b) => ({ ad: `kalinlik_${t}_boyun_${b}`, t, b })));
const kare = () => new Promise(requestAnimationFrame), bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const y2 = (x) => Math.round(x * 100) / 100;

function fark(a, b) {
  let enBuyuk = 0, top = 0, degisen = 0;
  for (let i = 0; i < a.length; i += 3) {
    const d = Math.hypot(a[i] - b[i], a[i + 1] - b[i + 1], a[i + 2] - b[i + 2]);
    if (d > TOL) degisen++; if (d > enBuyuk) enBuyuk = d; top += d;
  }
  return { degisenKose: degisen, enBuyukFarkMm: y2(enBuyuk * 100), ortalamaFarkMm: +(top * 300 / a.length).toFixed(4) };
}
// Boyun kuşağı: "Boyun kalınlığı" hedefinin oynattığı köşelerin (baş ve omuz oynamaz) orta yüksekliğindeki ±2 cm dilim
function kusak(P, K) {
  const M = []; let top = 0, agirlik = 0;
  for (let i = 0; i < P.length; i += 3) {
    const d = Math.hypot(K[i] - P[i], K[i + 1] - P[i + 1], K[i + 2] - P[i + 2]);
    if (d > 0.005) { M.push(i); top += P[i + 1] * d; agirlik += d; }
  }
  const h = top / agirlik;
  return { h, L: M.filter((i) => Math.abs(P[i + 1] - h) < 0.2) };
}
// Genişlik (x) ve derinlik (z) uzanım; yükseklik dilim köşelerinin ortalama y konumu (mm)
function olcu(P, L) {
  const uzanim = (e) => { let az = Infinity, cok = -Infinity; for (const i of L) { az = Math.min(az, P[i + e]); cok = Math.max(cok, P[i + e]); } return y2((cok - az) * 100); };
  return { genislik: uzanim(0), derinlik: uzanim(2), yukseklik: y2(L.reduce((t, i) => t + P[i + 1], 0) / L.length * 100) };
}

export function boyunTestKur(a) {
  const dugme = Object.assign(document.createElement("button"), { textContent: "BOYUN TESTİ (2. aşama)" });
  dugme.style.cssText = "position:absolute;right:6px;top:96px;z-index:2;background:#8a6a32";
  a.kutu.append(dugme);
  let calisiyor = false, vazgec = false, gizlendi = false;
  document.addEventListener("visibilitychange", () => { if (calisiyor && document.hidden) gizlendi = true; });
  async function ayarla(c, s) {
    if (vazgec) throw new Error("Kullanıcı durdurdu");
    const t = performance.now(); a.hesapMs(true); const once = a.hesapSayisi();
    a.ayarla(c, { "b.boyun": s.b, [KALIN]: s.t });
    while (!a.hazir()) { if (vazgec || performance.now() - t > 40000) throw new Error(vazgec ? "Kullanıcı durdurdu" : "Hesap zaman aşımı"); await bekle(40); }
    return { hazirMs: Math.round(performance.now() - t), hesapMs: y2(a.hesapMs(false)), hesapSayisi: a.hesapSayisi() - once };
  }
  // Ekrana çizilen ağın köşeleri (hesap dizisinden ayrı bir kopya)
  function agKonum() {
    let ag; a.sahne.traverse((o) => { if (o.isMesh && (!ag || o.geometry.attributes.position.count > ag.geometry.attributes.position.count)) ag = o; });
    return ag.geometry.attributes.position.array.slice();
  }
  const sürgüler = () => [...document.querySelectorAll("#panel input[type=range]")].map((i) =>
    `${i.parentElement.firstChild.textContent} ${(+i.value).toFixed(2)}/${i.parentElement.querySelector("output").textContent}`);

  const G = 900, Y = 1100, UST = 270, kamera = new THREE.PerspectiveCamera(30, 1, 0.03, 50);
  async function cek(cad, s, yon, aci, cerceve) {
    await kare();
    const t = Object.assign(document.createElement("canvas"), { width: G, height: Y }), c = t.getContext("2d", { willReadFrequently: true });
    c.fillStyle = "#1d1c1a"; c.fillRect(0, 0, G, Y);
    const oran = a.cizer.getPixelRatio(), r = THREE.MathUtils.degToRad(aci);
    a.cizer.setPixelRatio(1);
    for (const [x, w, hy, yuk] of [[0, 400, cerceve.boy / 2, cerceve.boy * 1.12], [400, 500, cerceve.boyun, 0.62]]) {
      const u = yuk / (2 * Math.tan(THREE.MathUtils.degToRad(15)));
      a.cizer.setSize(w, Y - UST, false); kamera.aspect = w / (Y - UST); kamera.updateProjectionMatrix();
      kamera.position.set(Math.sin(r) * u, hy, Math.cos(r) * u); kamera.lookAt(0, hy, 0);
      a.cizer.render(a.sahne, kamera); c.drawImage(a.cizer.domElement, x, UST, w, Y - UST);
    }
    a.cizer.setPixelRatio(oran); a.boyutGeri();
    const piksel = c.getImageData(400, UST, 500, Y - UST).data;
    c.fillStyle = "#fff"; c.font = "bold 26px system-ui";
    c.fillText(`${cad.toUpperCase()} · Boyun kalınlığı ${s.t.toFixed(2)} · Boyun ${s.b.toFixed(2)} · ${yon.toUpperCase()}`, 12, 32);
    c.font = "17px system-ui";
    const L = [...sürgüler(), "Yüz sürgüleri: varsayılan"];
    c.fillText("Sürgü / uygulanan değer:", 12, 56);
    L.forEach((m, i) => c.fillText(m, 12 + (i % 3) * 296, 78 + Math.floor(i / 3) * Math.min(21, 190 / Math.ceil(L.length / 3)), 288));
    const blob = await new Promise((ok) => t.toBlob(ok, "image/png"));
    if (!blob) throw new Error("PNG oluşturulamadı");
    return { blob, piksel };
  }
  async function fps() {
    const t0 = await kare(); let t = t0, n = 0, enUzun = 0;
    while (t - t0 < 2000) { const y = await kare(); enUzun = Math.max(enUzun, y - t); t = y; n++; }
    return { fps: y2(n * 1000 / (t - t0)), enUzunKareMs: Math.round(enUzun) };
  }

  async function test(s, dosya, ilerle) {
    let no = 0;
    for (const [c, cad] of CINS) {
      await ayarla(c, SENARYO[0]);
      const temel = a.P.slice(), agTemel = agKonum();
      await ayarla(c, { t: 1, b: 0 }); const k = kusak(agTemel, agKonum()), boy = a.boyYuksekligi();
      let alt = Infinity; for (let i = 1; i < agTemel.length; i += 3) alt = Math.min(alt, agTemel[i]);
      const cerceve = { boy, boyun: (k.h - alt) * 0.1 }, sakli = {};
      s.kusak[cad] = { yukseklikModel: y2(k.h), koseSayisi: k.L.length };
      for (const sn of SENARYO) {
        ilerle(`${cad} ${sn.ad}`, ++no / 13);
        const sure = await ayarla(c, sn), P = a.P.slice(), ag = agKonum(), d = a.degerler(), resim = {};
        for (const [yon, aci] of YON) {
          const g = await cek(cad, sn, yon, aci, cerceve);
          dosya(`Gorseller/${cad}/${sn.ad}_${yon}.png`, g.blob); resim[yon] = g.piksel; s.goruntuSayisi++;
        }
        sakli[sn.ad] = { P, ag, resim };
        s.sonuclar.push({ cinsiyet: cad, senaryo: sn.ad, kalinlik: sn.t, boyun: sn.b, uygulanan: d, surguDogru: d.boyun === sn.b && d.kalinlik === sn.t,
          temeleGore: fark(temel, P), olcuMm: olcu(ag, k.L), performans: { ...sure, ...(await fps()) } });
      }
      // Sürgü 0 → 1: aynı kalınlıkta geometri, çizilen ağ ve görüntü değişmeli
      for (const t of [0, 1, -1]) {
        const x = sakli[`kalinlik_${t}_boyun_0`], y = sakli[`kalinlik_${t}_boyun_1`];
        const goruntuFarki = Object.fromEntries(YON.map(([yon]) => {
          let n = 0; const p = x.resim[yon], q = y.resim[yon];
          for (let i = 0; i < p.length; i += 4) if (Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]) > 12) n++;
          return [yon, n];
        }));
        const o0 = olcu(x.ag, k.L), o1 = olcu(y.ag, k.L), g = fark(x.P, y.P), ag = fark(x.ag, y.ag);
        s.boyunEtkisi.push({ cinsiyet: cad, kalinlik: t, ...g, cizilenAgDegisenKose: ag.degisenKose, degisimMm: Object.fromEntries(Object.keys(o0).map((e) => [e, y2(o1[e] - o0[e])])),
          goruntuDegisenPiksel: goruntuFarki, gecti: g.degisenKose > 0 && ag.degisenKose > 0 && Object.values(goruntuFarki).some((n) => n > 0) });
      }
      // Tekrar: ters sırada yeniden hesaplanır (bellek silinir), ilk sonuçla karşılaştırılır
      for (const sn of [...SENARYO].reverse()) {
        ilerle(`${cad} tekrar ${sn.ad}`, 0.95);
        await ayarla(c, sn === SENARYO.at(-1) ? SENARYO[0] : { t: 0, b: 0 }); await ayarla(c, sn);
        const f = fark(sakli[sn.ad].P, a.P);
        s.tekrar.push({ cinsiyet: cad, senaryo: sn.ad, ...f, gecti: f.degisenKose === 0 });
      }
    }
  }

  function rapor(s) {
    const tablo = (b, L) => [`| ${b.join(" | ")} |`, `|${b.map(() => "---").join("|")}|`, ...L.map((l) => `| ${l.join(" | ")} |`)].join("\n");
    const ok = (x) => (x ? "GEÇTİ" : "KALDI");
    return [`# B3.1 hedefli boyun testi (2. aşama)\n${s.tarih} · durum: ${s.durum}\n${s.cihaz}`,
      `## Boyun 0 → 1 (aynı kalınlıkta)\n${tablo(["Model", "Kalınlık", "Köşe", "En büyük mm", "Ortalama mm", "Genişlik Δ", "Derinlik Δ", "Yükseklik Δ", "Sonuç"],
        s.boyunEtkisi.map((r) => [r.cinsiyet, r.kalinlik, r.degisenKose, r.enBuyukFarkMm, r.ortalamaFarkMm, r.degisimMm.genislik, r.degisimMm.derinlik, r.degisimMm.yukseklik, ok(r.gecti)]))}`,
      `## Senaryolar (temel: kalınlık 0, boyun 0)\n${tablo(["Model", "Senaryo", "Köşe", "En büyük mm", "Ortalama mm", "Gen. mm", "Der. mm", "Yük. mm", "Sürgü"],
        s.sonuclar.map((r) => [r.cinsiyet, r.senaryo, r.temeleGore.degisenKose, r.temeleGore.enBuyukFarkMm, r.temeleGore.ortalamaFarkMm, r.olcuMm.genislik, r.olcuMm.derinlik, r.olcuMm.yukseklik, ok(r.surguDogru)]))}`,
      `## Tekrarlanabilirlik\n${s.tekrar.filter((r) => r.gecti).length}/${s.tekrar.length} aynı (tolerans 0,01 mm)`,
      `## Performans\n${tablo(["Model", "Senaryo", "Hazır ms", "Hesap ms", "Hesap", "FPS", "En uzun kare"], s.sonuclar.map((r) => { const p = r.performans; return [r.cinsiyet, r.senaryo, p.hazirMs, p.hesapMs, p.hesapSayisi, p.fps, p.enUzunKareMs]; }))}`,
      `## Ölçüm tanımı\nBoyun kuşağı: temel bedende "Boyun kalınlığı" hedefinin oynattığı köşelerin orta yüksekliğindeki ±2 cm sabit dilim. Genişlik x, derinlik z uzanımıdır (çevre ölçüsü değildir); yükseklik dilim köşelerinin ortalama y konumudur. Hazır süresi 350 ms kesişme beklemesini içerir.`,
      `## Hatalar ve uyarılar\n${s.hatalar.join("\n") || "Yok"}`].join("\n\n");
  }

  dugme.onclick = async () => {
    if (calisiyor) return;
    calisiyor = true; vazgec = false; gizlendi = false;
    const perde = document.createElement("div"), yazi = document.createElement("p");
    perde.style.cssText = "position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:16px;text-shadow:0 0 4px #000";
    const dur = Object.assign(document.createElement("button"), { textContent: "Testi durdur", onclick: () => (vazgec = true) });
    perde.append(yazi, dur); document.body.append(perde);
    const ilerle = (m, o) => (yazi.textContent = `%${Math.round(Math.min(o, 1) * 100)} (${m.split(" ")[0]}) · ${m} · telefona dokunma`);
    let kilit; try { kilit = await navigator.wakeLock?.request("screen"); } catch {}
    const s = { tarih: new Date().toISOString(), durum: "tamamlandı", cihaz: navigator.userAgent, kusak: {}, goruntuSayisi: 0, sonuclar: [], boyunEtkisi: [], tekrar: [], hatalar: [] };
    const dosyalar = [], dosya = (ad, blob) => dosyalar.push({ ad: `B3_BOYUN_TEST/${ad}`, blob }), eski = a.sakla();
    try { await test(s, dosya, ilerle); } catch (e) { s.durum = "yarıda kaldı"; s.hatalar.push(e.message); }
    a.geri(eski); kilit?.release(); dur.remove();
    if (gizlendi) s.hatalar.push("Sekme arka plana alındı; performans güvenilmez");
    if (s.durum === "tamamlandı" && [...s.boyunEtkisi, ...s.tekrar].some((r) => !r.gecti)) s.durum = "tamamlandı, başarısız kontrol var";
    try {
      dosya("BOYUN_RAPOR.md", new Blob([rapor(s)]));
      dosya("sonuclar.json", new Blob([JSON.stringify(s, null, 1)]));
      dosya("performans.json", new Blob([JSON.stringify(s.sonuclar.map((r) => ({ cinsiyet: r.cinsiyet, senaryo: r.senaryo, ...r.performans })), null, 1)]));
      const zip = await zipYap(dosyalar);
      const bag = Object.assign(document.createElement("a"), { href: URL.createObjectURL(zip), download: "B3_BOYUN_TEST.zip", textContent: `ZIP indir (${(zip.size / 1048576).toFixed(1)} MB)` });
      bag.style.cssText = "background:#8a6a32;color:#fff;padding:14px 18px;border-radius:8px";
      yazi.textContent = `Test ${s.durum} · ${s.goruntuSayisi} görüntü`;
      perde.append(bag, Object.assign(document.createElement("button"), { textContent: "Kapat", onclick: () => { URL.revokeObjectURL(bag.href); perde.remove(); calisiyor = false; } }));
    } catch (e) { yazi.textContent = `ZIP hazırlanamadı: ${e.message}`; perde.onclick = () => { perde.remove(); calisiyor = false; }; }
  };
}
