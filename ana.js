// ana.js: sahneyi kurar ve her karede çizer.
import * as THREE from "three";
import { dunyaKur } from "./dunya.js?v=1";
import { fpsKur } from "./fps.js?v=1";
import { karakterKur } from "./kisi/karakter.js?v=1";

const cizici = new THREE.WebGLRenderer({ antialias: true });
cizici.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(cizici.domElement);

const sahne = new THREE.Scene();
dunyaKur(sahne);
sahne.add(karakterKur());

const kamera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
kamera.position.set(1.2, 2, 3.8);
kamera.lookAt(0, 0.95, 0);

function boyutla() {
  cizici.setSize(window.innerWidth, window.innerHeight);
  kamera.aspect = window.innerWidth / window.innerHeight;
  kamera.updateProjectionMatrix();
}
window.addEventListener("resize", boyutla);
boyutla();

const olc = fpsKur(document.getElementById("bilgi"));
cizici.setAnimationLoop(() => {
  cizici.render(sahne, kamera);
  olc();
});
