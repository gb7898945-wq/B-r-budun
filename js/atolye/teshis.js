// Performans ölçümü (K2.3-T). Her karede yalnız birkaç sayı toplanır; konsola yazmaz, ekranı seyrek günceller.
// Desteklenmeyen ölçüm "desteklenmiyor" diye yazılır; tahmin üretilmez.
function sayac() {
  return { kareSayisi: 0, sure: 0, enUzun: 0, t100: 0, t500: 0, pKare: 0, pSure: 0, enDusuk: Infinity,
    ekle(ara) {
      this.kareSayisi++; this.sure += ara; this.pKare++; this.pSure += ara;
      if (ara > this.enUzun) this.enUzun = ara;
      if (ara > 100) this.t100++;
      if (ara > 500) this.t500++;
      if (this.pSure >= 1000) { this.enDusuk = Math.min(this.enDusuk, this.pKare * 1000 / this.pSure); this.pKare = this.pSure = 0; }
    },
    get ort() { return this.sure ? this.kareSayisi * 1000 / this.sure : 0; },
  };
}

export function teshisKur(cizer) {
  const islemler = new Map(), gunluk = [], uzunGorevler = [], takilmalar = [];
  const bolumIslem = new Map(); // yalnız o anki test bölümünün en uzun süreleri
  let bolumTakilma = null;
  let toplam = sayac(), bolum = null, onceki = 0, pKare = 0, pSure = 0, anlik = 0, kareMs = 0, kareNo = 0;

  // Süreli işlem kaydı. arkada: işçide çalıştı, ekranı kilitlemez (takılma nedeni sayılmaz)
  function kaydet(ad, ms, arkada = false) {
    let k = islemler.get(ad);
    if (!k) islemler.set(ad, (k = { son: 0, enCok: 0, say: 0, arkada }));
    k.son = ms; k.say++; if (ms > k.enCok) k.enCok = ms;
    if (bolum) bolumIslem.set(ad, Math.max(ms, bolumIslem.get(ad) ?? 0));
    if (!arkada && ms >= 5) { gunluk.push({ ad, bas: performance.now() - ms, ms }); if (gunluk.length > 80) gunluk.shift(); }
  }
  function olc(ad, f) { const t = performance.now(), r = f(); kaydet(ad, performance.now() - t); return r; }

  // Tarayıcı ana iş parçacığının uzun görevlerini bildiriyorsa takılmanın JS mi çizim mi olduğu ayrılır
  let uzunGorevVar = false;
  if (globalThis.PerformanceObserver?.supportedEntryTypes?.includes("longtask")) {
    uzunGorevVar = true;
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) uzunGorevler.push({ bas: e.startTime, ms: e.duration });
      while (uzunGorevler.length > 80) uzunGorevler.shift();
      for (const t of takilmalar) if (t.ana === null) anaBul(t);
    }).observe({ type: "longtask" });
  }
  const kesisim = (x, t) => Math.max(0, Math.min(x.bas + x.ms, t.son) - Math.max(x.bas, t.bas));
  function anaBul(t) { const m = uzunGorevler.reduce((s, g) => s + kesisim(g, t), 0); if (m > 0) t.ana = m; }

  // GPU süresi: yalnız tarayıcı zamanlayıcı eklentisini veriyorsa
  const gl = cizer.getContext(), ek = gl.createQuery ? gl.getExtension("EXT_disjoint_timer_query_webgl2") : null;
  let soru = null, acikSoru = false;
  function gpuOlc(ad, f) {
    if (!ek || soru) return f();
    soru = { q: gl.createQuery(), ad }; acikSoru = true;
    gl.beginQuery(ek.TIME_ELAPSED_EXT, soru.q);
    try { return f(); } finally { gl.endQuery(ek.TIME_ELAPSED_EXT); acikSoru = false; }
  }
  function gpuTopla() {
    if (!soru || acikSoru || !gl.getQueryParameter(soru.q, gl.QUERY_RESULT_AVAILABLE)) return;
    if (!gl.getParameter(ek.GPU_DISJOINT_EXT)) kaydet(soru.ad, gl.getQueryParameter(soru.q, gl.QUERY_RESULT) / 1e6, true);
    gl.deleteQuery(soru.q); soru = null;
  }

  function kare() {
    const t = performance.now();
    if (onceki && !document.hidden) {
      const ara = t - onceki;
      toplam.ekle(ara); bolum?.ekle(ara); pKare++; pSure += ara;
      if (ara > 100) {
        const k = { bas: onceki, son: t, ms: ara, ana: null };
        k.islem = gunluk.filter((x) => kesisim(x, k) > 1).map((x) => `${x.ad} ${Math.round(x.ms)}`);
        anaBul(k); takilmalar.push(k);
        if (bolum && (!bolumTakilma || k.ms > bolumTakilma.ms)) bolumTakilma = k;
        // En uzun 8 takılma saklanır
        if (takilmalar.length > 8) takilmalar.splice(takilmalar.indexOf(takilmalar.reduce((a, b) => (a.ms < b.ms ? a : b))), 1);
      }
      if (pSure >= 500) { anlik = pKare * 1000 / pSure; kareMs = pSure / pKare; pKare = pSure = 0; }
    }
    onceki = t; if (ek) gpuTopla();
  }
  document.addEventListener("visibilitychange", () => (onceki = 0)); // arka plan süresi takılma sayılmaz

  // Çizim: çağrı uzarsa (ör. gölgelendirici derlemesi) kaydedilir; GPU süresi 30 karede bir ölçülür
  function ciz(f) {
    const t = performance.now();
    if (++kareNo % 30 === 0) gpuOlc("GPU: bir karenin çizimi", f); else f();
    const ms = performance.now() - t; if (ms > 30) kaydet("çizim çağrısı", ms);
  }

  return {
    kaydet, olc, kare, ciz, gpuOlc, islemler, takilmalar,
    get gpuVar() { return !!ek; }, get uzunGorevVar() { return uzunGorevVar; },
    get anlik() { return anlik; }, get kareMs() { return kareMs; }, get toplam() { return toplam; },
    sifirla() { toplam = sayac(); takilmalar.length = 0; islemler.clear(); },
    bolumBasla() { bolum = sayac(); bolumTakilma = null; bolumIslem.clear(); },
    bolumBitir() { const b = bolum; bolum = null; if (b) { b.takilma = bolumTakilma; b.islem = new Map(bolumIslem); } return b; },
  };
}
