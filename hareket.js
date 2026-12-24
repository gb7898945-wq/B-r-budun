// hareket.js: klavye ile yürüme ve koşma. Karakteri ve kamerayı birlikte taşır.
// Sayılar MEKANIK.md M1'den: yürüme 1,6 m/sn, koşma 5 m/sn, yumuşak hızlanma.
import * as THREE from "three";

const YURUME = 1.6;
const KOSMA = 5;
const HIZLANMA = 8; // hız ne kadar çabuk değişir, yumuşaklık için

export function hareketKur() {
  const tus = Object.create(null);
  window.addEventListener("keydown", (e) => { tus[e.code] = true; });
  window.addEventListener("keyup", (e) => { tus[e.code] = false; });

  const yon = new THREE.Vector3();
  const hiz = new THREE.Vector3();
  const eskiKonum = new THREE.Vector3();
  const fark = new THREE.Vector3();

  // Her karede çağrılır: kisi = karakter grubu, kamera = THREE kamerası, dt = geçen süre (sn).
  return function guncelle(kisi, kamera, dt) {
    yon.set(0, 0, 0);
    if (tus.KeyW || tus.ArrowUp) yon.z -= 1;
    if (tus.KeyS || tus.ArrowDown) yon.z += 1;
    if (tus.KeyA || tus.ArrowLeft) yon.x -= 1;
    if (tus.KeyD || tus.ArrowRight) yon.x += 1;

    const girdiVar = yon.lengthSq() > 0;
    if (girdiVar) yon.normalize();

    const kosuyor = tus.ShiftLeft || tus.ShiftRight;
    const hedefHiz = girdiVar ? (kosuyor ? KOSMA : YURUME) : 0;
    const hedef = yon.clone().multiplyScalar(hedefHiz);
    hiz.lerp(hedef, Math.min(1, HIZLANMA * dt));

    if (hiz.lengthSq() < 0.0001) return;

    eskiKonum.copy(kisi.position);
    kisi.position.addScaledVector(hiz, dt);

    if (girdiVar) {
      // Karakter yüzü varsayılan olarak -z yönüne bakar (bkz. karakter.js).
      kisi.rotation.y = Math.atan2(-yon.x, -yon.z);
    }

    // Kamera, karakterle aynı miktarda kayar; dönme 1.2.3'te eklenecek.
    fark.copy(kisi.position).sub(eskiKonum);
    kamera.position.add(fark);
  };
}
