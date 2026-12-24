import { $, $$, yazi, genislik, resim, belirt, az, ince, dongu, sinirla, gorunur } from '../shared-assets/js/araclar.js';
import { BOYUT as boyutlar } from '../shared-assets/js/boyutlar.js';
import { modHTML, modKur } from '../shared-assets/js/mod.js';
import { projeler, sonraki } from '../shared-assets/data/projects.js';

/** Önde grotesk, arkada el yazısı: konseptin temel başlığı */
export const cift = (id, ad, e = 'h1', ek = '') => `<${e} class="cift" aria-label="${ad}" style="--w:${Math.max(genislik('on-' + id), genislik('el-' + id) * 1.06).toFixed(3)}" ${ek}>${yazi('on-' + id, { sinif: 'on' })}${yazi('el-' + id, { sinif: 'el' })}</${e}>`;
/** El yazısı not */
export const not = (metin, ...id) => `<p class="not" data-gel role="img" aria-label="${metin}">${id.map((i) => yazi('not-' + i)).join('')}</p>`;
/** Üstte sonuç, imlecin altında süreç */
export const katman = (on, arka) => `<div class="katman kapla" data-katman>${on}<div class="alt">${arka}</div><button type="button" class="dugme" aria-pressed="false">arkasını göster</button></div>`;
export const giris = (p, sag, { n = '', sinif = '' } = {}) => `<header class="giris ${sinif}"><div class="giris-sol"><p class="no">${p.no}</p><div>${cift(p.id, p.ad)}<p class="kisa">${p.kisa}</p></div>${n || '<span></span>'}</div><div class="giris-sag">${sag}</div></header>`;
export const devam = (p) => { const s = sonraki(p.id); if (!s) return `<a class="sonraki" href="iletisim.html"><span>son sayfa</span>${cift('tesekkurler', 'TEŞEKKÜRLER', 'h2')}<span>ve iletişim</span></a>`; return `<a class="sonraki" href="${s.id}.html"><span>sonraki proje</span>${cift(s.id, s.ad, 'h2')}<span>${s.kisa}</span></a>`; };
export const surgu = (ad, sol, sag, ek = '') => `<label class="surgu">${ad}<input type="range" min="0" max="100" ${ek}><span aria-hidden="true"><i>${sol}</i><i>${sag}</i></span></label>`;

/** Süreç duvarı: üç sütuna, görsellerin gerçek oranına göre yerleşir; kâğıtlar birbirinin üstüne binmez. */
const SUTUN = [[0, 29], [35.5, 29], [71, 29]], KAY = [0, 5, 2], EGIM = [-2.2, 1.6, -1.2, 2, -1.8, 2.4, 1.2, -2, 1.6];
export const defter = (g, ad) => {
  const y = [...KAY], k = g.map((x, i) => {
    const [bw, bh] = boyutlar[x], s = y.indexOf(Math.min(...y)), [l, gen] = SUTUN[s], w = Math.min(gen, 36 * bw / bh), h = w * bh / bw, t = y[s];
    y[s] += h + 6; return { x, w, t, l: l + (gen - w) * (i % 2 ? .75 : .25), d: EGIM[i % EGIM.length] };
  }), H = Math.max(...y) - 3;
  return `<div class="defter" style="--oran:100/${H.toFixed(2)}">${k.map((a, i) => `<figure class="${/jpg$/.test(a.x) ? 'foto' : ''}" style="--g:${a.w.toFixed(2)}%;--l:${a.l.toFixed(2)}%;--t:${(a.t / H * 100).toFixed(2)}%;--d:${a.d}deg">${resim(a.x, `${ad} ${i + 1}`)}</figure>`).join('')}</div>`;
};

