// gercek.js: kahramana gerçek insan modelini giydirir (model/ klasörü, bkz. model/KAYNAK.md).
// Model yüklenene ya da yüklenemezse kodla yapılan eski karakter görünmeye devam eder.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { yuzIndir, yuzKur } from "./yuz.js?v=5";
import { bicimKur } from "./bicim.js?v=2";

const YOL = new URL("../../model/", import.meta.url).href;
const YURUME_KLIP = 1.5; // m/sn, yürüme hareketinin doğal hızı (ayak kayarsa ayarlanır)
const KOSMA_KLIP = 4.2;  // m/sn, koşma hareketinin doğal hızı
const EL = 0.3;          // m, kilic.js'de dirsekten ele uzaklık

async function malzemeler() {
  const doku = new THREE.TextureLoader();
  const resim = async (ad, renkli) => {
    const t = await doku.loadAsync(YOL + ad + "?v=2");
    t.flipY = false;
    if (renkli) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const kumas = async (ad) => new THREE.MeshStandardMaterial({
    map: await resim(`er_${ad}_color.jpg`, true), normalMap: await resim(`er_${ad}_normal.jpg`), roughness: 0.85 });
  const [body, head, sac] = await Promise.all([kumas("body"), kumas("head"), resim("er_sac.png", true)]);
  return { m002_body: body, m002_head: head,
    m002_opacity: new THREE.MeshStandardMaterial({ map: sac, alphaTest: 0.4, side: THREE.DoubleSide }) };
}

// Etek bacaklarla birlikte esner: aşağıdaki köşeler aynı yandaki uyluğa bağlanır.
function etek(tutucu, model) {
  const kemik = ["Pelvis", "L_Thigh", "R_Thigh"].map((ad) => model.getObjectByName("Bip01_" + ad));
  const bel = kemik[0].getWorldPosition(new THREE.Vector3());
  const solX = kemik[1].getWorldPosition(new THREE.Vector3()).x;
  const geo = new THREE.CylinderGeometry(0.19, 0.3, 0.52, 32, 8, true);
  geo.scale(1, 1, 0.82).translate(bel.x, bel.y - 0.12, bel.z);
  const p = geo.attributes.position, no = [], agirlik = [];
  for (let i = 0; i < p.count; i++) {
    const asagi = THREE.MathUtils.clamp((bel.y + 0.1 - p.getY(i)) / 0.3, 0, 1);
    const yan = THREE.MathUtils.clamp(0.5 + (p.getX(i) - bel.x) / 0.16 * Math.sign(solX - bel.x), 0, 1);
    no.push(0, 1, 2, 0);
    agirlik.push(1 - asagi, asagi * yan, asagi * (1 - yan), 0);
  }
  geo.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(no, 4));
  geo.setAttribute("skinWeight", new THREE.Float32BufferAttribute(agirlik, 4));
  const ag = new THREE.SkinnedMesh(geo, new THREE.MeshStandardMaterial({ color: 0x70604a, roughness: 1, side: THREE.DoubleSide }));
  ag.frustumCulled = false;
  tutucu.add(ag);
  ag.updateMatrixWorld(true);
  ag.bind(new THREE.Skeleton(kemik));
}

// Kaftan eteği ve kuşak kemiklere takılır.
function giydir(tutucu, model) {
  tutucu.updateMatrixWorld(true);
  const tak = (kemik, geo, renk, dy) => {
    const b = model.getObjectByName("Bip01_" + kemik);
    const p = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: renk, roughness: 1, side: THREE.DoubleSide }));
    b.getWorldPosition(p.position);
    p.position.y += dy;
    tutucu.add(p);
    tutucu.updateMatrixWorld(true);
    b.attach(p);
    return p;
  };
  etek(tutucu, model);
  tak("Pelvis", new THREE.CylinderGeometry(0.2, 0.204, 0.085, 24, 1, true), 0x7a2a22, 0.14).scale.z *= 0.8;
}

