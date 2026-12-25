// yuz.js: kahramanın saçı, kaşı, bıyığı, sakalı, örgüsü ve sallanan küpesi (gercek.js çağırır).
import * as THREE from "three";

// Bütün yüz dosyalarını aynı anda indirir (model beklenmeden başlar).
export async function yuzIndir(YOL) {
  const yukleyici = new THREE.TextureLoader();
  const adlar = ["er_sac_yeni", "er_kas", "er_biyik", "er_sakal", "er_orgu", "er_kupe_on", "er_kupe_arka"]
    .flatMap((ad) => [ad + ".webp", ad + "_n.jpg"]);
  const [veri, ...dokular] = await Promise.all([
    fetch(YOL + "er_yuz.json?v=1").then((c) => c.json()),
    ...adlar.map((ad) => yukleyici.loadAsync(YOL + ad + "?v=2"))]);
  return { veri, doku: new Map(adlar.map((ad, i) => [ad, dokular[i]])) };
}

// kisi: oyun grubu, bas: modelin kafa ağı, olcek: model ölçeği, inen: yuzIndir() sonucu.
export async function yuzKur(kisi, bas, olcek, inen) {
  const { veri, doku } = inen;
  const resim = (ad, renkli, flip) => {
    const t = doku.get(ad);
    t.flipY = flip;
    if (renkli) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const malzeme = (renk, normal, flip, ek) => new THREE.MeshStandardMaterial({
    map: resim(renk, true, flip), normalMap: resim(normal, false, flip),
    roughness: 0.8, side: THREE.DoubleSide, alphaTest: 0.35, ...ek });

  // Yüze yapışık parçalar: tamamı kafa kemiğine bağlanır.
  const kemikNo = bas.skeleton.bones.findIndex((k) => k.name === "Bip01_Head");
  const parcalar = [];
  for (const [ad, renk, ek] of [["sac", "er_sac_yeni", {}], ["kas", "er_kas", {}],
    ["biyik", "er_biyik", {}], ["sakal", "er_sakal", { alphaTest: 0.25 }]]) {
    const d = veri[ad], n = d.p.length / 3, geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(d.p, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(d.uv, 2));
    const no = new Uint16Array(n * 4), agirlik = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { no[i * 4] = kemikNo; agirlik[i * 4] = 1; }
    geo.setAttribute("skinIndex", new THREE.BufferAttribute(no, 4));
    geo.setAttribute("skinWeight", new THREE.BufferAttribute(agirlik, 4));
    geo.setIndex(d.i);
    geo.computeVertexNormals();
    const ag = new THREE.SkinnedMesh(geo, malzeme(renk + ".webp", renk + "_n.jpg", false, ek));
    ag.position.copy(bas.position);
    ag.quaternion.copy(bas.quaternion);
    ag.scale.copy(bas.scale);
    ag.frustumCulled = false;
    parcalar.push(ag);
  }

  // Sallananlar: kafadaki bir noktayı izleyen, ağırlığıyla salınan gruplar.
  const sallananlar = [];
  function sallanan(nokta, enAz, enCok, yan) {
    const capa = new THREE.Object3D();
    capa.position.fromArray(nokta).applyMatrix4(bas.bindMatrix).applyMatrix4(bas.skeleton.boneInverses[kemikNo]);
    bas.skeleton.bones[kemikNo].add(capa);
    const grup = new THREE.Group();
    sallananlar.push({ capa, grup, enAz, enCok, yan, once: null,
      hiz: new THREE.Vector3(), aci: new THREE.Vector2(), acisal: new THREE.Vector2() });
    return grup;
  }
  // Yüz biçimi değişince salınan parçanın asıldığı nokta da taşınır.
  const capaTasi = (s, nokta) => s.capa.position.fromArray(nokta)
    .applyMatrix4(bas.bindMatrix).applyMatrix4(bas.skeleton.boneInverses[kemikNo]);

  // Örgü: çapraz iki şerit, sırtın gerisinden iner.
  const orguMalzeme = malzeme("er_orgu.webp", "er_orgu_n.jpg", true);
  const orgu = sallanan(veri.ense, -0.22, 0.02, 0.15);
  const L = 0.4 * olcek;
  for (const [genislik, donus] of [[L * 0.19, 0], [L * 0.11, Math.PI / 2]]) {
    const geo = new THREE.PlaneGeometry(genislik, L, 1, 12).translate(0, -L / 2, 0).rotateY(donus);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const t = -p.getY(i) / L;
      p.setZ(i, p.getZ(i) + (0.006 + 0.048 * THREE.MathUtils.smoothstep(t, 0, 0.35)) * olcek);
    }
    geo.computeVertexNormals();
    orgu.add(new THREE.Mesh(geo, orguMalzeme));
  }

  // Küpe: sol kulak memesinde, ön ve arka yüz.
  const kupe = sallanan(veri.meme, -0.6, 0.6, 0.6);
  const boy = 0.055 * olcek;
  for (const [ad, don, kay] of [["on", -Math.PI / 2 - 0.5, -0.001], ["arka", Math.PI / 2 - 0.5, 0.001]]) {
    const geo = new THREE.PlaneGeometry(boy * 150 / 390, boy).translate(0, -boy * 0.46, 0).rotateY(don);
    const m = new THREE.Mesh(geo, malzeme(`er_kupe_${ad}.webp`, `er_kupe_${ad}_n.jpg`, true,
      { side: THREE.FrontSide, metalness: 0.35, roughness: 0.45 }));
    m.position.x = kay - 0.004;
    kupe.add(m);
  }

  // Her şey yüklendikten sonra tek seferde görünür.
  for (const s of sallananlar) kisi.add(s.grup);
  for (const ag of parcalar) {
    bas.parent.add(ag);
    ag.bind(bas.skeleton, bas.bindMatrix);
  }

  const yer = new THREE.Vector3(), v = new THREE.Vector3(), ivme = new THREE.Vector3();
  const ters = new THREE.Quaternion();
  const kupeKaydi = sallananlar[1];
  return {
    ekler: parcalar, // bicim.js bunları kafayla birlikte biçimlendirir
    kupe: { nokta: veri.meme, tasi: (nokta) => capaTasi(kupeKaydi, nokta) },
    guncelle(dt) {
      if (dt <= 0) return;
      const adim = Math.min(dt, 1 / 30);
      kisi.getWorldQuaternion(ters).invert();
      for (const s of sallananlar) {
        s.capa.getWorldPosition(yer);
        if (!s.once) s.once = yer.clone();
        v.subVectors(yer, s.once).divideScalar(dt);
        ivme.subVectors(v, s.hiz).divideScalar(dt).clampLength(0, 12).applyQuaternion(ters);
        s.hiz.copy(v);
        s.once.copy(yer);
        s.acisal.x += (ivme.z * 3 - s.aci.x * 60 - s.acisal.x * 4) * adim;
        s.acisal.y += (-ivme.x * 3 - s.aci.y * 60 - s.acisal.y * 4) * adim;
        s.aci.addScaledVector(s.acisal, adim);
        s.aci.x = THREE.MathUtils.clamp(s.aci.x, s.enAz, s.enCok);
        s.aci.y = THREE.MathUtils.clamp(s.aci.y, -s.yan, s.yan);
        s.grup.position.copy(kisi.worldToLocal(yer));
        s.grup.rotation.set(s.aci.x, 0, s.aci.y);
      }
    },
  };
}
