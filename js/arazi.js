// arazi.js: vadinin yüksekliği, dere, patika ve çam ağaçları. 100 x 100 m parçalar hâlinde.
// Koordinat: harita.md (kuzey -z). Sayılar (ö): telefonda denenir.
import * as THREE from "three";

const PARCA = 100, BOLME = 32, GORUS = 3; // m, kare sayısı, kaç parça uzağa kadar
export const SINIR = 3950;                // harita 8 x 8 km
const SU = -1.45;

const karma = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
const yumusak = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
function gurultu(x, z) { // 0..1
  const ix = Math.floor(x), iz = Math.floor(z), tx = x - ix, tz = z - iz;
  const u = tx * tx * (3 - 2 * tx), v = tz * tz * (3 - 2 * tz);
  const a = karma(ix, iz), b = karma(ix + 1, iz), c = karma(ix, iz + 1), d = karma(ix + 1, iz + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

const dereZ = (x) => 300 + 40 * Math.sin(x / 170);
const dereUzakligi = (x, z) => Math.abs(z - dereZ(x));

export function yukseklik(x, z) {
  let h = (gurultu(x / 180, z / 180) - 0.5) * 16 + (gurultu(x / 45, z / 45) - 0.5) * 2.5;
  h += Math.max(0, -z - 200) * 0.12;          // kuzeyde Hangay yamacı
  h += Math.max(0, Math.abs(x) - 600) * 0.06; // vadinin yanları
  h += 35 * Math.exp(-((x + 190) ** 2 + (z - 170) ** 2) / 11000); // güneybatı tepesi
  h *= yumusak(60, 140, Math.hypot(x, z));    // oba düzlüğü
  const d = dereUzakligi(x, z);
  h = -1 + (h + 1) * yumusak(8, 60, d);       // dere düzlüğü
  if (d < 60 && Math.hypot(x, z) < 140) h *= yumusak(60, 140, Math.hypot(x, z));
  return h - (1 - yumusak(3, 8, d)) * 1.1;    // dere yatağı
}

// Patikalar: oba -> toy alanı, oba -> orman.
const YOLLAR = [[[0, 0], [30, 90], [90, 180], [130, 300], [200, 450]],
                [[0, 0], [-50, 35], [-110, 80], [-150, 120]]];
function yolUzakligi(x, z) {
  let en = Infinity;
  for (const yol of YOLLAR) for (let i = 1; i < yol.length; i++) {
    const [ax, az] = yol[i - 1], [bx, bz] = yol[i], dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    en = Math.min(en, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return en;
}

// Gövde ve dal tek geometride: her ağaç parçası tek çizim çağrısı.
function camGeometrisi() {
  const yer = [], normal = [], renk = [];
  const ekle = (geo, hex) => {
    const g = geo.toNonIndexed(), r = new THREE.Color(hex);
    yer.push(...g.attributes.position.array);
    normal.push(...g.attributes.normal.array);
    for (let i = 0; i < g.attributes.position.count; i++) renk.push(r.r, r.g, r.b);
  };
  ekle(new THREE.CylinderGeometry(0.12, 0.22, 2, 6).translate(0, 1, 0), 0x4a3526);
  ekle(new THREE.ConeGeometry(1.7, 3.2, 8).translate(0, 3, 0), 0x2f4a32);
  ekle(new THREE.ConeGeometry(1.3, 2.8, 8).translate(0, 4.5, 0), 0x35523a);
  ekle(new THREE.ConeGeometry(0.85, 2.2, 8).translate(0, 5.9, 0), 0x3a5a40);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(yer, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(renk, 3));
  return geo;
}

const parcalar = new Map(); // "i,j" -> { grup, agaclar }

export function araziKur(sahne) {
  const malzeme = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 });
  const cam = camGeometrisi();
  const OT = new THREE.Color(0x8a8550), KURU = new THREE.Color(0xa89a5c), TOPRAK = new THREE.Color(0x7a5c3e),
        KAYA = new THREE.Color(0x77746c), renk = new THREE.Color(), kukla = new THREE.Object3D();

  function uret(i, j) {
    const x0 = (i + 0.5) * PARCA, z0 = (j + 0.5) * PARCA;
    const geo = new THREE.PlaneGeometry(PARCA, PARCA, BOLME, BOLME).rotateX(-Math.PI / 2);
    const p = geo.attributes.position, renkler = new Float32Array(p.count * 3);
    for (let k = 0; k < p.count; k++) {
      const x = p.getX(k) + x0, z = p.getZ(k) + z0, h = yukseklik(x, z);
      p.setXYZ(k, x, h, z);
      const egim = Math.hypot(yukseklik(x + 2, z) - h, yukseklik(x, z + 2) - h) / 2;
      renk.copy(OT).lerp(KURU, yumusak(0.4, 0.7, gurultu(x / 25, z / 25)));
      renk.lerp(TOPRAK, Math.max(1 - yumusak(1.2, 3.5, yolUzakligi(x, z)), 1 - yumusak(5, 12, dereUzakligi(x, z))));
      renk.lerp(KAYA, Math.max(yumusak(0.25, 0.45, egim), yumusak(90, 200, h)));
      renk.offsetHSL(0, 0, (karma(x, z) - 0.5) * 0.05).toArray(renkler, k * 3);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(renkler, 3));
    geo.computeVertexNormals();
    const grup = new THREE.Group();
    grup.add(new THREE.Mesh(geo, malzeme));

    // Ağaçlar: kuzeye bakan yamaçta ve çam ormanında (-1500, -800).
    const agaclar = [];
    for (let k = 0; k < 90; k++) {
      const x = i * PARCA + karma(i * 17 + k, j) * PARCA, z = j * PARCA + karma(i, j * 31 + k) * PARCA;
      const orman = Math.hypot(x + 1500, z + 800) < 500;
      const kuzeyYamac = yukseklik(x, z + 3) - yukseklik(x, z - 3) > 0.45;
      if (!orman && !(kuzeyYamac && gurultu(x / 60, z / 60) > 0.3)) continue;
      if (Math.hypot(x, z) < 80 || dereUzakligi(x, z) < 12 || yolUzakligi(x, z) < 3) continue;
      agaclar.push({ x, z, boy: 0.7 + karma(x, z) * 0.8 });
    }
    if (agaclar.length) {
      const orman = new THREE.InstancedMesh(cam, malzeme, agaclar.length);
      agaclar.forEach((a, n) => {
        kukla.position.set(a.x, yukseklik(a.x, a.z) - 0.1, a.z);
        kukla.rotation.y = karma(a.z, a.x) * Math.PI * 2;
        kukla.scale.setScalar(a.boy);
        kukla.updateMatrix();
        orman.setMatrixAt(n, kukla.matrix);
      });
      orman.computeBoundingSphere();
      grup.add(orman);
    }
    sahne.add(grup);
    parcalar.set(`${i},${j}`, { i, j, grup, agaclar });
  }

  // Dere suyu: tek şerit.
  const su = new THREE.PlaneGeometry(SINIR * 2, 11, 1600, 1).rotateX(-Math.PI / 2);
  const s = su.attributes.position;
  for (let k = 0; k < s.count; k++) s.setXYZ(k, s.getX(k), SU, s.getZ(k) + dereZ(s.getX(k)));
  sahne.add(new THREE.Mesh(su, new THREE.MeshStandardMaterial({
    color: 0x4f7f95, roughness: 0.25, transparent: true, opacity: 0.8 })));

  let oi = null, oj = null;
  const bekleyen = []; // yakından uzağa
  function guncelle(konum) {
    const i = Math.floor(konum.x / PARCA), j = Math.floor(konum.z / PARCA);
    if (i !== oi || j !== oj) {
      oi = i; oj = j;
      bekleyen.length = 0;
      for (let a = -GORUS; a <= GORUS; a++) for (let b = -GORUS; b <= GORUS; b++)
        if (!parcalar.has(`${i + a},${j + b}`)) bekleyen.push([i + a, j + b]);
      bekleyen.sort((m, n) => Math.hypot(m[0] - i, m[1] - j) - Math.hypot(n[0] - i, n[1] - j));
      for (const [anahtar, q] of parcalar) {
        if (Math.abs(q.i - i) <= GORUS && Math.abs(q.j - j) <= GORUS) continue;
        sahne.remove(q.grup);
        q.grup.children[0].geometry.dispose();
        if (q.grup.children[1]) q.grup.children[1].dispose();
        parcalar.delete(anahtar);
      }
    }
    if (bekleyen.length) uret(...bekleyen.shift()); // karede bir parça: oyun donmaz
  }
  guncelle({ x: 0, z: 0 });
  while (bekleyen.length > 40) uret(...bekleyen.shift()); // en yakın parçalar baştan hazır

  return guncelle;
}

// Kahramanı yere oturtur, ağaç gövdesinden ve harita kenarından geçirmez.
export function yereOturt(konum) {
  konum.x = Math.max(-SINIR, Math.min(SINIR, konum.x));
  konum.z = Math.max(-SINIR, Math.min(SINIR, konum.z));
  const q = parcalar.get(`${Math.floor(konum.x / PARCA)},${Math.floor(konum.z / PARCA)}`);
  if (q) for (const a of q.agaclar) {
    const dx = konum.x - a.x, dz = konum.z - a.z, d = Math.hypot(dx, dz), r = 0.25 * a.boy + 0.25;
    if (d < r && d > 0.001) { konum.x = a.x + (dx / d) * r; konum.z = a.z + (dz / d) * r; }
  }
  konum.y = yukseklik(konum.x, konum.z);
}
