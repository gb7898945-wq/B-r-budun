// npc.js: obadaki kişiler. Yer, görünüş, yakınlık, yüzünü dönme ve içinden geçmeyi önleme.
import * as THREE from "three";
import { karakterKur, canlandir } from "./karakter.js?v=3";
import { obaCarpisma } from "../oba.js?v=1";

const KONUSMA_UZAKLIGI = 2.5; // m
const GOVDE = 0.6;            // iki kişi arasındaki en az uzaklık, m
const GORUNME = 60;           // m, uzaktaki kişi çizilmez

// kimlik, [x, z], [baktığı x, z], kaftan, kuşak, boy, görünüş
const KISILER = [
  ["ay_katun",  [1.5, -5],   [0, 0],     0x7d2b25, 0xc29a45, 1,    { kadin: true, baslik: "hotoz" }],
  ["kam_ana",   [2, -32],    [0, -16],   0xd8d2c0, 0x4a90c8, 0.95, { kadin: true, sac: 0xa8a49c }],
  ["bugra_alp", [4, 27],     [0, 45],    0x2b2a2c, 0x8c2a20, 1.07, { sakal: true, zirh: true, baslik: "demir" }],
  ["temir",     [28, 1.2],   [29, 0],    0x5a4030, 0x222222, 1.04, { sakal: true }],
  ["selen",     [-14, 26],   [0, 10],    0x4f5a35, 0x7a5c3e, 0.97, { kadin: true }],
  ["tonga",     [-27, 0],    [0, 0],     0x8a6a3a, 0x8c2a20, 0.68, {}],
];
// Çocukta bıyık olmaz: kadın seçeneği uzun etek getirdiği için ayrı bayrak.
KISILER[5][6] = { cocuk: true };

// Günlük düzen: [saat, x, z, baktığı x, baktığı z]. Son alan "ev" ise kapıya varınca çadıra girer.
const DUZEN = {
  ay_katun: [[6, 1.5, -5, 0, 0], [11, 7, -11, 0, -16], [15, 1.5, -5, 0, 0], [21, 4.6, -16, 0, -16, "ev"]],
  kam_ana:  [[5, 2, -32, 0, -16], [11, 3, -7, 0, 0], [16, 2, -32, 0, -16], [22, 2.9, -36, 0, -36, "ev"]],
  temir:    [[7, 28, 1.2, 29, 0], [12, 19, 3, 0, 0], [14, 28, 1.2, 29, 0], [20, 27, 9, 24, 9, "ev"]],
  selen:    [[5, -14, 26, 0, 10], [10, -28, 29, -40, 40], [16, -5, 30, 0, 30], [22, -15, 18, -18, 18, "ev"]],
  tonga:    [[8, -27, 0, 0, 0], [11, -12, 6, 0, 0], [14, -28, 23, -40, 30], [17, -27, 0, -34, 0], [20, -21, 9, -24, 9, "ev"]],
  bugra_alp: [[6, 4, 27, 0, 45], [13, 10, 0, 0, 0], [16, 4, 27, 0, 45]],
};
const NOBET = [[12, 44], [-12, 44], [-30, 26], [-10, 8], [12, 8]]; // Buğra'nın gece turu (21.00 - 06.00)

// Şu saatte geçerli olan satır; günün ilk satırından önce dünkü son satır sürer.
function satir(liste, saat) {
  let s = liste[liste.length - 1];
  for (const x of liste) if (x[0] <= saat) s = x;
  return s;
}

function ek(kisi, geo, renk, x, y, z) {
  const p = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: renk, roughness: 0.95 }));
  p.position.set(x, y, z);
  kisi.add(p);
  return p;
}

