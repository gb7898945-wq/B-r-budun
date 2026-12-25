// hareket.js: yürüme ve koşma. Yön, kameranın baktığı tarafa göredir.
// Sayılar MEKANIK.md M1'den: yürüme 1,6 m/sn, koşma 5 m/sn, yumuşak hızlanma.
// Girdiyi girdi.js'den okur (klavye ya da hareket çubuğu).
import * as THREE from "three";
import { tus, cubuk } from "./girdi.js?v=3";

const YURUME = 1.6;
const KOSMA = 5;
const OLU_BOLGE = 0.15; // çubukta bundan küçük itme sayılmaz
const KOSMA_ITME = 0.9;  // çubuk sona kadar itilince koşulur
const HIZLANMA = 8; // hız ne kadar çabuk değişir, yumuşaklık için

export function hareketKur() {
  const yon = new THREE.Vector3();
  const hiz = new THREE.Vector3();
  const hedef = new THREE.Vector3();
  const yukari = new THREE.Vector3(0, 1, 0);

  // Her karede çağrılır: kisi = karakter grubu, kameraAcisi = yatay açı, dt = geçen süre (sn).
  return function guncelle(kisi, kameraAcisi, dt) {
    yon.set(0, 0, 0);
    if (tus.KeyW || tus.ArrowUp) yon.z -= 1;
    if (tus.KeyS || tus.ArrowDown) yon.z += 1;
    if (tus.KeyA || tus.ArrowLeft) yon.x -= 1;
    if (tus.KeyD || tus.ArrowRight) yon.x += 1;

    const itme = Math.hypot(cubuk.x, cubuk.y);
    if (itme > OLU_BOLGE) yon.set(cubuk.x, 0, cubuk.y); // çubuk klavyeden önce gelir

    const girdiVar = yon.lengthSq() > 0;
    if (girdiVar) yon.normalize().applyAxisAngle(yukari, kameraAcisi);

    const kosuyor = tus.ShiftLeft || tus.ShiftRight || itme >= KOSMA_ITME;
    const hedefHiz = girdiVar ? (kosuyor ? KOSMA : YURUME) : 0;
    hedef.copy(yon).multiplyScalar(hedefHiz);
    hiz.lerp(hedef, Math.min(1, HIZLANMA * dt));

    if (hiz.lengthSq() < 0.0001) return;

    kisi.position.addScaledVector(hiz, dt);

    if (girdiVar) {
      // Karakter yüzü varsayılan olarak -z yönüne bakar (bkz. karakter.js).
      kisi.rotation.y = Math.atan2(-yon.x, -yon.z);
    }
  };
}
