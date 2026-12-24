// cubuk.js: sol parmak hareket çubuğu. Ekranın sol yarısına dokunulan yerde açılır.
// Sonucu girdi.js'deki "cubuk" değerine yazar (x: sağ +, y: geri +; -1..1).
import { cubuk } from "./girdi.js?v=2";

const YARICAP = 60; // piksel

function daire(boyut, renk) {
  const d = document.createElement("div");
  d.style.cssText = `position:fixed;width:${boyut}px;height:${boyut}px;border-radius:50%;
    background:${renk};transform:translate(-50%,-50%);pointer-events:none;z-index:5`;
  document.body.appendChild(d);
  return d;
}

export function cubukKur(tuval) {
  const taban = daire(YARICAP * 2, "rgba(255,255,255,0.2)");
  const topuz = daire(56, "rgba(255,255,255,0.45)");
  let parmak = null, merkezX = 0, merkezY = 0;

  const koy = (oge, x, y) => { oge.style.left = `${x}px`; oge.style.top = `${y}px`; };

  // Boşta: sol altta soluk durur.
  function sifirla() {
    parmak = null;
    cubuk.x = cubuk.y = 0;
    merkezX = 40 + YARICAP;
    merkezY = window.innerHeight - 40 - YARICAP;
    koy(taban, merkezX, merkezY);
    koy(topuz, merkezX, merkezY);
  }

  tuval.addEventListener("pointerdown", (e) => {
    if (parmak !== null || e.pointerType === "mouse" || e.clientX >= window.innerWidth / 2) return;
    parmak = e.pointerId;
    merkezX = e.clientX;
    merkezY = e.clientY;
    koy(taban, merkezX, merkezY);
    koy(topuz, merkezX, merkezY);
    tuval.setPointerCapture(parmak);
  });
  tuval.addEventListener("pointermove", (e) => {
    if (e.pointerId !== parmak) return;
    let x = (e.clientX - merkezX) / YARICAP;
    let y = (e.clientY - merkezY) / YARICAP;
    const boy = Math.hypot(x, y);
    if (boy > 1) { x /= boy; y /= boy; }
    cubuk.x = x;
    cubuk.y = y;
    koy(topuz, merkezX + x * YARICAP, merkezY + y * YARICAP);
  });
  const birak = (e) => { if (e.pointerId === parmak) sifirla(); };
  tuval.addEventListener("pointerup", birak);
  tuval.addEventListener("pointercancel", birak);
  tuval.addEventListener("lostpointercapture", birak);
  window.addEventListener("resize", sifirla);
  sifirla();
}
