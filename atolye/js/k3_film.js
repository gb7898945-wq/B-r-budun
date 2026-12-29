// Film şeridi (12 kare) ve esneme haritası: seçilen açılardan; çaprazda el/kılıç yolu.
// Ayrıca en çok bozulan iki yerin yakın çekimi ve sağ boyun-omuz sabit yakın çekimi.
// Yalnız görüntüler: beden, kemik, ağırlık ve hareket hesabına dokunmaz.
import * as THREE from "three";
import { zipYap } from "./zip.js?v=1";
const G = 360, Y = 432, KARE = 12, ARAC = 4; // ARAC: film aracının sürümü
// yon: hedeften kameraya [x, z]. Beden +z'ye bakar; karakterin sağı -x. Üst açıda görüntünün üstü bedenin önüdür.
const ACILAR = {
  capraz: { ad: "Çapraz", yon: [0.64, 0.77] }, on: { ad: "Ön", yon: [0, 1] }, arka: { ad: "Arka", yon: [0, -1] },
  sag: { ad: "Sağ", yon: [-1, 0] }, sol: { ad: "Sol", yon: [1, 0] }, ust: { ad: "Üst", ust: true },
};
const sade = (s) => s.toLocaleLowerCase("tr").replace(/[çğıöşü]/g, (h) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" })[h]).replace(/[^a-z0-9]+/g, "-");
const BOLGE = { pelvis: "kalça", bel: "bel", gogus: "göğüs/sırt", boyun: "boyun", bas: "baş/çene", ust: "omuz/üst kol", kopru: "omuz/köprücük", on: "dirsek/ön kol", el: "el", but: "kasık/uyluk", bal: "diz/baldır", ayak: "ayak" };

// k: { cizer, sahne, kisi, hareketler, baslat, adim, dur, parca, surum }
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
  function kopyala(c, x, y, en, boy, yazi, alt) {
    const t = k.cizer.domElement, gen = Math.min(t.width, (t.height * en) / boy), yuk = (gen * boy) / en;
    c.drawImage(t, (t.width - gen) / 2, (t.height - yuk) / 2, gen, yuk, x, y, en, boy);
    c.fillStyle = "#fff"; c.font = "18px sans-serif"; c.fillText(yazi, x + 8, y + 22);
    c.font = "14px sans-serif"; c.fillText(`Hareket v${k.surum} · Film aracı v${ARAC}${alt ? " · " + alt : ""}`, x + 8, y + 42);
  }
  function bak(hedef, uzak, yukari = 0.25, aci = ACILAR.capraz) {
    const t = k.cizer.domElement;
    kam.aspect = t.width / t.height; kam.updateProjectionMatrix();
    if (aci.ust) { kam.up.set(0, 0, 1); kam.position.set(hedef.x, hedef.y + uzak, hedef.z); }
    else { kam.up.set(0, 1, 0); kam.position.set(hedef.x + uzak * aci.yon[0], hedef.y + yukari, hedef.z + uzak * aci.yon[1]); }
    kam.lookAt(hedef);
  }
  // Sağ boyun-omuz sabit yakın çekimi: kamera göğüs kemiğine bağlıdır, arkadan-üstten bakar; gövdeyle döner, omzu izlemez
  function boyunaBak() {
    const { ag, kemik } = k.parca(), sk = ag.skeleton, goz = kemik[2];
    // dinlenme duruşunda eklem yeri (ağ uzayı): boyun (3) ve sağ üst kol (11)
    const eklem = (i) => new THREE.Vector3().setFromMatrixPosition(sk.boneInverses[i].clone().invert()).applyMatrix4(ag.bindMatrixInverse);
    const nokta = eklem(3).lerp(eklem(11), 0.65); nokta.y += 0.2;
    const hedef = goz.localToWorld(nokta.applyMatrix4(ag.bindMatrix).applyMatrix4(sk.boneInverses[2]));
    const q = goz.getWorldQuaternion(new THREE.Quaternion()), t = k.cizer.domElement;
    kam.aspect = t.width / t.height; kam.updateProjectionMatrix();
    kam.up.set(0, 1, 0).applyQuaternion(q);
    kam.position.set(-0.25, 0.4, -1).normalize().applyQuaternion(q).multiplyScalar(0.95).add(hedef); kam.lookAt(hedef);
  }
  // dünya noktasını kare içindeki yere çevirir
  function yerBul(p, x, y) {
    const t = k.cizer.domElement, gen = Math.min(t.width, (t.height * G) / Y), yuk = (gen * Y) / G;
    ters.copy(p).project(kam);
    return [x + (((ters.x + 1) / 2) * t.width - (t.width - gen) / 2) * (G / gen), y + (((1 - ters.y) / 2) * t.height - (t.height - yuk) / 2) * (Y / yuk)];
  }
  const sayfa = (en, boy) => { const s = document.createElement("canvas"); s.width = en; s.height = boy; const c = s.getContext("2d"); c.fillStyle = "#222"; c.fillRect(0, 0, en, boy); return [s, c]; };

  return async function cek(ad, durum, acilar = ["capraz"]) {
    const dovus = !!k.hareketler[ad], no = { "Dur": 0, "Yürü": 1, "Koş": 2, "Koş → Dur": 2 }[ad];
    const sure = dovus ? k.hareketler[ad].a.at(-1)[0] : ad === "Koş → Dur" ? 1.2 : [2, 1.17, 0.71][no];
    let gecen = 0;
    const basla = () => {
      k.baslat(dovus ? ad : no); gecen = 0;
      if (!dovus) { for (let i = 0; i < 90; i++) k.adim(1 / 60); if (ad === "Koş → Dur") k.dur(); }
    };
    const ilerle = (t) => { while (gecen < t - 1e-6) { k.adim(1 / 60); gecen += 1 / 60; } };
    const kagit = () => sayfa(G * 4, Y * 3);
    const gorunum = acilar.map((id) => ({ id, film: kagit(), boya: kagit() }));
    const boyun = kagit(), boyunBoya = kagit(), iz = [[], [], []], enKotu = [], zamanlar = [], yakinlar = [];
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
      zamanlar.push(t); durum(`Çekiliyor: ${kare + 1}/${KARE}`); await new Promise((r) => setTimeout(r, 20));
      // Poz bu karede bir kez hesaplandı: aynı poz bütün açılardan görüntülenir
      for (const g of gorunum) {
        const aci = ACILAR[g.id], [, cf] = g.film, [, cb] = g.boya;
        bak(merkez, 4.1, 0.25, aci); ciz(); kopyala(cf, x, y, G, Y, yazi, aci.ad);
        if (g.id === "capraz") {
          cf.save(); cf.beginPath(); cf.rect(x, y, G, Y); cf.clip(); cf.lineWidth = 2;
          iz.forEach((yol, j) => {
            cf.strokeStyle = ["#ffd200", "#35c8ff", "#ff5a5a"][j]; cf.beginPath();
            yol.forEach((p, i) => cf[i ? "lineTo" : "moveTo"](...yerBul(p, x, y))); cf.stroke();
          });
          cf.restore();
        }
        ciz(oran); kopyala(cb, x, y, G, Y, yazi, aci.ad);
      }
      boyunaBak(); ciz(); kopyala(boyun[1], x, y, G, Y, yazi, "Sağ boyun-omuz (arkadan)"); ciz(oran); kopyala(boyunBoya[1], x, y, G, Y, yazi, "Sağ boyun-omuz (arkadan)");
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
      rapor.push(yazi); yakinlar.push({ isim, t: s.t, ornek: Math.round((s.t * KARE * 2) / sure + 0.5) });
      bak(hedef, 1.1, 0.05); ciz(); kopyala(cy, n * 2 * G, 0, G, Y, yazi); ciz(oran); kopyala(cy, (n * 2 + 1) * G, 0, G, Y, "esneme");
    }
    k.bitir();
    const dosya = ([s], son) => new Promise((r) => s.toBlob((b) => {
      s.width = s.height = 0; // telefonda bellek hemen boşalsın
      r(new File([b], `k3-v${k.surum}-${sade(ad)}-${son}.jpg`, { type: "image/jpeg" }));
    }, "image/jpeg", 0.85));
    const liste = gorunum.flatMap((g) => [[g.film, g.id], [g.boya, `${g.id}-esneme`]]);
    liste.push([boyun, "boyun-omuz"], [boyunBoya, "boyun-omuz-esneme"]);
    if (secilen.length) liste.push([[yakin], "yakin"]);
    const dosyalar = [];
    for (const [s, son] of liste) dosyalar.push(await dosya(s, son));
    return { dosyalar, rapor, turler: liste.map(([, son]) => son), surum: k.surum, zamanlar, yakinlar };
  };
}

