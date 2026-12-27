// K3: atölyedeki bedeni iskelete bağlar; er.glb'nin Bip01 dur/yuru/kos hareketini yön olarak aktarır.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { k3Kopru } from "./atolye_karisim0.js?v=6";
const { temel, P, vi, govde, gozler, kisi, $ } = k3Kopru;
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

let ag = null, kemik = [], bilgi = [], eylem = null;
const gozYeri = gozler.parent;
function birak() {
  if (!ag) return;
  karistirici.stopAllAction(); eylem = null;
  gozYeri.add(gozler); gozler.position.set(0, 0, 0); gozler.quaternion.identity();
  zemin.removeFromParent(); oncekiZ = null;
  ag.removeFromParent(); ag = null; govde.visible = true;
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
    // Baş tek parça kalır (gözler yerinden oynamasın); boyna yumuşak geçiş
    if (p.y > 6.3) { const s = THREE.MathUtils.smoothstep(p.y, 6.3, 6.9); no.set([4, 3, 0, 0], i * 4); ag4.set([s, 1 - s, 0, 0], i * 4); }
  });
  g.setAttribute("skinIndex", new THREE.BufferAttribute(no, 4));
  g.setAttribute("skinWeight", new THREE.BufferAttribute(ag4, 4));
  ag = new THREE.SkinnedMesh(g, govde.material); ag.frustumCulled = false;
  bilgi.forEach((b, i) => {
    kemik[i].position.copy(b.a); if (b.ust >= 0) kemik[i].position.sub(bilgi[b.ust].a);
    (b.ust >= 0 ? kemik[b.ust] : ag).add(kemik[i]);
  });
  kisi.add(ag); kisi.updateMatrixWorld(true);
  ag.bind(new THREE.Skeleton(kemik));
  kemik[4].add(gozler); gozler.position.copy(bilgi[4].a).negate();
  govde.visible = false;
  // Kol ve bacak: bedenin dinlenme duruşu kaynağınkine hizalanır (A duruşu farkı)
  bilgi.forEach((b, i) => {
    b.A = new THREE.Quaternion();
    if (i > 4 && b.c) b.A.setFromUnitVectors(b.b.clone().sub(b.a).normalize(), dinlenme[i]);
  });
  zemin.position.set(0, Math.min(bilgi[10].a.y, bilgi[16].a.y) - 0.75, 0); kisi.add(zemin);
}

function oyna(i) {
  bagla();
  eylem = karistirici.clipAction(klipler[i].animations[0]); eylem.reset().play();
}

const saat = new THREE.Clock(), d = V(0, 0, 0), h = V(0, 0, 0);
(function dongu() {
  requestAnimationFrame(dongu);
  const dt = saat.getDelta();
  if (!ag) return;
  karistirici.update(dt); kaynak.updateMatrixWorld(true);
  bilgi.forEach((b, i) => {
    if (b.k) b.G.copy(donus(b.k)).multiply(tersDinlenme[i]).multiply(b.A);
    else b.G.copy(bilgi[b.ust].G);
    kemik[i].quaternion.copy(b.ust >= 0 ? bilgi[b.ust].G.clone().invert().multiply(b.G) : b.G);
  });
  const boy = (bilgi[8].a.y - bilgi[10].a.y) / bacak; // beden bacağı / kaynak bacağı
  const kalca = yer(bul("Pelvis"));
  kemik[0].position.y = bilgi[0].a.y + (kalca.y - pelvisY) * boy;
  kemik[0].position.x = bilgi[0].a.x + (kalca.x - pelvisX) * boy;
  ag.updateMatrixWorld(true);
  const ayak = [10, 16].map((i) => ag.worldToLocal(kemik[i].getWorldPosition(V(0, 0, 0))));
  const n = ayak[0].y < ayak[1].y ? 0 : 1;
  if (oncekiZ && oncekiZ.n === n) zemin.position.z = (zemin.position.z + Math.min(0, ayak[n].z - oncekiZ.z)) % 2;
  oncekiZ = { n, z: ayak[n].z };
})();

const cubuk = document.createElement("div");
cubuk.style.cssText = "position:absolute;left:4px;right:4px;bottom:4px;display:flex;justify-content:center";
for (const [ad, f] of [["Düzenle", birak], ["Dur", () => oyna(0)], ["Yürü", () => oyna(1)], ["Koş", () => oyna(2)]]) {
  const b = document.createElement("button"); b.textContent = ad; b.onclick = f; cubuk.append(b);
}
$("#sahne").append(cubuk);
// Sürgü oynayınca düzenleme görünümüne dönülür
$("#panel").addEventListener("input", birak, true);
$("#panel").addEventListener("click", birak, true);
