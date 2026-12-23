// ana.js: sahneyi kurar ve her karede çizer.
import * as THREE from "three";

const cizici = new THREE.WebGLRenderer({ antialias: true });
cizici.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(cizici.domElement);

const sahne = new THREE.Scene();
sahne.background = new THREE.Color(0x1c2a3a);

const kamera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);

function boyutla() {
  cizici.setSize(window.innerWidth, window.innerHeight);
  kamera.aspect = window.innerWidth / window.innerHeight;
  kamera.updateProjectionMatrix();
}
window.addEventListener("resize", boyutla);
boyutla();

cizici.setAnimationLoop(() => cizici.render(sahne, kamera));

document.getElementById("bilgi").textContent = "Bör Budun çalışıyor";
