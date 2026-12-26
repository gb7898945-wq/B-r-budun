// Birleşik sürgü güvenliği (K2.2): etki sınırlama, hazır kesişme düzeltmeleri, ters dönen yüzeyi gevşetme.
// Yalnız sürgü değişince çalışır, her karede maliyeti yoktur.
import { DUZELTME } from "./duzeltme_verisi.js?v=1";

const arti = (x) => Math.max(0, x);

// Sürgü değerlerinden gerçekte uygulanacak değerler. Tek sürgü hiç kısılmaz; yalnız üst üste binenler kısılır.
export function etkinDegerler(cins, ham, surguler) {
  const d = { ...ham };
  const butce = (adlar, yon, sinir) => {
    const secili = adlar.filter((k) => (yon === 0 ? d[k] : d[k] * yon > 0));
    const toplam = secili.reduce((t, k) => t + Math.abs(d[k]), 0);
    if (toplam > sinir) for (const k of secili) d[k] *= sinir / toplam;
  };
  const yuz = surguler.filter((s) => s[0] === "Yüz").map((s) => s[2]);
  const govde = [...surguler.filter((s) => s[0] === "Vücut").map((s) => s[2]), "kilo", "kas"];
  butce(yuz, 0, 2); butce(govde, -1, 2); butce(govde, 1, 6);
  // Kısa boy + yaş ve yaş + göz kısıklığı başta/göz kapağında üst üste biner
  if (d.yas) d.yas *= 1 - 0.4 * arti(-(ham.boy ?? 0));
  if (d["goz-kisik"]) d["goz-kisik"] *= 1 - 0.4 * (ham.yas ?? 0);
  // Erkek göğsü: kilo ve kas hacmi zaten büyütüyor, çevre sürgüsünün payı azalır
  const g = "measure-bust-circ|decr";
  if (cins === "e" && d[g] > 0) d[g] *= 1 - 0.6 * arti(Math.max(ham.kilo ?? 0, ham.kas ?? 0));
  return d;
}

export function duzeltmeEkle(P, cins, d) {
  const ekle = (ad, c) => {
    const L = DUZELTME[ad]; if (!L || !c) return;
    for (let i = 0; i < L.length; i += 4) for (let e = 0; e < 3; e++) P[L[i] * 3 + e] += L[i + 1 + e] * c / 10000;
  };
  const koken = d.koken ?? 0.5, gogus = d["measure-bust-circ|decr"] ?? 0;
  if (cins === "k") { ekle("k.ayak", 1); ekle("k.cene", arti(-(d["chin-prominent|decr"] ?? 0))); }
  else ekle("e.zayif", arti(-(d.kas ?? 0)));
  ekle(`${cins}.koken0`, arti(1 - 2 * koken)); ekle(`${cins}.koken1`, arti(2 * koken - 1));
  ekle(`${cins}.yas`, d.yas ?? 0); ekle(`${cins}.gogus`, arti(gogus));
}

// Temel bedene göre ters dönen yüzeyleri, o köşelerin yer değiştirmesini komşularla ortalayarak açar
export function gevsetKur(kose, ucgen) {
  const komsu = Array.from({ length: kose }, () => new Set());
  for (let i = 0; i < ucgen.length; i += 3) for (let k = 0; k < 3; k++) {
    const a = ucgen[i + k], b = ucgen[i + (k + 1) % 3]; komsu[a].add(b); komsu[b].add(a);
  }
  const liste = komsu.map((s) => [...s]);
  const normal = (P, i, n) => {
    const a = ucgen[i] * 3, b = ucgen[i + 1] * 3, c = ucgen[i + 2] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2];
    const wx = P[c] - P[a], wy = P[c + 1] - P[a + 1], wz = P[c + 2] - P[a + 2];
    n[0] = uy * wz - uz * wy; n[1] = uz * wx - ux * wz; n[2] = ux * wy - uy * wx;
  };
  const n = [0, 0, 0], m = [0, 0, 0], isaret = new Uint8Array(kose), yeni = new Float32Array(kose * 3);
  return (P, R) => {
    for (let tur = 0; tur < 10; tur++) {
      isaret.fill(0); let ters = false;
      for (let i = 0; i < ucgen.length; i += 3) {
        normal(P, i, n); normal(R, i, m);
        if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] < 0) { ters = true; for (let k = 0; k < 3; k++) isaret[ucgen[i + k]] = 1; }
      }
      if (!ters) return;
      for (let v = 0; v < kose; v++) if (isaret[v]) for (let e = 0; e < 3; e++) {
        let ort = 0; for (const u of liste[v]) ort += P[u * 3 + e] - R[u * 3 + e];
        const kendi = P[v * 3 + e] - R[v * 3 + e];
        yeni[v * 3 + e] = R[v * 3 + e] + kendi + 0.5 * (ort / liste[v].length - kendi);
      }
      for (let v = 0; v < kose; v++) if (isaret[v]) P.set(yeni.subarray(v * 3, v * 3 + 3), v * 3);
    }
  };
}
