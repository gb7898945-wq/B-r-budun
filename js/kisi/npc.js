// npc.js: obadaki kişiler. Yer, görünüş, yakınlık, yüzünü dönme ve içinden geçmeyi önleme.
import * as THREE from "three";
import { karakterKur } from "./karakter.js?v=2";

const KONUSMA_UZAKLIGI = 2.5; // m
const GOVDE = 0.6;            // iki kişi arasındaki en az uzaklık, m
const GORUNME = 60;           // m, uzaktaki kişi çizilmez

// kimlik, [x, z], [baktığı x, z], kaftan, kuşak, boy
const KISILER = [
  ["ay_katun",  [1.5, -5],   [0, 0],     0x7d2b25, 0xc29a45, 1],
  ["kam_ana",   [2, -32],    [0, -16],   0xd8d2c0, 0x4a90c8, 0.95],
  ["bugra_alp", [4, 27],     [0, 45],    0x2b2a2c, 0x8c2a20, 1.07],
  ["temir",     [28, 1.2],   [29, 0],    0x5a4030, 0x222222, 1.04],
  ["selen",     [-14, 26],   [0, 10],    0x4f5a35, 0x7a5c3e, 0.97],
  ["tonga",     [-27, 0],    [0, 0],     0x8a6a3a, 0x8c2a20, 0.68],
];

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
  bugra_alp(k) { // demir başlık
    ek(k, new THREE.ConeGeometry(0.15, 0.24, 10), 0x6a6c70, 0, 1.73, 0);
  },
  temir(k) { // deri önlük
    ek(k, new THREE.BoxGeometry(0.32, 0.6, 0.04), 0x2e1f14, 0, 0.82, -0.28);
  },
  selen(k) { // sırtta yay ve okluk
    ek(k, new THREE.TorusGeometry(0.42, 0.02, 5, 16, Math.PI), 0x6b4a2c, 0, 1.15, 0.25).rotation.z = 2.1;
    ek(k, new THREE.CylinderGeometry(0.07, 0.06, 0.55, 8), 0x4a3322, 0.12, 1.2, 0.27).rotation.z = -0.5;
  },
};

export function npcKur(sahne) {
  const liste = KISILER.map(([kimlik, [x, z], [bx, bz], kaftan, kusak, boy]) => {
    const govde = karakterKur({ kaftan, kusak });
    ESYA[kimlik]?.(govde);
    govde.position.set(x, 0, z);
    govde.scale.setScalar(boy);
    const durus = Math.atan2(x - bx, z - bz);
    govde.rotation.y = durus;
    sahne.add(govde);
    return { kimlik, govde, durus };
  });

  // Her karede çağrılır; yakındaki en yakın kişinin kimliğini döndürür.
  return function guncelle(kahraman, konusuyor) {
    let yakin = null, enAz = KONUSMA_UZAKLIGI;
    for (const k of liste) {
      const p = k.govde.position;
      const dx = kahraman.position.x - p.x, dz = kahraman.position.z - p.z;
      const uzaklik = Math.hypot(dx, dz);
      k.govde.visible = uzaklik < GORUNME;
      if (uzaklik < GOVDE && uzaklik > 0.001) {
        kahraman.position.x = p.x + (dx / uzaklik) * GOVDE;
        kahraman.position.z = p.z + (dz / uzaklik) * GOVDE;
      }
      if (uzaklik < enAz) { enAz = uzaklik; yakin = k; }
    }
    for (const k of liste) {
      k.govde.rotation.y = konusuyor && k === yakin
        ? Math.atan2(k.govde.position.x - kahraman.position.x, k.govde.position.z - kahraman.position.z)
        : k.durus;
    }
    return yakin ? yakin.kimlik : null;
  };
}
