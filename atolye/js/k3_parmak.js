// Kol ve parmaklar: köşe ağırlığı ve eklem yeri MPFB2'den (CC0, atolye/model/kol.json).
// Parmaklar eklemden bükülür; bir şey tutarken sapa değince durur. Uç boğum orta boğumu izler.
import * as THREE from "three";
const veri = await (await fetch("atolye/model/kol.json?v=1")).json();
const SAP = 0.18, ET = 0.09; // sap ve parmak yarıçapı (dm)
const EN = [1.4, 1.65], UC = 0.55, UC_EN = 0.6; // kök, orta; uç = orta x UC (en çok UC_EN)
const BAS_EN = [0.45, 0.35];
const YUMUSA = (t, a, b) => THREE.MathUtils.smoothstep(t, a, b);

// Kol, el ve omuz çevresindeki köşelere hazır ağırlık. sira: k3 kemik numaraları
export function kolAgirlik(vi, temel, no, ag4, sira) {
  const pay = new Map(), kol = new Map();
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
    if (b === "clavicle") l.forEach(([k, w]) => ekle(k, 2, w, true));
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
    for (let n = 0; n < 4; n++) if (ag4[i * 4 + n]) a.set(no[i * 4 + n], (a.get(no[i * 4 + n]) || 0) + ag4[i * 4 + n] * (1 - karis));
    const ilk = [...a].sort((x, y) => y[1] - x[1]).slice(0, 4), t = ilk.reduce((x, y) => x + y[1], 0);
    for (let n = 0; n < 4; n++) { no[i * 4 + n] = ilk[n] ? ilk[n][0] : 0; ag4[i * 4 + n] = ilk[n] ? ilk[n][1] / t : 0; }
  });
}

// elKemik: el kemiği, bilek: eklem yeri, tasi: sürgülere göre eklem taşıma
export function parmakKur(yan, elKemik, bilek, tasi) {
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
  const bas = J[0][0].clone().sub(J[3][0]); bas.addScaledVector(ileri, -bas.dot(ileri)).normalize(); // sap ekseni
  const avuc = ileri.clone().cross(bas).normalize();
  if (J[4][2].clone().sub(kok).dot(avuc) < 0) avuc.negate(); // başparmak avuç tarafında
  const tutus = kok.clone().addScaledVector(ileri, -0.1).addScaledVector(avuc, SAP + 0.14);
  const uzak = (p) => { const d = p.clone().sub(tutus); return d.addScaledVector(bas, -d.dot(bas)).length(); };

  // Bir parmağın boğum dönüşleri (kemiğin kendi uzayında)
  function donusler(j, sap) {
    const R = J[j], e = R.map((v) => v.clone()), q = [0, 1, 2].map(() => new THREE.Quaternion());
    const dizil = () => { // zinciri uçtan köke doğru döndürür (kemiklerin yaptığıyla aynı)
      e.forEach((v, n) => v.copy(R[n]));
      for (let m = 2; m >= 0; m--) for (let n = m + 1; n < 4; n++) e[n].sub(R[m]).applyQuaternion(q[m]).add(R[m]);
    };
    const degdi = (m) => [0.35, 0.55, 0.75, 1].some((s) => uzak(e[m].clone().lerp(e[m + 1], s)) < SAP + ET);
    const yon = (m) => R[m + 1].clone().sub(R[m]).normalize();
    if (j === 4) { // başparmak: kök, işaret parmağının üstüne döner; iki boğum hafif bükülür
      const hedef = tutus.clone().addScaledVector(avuc, SAP + ET).addScaledVector(bas, 0.32); // 0.22->0.32: başparmak diğer parmakların altında/içinde kalıyordu, hedef daha dışarı alındı
      const tam = new THREE.Quaternion().setFromUnitVectors(R[2].clone().sub(R[0]).normalize(), hedef.sub(R[0]).normalize());
      q[0].slerp(tam, sap ? 0.65 : 0.8);
      const hedefUc = tutus.clone().sub(R[0]).applyQuaternion(q[0].clone().invert()).add(R[0]); // dönmemiş uzayda
      for (const m of [1, 2]) q[m].setFromAxisAngle(yon(m).cross(hedefUc.clone().sub(R[m]).normalize()).normalize(), BAS_EN[m - 1]);
      return q;
    }
    // üç boğum birlikte kapanır; sapa değen boğum ve gerisi durur, ötesi sarmaya devam eder
    const eksen = [0, 1, 2].map((m) => yon(m).cross(avuc).normalize()), aci = [0, 0, 0], hiz = [1, 1.2, UC], en = [EN[0], EN[1], UC_EN];
    let ilk = 0;
    for (let adim = 0; adim < 120; adim++) {
      for (let m = ilk; m < 3; m++) q[m].setFromAxisAngle(eksen[m], (aci[m] = Math.min(en[m], aci[m] + 0.025 * hiz[m])));
      dizil();
      if (sap) for (let m = 2; m >= ilk; m--) if (degdi(m)) { ilk = m + 1; break; }
    }
    return q;
  }
  const tut = [0, 1, 2, 3, 4].map((j) => donusler(j, true)), yumruk = [0, 1, 2, 3, 4].map((j) => donusler(j, false));
  const bos = new THREE.Quaternion();
  // oran: 0 açık, 1 kapalı; sap: elde bir şey var mı
  function poz(oran, sap) {
    (sap ? tut : yumruk).forEach((p, j) => p.forEach((q, m) => kemikler[j * 3 + m].quaternion.copy(bos).slerp(q, oran)));
  }
  return { kemikler, poz, ileri, bas, tutus };
}
