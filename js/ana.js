// ana.js: sahneyi kurar ve her karede çizer.
import * as THREE from "three";
import { obaKur, obaCarpisma } from "./oba.js?v=1";
import { dunyaKur } from "./dunya.js?v=3";
import { gunlukKur } from "./gunluk.js?v=1";
import { araziKur, yereOturt } from "./arazi.js?v=1";
import { fpsKur } from "./fps.js?v=1";
import { karakterKur, canlandir } from "./kisi/karakter.js?v=3";
import { gercekKur } from "./kisi/gercek.js?v=8";
import { yuzPaneliKur } from "./yuz_paneli.js?v=2";
import { hareketKur } from "./hareket.js?v=5";
import { cubukKur } from "./cubuk.js?v=3";
import { npcKur } from "./kisi/npc.js?v=4";
import { konusmaKur } from "./konusma.js?v=5";
import { odunKur } from "./odun.js?v=2";
import { kilicKur } from "./kilic.js?v=4";
import { canKur } from "./can.js?v=1";
import { haydutKur } from "./kisi/haydut.js?v=5";
import { bakisKur } from "./bakis.js?v=6";

const cizici = new THREE.WebGLRenderer({ antialias: true });
document.body.appendChild(cizici.domElement);

const sahne = new THREE.Scene();
const gunluk = gunlukKur(sahne, dunyaKur(sahne));
const araziGuncelle = araziKur(sahne);
const obaGuncelle = obaKur(sahne);
const kahraman = karakterKur();
kahraman.rotation.order = "YXZ"; // eğilme, döndüğü yöne doğru olsun
sahne.add(kahraman);
const gercek = gercekKur(kahraman); // kilicKur'dan önce

const kamera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);

function boyutla() {
  cizici.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  cizici.setSize(window.innerWidth, window.innerHeight);
  kamera.aspect = window.innerWidth / window.innerHeight;
  // Dik tutulan telefonda görüş çok daralmasın: yatay açı en az 45°, dikey en fazla 80°.
  const gerekli = 2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(THREE.MathUtils.degToRad(22.5)) / kamera.aspect));
  kamera.fov = Math.min(80, Math.max(60, gerekli));
  kamera.updateProjectionMatrix();
}
window.addEventListener("resize", boyutla);
boyutla();

const olc = fpsKur(document.getElementById("bilgi"));
const hareketGuncelle = hareketKur();
const bakis = bakisKur(cizici.domElement);
cubukKur(cizici.domElement);
const npcGuncelle = npcKur(sahne);
const odun = odunKur(sahne);
const konusma = konusmaKur(odun);
const can = canKur(kahraman);
const haydut = haydutKur(sahne, can);
const kilic = kilicKur(sahne, kahraman, haydut);
const saat = new THREE.Clock();
const onceki = new THREE.Vector3().copy(kahraman.position); // adım hızını ölçmek için
let panel = null; // yüz paneli, model yüklenince kurulur

function ciz() {
  const dt = Math.min(saat.getDelta(), 0.1); // sekme olursa büyük sıçramayı sınırlar
  // Yüz paneli açıkken oyun durur; yalnız kahraman canlanır.
  if (panel?.acik()) {
    canlandir(kahraman, 0, dt, true);
    gercek.guncelle(0, dt, true);
    panel.kamera();
    kamera.updateProjectionMatrix();
    cizici.render(sahne, kamera);
    olc();
    return;
  }
  // Konuşurken, dal alırken ve vururken kahraman yerinde durur.
  if (!konusma.acik() && !odun.mesgul() && !kilic.mesgul() && !can.yerde()) hareketGuncelle(kahraman, bakis.yatayAci(), dt);
  gunluk.guncelle(dt);
  konusma.yakinlik(npcGuncelle(kahraman, konusma.acik(), gunluk.saat(), gunluk.hizli(), dt));
  odun.guncelle(kahraman, konusma.gorevde(), dt);
  kilic.guncelle(!konusma.acik() && !odun.mesgul() && !can.yerde(), dt);
  haydut.guncelle(kahraman, !konusma.acik(), dt);
  can.guncelle(dt); // odundan sonra: düşme eğilmesi ezilmesin
  obaGuncelle(dt);
  obaCarpisma(kahraman.position);
  yereOturt(kahraman.position); // hareket ve itmelerden sonra
  araziGuncelle(kahraman.position);
  const yol = Math.hypot(kahraman.position.x - onceki.x, kahraman.position.z - onceki.z);
  onceki.copy(kahraman.position);
  // Obada uyanırken yer değiştirme adım sayılmaz.
  const adimHizi = can.yerde() || dt === 0 ? 0 : yol / dt;
  canlandir(kahraman, adimHizi, dt, !kilic.mesgul());
  gercek.guncelle(adimHizi, dt, !kilic.mesgul());
  bakis.guncelle(kahraman, kamera);
  cizici.render(sahne, kamera);
  olc();
}

// Oyun, kahraman tamamen inmeden başlamaz; yükleme ekranı ilk kare çizilince kalkar.
await gercek.hazir;
panel = yuzPaneliKur(sahne, kahraman, kamera, gercek.yuzBicimi(),
  () => !konusma.acik() && !odun.mesgul() && !kilic.mesgul() && !can.yerde(), boyutla);
saat.getDelta(); // bekleme süresi oyuna sayılmasın
ciz();
document.getElementById("yukleme").remove();
cizici.setAnimationLoop(ciz);
