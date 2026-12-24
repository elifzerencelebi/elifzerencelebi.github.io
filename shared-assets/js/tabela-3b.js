// OLZA zigzag tabela. Projede 3B dosyası olmadığı için, tabela renderlarından ve teknik çiziminden
// okunan oranlarla burada yeniden kuruldu. Ölçülü bir üretim modeli değildir.
const n = (x, y) => [(x - 1260) / 250, (950 - y) / 250];
const TOP = { a: [1190, 168, 52], b: [1130, 415, 47], c: [1458, 622, 62], d: [1370, 875, 75] };
const UC = { bas: [1395, 170, 55], ayak: [1095, 880, 52] };
// Uçlar: [nokta, merkezden başlama (yarıçap oranı), ağız yarıçapı (oran)]; orta: gövde yarıçapı
const BORU = [
  [['bas', 0, .98], ['a', .5, .9], 36], [['a', .9, .3], ['b', .3, .98], 17],
  [['b', .3, .98], ['c', .5, .9], 37], [['c', .4, .95], ['d', .42, .94], 38], [['d', .3, .98], ['ayak', 0, .98], 46],
];
export function tabelaKur(T) {
  const g = new T.Group(), hepsi = { ...TOP, ...UC }, v = (k) => new T.Vector3(...n(hepsi[k][0], hepsi[k][1]), 0), r = (k) => hepsi[k][2] / 250;
  const ekle = (geo, ad, mat) => { const m = new T.Mesh(geo, mat); m.name = ad; g.add(m); return m; };
  const isik = new T.MeshBasicMaterial({ color: '#fff', toneMapped: false }), hale = [];
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (let d = 0; d <= 1; d += .05) gr.addColorStop(d, `rgba(255,255,255,${(.75 * (1 - d) ** 2.4).toFixed(4)})`); x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const doku = new T.CanvasTexture(c), par = { map: doku, transparent: true, depthWrite: false, toneMapped: false };
  for (const k in TOP) {
    const m = ekle(new T.SphereGeometry(r(k), 48, 32), 'isik-' + k, isik); m.position.copy(v(k)); m.userData.ozel = true;
    const h = new T.Sprite(new T.SpriteMaterial(par)); h.position.copy(v(k)); h.scale.setScalar(r(k) * 5.2); g.add(h); hale.push(h.material);
    const p = new T.PointLight('#fff', 1.1, 3.2, 1.6); p.position.copy(v(k)).add(new T.Vector3(0, 0, r(k) * 1.5)); g.add(p); hale.push(p);
  }
  for (const k in UC) ekle(new T.SphereGeometry(r(k), 48, 32), 'govde').position.copy(v(k));
  for (const [[k1, d1, o1], [k2, d2, o2], orta] of BORU) {
    const a = v(k1), b = v(k2), yon = b.clone().sub(a), L = yon.length(), f1 = k1 in UC ? .95 : .5, f2 = k2 in UC ? .95 : .5, kos = (z) => (1 + Math.cos(Math.PI * Math.min(1, z))) / 2, s = d1 * r(k1), e = L - d2 * r(k2), m = orta / 250, nk = [];
    for (let i = 0; i <= 40; i++) { const t = i / 40, u = kos(t / f1), w = kos((1 - t) / f2); nk.push(new T.Vector2(m + (r(k1) * o1 - m) * u + (r(k2) * o2 - m) * w, s + (e - s) * t)); }
    const q = ekle(new T.LatheGeometry(nk, 48), 'govde'); q.position.copy(a); q.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), yon.normalize());
  }
  // Arkadaki düz taşıyıcı
  const [x1, y1] = n(1380, 185), [x2, y2] = n(1108, 860), cb = ekle(new T.BoxGeometry(.16, Math.hypot(x2 - x1, y2 - y1), .05), 'cubuk');
  cb.position.set((x1 + x2) / 2, (y1 + y2) / 2, -.23); cb.rotation.z = Math.atan2(x2 - x1, y1 - y2);
  const [ax, ay] = n(1360, 108), an = ekle(new T.CylinderGeometry(.03, .02, .1, 24), 'cubuk'); an.position.set(ax, ay, 0);
  // Kablo ve fiş
  const [fx, fy] = n(1050, 880), P = [[fx, fy, 0], [fx - .35, .2, 0], [fx - .9, .03, .1], [fx - 1.6, .03, .5], [fx - 2.1, .03, .2], [fx - 1.9, .03, -.25], [fx - 2.5, .03, -.4]].map((p) => new T.Vector3(...p));
  ekle(new T.TubeGeometry(new T.CatmullRomCurve3(P), 120, .022, 12), 'kablo');
  const f = ekle(new T.CylinderGeometry(.075, .06, .2, 24), 'kablo'); f.position.set(fx - 2.58, .075, -.41); f.rotation.z = Math.PI / 2;
  // Yere düşen ışık
  const y = ekle(new T.PlaneGeometry(3, 1.7), 'yer', new T.MeshBasicMaterial({ ...par })); y.rotation.x = -Math.PI / 2; y.position.set(v('d').x, .012, .1); y.userData.ozel = true; hale.push(y.material);
  g.userData.renk = (h) => { isik.color.set(h); hale.forEach((m) => m.color.set(h)); };
  return g;
}
