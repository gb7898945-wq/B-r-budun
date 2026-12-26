// Sıkıştırmasız ZIP yazıcı (PNG zaten sıkışık). Dış kütüphane yok.
const TABLO = Uint32Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
function crc(d) { let c = 0xffffffff; for (let i = 0; i < d.length; i++) c = TABLO[(c ^ d[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
const yaz = (n, alanlar) => { const v = new DataView(new ArrayBuffer(n)); let o = 0; for (const [boy, x] of alanlar) { boy === 2 ? v.setUint16(o, x, true) : v.setUint32(o, x, true); o += boy; } return v.buffer; };

export async function zipYap(dosyalar) { // [{ad, blob}]
  const parca = [], merkez = []; let konum = 0, merkezBoy = 0;
  const s = new Date(), saat = (s.getHours() << 11) | (s.getMinutes() << 5), gun = ((s.getFullYear() - 1980) << 9) | ((s.getMonth() + 1) << 5) | s.getDate();
  for (const { ad, blob } of dosyalar) {
    const veri = new Uint8Array(await blob.arrayBuffer()), isim = new TextEncoder().encode(ad), c = crc(veri), n = veri.length;
    const ortak = [[2, 20], [2, 0x0800], [2, 0], [2, saat], [2, gun], [4, c], [4, n], [4, n], [2, isim.length], [2, 0]];
    parca.push(yaz(30, [[4, 0x04034b50], ...ortak]), isim, veri);
    merkez.push(yaz(46, [[4, 0x02014b50], [2, 20], ...ortak, [2, 0], [2, 0], [2, 0], [4, 0], [4, konum]]), isim);
    konum += 30 + isim.length + n; merkezBoy += 46 + isim.length;
  }
  const son = yaz(22, [[4, 0x06054b50], [2, 0], [2, 0], [2, dosyalar.length], [2, dosyalar.length], [4, merkezBoy], [4, konum], [2, 0]]);
  return new Blob([...parca, ...merkez, son], { type: "application/zip" });
}
