// can.js: kahramanın canı, yere düşme ve obada yaralı uyanma (MEKANIK M2).
const EN_COK = 100;
const UYANINCA = 60;   // yaralı uyanır
const BEKLEME = 6;     // sn, darbeden sonra can dolmaya başlamadan önce
const DOLMA = 3;       // can/sn
const DUSME = 0.8;     // sn
const UYANMA = 3;      // sn, obada gözünü açar
const BITIS = 4;       // sn, ekran açılır

export function canKur(kahraman) {
  const oge = (id) => {
    const o = document.createElement("div");
    o.id = id;
    document.body.appendChild(o);
    return o;
  };
  const cubuk = oge("can"), dolu = document.createElement("div"), karartma = oge("karartma");
  cubuk.appendChild(dolu);

  let can = EN_COK, sonDarbe = BEKLEME, dusus = -1, uyandi = false, cizilen = -1;

  function ciz() {
    const yuzde = Math.round(can);
    if (yuzde !== cizilen) { cizilen = yuzde; dolu.style.width = `${yuzde}%`; }
  }
  ciz();

  return {
    yerde: () => dusus >= 0,
    // Darbe alınca; bu darbeyle yere düştüyse true döner.
    yara(miktar) {
      if (dusus >= 0) return false;
      can = Math.max(0, can - miktar);
      sonDarbe = 0;
      ciz();
      if (can > 0) return false;
      dusus = 0;
      uyandi = false;
      document.body.classList.add("yerde"); // düğmeler gizlenir
      return true;
    },
    guncelle(dt) {
      if (dusus < 0) {
        sonDarbe += dt;
        if (sonDarbe >= BEKLEME && can < EN_COK) { can = Math.min(EN_COK, can + DOLMA * dt); ciz(); }
        return;
      }
      dusus += dt;
      if (!uyandi) {
        kahraman.rotation.x = Math.min(1, dusus / DUSME) * Math.PI / 2; // sırtüstü
        karartma.style.opacity = Math.max(0, Math.min(1, (dusus - DUSME) / 1));
        if (dusus >= UYANMA) {
          uyandi = true;
          kahraman.position.set(0, 0, 0);
          kahraman.rotation.set(0, 0, 0);
          can = UYANINCA;
          sonDarbe = 0;
          ciz();
          karartma.textContent = "Obada yaralı uyandın";
        }
      } else if (dusus >= BITIS) {
        karartma.style.opacity = Math.max(0, 1 - (dusus - BITIS));
        if (dusus >= BITIS + 1) {
          dusus = -1;
          karartma.textContent = "";
          document.body.classList.remove("yerde");
        }
      }
    },
  };
}
