// OVİ: iki cihazı birbirine dokundurma. Mıknatıslar değince "arkadaş olundu" bildirimi düşer.
import { $, resim, sinirla, az } from './araclar.js';

export const temasHTML = () => `<div class="temas"><div class="temas-ic">${resim('ovi/yan.avif', 'Soldaki OVİ, mıknatısı sağa bakıyor', 'class="sol" draggable="false"')}${resim('ovi/yan.avif', 'Sağdaki OVİ, mıknatısı sola bakıyor', 'class="sag" draggable="false"')}</div></div>`;
/** Uygulamadaki bildirim satırının düzeni: solda renkli kare, yanında metin, sağda zaman */
export const bildirimHTML = () => `<div class="bildirim-yer" role="status" data-tanis></div>`;
const ICERIK = `<div class="bildirim-kart"><svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="17" cy="18" r="6"/><path d="M6 37c0-7 5-11 11-11 3 0 5.6 1 7.6 2.7"/><circle cx="32" cy="20" r="5"/><path d="M27 39l4 4 9-10"/></g></svg><b>Arkadaş olundu</b><span>şimdi</span></div>`;

export function temas(k) {
  const t = $('.temas', k), ic = $('.temas-ic', t), s = $('[data-temas]', k), y = $('[data-tanis]', k);
  let tam = false;
  // Görselin kenarındaki boşluk düşülür: temas anında mıknatıslar gerçekten değer. Uzaktayken cihazlar çerçeveden taşmaz.
  const deg = () => t.clientHeight * -.0165, yol = () => Math.max(24, Math.min(t.clientWidth / 2 - t.clientHeight * .367, t.clientHeight * .5));
  const u = () => {
    const v = 1 - s.value / 100, ok = +s.value >= 97;
    t.style.setProperty('--u', (ok ? deg() : v * yol() + deg() + 4).toFixed(1) + 'px');
    if (ok === tam) return; tam = ok; t.classList.toggle('tamam', ok); y.innerHTML = ok ? ICERIK : '';
    if (ok) { navigator.vibrate?.(30); if (!az.matches) ic.animate([{ transform: 'none' }, { transform: 'scale(.985,1.01)' }, { transform: 'scale(1.008,.996)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); }
  };
  s.addEventListener('input', u); addEventListener('resize', u); u();
  // Cihazların ikisi de tutulup çekilebilir
  t.addEventListener('pointerdown', (e) => {
    const im = e.target.closest('img'); if (!im) return; e.preventDefault();
    const e0 = e.clientX, v0 = +s.value, yon = im.classList.contains('sag') ? 1 : -1, w = yol(); t.setPointerCapture(e.pointerId); t.classList.add('tut');
    const o = (z) => { s.value = sinirla(v0 + (e0 - z.clientX) * yon / w * 100, 0, 100); u(); };
    t.addEventListener('pointermove', o); t.addEventListener('lostpointercapture', () => { t.removeEventListener('pointermove', o); t.classList.remove('tut'); }, { once: true });
  });
}