export function cerceve(sayfa) {
  document.body.insertAdjacentHTML('afterbegin', `<a class="atla" href="#ana">İçeriğe geç</a><div class="ust"><a class="kim" href="index.html">elif zeren çelebi</a><nav aria-label="Ana gezinme">
    <span class="gez"><a class="gen" href="hakkimda.html" ${sayfa === 'hakkimda' ? 'aria-current="page"' : ''}>hakkımda</a><a href="index.html#icindekiler">içindekiler</a><a class="gen" href="iletisim.html" ${sayfa === 'iletisim' ? 'aria-current="page"' : ''}>iletişim</a></span>
    ${modHTML('<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 1.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>')}<button type="button" class="bak" aria-pressed="false" aria-label="Süreç katmanını öne al"><span class="a">sonuç</span>${yazi('not-surec')}</button></nav></div>`);
  const h = document.documentElement, b = $('.bak');
  const kur = (v) => { h.dataset.bak = v ? 'surec' : 'sonuc'; b.setAttribute('aria-pressed', v); try { sessionStorage.bak = v ? 1 : ''; } catch {} dispatchEvent(new CustomEvent('bak', { detail: v })); };
  let ilk = false; try { ilk = !!sessionStorage.bak; } catch {}
  kur(ilk); b.addEventListener('click', () => kur(h.dataset.bak !== 'surec'));
  // Üst satır aşağı kaydırırken çekilir, yukarı kaydırınca ya da klavyeyle gelince döner
  const u = document.querySelector('.ust'); let son = scrollY;
  // Sayfanın içindeyken üst satır, altındaki bölümün rengini alır; başlıkların üstüne binmez
  const zemin = () => {
    const e = document.elementsFromPoint(innerWidth / 2, u.offsetHeight + 2).find((n) => !u.contains(n)), b = e?.closest('section,.sonraki,header'), ic = scrollY > 120 && b && !b.matches('.kapak');
    u.classList.toggle('dolu', !!ic); if (!ic) { u.style.background = u.style.color = ''; return; }
    const oku = (n) => (getComputedStyle(n).backgroundColor.match(/[\d.]+/g) || []).map(Number), m = oku(b), [r, g, v] = m.length < 3 || (m.length > 3 && !m[3]) ? oku(document.body) : m;
    u.style.background = `rgb(${r},${g},${v})`; u.style.color = r + g + v > 380 ? '#0a0a0a' : '#fff';
  };
  modKur(); addEventListener('mod', zemin);
  addEventListener('scroll', () => { zemin(); const y = scrollY; if (Math.abs(y - son) < 8) return; u.classList.toggle('gizli', y > son && y > 120); son = y; }, { passive: true });
}

export function canlandir(kok = document) {
  belirt(kok);
  // İki katman arasındaki derinlik: el yazısı imleci gecikmeyle izler
  if (ince.matches && !az.matches) {
    const acik = new Set(); $$('.cift', kok).forEach((c) => gorunur(c, (v) => (v ? acik.add(c) : acik.delete(c))));
    let hx = 0, hy = 0, x = 0, y = 0;
    const basla = dongu(() => { x += (hx - x) * .055; y += (hy - y) * .055; acik.forEach((c) => { c.style.setProperty('--ix', x.toFixed(3)); c.style.setProperty('--iy', y.toFixed(3)); }); return Math.abs(hx - x) + Math.abs(hy - y) > .002; });
    addEventListener('pointermove', (e) => { hx = (e.clientX / innerWidth - .5) * -2; hy = (e.clientY / innerHeight - .5) * -2; basla(); }, { passive: true });
  }
  $$('[data-katman]', kok).forEach((k) => {
    const d = $('.dugme', k);
    if (ince.matches) {
      k.addEventListener('pointermove', (e) => { const r = k.getBoundingClientRect(); k.style.setProperty('--mx', e.clientX - r.left + 'px'); k.style.setProperty('--my', e.clientY - r.top + 'px'); k.style.setProperty('--r', '17vmin'); });
      k.addEventListener('pointerleave', () => k.style.setProperty('--r', '0px'));
    }
    d.addEventListener('click', () => { const v = k.classList.toggle('acik'); d.setAttribute('aria-pressed', v); d.textContent = v ? 'öne dön' : 'arkasını göster'; });
  });
  // Defterdeki kâğıtlar masaüstünde sürüklenebilir
  if (ince.matches) $$('.defter figure', kok).forEach((f) => {
    let x = 0, y = 0;
    f.addEventListener('pointerdown', (e) => {
      if (innerWidth <= 820) return; e.preventDefault(); f.setPointerCapture(e.pointerId); f.parentNode.append(f); const a = e.clientX - x, b = e.clientY - y;
      const o = (v) => { x = v.clientX - a; y = v.clientY - b; f.style.setProperty('--sx', x + 'px'); f.style.setProperty('--sy', y + 'px'); };
      f.addEventListener('pointermove', o); f.addEventListener('lostpointercapture', () => f.removeEventListener('pointermove', o), { once: true });
    });
  });
}
export { $, $$, resim, yazi, sinirla, projeler };
