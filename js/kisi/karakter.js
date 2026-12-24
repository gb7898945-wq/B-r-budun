// karakter.js: kodla yazılmış ayrıntılı insan. Boy 1,70 m, ayakları y = 0'da, yüzü -z yönüne bakar.
// Her eklemin parçaları tek ağda birleştirilir; bir kişi yalnız 9-10 çizim çağrısı tutar.
// Seçenekler: kaftan, kusak, sac (renk), kadin, sakal, zirh (true/false), baslik ("bork", "demir", "hotoz").
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const V2 = (r, y) => new THREE.Vector2(r, y);

export function karakterKur(renk = {}) {
  const { kadin = false, sakal = false, zirh = false, baslik = "bork", cocuk = false } = renk;
  const TEN = 0xb9845c, KECE = renk.kaftan ?? 0x6e6250, KUSAK = renk.kusak ?? 0x7a2a22,
        SERIT = 0x3b2b20, DERI = 0x3a2618, SAC = renk.sac ?? 0x1c1511, KURK = 0x8b7355,
        SALVAR = 0x4a3d30, DEMIR = 0x77756f;
  const kumas = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 });
  const kisi = new THREE.Group();
  const kovalar = new Map(); // eklem -> geometriler

  function ekle(eklem, geo, boya, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz)));
    const c = new THREE.Color(boya), n = g.attributes.position.count, dizi = new Float32Array(n * 3);
    const yer = g.attributes.position;
    for (let i = 0; i < n; i++) { // hafif leke ve yıpranma; aşağısı daha tozlu
      const x0 = yer.getX(i), y0 = yer.getY(i), z0 = yer.getZ(i);
      const leke = boya === TEN ? 1 : 0.94 + 0.12 * Math.abs(Math.sin(x0 * 91 + y0 * 47 + z0 * 73));
      dizi[i * 3] = c.r * leke; dizi[i * 3 + 1] = c.g * leke; dizi[i * 3 + 2] = c.b * leke;
    }
    g.setAttribute("color", new THREE.BufferAttribute(dizi, 3));
    if (!kovalar.has(eklem)) kovalar.set(eklem, []);
    kovalar.get(eklem).push(g);
  }
  const eklem = (ust, x, y, z = 0) => {
    const e = new THREE.Group();
    e.position.set(x, y, z);
    ust.add(e);
    return e;
  };
  const donel = (noktalar, dilim = 20) => new THREE.LatheGeometry(noktalar.map(([r, y]) => V2(r, y)), dilim);
  const kure = (r) => new THREE.SphereGeometry(r, 20, 14);
  const top = (r) => new THREE.SphereGeometry(r, 10, 8);
  const boru = (r1, r2, boy) => new THREE.CylinderGeometry(r1, r2, boy, 12);
  const kutu = (a, b, c) => new THREE.BoxGeometry(a, b, c);
  const halka = (r, k) => new THREE.TorusGeometry(r, k, 8, 24);
  const Y = Math.PI / 2;

  // Gövde: omuzdan bele incelen, dize doğru açılan kaftan.
  ekle(kisi, donel([[0.165, 0.97], [0.158, 1.05], [0.185, 1.2], [0.21, 1.32], [0.212, 1.39], [0.15, 1.455], [0.06, 1.48]]),
       KECE, 0, 0, 0, 0, 0, 0, 1.08, 1, 0.74);
  const etekAlt = kadin ? 0.2 : 0.55, etekEn = kadin ? 0.31 : 0.265;
  ekle(kisi, donel([[etekEn, etekAlt], [0.225, 0.72], [0.178, 0.9], [0.165, 0.98]]), KECE, 0, 0, 0, 0, 0, 0, 1.05, 1, 0.82);
  ekle(kisi, halka(etekEn - 0.003, 0.016), KURK, 0, etekAlt + 0.01, 0, Y, 0, 0, 1.05, 0.82, 1); // etek kürkü
  for (let i = 0; i < 12; i++) { // kuşakta metal süsler
    const a = (i / 12) * Math.PI * 2 + 0.26;
    ekle(kisi, top(0.011), 0xb08a45, Math.sin(a) * 0.213, 0.98, Math.cos(a) * 0.153);
  }
  ekle(kisi, halka(0.085, 0.022), KURK, 0, 1.455, 0, Y, 0, 0, 1.15, 0.9, 1); // yaka kürkü
  if (!kadin) { // Kama: kında bıçak
    ekle(kisi, kutu(0.035, 0.23, 0.025), DERI, -0.17, 0.84, -0.14, 0.12, 0, -0.2);
    ekle(kisi, boru(0.014, 0.014, 0.08), 0x8a6a3a, -0.141, 0.985, -0.16, 0.12, 0, -0.2);
  }
  if (zirh) { // pullu (lamel) göğüs zırhı ve omuzluk
    for (let sira = 0; sira < 6; sira++) {
      const y = 1.06 + sira * 0.062, r = 0.17 + 0.042 * Math.sin((sira / 6) * 2.4);
      for (let i = 0; i < 22; i++) {
        const a = ((i + (sira % 2) * 0.5) / 22) * Math.PI * 2;
        ekle(kisi, kutu(0.044, 0.066, 0.01), DEMIR, Math.sin(a) * r * 1.1, y, Math.cos(a) * r * 0.77, 0, a);
      }
    }
  }
  ekle(kisi, halka(0.172, 0.028), KUSAK, 0, 0.98, 0, Y, 0, 0, 1.08, 0.76, 1);
  ekle(kisi, kutu(0.07, 0.055, 0.02), DEMIR, 0, 0.98, -0.158);             // toka
  ekle(kisi, kutu(0.05, 0.22, 0.015), DERI, 0.11, 0.86, -0.158, 0.1);      // kese kayışı
  ekle(kisi, top(0.055), DERI, 0.12, 0.76, -0.17, 0, 0, 0, 1, 1.2, 0.6);   // kese
  // Çapraz yaka
  if (!zirh) ekle(kisi, kutu(0.032, 0.42, 0.012), SERIT, 0.005, 1.24, -0.153, -0.1, 0, -0.42);
  ekle(kisi, kutu(0.032, 0.17, 0.012), SERIT, -0.047, 1.38, -0.147, 0.12, 0, 0.6);

  // Boyun ve baş
  ekle(kisi, boru(0.052, 0.062, 0.1), TEN, 0, 1.49, 0);
  const bas = eklem(kisi, 0, 1.59);
  const kafa = kure(0.112), p = kafa.attributes.position;
  for (let i = 0; i < p.count; i++) { // alt yarı çeneye doğru daralır
    const y = p.getY(i);
    if (y < 0) {
      const t = -y / 0.112;
      p.setX(i, p.getX(i) * (1 - 0.3 * t * t));
      if (p.getZ(i) > 0) p.setZ(i, p.getZ(i) * (1 - 0.35 * t));
    }
  }
  kafa.computeVertexNormals();
  ekle(bas, kafa, TEN, 0, 0, 0, 0, 0, 0, 0.93, 1.14, 1);
  ekle(bas, new THREE.ConeGeometry(0.02, 0.055, 8), 0xaa754f, 0, -0.008, -0.112, -0.3);  // burun
  for (const s of [-1, 1]) {
    ekle(bas, top(0.014), 0xd9cfc0, s * 0.036, 0.014, -0.096, 0, 0, 0, 1.2, 0.65, 0.6);  // göz akı
    ekle(bas, top(0.0075), 0x1a100a, s * 0.036, 0.014, -0.107);                          // göz bebeği
    ekle(bas, kutu(0.042, 0.009, 0.014), SAC, s * 0.037, 0.038, -0.104, 0, -s * 0.2, -s * 0.08); // kaş
    ekle(bas, top(0.022), TEN, s * 0.104, 0, 0.005, 0, 0, 0, 0.5, 1.2, 0.8);             // kulak
    if (!kadin && !cocuk) ekle(bas, boru(0.009, 0.003, 0.065), SAC, s * 0.027, -0.054, -0.096, 0, 0, s * 1.05); // bıyık
    ekle(bas, top(0.008), 0xaa754f, s * 0.013, -0.028, -0.108);                          // burun kanadı
    ekle(bas, boru(0.022, 0.012, kadin ? 0.42 : 0.24), SAC, s * 0.075, kadin ? -0.21 : -0.12, 0.075, -0.1, 0, s * 0.08); // örgü
  }
  ekle(bas, kutu(0.04, 0.007, 0.008), 0x7d4a3a, 0, -0.068, -0.088);                       // ağız
  ekle(bas, kutu(0.03, 0.006, 0.008), 0x9a5f4c, 0, -0.078, -0.082);                       // alt dudak
  if (sakal) ekle(bas, new THREE.ConeGeometry(0.047, 0.11, 10), SAC, 0, -0.135, -0.062, Math.PI, 0, 0, 1, 1, 0.55);
  ekle(bas, kure(0.12), SAC, 0, 0.012, 0.022, 0, 0, 0, 0.98, 1.08, 0.98);                 // arka saç
  ekle(bas, boru(0.09, 0.055, 0.22), SAC, 0, -0.1, 0.068, -0.12, 0, 0, 1.1, 1, 0.45);
  // Başlık: kürklü börk, demir tolga ya da kadın hotozu
  const kalip = [[0.118, 0], [0.108, 0.055], [0.07, 0.11], [0.022, 0.15], [0, 0.17]];
  if (baslik === "demir") {
    ekle(bas, donel(kalip), DEMIR, 0, 0.07, 0.008);
    ekle(bas, halka(0.116, 0.011), 0x4c4a45, 0, 0.075, 0.008, Y);
    ekle(bas, boru(0.004, 0.012, 0.07), DEMIR, 0, 0.265, 0.008);                 // tepelik
    ekle(bas, kutu(0.19, 0.13, 0.02), DERI, 0, 0.01, 0.125, -0.15);              // ensellik
  } else if (baslik === "hotoz") {
    ekle(bas, boru(0.082, 0.114, 0.16), KUSAK, 0, 0.155, 0.012, -0.1);
    ekle(bas, halka(0.115, 0.014), 0xb08a45, 0, 0.08, 0.008, Y);
    ekle(bas, kutu(0.2, 0.32, 0.012), 0xd8d2c0, 0, -0.03, 0.14, -0.18);          // arkaya örtü
    for (const s of [-1, 1]) ekle(bas, halka(0.016, 0.004), 0xb08a45, s * 0.11, -0.04, 0, 0, Y); // küpe
  } else {
    ekle(bas, donel(kalip), DERI, 0, 0.07, 0.008);
    ekle(bas, halka(0.114, 0.025), KURK, 0, 0.078, 0.008, Y);
  }

  // Kollar: omuz ve dirsek
  const kol = (s) => {
    const omuz = eklem(kisi, s * 0.218, 1.385);
    ekle(omuz, top(0.066), KECE, 0, -0.008, 0);
    ekle(omuz, boru(0.068, 0.05, 0.29), KECE, 0, -0.145);
    const dirsek = eklem(omuz, 0, -0.29);
    ekle(dirsek, top(0.05), KECE);
    ekle(dirsek, boru(0.05, 0.043, 0.23), KECE, 0, -0.115);
    ekle(dirsek, boru(0.046, 0.044, 0.05), SERIT, 0, -0.235);                  // kol ağzı
    ekle(dirsek, top(0.042), TEN, 0, -0.295, 0, 0, 0, 0, 0.65, 1.15, 1);       // avuç
    for (let i = 0; i < 4; i++) ekle(dirsek, boru(0.0085, 0.007, 0.05), TEN, 0, -0.345, -0.03 + i * 0.019); // parmaklar
    ekle(dirsek, boru(0.014, 0.01, 0.055), TEN, -s * 0.015, -0.29, -0.035, 0.5); // başparmak
    return [omuz, dirsek];
  };
  // Bacaklar: kalça ve diz
  const bacak = (s) => {
    const kalca = eklem(kisi, s * 0.1, 0.9);
    ekle(kalca, boru(0.092, 0.064, 0.42), SALVAR, 0, -0.21);
    const diz = eklem(kalca, 0, -0.42);
    ekle(diz, top(0.064), SALVAR);
    ekle(diz, donel([[0.048, -0.43], [0.05, -0.36], [0.07, -0.16], [0.072, -0.04]], 14), DERI); // çizme
    ekle(diz, halka(0.072, 0.012), SERIT, 0, -0.04, 0, Y);
    ekle(diz, kure(0.062), DERI, 0, -0.43, -0.04, 0, 0, 0, 0.95, 0.8, 1.9);    // ayak
    return [kalca, diz];
  };
  const [solKol, solDirsek] = kol(-1), [sagKol, sagDirsek] = kol(1);
  const [solBacak, solDiz] = bacak(-1), [sagBacak, sagDiz] = bacak(1);
  solKol.rotation.z = -0.07;
  sagKol.rotation.z = 0.07;

  for (const [e, liste] of kovalar) e.add(new THREE.Mesh(mergeGeometries(liste), kumas));

  const golge = new THREE.Mesh(new THREE.CircleGeometry(0.36, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false }));
  golge.rotation.x = -Y;
  golge.position.y = 0.01;
  kisi.add(golge);

  // Eski karakterle aynı adlar; dirsek ve dizler yeni.
  kisi.userData = { solBacak, sagBacak, solKol, sagKol, solDirsek, sagDirsek, solDiz, sagDiz };
  return kisi;
}

