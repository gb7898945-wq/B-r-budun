// K3 dövüş hareketleri: elle yazılmış anahtar duruşlar (hareket yakalama değil). Yön: +x sol, +y yukarı, +z ileri.
import * as THREE from "three";
const V = (a) => new THREE.Vector3(...a).normalize(), Y = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0);
// r, l: [üst kol, ön kol]; y: gövde dönüşü, e: öne eğim (derece); k: kılıç yönü
const G = { r: [[-.35, -.8, .3], [0, .2, 1]], l: [[.3, -.8, .3], [-.1, .3, .9]], y: 0, e: 5, k: [0, .7, .7] };
const d = (o) => ({ ...G, ...o });
const EL = d({ r: [[-.3, -.8, .3], [.25, .9, .4]], l: [[.3, -.8, .3], [-.25, .9, .4]] });
const KALKAN = d({ l: [[.2, -.5, .85], [-.8, .5, .35]], e: 12 });
export const HAREKET = {
  "Kılıç vur": { silah: ["kilic"], a: [[0, G], [.45, d({ r: [[-.6, .7, -.3], [.1, .7, -.6]], y: -35, k: [0, .2, -1] })], [.65, d({ r: [[.1, -.2, 1], [.6, -.45, .7]], y: 30, e: 18, k: [.7, -.4, .6] })], [.9, d({ r: [[.1, -.5, .8], [.7, -.7, .2]], y: 35, e: 18, k: [.9, -.4, 0] })], [1.5, G]] },
  "Kılıç savun": { silah: ["kilic"], a: [[0, G], [.25, d({ r: [[-.3, 0, 1], [.7, .65, .3]], e: -4, k: [1, .25, .2] })], [1.3, d({ r: [[-.3, -.05, 1], [.7, .65, .3]], e: -6, k: [1, .25, .2] })], [1.8, G]] },
  "Ok at": { silah: ["yay"], a: [[0, G], [.5, d({ l: [[.1, -.05, 1], [0, 0, 1]], r: [[-.2, -.1, 1], [.8, .1, .5]], y: -65 })], [1.2, d({ l: [[.1, .02, 1], [0, .02, 1]], r: [[-.8, .15, -.6], [.75, .1, .65]], y: -70 })], [1.7, d({ l: [[.1, .02, 1], [0, .02, 1]], r: [[-.8, .15, -.6], [.75, .1, .65]], y: -70 })], [1.8, d({ l: [[.1, -.05, 1], [0, -.05, 1]], r: [[-.8, .05, -.6], [.2, .1, -.6]], y: -70 })], [2.5, G]] },
  "Kalkan savun": { silah: ["kalkan", "kilic"], a: [[0, G], [.25, KALKAN], [1.4, KALKAN], [1.9, G]] },
  "Kalkan vur": { silah: ["kalkan", "kilic"], a: [[0, G], [.3, d({ ...KALKAN, y: 25 })], [.48, d({ l: [[0, -.05, 1], [-.5, .2, .85]], y: -30, e: 20 })], [.75, d({ l: [[0, -.05, 1], [-.5, .2, .85]], y: -30, e: 20 })], [1.3, G]] },
  "Yumruk": { silah: [], a: [[0, EL], [.25, EL], [.38, d({ ...EL, l: [[0, 0, 1], [-.1, .05, 1]], y: -20 })], [.6, EL], [.8, d({ ...EL, y: -30 })], [.95, d({ ...EL, r: [[0, 0, 1], [.15, .05, 1]], y: 35, e: 14 })], [1.4, EL]] },
  "El savun": { silah: [], a: [[0, EL], [.25, d({ r: [[-.1, -.45, .85], [.35, 1, .1]], l: [[.1, -.45, .85], [-.35, 1, .1]], e: 14 })], [1.3, d({ r: [[-.1, -.45, .85], [.35, 1, .1]], l: [[.1, -.45, .85], [-.35, 1, .1]], e: 14 })], [1.8, EL]] },
  "Kiriş boğma": { silah: ["kiris"], a: [[0, G], [.5, d({ r: [[-.4, .35, .85], [0, .3, 1]], l: [[.4, .35, .85], [0, .3, 1]], e: 10 })], [.8, d({ r: [[-.2, 0, 1], [.75, .1, .65]], l: [[.2, -.1, 1], [-.75, .1, .65]], e: 8 })], [1.2, d({ r: [[-.6, -.6, -.2], [.25, .5, .85]], l: [[.6, -.6, -.2], [-.25, .5, .85]], e: -16 })], [2.4, d({ r: [[-.7, -.6, -.3], [.2, .55, .8]], l: [[.7, -.6, -.3], [-.2, .55, .8]], e: -20 })], [3, G]] },
};

