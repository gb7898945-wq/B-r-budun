import * as THREE from "three";
// K2 deneysel B3 (atolye_b2.js kopyası): B3.0 oran_b3.js, B3.1 boyun. Yalnız hazır biçim hedefleri. Eski kabartma sistemi (kas.js) bu sayfada hiç yüklenmez.
import { KASLAR, KADIN_CARPAN, kasKur } from "./kas_karisim.js?v=1";
import { olcumKur } from "./olcum_b.js?v=1";
import { dengele } from "./dengele.js?v=1";
import { karinKur } from "./karin.js?v=1";
import { halkalar, oranla } from "./oran_b3.js?v=1";
import { giysiEkle } from "./giysi.js?v=5";
import { teshisKur } from "./teshis.js?v=1";
import { panelKur } from "./teshis_panel_b2.js?v=1";
import { kameraKur } from "./kamera.js?v=2";
import { etkinDegerler, duzeltmeEkle, gevsetKur } from "./duzeltme.js?v=1";
const yol = "atolye/model/", $ = (s) => document.querySelector(s);
let H, tampon, BH, btampon, CH, ctampon;
try {
  H = await (await fetch(yol + "veri.json?v=2")).json();
  tampon = await (await fetch(yol + "veri.bin?v=2")).arrayBuffer();
  BH = await (await fetch(yol + "b2_hedef.json?v=1")).json();
  btampon = await (await fetch(yol + "b2_hedef.bin?v=1")).arrayBuffer();
  CH = await (await fetch(yol + "b3_hedef.json?v=4")).json();
  ctampon = await (await fetch(yol + "b3_hedef.bin?v=4")).arrayBuffer();
} catch (e) { $("#fps").textContent = "Model yüklenemedi (dosyayı sunucudan/GitHub Pages'ten aç)."; throw e; }
const al = (T, [o, n]) => new T(tampon, o, n);
const temel = al(Float32Array, H.v), P = new Float32Array(temel), N = new Float32Array(temel.length);
const vi = al(Uint16Array, H.vi), ix = al(Uint16Array, H.ix), dudak = al(Uint8Array, H.lip);
const goz = al(Float32Array, H.goz), gvi = al(Uint16Array, H.gvi);

const temelN = new Float32Array(temel.length);
for (let i = 0; i < ix.length; i += 3) {
  const [a, b, c] = [0, 1, 2].map((k) => new THREE.Vector3().fromArray(temel, vi[ix[i + k]] * 3));
  const n = b.sub(a).cross(c.sub(a));
  for (let k = 0; k < 3; k++) { const o = vi[ix[i + k]] * 3; temelN[o] += n.x; temelN[o + 1] += n.y; temelN[o + 2] += n.z; }
}
const sahne = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(30, 1, 0.05, 50);
const cizer = new THREE.WebGLRenderer({ antialias: true });
const teshis = teshisKur(cizer);
const ayar = { cozucu: true, yumusat: true, oran: true, keskin: true }; // test anahtarları (kaydedilmez)
// Meme bölgesi (göğüs kası memenin üstüne çizilmesin)
const meme = new Float32Array(temel.length / 3);
{
  const ad = "measure-bust-circ|decr+", i = al(Uint16Array, H.t[ad][0]), d = al(Int16Array, H.t[ad][1]);
  const b = Array.from(i, (_, k) => Math.hypot(d[k * 3], d[k * 3 + 1], d[k * 3 + 2])), tepe = Math.max(...b);
  i.forEach((v, k) => { if (temel[v * 3 + 2] > 0.3) meme[v] = THREE.MathUtils.smoothstep(b[k] / tepe, 0.12, 0.45); });
}
const kas = kasKur(cizer, temel, temelN, vi, al(Float32Array, H.uv), ix, meme, teshis);
const malzeme = kas.malzeme;
// Hangi B3 sürgüsü hangi kas grubunun bağlantı çizgisini açar
const BAG = { trapez: "sirt", omuz: "omuz", gogus: "gogus", karin: "karin", sira: "karin", bel: "karin", sirt: "sirt", kalca: "uyluk",
  pazi: "ustkol", arka: "ustkol", onkol: "onkol", ustb: "uyluk", arkab: "uyluk", altb: "baldir" };
