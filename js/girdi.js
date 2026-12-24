// girdi.js: klavye ve hareket çubuğunun ortak girdi durumu.
// hareket.js buradan okur.
export const tus = Object.create(null);
export const cubuk = { x: 0, y: 0 }; // cubuk.js doldurur

window.addEventListener("keydown", (e) => { tus[e.code] = true; });
window.addEventListener("keyup", (e) => { tus[e.code] = false; });
