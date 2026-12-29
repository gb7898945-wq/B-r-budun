// K3 dövüş hareketleri: el HEDEFLERİ verilir, dirsek hesapla bulunur. +x sol, +y yukarı, +z ileri (birim dm).
import * as THREE from "three";
const V = (a) => new THREE.Vector3(...a), Y = V([0, 1, 0]), X = V([1, 0, 0]), Z = V([0, 0, 1]);
// r, l: el (bilek) yeri; rp, lp: dirseğin bakacağı yön; y: gövde dönüşü, e: öne eğim; k: kılıç yönü
const G = { r: [-1.8, 3.2, 2.5], l: [1.6, 3.9, 2.8], rp: [-1, -.8, -.2], lp: [1, -.8, -.2], y: 0, e: 5, k: [0, .75, .65],
  rt: [.6, .8, 0], lt: [-.6, .8, 0], ar: 0, al: 0, s: 0, c: 0 }; // s, c: yalnız Kılıç savun (bilek dönüşü 0 hazır - 1 siper; diz kırma); rt, lt: başparmağın bakacağı yön; ar, al: ok atışında elin nişana kilitlenme payı
const d = (o, taban = G) => ({ ...taban, ...o });
const EL = d({ r: [-1.3, 3.7, 2.9], l: [1.3, 3.7, 3.2], e: 8 });
const KALKAN = d({ l: [.5, 3.3, 3.8], r: [-2.4, 3.4, 1.8], y: -12, e: 10 });
const BLOK = d({ r: [-1.8, 7.9, 3.0], l: [2.0, 3.8, 2.0], rp: [-1, -.3, 0], e: 1, y: -9, k: [1, .2, .1], s: 1, c: 1 });
// Kılıç savun: darbeyi karşılarken el biraz iner, dizler ve gövde yumuşatır; sonra siper toparlanır, inişe geçmeden gevşer
const DARBE = d({ r: [-1.85, 7.4, 2.8], e: -3, y: -12, c: 1.7 }, BLOK), GEVSE = d({ r: [-1.75, 7.55, 3.1], e: 2, y: -7, c: .8 }, BLOK);
// Türk usulü tam çekiş: gövde yan, yay kolu düz, kiriş eli avuç aşağı, göz altında yanakta
// Deneme (v=15): dirsek alçak ve içeri yakın duruyor, pazı üst kısmı omuz ağına giriyordu; kutup yukarı ve dışarı kaydırıldı (yalnız dirseğin büküm düzlemi, ağırlıklara dokunulmadı).
const CEK = d({ l: [-.4, 6.3, 6.2], r: [-1.3, 6.5, .2], rp: [-1, .4, -.45], rt: [.8, .6, 0], y: -82, e: 2, ar: 1, al: 1 });
const SAVUN = d({ r: [-1.25, 4.1, 3.1], l: [1.25, 4.1, 3.1], rp: [-.6, -1, 0], lp: [.6, -1, 0], e: 12 }, EL);
const UZAN = d({ r: [-1.8, 8.3, 3.6], l: [1.8, 8.3, 3.6], rp: [-1, -.4, 0], lp: [1, -.4, 0], e: 6 });
const TAK = d({ r: [-1.8, 4.6, 4.0], l: [1.8, 4.6, 4.0], e: 10 }, UZAN);
const SIK = d({ r: [-1.8, 3.9, 2.5], l: [1.8, 3.9, 2.5], rp: [-1, -.7, -.5], lp: [1, -.7, -.5], e: -14 }, UZAN);
// Kılıç vur duruşu: eller gövdeden açık, dirsekler aşırı katlanmaz
const LP = [.5, -.6, -.8];
const VG = d({ r: [-2.9, 2, 1.8], l: [2.6, .7, .9], lp: LP });
// el: [sağ, sol] yumruk oranı
export const HAREKET = {
  "Kılıç vur": { silah: ["kilic"], el: [1, .5], a: [[0, VG], [.45, d({ r: [-3.6, 8.3, -.8], l: [2.6, .7, .9], lp: LP, rp: [-1, -.2, -.5], y: -32, k: [-.2, .45, -.87] })],
    // Ara duruş: .45 -> .62 arası kılıç yönü (k) neredeyse ters dönüyordu (düz çizgiyle birleşince ortada yön çöküyor, bilek ters savruluyor);
    // buraya o iki ucun küresel ara değeri (slerp) eklendi, diğer alanlar da iki ucun ortalaması.
    [.535, d({ r: [-2.1, 6.35, 2.9], l: [2.8, .8, .6], lp: [.75, -.7, -.5], rp: [0, -.5, -.35], y: -10, e: 8.5, k: [-.07, .99, .09] }), "h"],
    [.62, d({ r: [-.6, 4.4, 6.6], l: [3, .9, .3], lp: LP, y: 12, e: 12, k: [.15, .3, .94] }), "h"], [.85, d({ r: [2, 1.6, 4.2], l: [3, .9, -.2], lp: LP, y: 36, e: 18, k: [.1, -.45, .89] }), "y"], [1.5, VG]] },
  "Kılıç savun": { silah: ["kilic"], el: [1, .5], siper: BLOK, cikis: 4.5, a: [[0, G], [.36, BLOK], [.52, DARBE, "y"], [.82, BLOK], [1.05, GEVSE], [1.75, G]] },
  "Ok at": { silah: ["yay", "ok"], el: [.75, 1], a: [[0, G], [.45, d({ l: [-.4, 6.2, 5.7], r: [-.9, 6.1, 3.8], rt: [.8, .6, 0], y: -62, al: .7 })], [1.0, CEK], [1.8, CEK], [1.9, d({ r: [-1.9, 6.5, -.7], ar: 0 }, CEK)], [2.6, G]] },
  "Kalkan savun": { silah: ["kalkan", "kilic"], el: [1, 1], a: [[0, G], [.25, KALKAN], [1.4, KALKAN], [1.9, G]] },
  "Kalkan vur": { silah: ["kalkan", "kilic"], el: [1, 1], a: [[0, G], [.3, d({ l: [1.2, 3.3, 2.8], y: 18 }, KALKAN)], [.48, d({ l: [.3, 4, 5.6], y: -28, e: 20 }, KALKAN), "h"], [.75, d({ l: [.3, 4, 5.6], y: -28, e: 20 }, KALKAN)], [1.3, G]] },
  "Yumruk": { silah: [], el: [1, 1], a: [[0, EL], [.25, EL], [.38, d({ l: [.3, 5.4, 6.4], lt: [-1, 0, 0], y: -28 }, EL), "h"], [.6, EL], [.8, d({ y: -18 }, EL)], [.95, d({ r: [-.2, 5.4, 6.4], rt: [1, 0, 0], y: 34, e: 14 }, EL), "h"], [1.4, EL]] },
  "El savun": { silah: [], el: [1, 1], a: [[0, EL], [.25, SAVUN], [1.3, SAVUN], [1.8, EL]] },
  "Kiriş boğma": { silah: ["yay", "ilmek"], el: [1, 1], a: [[0, G], [.6, UZAN], [1.0, TAK], [1.45, SIK], [2.6, d({ e: -20 }, SIK)], [3.2, G]] },
};