const UST = { boyun: 1.8, trapez: 1.5, yuzk: 1.4, el: 1.4, ayak: 1.4 }; // bu gruplar alçak tanımlı, pay yükseltildi
function kasUygula() {
  const d = dengele(etkinDegerler(cins, durum[cins], H.s)), guc = oku("baglanti", 0.7);
  const ortu = 1 - 0.7 * Math.max(0, d.kilo ?? 0);
  kas.ayarla((k) => {
    let s = BAG[k] ? Math.min(1, (d[`b.${BAG[k]}`] ?? 0) + 0.5 * Math.max(0, d.kas ?? 0)) : 0;
    if (k in UST) s = Math.max(s, oku(`kas_${k}`, 0.5) * UST[k]); // boyun, trapez, yüz: kendi sürgüsü
    return s * guc * ortu * (cins === "k" ? KADIN_CARPAN[k] : 1);
  }, cins === "k");
}
const BOLGE = [["omuz", "Omuz"], ["gogus", "Göğüs"], ["sirt", "Sırt"], ["karin", "Karın sıkılığı"],
  ["ustkol", "Üst kol"], ["onkol", "Ön kol"], ["uyluk", "Uyluk"], ["baldir", "Baldır"], ["boyun", "Boyun Biçimi"]];
const BOYUN_CEVRE = "measure-neck-circ|decr"; // mevcut "Boyun kalınlığı" sürgüsü
// Boyun Biçimi: s * (0.8*D + 1.0*H + 0.4*E); ense (E) 1'de sırta geçişte köşe oluşturuyordu
const BOYUN_HEDEF = [["neck-scale-depth-incr", 0.8], ["neck-scale-horiz-decr", 1.0], ["boyun-arka-incr", 0.4]];
cizer.setPixelRatio(Math.min(devicePixelRatio, 2)); $("#sahne").append(cizer.domElement);
sahne.background = new THREE.Color(0x55524b);
sahne.add(new THREE.HemisphereLight(0xfff4e6, 0x4a4038, 0.95));
for (const [x, y, z, g] of [[3, 2.2, 1.6, 2.0], [-3, 2, -2, 1.1]]) {
  const i = new THREE.DirectionalLight(0xffffff, g); i.position.set(x, y, z); sahne.add(i);
}

function ag(n, uv, indeks, mat) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setIndex(new THREE.BufferAttribute(indeks, 1));
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false; return m;
}
const govde = ag(vi.length, al(Float32Array, H.uv), ix, malzeme);
govde.geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(vi.length * 3), 3));
govde.geometry.setAttribute("temelKonum", new THREE.BufferAttribute(new Float32Array(vi.length * 3), 3));
vi.forEach((k, i) => govde.geometry.attributes.temelKonum.array.set(temel.subarray(k * 3, k * 3 + 3), i * 3));
const karinAyarla = karinKur(malzeme);
const giy = giysiEkle(malzeme, H.y);
const doku = new THREE.TextureLoader().load(yol + "goz.png"); doku.colorSpace = THREE.SRGBColorSpace;
const gozler = ag(gvi.length, al(Float32Array, H.guv), al(Uint16Array, H.gix),
  new THREE.MeshStandardMaterial({ map: doku, roughness: 0.25, transparent: true, alphaTest: 0.5 }));
const kisi = new THREE.Group(); kisi.add(govde, gozler); sahne.add(kisi);

