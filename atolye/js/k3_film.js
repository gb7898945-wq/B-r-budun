// Film şeridi (12 kare + el/kılıç yolu) ve esneme haritası: seçilen hareket için 3 görüntü üretir.
import * as THREE from "three";
const G = 360, Y = 432, KARE = 12;
const BOLGE = { pelvis: "kalça", bel: "bel", gogus: "göğüs/sırt", boyun: "boyun", bas: "baş/çene", ust: "omuz/üst kol", kopru: "omuz/köprücük", on: "dirsek/ön kol", el: "el", but: "kasık/uyluk", bal: "diz/baldır", ayak: "ayak" };

// k: { cizer, sahne, kisi, hareketler, baslat, adim, dur, parca }
export function filmKur(k) {
  const kam = new THREE.PerspectiveCamera(30, 1, 0.05, 60), v = new THREE.Vector3(), ters = new THREE.Vector3();
  const boyaMalzeme = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
  const ten = new THREE.Color(0x8d8d8d), sari = new THREE.Color(0xffd200), kirmizi = new THREE.Color(0xe00000), renk = new THREE.Color();

  // Her kenarın ilk haline oranı: köşe başına en büyük uzama ya da ezilme
  function olc() {
    const { ag, ilk } = k.parca();
    ag.updateMatrixWorld(true); ag.skeleton.update();
    const g = ag.geometry, n = g.attributes.position.count, simdi = new Float32Array(n * 3), oran = new Float32Array(n).fill(1);
    for (let i = 0; i < n; i++) { ag.getVertexPosition(i, v); v.toArray(simdi, i * 3); } // biçim hedefi (omuz düzeltmesi) dahil
    const P = ilk.attributes.position.array, dizin = g.index ? g.index.array : null, m = dizin ? dizin.length : n;
    for (let t = 0; t < m; t += 3) for (let e = 0; e < 3; e++) {
      const a = dizin ? dizin[t + e] : t + e, b = dizin ? dizin[t + (e + 1) % 3] : t + (e + 1) % 3;
      const l0 = Math.hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2]);
      if (l0 < 0.04) continue; // çok küçük kenarlar yanıltır
      const l = Math.hypot(simdi[a * 3] - simdi[b * 3], simdi[a * 3 + 1] - simdi[b * 3 + 1], simdi[a * 3 + 2] - simdi[b * 3 + 2]);
      const r = Math.max(l / l0, l0 / Math.max(l, 1e-4));
      if (r > oran[a]) oran[a] = r; if (r > oran[b]) oran[b] = r;
    }
    return { oran, simdi };
  }
  // Haritayı boyayıp çizer, sonra eski görünüşe döner
  function ciz(harita) {
    if (!harita) return k.cizer.render(k.sahne, kam);
    const { ag } = k.parca(), g = ag.geometry, eski = ag.material, ten0 = g.getAttribute("color");
    const c = new Float32Array(harita.length * 3);
    harita.forEach((r, i) => {
      if (r < 1.3) renk.copy(ten);
      else if (r < 1.8) renk.copy(ten).lerp(sari, (r - 1.3) / 0.5);
      else renk.copy(sari).lerp(kirmizi, Math.min(1, (r - 1.8) / 0.7));
      renk.toArray(c, i * 3);
    });
    g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    ag.material = boyaMalzeme; k.cizer.render(k.sahne, kam); ag.material = eski; if (ten0) g.setAttribute("color", ten0); else g.deleteAttribute("color");
  }
  function kopyala(c, x, y, en, boy, yazi) {
    const t = k.cizer.domElement, gen = Math.min(t.width, (t.height * en) / boy), yuk = (gen * boy) / en;
    c.drawImage(t, (t.width - gen) / 2, (t.height - yuk) / 2, gen, yuk, x, y, en, boy);
    c.fillStyle = "#fff"; c.font = "18px sans-serif"; c.fillText(yazi, x + 8, y + 22);
  }
  function bak(hedef, uzak, yukari = 0.25) {
    const t = k.cizer.domElement;
    kam.aspect = t.width / t.height; kam.updateProjectionMatrix();
    kam.position.set(hedef.x + uzak * 0.64, hedef.y + yukari, hedef.z + uzak * 0.77); kam.lookAt(hedef);
  }
  // dünya noktasını kare içindeki yere çevirir
  function yerBul(p, x, y) {
    const t = k.cizer.domElement, gen = Math.min(t.width, (t.height * G) / Y), yuk = (gen * Y) / G;
    ters.copy(p).project(kam);
    return [x + (((ters.x + 1) / 2) * t.width - (t.width - gen) / 2) * (G / gen), y + (((1 - ters.y) / 2) * t.height - (t.height - yuk) / 2) * (Y / yuk)];
  }
  const sayfa = (en, boy) => { const s = document.createElement("canvas"); s.width = en; s.height = boy; const c = s.getContext("2d"); c.fillStyle = "#222"; c.fillRect(0, 0, en, boy); return [s, c]; };

  return async function cek(ad, durum) {
    const dovus = !!k.hareketler[ad], no = { "Dur": 0, "Yürü": 1, "Koş": 2, "Koş → Dur": 2 }[ad];
    const sure = dovus ? k.hareketler[ad].a.at(-1)[0] : ad === "Koş → Dur" ? 1.2 : [2, 1.17, 0.71][no];
    let gecen = 0;
    const basla = () => {
      k.baslat(dovus ? ad : no); gecen = 0;
      if (!dovus) { for (let i = 0; i < 90; i++) k.adim(1 / 60); if (ad === "Koş → Dur") k.dur(); }
    };
    const ilerle = (t) => { while (gecen < t - 1e-6) { k.adim(1 / 60); gecen += 1 / 60; } };
    const [film, cf] = sayfa(G * 4, Y * 3), [boya, cb] = sayfa(G * 4, Y * 3), iz = [[], [], []], enKotu = [];
    basla();
    const merkez = k.kisi.position.clone();
    for (let n = 0; n < KARE * 2; n++) { // tek sayılı örnekler yalnız ölçülür
      const t = (sure * (n + 0.5)) / (KARE * 2); ilerle(t);
      const { oran, simdi } = olc();
      for (let i = 0; i < oran.length; i++) if (oran[i] > 1.3) enKotu.push({ r: oran[i], i, t, p: [simdi[i * 3], simdi[i * 3 + 1], simdi[i * 3 + 2]] });
      enKotu.sort((a, b) => b.r - a.r); enKotu.length = Math.min(enKotu.length, 2500);
      const { kemik, kilic, ag } = k.parca();
      [13, 7].forEach((e, j) => iz[j].push(kemik[e].getWorldPosition(new THREE.Vector3())));
      if (kilic.visible) { ag.updateMatrixWorld(true); iz[2].push(kilic.localToWorld(new THREE.Vector3(0, 7.5, 0))); }
      if (n % 2) continue;
      const kare = n / 2, x = (kare % 4) * G, y = Math.floor(kare / 4) * Y, yazi = `${ad} · ${kare + 1}/${KARE} · ${t.toFixed(2)} sn`;
      durum(`Çekiliyor: ${kare + 1}/${KARE}`); await new Promise((r) => setTimeout(r, 20));
      bak(merkez, 4.1); ciz(); kopyala(cf, x, y, G, Y, yazi);
      cf.save(); cf.beginPath(); cf.rect(x, y, G, Y); cf.clip(); cf.lineWidth = 2;
      iz.forEach((yol, j) => {
        cf.strokeStyle = ["#ffd200", "#35c8ff", "#ff5a5a"][j]; cf.beginPath();
        yol.forEach((p, i) => cf[i ? "lineTo" : "moveTo"](...yerBul(p, x, y))); cf.stroke();
      });
      cf.restore();
      ciz(oran); kopyala(cb, x, y, G, Y, yazi);
    }
    // En çok bozulan iki ayrı yer: yakın çekim (normal + harita)
    const secilen = [];
    // tek sivri nokta yanıltmasın: çevresiyle birlikte en çok bozulan yer önce; parmak kıvrımı sayılmaz
    const { bolge } = k.parca(), aday = enKotu.filter((a) => !/el$/.test(bolge(a.i)));
    for (const a of aday) a.puan = aday.reduce((t, b) => (b.t === a.t && Math.hypot(a.p[0] - b.p[0], a.p[1] - b.p[1], a.p[2] - b.p[2]) < 0.5 ? t + b.r - 1 : t), 0);
    aday.sort((a, b) => b.puan - a.puan);
    for (const a of aday) if (secilen.length < 2 && secilen.every((b) => Math.hypot(...a.p.map((s, e) => s - b.p[e])) > 2.5)) secilen.push(a);
    const [yakin, cy] = sayfa(G * 4, Y), rapor = [];
    for (const [n, s] of secilen.entries()) {
      basla(); ilerle(s.t);
      const { oran, simdi } = olc(), { ag, bolge } = k.parca();
      const hedef = ag.localToWorld(new THREE.Vector3(simdi[s.i * 3], simdi[s.i * 3 + 1], simdi[s.i * 3 + 2]));
      const isim = BOLGE[bolge(s.i).replace(/^[LR]/, "")] || bolge(s.i), yazi = `${isim} · x${s.r.toFixed(1)} · ${s.t.toFixed(2)} sn`;
      rapor.push(yazi);
      bak(hedef, 1.1, 0.05); ciz(); kopyala(cy, n * 2 * G, 0, G, Y, yazi); ciz(oran); kopyala(cy, (n * 2 + 1) * G, 0, G, Y, "esneme");
    }
    k.bitir();
    const dosya = (s, son) => new Promise((r) => s.toBlob((b) => r(new File([b], `k3-${son}.jpg`, { type: "image/jpeg" })), "image/jpeg", 0.85));
    const liste = [dosya(film, "film"), dosya(boya, "esneme")];
    if (secilen.length) liste.push(dosya(yakin, "yakin"));
    return { dosyalar: await Promise.all(liste), rapor };
  };
}

