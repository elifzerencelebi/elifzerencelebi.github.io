// 3B görüntüleyici (Three.js). Yalnızca projenin kendi Rhino modellerinden üretilen GLB dosyalarını gösterir.
// - Görünür olunca yüklenir, ekrandan çıkınca çizmeyi bırakır, sayfa kapanırken belleği boşaltır.
// - Tekerlek sayfayı kaydırır; yakınlaştırma düğmelerle ya da iki parmakla yapılır.
import { koyuMu } from './mod.js';
import { KOK, gorunur, az, ince } from './araclar.js';
import { tabelaKur } from './tabela-3b.js';

const MALZEME = {
  tabela: { govde: ['#161616', .32], cubuk: ['#2b2b2b', .5], kablo: ['#121212', .6] },
  ovi: {
    stant: ['#f4f2ee', .55], 'stant-dugme': ['#d8d5cf', .5], govde: ['#232323', .62], ekran: ['#74797a', .22], dugme: ['#a60605', .7],
    kamera: ['#0b0b0b', .2], baglanti: ['#2e2e2e', .5], miknatis: ['#3d3d3d', .55],
  },
  muv: {
    'on-kabuk': 'govde', 'arka-kabuk': 'govde', 'alt-bolme': 'govde', 'desen-alt': 'cizgi', 'desen-ust': 'cizgi', 'koseler-ust': 'kose', 'koseler-alt': 'kose',
    fermuar: ['#191919', .6], teleskopik: ['#b9bcbc', .32, .7], 'kulp-yan': ['#1c1c1c', .55], 'kulp-ust': ['#1c1c1c', .55], aski: ['#202020', .7], tekerlek: ['#1a1a1a', .6],
  },
};
// Patlatılmış görünümde parçaların gideceği yön (model birimi)
const PATLAT = {
  tabela: {},
  ovi: { stant: [0, -1.0, 0], 'stant-dugme': [0, -1.0, .45], ekran: [0, .35, .75], kamera: [0, .75, .6], dugme: [0, .1, -.55], baglanti: [0, .35, -.6], miknatis: [0, .35, -1.0], govde: [0, .35, 0] },
  muv: {
    'on-kabuk': [0, 0, .8], 'desen-ust': [0, 0, .8], aski: [0, .25, 1.15], 'alt-bolme': [0, 0, 1.5], 'desen-alt': [0, 0, 1.5], 'arka-kabuk': [0, 0, -.55], fermuar: [0, 0, .12],
    teleskopik: [0, 1.5, -.55], 'koseler-ust': [0, .55, .1], 'koseler-alt': [0, -.25, 1.75], 'kulp-yan': [-.6, 0, 0], 'kulp-ust': [0, .85, 0],
    'tekerlek-1on': [-.4, -.65, .4], 'tekerlek-2on': [.4, -.65, .4], 'tekerlek-1arka': [-.4, -.65, -.5], 'tekerlek-2arka': [.4, -.65, -.5],
  },
};
const GORUNUM = { tabela: { hedef: [-.12, 1.66, 0], kamera: [2.3, .75, 8.2], uzak: [4.5, 13] }, ovi: { hedef: [0, .95, 0], kamera: [1.7, 1.5, 4.6], uzak: [2.6, 9] }, muv: { hedef: [0, 1.62, .12], kamera: [-4.6, 2.9, 8.2], uzak: [4, 17] } };