let cins = "e"; const durum = { e: {}, k: {} };
const oku = (k, v = 0) => durum[cins][k] ?? v;
function ekle(ad, c) {
  if (!c || !H.t[ad]) return;
  const i = al(Uint16Array, H.t[ad][0]), d = al(Int16Array, H.t[ad][1]);
  for (let k = 0; k < i.length; k++) for (let e = 0; e < 3; e++) P[i[k] * 3 + e] += d[k * 3 + e] * c / 1000;
}
// Hazır biçim hedefleri (MPFB2, CC0). Kadında daha düşük pay; kilo arttıkça kas örtülür.
const KADIN_HAZIR = { gogus: 0.35, karin: 0.7, omuz: 0.6, sirt: 0.5, ustkol: 0.6, onkol: 0.6, uyluk: 0.7, baldir: 0.5, boyun: 0.6 };
const hazirCarpani = (g, kilo) => (cins === "k" ? KADIN_HAZIR[g] : g === "baldir" ? 0.65 : 1) * (1 - 0.5 * Math.max(0, kilo));
// b: sürgü × cinsiyet × kilo payı (hazirCarpani); s = 0.50 * m * b * (1 - 0.5 * max(0, kilo))
function boyunEkle(b) {
  if (!b) return;
  for (const [ad, pay] of BOYUN_HEDEF) {
    const [v, d] = CH[ad];
    const i = new Uint16Array(ctampon, ...v), f = new Int16Array(ctampon, ...d);
    for (let k = 0; k < i.length; k++) for (let e = 0; e < 3; e++) P[i[k] * 3 + e] += f[k * 3 + e] * 0.5 * b * pay / 1000;
  }
}
// Meme boyutu (yalnız kadın): -1 küçük kap, +1 büyük kap hedefi (MPFB2); başka ölçülere bağlı değildir
function memeEkle(m) {
  if (!m) return;
  const [v, d] = CH[m < 0 ? "meme-kucuk" : "meme-buyuk"];
  const i = new Uint16Array(ctampon, ...v), f = new Int16Array(ctampon, ...d), c = (m > 0 ? 0.65 * m : -m) / 1000; // tam büyük kap top gibi durdu: +1 = hedefin %65'i
  for (let k = 0; k < i.length; k++) for (let e = 0; e < 3; e++) P[i[k] * 3 + e] += f[k * 3 + e] * c;
}

// Üst trapez hacmi: boyun yanından omuz ucuna yumuşak yükselti (yapıştırma parça yok, var olan yüzey itilir)
function trapezEkle(m) {
  if (!m) return;
  const c = m * 0.25 * (cins === "k" ? 0.5 : 1), yum = THREE.MathUtils.smoothstep;
  for (let i = 0; i < temel.length; i += 3) {
    const x = Math.abs(temel[i]), y = temel[i + 1];
    if (x > 1.9 || y < 5.2 || y > 7) continue;
    const u = (x - 0.25) / 1.65; if (u <= 0) continue;
    const ny = temelN[i + 1] / (Math.hypot(temelN[i], temelN[i + 1], temelN[i + 2]) || 1);
    const w = Math.sin(Math.PI * Math.pow(u, 0.8)) ** 1.6 * yum(ny, -0.1, 0.7) * yum(y, 5.2, 5.7) * (1 - yum(y, 6.5, 7));
    P[i] += Math.sign(temel[i]) * c * w * 0.15; P[i + 1] += c * w; P[i + 2] -= c * w * 0.2;
  }
}

// Popo boyutu (yalnız kadın): -1..1, MPFB2 buttocks-volume hedefleri. Bel/kalça oran hesabından SONRA eklenir.
function popoEkle(m) {
  if (!m) return;
  const [v, d] = CH[m < 0 ? "popo-kucuk" : "popo-buyuk"];
  const i = new Uint16Array(ctampon, ...v), f = new Int16Array(ctampon, ...d), c = Math.abs(m) / 1000;
  for (let k = 0; k < i.length; k++) for (let e = 0; e < 3; e++) P[i[k] * 3 + e] += f[k * 3 + e] * c;
}

function hazirEkle(g, c) {
  if (!c) return;
  const [v, d] = BH[`${g}-incr`];
  const i = new Uint16Array(btampon, ...v), f = new Int16Array(btampon, ...d);
  for (let k = 0; k < i.length; k++) for (let e = 0; e < 3; e++) P[i[k] * 3 + e] += f[k * 3 + e] * c / 1000;
}
const iki = (ad, v) => ekle(ad + (v < 0 ? "-" : "+"), Math.abs(v));

const ucgen = Uint16Array.from(ix, (i) => vi[i]);
const gevset = gevsetKur(temel.length / 3, ucgen);
const halka = {};
let hesapSayisi = 0, zaman = 0, planli = false, sonAnahtar = "", sonD = {}, not = "", uyari = "", boyYazi = "";
let toplamHesap = 0, hesapMs = 0; // yalnız tam test okur
const bellek = new Map(); // son çözülen bedenler: aynı ayara dönülünce yeniden hesaplanmaz
const BELLEK_SINIRI = 8;

