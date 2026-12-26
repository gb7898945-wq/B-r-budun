// Kas belirginliği. Sürgü değişince kasların yükseklik haritası GPU'da BİR KEZ çizilir (UV uzayında);
// her karede yalnız bu harita okunur, bu yüzden hız kas sayısına bağlı değildir.
import * as THREE from "three";
import { KASLAR, KEMIK, kaslariYaz } from "./kas_verisi.js?v=3";
export { KASLAR };

// Kadında kas kabartısı daha yumuşaktır (yağ tabakası). Değerler sanatsal seçimdir, ölçüm değildir.
export const KADIN_CARPAN = { yuzk: 0.6, boyun: 0.6, trapez: 0.5, omuz: 0.7, gogus: 0.6, karin: 0.65, sira: 0.35, bel: 0.6,
  sirt: 0.55, kalca: 0.8, pazi: 0.6, arka: 0.6, onkol: 0.6, el: 0.6, ustb: 0.7, arkab: 0.65, altb: 0.75, ayak: 0.8 };

const GEN = 1.35, BOY = 2048, V3 = (a) => new THREE.Vector3(...a);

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

const s = (n) => (Math.abs(n) < 1e-4 ? "0.0" : n.toFixed(4));
const v = (q) => `vec3(${s(q.x)},${s(q.y)},${s(q.z)})`;

function pisirici(liste) {
  let kod = "";
  // Kol, bacak ve el kasları geniş ve yayvan olur; komşular birbirine değince aralarında oluk oluşur
  const genis = { pazi: 1.55, arka: 1.55, onkol: 1.55, ustb: 1.6, arkab: 1.6, altb: 1.45, omuz: 1.25, kalca: 1.15, el: 1.0, ayak: 0.9 };
  const alcak = { pazi: 0.75, arka: 0.75, onkol: 0.65, ustb: 0.8, arkab: 0.75, altb: 0.7, el: 0.6, ayak: 0.55, boyun: 0.55, yuzk: 0.5 };
  for (const [g, h0, n] of liste) {
    const h = h0 * (alcak[g] ?? 1), gen = GEN * (genis[g] ?? 1);
    const i = KASLAR.findIndex((x) => x[0] === g);
    kod += `f = 0.0; w = 0.0;\n`;
    for (let k = 0; k + 1 < n.length; k++) {
      const [a, ra] = n[k], [b, rb] = n[k + 1];
      kod += `parca(p, n, ${v(a.p)}, ${v(b.p)}, ${s(ra * gen)}, ${s(rb * gen)}, ${v(a.n.clone().add(b.n).normalize())});\n`;
    }
    kod += `kas(${i}, ${s(h)});\n`;
  }
  return `precision highp float;
uniform float guc[${KASLAR.length}];
varying vec3 vP; varying vec3 vN; varying float vMeme;
uniform float kadin;
float f, w, yuk, cukur, oluk;
void parca(vec3 p, vec3 n, vec3 a, vec3 b, float ra, float rb, vec3 yon) {
  vec3 ab = b - a; float t = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
  float d = length(p - a - ab * t), r = mix(ra, rb, t), yuz = smoothstep(0.0, 0.5, dot(n, yon));
  float x = d / r, q = max(0.0, 1.0 - x * x);
  float sekil = mix(q, q * q * (3.0 - 2.0 * q), 0.45);
  sekil *= 1.0 - 0.045 * abs(sin(d * 62.0)) * smoothstep(0.17, 0.35, r); // lif çizgileri
  f = max(f, sekil * yuz);
  w = max(w, max(0.0, 1.0 - x * x * 0.5) * yuz);
}
void kas(int i, float h) {
  float g = guc[i];
  if (i == ${KASLAR.findIndex((x) => x[0] === "gogus")}) g *= 1.0 - kadin * vMeme; // memenin üstüne göğüs kası çizilmez
  oluk = max(oluk, g * w * (1.0 - min(f * 2.2, 1.0)) * step(0.025, abs(h)));
  if (h > 0.0) yuk = max(yuk, f * h * g); else { cukur = max(cukur, -f * h * g); oluk = max(oluk, f * g); }
}
void main() {
  vec3 p = vec3(abs(vP.x), vP.y, vP.z), n = normalize(vec3(vN.x * (vP.x < 0.0 ? -1.0 : 1.0), vN.y, vN.z));
  yuk = 0.0; cukur = 0.0; oluk = 0.0;
  ${kod}
  gl_FragColor = vec4(yuk - cukur, oluk, 0.0, 1.0);
}`;
}

