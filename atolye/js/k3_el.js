// Parmak bükme: el ağındaki parmaklar eklem hizasından avuca doğru kıvrılır (ayrı parmak kemiği yok).
import * as THREE from "three";
// kose: el köşeleri; bilek: eklem yeri. Dönen: uygula(konum, normal, oran 0..1)
export function elKur(konum, normal, kose, bilek) {
  const oku = (a, i) => new THREE.Vector3().fromBufferAttribute(a, i);
  const k0 = konum.clone(), n0 = normal.clone();
  const orta = new THREE.Vector3(); kose.forEach((i) => orta.add(oku(k0, i))); orta.divideScalar(kose.length || 1);
  const ileri = orta.clone().sub(bilek).normalize();
  // avuç normali: el köşelerinin en ince olduğu yön
  const dik = new THREE.Vector3(0, 1, 0).addScaledVector(ileri, -ileri.y).normalize(), dik2 = ileri.clone().cross(dik);
  let en = Infinity, avuc = dik;
  for (let a = 0; a < Math.PI; a += Math.PI / 36) {
    const y = dik.clone().multiplyScalar(Math.cos(a)).addScaledVector(dik2, Math.sin(a));
    let s = 0; kose.forEach((i) => (s += oku(k0, i).sub(orta).dot(y) ** 2));
    if (s < en) { en = s; avuc = y; }
  }
  if (avuc.y > 0) avuc.negate();
  const eksen = ileri.clone().cross(avuc).normalize();
  let boy = 0; kose.forEach((i) => (boy = Math.max(boy, oku(k0, i).sub(bilek).dot(ileri))));
  const kok = boy * 0.45, uz = boy - kok;
  return (k, n, oran) => {
    const toplam = 0.5 + oran * 3.9; // radyan: gevşek el → yumruk
    for (const i of kose) {
      const p = oku(k0, i), s = p.clone().sub(bilek).dot(ileri) - kok;
      const v = oku(n0, i);
      if (s > 0) {
        const aci = (toplam * Math.min(s, uz)) / uz, egri = toplam / uz;
        const kalin = p.clone().sub(bilek).dot(avuc) - orta.clone().sub(bilek).dot(avuc);
        const q = new THREE.Quaternion().setFromAxisAngle(eksen, aci);
        // yay boyunca: kök noktasından kıvrım + kesit döndürülür
        const govde = p.clone().addScaledVector(ileri, -s).addScaledVector(avuc, -kalin);
        govde.addScaledVector(ileri, Math.sin(aci) / egri).addScaledVector(avuc, (1 - Math.cos(aci)) / egri);
        p.copy(govde.add(avuc.clone().multiplyScalar(kalin).applyQuaternion(q)));
        v.applyQuaternion(q);
      }
      k.setXYZ(i, p.x, p.y, p.z); n.setXYZ(i, v.x, v.y, v.z);
    }
    k.needsUpdate = n.needsUpdate = true;
  };
}