// Kesişme çözücü işçide çalışır; yeni işlem gelirse süren hesap iptal edilir
let isci = null, mesgul = false, isNo = 0;
function iptal() {
  clearTimeout(zaman); isNo++;
  if (mesgul) { isci.terminate(); isci = null; mesgul = false; }
}
function cozdur(anahtar) {
  const no = isNo, hata = (e) => { console.error(e.message ?? e); isci?.terminate(); isci = null; mesgul = false; uyariYaz(not + "Kesişme denetlenemedi."); };
  try {
    if (!isci) {
      isci = new Worker(new URL("./kesisme_isci.js?v=1", import.meta.url), { type: "module" });
      isci.postMessage({ kose: temel.length / 3, ucgen });
    }
    isci.onerror = hata;
    isci.onmessage = ({ data }) => {
      if (data.no !== isNo) return; // eski işlem: geçersiz
      mesgul = false; teshis.kaydet("kesişme düzeltme", data.ms, true);
      P.set(data.P); if (data.once) teshis.olc("ağ güncelleme", ciz);
      const sonuc = not + (!data.once ? "Kesişme yok." : `Kesişme: ${data.once} → ${data.kalan} çift (yerel kayma en çok ${data.mm.toFixed(1)} mm).`);
      bellek.set(anahtar, { P: P.slice(), d: sonD, not, sonuc });
      if (bellek.size > BELLEK_SINIRI) bellek.delete(bellek.keys().next().value);
      uyariYaz(sonuc);
    };
    mesgul = true;
    isci.postMessage({ no, P: P.slice() });
  } catch (e) { hata(e); }
}
const uyariYaz = (m) => { uyari = m; yazilar(); };
function yazilar() {
  const u = $("#uyari"), b = $("#boy");
  if (u) u.textContent = uyari;
  if (b) b.textContent = boyYazi;
}

// Bedeni etkileyen ayarların özeti (ten rengi bedeni değiştirmez)
const anahtarBul = () => cins + JSON.stringify(Object.entries(durum[cins])
  .filter(([k, v]) => k !== "ten" && (k.startsWith("kas_") || v !== (k === "koken" ? 0.5 : 0))).sort());
// Sürgü olayları kare başına bir hesaba indirilir
function planla() {
  if (planli) return;
  planli = true; requestAnimationFrame(() => { planli = false; guncelle(); });
}
const referans = {}; // cinsiyetin temel bedeni (bir kez hesaplanır)

// d: uygulanacak sürgü değerleri; sonuç P'ye yazılır
function bicimle(d) {
  P.set(temel);
  const oku = (k, v = 0) => d[k] ?? v;
  const koken = oku("koken", 0.5), yas = oku("yas");
  for (const [e, c] of [["asya", 1 - koken], ["kafkas", koken]]) { ekle(`${cins}.${e}`, c); ekle(`${cins}.${e}.yas`, c * yas); }
  for (const k of ["kilo", "kas", "boy"]) iki(`${cins}.${k}`, oku(k));
  for (const [, , k] of H.s) iki(k, oku(k));
  ekle("goz-kisik+", oku("goz-kisik"));
  duzeltmeEkle(P, cins, d);
  for (const [g] of BOLGE) {
    const c = oku(`b.${g}`) * hazirCarpani(g, oku("kilo"));
    if (g === "boyun") boyunEkle(c); else hazirEkle(g, c);
  }
  if (cins === "k") memeEkle(oku("meme"));
}

function guncelle() {
  karinAyarla(oku("karinKasi"), oku("kilo"), cins);
  kasUygula();
  const anahtar = anahtarBul();
  if (anahtar === sonAnahtar) return;
  sonAnahtar = anahtar; iptal();
  const hazir = bellek.get(anahtar);
  if (hazir) { // daha önce çözüldü
    P.set(hazir.P); hesapSayisi = 0; sonD = hazir.d; not = hazir.not; uyari = hazir.sonuc;
  } else {
    const bas = performance.now();
    teshis.olc("şekillendirme", () => {
      if (!referans[cins]) { bicimle({}); referans[cins] = P.slice(); }
      halka[cins] ??= halkalar(referans[cins], ucgen);
      const d = dengele(etkinDegerler(cins, durum[cins], H.s));
      let oran = { d, sinirli: false };
      hesapSayisi = 0;
      const say = (x) => { hesapSayisi++; toplamHesap++; bicimle(x); };
      if (ayar.oran) oran = oranla(cins, d, say, P, halka[cins]); else say(d);
      if (ayar.yumusat) gevset(P, referans[cins]);
      if (cins === "k") popoEkle(d.popo ?? 0);
      trapezEkle(durum[cins].kas_trapez ?? 0.5);
      sonD = oran.d;
      not = oran.sinirli ? `Bel/kalça oranı sınırı devrede (${oran.oran.toFixed(2)}). ` : "";
    });
    hesapMs += performance.now() - bas;
    uyari = not + (ayar.cozucu ? "Kesişme denetleniyor…" : "Test: kesişme çözücü kapalı.");
    if (ayar.cozucu) zaman = setTimeout(() => cozdur(anahtar), 350); // sürgü durunca
  }
  teshis.olc("ağ güncelleme", ciz);
  degerleriYaz(sonD); yazilar();
}

