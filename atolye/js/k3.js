// K3: atölyedeki bedeni iskelete bağlar; er.glb'nin Bip01 dur/yuru/kos hareketini yön olarak aktarır.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { HAREKET, OK_YERI, silahlar, yaylar, durus, silahKoy } from "./k3_dovus.js?v=18";
import { kolAgirlik, parmakKur } from "./k3_parmak.js?v=9";
import { teshisKur, teshisPaneli } from "./k3_teshis.js?v=1";
import { filmKur, filmPaneli } from "./k3_film.js?v=4";
import { k3Kopru } from "./atolye_karisim0.js?v=7";
const { temel, P, vi, govde, gozler, kisi, $, cizer, sahne } = k3Kopru;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// [ad, üst, eklem, uç, yarıçap, kaynak kemik, kaynak çocuk]
const KEMIKLER = [
  ["pelvis", -1, [0, 0.6, 0], [0, 2.2, 0], 1.5, "Pelvis", "Spine1"],
  ["bel", 0, [0, 2.2, 0], [0, 3.8, 0], 1.4, "Spine1", "Spine2"],
  ["gogus", 1, [0, 3.8, 0], [0, 5.7, -0.1], 1.6, "Spine2", "Neck"],
  ["boyun", 2, [0, 5.7, -0.1], [0, 6.6, 0], 0.65, "Neck", "Head"],
  ["bas", 3, [0, 6.6, 0], [0, 8.2, 0], 1.0, "Head", null],
];
for (const [y, s] of [["L", 1], ["R", -1]]) {
  const n = KEMIKLER.length;
  KEMIKLER.push(
    [y + "ust", 2, [1.6 * s, 5.25, 0.15], [3.13 * s, 3.49, 0.13], 0.5, y + "_UpperArm", y + "_Forearm"],
    [y + "on", n, [3.13 * s, 3.49, 0.13], [4.31 * s, 2.45, 1.76], 0.4, y + "_Forearm", y + "_Hand"],
    [y + "el", n + 1, [4.31 * s, 2.45, 1.76], [4.6 * s, 1.85, 2.7], 0.45, y + "_Hand", y + "_Finger2"],
    [y + "but", 0, [1.05 * s, 0.4, 0.1], [1.58 * s, -3.69, 0.32], 0.85, y + "_Thigh", y + "_Calf"],
    [y + "bal", n + 3, [1.58 * s, -3.69, 0.32], [2.2 * s, -7.45, 0], 0.55, y + "_Calf", y + "_Foot"],
    [y + "ayak", n + 4, [2.2 * s, -7.45, 0], [2.35 * s, -8.1, 1.3], 0.5, y + "_Foot", y + "_Toe0"]);
}

const yukle = new GLTFLoader(), al = (ad) => yukle.loadAsync(`model/${ad}.glb`);
const [er, ...klipler] = await Promise.all(["er", "dur", "yuru", "kos"].map(al));
const kaynak = er.scene, karistirici = new THREE.AnimationMixer(kaynak);
const bul = (ad) => ad && kaynak.getObjectByName("Bip01_" + ad);
const yer = (o) => o.getWorldPosition(V(0, 0, 0));
kaynak.updateMatrixWorld(true);
const pelvisY = yer(bul("Pelvis")).y, bacak = yer(bul("L_Thigh")).y - yer(bul("L_Foot")).y;

// Omurga ve boyun: kaynağın dinlenme duruşundan sapma aktarılır (baş öne düşmesin)
const dinlenme = KEMIKLER.map(([, , , , , k, c]) => (c ? yer(bul(c)).sub(yer(bul(k))).normalize() : null));
// Kaynağın dinlenme dönüşü: hareket, bundan sapma olarak (burulma dahil) aktarılır
const donus = (o) => o.getWorldQuaternion(new THREE.Quaternion());
const tersDinlenme = KEMIKLER.map(([, , , , , k]) => donus(bul(k)).invert());
const pelvisX = yer(bul("Pelvis")).x;
// Zemin: yere basan ayağın hızıyla kayar, ayak patinaj yapmaz
const zemin = new THREE.GridHelper(80, 40, 0x999080, 0x77705f);
let oncekiZ = null;
// Sürgülerle değişen bedende eklem yeri: yakındaki köşelerin ortalama kayması kadar taşınır
function tasi(p) {
  const y = [];
  for (let i = 0; i < temel.length; i += 3) y.push([(temel[i] - p[0]) ** 2 + (temel[i + 1] - p[1]) ** 2 + (temel[i + 2] - p[2]) ** 2, i]);
  y.sort((a, b) => a[0] - b[0]);
  const o = [...p];
  for (const [, i] of y.slice(0, 80)) for (let e = 0; e < 3; e++) o[e] += (P[i + e] - temel[i + e]) / 80;
  return V(...o);
}

