// Kesişme çözücüyü arka planda çalıştırır (K2.3-P); ekran donmaz. İptal: işçi kapatılıp yenisi açılır (atolye.js).
import { cozucuKur } from "./kesisme.js?v=1";
let coz;
onmessage = ({ data }) => {
  if (data.ucgen) { coz = cozucuKur(data.kose, data.ucgen); return; }
  const t0 = performance.now(), s = coz(data.P);
  postMessage({ no: data.no, P: data.P, ...s, ms: performance.now() - t0 }, [data.P.buffer]);
};
