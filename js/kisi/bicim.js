// bicim.js: kahramanın yüz biçimi (yalnız kafa; gövdeye dokunmaz). Yalnız köşe konumu ve normal değişir,
// UV aynı kalır. Koordinatlar modelin kendi uzayı (m): x yana, -y öne, z yukarı.
import * as THREE from "three";

export const AYARLAR = [ // ad, etiket, en az, en çok, başlangıç
  ["yuzGenislik", "Yüz genişliği", -50, 100, 40],
  ["alinGenislik", "Alın genişliği", -50, 100, 25],
  ["elmacik", "Elmacık kemikleri", -50, 100, 45],
  ["yanak", "Yanak dolgunluğu", -50, 100, 35],
  ["ceneGenislik", "Çene genişliği", -50, 100, 60],
  ["ceneYukseklik", "Çene yüksekliği", -60, 100, 20],
];
export const SAVASCI = { yuzGenislik: 40, alinGenislik: 25, elmacik: 45, yanak: 35, ceneGenislik: 60, ceneYukseklik: 20 };
const ANAHTAR = "yuzBicimi";
const GOZLER = [[-0.032, -0.103, 1.686], [0.032, -0.103, 1.686]];

const gecis = (a, b, v) => THREE.MathUtils.smoothstep((v - a) / (b - a), 0, 1); // a'da 0, b'de 1 (a > b olabilir)
// Merkezde 1, yarıçap sınırında 0 olan yumuşak bölge.
function bolge(x, y, z, cx, cy, cz, rx, ry, rz) {
  const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2;
  return d < 1 ? (1 - d) ** 2 : 0;
}

// Bir noktanın yer değiştirmesi. d: AYARLAR değerleri. cikti: [dx, dy, dz]
function alan(x, y, z, d, cikti) {
  const boyun = gecis(1.5, 1.555, z); // boynun alt dikişi gövdeyle birleşik kalır
  const yan = x < 0 ? -1 : 1, ax = Math.abs(x);
  let oran = d.yuzGenislik / 100 * 0.12 * gecis(1.52, 1.6, z) * (1 - 0.5 * gecis(1.76, 1.82, z));
  oran += d.alinGenislik / 100 * 0.14 * bolge(0, 0, z, 0, 0, 1.745, 1, 1, 0.075) * gecis(0.02, -0.06, y);
  oran += d.ceneGenislik / 100 * 0.25 * bolge(0, 0, z, 0, 0, 1.578, 1, 1, 0.065) * gecis(0.01, -0.04, y);
  let dx = x * oran, dy = 0, dz = 0;

  const e = d.elmacik / 100 * 0.011 * bolge(ax, y, z, 0.056, -0.092, 1.654, 0.042, 0.055, 0.036);
  dx += yan * e * 0.8; dy -= e * 0.6;
  const k = d.yanak / 100 * 0.012 * bolge(ax, y, z, 0.043, -0.098, 1.618, 0.04, 0.055, 0.038);
  dx += yan * k * 0.7; dy -= k * 0.7;
  // Çene ucu aşağı/yukarı: ağzın altından başlar, boyuna doğru söner.
  dz -= d.ceneYukseklik / 100 * 0.014 * gecis(1.606, 1.572, z) * gecis(1.505, 1.548, z) * gecis(-0.05, -0.095, y);

  cikti[0] = dx * boyun; cikti[1] = dy * boyun; cikti[2] = dz * boyun;
  return cikti;
}

// Göz yuvarlakları biçim değiştirmez, göz merkeziyle birlikte taşınır; göz kapakları da uyar.
const g = [0, 0, 0];
export function yerDegistir(x, y, z, d, cikti) {
  alan(x, y, z, d, cikti);
  for (const [gx, gy, gz] of GOZLER) {
    const uzak = Math.hypot(x - gx, y - gy, z - gz);
    if (uzak >= 0.038) continue;
    const pay = gecis(0.038, 0.022, uzak);
    alan(gx, gy, gz, d, g);
    for (let i = 0; i < 3; i++) cikti[i] += (g[i] - cikti[i]) * pay;
  }
  return cikti;
}

// Aynı yerdeki köşeleri (UV dikişi) tek sayarak normalleri hesaplar.
function normalHesapla(p, ucgen, kaynak, cikti) {
  cikti.fill(0);
  for (let t = 0; t < ucgen.length; t += 3) {
    const a = ucgen[t] * 3, b = ucgen[t + 1] * 3, c = ucgen[t + 2] * 3;
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2];
    const vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    for (let k = 0; k < 3; k++) {
      const i = kaynak[ucgen[t + k]] * 3;
      cikti[i] += nx; cikti[i + 1] += ny; cikti[i + 2] += nz;
    }
  }
}

