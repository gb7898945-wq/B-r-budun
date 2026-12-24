// karakter.js: basit şekillerden kahraman. Boy 1,70 m, ayakları y = 0'da, yüzü -z yönüne bakar.
import * as THREE from "three";

const mat = (renk) => new THREE.MeshStandardMaterial({ color: renk, roughness: 0.95 });

function parca(ust, geo, malzeme, x, y, z) {
  const p = new THREE.Mesh(geo, malzeme);
  p.position.set(x, y, z);
  ust.add(p);
  return p;
}

// renk verilirse kaftan ve kuşak rengi değişir (obadaki kişiler için).
export function karakterKur(renk = {}) {
  const kisi = new THREE.Group();
  const ten = mat(0xb9845c), kece = mat(renk.kaftan ?? 0x6e6250), deri = mat(0x4a3322),
        sac = mat(0x1e1712), kusak = mat(renk.kusak ?? 0x7a2a22);

  // Bacaklar ve kollar, yürüyüşte dönebilsin diye kalçadan ve omuzdan asılır.
  const uzuv = (x, y, boy, kalinlik, malzeme, ucMalzeme) => {
    const eklem = new THREE.Group();
    eklem.position.set(x, y, 0);
    parca(eklem, new THREE.CylinderGeometry(kalinlik, kalinlik * 0.8, boy, 8), malzeme, 0, -boy / 2, 0);
    parca(eklem, new THREE.BoxGeometry(kalinlik * 1.9, 0.1, kalinlik * 2), ucMalzeme, 0, -boy - 0.03, 0);
    kisi.add(eklem);
    return eklem;
  };

  const solBacak = uzuv(-0.12, 0.88, 0.8, 0.085, deri, deri);
  const sagBacak = uzuv(0.12, 0.88, 0.8, 0.085, deri, deri);
  solBacak.children[1].position.z = sagBacak.children[1].position.z = -0.05; // çizme burnu önde
  const solKol = uzuv(-0.3, 1.42, 0.58, 0.06, kece, ten);
  const sagKol = uzuv(0.3, 1.42, 0.58, 0.06, kece, ten);
  solKol.rotation.z = -0.08;
  sagKol.rotation.z = 0.08;

  // Gövde: dize doğru açılan keçe kaftan ve kuşak.
  parca(kisi, new THREE.CylinderGeometry(0.23, 0.2, 0.55, 10), kece, 0, 1.2, 0);
  parca(kisi, new THREE.CylinderGeometry(0.2, 0.29, 0.34, 10), kece, 0, 0.8, 0);
  parca(kisi, new THREE.CylinderGeometry(0.215, 0.215, 0.09, 10), kusak, 0, 0.96, 0);

  // Baş, saç (arkada uzun) ve börk.
  parca(kisi, new THREE.SphereGeometry(0.125, 14, 10), ten, 0, 1.56, 0);
  parca(kisi, new THREE.BoxGeometry(0.2, 0.24, 0.08), sac, 0, 1.49, 0.11);
  parca(kisi, new THREE.ConeGeometry(0.14, 0.15, 12), deri, 0, 1.685, 0);

  // Ayağın altında yumuşak temas gölgesi.
  const golge = parca(kisi, new THREE.CircleGeometry(0.36, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false }),
    0, 0.01, 0);
  golge.rotation.x = -Math.PI / 2;

  kisi.userData = { solBacak, sagBacak, solKol, sagKol };
  return kisi;
}
