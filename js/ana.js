// ana.js: sahneyi kurar ve her karede çizer.
import * as THREE from "three";
import { dunyaKur } from "./dunya.js?v=1";
import { fpsKur } from "./fps.js?v=1";
import { karakterKur } from "./kisi/karakter.js?v=1";
import { hareketKur } from "./hareket.js?v=4";
import { cubukKur } from "./cubuk.js?v=2";
import { bakisKur } from "./bakis.js?v=2";

const cizici = new THREE.WebGLRenderer({ antialias: true });
document.body.appendChild(cizici.domElement);

const sahne = new THREE.Scene();
dunyaKur(sahne);
const kahraman = karakterKur();
sahne.add(kahraman);

const kamera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);

function boyutla() {
  cizici.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  cizici.setSize(window.innerWidth, window.innerHeight);
  kamera.aspect = window.innerWidth / window.innerHeight;
  // Dik tutulan telefonda görüş çok daralmasın: yatay açı en az 45°, dikey en fazla 80°.
  const gerekli = 2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(THREE.MathUtils.degToRad(22.5)) / kamera.aspect));
  kamera.fov = Math.min(80, Math.max(60, gerekli));
  kamera.updateProjectionMatrix();
}
window.addEventListener("resize", boyutla);
boyutla();

const olc = fpsKur(document.getElementById("bilgi"));
const hareketGuncelle = hareketKur();
const bakis = bakisKur(cizici.domElement);
cubukKur(cizici.domElement);
const saat = new THREE.Clock();

cizici.setAnimationLoop(() => {
  const dt = Math.min(saat.getDelta(), 0.1); // sekme olursa büyük sıçramayı sınırlar
  hareketGuncelle(kahraman, bakis.yatayAci(), dt);
  bakis.guncelle(kahraman, kamera);
  cizici.render(sahne, kamera);
  olc();
});
