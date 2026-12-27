// B3: birlikte yükselen sürgüleri kısar. Tek sürgü tek başına hiç kısılmaz.
// Boyun Biçimi, Karın kası, Meme ve Popo boyutu bu kurala girmez.
const arti = (x) => Math.max(0, x ?? 0);
const olcu = (ad) => `measure-${ad}|decr`;
const BOLGE = { uyluk: olcu("thigh-circ"), baldir: olcu("calf-circ"), ustkol: olcu("upperarm-circ"), onkol: null,
  omuz: olcu("shoulder-dist"), gogus: olcu("bust-circ"), sirt: "torso-vshape|decr" };
const KOL = olcu("upperarm-length");
const GOVDE = [...Object.values(BOLGE).filter(Boolean), olcu("waist-circ"), "stomach-tone|decr", olcu("hips-circ"), "kilo", "kas"];
const ESIK = 1.5, TABAN = 0.5; // bölge başına toplam şişirme payı; yerel sürgülere kalan en az pay

export function dengele(d) {
  const s = { ...d };
  const genel = arti(d.kilo) + arti(d.kas); // kilo ve kas hacmi ana sürgü: değişmez
  for (const [g, k] of Object.entries(BOLGE)) {
    const b = `b.${g}`, yerel = arti(d[k]) + arti(d[b]);
    const carpan = Math.min(1, Math.max(TABAN, ESIK - genel) / (yerel || 1));
    if (carpan === 1) continue;
    if (arti(d[k])) s[k] = d[k] * carpan;
    if (arti(d[b])) s[b] = d[b] * carpan;
  }
  // Uzun kol: başka gövde sürgüleri de yüksekse kol boyu payı azalır
  if (arti(d[KOL])) s[KOL] = d[KOL] / (1 + 0.25 * Math.max(0, GOVDE.reduce((t, k) => t + arti(d[k]), 0) - 1));
  return s;
}