// Kişiyi uzaktan tanıtan küçük eşyalar.
const ESYA = {
  kam_ana(k) { // asa ve tüylü başlık
    ek(k, new THREE.CylinderGeometry(0.025, 0.025, 1.7, 6), 0x4a3322, 0.42, 0.85, -0.05);
    for (const x of [-0.07, 0, 0.07]) ek(k, new THREE.ConeGeometry(0.03, 0.28, 6), 0x2a211a, x, 1.84, 0);
  },
  temir(k) { // deri önlük
    ek(k, new THREE.BoxGeometry(0.32, 0.6, 0.04), 0x2e1f14, 0, 0.8, -0.215);
  },
  selen(k) { // sırtta yay ve okluk
    ek(k, new THREE.TorusGeometry(0.42, 0.02, 5, 16, Math.PI), 0x6b4a2c, 0, 1.15, 0.21).rotation.z = 2.1;
    ek(k, new THREE.CylinderGeometry(0.07, 0.06, 0.55, 8), 0x4a3322, 0.12, 1.2, 0.23).rotation.z = -0.5;
  },
};

export function npcKur(sahne) {
  const liste = KISILER.map(([kimlik, [x, z], [bx, bz], kaftan, kusak, boy, gorunus]) => {
    const govde = karakterKur({ kaftan, kusak, ...gorunus });
    ESYA[kimlik]?.(govde);
    govde.position.set(x, 0, z);
    govde.scale.setScalar(boy);
    const durus = Math.atan2(x - bx, z - bz);
    govde.rotation.y = durus;
    sahne.add(govde);
    return { kimlik, govde, durus, icerde: false, tur: 0 };
  });

  let ilkKare = true;

  // Hedefe doğru bir adım; yürünen hızı döndürür.
  function yuru(k, hx, hz, hiz, dt) {
    const p = k.govde.position;
    const dx = hx - p.x, dz = hz - p.z, d = Math.hypot(dx, dz);
    if (d < 0.25 || dt === 0) return 0;
    const adim = Math.min(d, hiz * dt), ox = p.x, oz = p.z;
    p.x += (dx / d) * adim;
    p.z += (dz / d) * adim;
    obaCarpisma(p);
    if (Math.hypot(p.x - ox, p.z - oz) < adim * 0.6) { // engele dayandı: yanından dolan
      p.x += (-dz / d) * adim;
      p.z += (dx / d) * adim;
      obaCarpisma(p);
    }
    k.govde.rotation.y = Math.atan2(ox - p.x, oz - p.z);
    return 1.3; // bacak hareketi yürüme temposunda
  }

  // Her karede çağrılır; yakındaki en yakın kişinin kimliğini döndürür.
  return function guncelle(kahraman, konusan, saat, hizli, dt) {
    let yakin = null, enAz = KONUSMA_UZAKLIGI;
    for (const k of liste) {
      const p = k.govde.position;
      const nobet = k.kimlik === "bugra_alp" && (saat >= 21 || saat < 6);
      let [, hx, hz, bx, bz, ev] = satir(DUZEN[k.kimlik], saat);
      if (nobet) [hx, hz] = NOBET[k.tur];
      if (ilkKare) p.set(hx, 0, hz);
      if (!ev) k.icerde = false; // sabah çadırdan çıkar

      const dur = konusan && k === k.sonYakin;
      let hiz = 0;
      if (!dur && !k.icerde) hiz = yuru(k, hx, hz, hizli ? 10 : 1.3, dt);
      const vardi = Math.hypot(hx - p.x, hz - p.z) < 0.6;
      if (vardi && ev) k.icerde = true;
      if (vardi && nobet) k.tur = (k.tur + 1) % NOBET.length;

      const dx = kahraman.position.x - p.x, dz = kahraman.position.z - p.z;
      const uzaklik = Math.hypot(dx, dz);
      if (dur) k.govde.rotation.y = Math.atan2(-dx, -dz);
      else if (!hiz && !nobet) k.govde.rotation.y = Math.atan2(p.x - bx, p.z - bz);
      k.govde.visible = !k.icerde && uzaklik < GORUNME;
      if (k.govde.visible) canlandir(k.govde, hiz, dt);
      if (k.icerde) continue;
      if (uzaklik < GOVDE && uzaklik > 0.001) {
        kahraman.position.x = p.x + (dx / uzaklik) * GOVDE;
        kahraman.position.z = p.z + (dz / uzaklik) * GOVDE;
      }
      if (uzaklik < enAz) { enAz = uzaklik; yakin = k; }
    }
    ilkKare = false;
    if (!konusan) for (const k of liste) k.sonYakin = yakin;
    return yakin ? yakin.kimlik : null;
  };
}
