// Elle ölçüm (K2.3-B): telefonda parmakla yapılan hareketleri, yakın / tam boy ayrımıyla ölçer.
// Yalnız "Elle ölçüm" açıkken çalışır.
export function olcumKur(kutu, kamera, cizer, bilgi) {
  const dugme = document.createElement("button");
  dugme.textContent = "Elle ölçüm: başlat"; dugme.style.cssText = "position:absolute;right:6px;top:52px;z-index:1";
  kutu.append(dugme);
  let acik = false, onceki = 0, parmak = 0, kameraSon = -1e9, surguSon = -1e9, dugmeSon = -1e9, tik = 0;
  const kayit = new Map(), gecikme = [], bilgiler = new Set();
  const tuval = cizer.domElement;
  tuval.addEventListener("pointerdown", () => parmak++);
  for (const t of ["pointerup", "pointercancel"]) tuval.addEventListener(t, () => (parmak = Math.max(0, parmak - 1)));
  tuval.addEventListener("pointermove", () => { if (parmak) kameraSon = performance.now(); });
  document.addEventListener("input", (e) => { if (e.target.type === "range") surguSon = performance.now(); }, true);
  document.addEventListener("click", (e) => {
    const ad = e.target.textContent;
    if (!acik || !["Tüm kaslar", "Kasları kapat", "Güçlü doğal"].includes(ad)) return;
    const t = (dugmeSon = performance.now()); tik++;
    requestAnimationFrame(() => requestAnimationFrame(() => gecikme.push(`${ad}: ${Math.round(performance.now() - t)} ms`)));
  }, true);
  document.addEventListener("visibilitychange", () => (onceki = 0));

  function kare(t) {
    if (!acik) return;
    if (onceki) {
      const is = t - dugmeSon < 3000 ? "tüm kaslar düğmeleri" : t - surguSon < 300 ? "sürgü sürükleme" : t - kameraSon < 300 ? "kamera döndürme/yakınlaşma" : "boşta";
      const gorunum = Math.hypot(kamera.position.x, kamera.position.z) < 2.2 ? "YAKIN" : "TAM BOY";
      const ad = `${gorunum} · ${is}`;
      if (!kayit.has(ad)) kayit.set(ad, []);
      kayit.get(ad).push(t - onceki); bilgiler.add(bilgi());
    }
    onceki = t; requestAnimationFrame(kare);
  }
  function rapor() {
    const satir = [...kayit].sort().map(([ad, a]) => {
      const s = [...a].sort((x, y) => x - y), top = a.reduce((x, y) => x + y, 0), say = (n) => a.filter((x) => x > n).length;
      return `${ad}\n  ${(top / 1000).toFixed(1)} sn · FPS ${Math.round((a.length * 1000) / top)} · %95 kare ${Math.round(s[Math.floor(s.length * 0.95)])} ms · en uzun ${Math.round(s.at(-1))} ms · >25: ${say(25)} · >50: ${say(50)} · >100: ${say(100)}`;
    });
    return ["ATÖLYE B — ELLE ÖLÇÜM", navigator.userAgent, `Piksel oranı ${cizer.getPixelRatio()} · çizim ${tuval.width}x${tuval.height}`,
      ...bilgiler, "", ...satir, "", `Düğmeden ikinci kareye: ${gecikme.join(", ") || "denenmedi"}`].join("\n");
  }
  function goster(metin) {
    const e = document.createElement("div");
    e.style.cssText = "position:fixed;inset:0;z-index:10;background:#1d1c1a;padding:8px;overflow:auto";
    const a = Object.assign(document.createElement("textarea"), { value: metin, readOnly: true });
    a.style.cssText = "width:100%;height:70vh";
    const k = Object.assign(document.createElement("button"), { textContent: "Raporu kopyala" });
    k.onclick = async () => { try { await navigator.clipboard.writeText(metin); k.textContent = "Kopyalandı ✓"; } catch { a.select(); } };
    const x = Object.assign(document.createElement("button"), { textContent: "Kapat", onclick: () => e.remove() });
    e.append(k, x, a); document.body.append(e);
  }
  dugme.onclick = () => {
    acik = !acik; dugme.textContent = acik ? "Ölçümü bitir" : "Elle ölçüm: başlat";
    if (acik) { kayit.clear(); gecikme.length = 0; bilgiler.clear(); onceki = 0; requestAnimationFrame(kare); }
    else goster(rapor());
  };
}
