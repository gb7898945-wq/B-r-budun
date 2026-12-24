// oba.js: kışlak obası (harita.md §4, GORSEL G2). Bütün yapılar tek geometride: tek çizim çağrısı.
// +x doğu, -z kuzey. Kapılar doğuya bakar.
import * as THREE from "three";

const KECE = 0x8e877a, AK = 0xd8d2c0, AHSAP = 0x5b4330, KOYU = 0x241a12, DEMIR = 0x3a3a3c, KIZIL = 0x8c2a20;

const OTAG = [0, -16], KAM = [0, -36];
// Sağlam 14 çadır ve yıkık 9 çadır: [x, z]. Otağ ve kam çadırıyla toplam 25.
const SAGLAM = [[24, 9], [18, 18], [-18, 18], [-24, 9], [-24, -9], [18, -18], [24, -9], [39, 10],
                [33, 23], [14, 38], [-14, 38], [20, -35], [33, -23], [39, -10]];
const YIKIK = [[23, 33], [-23, 33], [-33, 23], [-36, 17], [-20, -35], [-10, -39], [10, -39], [-39, 11], [46, 27]];
const ATES = [0, 30];

const engeller = []; // { x, z, r, yuksek }

const yer = [], normal = [], renk = [];
function ekle(geo, hex, x, y, z) {
  geo.translate(x, y, z);
  const g = geo.index ? geo.toNonIndexed() : geo, r = new THREE.Color(hex);
  for (const v of g.attributes.position.array) yer.push(v);
  for (const v of g.attributes.normal.array) normal.push(v);
  for (let i = 0; i < g.attributes.position.count; i++) renk.push(r.r, r.g, r.b);
}
const kutu = (en, boy, der) => new THREE.BoxGeometry(en, boy, der);
const direk = (r, boy) => new THREE.CylinderGeometry(r, r, boy, 6);

function cadir(x, z, r, keceRengi) {
  const k = r / 2.5; // otağ için ölçek
  ekle(new THREE.CylinderGeometry(r, r, 1.7 * k, 16, 1, true), keceRengi, x, 0.85 * k, z);
  ekle(new THREE.ConeGeometry(r * 1.04, 1.3 * k, 16, 1, true), keceRengi, x, 2.35 * k, z);
  ekle(new THREE.TorusGeometry(r * 1.005, 0.05, 4, 16).rotateX(Math.PI / 2), KIZIL, x, 1.65 * k, z); // kuşak
  ekle(new THREE.CylinderGeometry(0.28 * k, 0.28 * k, 0.18, 8), AHSAP, x, 2.98 * k, z);              // tündük
  ekle(kutu(0.16, 1.55 * k, 1.1 * k), AHSAP, x + r - 0.04, 0.78 * k, z);                             // kapı çerçevesi
  ekle(kutu(0.18, 1.4 * k, 0.85 * k), KOYU, x + r - 0.03, 0.7 * k, z);
  engeller.push({ x, z, r: r + 0.25, yuksek: true });
}

function yikik(x, z, n) {
  // Yarım keçe duvar, devrik direkler.
  ekle(new THREE.CylinderGeometry(2.5, 2.5, 0.8, 10, 1, true, n, 2.6), 0x6f685c, x, 0.4, z);
  for (let i = 0; i < 6; i++) {
    const a = n + i * 1.05, boy = 1 + ((n + i) % 3) * 0.45;
    ekle(direk(0.05, boy).rotateZ(((i % 3) - 1) * 0.5), AHSAP, x + Math.cos(a) * 2.3, boy * 0.4, z + Math.sin(a) * 2.3);
  }
  for (let i = 0; i < 3; i++)
    ekle(direk(0.05, 2.4).rotateZ(Math.PI / 2).rotateY(n + i * 1.2), AHSAP, x + (i - 1) * 0.5, 0.08 + i * 0.05, z);
  engeller.push({ x, z, r: 2.5, yuksek: false });
}

function agil(cx, cz) {
  const Y = 5; // yarı kenar
  for (const [ax, az, bx, bz] of [[-Y, -Y, Y, -Y], [-Y, Y, Y, Y], [-Y, -Y, -Y, Y], [Y, -Y, Y, -1.2], [Y, 1.2, Y, Y]]) {
    const dx = bx - ax, dz = bz - az, boy = Math.hypot(dx, dz), aci = Math.atan2(-dz, dx);
    for (const y of [0.55, 0.95]) ekle(kutu(boy, 0.08, 0.06).rotateY(aci), AHSAP, cx + (ax + bx) / 2, y, cz + (az + bz) / 2);
    const adim = Math.ceil(boy / 0.5);
    for (let i = 0; i <= adim; i++) {
      const x = cx + ax + (dx * i) / adim, z = cz + az + (dz * i) / adim;
      if (i % 4 === 0 || i === adim) ekle(direk(0.07, 1.15), AHSAP, x, 0.57, z);
      engeller.push({ x, z, r: 0.3, yuksek: false });
    }
  }
}

