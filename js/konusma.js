// konusma.js: "Konuş" düğmesi ve konuşma kutusu. Sözler veri/sozler.json'dan gelir.
export function konusmaKur(odun) {
  const oge = (tur, id, ust) => {
    const o = document.createElement(tur);
    if (id) o.id = id;
    ust.appendChild(o);
    return o;
  };
  const dugme = oge("button", "konus-dugmesi", document.body);
  dugme.textContent = "Konuş";
  dugme.hidden = true;
  const kutu = oge("div", "konusma", document.body);
  kutu.hidden = true;

  let sozler = null;
  fetch("./veri/sozler.json?v=4")
    .then((c) => { if (!c.ok) throw new Error(c.status); return c.json(); })
    .then((v) => { sozler = v; })
    .catch(() => { sozler = {}; });

  let yakin = null; // yanında durulan kişinin kimliği
  const durum = Object.create(null); // kişi -> başlanacak söz
  let guven = 10; // MEKANIK M6: 0-100

  function kapat() { kutu.hidden = true; }

  function goster(kim, dugum) {
    const kisi = sozler && sozler[kim];
    const soz = kisi && kisi.dugumler[dugum];
    kutu.textContent = "";
    kutu.hidden = false;
    dugme.hidden = true;
    oge("strong", null, kutu).textContent = kisi ? kisi.ad : "Hata";
    oge("p", null, kutu).textContent = soz ? soz.metin : "veri/sozler.json okunamadı.";
    const secenekler = (soz && soz.secenekler) || [{ metin: "Kapat" }];
    for (const s of secenekler) {
      const d = oge("button", null, kutu);
      d.textContent = s.metin;
      d.addEventListener("click", () => {
        guven = Math.max(0, Math.min(100, guven + (s.guven || 0)));
        if (s.durum) durum[kim] = s.durum;
        if (s.teslim) odun.teslim();
        if (s.git) goster(kim, s.git); else kapat();
      });
    }
  }

  function ac() {
    if (!yakin || !kutu.hidden || !sozler) return;
    let dugum = durum[yakin] || "ilk";
    if (dugum === "gorevde" && odun.hazir()) dugum = "teslim";
    goster(yakin, dugum);
  }
  dugme.addEventListener("click", ac);
  window.addEventListener("keydown", (e) => { if (e.code === "KeyE") ac(); });

  return {
    acik: () => !kutu.hidden,
    gorevde: () => durum.ay_katun === "gorevde", // kuru dal görevi alındı mı
    // Her karede çağrılır: kim = yakındaki kişinin kimliği ya da null.
    yakinlik(kim) {
      yakin = kim;
      const gizli = !kim || !kutu.hidden;
      if (dugme.hidden !== gizli) dugme.hidden = gizli;
    },
  };
}