// Toplu sayfalar teker teker açılıp karelere kesilir ve sayfalarla birlikte ZIP'e konur.
// Aynı anda yalnız bir sayfa açık tutulur (telefon belleği).
async function zipHazirla(ad, { dosyalar, turler, zamanlar, yakinlar }, durum) {
  const h = sade(ad), sn = (t) => `t${t.toFixed(2)}s`, iki = (n) => String(n).padStart(2, "0");
  const tuval = document.createElement("canvas"); tuval.width = G; tuval.height = Y;
  const c = tuval.getContext("2d"), liste = [];
  let kareSayisi = 0;
  for (const [i, sayfa] of dosyalar.entries()) {
    durum(`ZIP hazırlanıyor: sayfa ${i + 1}/${dosyalar.length}`);
    liste.push({ ad: `sayfalar/${sayfa.name}`, blob: sayfa });
    const son = turler[i], tur = son.endsWith("-esneme") ? "harita" : "normal", aci = son.replace("-esneme", "");
    const hucre = aci === "yakin"
      ? yakinlar.flatMap((y, n) => ["normal", "harita"].map((t, j) => ({ no: n * 2 + j,
          yol: `kareler/yakin/${h}_capraz_${t}_yakin${n + 1}-${sade(y.isim)}_ornek${iki(y.ornek)}-${KARE * 2}_${sn(y.t)}.jpg` })))
      : zamanlar.map((t, k) => ({ no: k, yol: `kareler/${aci}/${tur}/${h}_${aci}_${tur}_k${iki(k + 1)}-${KARE}_${sn(t)}.jpg` }));
    const resim = await createImageBitmap(sayfa);
    for (const { no, yol } of hucre) {
      c.drawImage(resim, (no % 4) * G, Math.floor(no / 4) * Y, G, Y, 0, 0, G, Y);
      const blob = await new Promise((r) => tuval.toBlob(r, "image/jpeg", 0.92));
      if (!blob) throw new Error("kare oluşturulamadı: " + yol);
      liste.push({ ad: yol, blob }); kareSayisi++;
    }
    resim.close();
  }
  durum("ZIP paketleniyor…");
  return { blob: await zipYap(liste), kareSayisi, sayfaSayisi: dosyalar.length };
}