// Her sürgünün yanında gerçekte uygulanan değer; kısılmışsa renkli
function degerleriYaz(d) {
  for (const o of document.querySelectorAll("#panel output")) {
    const k = o.dataset.k, v = +o.dataset.v, ham = durum[cins][k] ?? v;
    let e = d[k] ?? ham;
    if (k.startsWith("b.")) e *= hazirCarpani(k.slice(2), oku("kilo"));
    o.textContent = (+e).toFixed(2);
    o.className = Math.abs(e - ham) > 0.005 ? "kisik" : "";
  }
}
function ciz() {
  // Normaller özgün köşelerde: UV dikişinde ışık çizgisi oluşmaz
  N.fill(0);
  for (let i = 0; i < ix.length; i += 3) {
    const a = vi[ix[i]] * 3, b = vi[ix[i + 1]] * 3, c = vi[ix[i + 2]] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2];
    const wx = P[c] - P[a], wy = P[c + 1] - P[a + 1], wz = P[c + 2] - P[a + 2];
    const n = [uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx];
    for (const k of [a, b, c]) for (let e = 0; e < 3; e++) N[k + e] += n[e];
  }
  const g = govde.geometry.attributes;
  let alt = Infinity, ust = -Infinity;
  for (let i = 0; i < vi.length; i++) {
    const k = vi[i] * 3;
    g.position.array.set(P.subarray(k, k + 3), i * 3);
    const l = Math.hypot(N[k], N[k + 1], N[k + 2]) || 1;
    g.normal.setXYZ(i, N[k] / l, N[k + 1] / l, N[k + 2] / l);
    alt = Math.min(alt, P[k + 1]); ust = Math.max(ust, P[k + 1]);
  }
  g.position.needsUpdate = g.normal.needsUpdate = true;
  govde.geometry.boundingSphere = govde.geometry.boundingBox = null; // çift dokunuş için
  const olcek = {};
  for (const [e, [a, b, d]] of Object.entries(H.gozOlcek)) {
    const n = "xyz".indexOf(e); olcek[n] = Math.abs(P[a * 3 + n] - P[b * 3 + n]) / d;
  }
  const q = gozler.geometry.attributes.position;
  for (let i = 0; i < gvi.length; i++) {
    const r = gvi[i] * 9;
    for (let e = 0; e < 3; e++) {
      let s = goz[r + 6 + e] * olcek[e];
      for (let j = 0; j < 3; j++) s += goz[r + 3 + j] * P[goz[r + j] * 3 + e];
      q.array[i * 3 + e] = s;
    }
  }
  q.needsUpdate = true; gozler.geometry.computeVertexNormals();
  kisi.scale.setScalar(0.1); kisi.position.y = -alt * 0.1;
  boyYazi = `Boy: ${Math.round((ust - alt) * 10)} cm · beden hesabı: ${hesapSayisi} kez`;
}

// Ten köşe rengi (CC0 cilt dokusu henüz yok); iç giysi giysi.js'te
function boya() {
  const ten = new THREE.Color(oku("ten", "#b98a6b")), dud = ten.clone().lerp(new THREE.Color("#8c3f3c"), 0.6), r = new THREE.Color();
  for (let i = 0; i < vi.length; i++) {
    r.copy(ten).lerp(dud, dudak[i] / 255);
    govde.geometry.attributes.color.setXYZ(i, r.r, r.g, r.b);
  }
  govde.geometry.attributes.color.needsUpdate = true;
  giy(cins);
}

