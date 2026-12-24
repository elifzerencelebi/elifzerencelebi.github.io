// İki sürümün paylaştığı küçük yardımcılar. Dış kütüphane kullanmaz;
// CDN'e ulaşılamasa bile içerik görünür.
import { OLCU } from './yazi-olcu.js';
import { BOYUT } from './boyutlar.js';

export const KOK = new URL('../', import.meta.url).href;
export const $ = (s, k = document) => k.querySelector(s);
export const $$ = (s, k = document) => [...k.querySelectorAll(s)];
export const az = matchMedia('(prefers-reduced-motion: reduce)');
export const ince = matchMedia('(hover: hover) and (pointer: fine)');
export const sinirla = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ara = (a, b, t) => a + (b - a) * t;

/** Hareket kütüphanesi: yalnızca gerektiğinde yüklenir, gelmezse null döner. */
let gsapSoz;
export const hareket = () => (gsapSoz ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
  .then(([g, s]) => { const gsap = g.gsap || g.default; gsap.registerPlugin(s.ScrollTrigger); return { gsap, ScrollTrigger: s.ScrollTrigger }; })
  .catch(() => null));

export const yol = (g) => KOK + 'images/' + g;

/** Ölçüleri belli, tembel yüklenen görsel. */
// Koyu modda çizgi çizimler ters çevrilir, siyah ürünler biraz aydınlatılır (ortak.css)
const CIZGI = /^(ekema\/(eskiz|teknik)|muv\/(eskiz|cizim|logo)|olza\/cizim|ovi\/(eskiz-(?!8|9|10)|cizim-(govde|olcu)|logo)|11e\/cizim)/, SIYAH = /^(ovi\/(on|nuran|yan|uc-ceyrek|arka|yuruyus)|olza\/(lamba|lamba-yan|bas|yatak|adam|tabela-\w+)|muv\/(canta|acik))\.avif/, GRI = /^(ovi\/stant|muv\/(renk-[13]|kapak))\.avif/, KAGIT = /^(ovi\/cizim-kesit|muv\/onarim-kol)\.jpg/;
const ton = (g) => (CIZGI.test(g) ? ' data-ton="cizgi"' : SIYAH.test(g) ? ' data-ton="siyah"' : GRI.test(g) ? ' data-ton="gri"' : KAGIT.test(g) ? ' data-ton="kagit"' : '');
export function resim(g, alt = '', ek = '') {
  const [w, h] = BOYUT[g] || [];
  return `<img${ton(g)} src="${yol(g)}" alt="${alt}"${w ? ` width="${w}" height="${h}"` : ''}${/loading=/.test(ek) ? '' : ' loading="lazy"'} decoding="${/eager/.test(ek) ? 'sync' : 'async'}" ${ek}>`;
}
export const oran = (g) => { const [w, h] = BOYUT[g] || [1, 1]; return w / h; };

/** Vektör sözcük. Rengi yazı renginden (currentColor), boyu font-size'dan alır. */
export function yazi(id, { alt = '', sinif = '' } = {}) {
  const [x, y, w, h] = OLCU[id] || [0, 0, 1000, 1000];
  const e = (n) => (n / 1000).toFixed(3) + 'em';
  return `<span class="yazi ${sinif}" ${alt ? `role="img" aria-label="${alt}"` : 'aria-hidden="true"'} style="width:${e(w)};height:${e(h)};--x:${e(x)};--y:${e(y)};--c:url('${KOK}svg/${id}.svg')"></span>`;
}
export const genislik = (id) => (OLCU[id] ? (OLCU[id][0] + OLCU[id][2]) / 1000 : 1);

/** Görünürlük: iceri(true/false) */
export function gorunur(el, cb, ops = { rootMargin: '100px' }) {
  const g = new IntersectionObserver((l) => l.forEach((e) => cb(e.isIntersecting, e)), ops);
  g.observe(el); return () => g.disconnect();
}

/** Bir kez görününce .geldi sınıfı ekler. */
export function belirt(kok = document) {
  $$('[data-gel]', kok).forEach((el) => {
    const kes = gorunur(el, (v) => { if (v) { el.classList.add('geldi'); kes(); } }, { rootMargin: '0px 0px -3% 0px' });
  });
}

/** Sürüklenen karşılaştırma. İçinde gerçek bir range girdisi var: klavye ve ekran okuyucu da kullanır. */
export function ayrac(el, basla = 50) {
  const g = $('input[type=range]', el);
  const yaz = (v) => el.style.setProperty('--k', v + '%');
  g.value = basla; yaz(basla);
  g.addEventListener('input', () => yaz(g.value));
  return { yaz(v) { g.value = v; yaz(v); } };
}
export const ayracHTML = (on, arka, { a = 'sonuç', b = 'süreç', etiket = 'Sonuç ile süreç arasında kaydır', sinif = '' } = {}) => `
  <div class="ayrac ${sinif}">
    <div class="ayrac-alt">${arka}</div>
    <div class="ayrac-ust">${on}</div>
    <span class="ayrac-ad ayrac-ad-a" aria-hidden="true">${a}</span><span class="ayrac-ad ayrac-ad-b" aria-hidden="true">${b}</span>
    <span class="ayrac-cizgi" aria-hidden="true"></span>
    <input type="range" min="0" max="100" step="1" aria-label="${etiket}">
  </div>`;

/** Prototip karelerini üst üste getirir: [yatay %, dikey %, ölçek] */
export const hiza = (p, g) => { const h = p.protoHiza[g]; return h ? `transform:translate(${h[0]}cqw,${(h[1] * .75).toFixed(3)}cqw) scale(${h[2]})` : ''; };

/** Tek seçimli düğme grubu (aria-pressed). */
export function secici(kok, cb) {
  const d = $$('button', kok);
  d.forEach((b, i) => b.addEventListener('click', () => { d.forEach((x) => x.setAttribute('aria-pressed', x === b)); cb(b.dataset.d ?? i, b, i); }));
}

/** Her karede bir kez çalışan, durabilen döngü. adim() false dönerse durur. */
export function dongu(adim) {
  let id = 0;
  const kos = () => { id = adim() === false ? 0 : requestAnimationFrame(kos); };
  return () => { if (!id) id = requestAnimationFrame(kos); };
}
