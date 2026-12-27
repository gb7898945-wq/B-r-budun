// Kas alanı işçisi (K2.3-P): her doku noktasına hangi kas gruplarının ne kadar etki ettiğini ARKA PLANDA bir kez hesaplar.
// Sürgüler bu alanı değiştirmez; yalnız grupların şiddetiyle çarpılır (kas.js, tek geçiş).
const YUVA = 4, KOK = Math.SQRT2;
const yarim = (() => { // Float32 -> HalfFloat bitleri
  const f = new Float32Array(1), u = new Uint32Array(f.buffer);
  return (x) => {
    f[0] = x; const b = u[0], isaret = (b >>> 16) & 0x8000, us = ((b >>> 23) & 0xff) - 112;
    if (us <= 0) return isaret;
    return isaret | ((us << 10) + ((b & 0x7fffff) + 0x1000 >> 13));
  };
})();
const yumusak = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

onmessage = ({ data }) => {
  const { boy, P, N, meme, uv, ix, kaslar, grup, lif } = data, t0 = performance.now();
  const n = boy * boy, kimlik = new Uint8Array(n * 4), deger = new Uint16Array(n * 4), oluk = new Uint8Array(n * 4);
  const memeA = new Uint8Array(n), dolu = new Uint8Array(n);
  // Her parçanın etki kutusu: [alt x,y,z, üst x,y,z]
  const kutular = kaslar.map(({ parca }) => parca.map((s) => {
    const r = Math.max(s[6], s[7]) * KOK;
    return [0, 1, 2].map((e) => Math.min(s[e], s[e + 3]) - r).concat([0, 1, 2].map((e) => Math.max(s[e], s[e + 3]) + r));
  }));
  const Y = new Float32Array(grup), C = new Float32Array(grup), O = new Float32Array(grup), degdi = new Uint8Array(grup);
  const liste = [], aday = [];
  let tasan = 0;

  for (let u = 0; u < ix.length; u += 3) {
    const a = ix[u], b = ix[u + 1], c = ix[u + 2];
    const ax = uv[a * 2] * boy - 0.5, ay = uv[a * 2 + 1] * boy - 0.5, bx = uv[b * 2] * boy - 0.5, by = uv[b * 2 + 1] * boy - 0.5;
    const cx = uv[c * 2] * boy - 0.5, cy = uv[c * 2 + 1] * boy - 0.5;
    const alan = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    if (!alan) continue;
    // Bu üçgene ulaşabilen kas parçaları (sol tarafa aynalanmış)
    const kutu = [0, 1, 2].map((e) => {
      const q = [P[a * 3 + e], P[b * 3 + e], P[c * 3 + e]], az = Math.min(...q), cok = Math.max(...q);
      if (e) return [az, cok];
      return [az > 0 ? az : cok < 0 ? -cok : 0, Math.max(-az, cok)];
    });
    aday.length = 0;
    kaslar.forEach((k, m) => {
      const p = k.parca.filter((_, j) => { const q = kutular[m][j]; return [0, 1, 2].every((e) => q[e] <= kutu[e][1] && q[e + 3] >= kutu[e][0]); });
      if (p.length) aday.push([k, p]);
    });
    const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, cx))), x1 = Math.min(boy - 1, Math.floor(Math.max(ax, bx, cx)));
    const y0 = Math.max(0, Math.ceil(Math.min(ay, by, cy))), y1 = Math.min(boy - 1, Math.floor(Math.max(ay, by, cy)));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const wa = ((bx - x) * (cy - y) - (by - y) * (cx - x)) / alan, wb = ((cx - x) * (ay - y) - (cy - y) * (ax - x)) / alan, wc = 1 - wa - wb;
      if (wa < -1e-6 || wb < -1e-6 || wc < -1e-6) continue;
      const t = y * boy + x;
      dolu[t] = 1; memeA[t] = Math.round(255 * (wa * meme[a] + wb * meme[b] + wc * meme[c]));
      kimlik.fill(0, t * 4, t * 4 + 4); deger.fill(0, t * 4, t * 4 + 4); oluk.fill(0, t * 4, t * 4 + 4);
      if (!aday.length) continue;
      const sx = wa * P[a * 3] + wb * P[b * 3] + wc * P[c * 3], px = Math.abs(sx);
      const py = wa * P[a * 3 + 1] + wb * P[b * 3 + 1] + wc * P[c * 3 + 1], pz = wa * P[a * 3 + 2] + wb * P[b * 3 + 2] + wc * P[c * 3 + 2];
      let nx = wa * N[a * 3] + wb * N[b * 3] + wc * N[c * 3], ny = wa * N[a * 3 + 1] + wb * N[b * 3 + 1] + wc * N[c * 3 + 1];
      let nz = wa * N[a * 3 + 2] + wb * N[b * 3 + 2] + wc * N[c * 3 + 2];
      const boyu = Math.hypot(nx, ny, nz) || 1; nx /= sx < 0 ? -boyu : boyu; ny /= boyu; nz /= boyu;
      degdi.fill(0);
      for (const [{ g, h }, parcalar] of aday) {
        let f = 0, w = 0;
        for (const s of parcalar) {
          const abx = s[3] - s[0], aby = s[4] - s[1], abz = s[5] - s[2];
          let k = ((px - s[0]) * abx + (py - s[1]) * aby + (pz - s[2]) * abz) / (abx * abx + aby * aby + abz * abz);
          k = k < 0 ? 0 : k > 1 ? 1 : k;
          const dx = px - s[0] - abx * k, dy = py - s[1] - aby * k, dz = pz - s[2] - abz * k;
          const r = s[6] + (s[7] - s[6]) * k, d2 = dx * dx + dy * dy + dz * dz;
          if (d2 >= 2 * r * r) continue;
          const yuz = yumusak(0, 0.5, nx * s[8] + ny * s[9] + nz * s[10]);
          if (!yuz) continue;
          const d = Math.sqrt(d2), x2 = d2 / (r * r), q = Math.max(0, 1 - x2);
          let sekil = q + 0.45 * (q * q * (3 - 2 * q) - q);
          sekil *= 1 - lif * Math.abs(Math.sin(d * 62)) * yumusak(0.17, 0.35, r); // lif çizgileri
          if (sekil * yuz > f) f = sekil * yuz;
          const ww = Math.max(0, 1 - x2 * 0.5) * yuz; if (ww > w) w = ww;
        }
        if (!w && !f) continue;
        if (!degdi[g]) { degdi[g] = 1; Y[g] = C[g] = O[g] = 0; }
        let o = Math.abs(h) >= 0.025 ? w * (1 - Math.min(f * 2.2, 1)) : 0;
        if (h > 0) Y[g] = Math.max(Y[g], f * h);
        else { C[g] = Math.max(C[g], -f * h); o = Math.max(o, f); }
        O[g] = Math.max(O[g], o);
      }
      liste.length = 0;
      for (let g = 0; g < grup; g++) if (degdi[g]) {
        if (Y[g] > 0 || (!C[g] && O[g] > 0)) liste.push([g, Y[g], O[g]]);
        if (C[g] > 0) liste.push([g, -C[g], O[g]]);
      }
      if (liste.length > YUVA) { tasan++; liste.sort((p, q) => Math.max(Math.abs(q[1]) * 10, q[2]) - Math.max(Math.abs(p[1]) * 10, p[2])); }
      for (let i = 0; i < Math.min(YUVA, liste.length); i++) {
        kimlik[t * 4 + i] = liste[i][0]; deger[t * 4 + i] = yarim(liste[i][1]); oluk[t * 4 + i] = Math.round(Math.min(1, liste[i][2]) * 255);
      }
    }
  }
  // UV dikişinde çizgi kalmasın: dolu noktaları boş komşulara birkaç piksel taşır
  const komsu = [-1, 1, -boy, boy];
  let sinir = [];
  for (let t = 0; t < n; t++) if (!dolu[t] && komsu.some((k) => dolu[t + k] === 1)) sinir.push(t);
  for (let tur = 0; tur < Math.ceil((boy * 3) / 2048) + 1 && sinir.length; tur++) {
    const yeni = [];
    for (const t of sinir) {
      const k = komsu.find((d) => dolu[t + d] === 1); if (k === undefined) continue;
      const s = t + k;
      for (let i = 0; i < 4; i++) { kimlik[t * 4 + i] = kimlik[s * 4 + i]; deger[t * 4 + i] = deger[s * 4 + i]; oluk[t * 4 + i] = oluk[s * 4 + i]; }
      memeA[t] = memeA[s]; yeni.push(t);
    }
    for (const t of yeni) dolu[t] = 1;
    sinir = [];
    for (const t of yeni) for (const k of komsu) if (t + k >= 0 && t + k < n && !dolu[t + k]) { dolu[t + k] = 2; sinir.push(t + k); }
    for (const t of sinir) dolu[t] = 0;
  }
  postMessage({ boy, kimlik, deger, oluk, meme: memeA, tasan, ms: performance.now() - t0 },
    [kimlik.buffer, deger.buffer, oluk.buffer, memeA.buffer]);
};
