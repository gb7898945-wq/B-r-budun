// gunluk.js: oyun saati (1 gün = 24 dakika), gökyüzü ve ışığın güne göre değişmesi, deneme için hızlandırma.
import * as THREE from "three";

const GUN = 1440; // saniye
// saat, gök rengi, güneş rengi, güneş gücü, ortam ışığı
const ANLAR = [
  [0, 0x1b2438, 0x8fa6d0, 0.35, 0.65], [5, 0x1b2438, 0x8fa6d0, 0.35, 0.65],
  [6.5, 0xd9a27a, 0xffc48a, 1.2, 1.1], [8.5, 0x9fbfd9, 0xfff0d0, 2, 1.6],
  [17, 0x9fbfd9, 0xfff0d0, 2, 1.6], [19, 0xd98a5e, 0xffa060, 1.1, 1.05],
  [21, 0x1b2438, 0x8fa6d0, 0.35, 0.65], [24, 0x1b2438, 0x8fa6d0, 0.35, 0.65],
];

export function gunlukKur(sahne, { gunes, ortam }) {
  let saat = 8, hizli = false;
  const kutu = document.createElement("button");
  kutu.style.cssText = "position:fixed;right:max(12px,env(safe-area-inset-right));top:max(12px,env(safe-area-inset-top));" +
    "padding:8px 12px;border:0;border-radius:10px;background:rgba(255,220,150,0.85);color:#2b2410;font:bold 15px Georgia,serif;z-index:6";
  document.body.appendChild(kutu);
  kutu.addEventListener("click", () => { hizli = !hizli; yaz(); });
  let yazilan = "";
  function yaz() {
    const s = Math.floor(saat), d = Math.floor((saat - s) * 6) * 10;
    const metin = `${String(s).padStart(2, "0")}:${String(d).padStart(2, "0")} ${hizli ? "▶▶ hızlı" : "▶"}`;
    if (metin !== yazilan) kutu.textContent = yazilan = metin;
  }

  const a = new THREE.Color(), b = new THREE.Color();
  return {
    saat: () => saat,
    hizli: () => hizli,
    guncelle(dt) {
      saat = (saat + (dt * (hizli ? 60 : 1) * 24) / GUN) % 24;
      let i = 0;
      while (ANLAR[i + 1][0] <= saat) i++;
      const x = ANLAR[i], y = ANLAR[i + 1], t = (saat - x[0]) / (y[0] - x[0]);
      sahne.background.copy(a.set(x[1])).lerp(b.set(y[1]), t);
      sahne.fog.color.copy(sahne.background);
      gunes.color.copy(a.set(x[2])).lerp(b.set(y[2]), t);
      gunes.intensity = THREE.MathUtils.lerp(x[3], y[3], t);
      ortam.intensity = THREE.MathUtils.lerp(x[4], y[4], t);
      const aci = ((saat - 6) / 12) * Math.PI; // 6'da doğar, 18'de batar
      gunes.position.set(Math.cos(aci) * 45, Math.max(12, Math.sin(aci) * 45), 10);
      yaz();
    },
  };
}
