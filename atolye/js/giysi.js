// İç giysi: kenarlar köşe rengiyle değil piksel başına hesaplanır (tırtık olmaz).
// Sınırlar MakeHuman temel ağının koordinatlarındadır, bu yüzden beden biçimiyle birlikte kayar.
import * as THREE from "three";

export function giysiEkle(malzeme, y) {
  const kadin = { value: 0 }, kumas = { value: new THREE.Color("#4b4a45") };
  const onceki = malzeme.onBeforeCompile;
  const alt = y.kalca - (y.kalca - y.diz) * 0.3;
  malzeme.onBeforeCompile = (m, cizer) => {
    onceki(m, cizer);
    Object.assign(m.uniforms, { kadin, kumas });
    m.vertexShader = "attribute vec3 temelKonum; varying vec3 vTemel;\n" +
      m.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvTemel = temelKonum;");
    m.fragmentShader = `uniform float kadin; uniform vec3 kumas; varying vec3 vTemel;
      float serit(float v, float a, float b) { float w = fwidth(v) + 1e-5; return smoothstep(a - w, a + w, v) * (1.0 - smoothstep(b - w, b + w, v)); }
      ` + m.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
      {
        float x = abs(vTemel.x);
        float sort = serit(vTemel.y, ${alt.toFixed(4)}, ${y.kalca.toFixed(4)} + mix(0.45, 0.9, kadin)) * step(x, 2.2);
        float ust = kadin * serit(vTemel.y, ${(y.boyun - 2.9).toFixed(4)}, ${(y.boyun - 1.4).toFixed(4)}) * step(x, 1.7);
        diffuseColor.rgb = mix(diffuseColor.rgb, kumas, max(sort, ust));
      }`);
  };
  return (cins) => (kadin.value = cins === "k" ? 1 : 0);
}
