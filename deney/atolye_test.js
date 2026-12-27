import * as THREE from "three";
// TEST SAYFASI (atolye_b2.js kopyası): eski kabartma, yeni hazır hedef ve ikisi birlikte seçilebilir.
import { KASLAR, KADIN_CARPAN, kasKur } from "../atolye/js/kas.js?v=8";
import { testKur } from "./oto_test.js?v=1";
import { halkalar, oranla } from "../atolye/js/oran.js?v=1";
import { giysiEkle } from "../atolye/js/giysi.js?v=5";
import { teshisKur } from "../atolye/js/teshis.js?v=1";
import { panelKur } from "../atolye/js/teshis_panel_b2.js?v=1";
import { kameraKur } from "../atolye/js/kamera.js?v=2";
import { etkinDegerler, duzeltmeEkle, gevsetKur } from "../atolye/js/duzeltme.js?v=1";
const yol = "atolye/model/", $ = (s) => document.querySelector(s);
let H, tampon, BH, btampon;
try {
  H = await (await fetch(yol + "veri.json?v=2")).json();
  tampon = await (await fetch(yol + "veri.bin?v=2")).arrayBuffer();
  BH = await (await fetch(yol + "b2_hedef.json?v=1")).json();
  btampon = await (await fetch(yol + "b2_hedef.bin?v=1")).arrayBuffer();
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
// Meme bölgesi (eski kabartma için; atolye.js ile aynı)
const meme = new Float32Array(temel.length / 3);
{
  const ad = "measure-bust-circ|decr+", i = al(Uint16Array, H.t[ad][0]), d = al(Int16Array, H.t[ad][1]);
  const b = Array.from(i, (_, k) => Math.hypot(d[k * 3], d[k * 3 + 1], d[k * 3 + 2])), tepe = Math.max(...b);
  i.forEach((v, k) => { if (temel[v * 3 + 2] > 0.3) meme[v] = THREE.MathUtils.smoothstep(b[k] / tepe, 0.12, 0.45); });
}
const teshis = teshisKur(cizer);
const ayar = { cozucu: true, yumusat: true, oran: true, keskin: true }; // test anahtarları (kaydedilmez)
const kas = kasKur(cizer, temel, temelN, vi, al(Float32Array, H.uv), ix, meme, teshis);
const malzeme = kas.malzeme;
let sistem = "yeni"; // "eski" | "yeni" | "birlikte"
const BOLGE = [["omuz", "Omuz"], ["gogus", "Göğüs"], ["sirt", "Sırt"], ["karin", "Karın sıkılığı"],
  ["ustkol", "Üst kol"], ["onkol", "Ön kol"], ["uyluk", "Uyluk"], ["baldir", "Baldır"]];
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
const KADIN_HAZIR = { gogus: 0.35, karin: 0.7, omuz: 0.6, sirt: 0.5, ustkol: 0.6, onkol: 0.6, uyluk: 0.7, baldir: 0.5 };
const hazirCarpani = (g, kilo) => (cins === "k" ? KADIN_HAZIR[g] : g === "baldir" ? 0.65 : 1) * (1 - 0.5 * Math.max(0, kilo));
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
let zaman = 0, planli = false, sonAnahtar = "", sonD = {}, not = "", uyari = "", boyYazi = "";
const bellek = new Map(); // son çözülen bedenler: aynı ayara dönülünce yeniden hesaplanmaz
const BELLEK_SINIRI = 8;

// Kesişme çözücü işçide çalışır; yeni işlem gelirse süren hesap iptal edilir
let isci = null, mesgul = false, isNo = 0;
function iptal() {
  clearTimeout(zaman); zaman = 0; isNo++;
  if (mesgul) { isci.terminate(); isci = null; mesgul = false; }
}
function cozdur(anahtar) {
  const no = isNo, hata = (e) => { console.error(e.message ?? e); isci?.terminate(); isci = null; mesgul = false; uyariYaz(not + "Kesişme denetlenemedi."); };
  try {
    if (!isci) {
      isci = new Worker(new URL("../atolye/js/kesisme_isci.js?v=1", import.meta.url), { type: "module" });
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
const anahtarBul = () => cins + sistem + JSON.stringify(Object.entries(durum[cins])
  .filter(([k, v]) => !k.startsWith("kas.") && k !== "ten" && v !== (k === "koken" ? 0.5 : 0)).sort());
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
  if (sistem !== "eski") for (const [g] of BOLGE) hazirEkle(g, oku(`b.${g}`) * hazirCarpani(g, oku("kilo")));
}

function guncelle() {
  const anahtar = anahtarBul();
  if (anahtar === sonAnahtar) return;
  sonAnahtar = anahtar; iptal();
  const hazir = bellek.get(anahtar);
  if (hazir) { // daha önce çözüldü
    P.set(hazir.P); sonD = hazir.d; not = hazir.not; uyari = hazir.sonuc;
  } else {
    teshis.olc("şekillendirme", () => {
      if (!referans[cins]) { bicimle({}); referans[cins] = P.slice(); }
      halka[cins] ??= halkalar(referans[cins], ucgen);
      const d = etkinDegerler(cins, durum[cins], H.s);
      let oran = { d, sinirli: false };
      if (ayar.oran) oran = oranla(cins, d, bicimle, P, halka[cins]); else bicimle(d);
      if (ayar.yumusat) gevset(P, referans[cins]);
      sonD = oran.d;
      not = oran.sinirli ? `Bel/kalça oranı sınırı devrede (${oran.oran.toFixed(2)}). ` : "";
    });
    uyari = not + (ayar.cozucu ? "Kesişme denetleniyor…" : "Test: kesişme çözücü kapalı.");
    if (ayar.cozucu) zaman = setTimeout(() => { zaman = 0; cozdur(anahtar); }, 350); // sürgü durunca
  }
  teshis.olc("ağ güncelleme", ciz);
  kasiUygula(); degerleriYaz(sonD); yazilar();
}

// Her sürgünün yanında gerçekte uygulanan değer; kısılmışsa renkli
function degerleriYaz(d) {
  for (const o of document.querySelectorAll("#panel output")) {
    const k = o.dataset.k, v = +o.dataset.v, ham = durum[cins][k] ?? v;
    let e = d[k] ?? ham;
    if (k.startsWith("kas.")) e = ham * kasCarpani(k.slice(4));
    if (k.startsWith("b.")) e = ham * hazirCarpani(k.slice(2), oku("kilo"));
    o.textContent = (+e).toFixed(2);
    o.className = Math.abs(e - ham) > 0.005 ? "kisik" : "";
  }
}
// Eski kabartma (atolye.js ile aynı kurallar)
const kasCarpani = (k) => (cins === "k" ? KADIN_CARPAN[k] : 1) * (1 - 0.5 * Math.max(0, oku("kilo")));
function kasiUygula() {
  kas.golge(sistem !== "yeni");
  kas.ayarla((k) => (sistem === "yeni" ? 0 : oku(`kas.${k}`) * kasCarpani(k)), cins === "k");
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
  boyYazi = `Boy: ${Math.round((ust - alt) * 10)} cm`;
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
const KALITE = { dusuk: ["Düşük", 1, 512], orta: ["Orta", 1.5, 1024], yuksek: ["Yüksek", 2, dokunmatik ? 1536 : 2048] };
let kalite = !dokunmatik ? "yuksek" : (navigator.deviceMemory ?? 4) <= 2 ? "dusuk" : "orta";
try { const k = localStorage.getItem("atolyeKaliteTest"); if (KALITE[k]) kalite = k; } catch {}
function kaliteSec(k) {
  kalite = k; const oran = KALITE[k][1];
  cizer.setPixelRatio(ayar.keskin ? Math.min(devicePixelRatio, oran) : 1);
  kas.cozunurluk(KALITE[k][2]); kasiUygula();
  try { localStorage.setItem("atolyeKaliteTest", k); } catch {}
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
  kasAyarla(v) { tumKas(v); kasiUygula(); planla(); },
  surgu(k, v) { durum[cins][k] = v; planla(); },
};
const tumKas = (v) => { for (const [k] of BOLGE) durum[cins][`b.${k}`] = v; for (const [k] of KASLAR) durum[cins][`kas.${k}`] = v; };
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
      else if (k.startsWith("kas.")) { kasiUygula(); degerleriYaz(sonD); }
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
    p.append(document.createElement("br"));
    for (const [k, ad] of [["eski", "Sistem: eski"], ["yeni", "yeni"], ["birlikte", "birlikte"]])
      dugme(ad, () => { sistem = k; panel(); planla(); }, sistem === k);
    if (sistem !== "eski") { p.insertAdjacentHTML("beforeend", "<br><b>Yeni (hazır hedef)</b>"); for (const [k, ad] of BOLGE) surgu(ad, `b.${k}`, 0, 0); }
    if (sistem !== "yeni") { p.insertAdjacentHTML("beforeend", "<br><b>Eski kabartma</b>"); for (const [k, ad] of KASLAR) surgu(ad, `kas.${k}`, 0, 0); }
  }
  p.insertAdjacentHTML("beforeend", "<b>Biçim</b>");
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
// Otomatik testin atölyeye eriştiği yer
function durumUygula() { boya(); guncelle(); kasiUygula(); }
testKur({
  kutu: $("#sahne"), teshis, cizer, sahne, kamera, vi, temel, P,
  uygula(c, s, seviye, hacim) { cins = c; sistem = s; durum[c] = { kas: hacim }; tumKas(seviye); durumUygula(); },
  seviye(v) { tumKas(v); kasiUygula(); planla(); },
  hazir: () => !planli && !zaman && !mesgul && (sistem === "yeni" || !KASLAR.some(([k]) => oku(`kas.${k}`) > 0) || kas.hazir()),
  bellekSil() { bellek.clear(); sonAnahtar = ""; },
  bak: () => bak(false),
  yerY: () => kisi.position.y,
  boyYuksekligi: () => new THREE.Box3().setFromBufferAttribute(govde.geometry.attributes.position).max.y * 0.1 + kisi.position.y,
  boyutGeri() { const e = $("#sahne"); cizer.setSize(e.clientWidth, e.clientHeight); },
  ayarYazisi() {
    const yaz = (liste, on, carp) => liste.map(([k]) => `${k} ${(oku(`${on}.${k}`) * carp(k)).toFixed(2)}`).join(", ");
    const p = [];
    if (sistem !== "eski") p.push("Yeni, uygulanan: " + yaz(BOLGE, "b", (k) => hazirCarpani(k, oku("kilo"))));
    if (sistem !== "yeni") p.push(`Eski: ${KASLAR.length} grup, sürgü ${oku("kas.gogus")}${cins === "k" ? " (kadın çarpanı uygulanır)" : ""}`);
    return p.join(" | ");
  },
  cihaz: () => ({ tarayici: navigator.userAgent, ekran: `${screen.width}x${screen.height}`, pikselOrani: devicePixelRatio,
    cizimPikselOrani: cizer.getPixelRatio(), cizimAlani: `${cizer.domElement.width}x${cizer.domElement.height}`, kalite: KALITE[kalite][0],
    kasDokusu: KALITE[kalite][2], cekirdek: navigator.hardwareConcurrency ?? "?", bellekSinifiGB: navigator.deviceMemory ?? "?" }),
  sakla: () => ({ cins, sistem, durum: structuredClone(durum) }),
  geri(x) { cins = x.cins; sistem = x.sistem; Object.assign(durum, x.durum); bellek.clear(); sonAnahtar = ""; durumUygula(); panel(); bak(false); },
});
cizer.setAnimationLoop(() => {
  teshis.kare();
  teshis.ciz(() => cizer.render(sahne, kamera));
});