export function filmPaneli(cek, hareketler) {
  const kutu = document.createElement("div");
  kutu.style.cssText = "position:fixed;inset:0;z-index:99;background:#222e;color:#fff;overflow:auto;padding:12px;text-align:center";
  document.body.append(kutu);
  const yazi = document.createElement("p"); yazi.textContent = "Hangi hareket?"; kutu.append(yazi);
  const dugme = (ad, f) => { const b = document.createElement("button"); b.textContent = ad; b.onclick = f; b.style.cssText = "padding:12px 16px;margin:5px;font-size:16px"; kutu.append(b); return b; };
  const secim = ["Dur", "Yürü", "Koş", "Koş → Dur", ...Object.keys(hareketler)].map((ad) => dugme(ad, () => {
    secim.forEach((b) => b.remove());
    cek(ad, (m) => (yazi.textContent = m)).then(({ dosyalar, rapor }) => {
      yazi.textContent = `${ad}: ` + (rapor.length ? "en çok bozulan: " + rapor.join(" | ") : "belirgin esneme yok");
      if (navigator.canShare?.({ files: dosyalar })) dugme("Paylaş", () => navigator.share({ files: dosyalar }).catch(() => {}));
      dugme("İndir", () => dosyalar.forEach((d) => { const a = document.createElement("a"); a.href = URL.createObjectURL(d); a.download = d.name; a.click(); }));
      for (const d of dosyalar) { const im = new Image(); im.src = URL.createObjectURL(d); im.style.cssText = "width:100%;margin-top:8px"; kutu.append(im); }
      window.k3Film = { dosyalar, rapor };
    }).catch((e) => (yazi.textContent = "Hata: " + e.message));
  }));
  dugme("Kapat", () => kutu.remove());
}
