// B3.0: oran.js kopyası, YALNIZ B3 sayfası kullanır. Bel/kalça çevre oranı sınırı (aralık sanatsal seçim).
// Fark: kısılacak sürgü yoksa ikili arama yapılmaz; sıfıra indirmek de yetmiyorsa iki hesapta durulur.
const ARALIK = { e: [0.74, 0.98], k: [0.65, 0.85] };
const ADLAR = ["measure-waist-circ|decr", "measure-hips-circ|decr", "torso-vshape|decr", "stomach-tone|decr", "measure-thigh-circ|decr"];

// Yatay kesit noktalarının dış bükey çevresi
function cevre(P, halka) {
  const n = halka.map((v) => [P[v * 3], P[v * 3 + 2]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const don = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const yari = (L) => { const h = []; for (const p of L) { while (h.length > 1 && don(h.at(-2), h.at(-1), p) <= 0) h.pop(); h.push(p); } h.pop(); return h; };
  const k = [...yari(n), ...yari([...n].reverse())];
  return k.reduce((t, p, i) => t + Math.hypot(p[0] - k[(i + 1) % k.length][0], p[1] - k[(i + 1) % k.length][1]), 0);
}

// Temel bedende bel (en ince) ve kalça (en geniş) halkalarını seçer
export function halkalar(R, ucgen) {
  const koseler = [...new Set(ucgen)].filter((v) => Math.abs(R[v * 3]) < 2.3);
  const sec = (alt, ust, enGenis) => {
    let iyi = null, deger = 0;
    for (let h = alt; h <= ust + 1e-6; h += 0.1) {
      const L = koseler.filter((v) => Math.abs(R[v * 3 + 1] - h) < 0.18), c = cevre(R, L);
      if (!iyi || (enGenis ? c > deger : c < deger)) { iyi = L; deger = c; }
    }
    return iyi;
  };
  return { bel: sec(1.0, 2.9, false), kalca: sec(-1.0, 0.9, true) };
}

let saklanan = null;

// d'yi gerekirse kısar. bicimle(d) sonucu P'ye yazar.
export function oranla(cins, d, bicimle, P, halka) {
  const [az, cok] = ARALIK[cins];
  const olc = () => cevre(P, halka.bel) / cevre(P, halka.kalca);
  bicimle(d);
  const r = olc();
  if (r >= az && r <= cok) return { d, oran: r, sinirli: false };
  // Kısılabilecek sürgü yok: beden zaten hesaplandı, hiçbir değer değişemez
  if (!ADLAR.some((k) => d[k])) return { d, oran: r, sinirli: false };
  const kis = (t) => { const e = { ...d }; for (const k of ADLAR) if (e[k]) e[k] *= t; return e; };
  // Hepsini sıfırlamak da oranı aynı yönde sınır dışında bırakıyorsa arama boşunadır
  bicimle(kis(0));
  let enIyiOran = olc();
  if ((r < az && enIyiOran < az) || (r > cok && enIyiOran > cok)) return { d: kis(0), oran: enIyiOran, sinirli: true };
  // Bulunan en iyi beden saklanır; sonunda yeniden hesaplanmaz
  if (saklanan?.length !== P.length) saklanan = new P.constructor(P.length);
  saklanan.set(P);
  let alt = 0, ust = 1;
  for (let i = 0; i < 7; i++) {
    const t = (alt + ust) / 2; bicimle(kis(t)); const x = olc();
    if (x >= az && x <= cok) { alt = t; enIyiOran = x; saklanan.set(P); } else ust = t;
  }
  P.set(saklanan);
  return { d: kis(alt), oran: enIyiOran, sinirli: true };
}
