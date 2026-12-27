// B4 deneyi: göğüs, omuz, pazı için yüzey detayı. Yalnız ışık (normal) değişir; köşeler ve hacim değişmez.
// Desen temel ağda BİR KEZ doku haritasına pişirilir (R: sertlik, G: lif), sürgüler yalnız şiddeti çarpar.
import * as THREE from "three";
import { kaslariYaz, KEMIK } from "./kas_verisi.js?v=3";

const GEN = { gogus: 1.35, omuz: 1.45, pazi: 1.5 }, BOY = 2048, V3 = (a) => new THREE.Vector3(...a);
// kas.js'deki yüzeye oturtma işlevinin kopyası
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

export function detayKur(cizer, malzeme, temel, vi, uv, ix, MEME) {
  const kaslar = kaslariYaz(noktalar(temel, vi, ix)).filter(([g]) => g in GEN);
  const A = [], B = [], S = [];
  kaslar.forEach(([g, , n], bas) => {
    for (let k = 0; k + 1 < n.length; k++) {
      const [a, ra] = n[k], [b, rb] = n[k + 1];
      A.push(new THREE.Vector4(a.p.x, a.p.y, a.p.z, ra * GEN[g])); B.push(new THREE.Vector4(b.p.x, b.p.y, b.p.z, rb * GEN[g]));
      const m = a.n.clone().add(b.n).normalize(); S.push(new THREE.Vector4(m.x, m.y, m.z, bas));
    }
  });
  // Meme bölgesinde (yalnız kadında kullanılır) desen kapatılır; atolye.js ile aynı yöntem
  const meme = new Float32Array(vi.length);
  {
    const { i, d } = MEME, b = Array.from(i, (_, k) => Math.hypot(d[k * 3], d[k * 3 + 1], d[k * 3 + 2])), tepe = Math.max(...b);
    const m = new Map(); i.forEach((v, k) => { if (temel[v * 3 + 2] > 0.3) m.set(v, THREE.MathUtils.smoothstep(b[k] / tepe, 0.12, 0.45)); });
    vi.forEach((v, k) => { meme[k] = m.get(v) ?? 0; });
  }
  const g = new THREE.BufferGeometry(), p = new Float32Array(vi.length * 3);
  vi.forEach((k, i) => p.set(temel.subarray(k * 3, k * 3 + 3), i * 3));
  g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setAttribute("meme", new THREE.BufferAttribute(meme, 1)); g.setIndex(new THREE.BufferAttribute(ix, 1)); g.computeVertexNormals();
  const pisir = new THREE.ShaderMaterial({
    uniforms: { A: { value: A }, B: { value: B }, S: { value: S } }, side: THREE.DoubleSide, depthTest: false,
    vertexShader: `attribute float meme; varying vec3 q, nn; varying float mm;
      void main(){ q = position; nn = normal; mm = meme; gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0); }`,
    fragmentShader: `uniform vec4 A[${A.length}], B[${A.length}], S[${A.length}]; varying vec3 q, nn; varying float mm;
      void main(){
        int GRUP[${kaslar.length}] = int[${kaslar.length}](${kaslar.map(([g]) => Object.keys(GEN).indexOf(g)).join(", ")});
        vec3 p = vec3(abs(q.x), q.y, q.z), n = normalize(vec3(q.x < 0.0 ? -nn.x : nn.x, nn.y, nn.z));
        float uzak[${kaslar.length}]; float yan[${kaslar.length}]; float kalin[${kaslar.length}]; float boyu[${kaslar.length}];
        for (int k = 0; k < ${kaslar.length}; k++) { uzak[k] = 9.0; yan[k] = 0.0; kalin[k] = 0.1; boyu[k] = 0.0; }
        for (int i = 0; i < ${A.length}; i++) {
          vec3 d = B[i].xyz - A[i].xyz; float t = clamp(dot(p - A[i].xyz, d) / dot(d, d), 0.0, 1.0);
          vec3 f = p - A[i].xyz - d * t; float r = mix(A[i].w, B[i].w, t), u = length(f) / r;
          u += 2.0 * (1.0 - smoothstep(-0.1, 0.35, dot(n, S[i].xyz)));
          int k = int(S[i].w);
          if (u < uzak[k]) { uzak[k] = u; kalin[k] = r; yan[k] = dot(f, normalize(cross(d, S[i].xyz))) / r; boyu[k] = t * length(d); }
        }
        int e = 0; float q1 = 9.0;
        float gr[3]; gr[0] = 9.0; gr[1] = 9.0; gr[2] = 9.0;      // oluk yalnız farklı kas grupları arasında belirgin
        for (int k = 0; k < ${kaslar.length}; k++) { if (uzak[k] < q1) { q1 = uzak[k]; e = k; } int t = GRUP[k]; gr[t] = min(gr[t], uzak[k]); }
        float a1 = min(gr[0], min(gr[1], gr[2])), a2 = gr[0] + gr[1] + gr[2] - a1 - max(gr[0], max(gr[1], gr[2]));
        float oluk = exp(-pow((a2 - a1) / 0.4, 2.0)) * (1.0 - smoothstep(0.7, 1.4, a2));
        float sert = exp(-q1 * q1 * 1.4) * (1.0 - 0.45 * oluk);
        float c = yan[e] + 0.035 * sin(boyu[e] * 17.0 + float(e) * 7.0);
        float q2 = 9.0; for (int k = 0; k < ${kaslar.length}; k++) if (k != e) q2 = min(q2, uzak[k]);
        float x = c * 3.14159 * max(3.0, kalin[e] / 0.034), b = boyu[e];
        float cizgi = 0.65 * cos(x + 1.3 * sin(b * 9.0 + c * 4.0)) + 0.35 * cos(x * 1.73 + b * 5.0);   // düzensiz, kumaş gibi durmasın
        float kopuk = 0.6 + 0.4 * sin(b * 13.0 + x * 0.37) * sin(b * 7.0 - x * 0.21);
        float lif = (0.5 + 0.5 * cizgi) * kopuk * (1.0 - smoothstep(0.35, 1.05, q1)) * (1.0 - oluk) * smoothstep(0.0, 0.3, q2 - q1);
        gl_FragColor = vec4(sert, lif, mm, 1.0);
      }`,
  });
  const rt = () => new THREE.WebGLRenderTarget(BOY, BOY, { type: THREE.HalfFloatType, depthBuffer: false });
  let oku = rt(), yaz = rt();
  const kam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), eskiRenk = cizer.getClearColor(new THREE.Color()), eskiA = cizer.getClearAlpha();
  const ciz = (nesne, hedef) => { nesne.frustumCulled = false; cizer.setRenderTarget(hedef); cizer.clear(); cizer.render(nesne, kam); };
  cizer.setClearColor(0, 0); ciz(new THREE.Mesh(g, pisir), oku);
  // UV dikişlerinde çizgi olmasın diye ada kenarları birkaç nokta dışa taşırılır
  const genis = new THREE.ShaderMaterial({ uniforms: { h: { value: null } }, depthTest: false,
    vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: `uniform sampler2D h; varying vec2 v;
      void main(){ vec4 c = texture2D(h, v);
        if (c.a < 0.5) for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec4 o = texture2D(h, v + vec2(i, j) / ${BOY}.0); if (o.a > 0.5) c = o; }
        gl_FragColor = c; }` });
  const kare = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), genis);
  for (let i = 0; i < 4; i++) { genis.uniforms.h.value = oku.texture; ciz(kare, yaz); [oku, yaz] = [yaz, oku]; }
  cizer.setRenderTarget(null); cizer.setClearColor(eskiRenk, eskiA); yaz.dispose(); pisir.dispose(); genis.dispose();

  const U = { kasHarita: { value: oku.texture }, kSert: { value: 0 }, kLif: { value: 0 }, kMeme: { value: 0 } };
  malzeme.onBeforeCompile = (m) => {
    Object.assign(m.uniforms, U);
    m.vertexShader = "varying vec2 vKd;\n" + m.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vKd = uv;");
    m.fragmentShader = `uniform sampler2D kasHarita; uniform float kSert, kLif, kMeme; varying vec2 vKd;
      float kasY(vec2 u, float iz, float fs){ vec3 h = texture2D(kasHarita, u).rgb;
        return (kSert * fs * 0.0032 * h.r + kLif * iz * 0.00045 * h.g) * (1.0 - kMeme * h.b); }\n` +
      m.fragmentShader.replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      if (kSert + kLif > 0.0) {
        float ayak = length(fwidth(vKd)) * ${BOY}.0;            // ekran noktası başına doku noktası
        float iz = 1.0 - smoothstep(1.6, 3.6, ayak), fs = mix(1.0, 0.55, smoothstep(2.0, 5.0, ayak)); // uzakta çizgi kaybolur
        vec2 dx = dFdx(vKd), dy = dFdy(vKd); float h0 = kasY(vKd, iz, fs);
        float hx = kasY(vKd + dx, iz, fs) - h0, hy = kasY(vKd + dy, iz, fs) - h0;
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx);
        float det = dot(sx, r1);
        normal = normalize(abs(det) * normal - sign(det) * (hx * r1 + hy * r2));
      }`);
  };
  malzeme.needsUpdate = true;

  const ayar = { sert: 0.6, lif: 0.5, sertAcik: true, lifAcik: true, yag: 0.5 };
  let kilo = 0, cins = "e";
  const uygula = () => {
    const y = 1 - ayar.yag * Math.max(0, kilo);
    U.kSert.value = ayar.sertAcik ? ayar.sert * y : 0; U.kLif.value = ayar.lifAcik ? ayar.lif * y : 0; U.kMeme.value = cins === "k" ? 1 : 0;
  };
  const kutu = document.createElement("div");
  kutu.id = "detay";
  kutu.style.cssText = "position:fixed;left:8px;top:96px;z-index:5;background:#000a;color:#fff;padding:6px 8px;border-radius:8px;font:12px system-ui";
  kutu.innerHTML = [["sert", "Kas sertliği", "sertAcik"], ["lif", "Kas lifleri", "lifAcik"], ["yag", "Kiloda yumuşama"]].map(([k, ad, ac]) =>
    `<div>${ac ? `<input type="checkbox" data-a="${ac}" checked> ` : ""}${ad}<br><input type="range" min="0" max="1" step="0.05" data-a="${k}" value="${ayar[k]}" style="width:120px"></div>`).join("");
  kutu.addEventListener("input", (o) => { const i = o.target; ayar[i.dataset.a] = i.type === "checkbox" ? i.checked : +i.value; uygula(); });
  document.body.append(kutu); uygula();
  return { guncelle(k, c) { kilo = k; cins = c; uygula(); }, ayarla(x) { Object.assign(ayar, x); uygula(); } };
}
