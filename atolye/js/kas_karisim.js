// Kas belirginliği. Kas yerleşimi (alan) arka planda BİR KEZ hesaplanır (kas_isci.js); sürgü değişince
// yükseklik haritası tek ve ucuz bir GPU geçişiyle birleştirilir. Her karede yalnız bu harita okunur.
import * as THREE from "three";
import { KASLAR, KEMIK, kaslariYaz } from "./kas_verisi.js?v=3";
export { KASLAR };

// Kadında kas kabartısı daha yumuşaktır (yağ tabakası). Değerler sanatsal seçimdir, ölçüm değildir.
export const KADIN_CARPAN = { yuzk: 0.6, boyun: 0.6, trapez: 0.5, omuz: 0.7, gogus: 0.6, karin: 0.65, sira: 0.35, bel: 0.6,
  sirt: 0.55, kalca: 0.8, pazi: 0.6, arka: 0.6, onkol: 0.6, el: 0.6, ustb: 0.7, arkab: 0.65, altb: 0.75, ayak: 0.8 };

const GEN = 1.35, V3 = (a) => new THREE.Vector3(...a);

function noktalar(temel, vi, ix) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(vi.length * 3);
  vi.forEach((k, i) => p.set(temel.subarray(k * 3, k * 3 + 3), i * 3));
  g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setIndex(new THREE.BufferAttribute(ix, 1));
  const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })), isin = new THREE.Raycaster();
  // Işının çarptığı ilk yüzey; bulunamazsa en yakın köşe
  const vur = (o, d) => {
    isin.set(o, d.normalize()); const h = isin.intersectObject(mesh).find((v) => v.distance > 0.03);
    if (h) return { p: h.point, n: h.face.normal.clone() };
    const q = o.clone().addScaledVector(d, 0.3); return { p: q, n: d.clone() };
  };
  // Normal hep dışa: ışın içten çıkıyorsa ışınla aynı, dıştan geliyorsa ters yönde
  const at = (o, d, icten = true) => { const s = vur(o, d.clone()); if (s.n.dot(d) < 0 === icten) s.n.negate(); return s; };
  const on = (x, y) => at(new THREE.Vector3(x, y, 8), new THREE.Vector3(0, 0, -1), false);
  const ark = (x, y) => at(new THREE.Vector3(x, y, -8), new THREE.Vector3(0, 0, 1), false);
  const cev = (y, a) => { // dışarıdan merkeze: kollar arada kalmasın diye merkeze yakından başlar
    const d = new THREE.Vector3(Math.sin(a * Math.PI / 180), 0, Math.cos(a * Math.PI / 180));
    return at(new THREE.Vector3(0, y, y > 5 ? -0.05 : 0.2), d);
  };
  const uz = (ad, t, a) => {
    const [A, B] = KEMIK[ad].map(V3), e = B.clone().sub(A).normalize();
    const z = new THREE.Vector3(0, 0, 1); z.addScaledVector(e, -z.dot(e)).normalize();
    const dis = new THREE.Vector3().crossVectors(e, z); if (dis.x < 0) dis.negate();
    const d = z.multiplyScalar(Math.cos(a * Math.PI / 180)).addScaledVector(dis, Math.sin(a * Math.PI / 180));
    return at(A.clone().lerp(B, t), d);
  };
  // El ve ayak: üstten/dıştan bakan kirişler
  const el = (a, b, u, yon) => at(V3(a).lerp(V3(b), u), yon.clone());
  const bilek = [4.31, 2.45, 1.76], sirt = new THREE.Vector3(0.7, 0.7, -0.1), ic = sirt.clone().negate();
  const uclar = [[4.45, 2.0, 2.45], [4.64, 1.92, 2.45], [4.62, 1.84, 2.65], [4.45, 1.82, 2.78]];
  const nk = {
    parmak: uclar.map((u) => [el(bilek, u, 0.2, sirt), el(bilek, u, 0.95, sirt)]),
    bas: [0.1, 0.5, 0.95].map((u) => el(bilek, [4.09, 2.26, 2.37], u, ic)),
    serce: [0.1, 0.45, 0.85].map((u) => el(bilek, [4.45, 1.82, 2.78], u, ic)),
    ayak: [0.05, 0.3, 0.55, 0.8].map((u) => [0.35, 1.25].map((z) => at(new THREE.Vector3(2.05 + u * (0.2 + z * 0.3), -6.9, z), new THREE.Vector3(0, -1, 0), false))),
  };
  return { on, ark, cev, uz, nk };
}

