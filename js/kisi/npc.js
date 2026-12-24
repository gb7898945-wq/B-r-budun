// npc.js: obadaki kişiler. Yakınlık, yüzünü dönme ve içinden geçmeyi önleme.
import { karakterKur } from "./karakter.js?v=2";

const KONUSMA_UZAKLIGI = 2.5; // m
const GOVDE = 0.6;            // iki kişi arasındaki en az uzaklık, m

export function npcKur(sahne) {
  const ayKatun = karakterKur({ kaftan: 0x7d2b25, kusak: 0xc29a45 });
  ayKatun.position.set(1.5, 0, -5);
  ayKatun.rotation.y = Math.PI; // yüzü kahramanın başladığı yere
  sahne.add(ayKatun);

  // Her karede çağrılır; yakındaysa kişinin kimliğini döndürür.
  return function guncelle(kahraman, konusuyor) {
    const dx = kahraman.position.x - ayKatun.position.x;
    const dz = kahraman.position.z - ayKatun.position.z;
    const uzaklik = Math.hypot(dx, dz);
    if (uzaklik < GOVDE && uzaklik > 0.001) {
      kahraman.position.x = ayKatun.position.x + (dx / uzaklik) * GOVDE;
      kahraman.position.z = ayKatun.position.z + (dz / uzaklik) * GOVDE;
    }
    if (konusuyor) ayKatun.rotation.y = Math.atan2(-dx, -dz);
    return uzaklik < KONUSMA_UZAKLIGI ? "ay_katun" : null;
  };
}
