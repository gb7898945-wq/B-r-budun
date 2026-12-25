// Parmakla kamera: tek parmak döndürür; iki parmak parmakların arasındaki yere yaklaşır ve kaydırır;
// çift dokunuş dokunulan noktayı merkeze alır (boşluğa çift dokunuş: bütün beden).
import * as THREE from "three";

export function kameraKur(kamera, alan, hedefAg, tumBeden) {
  const hedef = new THREE.Vector3(), isin = new THREE.Raycaster(), p = new Map();
  let yatay = 0, dikey = 0, uzak = 4.3, son = { t: 0, x: 0, y: 0 }, bas = null;
  const sinirla = THREE.MathUtils.clamp;
  function uygula() {
    kamera.position.set(Math.sin(yatay) * Math.cos(dikey), Math.sin(dikey), Math.cos(yatay) * Math.cos(dikey))
      .multiplyScalar(uzak).add(hedef);
    kamera.lookAt(hedef); kamera.updateMatrixWorld();
  }
  const ndc = (x, y) => {
    const r = alan.getBoundingClientRect();
    return new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2);
  };
  // Ekran noktasının, hedeften geçen kameraya dik düzlemdeki yeri
  const duzlemde = (x, y) => {
    const n = kamera.getWorldDirection(new THREE.Vector3());
    isin.setFromCamera(ndc(x, y), kamera);
    return isin.ray.intersectPlane(new THREE.Plane().setFromNormalAndCoplanarPoint(n, hedef), new THREE.Vector3()) || hedef.clone();
  };
  const ikili = () => {
    const [a, b] = [...p.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
  };
  function yaklas(x, y, oran) {
    const nokta = duzlemde(x, y), yeni = sinirla(uzak * oran, 0.25, 8);
    hedef.lerp(nokta, 1 - yeni / uzak); uzak = yeni; uygula();
  }
  alan.addEventListener("pointerdown", (e) => {
    alan.setPointerCapture(e.pointerId); p.set(e.pointerId, { x: e.clientX, y: e.clientY });
    bas = p.size === 1 ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null;
  });
  alan.addEventListener("pointermove", (e) => {
    const q = p.get(e.pointerId); if (!q) return;
    if (p.size === 1) {
      yatay -= (e.clientX - q.x) * 0.008; dikey = sinirla(dikey + (e.clientY - q.y) * 0.008, -1.45, 1.45);
      q.x = e.clientX; q.y = e.clientY; uygula();
    } else if (p.size === 2) {
      const o = ikili(); q.x = e.clientX; q.y = e.clientY; const y = ikili();
      hedef.add(duzlemde(o.x, o.y).sub(duzlemde(y.x, y.y))); uygula();
      yaklas(y.x, y.y, o.d / y.d);
    }
  });
  function birak(e) {
    p.delete(e.pointerId);
    if (e.type !== "pointerup" || !bas || Math.hypot(e.clientX - bas.x, e.clientY - bas.y) > 10 || e.timeStamp - bas.t > 300) return;
    if (e.timeStamp - son.t < 400 && Math.hypot(e.clientX - son.x, e.clientY - son.y) < 40) {
      isin.setFromCamera(ndc(e.clientX, e.clientY), kamera);
      const [vurus] = isin.intersectObject(hedefAg);
      if (vurus) { hedef.copy(vurus.point); uzak = Math.min(uzak, 1.1); uygula(); } else tumBeden();
      son.t = 0;
    } else son = { t: e.timeStamp, x: e.clientX, y: e.clientY };
  }
  alan.addEventListener("pointerup", birak); alan.addEventListener("pointercancel", birak);
  alan.addEventListener("wheel", (e) => { e.preventDefault(); yaklas(e.clientX, e.clientY, Math.exp(e.deltaY * 0.001)); }, { passive: false });
  return {
    git(y, mesafe) { yatay = dikey = 0; hedef.set(0, y, 0); uzak = mesafe; uygula(); },
  };
}