// yay kabzasının ortasına göre okun dayandığı yer: yayın sağı (-x), yumruğun üstü
export const OK_YERI = [-.23, .58, 0];
const karis = (a, b, s) => V(a).lerp(V(b), s);
// ileri ve başparmak yönünden dönüş
function cerceve(ileri, bas) {
  const x = ileri.clone().normalize(), y = bas.clone().addScaledVector(x, -bas.dot(x)).normalize();
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y)));
}
// t anındaki anahtar duruş değeri. Üçüncü alan: "h" hızlanarak varır, "y" yavaşlayarak varır
function anahtar(h, t, ad) {
  const a = h.a; let i = 0; while (i < a.length - 2 && t > a[i + 1][0]) i++;
  const [t0, p] = a[i], [t1, q, tur] = a[i + 1], u = THREE.MathUtils.clamp((t - t0) / (t1 - t0), 0, 1);
  const s = tur === "h" ? u * u : tur === "y" ? 1 - (1 - u) * (1 - u) : u * u * (3 - 2 * u);
  return Array.isArray(p[ad]) ? karis(p[ad], q[ad], s) : p[ad] + (q[ad] - p[ad]) * s;
}
// Atalet: her parça hedefini yay gibi izler, geç varır, biraz aşıp oturur.
// [ad, sertlik, sönüm, öncülük sn]: gövde önden gider, kol arkadan, silah en son
const YAYLAR = [["y", 22, .7, .07], ["e", 18, .7, .05], ["r", 34, .55, .04], ["l", 34, .55, .04], ["rp", 16, .8, 0], ["lp", 16, .8, 0],
  ["k", 18, .5, -.03], ["rt", 16, .8, 0], ["lt", 16, .8, 0], ["ar", 20, 1, 0], ["al", 20, 1, 0], ["s", 22, .95, 0], ["c", 18, .9, .03]];