export function filmPaneli(cek, hareketler) {
  const kutu = document.createElement("div");
  kutu.style.cssText = "position:fixed;inset:0;z-index:99;background:#222e;color:#fff;overflow:auto;padding:12px;text-align:center";
  document.body.append(kutu);
  const yazi = document.createElement("p"); yazi.textContent = "Hangi hareket?"; kutu.append(yazi);
  const dugme = (ad, f) => { const b = document.createElement("button"); b.textContent = ad; b.onclick = f; b.style.cssText = "padding:12px 16px;margin:5px;font-size:16px"; kutu.append(b); return b; };
  const secim = ["Dur", "Yürü", "Koş", "Koş → Dur", ...Object.keys(hareketler)].map((ad) => dugme(ad, () => {
    secim.forEach((b) => b.remove());
    yazi.textContent = `${ad}: hangi açı?`;
    const acilar = [["Hepsi", Object.keys(ACILAR)], ...Object.entries(ACILAR).map(([id, a]) => [a.ad, [id]])]
      .map(([isim, liste]) => dugme(isim, () => { acilar.forEach((b) => b.remove()); goster(ad, liste); }));
  }));
  const adresler = [];
  dugme("Kapat", () => { adresler.forEach((u) => URL.revokeObjectURL(u)); kutu.remove(); });

  function goster(ad, liste) {
    cek(ad, (m) => (yazi.textContent = m), liste).then((sonuc) => {
      const { dosyalar, rapor } = sonuc;
      yazi.textContent = `${ad}: ` + (rapor.length ? "en çok bozulan: " + rapor.join(" | ") : "belirgin esneme yok");
      // Paylaşım en çok 10'luk gruplara bölünür
      const grup = [];
      for (let i = 0; i < dosyalar.length; i += 10) grup.push(dosyalar.slice(i, i + 10));
      grup.forEach((g, i) => {
        if (navigator.canShare?.({ files: g })) dugme(grup.length > 1 ? `Paylaş ${i + 1}/${grup.length}` : "Paylaş", () => navigator.share({ files: g }).catch(() => {}));
      });
      const url = dosyalar.map((d) => URL.createObjectURL(d)); adresler.push(...url);
      dugme("İndir", async () => {
        for (const [i, d] of dosyalar.entries()) {
          const a = document.createElement("a"); a.href = url[i]; a.download = d.name; a.click();
          await new Promise((r) => setTimeout(r, 300));
        }
      });
      let zip = null;
      const zipBilgi = document.createElement("p");
      const zd = dugme("ZIP indir", async () => {
        zd.disabled = true;
        try {
          if (!zip) {
            const z = await zipHazirla(ad, sonuc, (m) => (zipBilgi.textContent = m));
            if (!kutu.isConnected) return; // panel kapatıldı
            zip = { ...z, url: URL.createObjectURL(z.blob), ad: `k3-v${sonuc.surum}-${sade(ad)}-${liste.length > 1 ? "hepsi" : liste[0]}.zip` };
            adresler.push(zip.url);
          }
          const a = document.createElement("a"); a.href = zip.url; a.download = zip.ad; a.click();
          zipBilgi.textContent = `${zip.ad}: ${zip.kareSayisi} kare + ${zip.sayfaSayisi} toplu görüntü (${(zip.blob.size / 1e6).toFixed(1)} MB). Paylaşmak için telefonda Dosyalar > İndirilenler'den aç.`;
        } catch (e) { zipBilgi.textContent = "ZIP hatası: " + e.message; }
        zd.disabled = false;
      });
      kutu.append(zipBilgi);
      for (const u of url) { const im = new Image(); im.loading = "lazy"; im.src = u; im.style.cssText = "width:100%;margin-top:8px"; kutu.append(im); }
      window.k3Film = sonuc;
    }).catch((e) => (yazi.textContent = "Hata: " + e.message));
  }
}