// Yürüme ve koşma. hiz: m/sn. kolSerbest = false iken sağ kol (vuruş) elle yönetilir.
export function canlandir(kisi, hiz, dt, kolSerbest = true) {
  const u = kisi.userData;
  const yuruyor = hiz > 0.2, kos = hiz > 3;
  u.adim = yuruyor ? (u.adim ?? 0) + dt * (kos ? 11 : 6) : 0;
  const s = yuruyor ? Math.sin(u.adim) * (kos ? 0.8 : 0.5) : 0;
  const c = yuruyor ? Math.cos(u.adim) : 0;
  const yumusak = Math.min(1, 14 * dt);
  const git = (e, aci) => { e.rotation.x += (aci - e.rotation.x) * yumusak; };
  git(u.solBacak, s);
  git(u.sagBacak, -s);
  git(u.solDiz, -Math.max(0, c) * (kos ? 1.5 : 0.9));
  git(u.sagDiz, -Math.max(0, -c) * (kos ? 1.5 : 0.9));
  git(u.solKol, -s * 0.8);
  git(u.solDirsek, kos ? 1.4 : 0.2);
  if (kolSerbest) { git(u.sagKol, s * 0.8); git(u.sagDirsek, kos ? 1.4 : 0.2); }
  else u.sagDirsek.rotation.x = 0;
}
