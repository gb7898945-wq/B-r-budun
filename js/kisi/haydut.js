// haydut.js: tek haydut. Fark eder, kovalar, sopayla vurur, uzaklaşılırsa yerine döner.
// Dört darbe yerse aman diler, yerine döner ve bir süre saldırmaz. Ölüm gösterilmez.
import * as THREE from "three";
import { karakterKur } from "./karakter.js?v=3";
import { yukseklik } from "../arazi.js?v=1";

const YER_X = -48, YER_Z = -34; // nöbet yeri: obanın kuzeybatı kıyısı
const GORME = 10;     // m, bu yakınlıkta fark eder
const BIRAKMA = 18;   // m, kahraman bundan uzaklaşırsa vazgeçer
const SINIR = 25;     // m, yerinden en çok bu kadar uzaklaşır
const KOSU = 3.4;     // m/sn (kahraman 5 ile kaçabilir)
const DONUS = 1.4;    // m/sn, yerine yürüyüş
const SALDIRI = 1.3;  // m, bu yakınlıkta vurmaya başlar
const MENZIL = 1.8;   // m, sopanın ulaştığı uzaklık
const GOVDE = 0.6;
const HAZIRLIK = 0.7; // sn, sopayı kaldırır (kaçmak için süre)
const VURUS = 0.15;
const TOPARLANMA = 0.9;
const SENDELEME = 0.7;
const DARBE = 25;     // kahramanın canından götürdüğü (can 100)
const DAYANMA = 4;    // kaç darbede aman diler
const AMAN = 4;       // sn, diz çökme
const DINLENME = 30;  // sn, sonrasında saldırmadığı süre