// Kas listesi: işçiye gönderilecek düz sayılar
function kasListesi(liste) {
  // Kol, bacak ve el kasları geniş ve yayvan olur; komşular birbirine değince aralarında oluk oluşur
  const genis = { pazi: 1.55, arka: 1.55, onkol: 1.55, ustb: 1.6, arkab: 1.6, altb: 1.45, omuz: 1.25, kalca: 1.15, el: 1.0, ayak: 0.9 };
  const alcak = { pazi: 0.75, arka: 0.75, onkol: 0.65, ustb: 0.8, arkab: 0.75, altb: 0.7, el: 0.6, ayak: 0.55, boyun: 0.55, yuzk: 0.5 };
  return liste.map(([g, h0, n]) => {
    const gen = GEN * (genis[g] ?? 1), parca = [];
    for (let k = 0; k + 1 < n.length; k++) {
      const [a, ra] = n[k], [b, rb] = n[k + 1], yon = a.n.clone().add(b.n).normalize();
      parca.push([...a.p.toArray(), ...b.p.toArray(), ra * gen, rb * gen, ...yon.toArray()]);
    }
    return { g: KASLAR.findIndex((x) => x[0] === g), h: h0 * (alcak[g] ?? 1), parca };
  });
}

// Alan dokularıyla sürgü şiddetlerini birleştiren tek geçiş
const BIRLESTIR = `precision highp float;
uniform sampler2D kimlik, deger, olukD, memeD;
uniform float guc[${KASLAR.length}]; uniform float kadin;
varying vec2 vU;
void main() {
  vec4 id = floor(texture2D(kimlik, vU) * 255.0 + 0.5), d = texture2D(deger, vU), o = texture2D(olukD, vU);
  float meme = texture2D(memeD, vU).r, yuk = 0.0, cukur = 0.0, oluk = 0.0;
  for (int i = 0; i < 4; i++) {
    int k = int(id[i]); float g = guc[k];
    if (k == ${KASLAR.findIndex((x) => x[0] === "gogus")}) g *= 1.0 - kadin * meme; // memenin üstüne göğüs kası çizilmez
    yuk = max(yuk, d[i] * g); cukur = max(cukur, -d[i] * g); oluk = max(oluk, o[i] * g);
  }
  gl_FragColor = vec4(yuk - cukur, oluk, 0.0, 1.0);
}`;

