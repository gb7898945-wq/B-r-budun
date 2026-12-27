// Kas yerleri (sol taraf; sağ taraf aynalanır). Noktalar MakeHuman temel ağının yüzeyine ışınla oturtulur.
// on/ark(x, y): önden/arkadan; cev(y, açı): gövde-boyun çevresi (0 ön, 90 yan, 180 arka)
// uz(kemik, t, açı): kol/bacak (t kemik boyunca; 0 ön, 90 dış, 180 arka, -90 iç)
// Her kas: [grup, yükseklik, [nokta, yarıçap], ...]
export const KASLAR = [["yuzk", "Yüz kasları", "Yüz"], ["boyun", "Boyun"], ["trapez", "Omuz üstü (trapez)"], ["omuz", "Omuz"],
  ["gogus", "Göğüs"], ["karin", "Karın"], ["sira", "Kaburga üstü (testere) kaslar"], ["bel", "Bel ve kasık"], ["sirt", "Sırt"],
  ["kalca", "Kalça"], ["pazi", "Pazı"], ["arka", "Arka kol"], ["onkol", "Ön kol"], ["el", "El"], ["ustb", "Üst bacak (ön ve iç)"],
  ["arkab", "Arka bacak"], ["altb", "Baldır ve kaval"], ["ayak", "Ayak"]];

export const KEMIK = { ust: [[1.68, 5.25, 0.15], [3.13, 3.49, 0.13]], on: [[3.13, 3.49, 0.13], [4.31, 2.45, 1.76]],
  but: [[1.1, 0.49, 0.12], [1.58, -3.69, 0.32]], bal: [[1.58, -3.69, 0.32], [2.2, -7.45, 0]] };