// Bir ağın ilk halini saklar; uygula(d) her seferinde ilk halden yeniden biçimlendirir.
function parca(geo) {
  const konum = geo.attributes.position, normal = geo.attributes.normal, n = konum.count;
  const ilk = new Float32Array(n * 3), ilkNormal = new Float32Array(n * 3), simdi = new Float32Array(n * 3);
  const kaynak = new Uint32Array(n), yerler = new Map();
  for (let i = 0; i < n; i++) {
    ilk.set([konum.getX(i), konum.getY(i), konum.getZ(i)], i * 3);
    ilkNormal.set([normal.getX(i), normal.getY(i), normal.getZ(i)], i * 3);
    const yer = [konum.getX(i), konum.getY(i), konum.getZ(i)].map((v) => Math.round(v * 1e5)).join();
    if (!yerler.has(yer)) yerler.set(yer, i);
    kaynak[i] = yerler.get(yer);
  }
  const ucgen = geo.index.array;
  const once = new Float32Array(n * 3), sonra = new Float32Array(n * 3);
  normalHesapla(ilk, ucgen, kaynak, once);
  const v = [0, 0, 0], a = new THREE.Vector3(), b = new THREE.Vector3(), m = new THREE.Vector3(), q = new THREE.Quaternion();

  return {
    ilk, simdi, ucgen,
    uygula(d) {
      for (let i = 0; i < n; i++) {
        const j = i * 3;
        yerDegistir(ilk[j], ilk[j + 1], ilk[j + 2], d, v);
        simdi[j] = ilk[j] + v[0]; simdi[j + 1] = ilk[j + 1] + v[1]; simdi[j + 2] = ilk[j + 2] + v[2];
        konum.setXYZ(i, simdi[j], simdi[j + 1], simdi[j + 2]);
      }
      // Modelin özgün normali, yüzeyin döndüğü kadar döndürülür: değişmeyen yer aynı kalır.
      normalHesapla(simdi, ucgen, kaynak, sonra);
      for (let i = 0; i < n; i++) {
        const j = kaynak[i] * 3;
        q.setFromUnitVectors(a.fromArray(once, j).normalize(), b.fromArray(sonra, j).normalize());
        m.fromArray(ilkNormal, i * 3).applyQuaternion(q);
        normal.setXYZ(i, m.x, m.y, m.z);
      }
      konum.needsUpdate = normal.needsUpdate = true;
    },
  };
}

// bas: modelin kafa ağı; ekler: saç, kaş, bıyık, sakal ağları; meme: küpenin asıldığı nokta.
export function bicimKur(bas, ekler, kupe) {
  const kafa = parca(bas.geometry), parcalar = ekler.filter(Boolean).map((ag) => parca(ag.geometry));
  const degerler = Object.fromEntries(AYARLAR.map(([ad, , , , ilk]) => [ad, ilk]));
  try {
    const kayit = JSON.parse(localStorage.getItem(ANAHTAR)) || {};
    for (const [ad, , az, cok] of AYARLAR) if (Number.isFinite(kayit[ad])) degerler[ad] = THREE.MathUtils.clamp(kayit[ad], az, cok);
  } catch { /* kayıt okunamazsa başlangıç değerleri */ }

  // Gerilme rengi için malzeme: yeşil = değişmedi, kırmızı = %20 ve üstü uzama ya da kısalma.
  const renk = new THREE.BufferAttribute(new Float32Array(bas.geometry.attributes.position.count * 3), 3);
  const asil = bas.material, isi = new THREE.MeshBasicMaterial({ vertexColors: true });
  const ilkBoylar = [], enCokKose = new Float32Array(renk.count);
  const boy = (p, i, j) => Math.hypot(p[i * 3] - p[j * 3], p[i * 3 + 1] - p[j * 3 + 1], p[i * 3 + 2] - p[j * 3 + 2]);
  const U = kafa.ucgen;
  for (let t = 0; t < U.length; t++) ilkBoylar.push(boy(kafa.ilk, U[t], U[t - t % 3 + (t + 1) % 3]));

  function gerilme() {
    let enUzama = 0, enKisalma = 0, fazla = 0, sayi = 0;
    enCokKose.fill(0);
    for (let t = 0; t < U.length; t++) {
      const i = U[t], j = U[t - t % 3 + (t + 1) % 3];
      if (ilkBoylar[t] < 0.002) continue; // çok küçük kenarlar oranı yanıltır
      const fark = boy(kafa.simdi, i, j) / ilkBoylar[t] - 1;
      enUzama = Math.max(enUzama, fark); enKisalma = Math.min(enKisalma, fark);
      if (Math.abs(fark) > 0.1) fazla++;
      sayi++;
      enCokKose[i] = Math.max(enCokKose[i], Math.abs(fark));
      enCokKose[j] = Math.max(enCokKose[j], Math.abs(fark));
    }
    for (let i = 0; i < renk.count; i++) {
      const s = Math.min(1, enCokKose[i] / 0.2);
      renk.setXYZ(i, Math.min(1, s * 2), Math.min(1, 2 - s * 2), 0.1);
    }
    renk.needsUpdate = true;
    return { uzama: Math.round(enUzama * 100), kisalma: Math.round(-enKisalma * 100), oran: Math.round(fazla / sayi * 100) };
  }

  const v = [0, 0, 0];
  let sonuc;
  function uygula() {
    kafa.uygula(degerler);
    for (const p of parcalar) p.uygula(degerler);
    if (kupe) {
      yerDegistir(...kupe.nokta, degerler, v);
      kupe.tasi([kupe.nokta[0] + v[0], kupe.nokta[1] + v[1], kupe.nokta[2] + v[2]]);
    }
    sonuc = gerilme();
  }
  const kaydet = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(degerler)); } catch { /* kayıt kapalı */ } };
  uygula();

  return {
    degerler,
    gerilme: () => sonuc,
    ata(yeni) { Object.assign(degerler, yeni); uygula(); kaydet(); },
    gerilmeGoster(acik) {
      if (acik) bas.geometry.setAttribute("color", renk);
      bas.material = acik ? isi : asil;
    },
  };
}
