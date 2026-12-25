// Kas belirginliği: ağın hacmini değiştirmez; piksel başına kabartma ve oyuk gölgesi.
// Konumlar MakeHuman temel ağının koordinatlarıdır (dm), bu yüzden her beden biçimine uyar.
import * as THREE from "three";

export const KASLAR = [["yuzk", "Yüz kasları", "Yüz"], ["omuz", "Omuz"], ["gogus", "Göğüs"], ["karin", "Karın"],
  ["sira", "Kaburga üstü (testere) kaslar"], ["bel", "Bel ve kasık"], ["sirt", "Sırt"], ["pazi", "Pazı ve arka kol"],
  ["onkol", "Ön kol"], ["el", "El"], ["ustb", "Üst bacak"], ["altb", "Alt bacak"]];
const guc = { value: new Float32Array(KASLAR.length) };
export const kasAyarla = (deger) => KASLAR.forEach(([k], i) => (guc.value[i] = deger(k)));

const s = (n) => (Number.isInteger(n) ? n + ".0" : String(n));
const v = (a) => `vec${a.length}(${a.map(s).join(",")})`;
const no = (k) => KASLAR.findIndex((x) => x[0] === k);
let kod = "";
// Gövde/yüz: ön (1) ya da arka (-1) yüzeyde eğik elips: merkez, yarıçaplar, açı, yükseklik
const elips = (k, yon, c, r, aci, h) =>
  (kod += `kas(${no(k)}, elips(a.xy, ${v(c)}, ${v(r)}, ${s(aci)}) * smoothstep(0.0, 0.45, n.z * ${s(yon)}) * (1.0 - smoothstep(1.4, 1.75, a.x)), ${s(h)});\n`);
// Kol/bacak: kemik boyunca t0 merkezli, tw uzunluklu, "yon" tarafına bakan kas karnı
const karin = (k, A, B, R, t0, tw, yon, h) =>
  (kod += `kas(${no(k)}, uzuv(a, n, ${v(A)}, ${v(B)}, ${s(R)}, ${s(t0)}, ${s(tw)}, ${v(yon)}), ${s(h)});\n`);
// Kiriş, oyuk ya da küçük yumru: A-B çizgisi
const cizgi = (k, A, B, r, h) => (kod += `kas(${no(k)}, cizgi(a, ${v(A)}, ${v(B)}, ${s(r)}), ${s(h)});\n`);

elips("gogus", 1, [0.74, 3.95], [0.82, 0.62], 0.12, 0.07);
for (const [y, ry] of [[2.92, 0.27], [2.37, 0.27], [1.83, 0.27], [1.15, 0.45]]) elips("karin", 1, [0.31, y], [0.33, ry * 1.08], 0, 0.04);
for (const [x, y] of [[1.12, 3.2], [1.17, 2.83], [1.17, 2.47]]) elips("sira", 1, [x, y], [0.33, 0.16], 0.6, 0.03);
elips("bel", 1, [1.03, 1.9], [0.38, 0.9], -0.12, 0.035);
kod += `kas(${no("bel")}, cizgi(vec3(a.xy, 0.0), vec3(1.22,1.45,0.0), vec3(0.28,0.1,0.0), 0.17) * step(0.0, n.z), -0.035);\n`;
elips("sirt", -1, [0.48, 4.9], [0.55, 0.85], -0.5, 0.04);
elips("sirt", -1, [1.0, 4.15], [0.55, 0.52], 0.3, 0.04);
elips("sirt", -1, [0.9, 2.95], [0.55, 1.05], -0.45, 0.04);
elips("sirt", -1, [0.27, 2.1], [0.24, 1.2], 0, 0.04);

const omuz = [1.68, 5.25, 0.15], dirsek = [3.13, 3.49, 0.13], bilek = [4.31, 2.45, 1.76];
for (const yon of [[0.77, 0.64, 0], [0.2, 0.2, 1], [0.2, 0.2, -1]]) karin("omuz", omuz, dirsek, 1.0, 0.1, 0.3, yon, 0.09);
karin("pazi", omuz, dirsek, 0.85, 0.63, 0.3, [-0.2, -0.1, 1], 0.11);
karin("pazi", omuz, dirsek, 0.85, 0.48, 0.34, [0, 0, -1], 0.09);
karin("pazi", omuz, dirsek, 0.85, 0.66, 0.24, [0.6, 0.3, -0.6], 0.07);
for (const yon of [[0.77, 0.64, 0.2], [-0.5, -0.4, 0.75], [0, 0.2, -1]]) karin("onkol", dirsek, bilek, 0.75, 0.25, 0.3, yon, 0.075);
cizgi("onkol", [3.85, 2.82, 0.9], [4.22, 2.47, 1.6], 0.12, 0.03);
for (const u of [[4.61, 2.02, 2.3], [4.64, 1.92, 2.47], [4.55, 1.88, 2.62], [4.4, 1.9, 2.72]]) cizgi("el", bilek, u, 0.085, 0.045);
cizgi("el", [4.25, 2.3, 1.95], [4.1, 2.25, 2.3], 0.24, 0.07);

