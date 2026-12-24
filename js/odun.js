// odun.js: yerdeki kuru dallar, "Topla" düğmesi ve sayaç (ETKILESIM E3).
// Dallar yalnız görev alındıktan sonra toplanabilir.
import * as THREE from "three";

const GEREKEN = 5;
const UZAKLIK = 1.4;  // toplama uzaklığı, m
const EGILME = 0.7;   // eğilip alma süresi, sn
const YERLER = [[-4, -3], [-7, -7], [-3, -11], [3, -12], [8, -9], [9, -3], [6, 3], [-6, 4], [-10, -1]];

export function odunKur(sahne) {
  const geo = new THREE.CylinderGeometry(0.025, 0.035, 0.8, 6);
  geo.rotateZ(Math.PI / 2); // yere yatık
  const malzeme = new THREE.MeshStandardMaterial({ color: 0x5b4330, roughness: 1 });
  const dallar = YERLER.map(([x, z], i) => {
    const demet = new THREE.Group();
    for (let j = 0; j < 4; j++) {
      const dal = new THREE.Mesh(geo, malzeme);
      dal.position.set((j - 1.5) * 0.07, 0.035 + j * 0.012, (j % 2) * 0.12 - 0.06);
      dal.rotation.y = i * 1.3 + j * 0.55;
      dal.scale.x = 1 - j * 0.12;
      demet.add(dal);
    }
    demet.position.set(x, 0, z);
    sahne.add(demet);
    return demet;
  });

  const dugme = document.createElement("button");
  dugme.id = "topla-dugmesi";
  dugme.textContent = "Topla";
  dugme.hidden = true;
  const sayac = document.createElement("div");
  sayac.id = "sayac";
  sayac.hidden = true;
  document.body.append(dugme, sayac);

  let sayi = 0, yakin = null, alinan = null, sure = 0;

  function topla() {
    if (!yakin || alinan) return;
    alinan = yakin;
    sure = 0;
    dugme.hidden = true;
  }
  dugme.addEventListener("click", topla);
  window.addEventListener("keydown", (e) => { if (e.code === "KeyE") topla(); });

  function yaz() {
    sayac.textContent = sayi < GEREKEN ? `Kuru dal ${sayi}/${GEREKEN}`
      : `Kuru dal ${sayi}/${GEREKEN}: Ay Katun'a götür`;
  }

  return {
    hazir: () => sayi >= GEREKEN, // götürülecek kadar dal toplandı mı
    teslim() {
      sayac.textContent = "Görev tamamlandı";
      setTimeout(() => { sayac.hidden = true; }, 4000);
    },
    mesgul: () => alinan !== null, // eğilirken yürünmez
    // Her karede çağrılır. gorevde: görev alındı mı.
    guncelle(kisi, gorevde, dt) {
      if (gorevde && sayac.hidden) { sayac.hidden = false; yaz(); }

      if (alinan) {
        // Eğilmeden önce dala döner.
        if (sure === 0) kisi.rotation.y = Math.atan2(kisi.position.x - alinan.position.x, kisi.position.z - alinan.position.z);
        sure += dt;
        kisi.rotation.x = -Math.sin(Math.min(1, sure / EGILME) * Math.PI) * 0.7;
        if (sure >= EGILME / 2 && alinan.visible) {
          alinan.visible = false;
          sayi++;
          yaz();
        }
        if (sure >= EGILME) { kisi.rotation.x = 0; alinan = null; }
        return;
      }

      yakin = null;
      if (gorevde && sayi < GEREKEN) {
        for (const d of dallar) {
          if (d.visible && Math.hypot(kisi.position.x - d.position.x, kisi.position.z - d.position.z) < UZAKLIK) {
            yakin = d;
            break;
          }
        }
      }
      if (dugme.hidden !== !yakin) dugme.hidden = !yakin;
    },
  };
}
