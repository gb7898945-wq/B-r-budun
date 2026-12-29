// Kol ve parmaklar: köşe ağırlığı ve eklem yeri MPFB2'den (CC0, atolye/model/kol.json).
// Parmaklar eklemden bükülür; bir şey tutarken sapa değince durur. Uç boğum orta boğumu izler.
import * as THREE from "three";
const veri = await (await fetch("atolye/model/kol.json?v=1")).json();
const SAP = 0.16, ET = 0.09; // sap ve parmak yarıçapı (dm)
const YUMUSA = (t, a, b) => THREE.MathUtils.smoothstep(t, a, b);

// Kol, el ve omuz çevresindeki köşelere hazır ağırlık. sira: k3 kemik numaraları
// kp: köşe başına köprücük payı [sağ, sol]; göğüs ağırlığının ne kadarının köprücükle döneceğini söyler
export function kolAgirlik(vi, temel, no, ag4, sira, kp) {
  const pay = new Map(), kol = new Map(), klav = { r: new Map(), l: new Map() };
  const ekle = (k, b, w, kolMu) => {
    if (!pay.has(k)) pay.set(k, new Map());
    pay.get(k).set(b, (pay.get(k).get(b) || 0) + w);
    if (kolMu) kol.set(k, (kol.get(k) || 0) + w);
  };
  const ortak = { pelvis: 0, spine_01: 1, spine_02: 1, spine_03: 2, neck_01: 3, head: 4 };
  for (const [ad, l] of Object.entries(veri.agirlik)) {
    if (ad in ortak) { l.forEach(([k, w]) => ekle(k, ortak[ad], w)); continue; }
    const yan = ad.slice(-1), S = sira[yan];
    if (!S) continue;
    const b = ad.slice(0, -2);
    if (b === "clavicle") l.forEach(([k, w]) => { ekle(k, 2, w, true); klav[yan].set(k, (klav[yan].get(k) || 0) + w); });
    else if (b === "upperarm") {
      // üst kolun burulması da omuzdan dirseğe yavaş yavaş dağılır
      const O = new THREE.Vector3(...veri.yan[yan].omuz), E = new THREE.Vector3(...veri.yan[yan].dirsek).sub(O), p = new THREE.Vector3();
      l.forEach(([k, w]) => {
        const s = YUMUSA(p.fromArray(temel, k * 3).sub(O).dot(E) / E.lengthSq(), 0.05, 0.85);
        ekle(k, S.ust, w * (1 - s), true); ekle(k, S.ustburgu, w * s, true);
      });
    }
    else if (b === "hand") l.forEach(([k, w]) => ekle(k, S.el, w, true));
    else if (b === "lowerarm") {
      // burulma dirsekten bileğe yavaş yavaş dağılır (dirsek sıkışmaz)
      const E = new THREE.Vector3(...veri.yan[yan].dirsek), D = new THREE.Vector3(...veri.yan[yan].bilek).sub(E), p = new THREE.Vector3();
      l.forEach(([k, w]) => {
        const s = YUMUSA(p.fromArray(temel, k * 3).sub(E).dot(D) / D.lengthSq(), 0.05, 0.95);
        ekle(k, S.on, w * (1 - s), true); ekle(k, S.burgu, w * s, true);
      });
    }
  }
  for (const yan of ["r", "l"]) veri.yan[yan].parmak.forEach((p, j) => p.agirlik.forEach((l, m) => l.forEach(([k, w]) => ekle(k, sira[yan].parmak + j * 3 + m, w, true))));
  vi.forEach((k, i) => {
    const karis = YUMUSA(kol.get(k) || 0, 0.02, 0.3); // gövdeye doğru eski ağırlığa yumuşak dönüş
    if (!karis) return;
    const a = new Map(), top = [...pay.get(k).values()].reduce((x, y) => x + y);
    pay.get(k).forEach((w, b) => a.set(b, (w / top) * karis));
    ["r", "l"].forEach((yan, n) => (kp[i * 2 + n] = ((klav[yan].get(k) || 0) / top) * karis));
    for (let n = 0; n < 4; n++) if (ag4[i * 4 + n]) a.set(no[i * 4 + n], (a.get(no[i * 4 + n]) || 0) + ag4[i * 4 + n] * (1 - karis));
    const ilk = [...a].sort((x, y) => y[1] - x[1]).slice(0, 4), t = ilk.reduce((x, y) => x + y[1], 0);
    for (let n = 0; n < 4; n++) { no[i * 4 + n] = ilk[n] ? ilk[n][0] : 0; ag4[i * 4 + n] = ilk[n] ? ilk[n][1] / t : 0; }
  });
}