export function kasKur(cizer, temel, temelN, vi, uv, ix, meme) {
  const kadin = { value: 0 };
  const guc = { value: new Float32Array(KASLAR.length) };
  const kose = (d) => { const o = new Float32Array(vi.length * 3); vi.forEach((k, i) => o.set(d.subarray(k * 3, k * 3 + 3), i * 3)); return new THREE.BufferAttribute(o, 3); };
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", kose(temel)); g.setAttribute("temelNormal", kose(temelN));
  g.setAttribute("meme", new THREE.BufferAttribute(Float32Array.from(vi, (k) => meme[k]), 1));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setIndex(new THREE.BufferAttribute(ix, 1));
  const kayma = { value: new THREE.Vector2() };
  const mat = new THREE.ShaderMaterial({
    uniforms: { guc, kayma, kadin }, side: THREE.DoubleSide, depthTest: false, depthWrite: false,
    vertexShader: `attribute vec3 temelNormal; attribute float meme; uniform vec2 kayma; varying vec3 vP; varying vec3 vN; varying float vMeme;
      void main() { vMeme = meme; vP = position; vN = temelNormal; gl_Position = vec4(uv * 2.0 - 1.0 + kayma, 0.0, 1.0); }`,
    fragmentShader: pisirici(kaslariYaz(noktalar(temel, vi, ix))),
  });
  const sahne = new THREE.Scene(), kamera = new THREE.Camera(), ag = new THREE.Mesh(g, mat);
  ag.frustumCulled = false; sahne.add(ag);
  const hedef = new THREE.WebGLRenderTarget(BOY, BOY, { type: THREE.HalfFloatType, depthBuffer: false });
  const harita = { value: hedef.texture };
  let eski = "", bekliyor = false;
  function pisir() {
    bekliyor = false;
    const oto = cizer.autoClear; cizer.setRenderTarget(hedef); cizer.clear(); cizer.autoClear = false;
    // UV dikişinde çizgi kalmasın: önce birkaç piksel kaydırılmış kopyalar, en son asıl yeri
    for (const [x, y] of [[3, 0], [-3, 0], [0, 3], [0, -3], [1, 1], [-1, -1], [1, -1], [-1, 1], [0, 0]]) {
      kayma.value.set((x * 2) / BOY, (y * 2) / BOY); cizer.render(sahne, kamera);
    }
    cizer.autoClear = oto; cizer.setRenderTarget(null);
  }
  // Telefon arka plana alınıp WebGL bağlamı kaybolursa kas haritası silinir; yeniden çiz
  cizer.domElement.addEventListener("webglcontextrestored", () => requestAnimationFrame(pisir));
  function ayarla(deger, kadinMi) {
    kadin.value = kadinMi ? 1 : 0;
    KASLAR.forEach(([k], i) => (guc.value[i] = deger(k)));
    const yeni = guc.value.join() + kadin.value;
    if (yeni !== eski && !bekliyor) { bekliyor = true; requestAnimationFrame(pisir); }
    eski = yeni;
  }

  const malzeme = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 });
  malzeme.defines = { USE_UV: "" };
  malzeme.onBeforeCompile = (m) => {
    m.uniforms.kasHarita = harita;
    m.vertexShader = "uniform sampler2D kasHarita;\n" + m.vertexShader.replace("#include <begin_vertex>",
      "#include <begin_vertex>\ntransformed += objectNormal * texture2D(kasHarita, uv).r * 0.25; // hafif gerçek kabarma");
    m.fragmentShader = "uniform sampler2D kasHarita;\n" + m.fragmentShader
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec2 kas = texture2D(kasHarita, vUv).rg;
        diffuseColor.rgb *= 1.0 - 0.17 * clamp(kas.g, 0.0, 1.0);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      {
        const float t = ${(1.5 / BOY).toFixed(7)};
        vec2 egim = vec2(texture2D(kasHarita, vUv + vec2(t, 0.0)).r - texture2D(kasHarita, vUv - vec2(t, 0.0)).r,
                         texture2D(kasHarita, vUv + vec2(0.0, t)).r - texture2D(kasHarita, vUv - vec2(0.0, t)).r) / (2.0 * t);
        egim *= 0.11; // dm -> sahne birimi (biraz abartılı)
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
        vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
        float det = dot(sx, r1) * faceDirection;
        normal = normalize(abs(det) * normal - sign(det) * (dot(egim, dFdx(vUv)) * r1 + dot(egim, dFdy(vUv)) * r2));
      }`);
  };
  return { malzeme, ayarla };
}