// can: js/can.js
export function haydutKur(sahne, can) {
  const govde = karakterKur({ kaftan: 0x34302b, kusak: 0x222222, sakal: true });
  govde.position.set(YER_X, 0, YER_Z);
  govde.rotation.order = "YXZ";
  const { solBacak, sagBacak, sagKol, sagDirsek, solDiz, sagDiz } = govde.userData;

  const sopa = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.028, 0.7, 8),
    new THREE.MeshStandardMaterial({ color: 0x3b2a1a, roughness: 1 }));
  sopa.position.set(0, -0.3, -0.3); // elde, ucu öne
  sopa.rotation.x = -Math.PI / 2;
  sagDirsek.add(sopa);
  sahne.add(govde);

  const uyari = document.createElement("div");
  uyari.id = "uyari";
  const parlama = document.createElement("div");
  parlama.id = "parlama";
  document.body.append(uyari, parlama);

  let durum = "bekle"; // bekle, kovala, saldir, sendele, don, aman
  let sure = 0, adim = 0, vurdu = false, uyariSuresi = 0, kizillik = 0;
  let dayanma = DAYANMA, dinlenme = 0;

  function soyle(metin) { uyari.textContent = metin; uyariSuresi = 1.2; }
  function gec(yeni) { durum = yeni; sure = 0; }
  const bak = (dx, dz) => { govde.rotation.y = Math.atan2(-dx, -dz); };

  function yuru(dx, dz, uzaklik, hiz, dt) {
    bak(dx, dz);
    govde.position.x += (dx / uzaklik) * hiz * dt;
    govde.position.z += (dz / uzaklik) * hiz * dt;
    adim += hiz * dt * 3.2;
    solBacak.rotation.x = Math.sin(adim) * 0.6;
    sagBacak.rotation.x = -solBacak.rotation.x;
    solDiz.rotation.x = -Math.max(0, Math.cos(adim)) * 1.1;
    sagDiz.rotation.x = -Math.max(0, -Math.cos(adim)) * 1.1;
  }

  function vurusAni(kahraman, dx, dz, uzaklik) {
    const onde = (-Math.sin(govde.rotation.y) * dx - Math.cos(govde.rotation.y) * dz) / (uzaklik || 1);
    if (uzaklik > MENZIL || onde < 0.5) return; // geri ya da yana kaçıldı
    kahraman.position.x += (dx / (uzaklik || 1)) * 0.3;
    kahraman.position.z += (dz / (uzaklik || 1)) * 0.3;
    kizillik = 1;
    soyle("Darbe aldın!");
    // Kahraman düşerse haydut bırakıp gider.
    if (can.yara(DARBE)) { gec("don"); dinlenme = DINLENME; dayanma = DAYANMA; uyari.textContent = ""; }
    if (navigator.vibrate) navigator.vibrate(90);
  }

  return {
    konum: govde.position,
    // Kahramanın kılıcı değince kilic.js çağırır; ekrana yazılacak sözü döndürür.
    vuruldu(ileriX, ileriZ) {
      if (durum === "aman" || dinlenme > 0) return "Aman dileyene vurulmaz";
      govde.position.x += ileriX * 0.45;
      govde.position.z += ileriZ * 0.45;
      dayanma--;
      if (dayanma > 0) { gec("sendele"); return "Haydut sendeledi"; }
      gec("aman");
      dinlenme = DINLENME;
      soyle("Haydut: Aman!");
      return "Haydut yenildi";
    },
    // Her karede. aktif = false iken (konuşma) haydut durur.
    guncelle(kahraman, aktif, dt) {
      if (uyariSuresi > 0) {
        uyariSuresi -= dt;
        if (uyariSuresi <= 0) uyari.textContent = "";
      }
      if (kizillik > 0) {
        kizillik = Math.max(0, kizillik - 2.5 * dt);
        parlama.style.opacity = kizillik;
      }
      if (!aktif) return;
      if (dinlenme > 0 && durum !== "aman") {
        dinlenme -= dt;
        if (dinlenme <= 0) dayanma = DAYANMA;
      }

      const dx = kahraman.position.x - govde.position.x;
      const dz = kahraman.position.z - govde.position.z;
      const uzaklik = Math.hypot(dx, dz);
      const yerX = YER_X - govde.position.x, yerZ = YER_Z - govde.position.z;
      const yerden = Math.hypot(yerX, yerZ);
      sure += dt;
      let kolX = 0, egim = 0, yuruyor = false;

      if (durum === "bekle") {
        if (uzaklik < GORME && dinlenme <= 0) { gec("kovala"); soyle("Haydut seni gördü!"); }
      } else if (durum === "kovala") {
        if (uzaklik > BIRAKMA || yerden > SINIR) gec("don");
        else if (uzaklik <= SALDIRI) { bak(dx, dz); gec("saldir"); vurdu = false; }
        else { yuru(dx, dz, uzaklik, KOSU, dt); yuruyor = true; }
      } else if (durum === "don") {
        if (yerden < 0.2) gec("bekle");
        else {
          yuru(yerX, yerZ, yerden, DONUS, dt);
          yuruyor = true;
          // Yerine yakınken kahraman yaklaşırsa yeniden kovalar.
          if (dinlenme <= 0 && uzaklik < GORME && yerden < SINIR * 0.6) gec("kovala");
        }
      } else if (durum === "saldir") {
        if (sure < HAZIRLIK) {
          if (sure < HAZIRLIK * 0.6) bak(dx, dz); // sonra yön kilitlenir
          kolX = 2.8 * (sure / HAZIRLIK);
        } else if (sure < HAZIRLIK + VURUS) {
          kolX = 2.8 - 2.1 * ((sure - HAZIRLIK) / VURUS);
        } else {
          if (!vurdu) { vurdu = true; vurusAni(kahraman, dx, dz, uzaklik); }
          kolX = 0.7 * Math.max(0, 1 - (sure - HAZIRLIK - VURUS) / TOPARLANMA);
          if (sure >= HAZIRLIK + VURUS + TOPARLANMA) gec("kovala");
        }
      } else if (durum === "sendele") {
        egim = Math.sin(Math.min(1, sure / SENDELEME) * Math.PI) * 0.35;
        if (sure >= SENDELEME) gec("kovala");
      } else if (durum === "aman") {
        egim = -0.35; // öne eğilir
        if (sure >= AMAN) gec("don");
      }
      govde.position.y = yukseklik(govde.position.x, govde.position.z) - (durum === "aman" ? 0.35 : 0); // diz çökmüş

      sagKol.rotation.x = kolX;
      govde.rotation.x = egim;
      if (!yuruyor) solBacak.rotation.x = sagBacak.rotation.x = solDiz.rotation.x = sagDiz.rotation.x = 0;

      // İç içe geçmeyi önle.
      const ax = kahraman.position.x - govde.position.x;
      const az = kahraman.position.z - govde.position.z;
      const ara = Math.hypot(ax, az);
      if (ara < GOVDE && ara > 0.001) {
        kahraman.position.x = govde.position.x + (ax / ara) * GOVDE;
        kahraman.position.z = govde.position.z + (az / ara) * GOVDE;
      }
    },
  };
}