const EKLEM = [5, 11].flatMap((n) => [[n, n + 1, 0.55], [n + 1, n + 2, 0.3], [n + 3, n + 4, 0.8], [n + 4, n + 5, 0.35]]);
let eller = [], elOran = [-1, -1], parmak = []; // sağ ve sol el, ayak parmağı
let burgu = []; // burulma kemikleri: ön kol sağ, sol; üst kol sağ, sol
let tabanY = -0.75; // bilekten tabana (dm)
let ag = null, kemik = [], bilgi = [], eylem = null;
const HIZ = [0, 1.5, 4.2]; // dur, yürü, koş (m/sn)
let hiz = 0, hedefHiz = 0, aci = 0, aciHizi = 0; // salınım yayı
let hamle = null, hamleT = 0, karisim = 0, son = null;
let kolAci = 0, kolHizi = 0; // kollar ve baş gövdeyi geriden izler
const yay = yaylar();
const ofs = { r: V(0, 0, 0), l: V(0, 0, 0) }; // ok atışı: el hedefi düzeltmesi
const silah = silahlar(), silahYok = () => Object.values(silah).forEach((o) => (o.visible = false));
const gozYeri = gozler.parent;
function birak() {
  if (!ag) return;
  karistirici.stopAllAction(); eylem = null;
  gozYeri.add(gozler); gozler.position.set(0, 0, 0); gozler.quaternion.identity();
  zemin.removeFromParent(); oncekiZ = null;
  hamle = son = null; yay.sifirla(); karisim = 0; hiz = hedefHiz = aci = aciHizi = kolAci = kolHizi = 0; Object.values(silah).forEach((o) => o.removeFromParent());
  ag.removeFromParent(); ag = null; govde.visible = true;
}
// Koltuk altı ve dirsek: dar bölgede ağırlıklar komşu köşelerle ortalanır, göğüs-kol geçişi yayılır
function koltukYumusat(dizin, no, ag4, yaricap, tur, yerler = [[1.85, 4.85, 0.3], [-1.85, 4.85, 0.3]]) {
  const anahtar = new Map(), grup = vi.map((k, i) => {
    const a = [0, 1, 2].map((e) => Math.round(temel[k * 3 + e] * 1000)).join();
    if (!anahtar.has(a)) anahtar.set(a, i);
    return anahtar.get(a);
  });
  const komsu = new Map(), m = dizin ? dizin.count : vi.length;
  const ekle = (a, b) => { if (a === b) return; if (!komsu.has(a)) komsu.set(a, new Set()); komsu.get(a).add(b); };
  for (let t = 0; t < m; t += 3) for (let e = 0; e < 3; e++) {
    const a = grup[dizin ? dizin.getX(t + e) : t + e], b = grup[dizin ? dizin.getX(t + (e + 1) % 3) : t + (e + 1) % 3];
    ekle(a, b); ekle(b, a);
  }
  const merkez = yerler.map((c) => V(...c)), pay = new Map();
  let agirlik = new Map();
  for (const i of komsu.keys()) {
    const w = new Float32Array(64); // ek kemikler de sayılır
    for (let n = 0; n < 4; n++) w[no[i * 4 + n]] += ag4[i * 4 + n];
    agirlik.set(i, w);
    const p = V(0, 0, 0).fromArray(temel, vi[i] * 3), u = Math.min(...merkez.map((c) => c.distanceTo(p)));
    const s = (1 - THREE.MathUtils.smoothstep(u, yaricap * 0.6, yaricap)) * (1 - THREE.MathUtils.smoothstep(p.y, 5.0, 5.4)); // omuz üstü değişmez
    if (s > 0) pay.set(i, s);
  }
  for (let t = 0; t < tur; t++) {
    const yeni = new Map(agirlik);
    for (const [i, s] of pay) {
      const ort = new Float32Array(64), K = komsu.get(i);
      for (const j of K) agirlik.get(j).forEach((x, b) => (ort[b] += x / K.size));
      yeni.set(i, agirlik.get(i).map((x, b) => x + (ort[b] - x) * s * 0.6));
    }
    agirlik = yeni;
  }
  grup.forEach((g, i) => {
    if (!pay.has(g)) return;
    const ilk4 = [...agirlik.get(g)].map((x, b) => [x, b]).sort((a, b) => b[0] - a[0]).slice(0, 4), top = ilk4.reduce((t, [x]) => t + x, 0);
    ilk4.forEach(([x, b], n) => { no[i * 4 + n] = b; ag4[i * 4 + n] = x / top; });
  });
}
// Kolun burulması eklemde toplanmaz, kemik boyunca dağılır
function burguDagit() {
  [12, 6, 11, 5].forEach((on, n) => {
    const q = kemik[on].quaternion, a = bilgi[on + 1].a.clone().sub(bilgi[on].a).normalize();
    const t = a.dot(V(q.x, q.y, q.z)), b = burgu[n].quaternion.set(a.x * t, a.y * t, a.z * t, q.w).normalize();
    q.multiply(b.clone().invert());
  });
}
// Kılıç savun: kalkık sağ omzun üstündeki çukur için düzeltici biçim.
// Neden: köprücük kemiği yok; omuz üstü göğüs ve üst kol arasında paylaşılır, kol kalkınca içeri çöker.
// Siper duruşunda yüzey bir kez yumuşatılır, fark dinlenme uzayına geri çevrilip biçim hedefi olarak saklanır.
// Kemik ve ağırlık değişmez; etkisi yalnız siper payı kadar açılır (adim).
const CUKUR = [[-1.879, 5.647, 0.088], [-1.831, 5.638, -0.091], [-1.664, 5.589, -0.236]]; // çukurun köşeleri (temel beden)
const CUKUR_YARICAP = 0.9, CUKUR_TUR = 12, CUKUR_ADIM = 0.55;
function omuzDuzelt() {
  const g = ag.geometry, n = vi.length, dizin = g.index;
  // siper duruşu
  const s = HAREKET["Kılıç savun"].siper, p = { ...s };
  for (const a of ["r", "l", "rp", "lp", "k", "rt", "lt"]) p[a] = V(...s[a]);
  const { G } = durus(HAREKET["Kılıç savun"], p, bilgi, null);
  bilgi.forEach((b, i) => kemik[i].quaternion.copy(b.ust >= 0 ? G[b.ust].clone().invert().multiply(G[i]) : G[i]));
  burguDagit();
  ag.updateMatrixWorld(true); ag.skeleton.update();
  // köşe başına deri matrisi ve siperdeki yeri
  const K = g.attributes.skinIndex, W = g.attributes.skinWeight, B = ag.skeleton.boneMatrices, m3 = new THREE.Matrix3(), M = new THREE.Matrix4(), T = new THREE.Matrix4();
  const M3 = [], poz = [];
  for (let i = 0; i < n; i++) {
    const e = new Array(16).fill(0);
    for (let k = 0; k < 4; k++) { const w = W.getComponent(i, k), j = K.getComponent(i, k); if (w) for (let c = 0; c < 16; c++) e[c] += w * B[j * 16 + c]; }
    M.fromArray(e).premultiply(ag.bindMatrixInverse).multiply(T.copy(ag.bindMatrix));
    M3.push(new THREE.Matrix3().setFromMatrix4(M));
    poz.push(V(0, 0, 0).fromBufferAttribute(g.attributes.position, i).applyMatrix4(M));
  }
  // dikiş köşeleri tek sayılır
  const anahtar = new Map(), grup = [];
  for (let i = 0; i < n; i++) {
    const a = [0, 1, 2].map((e) => Math.round(temel[vi[i] * 3 + e] * 1000)).join();
    if (!anahtar.has(a)) anahtar.set(a, i);
    grup.push(anahtar.get(a));
  }
  const komsu = new Map(), ucgen = [];
  const ekle = (a, b) => { if (a === b) return; if (!komsu.has(a)) komsu.set(a, new Set()); komsu.get(a).add(b); };
  for (let t = 0; t < (dizin ? dizin.count : n); t += 3) {
    const u = [0, 1, 2].map((e) => (dizin ? dizin.getX(t + e) : t + e)), a = u.map((i) => grup[i]);
    ucgen.push(a);
    for (let e = 0; e < 3; e++) { ekle(a[e], a[(e + 1) % 3]); ekle(a[(e + 1) % 3], a[e]); }
  }
  const merkez = V(0, 0, 0);
  for (const c of CUKUR) {
    let en = Infinity, iyi = 0;
    for (const i of komsu.keys()) { const k = vi[i] * 3, u = (temel[k] - c[0]) ** 2 + (temel[k + 1] - c[1]) ** 2 + (temel[k + 2] - c[2]) ** 2; if (u < en) { en = u; iyi = i; } }
    merkez.addScaledVector(poz[iyi], 1 / CUKUR.length);
  }
  const pay = new Map();
  for (const i of komsu.keys()) { const y = 1 - THREE.MathUtils.smoothstep(poz[i].distanceTo(merkez), CUKUR_YARICAP * 0.45, CUKUR_YARICAP); if (y > 0) pay.set(i, y); }
  let yeni = poz.slice();
  for (let t = 0; t < CUKUR_TUR; t++) {
    const sonraki = yeni.slice();
    for (const [i, y] of pay) {
      const ort = V(0, 0, 0), l = komsu.get(i);
      for (const j of l) ort.addScaledVector(yeni[j], 1 / l.size);
      sonraki[i] = yeni[i].clone().lerp(ort, CUKUR_ADIM * y);
    }
    yeni = sonraki;
  }
  // yumuşatılmış yüzeyin normalleri (ışık da düzelsin)
  const nor = new Map();
  for (const [a, b, c] of ucgen) {
    if (!pay.has(a) && !pay.has(b) && !pay.has(c)) continue;
    const f = yeni[b].clone().sub(yeni[a]).cross(yeni[c].clone().sub(yeni[a]));
    for (const i of [a, b, c]) if (pay.has(i)) { if (!nor.has(i)) nor.set(i, V(0, 0, 0)); nor.get(i).add(f); }
  }
  const dp = new Float32Array(n * 3), dn = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const y = pay.get(grup[i]);
    if (!y) continue;
    m3.copy(M3[i]).invert();
    yeni[grup[i]].clone().sub(poz[i]).applyMatrix3(m3).toArray(dp, i * 3);
    const eski = V(0, 0, 0).fromBufferAttribute(g.attributes.normal, i);
    nor.get(grup[i]).normalize().applyMatrix3(m3).normalize().sub(eski).multiplyScalar(y).toArray(dn, i * 3);
  }
  g.morphTargetsRelative = true;
  g.morphAttributes.position = [new THREE.BufferAttribute(dp, 3)];
  g.morphAttributes.normal = [new THREE.BufferAttribute(dn, 3)];
  ag.updateMorphTargets();
  kemik.forEach((k) => k.quaternion.identity()); burgu.forEach((b) => b.quaternion.identity());
  ag.updateMatrixWorld(true);
}
function bagla() {
  birak();
  bilgi = KEMIKLER.map(([, ust, a, b, r, k, c]) => ({ ust, a: tasi(a), b: tasi(b), r, k: bul(k), c: bul(c), G: new THREE.Quaternion() }));
  kemik = bilgi.map(() => new THREE.Bone());
  const g = govde.geometry, no = new Uint16Array(vi.length * 4), ag4 = new Float32Array(vi.length * 4);
  const cizgi = new THREE.Line3(), p = V(0, 0, 0), q = V(0, 0, 0);
  vi.forEach((k, i) => {
    p.fromArray(temel, k * 3);
    const aday = KEMIKLER.map(([, , a, b, r], j) => {
      cizgi.set(V(...a), V(...b)); cizgi.closestPointToPoint(p, true, q);
      // kol ve bacak kemikleri karşı yana bulaşmaz
      const ters = j > 4 && p.x * a[0] < 0 ? 100 : 1;
      return [Math.max(0.05, p.distanceTo(q) / r) * ters, j];
    }).sort((x, y) => x[0] - y[0]).slice(0, 4);
    const w = aday.map(([d]) => (aday[0][0] / d) ** 8), t = w.reduce((x, y) => x + y);
    aday.forEach(([, j], n) => { no[i * 4 + n] = j; ag4[i * 4 + n] = w[n] / t; });
    // Diz, dirsek, bilek: ağırlık eklem düzleminde paylaşılır, kırılma eklemde kalır
    for (const [u, a, yari] of EKLEM) {
      if (aday[0][1] !== u && aday[0][1] !== a) continue;
      const J = V(...KEMIKLER[a][2]), yon = V(...KEMIKLER[a][3]).sub(J).normalize().add(J.clone().sub(V(...KEMIKLER[u][2])).normalize()).normalize();
      const u_ = p.clone().sub(J).dot(yon);
      if (Math.abs(u_) > 1.2) continue;
      const s = THREE.MathUtils.smoothstep(u_, -yari, yari);
      no.set([a, u, 0, 0], i * 4); ag4.set([s, 1 - s, 0, 0], i * 4);
    }
    // Baş tek parça kalır (gözler yerinden oynamasın); boyna yumuşak geçiş
    // Çene önde daha aşağı iner: orada baş sınırı alçalır, boyun göğse yumuşakça geçer
    const on = THREE.MathUtils.smoothstep(p.z, 0.4, 0.9) * (1 - THREE.MathUtils.smoothstep(Math.abs(p.x), 0.8, 1.1));
    const alt = 6.3 - 0.32 * on, ust = 6.9 - 0.7 * on;
    if (p.y > alt) { const s = THREE.MathUtils.smoothstep(p.y, alt, ust); no.set([4, 3, 0, 0], i * 4); ag4.set([s, 1 - s, 0, 0], i * 4); }
    else if (p.y > 5.4 && Math.abs(p.x) < 1.1 && (aday[0][1] === 2 || aday[0][1] === 3)) { const s = THREE.MathUtils.smoothstep(p.y, 5.4, alt); no.set([3, 2, 0, 0], i * 4); ag4.set([s, 1 - s, 0, 0], i * 4); }
  });
  koltukYumusat(g.index, no, ag4, 1.8, 50);
  g.setAttribute("skinIndex", new THREE.BufferAttribute(no, 4));
  g.setAttribute("skinWeight", new THREE.BufferAttribute(ag4, 4));
  // Ayak parmağı: parmak kökünden öndeki köşeler ayrı kemiğe bağlanır
  const ayakUcu = [10, 16].map((f) => V(...KEMIKLER[f][2]));
  vi.forEach((k, i) => {
    const z = temel[k * 3 + 2];
    [10, 16].forEach((f, n) => {
      if (no[i * 4] !== f && no[i * 4 + 1] !== f) return;
      const s = THREE.MathUtils.smoothstep(z - ayakUcu[n].z, 0.55, 1.3);
      if (s > 0) { no.set([KEMIKLER.length + n, f, 0, 0], i * 4); ag4.set([s, 1 - s, 0, 0], i * 4); }
    });
  });
  // kol, omuz, el: hazır ağırlık. Ek kemik sırası: ayak (2), burulma (4), parmaklar (15 + 15)
  const n0 = KEMIKLER.length;
  kolAgirlik(vi, temel, no, ag4, { r: { ust: 11, on: 12, el: 13, burgu: n0 + 2, ustburgu: n0 + 4, parmak: n0 + 6 }, l: { ust: 5, on: 6, el: 7, burgu: n0 + 3, ustburgu: n0 + 5, parmak: n0 + 21 } });
  koltukYumusat(g.index, no, ag4, 1.8, 30); // yeni ağırlıkta göğüs-kol sınırı yumuşatılır
  koltukYumusat(g.index, no, ag4, 0.9, 8, [KEMIKLER[6][2], KEMIKLER[12][2]]); // dirsek kıvrımı tek çizgide toplanmaz
  const g2 = g.clone();
  ag = new THREE.SkinnedMesh(g2, govde.material); ag.frustumCulled = false;
  bilgi.forEach((b, i) => {
    kemik[i].position.copy(b.a); if (b.ust >= 0) kemik[i].position.sub(bilgi[b.ust].a);
    (b.ust >= 0 ? kemik[b.ust] : ag).add(kemik[i]);
  });
  parmak = [10, 16].map((f) => { const b = new THREE.Bone(); b.position.set(0, -0.5, 0.9); kemik[f].add(b); return b; });
  burgu = [12, 6, 11, 5].map((u) => { const b = new THREE.Bone(); kemik[u].add(b); b.add(kemik[u + 1]); return b; });
  eller = [["r", 13], ["l", 7]].map(([yan, e]) => (bilgi[e].el = parmakKur(yan, kemik[e], bilgi[e].a, tasi, P)));
  kisi.add(ag); kisi.updateMatrixWorld(true);
  ag.bind(new THREE.Skeleton([...kemik, ...parmak, ...burgu, ...eller.flatMap((e) => e.kemikler)]));
  elOran = [-1, -1];
  omuzDuzelt();
  kemik[4].add(gozler); gozler.position.copy(bilgi[4].a).negate();
  govde.visible = false;
  // Kol ve bacak: bedenin dinlenme duruşu kaynağınkine hizalanır (A duruşu farkı)
  bilgi.forEach((b, i) => {
    b.A = new THREE.Quaternion();
    if (i > 4 && i !== 10 && i !== 16 && b.c) b.A.setFromUnitVectors(b.b.clone().sub(b.a).normalize(), dinlenme[i]);
  });
  let enAlt = Infinity; for (const k of vi) enAlt = Math.min(enAlt, P[k * 3 + 1]);
  tabanY = enAlt - Math.min(bilgi[10].a.y, bilgi[16].a.y);
  zemin.position.set(0, enAlt, 0); kisi.add(zemin);
  ag.add(...Object.values(silah)); silahYok();
}

