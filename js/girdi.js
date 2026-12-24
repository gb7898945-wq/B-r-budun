// girdi.js: klavye ve (GEÇİCİ) dokunmatik test düğmelerinin ortak girdi durumu.
// hareket.js buradan okur; kaynağın klavye mi, parmak mı olduğuyla ilgilenmez.
export const tus = Object.create(null);

window.addEventListener("keydown", (e) => { tus[e.code] = true; });
window.addEventListener("keyup", (e) => { tus[e.code] = false; });

export function dugmeBas(kod) { tus[kod] = true; }
export function dugmeBirak(kod) { tus[kod] = false; }