export function yaylar() {
  let d = null;
  return {
    sifirla() { d = null; },
    adim(h, t, dt) {
      if (!d) { d = {}; for (const [ad] of YAYLAR) { const x = anahtar(h, 0, ad); d[ad] = { x, v: x.isVector3 ? new THREE.Vector3() : 0 }; } }
      const n = Math.max(1, Math.ceil(dt * 120)), k = dt / n, o = {};
      for (const [ad, w, z, once] of YAYLAR) {
        const hedef = anahtar(h, t + once, ad), y = d[ad];
        for (let i = 0; i < n; i++) {
          if (y.x.isVector3) { y.v.addScaledVector(hedef, w * w * k).addScaledVector(y.x, -w * w * k).multiplyScalar(1 - 2 * z * w * k); y.x.addScaledVector(y.v, k); }
          else { y.v += ((hedef - y.x) * w * w - 2 * z * w * y.v) * k; y.x += y.v * k; }
        }
        o[ad] = y.x.isVector3 ? y.x.clone() : y.x;
      }
      return o;
    },
  };
}
// Kılıç savun: bileğin ön kola göre dönüşü yalnız iki uçta (hazır ve siper) hesaplanır, arası KISA YOLDAN geçilir.
// Ara karelerde kılıcın dünyadaki yönünden hesaplanınca el 85° yerine ters yönden 275° dolanıyor, ön kol bir karede dönüyordu.
const bilekUclari = new WeakMap(); // beden sürgüsü değişince bilgi yenilenir, uçlar yeniden ölçülür
function bilekUc(bilgi) {
  let u = bilekUclari.get(bilgi);
  if (!u) {
    const olc = (p) => durus({ silah: ["kilic"] }, { ...p, ...Object.fromEntries(["r", "l", "rp", "lp", "k", "rt", "lt"].map((a) => [a, V(p[a])])) }, bilgi).bilek;
    bilekUclari.set(bilgi, (u = [olc(G), olc(HAREKET["Kılıç savun"].siper)]));
  }
  return u;
}
// Köprücük: kol aşağı-dikeyden açıldıkça omuz eklemi göğüs-köprücük ekleminin çevresinde yükselir.
// yon: üst kolun göğse göre yönü (birim); yan: "r" | "l"
const KOPRU_EN = THREE.MathUtils.degToRad(30), KOPRU_BAS = THREE.MathUtils.degToRad(45), KOPRU_SON = THREE.MathUtils.degToRad(140);
export function kopruAci(yon, yan) {
  const teta = Math.acos(THREE.MathUtils.clamp(-yon.y, -1, 1)); // 0: kol aşağı sarkık
  return (yan === "l" ? 1 : -1) * KOPRU_EN * THREE.MathUtils.smoothstep(teta, KOPRU_BAS, KOPRU_SON);
}
// duruş: kemik sırasına göre dünya dönüşleri (p: yaylardan geçmiş değerler)
// ofs: ok atışında ellerin nişana oturması için ölçülen düzeltme (k3.js)
export function durus(h, p, bilgi, ofs) {
  const yaw = THREE.MathUtils.degToRad(p.y), egim = THREE.MathUtils.degToRad(p.e);
  const govde = (w, v) => new THREE.Quaternion().setFromAxisAngle(Y, yaw * w).multiply(new THREE.Quaternion().setFromAxisAngle(X, egim * v));
  const yon = (j, hedef) => new THREE.Quaternion().setFromUnitVectors(bilgi[j].b.clone().sub(bilgi[j].a).normalize(), hedef.clone().normalize());
  const atis = h.silah.includes("ok"); // ok atarken baş hedefe döner, gövde yan durur
  // Deneme (v35): ok atışında göğüs tam, baş hiç dönmeyince aradaki -82°'yi tek boyun kemiği karşılıyor ve boyun/göğüs birleşiminde keskin esneme oluşuyordu.
  // Göğüs payı biraz azaltıldı, başa küçük bir pay verildi: omurganın taşıdığı toplam açı küçülür, duruşun yanlığı görünürde neredeyse aynı kalır.
  const G = [govde(atis ? .85 : .2, 0), govde(atis ? .93 : .6, .6), govde(atis ? .9 : 1, 1), govde(atis ? .49 : .55, .5), govde(atis ? .08 : .15, .2)];
  const boyFarki = bilgi[3].a.y - 5.7; // boy sürgüsü: hedefler omuzla birlikte taşınır
  let bilek = null; // sağ elin ön kola göre dönüşü (ön kol burulmayı üstlenmeden önce)
  const fark = (j, k) => bilgi[j].a.clone().sub(bilgi[k].a);
  for (const [bas, yan, but] of [[5, "l", [[.18, -1, .4], [.05, -1, -.1]]], [11, "r", [[-.2, -1, -.3], [-.05, -1, -.3]]]]) {
    const gogus = bilgi[0].a.clone().add(fark(1, 0).applyQuaternion(G[0])).add(fark(2, 1).applyQuaternion(G[1]));
    const kopru = bilgi.kopru[yan], kopruQ = new THREE.Quaternion(); // göğüs-köprücük eklemi ve dönüşü
    // omuz eklemi köprücükle birlikte yükselir; el hedefine dirsek bu yeni eklemden hesaplanır
    const omuzYeri = () => bilgi[bas].a.clone().sub(kopru).applyQuaternion(kopruQ).add(kopru).sub(bilgi[2].a).applyQuaternion(G[2]).add(gogus);
    let omuz = omuzYeri();
    const L1 = fark(bas + 1, bas).length(), L2 = fark(bas + 2, bas + 1).length();
    const hedef = p[yan].clone(); hedef.y += boyFarki;
    if (ofs) hedef.addScaledVector(ofs[yan], THREE.MathUtils.clamp(p["a" + yan], 0, 1));
    // Deneme: kiriş eli yanağa yaklaşırken (yalnız bitişte değil, ÇEKİŞ YOLU BOYUNCA HER ANDA) baş çevresinde
    // bir "yasak küre"den uzak tutulur; içine giren hedef küre yüzeyine itilir. Baş merkezi, bu fonksiyondaki
    // omuz hesabıyla aynı yöntemle (boyun üzerinden) bulunur. Yalnız ok atışında ve sağ elde; ağırlıklara,
    // dirsek kutbuna (rp, onaylı) ve bacak/ayak dönüşüne (onaylı) dokunulmadı.
    if (atis && yan === "r") {
      const kafa = bilgi[0].a.clone().add(fark(1, 0).applyQuaternion(G[0])).add(fark(2, 1).applyQuaternion(G[1]))
        .add(fark(3, 2).applyQuaternion(G[2])).add(fark(4, 3).applyQuaternion(G[3]));
      const YARICAP = .95, uzaklik = hedef.clone().sub(kafa);
      if (uzaklik.length() < YARICAP) hedef.copy(kafa).addScaledVector(uzaklik.normalize(), YARICAP);
    }
    let dirsek, on;
    // köprücük açısı kolun yönüne, kolun yönü de eklemin yerine bağlı: birkaç adımda oturur
    for (let tur = 0; ; tur++) {
      const u = hedef.clone().sub(omuz), m = THREE.MathUtils.clamp(u.length(), Math.abs(L1 - L2) + .05, L1 + L2 - .02); u.normalize();
      const cos = THREE.MathUtils.clamp((L1 * L1 + m * m - L2 * L2) / (2 * L1 * m), -1, 1);
      const kutup = p[yan + "p"].clone(); kutup.addScaledVector(u, -kutup.dot(u)).normalize();
      dirsek = omuz.clone().addScaledVector(u, L1 * cos).addScaledVector(kutup, L1 * Math.sqrt(1 - cos * cos));
      on = omuz.clone().addScaledVector(u, m).sub(dirsek);
      if (tur === 4) break;
      kopruQ.setFromAxisAngle(Z, kopruAci(dirsek.clone().sub(omuz).normalize().applyQuaternion(G[2].clone().invert()), yan));
      omuz = omuzYeri();
    }
    // dirsek menteşe gibi bükülür: üst kol ve ön kol aynı büküm düzleminde döner (kol burulup sıkışmaz)
    const d0 = fark(bas + 1, bas), d1 = fark(bas + 2, bas + 1), n0 = d0.clone().cross(d1).normalize();
    const d2 = dirsek.clone().sub(omuz), n = d2.clone().cross(on).normalize();
    const don = (r, y) => cerceve(y, n).multiply(cerceve(r, n0).invert());
    G[bas] = don(d0, d2); G[bas + 1] = don(d1, on); // bilek düz kalır ama yumruklar birbirine dönmesin: elin yana sapması azaltılır
    // el yönü: bilek ön kolu izler, başparmak (silah sapı) istenen yöne döner
    const el = bilgi[bas + 2].el, ileri = on.clone().normalize();
    const sapli = yan === "r" ? h.silah.includes("kilic") : h.silah.includes("kalkan") || h.silah.includes("ok");
    const t_ = h.silah.includes("ilmek") ? V([yan === "r" ? 1 : -1, 0, 0]) : !sapli ? p[yan + "t"].clone()
      : yan === "r" ? p.k.clone() : V([0, 1, 0]);
    t_.addScaledVector(ileri, -t_.dot(ileri) * .7).normalize();
    ileri.addScaledVector(t_, -ileri.dot(t_)).normalize();
    G[bas + 2] = cerceve(ileri, t_).multiply(cerceve(el.ileri, el.bas).invert());
    // Kılıç vur: el, ön kola göre bileğin dönebileceğinden fazla dönemez (ters dönme olmaz); kılıç elle birlikte gider
    if (yan === "r" && h === HAREKET["Kılıç vur"]) {
      const a = d1.clone().normalize(), bagil = G[bas + 1].clone().invert().multiply(G[bas + 2]);
      if (bagil.w < 0) bagil.set(-bagil.x, -bagil.y, -bagil.z, -bagil.w);
      const s = a.dot(V([bagil.x, bagil.y, bagil.z])), tw = new THREE.Quaternion(a.x * s, a.y * s, a.z * s, bagil.w).normalize();
      const sapma = bagil.clone().multiply(tw.clone().invert()), aci = 2 * Math.atan2(s, bagil.w);
      const ORTA = 1.0, PAY = 1.15; // rahat duruş ve iki yana en çok dönüş (rad)
      const fazla = Math.atan2(Math.sin(aci - ORTA), Math.cos(aci - ORTA));
      tw.setFromAxisAngle(a, ORTA + PAY * Math.tanh(fazla / PAY));
      G[bas + 2] = G[bas + 1].clone().multiply(sapma).multiply(tw);
    }
    if (yan === "r") {
      if (h === HAREKET["Kılıç savun"]) {
        const [u0, u1] = bilekUc(bilgi);
        G[bas + 2] = G[bas + 1].clone().multiply(u0.clone().slerp(u1, THREE.MathUtils.clamp(p.s, 0, 1)));
      }
      bilek = G[bas + 1].clone().invert().multiply(G[bas + 2]);
    }
    // bilek burulmasın: dönüşün bir kısmını ön kol üstlenir
    const eksen = on.clone().normalize(), fk = G[bas + 2].clone().multiply(G[bas + 1].clone().invert());
    if (fk.w < 0) fk.set(-fk.x, -fk.y, -fk.z, -fk.w);
    const burma = 2 * Math.atan2(fk.x * eksen.x + fk.y * eksen.y + fk.z * eksen.z, fk.w);
    G[bas + 1].premultiply(new THREE.Quaternion().setFromAxisAngle(eksen, burma * .6));
    const diz = h === HAREKET["Kılıç savun"] ? p.c : 0; // uyluk öne, baldır geriye; katsayılar iki taban da yerde kalacak biçimde
    G[bas + 3] = yon(bas + 3, V([but[0][0], but[0][1], but[0][2] + .06 * diz])); G[bas + 4] = yon(bas + 4, V([but[1][0], but[1][1], but[1][2] - (yan === "l" ? .13 : .18) * diz])); G[bas + 5] = new THREE.Quaternion();
    if (atis) for (let j = bas + 3; j <= bas + 5; j++) G[j].premultiply(govde(.85, 0)); // bacak ve ayak da yana döner
  }
  return { G, k: p.k.clone().normalize(), boyFarki, bilek, cikis: h.cikis };
}

