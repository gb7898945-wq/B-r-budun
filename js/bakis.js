// bakis.js: omuz arkası takip kamerası (GORSEL G3). Ekranı parmakla ya da fareyle
// sürükleyince kamera karakterin çevresinde döner.
import { yukseklik } from "./arazi.js?v=1";

import { cadirIcinde } from "./oba.js?v=1";
import { cubukAlani } from "./girdi.js?v=3";

const MESAFE = 3.5;          // m
const BAKILAN = 1.3;         // kameranın baktığı yükseklik (omuz), m
const EN_ALT = -0.2;         // dikey açı sınırları (radyan)
const EN_UST = 1.0;
const YAKIN = 0.75;          // "Yakın" düğmesinin uzaklığı, m
const EN_YAKIN = 0.45;       // iki parmakla yakınlaştırma sınırları, m
const EN_UZAK = 10;
const YUZ = 1.62;            // yüz yüksekliği, m
const HASSASLIK = 0.006;     // piksel başına dönüş (radyan)

export function bakisKur(tuval) {
  let yatay = 0;
  let dikey = Math.asin((1.8 - BAKILAN) / MESAFE); // başlangıçta yükseklik 1,8 m
  
  // Bir parmak çevirir, iki parmak yakınlaştırır. Sol alt köşe hareket çubuğunundur (cubuk.js).
  let mesafe = MESAFE, aralik = 0;
  const parmaklar = new Map(); // parmak no -> son konum
  const acikligi = () => {
    const [a, c] = [...parmaklar.values()];
    return Math.hypot(a.x - c.x, a.y - c.y);
  };
  const sinirla = (m) => Math.max(EN_YAKIN, Math.min(EN_UZAK, m));

  // "Yakın" düğmesi: kamera yüzün önüne gelir.
  let oneGec = false, oncekiYatay = null;
  const dugme = document.createElement("button");
  dugme.style.cssText = `position:fixed;z-index:6;border:none;border-radius:10px;padding:10px 16px;
    right:max(12px, env(safe-area-inset-right));top:calc(64px + env(safe-area-inset-top));
    background:rgba(255,220,150,0.85);color:#2b2410;font:bold 16px Georgia, serif`;
  const etiketle = () => { dugme.textContent = mesafe < 1.5 ? "Uzak" : "Yakın"; };
  dugme.addEventListener("click", () => {
    if (mesafe < 1.5) {
      mesafe = MESAFE;
      if (oncekiYatay !== null) yatay = oncekiYatay;
      oncekiYatay = null;
    } else {
      mesafe = YAKIN;
      oneGec = true;
    }
    etiketle();
  });
  etiketle();
  document.body.appendChild(dugme);

  tuval.addEventListener("pointerdown", (e) => {
    if (parmaklar.size >= 2 || e.button !== 0) return;
    if (e.pointerType !== "mouse" && cubukAlani(e.clientX, e.clientY)) return;
    parmaklar.set(e.pointerId, { x: e.clientX, y: e.clientY });
    tuval.setPointerCapture(e.pointerId);
    if (parmaklar.size === 2) aralik = acikligi();
  });
  tuval.addEventListener("pointermove", (e) => {
    const son = parmaklar.get(e.pointerId);
    if (!son) return;
    const dx = e.clientX - son.x, dy = e.clientY - son.y;
    son.x = e.clientX;
    son.y = e.clientY;
    if (parmaklar.size === 2) {
      const yeni = acikligi();
      if (yeni > 10 && aralik > 10) mesafe = sinirla(mesafe * aralik / yeni);
      aralik = yeni;
      etiketle();
      return;
    }
    yatay -= dx * HASSASLIK;
    dikey = Math.max(EN_ALT, Math.min(EN_UST, dikey + dy * HASSASLIK));
  });
  const birak = (e) => parmaklar.delete(e.pointerId);
  tuval.addEventListener("pointerup", birak);
  tuval.addEventListener("pointercancel", birak);
  tuval.addEventListener("lostpointercapture", birak);
  // Bilgisayarda fare tekerleği de yakınlaştırır.
  tuval.addEventListener("wheel", (e) => {
    mesafe = sinirla(mesafe * Math.exp(e.deltaY * 0.001));
    etiketle();
  }, { passive: true });

  return {
    // hareket.js yürüme yönünü buna göre çevirir.
    yatayAci: () => yatay,
    // Her karede çağrılır: kamerayı karakterin arkasına yerleştirir.
    guncelle(kisi, kamera) {
      const p = kisi.position;
      if (oneGec) {
        oncekiYatay = yatay;
        yatay = kisi.rotation.y + Math.PI;
        oneGec = false;
      }
      // Yaklaştıkça bakış omuzdan yüze kayar.
      const hedef = YUZ + (BAKILAN - YUZ) * Math.max(0, Math.min(1, (mesafe - YAKIN) / (MESAFE - YAKIN)));
      let uzaklik = mesafe * Math.cos(dikey);
      // Kamera çadırın içine girmez: kahramana doğru yaklaşır.
      while (uzaklik > 0.4 && cadirIcinde(p.x + Math.sin(yatay) * uzaklik, p.z + Math.cos(yatay) * uzaklik)) uzaklik -= 0.2;
      kamera.position.set(
        p.x + Math.sin(yatay) * uzaklik,
        p.y + hedef + mesafe * Math.sin(dikey),
        p.z + Math.cos(yatay) * uzaklik
      );
      // Kamera yamacın içine girmez.
      kamera.position.y = Math.max(kamera.position.y, yukseklik(kamera.position.x, kamera.position.z) + 0.4);
      kamera.lookAt(p.x, p.y + hedef, p.z);
    },
  };
}
