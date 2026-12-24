// test_dugmeleri.js: GEÇİCİ dokunmatik düğmeler. Yalnız 1.2.2'yi telefonda,
// klavyesiz test edebilmek için var. 1.3.1'de kalıcı parmak hareket çubuğu
// gelince bu dosya, index.html'deki düğmeler ve KOD.md'deki satırı silinir.
import { dugmeBas, dugmeBirak } from "./girdi.js?v=1";

const eslesme = {
  "gd-yukari": "KeyW",
  "gd-asagi": "KeyS",
  "gd-sol": "KeyA",
  "gd-sag": "KeyD",
  "gd-kos": "ShiftLeft",
};

for (const [id, kod] of Object.entries(eslesme)) {
  const dugme = document.getElementById(id);
  if (!dugme) continue;
  dugme.addEventListener("touchstart", (e) => { e.preventDefault(); dugmeBas(kod); });
  dugme.addEventListener("touchend", (e) => { e.preventDefault(); dugmeBirak(kod); });
  dugme.addEventListener("touchcancel", (e) => { e.preventDefault(); dugmeBirak(kod); });
}