export class Model {
  /** kap: boş bir div. ad: 'ovi' | 'muv' */
  constructor(kap, ad, { etiket = '', golge = .3, dugmeler = true, noktalar = [], cizgi = false, uzaklik = 1 } = {}) {
    Object.assign(this, { kap, ad, golge, noktalar, cizgi, uzaklik, t: 0, th: 0, renk: null, hazir: false });
    kap.classList.add('model'); kap.dataset.durum = 'bekliyor';
    kap.innerHTML = `<div class="model-tuval" role="img" aria-label="${etiket}"></div><p class="model-bilgi" role="status"></p><ol class="model-noktalar"></ol>
      ${dugmeler ? `<div class="model-arac"><button type="button" data-m="sola" aria-label="Sola döndür">←</button><button type="button" data-m="saga" aria-label="Sağa döndür">→</button><button type="button" data-m="yakin" aria-label="Yakınlaştır">+</button><button type="button" data-m="uzak" aria-label="Uzaklaştır">−</button><button type="button" data-m="sifirla">sıfırla</button></div>` : ''}`;
    this.bilgi = kap.querySelector('.model-bilgi');
    kap.querySelector('.model-arac')?.addEventListener('click', (e) => { const m = e.target.dataset.m; if (m) this.arac(m); });
    this.soz = new Promise((c) => { this.coz = c; });
    this.kes = gorunur(kap, (v) => { this.gorunuyor = v; if (v && !this.basladi) this.yukle(); else if (v) this.iste(); }, { rootMargin: '400px' });
    addEventListener('pagehide', (e) => { if (!e.persisted) this.sil(); }, { once: true });
  }
  async yukle() {
    this.basladi = true; this.kap.dataset.durum = 'yukleniyor'; this.bilgi.textContent = 'Model yükleniyor.';
    try {
      const [T, { OrbitControls }, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([import('three'), import('three/addons/controls/OrbitControls.js'), import('three/addons/loaders/GLTFLoader.js'), import('three/addons/environments/RoomEnvironment.js')]);
      this.T = T;
      const r = this.r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      r.setPixelRatio(Math.min(devicePixelRatio, ince.matches ? 2 : 1.5));
      r.toneMapping = T.ACESFilmicToneMapping; const poz = () => { r.toneMappingExposure = koyuMu() && ad !== 'tabela' ? 1.3 : 1.05; }, ad = this.ad; poz(); addEventListener('mod', () => { poz(); this.iste(); });
      const s = this.s = new T.Scene(), pm = new T.PMREMGenerator(r);
      s.environment = pm.fromScene(new RoomEnvironment(), .04).texture; s.environmentIntensity = .75; pm.dispose();
      const isik = new T.DirectionalLight('#fff', 1.7); isik.position.set(3, 6, 5); s.add(isik);
      const g = GORUNUM[this.ad], k = this.k = new T.PerspectiveCamera(28, 1, .1, 60);
      this.m0 = new T.Vector3(...g.kamera); this.h0 = new T.Vector3(...g.hedef);
      k.position.copy(this.h0).add(this.m0.clone().multiplyScalar(this.uzaklik));
      const c = this.c = new OrbitControls(k, r.domElement);
      c.target.copy(this.h0); c.enableDamping = !az.matches; c.dampingFactor = .08; c.enablePan = false; c.enableZoom = !ince.matches; c.minDistance = g.uzak[0]; c.maxDistance = g.uzak[1] * 1.3; c.maxPolarAngle = 1.62;
      r.domElement.style.touchAction = 'pan-y';
      c.addEventListener('change', () => this.iste()); c.addEventListener('start', () => { this.kap.classList.add('dondu'); this.tw = null; });
      const { scene } = this.ad === 'tabela' ? { scene: tabelaKur(T) } : await new GLTFLoader().loadAsync(`${KOK}models/${this.ad}.glb`);
      this.parca = {}; const M = MALZEME[this.ad];
      scene.traverse((o) => {
        if (!o.isMesh || o.userData.ozel) return;
        const ad = o.name in M ? o.name : (o.parent?.name in M ? o.parent.name : o.name), v = M[ad] ?? M[ad.replace(/-\d.*/, '')];
        const rol = typeof v === 'string' ? v : null, [renk, mat, met = 0] = rol ? ['#444', rol === 'govde' ? .72 : .5] : v || ['#777', .6];
        o.material = new T.MeshStandardMaterial({ color: renk, roughness: mat, metalness: met, side: T.DoubleSide }); o.userData.rol = rol;
        if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
        o.userData.p0 = o.position.clone(); this.parca[o.name] = o;
        if (this.cizgi) { const e = new T.LineSegments(new T.EdgesGeometry(o.geometry, 32), new T.LineBasicMaterial({ color: '#111', transparent: true, opacity: .8 })); o.add(e); }
      });
      s.add(scene); this.kok = scene; this.zemin(); if (this.renk) this.boya(this.renk);
      this.kap.querySelector('.model-tuval').append(r.domElement);
      this.no = new ResizeObserver(() => this.boyut()); this.no.observe(this.kap); this.boyut();
      const ol = this.kap.querySelector('.model-noktalar');
      this.noktaEl = this.noktalar.map((n) => { const li = document.createElement('li'); if (n.yan) li.className = n.yan; li.innerHTML = `<b>${n.ad}</b><span>${n.metin}</span>`; ol.append(li); return li; });
      this.hazir = true; this.kap.dataset.durum = 'hazir'; this.bilgi.textContent = ''; this.uygula(); this.coz(this); this.iste();
    } catch (h) {
      console.warn('3B görünüm açılamadı:', h);
      this.kap.dataset.durum = 'hata'; this.bilgi.textContent = '3B görünüm bu tarayıcıda açılamadı.'; this.r?.dispose();
    }
  }
  /** Yumuşak temas gölgesi */
  zemin() {
    const T = this.T, c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0, `rgba(0,0,0,${this.golge})`); g.addColorStop(.45, `rgba(0,0,0,${this.golge * .45})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    const b = new T.Box3().setFromObject(this.kok), o = b.getSize(new T.Vector3());
    this.gm = new T.Mesh(new T.PlaneGeometry(o.x * 1.9, o.z * 2.1), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false }));
    this.gm.rotation.x = -Math.PI / 2; this.gm.position.set(0, .005, (b.min.z + b.max.z) / 2); this.s.add(this.gm);
  }
  /** Parça renkleri: { govde, kose, cizgi } rol adları ya da düğüm adları */
  boya(r) { this.renk = r; if (!this.parca) return; for (const [ad, o] of Object.entries(this.parca)) { const v = r[o.userData.rol] ?? r[ad]; if (v) o.material.color.set(v); } this.iste(); }
  /** Tabeladaki bütün ışıkların rengi */
  isikRengi(h) { this.soz.then(() => { this.kok.userData.renk?.(h); this.iste(); }); }
  /** Stant ışığı (OVİ bildirim rengi) */
  isit(ad, renk) { this.soz.then(() => { const m = this.parca[ad]?.material; if (!m) return; m.emissive.set(renk || '#000'); m.emissiveIntensity = renk ? .75 : 0; if (renk) m.color.set(renk); else m.color.set(MALZEME[this.ad][ad][0]); this.iste(); }); }
  /** 0: bütün, 1: ayrılmış. yalniz: verilirse yalnızca bu parçalar ayrılır */
  patlat(t, yalniz = null) { this.th = t; this.yalniz = yalniz; if (az.matches) this.t = t; this.iste(); }
  /** Parça parça ilerleme: { dugum: 0–1 } */
  dagit(harita) { this.harita = harita; this.uygula(); this.iste(); }
  uygula() {
    if (!this.parca) return; const P = PATLAT[this.ad];
    for (const [ad, o] of Object.entries(this.parca)) { const v = P[ad]; if (!v) continue; const t = this.harita ? this.harita[ad] ?? 0 : this.yalniz && !this.yalniz.includes(ad) ? 0 : this.t; o.position.copy(o.userData.p0); o.position.x += v[0] * t; o.position.y += v[1] * t; o.position.z += v[2] * t; }
    if (this.gm) this.gm.material.opacity = 1 - Math.min(1, this.harita ? Math.max(0, ...Object.values(this.harita)) : this.t);
  }
  /** Kamerayı verilen yöne yumuşakça götürür (hedeften uzaklık vektörü) */
  bak(v, hedef, sure = 900) {
    this.soz.then(() => {
      const T = this.T, a = this.k.position.clone(), b0 = this.c.target.clone(), h = hedef ? new T.Vector3(...hedef) : this.h0.clone(), b = h.clone().add(new T.Vector3(...v).multiplyScalar(this.uzaklik * (this.pay || 1)));
      if (az.matches) { this.k.position.copy(b); this.c.target.copy(h); this.c.update(); return this.iste(); }
      this.tw = { t0: performance.now(), sure, a, b, b0, h }; this.iste();
    });
  }
  sifirla() { this.bak(this.m0.toArray()); }
  arac(m) {
    if (!this.hazir) return; const T = this.T;
    if (m === 'sifirla') return this.sifirla();
    const o = this.k.position.clone().sub(this.c.target);
    if (m === 'yakin' || m === 'uzak') o.multiplyScalar(m === 'yakin' ? .8 : 1.25).clampLength(this.c.minDistance, this.c.maxDistance);
    else o.applyAxisAngle(new T.Vector3(0, 1, 0), m === 'sola' ? -.6 : .6);
    this.bak(o.divideScalar(this.uzaklik * (this.pay || 1)).toArray(), this.c.target.toArray(), 450);
  }
  boyut() {
    const w = this.kap.clientWidth, h = this.kap.clientHeight; if (!w || !h || !this.r) return;
    this.r.setSize(w, h); this.k.aspect = w / h;
    // Dar ekranda ürün taşmasın diye kamera geri çekilir
    const pay = Math.max(1, (this.ad === 'muv' ? .78 : .62) / this.k.aspect), eski = this.pay || 1;
    this.k.position.sub(this.c.target).multiplyScalar(pay / eski).add(this.c.target); this.pay = pay;
    this.k.updateProjectionMatrix(); this.iste();
  }
  iste() { if (this.hazir && this.gorunuyor && !this.raf) this.raf = requestAnimationFrame(() => this.kare()); }
  kare() {
    this.raf = 0; let devam = false;
    if (this.tw) { const w = this.tw, p = Math.min(1, (performance.now() - w.t0) / w.sure), e = p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
      // Yay üzerinde git: içinden geçme
      const T = this.T, s1 = new T.Spherical().setFromVector3(w.a.clone().sub(w.b0)), s2 = new T.Spherical().setFromVector3(w.b.clone().sub(w.h)); let d = s2.theta - s1.theta; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
      this.c.target.lerpVectors(w.b0, w.h, e); this.k.position.setFromSpherical(new T.Spherical(s1.radius + (s2.radius - s1.radius) * e, s1.phi + (s2.phi - s1.phi) * e, s1.theta + d * e)).add(this.c.target);
      if (p >= 1) this.tw = null; else devam = true; }
    if (Math.abs(this.th - this.t) > .001 && !this.harita) { this.t += (this.th - this.t) * .1; this.uygula(); devam = true; }
    this.c.update(); this.r.render(this.s, this.k); this.isaretle();
    if (devam) this.iste();
  }
  /** Parça adlarını modelin üzerine yerleştirir */
  isaretle() {
    if (!this.noktaEl?.length) return; const ac = this.t > .6, w = this.kap.clientWidth, h = this.kap.clientHeight; this.kap.classList.toggle('acik', ac); if (!ac) return;
    const kut = this._b ??= new this.T.Box3(), v = this._v ??= new this.T.Vector3();
    this.noktalar.forEach((n, i) => { const o = this.parca[n.dugum]; if (!o) return; kut.setFromObject(o).getCenter(v); if (n.dugum === 'govde') v.y = kut.min.y + .3; v.project(this.k); this.noktaEl[i].style.transform = `translate(${((v.x + 1) / 2 * w).toFixed(1)}px,${((1 - v.y) / 2 * h).toFixed(1)}px)`; });
  }
  sil() { this.kes?.(); this.no?.disconnect(); cancelAnimationFrame(this.raf); this.s?.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose?.(); }); this.s?.environment?.dispose(); this.c?.dispose(); this.r?.dispose(); this.hazir = false; }
}
