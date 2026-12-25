// yuz_paneli.js: "Yüz" düğmesi, biçim kaydırıcıları ve yüzü gösteren kamera.
// Üstteki görüntüde parmak sürüklenince kamera başın çevresinde döner.
import * as THREE from "three";
import { AYARLAR, SAVASCI } from "./kisi/bicim.js?v=2";

const UZAKLIK = 1.7; // m
const ACI = 30;      // dar görüş açısı yüzü çarpıtmaz
const HASSASLIK = 0.01; // piksel başına dönüş (radyan)

// bicim: gercek.yuzBicimi(); acilabilir(): şu an açılabilir mi; kapaninca(): kamerayı eski haline getirir.
export function yuzPaneliKur(sahne, kisi, kamera, bicim, acilabilir, kapaninca) {
  if (!bicim) return { acik: () => false, kamera() {} };
  const stil = document.createElement("style");
  stil.textContent = `
    #yuz-ac { position: fixed; z-index: 6; right: max(12px, env(safe-area-inset-right));
      top: calc(116px + env(safe-area-inset-top)); }
    #yuz-ac, #yuz-panel button { border: 0; border-radius: 10px; padding: 8px 10px; background: #ffdc96;
      color: #2b2410; font: bold 15px Georgia, serif; }
    body.yuz-acik > button, body.yuz-acik #can { display: none; }
    #yuz-panel { position: fixed; left: 0; right: 0; bottom: 0; z-index: 9; max-height: 50%; overflow-y: auto;
      box-sizing: border-box; padding: 10px 14px calc(10px + env(safe-area-inset-bottom));
      background: rgba(35,28,18,0.92); color: #f3e9d2; font: 14px Georgia, serif; }
    #yuz-panel[hidden] { display: none; }
    #yuz-panel div { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }
    #yuz-panel label { display: grid; grid-template-columns: 9.5em 1fr 2.5em; align-items: center; gap: 8px; }
    #yuz-panel input { width: 100%; min-height: 34px; }
    #yuz-panel output { text-align: right; }`;
  document.head.appendChild(stil);
  const oge = (tur, ust, yazi) => {
    const o = document.createElement(tur);
    if (yazi) o.textContent = yazi;
    ust.appendChild(o);
    return o;
  };
  const dugme = (ust, yazi, is) => {
    const d = oge("button", ust, yazi);
    d.addEventListener("click", is);
    return d;
  };

  let acik = false, aci = 0, egim = 0, parmak = null, gerilmeAcik = false, bekleyen = null;
  const panel = oge("div", document.body);
  panel.id = "yuz-panel";
  panel.hidden = true;
  const ustSira = oge("div", panel);
  dugme(ustSira, "Gerilme", () => { gerilmeAcik = !gerilmeAcik; bicim.gerilmeGoster(gerilmeAcik); });
  dugme(ustSira, "Kapat", () => ac(false));

  const kaydiricilar = AYARLAR.map(([ad, etiket, az, cok]) => {
    const satir = oge("label", panel);
    oge("span", satir, etiket);
    const giris = oge("input", satir);
    Object.assign(giris, { type: "range", min: az, max: cok, step: 1 });
    const sayi = oge("output", satir);
    giris.addEventListener("input", () => {
      sayi.textContent = giris.value;
      // Aynı karede gelen dokunuşlar birleştirilir.
      const ilk = !bekleyen;
      bekleyen = { ...bekleyen, [ad]: Number(giris.value) };
      if (ilk) requestAnimationFrame(() => { bicim.ata(bekleyen); bekleyen = null; yaz(); });
    });
    return { ad, giris, sayi };
  });
  const altSira = oge("div", panel);
  dugme(altSira, "Güçlü savaşçı", () => { bicim.ata(SAVASCI); doldur(); });
  dugme(altSira, "Özgün yüz", () => { bicim.ata(Object.fromEntries(AYARLAR.map((a) => [a[0], 0]))); doldur(); });
  const bilgi = oge("small", panel);

  function yaz() {
    const g = bicim.gerilme();
    bilgi.textContent = `Doku gerilmesi: en çok %${g.uzama} uzama, %${g.kisalma} kısalma; kenarların %${g.oran}'i %10'dan fazla değişti.`;
  }
  function doldur() {
    for (const k of kaydiricilar) k.giris.value = k.sayi.textContent = bicim.degerler[k.ad];
    yaz();
  }

  const isik = new THREE.DirectionalLight(0xfff0dc, 0.9); // gece de yüz görünsün
  const bas = new THREE.Vector3();
  let kemik = null;
  kisi.traverse((o) => { if (o.name === "Bip01_Head") kemik = o; });

  function ac(deger) {
    acik = deger;
    panel.hidden = !deger;
    document.body.classList.toggle("yuz-acik", deger);
    if (deger) {
      aci = egim = 0;
      parmak = null;
      doldur();
      sahne.add(isik, isik.target);
    } else {
      gerilmeAcik = false;
      bicim.gerilmeGoster(false);
      sahne.remove(isik, isik.target);
      kamera.clearViewOffset();
      kapaninca();
    }
  }
  // Panel açıkken dokunuş yakalama aşamasında alınır: takip kamerası ve hareket çubuğu görmez.
  window.addEventListener("pointerdown", (e) => {
    if (!acik || e.target.tagName !== "CANVAS") return;
    e.stopPropagation();
    if (!parmak) parmak = { no: e.pointerId, x: e.clientX, y: e.clientY };
  }, true);
  window.addEventListener("pointermove", (e) => {
    if (!acik || e.pointerId !== parmak?.no) return;
    aci -= (e.clientX - parmak.x) * HASSASLIK;
    egim = THREE.MathUtils.clamp(egim + (e.clientY - parmak.y) * HASSASLIK, -0.5, 1);
    parmak.x = e.clientX;
    parmak.y = e.clientY;
  }, true);
  const birak = (e) => { if (e.pointerId === parmak?.no) parmak = null; };
  window.addEventListener("pointerup", birak, true);
  window.addEventListener("pointercancel", birak, true);

  const acDugmesi = dugme(document.body, "Yüz", () => { if (acilabilir()) ac(true); });
  acDugmesi.id = "yuz-ac";

  return {
    acik: () => acik,
    // Panel açıkken her karede: kamera yüzün karşısında, yüz ekranın üst yarısında.
    kamera() {
      kemik.getWorldPosition(bas);
      bas.y += 0.05;
      const yon = kisi.rotation.y + Math.PI + aci;
      const uzak = UZAKLIK * Math.cos(egim);
      kamera.position.set(bas.x + Math.sin(yon) * uzak, bas.y + UZAKLIK * Math.sin(egim), bas.z + Math.cos(yon) * uzak);
      kamera.lookAt(bas);
      const en = window.innerWidth, boy = window.innerHeight;
      kamera.fov = ACI;
      kamera.setViewOffset(en, boy, 0, boy * 0.23, en, boy);
      isik.position.copy(kamera.position);
      isik.position.y += 0.6;
      isik.target.position.copy(bas);
    },
  };
}
