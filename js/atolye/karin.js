// Karın kası: yalnız ışıkta yumuşak kabartma (köşeler değişmez). Kilo arttıkça kendiliğinden kaybolur.
export function karinKur(malzeme) {
  const U = { kKarin: { value: 0 } };
  const onceki = malzeme.onBeforeCompile; // giysi.js'nin eklentisi korunur; vTemel (dinlenme konumu) ondan gelir
  malzeme.onBeforeCompile = (m, cizer) => {
    onceki?.call(malzeme, m, cizer);
    Object.assign(m.uniforms, U);
    m.fragmentShader = "uniform float kKarin;\n" +
      m.fragmentShader.replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      if (kKarin > 0.0) {
        float ax = abs(vTemel.x), y = vTemel.y - 0.05 * cos(ax * 3.0);
        float alan = smoothstep(0.8, 1.45, vTemel.y) * (1.0 - smoothstep(2.95, 3.25, vTemel.y)) * smoothstep(0.7, 1.0, vTemel.z);
        float duz = 1.0 - smoothstep(0.42, 0.72, ax);                       // düz karın kasının dış kenarı
        float orta = exp(-pow(ax / 0.09, 2.0));                             // orta çizgi
        float yatay = exp(-pow((y - 1.86) / 0.11, 2.0)) + exp(-pow((y - 2.34) / 0.11, 2.0)) + exp(-pow((y - 2.80) / 0.11, 2.0));
        float h = kKarin * 0.0055 * alan * duz * (1.0 - 0.75 * orta) * (1.0 - 0.6 * yatay);
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx);
        float det = dot(sx, r1);
        normal = normalize(abs(det) * normal - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2));
      }`);
  };
  malzeme.needsUpdate = true;
  return (deger, kilo, cins) => {
    const t = Math.min(1, Math.max(0, kilo + 0.2)); // kilo -0.2'den 0.8'e: yumuşak geçiş
    U.kKarin.value = deger * (1 - t * t * (3 - 2 * t)) * (cins === "k" ? 0.7 : 1);
  };
}
