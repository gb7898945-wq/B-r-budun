// dunya.js: gökyüzü, ışık ve zemin.
import * as THREE from "three";

export function dunyaKur(sahne) {
  const gok = 0x9fbfd9;
  sahne.background = new THREE.Color(gok);
  sahne.fog = new THREE.Fog(gok, 40, 180);

  sahne.add(new THREE.HemisphereLight(0xcfe3f5, 0x6b5a3a, 1.6));
  const gunes = new THREE.DirectionalLight(0xfff0d0, 2);
  gunes.position.set(30, 40, 10);
  sahne.add(gunes);

  // Bozkır zemini: her noktaya hafif farklı ton verilir.
  const geo = new THREE.PlaneGeometry(400, 400, 200, 200);
  geo.rotateX(-Math.PI / 2);
  const renkler = [];
  const renk = new THREE.Color();
  for (let i = 0; i < geo.attributes.position.count; i++) {
    renk.set(0x8a8550).offsetHSL(0, 0, (Math.random() - 0.5) * 0.07);
    renkler.push(renk.r, renk.g, renk.b);
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(renkler, 3));
  const zemin = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
  sahne.add(zemin);
}
