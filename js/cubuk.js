// cubuk.js: sol parmak hareket çubuğu. Ekranın sol yarısına dokunulan yerde açılır.
// Sonucu girdi.js'deki "cubuk" değerine yazar (x: sağ +, y: geri +; -1..1).
import { cubuk, cubukAlani } from "./girdi.js?v=3";

let yaricap = 60; // piksel, ekrana göre ayarlanır

function daire(boyut, renk) {
  const d = document.createElement("div");
  d.style.cssText = `position:fixed;width:${boyut}px;height:${boyut}px;border-radius:50%;
    background:${renk};transform:translate(-50%,-50%);pointer-events:none;z-index:5`;
  document.body.appendChild(d);
  return d;
}

// Çentik ve alt çizgi gibi kapalı kenarların genişliği (piksel).
function kenarPayi() {
  const olcer = document.createElement("div");
  olcer.style.cssText = "position:fixed;visibility:hidden;padding:0 0 env(safe-area-inset-bottom) env(safe-area-inset-left)";
  document.body.appendChild(olcer);
  const s = getComputedStyle(olcer);
  const pay = { sol: parseFloat(s.paddingLeft) || 0, alt: parseFloat(s.paddingBottom) || 0 };
  olcer.remove();
  return pay;
}

export function cubukKur(tuval) {
  const taban = daire(yaricap * 2, "rgba(255,255,255,0.2)");
  const topuz = daire(56, "rgba(255,255,255,0.45)");
  let parmak = null, merkezX = 0, merkezY = 0, genislik = window.innerWidth;

  const koy = (oge, x, y) => { oge.style.left = `${x}px`; oge.style.top = `${y}px`; };

  // Boşta: sol altta soluk durur.
  function sifirla() {
    parmak = null;
    cubuk.x = cubuk.y = 0;
    genislik = window.innerWidth;
    yaricap = Math.max(45, Math.min(70, Math.min(window.innerWidth, window.innerHeight) * 0.15));
    taban.style.width = taban.style.height = `${yaricap * 2}px`;
    topuz.style.width = topuz.style.height = `${yaricap * 0.9}px`;
    const pay = kenarPayi();
    merkezX = pay.sol + 30 + yaricap;
    merkezY = window.innerHeight - pay.alt - 30 - yaricap;
    koy(taban, merkezX, merkezY);
    koy(topuz, merkezX, merkezY);
  }

  tuval.addEventListener("pointerdown", (e) => {
    if (parmak !== null || e.pointerType === "mouse" || !cubukAlani(e.clientX, e.clientY)) return;
    parmak = e.pointerId;
    merkezX = e.clientX;
    merkezY = e.clientY;
    koy(taban, merkezX, merkezY);
    koy(topuz, merkezX, merkezY);
    tuval.setPointerCapture(parmak);
  });
  tuval.addEventListener("pointermove", (e) => {
    if (e.pointerId !== parmak) return;
    let x = (e.clientX - merkezX) / yaricap;
    let y = (e.clientY - merkezY) / yaricap;
    const boy = Math.hypot(x, y);
    if (boy > 1) { x /= boy; y /= boy; }
    cubuk.x = x;
    cubuk.y = y;
    koy(topuz, merkezX + x * yaricap, merkezY + y * yaricap);
  });
  const birak = (e) => { if (e.pointerId === parmak) sifirla(); };
  tuval.addEventListener("pointerup", birak);
  tuval.addEventListener("pointercancel", birak);
  tuval.addEventListener("lostpointercapture", birak);
  // Adres çubuğu açılıp kapanınca yürüyüş kesilmesin; yalnız ekran dönünce ya da boştayken yerleş.
  window.addEventListener("resize", () => {
    if (parmak === null || window.innerWidth !== genislik) sifirla();
  });
  sifirla();
}