export function kaslariYaz({ on, ark, cev, uz, nk }) {
  const L = [], k = (g, h, ...n) => L.push([g, h, n]);
  const ust = (t, a) => uz("ust", t, a), onk = (t, a) => uz("on", t, a), but = (t, a) => uz("but", t, a), bal = (t, a) => uz("bal", t, a);

  // Yüz
  k("yuzk", .02, [on(.62, 6.98), .12], [on(.68, 6.65), .2], [on(.62, 6.4), .1]);      // çiğneme
  k("yuzk", .014, [on(.08, 7.55), .07], [on(.3, 7.62), .1], [on(.55, 7.58), .05]);    // kaş
  k("yuzk", .014, [on(.72, 7.0), .1], [on(.52, 6.82), .09], [on(.38, 6.66), .04]);    // elmacık
  k("yuzk", .012, [on(.1, 7.75), .09], [on(.28, 8.02), .17], [on(.3, 8.2), .08]);     // alın
  // Boyun: köprücük-kulak arkası kası, gırtlak yanı
  k("boyun", .085, [cev(6.55, 100), .11], [cev(5.95, 55), .15], [cev(5.35, 12), .09]);
  k("boyun", .05, [cev(5.9, 62), .06], [cev(5.35, 38), .11], [cev(5.12, 30), .06]);
  k("boyun", .03, [cev(6.1, 14), .07], [cev(5.55, 8), .08], [cev(5.3, 6), .04]);
  // Trapez
  k("trapez", .075, [ark(.25, 6.2), .13], [ark(.65, 5.55), .34], [ark(1.45, 5.3), .15]);
  k("trapez", .06, [ark(.12, 5.2), .25], [ark(.65, 4.75), .36], [ark(1.3, 5.0), .08]);
  k("trapez", .05, [ark(.1, 4.6), .18], [ark(.22, 3.8), .2], [ark(.1, 2.9), .05]);
  // Omuz: ön, yan, arka baş
  k("omuz", .09, [ust(-.02, 35), .12], [ust(.18, 28), .24], [ust(.43, 65), .05]);
  k("omuz", .1, [ust(-.04, 90), .14], [ust(.16, 90), .28], [ust(.45, 85), .05]);
  k("omuz", .085, [ust(.0, 145), .12], [ust(.18, 150), .24], [ust(.43, 105), .05]);
  // Göğüs: üst, orta, alt lif demetleri
  k("gogus", .07, [on(.16, 4.62), .2], [on(.8, 4.55), .26], [on(1.55, 4.45), .1]);
  k("gogus", .085, [on(.2, 4.12), .34], [on(.85, 4.05), .42], [on(1.55, 4.35), .12]);
  k("gogus", .08, [on(.24, 3.66), .24], [on(.9, 3.58), .34], [on(1.5, 4.15), .1]);
  // Karın: dört sıra, ortada ve aralarda oluk
  for (const [y0, y1, x] of [[3.2, 2.82, .33], [2.68, 2.28, .34], [2.14, 1.74, .34]])
    k("karin", .06, [on(.2, (y0 + y1) / 2 - .02), (y0 - y1) * .55], [on(.5, (y0 + y1) / 2 + .04), (y0 - y1) * .5]);
  k("karin", .045, [on(.24, 1.45), .24], [on(.33, 1.0), .25], [on(.2, .45), .08]);
  // Testere kaslar
  for (const [x, y] of [[1.12, 3.3], [1.16, 2.95], [1.17, 2.6], [1.15, 2.27]])
    k("sira", .06, [cev(y - .14, 40), .045], [cev(y, 58), .13], [cev(y + .12, 78), .07]);
  // Bel (dış yan karın) ve kasık V çizgisi
  k("bel", .055, [cev(2.3, 62), .16], [cev(1.75, 68), .3], [cev(1.3, 62), .17]);
  k("bel", .04, [cev(2.55, 48), .08], [cev(1.8, 42), .17], [cev(1.3, 45), .08]);
  k("bel", -.045, [on(1.2, 1.45), .1], [on(.75, .9), .13], [on(.25, .35), .08]);
  // Sırt
  k("sirt", .065, [ark(1.45, 4.0), .14], [ark(1.0, 3.2), .48], [ark(.35, 1.9), .1]); // kanat
  k("sirt", .055, [ark(1.5, 3.85), .12], [ark(1.15, 2.85), .25], [ark(.95, 1.9), .06]);
  k("sirt", .06, [ark(.45, 4.45), .12], [ark(.95, 4.4), .27], [ark(1.55, 4.85), .08]); // kürek altı
  k("sirt", .055, [ark(.65, 3.85), .09], [ark(1.1, 4.0), .17], [ark(1.6, 4.65), .07]);
  k("sirt", .06, [ark(.24, 3.1), .1], [ark(.27, 2.0), .21], [ark(.22, 1.0), .1]);     // omurga yanı
  // Kalça
  k("kalca", .08, [ark(.22, .65), .28], [ark(.8, .2), .55], [ark(1.5, -.55), .18]);
  k("kalca", .05, [cev(1.25, 118), .2], [cev(.75, 108), .34], [cev(.25, 98), .12]);
  // Pazı
  k("pazi", .1, [ust(.3, -12), .08], [ust(.62, -8), .2], [ust(.93, 0), .045]);
  k("pazi", .085, [ust(.32, 22), .06], [ust(.6, 28), .15], [ust(.9, 12), .045]);
  k("pazi", .05, [ust(.55, 75), .06], [ust(.78, 68), .13], [ust(.98, 45), .05]);
  // Arka kol: üç baş
  k("arka", .085, [ust(.2, 135), .08], [ust(.46, 128), .19], [ust(.72, 150), .06]);
  k("arka", .075, [ust(.22, -155), .09], [ust(.5, -165), .18], [ust(.76, -178), .06]);
  k("arka", .05, [ust(.55, -125), .06], [ust(.76, -135), .13], [ust(.92, -160), .05]);
  // Ön kol: üst yumru, bükücüler, gericiler, kirişler
  k("onkol", .08, [onk(-.08, 65), .1], [onk(.22, 50), .17], [onk(.7, 40), .03]);
  k("onkol", .07, [onk(.0, -55), .09], [onk(.27, -40), .16], [onk(.66, -12), .04]);
  k("onkol", .055, [onk(.05, -115), .08], [onk(.3, -105), .13], [onk(.68, -75), .035]);
  k("onkol", .06, [onk(.05, 112), .07], [onk(.33, 118), .12], [onk(.7, 115), .03]);
  k("onkol", .045, [onk(.08, 158), .07], [onk(.35, 165), .11], [onk(.68, 165), .03]);
  k("onkol", .035, [onk(.6, -15), .04], [onk(.82, -8), .045], [onk(.98, 0), .03]);
  k("onkol", .03, [onk(.62, -45), .035], [onk(.82, -35), .04], [onk(.98, -30), .03]);
  // El: el sırtı kirişleri, başparmak ve serçe parmak yastığı
  for (const [a, b] of nk.parmak) k("el", .04, [a, .06], [b, .065]);
  k("el", .06, [nk.bas[0], .09], [nk.bas[1], .2], [nk.bas[2], .08]);
  k("el", .04, [nk.serce[0], .08], [nk.serce[1], .13], [nk.serce[2], .06]);
  // Üst bacak: dört başlı kas, terzi kası, iç yan
  k("ustb", .07, [but(.12, 8), .12], [but(.45, 2), .3], [but(.86, 0), .07]);
  k("ustb", .075, [but(.14, 75), .14], [but(.53, 62), .34], [but(.9, 42), .09]);
  k("ustb", .09, [but(.56, -38), .09], [but(.81, -40), .26], [but(.95, -30), .09]);
  k("ustb", .035, [but(.04, 30), .07], [but(.45, -38), .1], [but(.98, -92), .06]);
  k("ustb", .045, [but(.08, -62), .14], [but(.34, -88), .28], [but(.7, -105), .07]);
  // Arka bacak
  k("arkab", .065, [but(.16, 165), .12], [but(.5, 148), .25], [but(.98, 125), .06]);
  k("arkab", .065, [but(.16, -172), .12], [but(.52, -155), .25], [but(.98, -128), .06]);
  // Baldır ve kaval
  k("altb", .1, [bal(.02, -155), .12], [bal(.23, -148), .27], [bal(.46, -170), .08]);
  k("altb", .09, [bal(.02, 158), .11], [bal(.19, 148), .23], [bal(.4, 168), .08]);
  k("altb", .045, [bal(.36, 122), .09], [bal(.5, 130), .15], [bal(.75, 160), .05]);
  k("altb", .055, [bal(.07, 45), .09], [bal(.3, 38), .15], [bal(.78, 10), .04]);
  k("altb", .04, [bal(.1, 95), .07], [bal(.38, 92), .11], [bal(.8, 115), .035]);
  k("altb", .04, [bal(.58, 180), .09], [bal(.8, 180), .07], [bal(.98, 180), .055]);   // aşil
  // Ayak sırtı kirişleri
  for (const [a, b] of nk.ayak) k("ayak", .035, [a, .07], [b, .065]);
  return L;
}
