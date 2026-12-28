// Parmak bükme: ayrı parmak kemiği yok; el ağında beş parmak ayrılır, her biri boğumlarından bükülür.
import * as THREE from "three";
// Parmak kök ve uç yeri: [yana (+ başparmak), ileri], el boyuna oranla. Sıra: işaret, orta, yüzük, serçe, baş.
const PARMAK = [[[.15, .55], [.215, .94]], [[-.025, .57], [-.015, 1]], [[-.12, .54], [-.18, .94]], [[-.2, .47], [-.29, .74]], [[.17, .2], [.43, .57]]];

// kose: el köşeleri; bilek: eklem yeri. Dönen: uygula(konum, normal, oran 0..1) ve elin ekseni, tutuş yeri
export function elKur(konum, normal, kose, bilek) {
  const oku = (a, i) => new THREE.Vector3().fromBufferAttribute(a, i);
  const k0 = konum.clone(), n0 = normal.clone();
  const orta = new THREE.Vector3(); kose.forEach((i) => orta.add(oku(k0, i))); orta.divideScalar(kose.length || 1);
  const ileri = orta.clone().sub(bilek).normalize();
  // avuç normali: el köşelerinin en ince olduğu yön
  const dik = new THREE.Vector3(0, 1, 0).addScaledVector(ileri, -ileri.y).normalize(), dik2 = ileri.clone().cross(dik);
  let en = Infinity, avuc = dik;
  for (let a = 0; a < Math.PI; a += Math.PI / 36) {
    const y = dik.clone().multiplyScalar(Math.cos(a)).addScaledVector(dik2, Math.sin(a));
    let s = 0; kose.forEach((i) => (s += oku(k0, i).sub(orta).dot(y) ** 2));
    if (s < en) { en = s; avuc = y; }
  }
  if (avuc.y > 0) avuc.negate();
  const yana = ileri.clone().cross(avuc).normalize();
  let boy = 0, ucta = 0;
  kose.forEach((i) => {
    const d = oku(k0, i).sub(bilek), t = d.dot(yana);
    boy = Math.max(boy, d.dot(ileri)); if (Math.abs(t) > Math.abs(ucta)) ucta = t;
  });
  if (ucta < 0) yana.negate(); // en yana taşan uç başparmaktır
  const yer = (t, s, h = 0) => bilek.clone().addScaledVector(yana, t * boy).addScaledVector(ileri, s * boy).addScaledVector(avuc, h * boy);
  const parmak = PARMAK.map(([[t0, s0], [t1, s1]], j) => {
    const h = j < 4 ? 0 : .1; // başparmak avuç tarafında durur
    const kok = yer(t0, s0, h), yon = yer(t1, s1, h).sub(kok), L = yon.length(); yon.normalize();
    return { kok, yon, L, t0, s0, t1, s1, eksen: yon.clone().cross(avuc).normalize() };
  });
  // her köşe en yakın parmağa verilir
  const kime = kose.map((i) => {
    const d = oku(k0, i).sub(bilek), t = d.dot(yana) / boy, s = d.dot(ileri) / boy;
    let n = 0, yakin = Infinity;
    parmak.forEach((p, j) => {
      const dt = p.t1 - p.t0, ds = p.s1 - p.s0, u = THREE.MathUtils.clamp(((t - p.t0) * dt + (s - p.s0) * ds) / (dt * dt + ds * ds), 0, 1);
      const m = Math.hypot(t - p.t0 - dt * u, s - p.s0 - ds * u);
      if (m < yakin) { yakin = m; n = j; }
    });
    return n;
  });
  const basHedef = yer(.02, .58, .2).sub(parmak[4].kok).normalize(); // başparmak işaretin üstüne kapanır
  const q = new THREE.Quaternion(), J = new THREE.Vector3(), p = new THREE.Vector3(), v = new THREE.Vector3();
  const don = (yumusak, donus) => { // J eklemi çevresinde, geçiş payı kadar
    if (yumusak <= 0) return;
    q.identity().slerp(donus, yumusak); p.sub(J).applyQuaternion(q).add(J); v.applyQuaternion(q);
  };
  const uygula = (k, n, oran) => {
    // eklem dönüşleri: uçtan köke
    const eklem = parmak.map((p, j) => (j < 4
      ? [[.72, p.eksen, .15 + oran * .95], [.44, p.eksen, .25 + oran * 1.45], [0, p.eksen, .15 + oran * 1.25]]
      : [[.55, p.eksen, .1 + oran * .45]]).map(([y, e, a]) => [y, new THREE.Quaternion().setFromAxisAngle(e, a)]));
    const kapan = parmak.map((p, j) => j < 4
      ? new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(p.yon, ileri), .3 + oran * .7)
      : new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(p.yon, basHedef), oran));
    kose.forEach((i, m) => {
      const j = kime[m], P = parmak[j];
      p.fromBufferAttribute(k0, i); v.fromBufferAttribute(n0, i);
      const u = J.copy(p).sub(P.kok).dot(P.yon), gecis = boy * (j < 4 ? .05 : .12);
      for (const [oran_, donus] of eklem[j]) {
        J.copy(P.kok).addScaledVector(P.yon, P.L * oran_);
        don(THREE.MathUtils.smoothstep(u - P.L * oran_, -gecis, gecis), donus);
      }
      J.copy(P.kok); don(THREE.MathUtils.smoothstep(u, -gecis, gecis), kapan[j]);
      k.setXYZ(i, p.x, p.y, p.z); n.setXYZ(i, v.x, v.y, v.z);
    });
    k.needsUpdate = n.needsUpdate = true;
  };
  // silah sapının avuçtaki yeri (bileğe göre)
  return Object.assign(uygula, { ileri, bas: yana, tutus: yer(0, .5, .13).sub(bilek) });
}
