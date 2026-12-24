// bakis.js: omuz arkası takip kamerası (GORSEL G3). Ekranı parmakla ya da fareyle
// sürükleyince kamera karakterin çevresinde döner.
import { yukseklik } from "./arazi.js?v=1";

import { cadirIcinde } from "./oba.js?v=1";

const MESAFE = 3.5;          // m
const BAKILAN = 1.3;         // kameranın baktığı yükseklik (omuz), m
const EN_ALT = -0.2;         // dikey açı sınırları (radyan)
const EN_UST = 1.0;
const HASSASLIK = 0.006;     // piksel başına dönüş (radyan)

export function bakisKur(tuval) {
  let yatay = 0;
  let dikey = Math.asin((1.8 - BAKILAN) / MESAFE); // başlangıçta yükseklik 1,8 m
  let parmak = null, sonX = 0, sonY = 0;

  tuval.addEventListener("pointerdown", (e) => {
    if (parmak !== null || e.button !== 0) return;
    // Dokunmatikte sol yarı hareket çubuğunundur (cubuk.js).
    if (e.pointerType !== "mouse" && e.clientX < window.innerWidth / 2) return;
    parmak = e.pointerId;
    sonX = e.clientX;
    sonY = e.clientY;
    tuval.setPointerCapture(parmak);
  });
  tuval.addEventListener("pointermove", (e) => {
    if (e.pointerId !== parmak) return;
    yatay -= (e.clientX - sonX) * HASSASLIK;
    dikey += (e.clientY - sonY) * HASSASLIK;
    dikey = Math.max(EN_ALT, Math.min(EN_UST, dikey));
    sonX = e.clientX;
    sonY = e.clientY;
  });
  const birak = (e) => { if (e.pointerId === parmak) parmak = null; };
  tuval.addEventListener("pointerup", birak);
  tuval.addEventListener("pointercancel", birak);
  tuval.addEventListener("lostpointercapture", birak);

  return {
    // hareket.js yürüme yönünü buna göre çevirir.
    yatayAci: () => yatay,
    // Her karede çağrılır: kamerayı karakterin arkasına yerleştirir.
    guncelle(kisi, kamera) {
      const p = kisi.position;
      let uzaklik = MESAFE * Math.cos(dikey);
      // Kamera çadırın içine girmez: kahramana doğru yaklaşır.
      while (uzaklik > 0.4 && cadirIcinde(p.x + Math.sin(yatay) * uzaklik, p.z + Math.cos(yatay) * uzaklik)) uzaklik -= 0.2;
      kamera.position.set(
        p.x + Math.sin(yatay) * uzaklik,
        p.y + BAKILAN + MESAFE * Math.sin(dikey),
        p.z + Math.cos(yatay) * uzaklik
      );
      // Kamera yamacın içine girmez.
      kamera.position.y = Math.max(kamera.position.y, yukseklik(kamera.position.x, kamera.position.z) + 0.4);
      kamera.lookAt(p.x, p.y + BAKILAN, p.z);
    },
  };
}