const mat = (color, metalness = 0) => new THREE.MeshStandardMaterial({ color, metalness, roughness: metalness ? .35 : .8 });
export function silahlar() {
  const kilic = new THREE.Group(), namlu = new THREE.Mesh(new THREE.BoxGeometry(.32, 7, .08), mat(0xb8bcc2, .8)), sap = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, 1.4, 8), mat(0x3b2a1a));
  namlu.position.y = 4.1; kilic.add(namlu, sap);
  const kalkan = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, .25, 32).rotateX(Math.PI / 2), mat(0x6b4a2a));
  kalkan.add(new THREE.Mesh(new THREE.SphereGeometry(.55, 16, 8), mat(0x8a8780, .8)));
  const egri = new THREE.CatmullRomCurve3([[0, -5, -1], [0, -3, .2], [0, 0, 0], [0, 3, .2], [0, 5, -1]].map((p) => new THREE.Vector3(...p)));
  const yay = new THREE.Mesh(new THREE.TubeGeometry(egri, 32, .14, 6), mat(0x4a2f18));
  const ip = () => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: 0xe8ddc0 })); l.frustumCulled = false; return l; };
  return { kilic, kalkan, yay, kiris: ip(), yayIpi: ip() };
}

const ara = (a, b, s) => V(a).lerp(V(b), s).normalize();
// t anındaki duruş: kemik sırasına göre dönüşler (G) ve kılıç yönü
export function durus(h, t, bilgi) {
  const a = h.a; let i = 0; while (i < a.length - 2 && t > a[i + 1][0]) i++;
  const [t0, p] = a[i], [t1, q] = a[i + 1], s = THREE.MathUtils.smoothstep(t, t0, t1);
  const yaw = THREE.MathUtils.degToRad(p.y + (q.y - p.y) * s), egim = THREE.MathUtils.degToRad(p.e + (q.e - p.e) * s);
  const govde = (w, v) => new THREE.Quaternion().setFromAxisAngle(Y, yaw * w).multiply(new THREE.Quaternion().setFromAxisAngle(X, egim * v));
  const yon = (j, hedef) => new THREE.Quaternion().setFromUnitVectors(bilgi[j].b.clone().sub(bilgi[j].a).normalize(), hedef);
  const G = [govde(.2, 0), govde(.6, .6), govde(1, 1), govde(.55, .5), govde(.15, .2)];
  for (const [bas, yan, but] of [[5, "l", [[.18, -1, .4], [.05, -1, -.1]]], [11, "r", [[-.2, -1, -.3], [-.05, -1, -.3]]]]) {
    const on = ara(p[yan][1], q[yan][1], s);
    G[bas] = yon(bas, ara(p[yan][0], q[yan][0], s)); G[bas + 1] = yon(bas + 1, on); G[bas + 2] = yon(bas + 1, on);
    G[bas + 3] = yon(bas + 3, V(but[0])); G[bas + 4] = yon(bas + 4, V(but[1])); G[bas + 5] = new THREE.Quaternion();
  }
  return { G, k: ara(p.k, q.k, s), cek: yaw < -1 && t < 1.75 };
}
