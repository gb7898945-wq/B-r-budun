// dunya.js: gökyüzü, ışık ve sis (zemin: arazi.js).
import * as THREE from "three";

export function dunyaKur(sahne) {
  const gok = 0x9fbfd9;
  sahne.background = new THREE.Color(gok);
  sahne.fog = new THREE.Fog(gok, 80, 320);

  const ortam = new THREE.HemisphereLight(0xcfe3f5, 0x6b5a3a, 1.6);
  sahne.add(ortam);
  const gunes = new THREE.DirectionalLight(0xfff0d0, 2);
  gunes.position.set(30, 40, 10);
  sahne.add(gunes);
  return { gunes, ortam };

}