const mat = (color, metalness = 0) => new THREE.MeshStandardMaterial({ color, metalness, roughness: metalness ? .35 : .8 });
const cizgi = (n) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: n }, () => V([0, 0, 0]))), new THREE.LineBasicMaterial({ color: 0xe8ddc0 })); l.frustumCulled = false; return l; };
export function silahlar() {
  const kilic = new THREE.Group(), namlu = new THREE.Mesh(new THREE.BoxGeometry(.32, 7, .08), mat(0xb8bcc2, .8)), sap = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, 1.4, 16), mat(0x3b2a1a));
  namlu.position.y = 4.1; kilic.add(namlu, sap);
  const kalkan = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, .22, 32).rotateX(Math.PI / 2), mat(0x6b4a2a));
  kalkan.add(new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 8), mat(0x8a8780, .8)));
  const egri = new THREE.CatmullRomCurve3([[0, -5, -1], [0, -3, .1], [0, 0, 0], [0, 3, .1], [0, 5, -1]].map(V));
  const yay = new THREE.Mesh(new THREE.TubeGeometry(egri, 32, .16, 8), mat(0x4a2f18));
  const ok = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 7, 6).translate(0, 3.5, 0), mat(0x8b6b40));
  ok.add(new THREE.Mesh(new THREE.ConeGeometry(.2, .55, 8).translate(0, 7.2, 0), mat(0x9a9ea4, .8)));
  return { kilic, kalkan, yay, ok, kiris: cizgi(4), ilmek: cizgi(5) };
}
// Silahları el yerlerine koyar (hepsi aynı uzayda)
export function silahKoy(s, h, t, son, sag, sol) {
  const ciz = (o, n) => { o.visible = true; const p = o.geometry.attributes.position; n.forEach((v, i) => p.setXYZ(i, v.x, v.y, v.z)); p.needsUpdate = true; };
  const ek = (v, x, y, z) => v.clone().add(V([x, y, z])), var_ = h.silah;
  if (var_.includes("kilic")) { s.kilic.visible = true; s.kilic.position.copy(sag); s.kilic.quaternion.setFromUnitVectors(Y, son.k); }
  if (var_.includes("kalkan")) { s.kalkan.visible = true; s.kalkan.position.copy(ek(sol, 0, 0, .4)); }
  if (var_.includes("ok")) { // yay sol elde dik; kiriş sağ ele çekilir, ok bırakılınca uçar
    s.yay.visible = true; s.yay.position.copy(sol); s.yay.rotation.set(0, 0, 0);
    const gergin = t > .45 && t < 1.82;
    // kiriş, sağ başparmağın boğumuna (mandal) takılır
    const ust = ek(sol, 0, 5, -1), alt = ek(sol, 0, -5, -1), orta = gergin ? son.kanca : ek(sol, 0, 0, -1);
    // Deneme: kirişin ÜST parçası (üst uç - el noktası arası) baş/göz bölgesinin içinden geçebiliyordu.
    // Bu segmentin baş merkezine en yakın noktası küreye (yarıçap 1.0) girerse araya bir kıvrım noktası
    // eklenip küre yüzeyine itilir; girmiyorsa kıvrım noktası düz çizginin ortası olur (görünüşte fark olmaz).
    // Yay geometrisi, ok yönü ve el hareketine (nisanAl, durus) dokunulmadı; yalnız kirişin çizim noktaları.
    let kivrim = ust.clone().lerp(orta, .5);
    if (gergin && son.bas) {
      const YARICAP = 1.0, AB = orta.clone().sub(ust), uz2 = AB.lengthSq();
      const tt = uz2 > 1e-6 ? THREE.MathUtils.clamp(son.bas.clone().sub(ust).dot(AB) / uz2, 0, 1) : 0;
      const P = ust.clone().addScaledVector(AB, tt), fark3 = P.clone().sub(son.bas), uzak = fark3.length();
      if (uzak < YARICAP) kivrim = uzak > 1e-6 ? son.bas.clone().addScaledVector(fark3, YARICAP / uzak) : ust.clone().lerp(orta, .5);
    }
    ciz(s.kiris, [ust, kivrim, orta, alt]);
    if (t > .3 && t < 2.2) {
      s.ok.visible = true;
      if (t < 1.82) { // ok yayın sağından, yay elinin üstünden geçer; avcun içinden geçmez
        const yon = ek(sol, ...OK_YERI).sub(son.kanca).normalize();
        s.ok.position.copy(son.kanca); s.ok.quaternion.setFromUnitVectors(Y, yon);
        s.ok.userData = { bas: son.kanca.clone(), yon };
      } else if (s.ok.userData.bas) s.ok.position.copy(s.ok.userData.bas).addScaledVector(s.ok.userData.yon, (t - 1.82) * 60);
    }
  } else if (var_.includes("ilmek")) { // yayın kendisi elde yatay; kirişi öndeki boyuna ilmek olur
    const orta = sag.clone().add(sol).multiplyScalar(.5);
    s.yay.visible = true; s.yay.position.copy(orta); s.yay.rotation.set(0, Math.PI, Math.PI / 2);
    const boyun = V([0, 5.3 + son.boyFarki, 4.9]), dolan = THREE.MathUtils.smoothstep(t, .7, 1.1) * (1 - THREE.MathUtils.smoothstep(t, 2.7, 3.1));
    const uc1 = ek(orta, -5, 0, 1), uc2 = ek(orta, 5, 0, 1), duz = ek(orta, 0, 0, 1);
    const nokta = (x, z) => duz.clone().lerp(boyun.clone().add(V([x, 0, z])), dolan);
    ciz(s.ilmek, [uc1, nokta(-.75, -.2), nokta(0, .55), nokta(.75, -.2), uc2]);
  }
}