const kalca = [1.1, 0.49, 0.12], diz = [1.58, -3.69, 0.32], ayak = [2.2, -7.45, 0];
karin("ustb", kalca, diz, 1.3, 0.48, 0.45, [0.1, 0, 1], 0.1);
karin("ustb", kalca, diz, 1.3, 0.55, 0.4, [1, 0, 0.3], 0.09);
karin("ustb", kalca, diz, 1.3, 0.83, 0.18, [-0.65, 0, 0.75], 0.11);
karin("ustb", kalca, diz, 1.3, 0.55, 0.42, [-0.35, 0, -1], 0.08);
karin("ustb", kalca, diz, 1.3, 0.55, 0.42, [0.45, 0, -1], 0.08);
karin("altb", diz, ayak, 1.0, 0.25, 0.24, [-0.5, 0, -1], 0.12);
karin("altb", diz, ayak, 1.0, 0.22, 0.2, [0.55, 0, -1], 0.1);
karin("altb", diz, ayak, 1.0, 0.32, 0.3, [0.6, 0, 0.8], 0.06);

elips("yuzk", 1, [0.62, 6.62], [0.24, 0.4], 0.15, 0.016);
elips("yuzk", 1, [0.17, 7.5], [0.22, 0.13], 0.3, 0.01);
cizgi("yuzk", [0.72, 7.0, 1.05], [0.4, 6.68, 1.38], 0.17, 0.012);
cizgi("yuzk", [0.2, 6.98, 1.5], [0.42, 6.62, 1.4], 0.09, -0.01);

const BAS = `
uniform float guc[${KASLAR.length}];
varying vec3 vA; varying vec3 vN;
float kabarti, golge;
void kas(int i, float q, float h) {
  if (q <= 0.0) return;
  float g = guc[i];
  float ham = q;
  q = q * q * (3.0 - 2.0 * q); // kenarı yumuşak geçer
  kabarti += q * h * g;
  golge = max(golge, g * q * max(0.0, 0.5 - ham) * 3.0 * step(0.0, h) + g * q * step(h, 0.0));
}
float elips(vec2 p, vec2 c, vec2 r, float aci) {
  vec2 d = p - c; float co = cos(aci), si = sin(aci);
  d = vec2(co * d.x + si * d.y, co * d.y - si * d.x) / r;
  return max(0.0, 1.0 - pow(abs(d.x), 2.8) - pow(abs(d.y), 2.8)); // yuvarlatılmış karın
}
float cizgi(vec3 p, vec3 A, vec3 B, float r) {
  vec3 ab = B - A; float t = clamp(dot(p - A, ab) / dot(ab, ab), 0.0, 1.0);
  vec3 d = p - A - ab * t;
  return max(0.0, 1.0 - dot(d, d) / (r * r));
}
float uzuv(vec3 p, vec3 n, vec3 A, vec3 B, float R, float t0, float tw, vec3 yon) {
  vec3 e = normalize(B - A);
  float t = dot(p - A, e) / length(B - A);
  float yakin = 1.0 - smoothstep(R * 0.7, R, distance(p, A + e * t * length(B - A))); // keskin sınır iz bırakır
  vec3 y = normalize(yon - e * dot(yon, e)), m = n - e * dot(n, e);
  float u = (t - t0) / tw, a = smoothstep(0.2, 1.0, dot(normalize(m + 1e-4), y));
  return max(0.0, 1.0 - u * u) * a * yakin;
}
void kaslar() {
  kabarti = 0.0; golge = 0.0;
  vec3 a = vec3(abs(vA.x), vA.y, vA.z), n = normalize(vec3(vN.x * sign(vA.x), vN.y, vN.z));
  ${kod}
}`;

export function kasMalzemesi(temelKonum, temelNormal) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 });
  m.onBeforeCompile = (g) => {
    g.uniforms.guc = guc;
    g.vertexShader = "attribute vec3 temelKonum; attribute vec3 temelNormal; varying vec3 vA; varying vec3 vN;\n" +
      g.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvA = temelKonum; vN = temelNormal;");
    g.fragmentShader = g.fragmentShader
      .replace("#include <common>", "#include <common>\n" + BAS)
      .replace("#include <color_fragment>", "#include <color_fragment>\nkaslar();\ndiffuseColor.rgb *= 1.0 - 0.13 * min(golge, 1.0);")
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      {
        float h = kabarti * 0.085; // dm -> sahne birimi (biraz abartılı)
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
        vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
        float det = dot(sx, r1) * faceDirection;
        normal = normalize(abs(det) * normal - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2));
      }`);
  };
  return { malzeme: m, ozellikler: { temelKonum, temelNormal } };
}
