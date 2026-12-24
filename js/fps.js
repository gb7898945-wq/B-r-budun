// fps.js: saniyedeki kare sayısını ve en uzun kareyi gösterir.
export function fpsKur(oge) {
  let once = performance.now(), basi = once, kare = 0, enUzun = 0;
  return function olc() {
    const simdi = performance.now();
    enUzun = Math.max(enUzun, simdi - once);
    once = simdi;
    kare++;
    if (simdi - basi >= 1000) {
      const fps = Math.round((kare * 1000) / (simdi - basi));
      oge.textContent = `FPS ${fps}, en uzun kare ${Math.round(enUzun)} ms`;
      basi = simdi;
      kare = 0;
      enUzun = 0;
    }
  };
}