// Uç değerlerde bozulan sürgülerin güvenli sınırı [en az, en çok] (K2.1 ölçümü ve gözle inceleme)
const SINIR = {
  "forehead-scale-vert|decr": [-1, 0.5], // sivri (koni) kafa
  "cheek-bones|decr": [-1, 0.5], // elmacıkta yumru
  "chin-prominent|decr": [-1, 0.6], // çenede yumru
  "eye-epicanthus|out": [-0.5, 1], // iç göz köşesinde büzülme
  "mouth-lowerlip-volume|decr": [-1, 0.4], // dudak ağları birbirine giriyor
  "measure-calf-circ|decr": [-1, 0.6], // balon gibi baldır
};

const ERKEK_SINIR = { "measure-bust-circ|decr": [-1, 0.4] }; // 0.5 üstü kadınsı göğüs biçimi veriyor

const kameraci = kameraKur(kamera, cizer.domElement, govde, () => bak(false));
function bak(yuz) {
  const tepe = new THREE.Box3().setFromBufferAttribute(govde.geometry.attributes.position).max.y * 0.1 + kisi.position.y;
  kameraci.git(yuz ? tepe - 0.13 : tepe / 2, yuz ? 0.9 : 4.3);
}
// Kalite: yalnız ekran piksel oranı. Beden ağı her seviyede aynı.
const dokunmatik = matchMedia("(pointer: coarse)").matches;
const KALITE = { dusuk: ["Düşük", 1], orta: ["Orta", 1.5], yuksek: ["Yüksek", 2] };
let kalite = !dokunmatik ? "yuksek" : (navigator.deviceMemory ?? 4) <= 2 ? "dusuk" : "orta";
try { const k = localStorage.getItem("atolyeKaliteB3"); if (KALITE[k]) kalite = k; } catch {}
function kaliteSec(k) {
  kalite = k; const oran = KALITE[k][1];
  kas.cozunurluk({ dusuk: 512, orta: 1024, yuksek: 1536 }[k]);
  cizer.setPixelRatio(ayar.keskin ? Math.min(devicePixelRatio, oran) : 1);
  try { localStorage.setItem("atolyeKaliteB3", k); } catch {}
}
// Teşhis ekranının atölyeye eriştiği yer (elle anahtarlar ve otomatik test)
const teshisUyg = {
  ayar,
  kaliteAdi: () => KALITE[kalite][0],
  uygula(yeniAyar) {
    Object.assign(ayar, yeniAyar);
    cizer.setPixelRatio(ayar.keskin ? Math.min(devicePixelRatio, KALITE[kalite][1]) : 1);
    iptal(); bellek.clear(); sonAnahtar = ""; guncelle();
  },
  durumAl: () => ({ ...durum[cins] }),
  durumKoy(d) { durum[cins] = { ...d }; iptal(); bellek.clear(); sonAnahtar = ""; boya(); guncelle(); panel(); },
  kasAyarla(v) { tumKas(v); planla(); },
  surgu(k, v) { durum[cins][k] = v; planla(); },
};
const tumKas = (v) => { for (const [k] of BOLGE.slice(0, -1)) durum[cins][`b.${k}`] = v; };
let sekme = "Vücut";
function panel() {
  const p = $("#panel"); p.innerHTML = "";
  const dugme = (ad, f, acik) => { const b = document.createElement("button"); b.textContent = ad; b.onclick = f; if (acik) b.className = "acik"; p.append(b); };
  const yenile = () => { boya(); planla(); panel(); };
  dugme("Erkek", () => { cins = "e"; yenile(); }, cins === "e");
  dugme("Kadın", () => { cins = "k"; yenile(); }, cins === "k");
  dugme("Sıfırla", () => { durum[cins] = {}; yenile(); });
  p.append(document.createElement("br"));
  for (const s of ["Yüz", "Vücut"]) dugme(s, () => { sekme = s; panel(); bak(s === "Yüz"); }, sekme === s);
  p.insertAdjacentHTML("beforeend", '<div id="boy"></div><div id="uyari"></div><small>Sağdaki sayı gerçekte uygulanan değerdir; sarı ise otomatik kısılmıştır.</small><br><small>Tek parmak: döndür · İki parmak: yaklaş ve kaydır · Çift dokun: o noktaya git</small>');
  const surgu = (ad, k, min, v, tip = "range", max = 1) => {
    const l = document.createElement("label"), i = document.createElement("input");
    i.type = tip; if (tip === "range") Object.assign(i, { min, max, step: 0.02 });
    i.value = oku(k, v); i.dataset.k = k;
    i.oninput = () => {
      durum[cins][k] = tip === "range" ? +i.value : i.value;
      if (tip !== "range") boya();
      else planla();
    };
    l.append(ad, i);
    if (tip === "range") { const o = document.createElement("output"); o.dataset.k = k; o.dataset.v = v; l.append(o); }
    p.append(l);
  };
  if (sekme === "Vücut") {
    surgu("Boy", "boy", -1, 0); surgu("Kilo", "kilo", -1, 0); surgu("Kas hacmi", "kas", -1, 0);
    surgu("Yaş (genç → yaşlı)", "yas", 0, 0); surgu("Köken (Asya → Kafkas)", "koken", 0, 0.5);
    surgu("Ten rengi", "ten", 0, "#b98a6b", "color");
  }
  if (sekme === "Yüz") surgu("Göz kısıklığı", "goz-kisik", 0, 0);
  if (sekme === "Vücut") {
    const uygulaHepsi = () => { panel(); planla(); };
    p.insertAdjacentHTML("beforeend", "<b>Kas belirginliği</b><br>");
    dugme("Tüm kaslar", () => { tumKas(1); uygulaHepsi(); }); dugme("Kasları kapat", () => { tumKas(0); uygulaHepsi(); });
    dugme("Güçlü doğal", () => { tumKas(0); durum[cins].kas = 0.4; tumKas(0.5); uygulaHepsi(); });
    for (const [k, ad] of BOLGE.slice(0, -1)) surgu(ad, `b.${k}`, 0, 0);
  }
  p.insertAdjacentHTML("beforeend", "<b>Biçim</b>");
  if (sekme === "Vücut") surgu("Kas bağlantısı", "baglanti", 0, 0.7);
  if (sekme === "Vücut") surgu("Boyun kasları", "kas_boyun", 0, 0.5);
  if (sekme === "Vücut") surgu("Omuz üstü (trapez)", "kas_trapez", 0, 0.5);
  if (sekme === "Vücut") surgu("El kasları", "kas_el", 0, 0.5);
  if (sekme === "Vücut") surgu("Ayak kasları", "kas_ayak", 0, 0.5);
  if (sekme === "Yüz") surgu("Yüz kasları", "kas_yuzk", 0, 0.5);
  if (sekme === "Vücut") surgu("Boyun Biçimi", "b.boyun", 0, 0);
  if (sekme === "Vücut") surgu("Karın kası", "karinKasi", 0, 0);
  if (sekme === "Vücut" && cins === "k") surgu("Meme boyutu", "meme", -1, 0);
  if (sekme === "Vücut" && cins === "k") surgu("Popo boyutu", "popo", -1, 0);
  for (const [g, ad, k] of H.s) if (g === sekme) { const [az, cok] = (cins === "e" ? ERKEK_SINIR[k] : null) ?? SINIR[k] ?? [-1, 1]; surgu(ad, k, az, 0, "range", cok); }
  p.insertAdjacentHTML("beforeend", "<br><b>Kalite</b><br>");
  for (const [k, [ad]] of Object.entries(KALITE)) dugme(ad, () => { kaliteSec(k); panel(); }, kalite === k);
  degerleriYaz(sonD); yazilar();
}
new ResizeObserver(() => {
  const e = $("#sahne"); cizer.setSize(e.clientWidth, e.clientHeight);
  kamera.aspect = e.clientWidth / e.clientHeight; kamera.updateProjectionMatrix();
}).observe($("#sahne"));
kaliteSec(kalite); boya(); guncelle(); panel(); bak(false);
panelKur(teshis, teshisUyg, cizer, $("#sahne"));
olcumKur($("#sahne"), kamera, cizer, () => `${cins === "e" ? "erkek" : "kadın"} · kalite ${teshisUyg.kaliteAdi()}`);
// Tam testin atölyeye eriştiği yer (b3_test.js). Sürgüler gerçek girdi olayıyla oynatılır.
const surguOyna = (k, v) => {
  const i = $(`#panel input[data-k="${k}"]`);
  if (!i) throw new Error(`Sürgü bulunamadı: ${k}`);
  i.value = v; i.dispatchEvent(new Event("input"));
};
cizer.setAnimationLoop(() => {
  teshis.kare();
  teshis.ciz(() => cizer.render(sahne, kamera));
});

// K3 sayfası (k3.js) bedeni buradan okur
export const k3Kopru = { temel, P, vi, govde, gozler, kisi, $, cizer, sahne };
