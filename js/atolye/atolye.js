import * as THREE from "three";
import { KASLAR, kasAyarla, kasMalzemesi } from "./kas.js?v=2";
import { kameraKur } from "./kamera.js?v=2";
const yol = "model/atolye/", $ = (s) => document.querySelector(s);
let H, tampon;
try {
  H = await (await fetch(yol + "veri.json?v=2")).json();
  tampon = await (await fetch(yol + "veri.bin?v=2")).arrayBuffer();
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
const kose = (dizi) => { const d = new Float32Array(vi.length * 3); vi.forEach((k, i) => d.set(dizi.subarray(k * 3, k * 3 + 3), i * 3)); return new THREE.BufferAttribute(d, 3); };
const kas = kasMalzemesi(kose(temel), kose(temelN));
const sahne = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(30, 1, 0.05, 50);
const cizer = new THREE.WebGLRenderer({ antialias: true });
cizer.setPixelRatio(Math.min(devicePixelRatio, 2)); $("#sahne").append(cizer.domElement);
sahne.background = new THREE.Color(0x55524b);
sahne.add(new THREE.HemisphereLight(0xfff4e6, 0x4a4038, 1.2));
for (const [x, y, z, g] of [[2.5, 3, 2, 1.8], [-3, 2, -2, 1.0]]) {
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
const govde = ag(vi.length, al(Float32Array, H.uv), ix, kas.malzeme);
for (const [ad, a] of Object.entries(kas.ozellikler)) govde.geometry.setAttribute(ad, a);
govde.geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(vi.length * 3), 3));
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
const iki = (ad, v) => ekle(ad + (v < 0 ? "-" : "+"), Math.abs(v));

function guncelle() {
  P.set(temel);
  const koken = oku("koken", 0.5), yas = oku("yas");
  for (const [e, c] of [["asya", 1 - koken], ["kafkas", koken]]) { ekle(`${cins}.${e}`, c); ekle(`${cins}.${e}.yas`, c * yas); }
  for (const k of ["kilo", "kas", "boy"]) iki(`${cins}.${k}`, oku(k));
  for (const [, , k] of H.s) iki(k, oku(k));
  ekle("goz-kisik+", oku("goz-kisik"));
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
  kasAyarla((k) => oku(`kas.${k}`));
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
  $("#boy").textContent = `Boy: ${Math.round((ust - alt) * 10)} cm`;
}

// Ten ve iç giysi köşe rengi (CC0 cilt dokusu henüz yok)
function boya() {
  const ten = new THREE.Color(oku("ten", "#b98a6b")), dud = ten.clone().lerp(new THREE.Color("#8c3f3c"), 0.6);
  const kumas = new THREE.Color("#4b4a45"), r = new THREE.Color(), { kalca, diz, boyun } = H.y;
  for (let i = 0; i < vi.length; i++) {
    const x = Math.abs(temel[vi[i] * 3]), y = temel[vi[i] * 3 + 1];
    const sort = x < 2.2 && y > kalca - (kalca - diz) * 0.3 && y < kalca + (cins === "e" ? 0.45 : 0.9);
    const ust = cins === "k" && x < 1.7 && y > boyun - 2.9 && y < boyun - 1.4;
    r.copy(sort || ust ? kumas : ten); if (!sort && !ust) r.lerp(dud, dudak[i] / 255);
    govde.geometry.attributes.color.setXYZ(i, r.r, r.g, r.b);
  }
  govde.geometry.attributes.color.needsUpdate = true;
}


const kameraci = kameraKur(kamera, cizer.domElement, govde, () => bak(false));
function bak(yuz) {
  const tepe = new THREE.Box3().setFromBufferAttribute(govde.geometry.attributes.position).max.y * 0.1 + kisi.position.y;
  kameraci.git(yuz ? tepe - 0.13 : tepe / 2, yuz ? 0.9 : 4.3);
}
let sekme = "Vücut";
function panel() {
  const p = $("#panel"); p.innerHTML = "";
  const dugme = (ad, f, acik) => { const b = document.createElement("button"); b.textContent = ad; b.onclick = f; if (acik) b.className = "acik"; p.append(b); };
  const yenile = () => { boya(); guncelle(); panel(); };
  dugme("Erkek", () => { cins = "e"; yenile(); }, cins === "e");
  dugme("Kadın", () => { cins = "k"; yenile(); }, cins === "k");
  dugme("Sıfırla", () => { durum[cins] = {}; yenile(); });
  p.append(document.createElement("br"));
  for (const s of ["Yüz", "Vücut"]) dugme(s, () => { sekme = s; panel(); bak(s === "Yüz"); }, sekme === s);
  p.insertAdjacentHTML("beforeend", '<div id="boy"></div><small>Tek parmak: döndür · İki parmak: yaklaş ve kaydır · Çift dokun: o noktaya git</small>');
  const surgu = (ad, k, min, v, tip = "range") => {
    const l = document.createElement("label"), i = document.createElement("input");
    i.type = tip; if (tip === "range") Object.assign(i, { min, max: 1, step: 0.02 });
    i.value = oku(k, v); i.dataset.k = k;
    i.oninput = () => { durum[cins][k] = tip === "range" ? +i.value : i.value; tip === "range" ? guncelle() : boya(); };
    l.append(ad, i); p.append(l);
  };
  if (sekme === "Vücut") {
    surgu("Boy", "boy", -1, 0); surgu("Kilo", "kilo", -1, 0); surgu("Kas hacmi", "kas", -1, 0);
    surgu("Yaş (genç → yaşlı)", "yas", 0, 0); surgu("Köken (Asya → Kafkas)", "koken", 0, 0.5);
    surgu("Ten rengi", "ten", 0, "#b98a6b", "color");
  }
  if (sekme === "Yüz") surgu("Göz kısıklığı", "goz-kisik", 0, 0);
  p.insertAdjacentHTML("beforeend", "<b>Kas belirginliği</b>");
  for (const [k, ad, g = "Vücut"] of KASLAR) if (g === sekme) surgu(ad, `kas.${k}`, 0, 0);
  p.insertAdjacentHTML("beforeend", "<b>Biçim</b>");
  for (const [g, ad, k] of H.s) if (g === sekme) surgu(ad, k, -1, 0);
  guncelle();
}
new ResizeObserver(() => {
  const e = $("#sahne"); cizer.setSize(e.clientWidth, e.clientHeight);
  kamera.aspect = e.clientWidth / e.clientHeight; kamera.updateProjectionMatrix();
}).observe($("#sahne"));
boya(); panel(); bak(false);
let n = 0, son = performance.now();
cizer.setAnimationLoop((t) => {
  cizer.render(sahne, kamera); n++;
  if (t - son > 500) { $("#fps").textContent = `${Math.round(n * 1000 / (t - son))} FPS`; n = 0; son = t; }
});
