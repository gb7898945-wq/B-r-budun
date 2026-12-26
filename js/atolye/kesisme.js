// Kesişme çözücü (K2.3): kendi içine giren üçgenleri bulur, yalnız o köşeleri yumuşatır ya da hafifçe içeri çeker.
// Sürgü bırakıldıktan sonra bir kez çalışır. ucgen: özgün köşe numaraları.
export function cozucuKur(kose, ucgen) {
  const T = ucgen.length / 3, kutu = new Float32Array(T * 6), sira = Array.from({ length: T }, (_, i) => i);
  const komsu = Array.from({ length: kose }, () => new Set());
  for (let i = 0; i < T * 3; i += 3) for (let k = 0; k < 3; k++) {
    const a = ucgen[i + k], b = ucgen[i + (k + 1) % 3]; komsu[a].add(b); komsu[b].add(a);
  }
  const liste = komsu.map((s) => [...s]);

  // A üçgeninin bir kenarı B üçgenini deliyor mu
  function deler(P, A, B) {
    const v = ucgen[B * 3] * 3, b = ucgen[B * 3 + 1] * 3, c = ucgen[B * 3 + 2] * 3;
    const ax = P[b] - P[v], ay = P[b + 1] - P[v + 1], az = P[b + 2] - P[v + 2];
    const bx = P[c] - P[v], by = P[c + 1] - P[v + 1], bz = P[c + 2] - P[v + 2];
    for (let k = 0; k < 3; k++) {
      const p = ucgen[A * 3 + k] * 3, q = ucgen[A * 3 + (k + 1) % 3] * 3;
      const dx = P[q] - P[p], dy = P[q + 1] - P[p + 1], dz = P[q + 2] - P[p + 2];
      const hx = dy * bz - dz * by, hy = dz * bx - dx * bz, hz = dx * by - dy * bx, det = ax * hx + ay * hy + az * hz;
      if (Math.abs(det) < 1e-12) continue;
      const f = 1 / det, sx = P[p] - P[v], sy = P[p + 1] - P[v + 1], sz = P[p + 2] - P[v + 2];
      const u = f * (sx * hx + sy * hy + sz * hz); if (u <= 1e-6 || u >= 1 - 1e-6) continue;
      const qx = sy * az - sz * ay, qy = sz * ax - sx * az, qz = sx * ay - sy * ax;
      const w = f * (dx * qx + dy * qy + dz * qz); if (w <= 1e-6 || u + w >= 1 - 1e-6) continue;
      const t = f * (bx * qx + by * qy + bz * qz); if (t > 1e-6 && t < 1 - 1e-6) return true;
    }
    return false;
  }
  const ortakKose = (a, b) => {
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (ucgen[a * 3 + i] === ucgen[b * 3 + j]) return true;
    return false;
  };
  // degisen verilirse yalnız en az biri değişmiş üçgen olan çiftlere bakılır
  function bul(P, degisen) {
    for (let t = 0; t < T; t++) for (let e = 0; e < 3; e++) {
      const a = P[ucgen[t * 3] * 3 + e], b = P[ucgen[t * 3 + 1] * 3 + e], c = P[ucgen[t * 3 + 2] * 3 + e];
      kutu[t * 6 + e] = Math.min(a, b, c); kutu[t * 6 + 3 + e] = Math.max(a, b, c);
    }
    sira.sort((a, b) => kutu[a * 6 + 1] - kutu[b * 6 + 1]);
    const cift = [];
    for (let i = 0; i < T; i++) {
      const a = sira[i], A = a * 6;
      for (let j = i + 1; j < T; j++) {
        const b = sira[j], B = b * 6;
        if (kutu[B + 1] > kutu[A + 4]) break;
        if (degisen && !degisen[a] && !degisen[b]) continue;
        if (kutu[A] > kutu[B + 3] || kutu[B] > kutu[A + 3] || kutu[A + 2] > kutu[B + 5] || kutu[B + 2] > kutu[A + 5]) continue;
        if (!ortakKose(a, b) && (deler(P, a, b) || deler(P, b, a))) cift.push([a, b]);
      }
    }
    return cift;
  }

  // P yerinde değişir; hiç iyileşme yoksa olduğu gibi kalır
  return (P) => {
    const ilk = P.slice(), ilkCift = bul(P);
    let cift = ilkCift, enAz = cift.length, enIyi = ilk;
    for (let tur = 0; tur < 30 && cift.length; tur++) {
      // 0-11: komşularla yumuşatma; olmazsa baştan alıp içeri çekme
      if (tur === 12) { P.set(ilk); cift = ilkCift; }
      const s = new Set();
      for (const c of cift) for (const t of c) for (let k = 0; k < 3; k++) s.add(ucgen[t * 3 + k]);
      if ((tur > 5 && tur < 12) || tur > 18) for (const v of [...s]) for (const u of liste[v]) s.add(u);
      const agirlik = new Map([...s].map((v) => [v, 1]));
      const yeni = new Map();
      if (tur < 12) {
        for (const v of s) yeni.set(v, [0, 1, 2].map((e) => {
          let o = 0; for (const u of liste[v]) o += P[u * 3 + e];
          return P[v * 3 + e] + 0.5 * (o / liste[v].length - P[v * 3 + e]);
        }));
      } else {
        for (const v of s) for (const u of liste[v]) if (!s.has(u)) agirlik.set(u, 0.35);
        const N = new Map([...agirlik.keys()].map((v) => [v, [0, 0, 0]]));
        for (let i = 0; i < T * 3; i += 3) {
          const k = [ucgen[i], ucgen[i + 1], ucgen[i + 2]];
          if (!N.has(k[0]) && !N.has(k[1]) && !N.has(k[2])) continue;
          const [a, b, c] = k.map((x) => x * 3);
          const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2];
          const wx = P[c] - P[a], wy = P[c + 1] - P[a + 1], wz = P[c + 2] - P[a + 2];
          const n = [uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx];
          for (const x of k) { const h = N.get(x); if (h) for (let e = 0; e < 3; e++) h[e] += n[e]; }
        }
        for (const [v, m] of agirlik) {
          const h = N.get(v), l = Math.hypot(...h) || 1;
          yeni.set(v, [0, 1, 2].map((e) => P[v * 3 + e] - 0.004 * m * h[e] / l));
        }
      }
      for (const [v, p] of yeni) P.set(p, v * 3);
      const degisen = new Uint8Array(T);
      for (let i = 0; i < T * 3; i++) if (yeni.has(ucgen[i])) degisen[(i / 3) | 0] = 1;
      cift = cift.filter(([a, b]) => !degisen[a] && !degisen[b]).concat(bul(P, degisen));
      if (cift.length < enAz) { enAz = cift.length; enIyi = P.slice(); }
    }
    P.set(enIyi);
    let kayma = 0;
    for (let v = 0; v < kose; v++) kayma = Math.max(kayma, Math.hypot(P[v * 3] - ilk[v * 3], P[v * 3 + 1] - ilk[v * 3 + 1], P[v * 3 + 2] - ilk[v * 3 + 2]));
    return { once: ilkCift.length, kalan: enAz, mm: kayma * 100 };
  };
}