function demirci(x, z) {
  ekle(kutu(0.5, 0.5, 0.5), AHSAP, x, 0.25, z);               // kütük
  ekle(kutu(0.75, 0.22, 0.3), DEMIR, x, 0.61, z);             // örs
  ekle(new THREE.CylinderGeometry(0.45, 0.65, 0.9, 10), 0x6a5040, x + 1.8, 0.45, z); // ocak
  ekle(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 10), 0xd0551c, x + 1.8, 0.92, z);  // kor
  for (const sx of [-1.3, 2.8]) for (const sz of [-1.6, 1.6]) ekle(direk(0.08, 2.3), AHSAP, x + sx, 1.15, z + sz);
  ekle(kutu(4.5, 0.1, 3.6), 0x6f685c, x + 0.75, 2.33, z);     // gölgelik
  engeller.push({ x, z, r: 0.55, yuksek: false }, { x: x + 1.8, z, r: 0.8, yuksek: false });
}

function tug(x, z) {
  ekle(direk(0.07, 6), AHSAP, x, 3, z);
  ekle(new THREE.SphereGeometry(0.16, 10, 8), 0xd9a520, x, 6.05, z);
  ekle(new THREE.ConeGeometry(0.28, 1.1, 8), 0x161210, x, 5.4, z);
  ekle(new THREE.ConeGeometry(0.2, 0.7, 8), KIZIL, x, 4.6, z);
  engeller.push({ x, z, r: 0.2, yuksek: false });
}

// Her karede alevi titretir.
export function obaKur(sahne) {
  cadir(OTAG[0], OTAG[1], 4, AK);
  tug(OTAG[0] + 5.5, OTAG[1] + 2);
  cadir(KAM[0], KAM[1], 2.5, 0x565049);
  tug(KAM[0] + 3.4, KAM[1]);
  for (const [x, z] of SAGLAM) cadir(x, z, 2.5, KECE);
  YIKIK.forEach(([x, z], i) => yikik(x, z, i * 1.7));
  agil(-34, -7);
  agil(-34, 7);
  demirci(29, 0);

  const [ax, az] = ATES;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    ekle(new THREE.DodecahedronGeometry(0.17), 0x77746c, ax + Math.cos(a) * 0.75, 0.08, az + Math.sin(a) * 0.75);
  }
  for (let i = 0; i < 4; i++) ekle(direk(0.08, 1).rotateZ(1.25).rotateY(i * 1.57), KOYU, ax, 0.17, az);
  engeller.push({ x: ax, z: az, r: 0.95, yuksek: false });

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(yer, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(renk, 3));
  sahne.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide })));

  const alevler = [[0.35, 1, 0xe8641e], [0.2, 0.7, 0xffc24a]].map(([r, boy, hex]) => {
    const m = new THREE.Mesh(new THREE.ConeGeometry(r, boy, 8).translate(0, boy / 2, 0),
      new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.85, depthWrite: false }));
    m.position.set(ax, 0.15, az);
    sahne.add(m);
    return m;
  });
  const isik = new THREE.PointLight(0xff8a30, 12, 14);
  isik.position.set(ax, 1.2, az);
  sahne.add(isik);

  let t = 0;
  return function guncelle(dt) {
    t += dt;
    alevler.forEach((m, i) => { m.scale.y = 1 + Math.sin(t * (9 + i * 4)) * 0.15 + Math.sin(t * 23) * 0.07; });
    isik.intensity = 12 + Math.sin(t * 11) * 2;
  };
}

// Kahramanı yapıların dışında tutar.
export function obaCarpisma(konum) {
  for (const e of engeller) {
    const dx = konum.x - e.x, dz = konum.z - e.z, r = e.r;
    if (Math.abs(dx) >= r || Math.abs(dz) >= r) continue;
    const d = Math.hypot(dx, dz);
    if (d < r && d > 0.001) { konum.x = e.x + (dx / d) * r; konum.z = e.z + (dz / d) * r; }
  }
}

// Bu nokta bir çadırın içinde mi (kamera için).
export function cadirIcinde(x, z) {
  return engeller.some((e) => e.yuksek && Math.hypot(x - e.x, z - e.z) < e.r);
}