// Hareketler arası yumuşak geçiş; bağlama yalnız ilk seferde
function oyna(i) {
  if (!ag) bagla();
  hamle = null; hedefHiz = HIZ[i];
  const yeni = karistirici.clipAction(klipler[i].animations[0]);
  if (yeni === eylem) return;
  yeni.reset().play();
  if (eylem) eylem.crossFadeTo(yeni, 0.55, true);
  eylem = yeni;
}
function vur(ad) {
  if (!ag) oyna(0); else if (hedefHiz) oyna(0);
  if (karisim < 0.01) yay.sifirla(); // süren hareketten geçişte hız korunur
  hamle = HAREKET[ad]; hamleT = 0; ofs.r.set(0, 0, 0); ofs.l.set(0, 0, 0);
}

const saat = new THREE.Clock(), d = V(0, 0, 0), h = V(0, 0, 0);
const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), acUst = new THREE.Quaternion(), acOn = new THREE.Quaternion();
// Ayağın yere değen iki noktası (topuk ve parmak ucu), ağ uzayında yükseklik
const tabanlar = (i) => [V(0, tabanY, -0.35), V(0.15, tabanY, 0.9)].map((p) => ag.worldToLocal(kemik[i].localToWorld(p)).y);
let cekimde = false; // teşhis çekimi sırasında zaman elle ilerletilir
(function dongu() {
  requestAnimationFrame(dongu);
  const dt = Math.min(saat.getDelta(), 0.05);
  if (!cekimde) adim(dt);
})();
function adim(dt) {
  if (!ag) return;
  karistirici.update(dt); kaynak.updateMatrixWorld(true);
  bilgi.forEach((b, i) => {
    if (b.k) b.G.copy(donus(b.k)).multiply(tersDinlenme[i]).multiply(b.A);
    else b.G.copy(bilgi[b.ust].G);
  });
  // Koşuda kollar gövdeye girmesin: üst kol hafif, ön kol ve el daha çok dışa açılır
  const kosu = THREE.MathUtils.clamp((hiz - 1.5) / 2.7, 0, 1);
  if (kosu > 0) for (const [bas, s] of [[5, 1], [11, -1]]) {
    acUst.setFromAxisAngle(Z, s * 0.13 * kosu); acOn.setFromAxisAngle(Y, s * 0.38 * kosu).premultiply(acUst);
    bilgi[bas].G.premultiply(acUst); bilgi[bas + 1].G.premultiply(acOn); bilgi[bas + 2].G.premultiply(acOn);
  }
  // Kalkışta geride kalan, duruşta öne savrulup sönen gövde salınımı
  const onceki = hiz; hiz += (hedefHiz - hiz) * Math.min(1, dt * 4);
  aciHizi += (-60 * aci - 5 * aciHizi) * dt + (onceki - hiz) * 0.55;
  aci = THREE.MathUtils.clamp(aci + aciHizi * dt, -0.3, 0.3);
  const sal = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), aci);
  // Dövüş duruşu: hareket bitince yumuşakça durma hareketine döner
  if (hamle) { hamleT += dt; if (hamleT > hamle.a[hamle.a.length - 1][0] + 0.3) hamle = null; }
  karisim += ((hamle ? 1 : 0) - karisim) * Math.min(1, dt * ((!hamle && son?.cikis) || 9)); // cikis: harekete özel, daha yumuşak iniş
  if (hamle) {
    const p = yay.adim(hamle, hamleT, dt);
    son = durus(hamle, p, bilgi, hamle.silah.includes("ok") ? ofs : null);
    son.siper = p.s; // yalnız Kılıç savun'da sıfırdan büyür
  } else if (karisim <= 0.01) son = null;
  bilgi.forEach((b, i) => {
    if (son) b.son = son.G[i];
    if (b.son && karisim > 0.01) b.G.slerp(b.son, karisim);
    if (i > 0 && !(i >= 8 && i <= 10) && i < 14) b.G.premultiply(sal);
  });
  // Takip hareketi: hız değişince ön kol ve el üst koldan, o da gövdeden geç kalır
  kolHizi += ((aci - kolAci) * 45 - kolHizi * 4.5) * dt; kolAci += kolHizi * dt;
  const gecikme = THREE.MathUtils.clamp(kolAci - aci, -0.25, 0.25);
  for (const [i, pay] of [[4, -0.4], [5, 0.9], [6, 1.6], [7, 2], [11, 0.9], [12, 1.6], [13, 2]])
    bilgi[i].G.premultiply(acUst.setFromAxisAngle(X, gecikme * pay * (1 - karisim)));
  bilgi.forEach((b, i) => kemik[i].quaternion.copy(b.ust >= 0 ? bilgi[b.ust].G.clone().invert().multiply(b.G) : b.G));
  const boy = (bilgi[8].a.y - bilgi[10].a.y) / bacak; // beden bacağı / kaynak bacağı
  const kalca = yer(bul("Pelvis"));
  kemik[0].position.y = bilgi[0].a.y + (kalca.y - pelvisY) * boy;
  kemik[0].position.x = bilgi[0].a.x + (kalca.x - pelvisX) * boy;
  ag.updateMatrixWorld(true);
  // Taban yere oturur: batma ve süzülme düzeltilir; koşuda uçuş anı korunur
  const alt = Math.min(...[10, 16].flatMap(tabanlar)) - zemin.position.y;
  const ucus = THREE.MathUtils.clamp((hiz - 1.5) / 2, 0, 1);
  kemik[0].position.y -= alt > 0 ? alt * (1 - 0.7 * ucus) : alt;
  ag.updateMatrixWorld(true);
  const ayak = [10, 16].map((i) => ag.worldToLocal(kemik[i].getWorldPosition(V(0, 0, 0))));
  const n = ayak[0].y < ayak[1].y ? 0 : 1;
  if (oncekiZ && oncekiZ.n === n) zemin.position.z = (zemin.position.z + Math.min(0, ayak[n].z - oncekiZ.z)) % 2;
  oncekiZ = { n, z: ayak[n].z };
  window.k3Olcum = Math.min(...[10, 16].flatMap(tabanlar)) - zemin.position.y; // ölçüm: taban-zemin (dm)
  burguDagit();
  // Omuz düzeltici biçimi siper payı kadar açılır; diğer hareketlerde sıfır kalır
  ag.morphTargetInfluences[0] = son ? THREE.MathUtils.clamp(son.siper, 0, 1) * THREE.MathUtils.clamp(karisim, 0, 1) : 0;
  // Parmaklar: gevşek el ya da yumruk; elde eşya varsa sapa sarılır
  eller.forEach((el, n) => {
    const hedef = hamle ? hamle.el[n] : 0.12 + 0.25 * THREE.MathUtils.clamp((hiz - 1.5) / 2, 0, 1);
    const esya = !!hamle && (n ? ["kalkan", "ok"] : ["kilic"]).some((s) => hamle.silah.includes(s));
    const son_ = !esya && hedef < 1 && hamle ? hedef * 0.5 : hedef; // boş duran el yarım yumruk yapmaz
    elOran[n] = elOran[n] < 0 ? son_ : elOran[n] + (son_ - elOran[n]) * Math.min(1, dt * 10);
    const tur = esya ? "guc" : hamle && !n && hamle.silah.includes("ok") ? "okCek" : "yumruk";
    el.poz(tur === "okCek" ? (hamleT < 1.82 ? 1 : 0.2) : elOran[n], tur); // ok bırakılınca mandal açılır
  });
  // Topuk kalkarken parmaklar yerde düz kalır
  [10, 16].forEach((f, n) => {
    const ileri = V(0, 0, 1).applyQuaternion(bilgi[f].G), kokY = ag.worldToLocal(parmak[n].getWorldPosition(V(0, 0, 0))).y - zemin.position.y;
    const egim = Math.asin(THREE.MathUtils.clamp(-ileri.y, -1, 1));
    parmak[n].quaternion.setFromAxisAngle(V(1, 0, 0), -THREE.MathUtils.clamp(egim, 0, 0.9) * (1 - THREE.MathUtils.smoothstep(kokY, 0.4, 1.2)));
  });
  silahYok();
  if (!hamle) return;
  ag.updateMatrixWorld(true);
  const elUcu = (i) => ag.worldToLocal(kemik[i].localToWorld(bilgi[i].el.tutus.clone())); // silah avuçta
  // kabza avuçtan geçer: kılıcın yönü elin sap eksenidir
  const q = ag.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(kemik[13].getWorldQuaternion(new THREE.Quaternion()));
  const sag = elUcu(13), sol = elUcu(7), kanca = ag.worldToLocal(eller[0].kemikler[14].getWorldPosition(V(0, 0, 0)));
  if (hamle.silah.includes("ok") && hamleT > 0.6 && hamleT < 1.82) nisanAl(kanca, sol, dt);
  // Deneme: kirişin üst parçasının göz/yüz bölgesinden geçmemesi için gerçek baş konumu (gerçek kemik
  // dönüşünden, durus()'teki yaklaşık hesaptan değil) silahKoy'a aktarılır.
  const basKonum = ag.worldToLocal(kemik[4].getWorldPosition(V(0, 0, 0)));
  silahKoy(silah, hamle, hamleT, { ...son, kanca, k: eller[0].bas.clone().applyQuaternion(q), bas: basKonum }, sag, sol);
}
// Nişan: kiriş eli sağ gözün altında yanağa gelir, ok gözle aynı hizada ileri bakar
function nisanAl(kanca, sol, dt) {
  // Deneme (v36): hedef nokta yüz yüzeyinde idi; elin (mandal/boğum) hacmi yüzeyin içine giriyordu.
  // Nokta biraz öne (yüzden uzağa) itildi, el artık yanağa "değer" ama içine gömülmez.
  const yanak = tasi([-0.6, 6.75, 1.15]).sub(bilgi[4].a); // baş eklemine göre yanak yeri
  const capa = ag.worldToLocal(kemik[4].localToWorld(yanak)), g = Math.min(1, dt * 7);
  ofs.r.addScaledVector(capa.clone().sub(kanca), g).clampLength(0, 2.5);
  const e = V(capa.x - OK_YERI[0] - sol.x, capa.y - OK_YERI[1] - sol.y, 0); // yay eli: yalnız yana ve yukarı
  ofs.l.addScaledVector(e, g).clampLength(0, 2.5);
}