// elKemik: el kemiği, bilek: eklem yeri, tasi: sürgülere göre eklem taşıma, P: beden köşeleri (avuç derisi için)
export function parmakKur(yan, elKemik, bilek, tasi, P) {
  const J = veri.yan[yan].parmak.map((p) => p.eklem.map((e) => tasi(e).sub(bilek))); // bileğe göre
  const kemikler = J.flatMap((e) => {
    let ust = elKemik;
    return [0, 1, 2].map((m) => {
      const b = new THREE.Bone(); b.position.copy(e[m]); if (m) b.position.sub(e[m - 1]);
      ust.add(b); return (ust = b);
    });
  });
  const kok = J.slice(0, 4).reduce((t, e) => t.addScaledVector(e[0], 0.25), new THREE.Vector3());
  const ileri = kok.clone().normalize();
  const yana = J[0][0].clone().sub(J[3][0]); yana.addScaledVector(ileri, -yana.dot(ileri)).normalize(); // serçeden işarete
  const avuc = ileri.clone().cross(yana).normalize();
  if (J[4][2].clone().sub(kok).dot(avuc) < 0) avuc.negate(); // başparmak avuç tarafında

  // Avuç derisinin bir noktadaki derinliği (kemik düzleminden avuç yönüne)
  const deri = veri.agirlik["hand_" + yan].map(([k]) => new THREE.Vector3().fromArray(P, k * 3).sub(bilek));
  const derinlik = (n) => {
    let en = 0.1;
    for (const v of deri) { const f = v.clone().sub(n), h = f.dot(avuc); if (f.addScaledVector(avuc, -h).length() < 0.2) en = Math.max(en, h); }
    return Math.min(en, 0.35);
  };
  // Sap avuçta ÇAPRAZ yatar: işaret parmağının kökünden serçe tarafındaki avuç topuğuna
  const iz = [J[0][0].clone().multiplyScalar(0.86), J[3][0].clone().multiplyScalar(0.8)];
  const iz_d = iz.map(derinlik);
  const sapYeri = (r) => {
    const [a, b] = iz.map((n, i) => n.clone().addScaledVector(avuc, iz_d[i] + r * 0.62)); // sap avuç etine gömülür
    return { tutus: a.clone().add(b).multiplyScalar(0.5), bas: a.sub(b).normalize() };
  };
  const { tutus, bas } = sapYeri(SAP);

  const yon = (j, m) => J[j][m + 1].clone().sub(J[j][m]).normalize();
  const bosQ = () => [0, 1, 2].map(() => new THREE.Quaternion());
  // dönüşler uygulanınca eklem yerleri (kemiklerin yaptığıyla aynı)
  const zincir = (j, q) => {
    const R = J[j], e = R.map((v) => v.clone());
    for (let m = 2; m >= 0; m--) for (let n = m + 1; n < 4; n++) e[n].sub(R[m]).applyQuaternion(q[m]).add(R[m]);
    return e;
  };
  const eksen = (j, m) => yon(j, m).cross(avuc).normalize();
  const bukulu = (j, acilar) => acilar.map((a, m) => new THREE.Quaternion().setFromAxisAngle(eksen(j, m), a));

  // Parmak derisi (kemiğe göre gruplu): değme, eklem çizgisinden değil gerçek deriden ölçülür
  const ten = [0, 1, 2, 3].map((j) => veri.yan[yan].parmak[j].agirlik.map((l) => {
    const v = l.filter(([, w]) => w > 0.5);
    return v.filter((_, i) => i % Math.ceil(v.length / 70) === 0).map(([k]) => new THREE.Vector3().fromArray(P, k * 3).sub(bilek));
  }));
  // Sıkı silindir sarma. Değişkenler: kök bükümü, orta büküm, yana yanaşma. Uç boğum orta boğuma bağlıdır (gerçek elde de öyle).
  // Her boğumun derisi sapa bastırır; her parmak bir öncekinin hemen altına yanaşır (arada boşluk kalmaz).
  const SIKI = 0.8, KALIN = [0.1, 0.095, 0.088, 0.078]; // et ezilmesi; parmak yarıçapları (dm)
  const yanasQ = new THREE.Quaternion();
  function sar(j, r, mer, yn, onceki) {
    const R = J[j], p = new THREE.Vector3();
    const kur = ([a, b, c]) => { const q = bukulu(j, [a, b, Math.min(1.25, b * 0.65)]); q[0].premultiply(yanasQ.setFromAxisAngle(avuc, c)); return q; };
    const komsu = new THREE.Line3(), yakin = new THREE.Vector3(), nokta = new THREE.Vector3();
    const bedel = (x) => {
      const q = kur(x); let c = 0;
      ten[j].forEach((l, m) => {
        let en = 9;
        for (const v of l) {
          p.copy(v); for (let n = m; n >= 0; n--) p.sub(R[n]).applyQuaternion(q[n]).add(R[n]);
          p.sub(mer); p.addScaledVector(yn, -p.dot(yn));
          en = Math.min(en, p.length());
        }
        const f = en - r * SIKI;
        c += f > 0 ? 5 * f * f : 12 * f * f; // sapa değmek önceliklidir
      });
      if (onceki) { // yanındaki parmağa değsin: ne boşluk kalsın ne iç içe geçsin
        const e = zincir(j, q), t = (KALIN[j] + KALIN[j - 1]) * 0.93;
        const agir = j === 3 ? 3 : 1; // serçe en kolay açılan parmak: yüzüğe daha sıkı bağlanır
        for (const [m, o] of [[0, 0.6], [1, 0], [1, 0.5], [2, 0], [2, 0.5], [2, 1]]) {
          nokta.copy(e[m]).lerp(e[m + 1], o);
          let d = 9;
          for (let n = 0; n < 3; n++) d = Math.min(d, komsu.set(onceki[n], onceki[n + 1]).closestPointToPoint(nokta, true, yakin).distanceTo(nokta));
          c += (d > t ? 0.5 * agir : 4) * (d - t) ** 2;
        }
      }
      return c + 0.004 * x[2] * x[2];
    };
    const x = [0.9, 1.2, 0], sinir = [[0, 1.75], [0, 1.9], [-0.65, 0.65]];
    let en = bedel(x);
    for (let adim = 0.3; adim > 0.008; adim *= 0.6)
      for (let tur = 0, iyi = true; iyi && tur < 25; tur++) {
        iyi = false;
        for (let m = 0; m < 3; m++) for (const s of [adim, -adim]) {
          const eski = x[m]; x[m] = THREE.MathUtils.clamp(eski + s, ...sinir[m]);
          const c = bedel(x); if (c < en - 1e-7) { en = c; iyi = true; } else x[m] = eski;
        }
      }
    return kur(x);
  }
  // dört parmak sırayla: işaret, orta, yüzük, serçe
  function dortSar(r, mer, yn) {
    let onceki = null;
    return [0, 1, 2, 3].map((j) => { const q = sar(j, r, mer, yn, onceki); onceki = zincir(j, q); return q; });
  }

  // Başparmak: uç (ve istenirse ara eklemler) hedefe gider; engel noktalarına batmaz
  function basAra(hedefler, engel = () => 0) {
    const R = J[4];
    const bukEksen = [1, 2].map((m) => yon(4, m).cross(hedefler[2].clone().sub(R[m]).normalize()).normalize());
    const kur = (x) => {
      const v = new THREE.Vector3(x[0], x[1], x[2]), a = v.length(), q = bosQ();
      if (a > 1e-6) q[0].setFromAxisAngle(v.divideScalar(a), a);
      q[1].setFromAxisAngle(bukEksen[0], x[3]); q[2].setFromAxisAngle(bukEksen[1], x[4]);
      return q;
    };
    const bedel = (x) => {
      const e = zincir(4, kur(x));
      let c = 0;
      [0.3, 1.5, 4].forEach((w, n) => { if (hedefler[n]) c += w * e[n + 1].distanceToSquared(hedefler[n]); });
      for (let m = 1; m < 3; m++) for (const s of [0.25, 0.5, 0.75, 1]) c += engel(e[m].clone().lerp(e[m + 1], s));
      return c + 0.03 * x.reduce((t, a) => t + a * a, 0);
    };
    const x = [0, 0, 0, 0.3, 0.3], sinir = [[-1.6, 1.6], [-1.6, 1.6], [-1.6, 1.6], [0, 1.2], [0, 1.4]];
    let en = bedel(x);
    for (let adim = 0.4; adim > 0.005; adim *= 0.6)
      for (let tur = 0; tur < 25; tur++) {
        let iyi = false;
        for (let i = 0; i < 5; i++) for (const s of [adim, -adim]) {
          const eski = x[i]; x[i] = THREE.MathUtils.clamp(eski + s, ...sinir[i]);
          const c = bedel(x); if (c < en - 1e-6) { en = c; iyi = true; } else x[i] = eski;
        }
        if (!iyi) break;
      }
    return kur(x);
  }

  // Güç kavraması (kılıç, yay, kalkan sapı; r: sap yarıçapı)
  function guc(r) {
    const { tutus: mer, bas: yn } = sapYeri(r), q = dortSar(r, mer, yn);
    const isaret = zincir(0, q[0]);
    const boy = (p) => p.clone().sub(mer).dot(yn);
    const orta = isaret[1].clone().add(isaret[2]).multiplyScalar(0.5); // başparmak işaret parmağının üstüne biner
    const uc = orta.clone().addScaledVector(yn, ET * 1.3).addScaledVector(avuc, ET * 0.1);
    q.push(basAra([null, null, uc], (p) => {
      const d = p.clone().sub(mer); d.addScaledVector(yn, -d.dot(yn));
      return 20 * Math.max(0, r + 0.7 * ET - d.length()) ** 2 + (boy(p) < boy(orta) ? 6 * Math.max(0, 1.6 * ET - p.distanceTo(orta)) ** 2 : 0);
    }));
    return q;
  }
  // Yumruk: başparmak işaret ve orta parmağın DIŞINA kapanır
  function yumrukKur() {
    const q = [0, 1, 2, 3].map((j) => bukulu(j, [1.5, 1.8, 1.1]));
    const d = [0, 1].map((j) => { const e = zincir(j, q[j]); return e[1].clone().add(e[2]).multiplyScalar(0.5); });
    const dis = d.map((p) => p.clone().addScaledVector(avuc, 1.9 * ET).addScaledVector(yana, ET * 0.6));
    q.push(basAra([null, dis[0], dis[1]], (p) => 8 * d.reduce((t, c) => t + Math.max(0, 1.8 * ET - p.distanceTo(c)) ** 2, 0)));
    return q;
  }
  // Çimdik: başparmak ve işaret ucu buluşur (küçük nesne)
  function cimdik() {
    const q = [bukulu(0, [0.8, 0.8, 0.4]), ...[1, 2, 3].map((j) => bukulu(j, [0.6, 0.9, 0.5]))];
    q.push(basAra([null, null, zincir(0, q[0])[3].clone()]));
    return q;
  }
  // Başparmak çekişi (Türk usulü ok atma): başparmak kirişi kancalar, işaret ucu başparmağın üstünü kilitler
  function okCek() {
    const q = [0, 1, 2, 3].map((j) => bukulu(j, [1.35, 1.65, 1.0]));
    // başparmak kirişin çevresinden dolanıp orta parmağın üstüne yaslanır
    const o = zincir(1, q[1]), uc = o[1].clone().lerp(o[2], 0.7).addScaledVector(yana, 1.7 * ET);
    const bas = basAra([null, null, uc]), b = zincir(4, bas);
    // mandal: işaret parmağı başparmağın tırnak boğumunun üstüne biner ve kilitler
    const ust = b[2].clone().lerp(b[3], 0.5).addScaledVector(yana, 1.8 * ET);
    let en = Infinity;
    for (let a = 0.2; a <= 1.6; a += 0.07) for (let c = 0.3; c <= 1.9; c += 0.08) {
      const dene = bukulu(0, [a, c, Math.min(1.25, c * 0.65)]), e = zincir(0, dene);
      const m = e[2].clone().lerp(e[3], 0.4).distanceToSquared(ust);
      if (m < en) { en = m; q[0] = dene; }
    }
    q.push(bas);
    return q;
  }
  const kavrama = {
    guc: guc(SAP), yumruk: yumrukKur(), cimdik: cimdik(), okCek: okCek(),
    kanca: [...[0, 1, 2, 3].map((j) => bukulu(j, [0.25, 1.6, 1.0])), bukulu(4, [0.1, 0.3, 0.3])],
  };
  const bos = new THREE.Quaternion();
  // oran: 0 açık, 1 kapalı; tur: kavrama adı
  function poz(oran, tur) {
    const k = kavrama[tur] || kavrama.yumruk;
    // başparmak parmaklardan sonra kapanır (içeride kalmaz)
    k.forEach((p, j) => p.forEach((q, m) => kemikler[j * 3 + m].quaternion.copy(bos).slerp(q, j === 4 ? YUMUSA(oran, 0.35, 1) : oran)));
  }
  return { kemikler, poz, ileri, bas, tutus };
}
