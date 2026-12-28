// Bütün hareketleri kendisi oynatır, önden/yandan çeker, paylaşılabilir görüntü sayfaları yapar.
import * as THREE from "three";
const G = 300, Y = 360, SATIR = 5;
export function teshisKur(k) { // k: { cizer, sahne, kisi, hareketler, baslat, adim, ayakYeri, bitir }
  const kam = new THREE.PerspectiveCamera(30, 1, 0.05, 60);
  return async function cek(durum) {
    const isler = [
      ["Dur", 0], ["Yürü", 1], ["Koş", 2], ["Yürü ayak", 1, true], ["Koş ayak", 2, true],
      ...Object.keys(k.hareketler).map((ad) => [ad, ad]),
    ];
    const sayfalar = [], tuval = k.cizer.domElement;
    let c;
    for (let n = 0; n < isler.length; n++) {
      const [ad, ne, yakin] = isler[n], satir = n % SATIR;
      if (!satir) {
        const s = document.createElement("canvas"); s.width = G * 6; s.height = Y * Math.min(SATIR, isler.length - n);
        sayfalar.push(s); c = s.getContext("2d"); c.fillStyle = "#222"; c.fillRect(0, 0, s.width, s.height);
      }
      durum(`Çekiliyor: ${ad} (${n + 1}/${isler.length})`);
      await new Promise((r) => setTimeout(r, 30));
      const dovus = typeof ne === "string", sure = dovus ? k.hareketler[ne].a.at(-1)[0] : [2, 1.17, 0.71][ne];
      k.baslat(ne);
      let gecen = 0;
      const ilerle = (t) => { while (gecen < t) { k.adim(1 / 60); gecen += 1 / 60; } };
      if (!dovus) { ilerle(1.5); gecen = 0; }
      for (let an = 0; an < 3; an++) {
        ilerle(dovus ? sure * (0.25 + 0.22 * an) : (sure * an) / 3);
        for (const [g, yon] of ["ön", "yan"].entries()) {
          const hedef = k.ayakYeri(), uzak = yakin ? 1.5 : 3.9;
          if (!yakin) hedef.y = k.kisi.position.y; // gövde ortası
          hedef.y += yakin ? 0.1 : 0;
          kam.aspect = tuval.width / tuval.height; kam.updateProjectionMatrix();
          kam.position.set(hedef.x + (g ? uzak : 0), hedef.y + 0.25, hedef.z + (g ? 0 : uzak)); kam.lookAt(hedef);
          k.cizer.render(k.sahne, kam);
          const en = Math.min(tuval.width, (tuval.height * G) / Y), boy = (en * Y) / G;
          const x = (an * 2 + g) * G, y = satir * Y;
          c.drawImage(tuval, (tuval.width - en) / 2, (tuval.height - boy) / 2, en, boy, x, y, G, Y);
          c.fillStyle = "#fff"; c.font = "18px sans-serif"; c.fillText(`${ad} · an ${an + 1} · ${yon}`, x + 8, y + 22);
        }
      }
    }
    k.bitir();
    return Promise.all(sayfalar.map((s, i) => new Promise((r) => s.toBlob((b) => r(new File([b], `k3-teshis-${i + 1}.jpg`, { type: "image/jpeg" })), "image/jpeg", 0.85))));
  };
}

export function teshisPaneli(cek) {
  const kutu = document.createElement("div");
  kutu.style.cssText = "position:fixed;inset:0;z-index:99;background:#222e;color:#fff;overflow:auto;padding:12px;text-align:center";
  const yazi = document.createElement("p"); kutu.append(yazi); document.body.append(kutu);
  const dugme = (ad, f) => { const b = document.createElement("button"); b.textContent = ad; b.onclick = f; b.style.cssText = "padding:14px 20px;margin:6px;font-size:16px"; kutu.append(b); };
  cek((m) => (yazi.textContent = m)).then((dosyalar) => {
    yazi.textContent = `${dosyalar.length} görüntü hazır.`;
    if (navigator.canShare?.({ files: dosyalar })) dugme("Paylaş", () => navigator.share({ files: dosyalar }).catch(() => {}));
    dugme("İndir", () => dosyalar.forEach((d) => { const a = document.createElement("a"); a.href = URL.createObjectURL(d); a.download = d.name; a.click(); }));
    dugme("Kapat", () => kutu.remove());
    for (const d of dosyalar) { const im = new Image(); im.src = URL.createObjectURL(d); im.style.cssText = "width:100%;margin-top:8px"; kutu.append(im); }
    window.k3Goruntu = dosyalar;
  }).catch((e) => { yazi.textContent = "Hata: " + e.message; dugme("Kapat", () => kutu.remove()); });
}