// kisi: karakterKur() grubu. kilicKur'dan ÖNCE çağrılır (kılıç gizlenmesin).
export function gercekKur(kisi) {
  const eski = [];
  kisi.traverse((m) => { if (m.isMesh && m.geometry.type !== "CircleGeometry") eski.push(m); }); // gölge kalır

  // Yüklenirken hiçbir şey görünmez (yalnız gölge); parçalar hazır olunca tek seferde gelir.
  const kilicKolu = kisi.userData.sagDirsek;
  const goster = (acik) => { for (const p of eski) p.visible = acik; kilicKolu.visible = acik; };
  goster(false);

  let yuz = null, bicim = null, karistirici = null, model = null, simdiki = "dur", kolAgirlik = 0;
  const hareket = {};
  let ust, on, el;
  const yedek = [new THREE.Quaternion(), new THREE.Quaternion()];
  let yedekVar = false;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), hedef = new THREE.Vector3();
  const q = new THREE.Quaternion(), qd = new THREE.Quaternion(), qu = new THREE.Quaternion();
  const BIR = new THREE.Quaternion(), ASAGI = new THREE.Vector3(0, -1, 0);

  // Kemiği, ucundaki eklem istenen yöne bakacak kadar döndürür.
  function yonelt(kemik, uc, agirlik) {
    kemik.getWorldPosition(a);
    uc.getWorldPosition(b);
    q.setFromUnitVectors(b.sub(a).normalize(), hedef);
    qd.copy(BIR).slerp(q, agirlik);
    kemik.getWorldQuaternion(q).premultiply(qd);
    kemik.parent.getWorldQuaternion(qu).invert();
    kemik.quaternion.copy(qu.multiply(q));
    kemik.updateMatrixWorld(true);
  }

  async function yukle() {
    // Yüz, gövde dokuları ve model dosyaları birlikte iner.
    const yuzDosyalari = yuzIndir(YOL).catch((hata) => (console.error("Yüz dosyaları inmedi:", hata), null));
    const malzemeSozu = malzemeler();
    const yukleyici = new GLTFLoader();
    const [govde, ...klipler] = await Promise.all(
      ["er", "dur", "yuru", "kos"].map((ad) => yukleyici.loadAsync(YOL + ad + ".glb")));
    const m = govde.scene, malzeme = await malzemeSozu, tutucu = new THREE.Group();
    let bas = null, eskiSac = null;
    m.traverse((p) => {
      if (!p.isMesh) return;
      if (p.material.name === "m002_head") bas = p;
      if (p.material.name === "m002_opacity") eskiSac = p;
      p.material = malzeme[p.material.name] ?? p.material;
      p.frustumCulled = false;
    });
    tutucu.add(m);
    tutucu.updateMatrixWorld(true);
    const y = (ad) => m.getObjectByName("Bip01_" + ad).getWorldPosition(new THREE.Vector3()).y;
    const olcek = 1.47 / (y("Head") - y("L_Foot"));
    m.scale.multiplyScalar(olcek);
    m.position.y = 0.08 - y("L_Foot") * olcek;
    giydir(tutucu, m);
    tutucu.rotation.y = Math.PI; // oyunda yüz -z yönüne bakar

    karistirici = new THREE.AnimationMixer(m);
    ["dur", "yuru", "kos"].forEach((ad, i) => {
      const klip = klipler[i].animations[0];
      for (const iz of klip.tracks) { // yerinde yürüsün: ileri kayma sabitlenir
        if (iz.name !== "Bip01.position" && iz.name !== "Bip01_Pelvis.position") continue;
        const v = iz.values;
        for (let k = 3; k < v.length; k += 3) { v[k] = v[0]; if (iz.name === "Bip01.position") v[k + 2] = v[2]; }
      }
      hareket[ad] = karistirici.clipAction(klip);
    });
    hareket[simdiki].play();

    [ust, on, el] = ["R_UpperArm", "R_Forearm", "R_Hand"].map((ad) => m.getObjectByName("Bip01_" + ad));
    // Yeni yüz parçaları; yüklenemezse gövde eski saçla görünür.
    try {
      tutucu.updateMatrixWorld(true);
      yuz = await yuzKur(kisi, bas, m.scale.x, await yuzDosyalari);
      eskiSac.visible = false;
    } catch (hata) {
      console.error("Yüz parçaları yüklenemedi:", hata);
    }
    try {
      bicim = bicimKur(bas, [...(yuz?.ekler ?? []), eskiSac], yuz?.kupe);
    } catch (hata) {
      console.error("Yüz biçimlendirme kurulamadı:", hata);
    }
    kilicKolu.visible = true;
    kisi.add(tutucu);
    kisi.add(kisi.userData.sagDirsek); // kılıç artık gerçek eli izler
    model = m;
  }
  const hazir = yukle().catch((hata) => (goster(true), console.error("Gerçek model yüklenemedi:", hata)));

  return {
    hazir, // model ve yüz yüklenince (ya da yüklenemeyince) tamamlanır
    yuzBicimi: () => bicim, // model yüklenemediyse null
    // canlandir()'dan SONRA çağrılır.
    guncelle(hiz, dt, kolSerbest) {
      if (!model) return;
      const ad = hiz > 3 ? "kos" : hiz > 0.2 ? "yuru" : "dur";
      if (ad !== simdiki) {
        hareket[ad].reset().play();
        hareket[simdiki].crossFadeTo(hareket[ad], 0.25, false);
        simdiki = ad;
      }
      if (ad === "yuru") hareket.yuru.timeScale = THREE.MathUtils.clamp(hiz / YURUME_KLIP, 0.5, 1.6);
      if (ad === "kos") hareket.kos.timeScale = THREE.MathUtils.clamp(hiz / KOSMA_KLIP, 0.8, 1.4);

      if (yedekVar) { ust.quaternion.copy(yedek[0]); on.quaternion.copy(yedek[1]); }
      karistirici.update(dt);
      yedek[0].copy(ust.quaternion);
      yedek[1].copy(on.quaternion);
      yedekVar = true;
      kisi.updateMatrixWorld(true);

      // Vuruşta sağ kol, kilic.js'nin verdiği açıyı izler.
      kolAgirlik = THREE.MathUtils.clamp(kolAgirlik + (kolSerbest ? -dt : dt) * 10, 0, 1);
      if (kolAgirlik > 0) {
        hedef.copy(ASAGI).applyEuler(kisi.userData.sagKol.rotation)
          .applyQuaternion(kisi.getWorldQuaternion(q));
        yonelt(ust, on, kolAgirlik);
        yonelt(on, el, kolAgirlik);
      }

      // Kılıcı tutan boş eklemi gerçek ele oturt.
      const dirsek = kisi.userData.sagDirsek;
      kisi.worldToLocal(on.getWorldPosition(a));
      kisi.worldToLocal(el.getWorldPosition(b));
      a.subVectors(b, a).normalize();
      dirsek.quaternion.setFromUnitVectors(ASAGI, a);
      dirsek.position.copy(b).addScaledVector(a, -EL);
      yuz?.guncelle(dt);
    },
  };
}