export function kasKur(cizer, temel, temelN, vi, uv, ix, meme, teshis) {
  const kadin = { value: 0 };
  const guc = { value: new Float32Array(KASLAR.length) };
  const kose = (d) => { const o = new Float32Array(vi.length * 3); vi.forEach((k, i) => o.set(d.subarray(k * 3, k * 3 + 3), i * 3)); return new THREE.BufferAttribute(o, 3); };
  const P = kose(temel).array, N = kose(temelN).array, memeK = Float32Array.from(vi, (k) => meme[k]);
  const harita = { value: null }, adim = { value: 1.5 / 2048 };
  const alanU = { kimlik: { value: null }, deger: { value: null }, olukD: { value: null }, memeD: { value: null } };
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...alanU, guc, kadin }, depthTest: false, depthWrite: false,
    vertexShader: "varying vec2 vU; void main() { vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: BIRLESTIR,
  });
  const sahne = new THREE.Scene(), kamera = new THREE.Camera(), kare = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
  kare.frustumCulled = false; sahne.add(kare);

  let yukleme = false, boy = 0, hedef = null, isci = null, bekliyor = false, eski = "";
  const olcum = { alanMs: 0, hazirlikMs: 0, birlestirme: 0, tasan: 0, boy: 0, mb: 0 };
  let bildir = () => {};
  // Kas yerleri açılışta bir kez oturtulur (K2.3'teki gibi); böylece ilk kas dokunuşunda takılma olmaz
  const t0 = performance.now(), kaslar = kasListesi(kaslariYaz(noktalar(temel, vi, ix)));
  olcum.hazirlikMs = performance.now() - t0;
  teshis.kaydet("kas yerleri", olcum.hazirlikMs);
  const acik = () => guc.value.some((g) => g > 0);

  function hedefKur(b) {
    hedef?.dispose();
    hedef = new THREE.WebGLRenderTarget(b, b, { type: THREE.HalfFloatType, depthBuffer: false });
    harita.value = hedef.texture; adim.value = Math.max(1.5 / 2048, 1 / b);
  }
  function birlestir() {
    bekliyor = false;
    if (!alanU.kimlik.value) return;
    const t = performance.now();
    teshis.gpuOlc("GPU: kas birleştirme", () => { cizer.setRenderTarget(hedef); cizer.render(sahne, kamera); cizer.setRenderTarget(null); });
    // İlk birleştirme dokuları ekran kartına yükler; ayrı yazılır
    teshis.kaydet(yukleme ? "kas haritası yükleme" : "kas hesaplama", performance.now() - t);
    yukleme = false; olcum.birlestirme++;
  }
  const iste = () => { if (!bekliyor) { bekliyor = true; requestAnimationFrame(birlestir); } };
  function birak() { for (const u of Object.values(alanU)) { u.value?.dispose(); u.value = null; } }

  // Alan yalnız ilk kas açıldığında (ya da kalite değişince) hesaplanır
  function alanHazirla() {
    if (isci || !boy || alanU.kimlik.value) return;
    const hata = (e) => { console.error(e.message ?? e); isci?.terminate(); isci = null; bildir("Kas haritası hazırlanamadı; bir kas sürgüsüne yeniden dokun."); };
    try { isci = new Worker(new URL("./kas_isci.js?v=1", import.meta.url), { type: "module" }); } catch (e) { return hata(e); }
    bildir("Kas haritası arka planda hazırlanıyor…");
    isci.onerror = hata;
    isci.onmessage = ({ data }) => {
      isci.terminate(); isci = null;
      const doku = (dizi, tur, bicim = THREE.RGBAFormat) => {
        const d = new THREE.DataTexture(dizi, data.boy, data.boy, bicim, tur);
        d.unpackAlignment = 1; d.needsUpdate = true; return d;
      };
      alanU.kimlik.value = doku(data.kimlik, THREE.UnsignedByteType);
      alanU.deger.value = doku(data.deger, THREE.HalfFloatType);
      alanU.olukD.value = doku(data.oluk, THREE.UnsignedByteType);
      alanU.memeD.value = doku(data.meme, THREE.UnsignedByteType, THREE.RedFormat);
      teshis.kaydet("kas haritası", data.ms, true);
      hedefKur(data.boy); yukleme = true;
      Object.assign(olcum, { alanMs: data.ms, tasan: data.tasan, boy: data.boy, mb: data.boy * data.boy * (4 + 8 + 4 + 1 + 8) / 1048576 });
      birlestir(); bildir("");
    };
    const lif = 0; // karışım: parmak izi gibi lif çizgisi yok
    isci.postMessage({ boy, P, N, meme: memeK, uv, ix, kaslar, grup: KASLAR.length, lif });
  }
  // Doku çözünürlüğü (kalite). Süren hesap iptal edilir.
  function cozunurluk(b) {
    if (b === boy) return;
    boy = b; isci?.terminate(); isci = null; birak(); hedefKur(4); bildir("");
    olcum.boy = olcum.mb = 0;
    if (acik()) alanHazirla();
  }
  // Telefon arka plana alınıp WebGL bağlamı kaybolursa harita silinir; yeniden birleştir
  cizer.domElement.addEventListener("webglcontextrestored", iste);
  function ayarla(deger, kadinMi) {
    kadin.value = kadinMi ? 1 : 0;
    KASLAR.forEach(([k], i) => (guc.value[i] = deger(k)));
    const yeni = guc.value.join() + kadin.value;
    if (acik()) alanHazirla();
    if (yeni !== eski) iste();
    eski = yeni;
  }

  const malzeme = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 });
  malzeme.defines = { USE_UV: "" };
  malzeme.onBeforeCompile = (m) => {
    m.uniforms.kasHarita = harita; m.uniforms.kasAdim = adim;
    m.vertexShader = "uniform sampler2D kasHarita;\n" + m.vertexShader.replace("#include <begin_vertex>",
      "#include <begin_vertex>\n#ifndef KAS_KAPALI\ntransformed += objectNormal * (texture2D(kasHarita, uv).r * 2.0 + texture2D(kasHarita, uv + vec2(0.004, 0.0)).r + texture2D(kasHarita, uv - vec2(0.004, 0.0)).r + texture2D(kasHarita, uv + vec2(0.0, 0.004)).r + texture2D(kasHarita, uv - vec2(0.0, 0.004)).r) / 6.0 * 0.4;\n#endif");
    m.fragmentShader = "uniform sampler2D kasHarita;\nuniform float kasAdim;\n" + m.fragmentShader
      .replace("#include <color_fragment>", `#include <color_fragment>
        #ifndef KAS_KAPALI
        vec2 kas = texture2D(kasHarita, vUv).rg;
        diffuseColor.rgb *= 1.0 - 0.04 * clamp(kas.g, 0.0, 1.0);
        #endif`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      #ifndef KAS_KAPALI
      {
        float t = kasAdim * 4.0;
        vec2 egim = vec2(texture2D(kasHarita, vUv + vec2(t, 0.0)).r - texture2D(kasHarita, vUv - vec2(t, 0.0)).r,
                         texture2D(kasHarita, vUv + vec2(0.0, t)).r - texture2D(kasHarita, vUv - vec2(0.0, t)).r) / (2.0 * t);
        egim *= 0.065; // dm -> sahne birimi (biraz abartılı)
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
        vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
        float det = dot(sx, r1) * faceDirection;
        normal = normalize(abs(det) * normal - sign(det) * (dot(egim, dFdx(vUv)) * r1 + dot(egim, dFdy(vUv)) * r2));
      }
      #endif`);
  };
  // Test modu: kas sistemi kapalıyken gölgelendirici de kas dokusunu okumaz
  function golge(a) {
    if (a === !("KAS_KAPALI" in malzeme.defines)) return;
    if (a) delete malzeme.defines.KAS_KAPALI; else malzeme.defines.KAS_KAPALI = "";
    malzeme.needsUpdate = true;
  }
  // Test: haritayı baştan kurdurur (süresi ölçülür)
  function yenile() { isci?.terminate(); isci = null; birak(); alanHazirla(); }
  const hazir = () => !!alanU.kimlik.value && !yukleme;

  return { golge, yenile, hazir, malzeme, ayarla, cozunurluk, olcum, durumBildir: (f) => (bildir = f) };
}