const cubuk = document.createElement("div");
cubuk.style.cssText = "position:absolute;left:2px;right:2px;bottom:2px;display:flex;flex-wrap:wrap;justify-content:center;font-size:12px";
for (const [ad, f] of [["Düzenle", birak], ["Dur", () => oyna(0)], ["Yürü", () => oyna(1)], ["Koş", () => oyna(2)], ...Object.keys(HAREKET).map((k) => [k, () => vur(k)])]) {
  const b = document.createElement("button"); b.textContent = ad; b.onclick = f; b.style.cssText = "padding:6px 8px;margin:1px"; cubuk.append(b);
}
$("#sahne").append(cubuk);
// Sürgü oynayınca düzenleme görünümüne dönülür
$("#panel").addEventListener("input", birak, true);
$("#panel").addEventListener("click", birak, true);

const cek = teshisKur({
  cizer, sahne, kisi, hareketler: HAREKET, adim,
  baslat(ne) { cekimde = true; birak(); if (typeof ne === "number") oyna(ne); else { oyna(0); adim(1); vur(ne); } },
  ayakYeri: () => { ag.updateMatrixWorld(true); return kemik[10].getWorldPosition(V(0, 0, 0)).add(kemik[16].getWorldPosition(V(0, 0, 0))).multiplyScalar(0.5); },
  bitir() { birak(); cekimde = false; },
});
const td = document.createElement("button");
td.textContent = "📷 Teşhis görüntüsü"; td.style.cssText = "padding:6px 8px;margin:1px";
td.onclick = () => teshisPaneli(cek);
cubuk.append(td);

const HAREKET_SURUM = 40; // görüntülere yazılır; yalnız hareket ya da beden değişince artar
const film = filmKur({
  cizer, sahne, kisi, hareketler: HAREKET, adim, surum: HAREKET_SURUM,
  baslat(ne) { cekimde = true; birak(); if (typeof ne === "number") oyna(ne); else { oyna(0); adim(1); vur(ne); } },
  dur: () => oyna(0),
  bitir() { birak(); cekimde = false; },
  parca: () => ({ ag, ilk: govde.geometry, kemik, kilic: silah.kilic, bolge: (i) => [...KEMIKLER.map((k) => k[0]), "Layak", "Rayak", "Ron", "Lon", "Rust", "Lust", ...Array(15).fill("Rel"), ...Array(15).fill("Lel")][ag.geometry.attributes.skinIndex.getX(i)] }),
});
const fd = document.createElement("button");
fd.textContent = "🎞 Film + esneme"; fd.style.cssText = "padding:6px 8px;margin:1px";
fd.onclick = () => filmPaneli(film, HAREKET);
cubuk.append(fd);
