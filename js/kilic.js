// kilic.js: tahta talim kılıcı, yönlü vuruş ve talim kazığı.
// "Vur"a dokun: üstten. Sola ya da sağa kaydırıp bırak: o yandan. Klavye: F üst, Z sol, C sağ.
import * as THREE from "three";

const HAZIRLIK = 0.2;   // sn, kolu kaldırma
const VURUS = 0.15;     // sn, savurma
const TOPARLANMA = 0.25;
const MENZIL = 1.8;     // m
const KAYDIRMA = 30;    // piksel; bundan az kayma "üstten" sayılır
const DINLENME_Z = 0.08; // sağ kolun duruştaki açıklığı (karakter.js ile aynı)

// Her yön için kolun [kaldırma x, kaldırma y, bitiş x, bitiş y] açıları.
const ACILAR = {
  ust: [2.8, 0, 0.7, 0],
  sag: [1.5, -1.3, 1.3, 1.0],
  sol: [1.5, 1.2, 1.3, -1.0],
};
const AD = { ust: "üstten", sag: "sağdan", sol: "soldan" };

function parca(ust, geo, renk, x, y, z) {
  const p = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: renk, roughness: 0.95 }));
  p.position.set(x, y, z);
  ust.add(p);
  return p;
}

// haydut: { konum, vuruldu(ileriX, ileriZ) } (js/kisi/haydut.js)
export function kilicKur(sahne, kisi, haydut) {
  const kol = kisi.userData.sagKol;
  kol.rotation.order = "YXZ";
  const dirsek = kisi.userData.sagDirsek;

  const kilic = new THREE.Group();
  kilic.position.set(0, -0.3, 0); // el
  kilic.rotation.x = -0.6;
  parca(kilic, new THREE.BoxGeometry(0.03, 0.06, 0.75), 0x9a7446, 0, 0, -0.44);
  parca(kilic, new THREE.BoxGeometry(0.04, 0.16, 0.035), 0x4a3322, 0, 0, -0.07);
  dirsek.add(kilic);

  const kazik = new THREE.Group();
  kazik.position.set(-2.5, 0, -2.5);
  parca(kazik, new THREE.CylinderGeometry(0.11, 0.13, 1.6, 10), 0x6b4a2c, 0, 0.8, 0);
  parca(kazik, new THREE.CylinderGeometry(0.16, 0.16, 0.3, 10), 0xb5a06a, 0, 1.25, 0); // saman sargı
  sahne.add(kazik);

  const dugme = document.createElement("button");
  dugme.id = "vur-dugmesi";
  dugme.textContent = "Vur";
  const yazi = document.createElement("div");
  yazi.id = "isabet";
  document.body.append(dugme, yazi);

  let yon = null;   // süren vuruşun yönü
  let sure = 0;
  let bakildi = true; // isabet bu vuruşta denetlendi mi
  let izinli = true;
  let sallanma = 0, yanX = 0, yanZ = 0, yaziSuresi = 0;

  function vur(secilen) {
    if (yon || !izinli) return;
    // Dokunmatikte nişan zor: haydut yakınsa kahraman ona döner.
    const hx = haydut.konum.x - kisi.position.x, hz = haydut.konum.z - kisi.position.z;
    if (Math.hypot(hx, hz) < 2.2) kisi.rotation.y = Math.atan2(-hx, -hz);
    yon = secilen;
    sure = 0;
    bakildi = false;
  }

  // "click" ikinci parmakta gelmeyebildiği için pointer olayları kullanılır.
  let parmak = null, sonX = 0;
  dugme.addEventListener("pointerdown", (e) => {
    parmak = e.pointerId;
    sonX = e.clientX;
    dugme.setPointerCapture(parmak);
  });
  dugme.addEventListener("pointerup", (e) => {
    if (e.pointerId !== parmak) return;
    parmak = null;
    const kayma = e.clientX - sonX;
    vur(kayma < -KAYDIRMA ? "sol" : kayma > KAYDIRMA ? "sag" : "ust");
  });
  window.addEventListener("keydown", (e) => {
    if (e.repeat) return;
    if (e.code === "KeyF") vur("ust");
    if (e.code === "KeyZ") vur("sol");
    if (e.code === "KeyC") vur("sag");
  });

  // Hedef menzilde ve öndeyse ona doğru yönü döndürür, değilse null.
  function ulasir(konum) {
    const dx = konum.x - kisi.position.x, dz = konum.z - kisi.position.z;
    const uzaklik = Math.hypot(dx, dz);
    // Kahramanın yüzü -z yönüne bakar.
    const onde = (-Math.sin(kisi.rotation.y) * dx - Math.cos(kisi.rotation.y) * dz) / (uzaklik || 1);
    if (uzaklik > MENZIL || onde < 0.5) return null;
    return [dx / uzaklik, dz / uzaklik];
  }

  function isabetDenetle() {
    const h = ulasir(haydut.konum);
    if (h) {
      yazi.textContent = `${haydut.vuruldu(h[0], h[1])} (${AD[yon]})`;
      yaziSuresi = 1;
      return;
    }
    const k = ulasir(kazik.position);
    if (!k) return;
    const [ileriX, ileriZ] = k;
    // Üstten vuruş ileri, yandan vuruş karşı yana yatırır.
    const yanal = yon === "sag" ? -1 : yon === "sol" ? 1 : 0;
    yanX = yanal ? -ileriZ * yanal : ileriX;
    yanZ = yanal ? ileriX * yanal : ileriZ;
    sallanma = 0.6;
    yazi.textContent = `İsabet (${AD[yon]})`;
    yaziSuresi = 1;
  }

  return {
    mesgul: () => yon !== null,
    // Her karede: serbest = vurulabilir mi (konuşma ya da dal alma yokken).
    guncelle(serbest, dt) {
      izinli = serbest;
      dugme.hidden = !serbest;

      if (yon) {
        sure += dt;
        const [kx, ky, bx, by] = ACILAR[yon];
        let x, y, agirlik = 1;
        if (sure < HAZIRLIK) {
          agirlik = sure / HAZIRLIK;
          x = kx; y = ky;
        } else if (sure < HAZIRLIK + VURUS) {
          const t = (sure - HAZIRLIK) / VURUS;
          x = kx + (bx - kx) * t; y = ky + (by - ky) * t;
        } else {
          if (!bakildi) { bakildi = true; isabetDenetle(); }
          agirlik = Math.max(0, 1 - (sure - HAZIRLIK - VURUS) / TOPARLANMA);
          x = bx; y = by;
        }
        kol.rotation.set(x * agirlik, y * agirlik, DINLENME_Z * (1 - agirlik));
        if (sure >= HAZIRLIK + VURUS + TOPARLANMA) {
          yon = null;
          kol.rotation.set(0, 0, DINLENME_Z);
        }
      }

      // Kazık sallanıp durur.
      sallanma *= Math.max(0, 1 - 4 * dt);
      const egim = sallanma * Math.cos(sallanma * 25) * 0.5;
      kazik.rotation.set(yanZ * egim, 0, -yanX * egim);

      if (yaziSuresi > 0) {
        yaziSuresi -= dt;
        if (yaziSuresi <= 0) yazi.textContent = "";
      }
    },
  };
}
