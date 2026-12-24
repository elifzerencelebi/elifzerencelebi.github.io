// OLZA eklemli kol: projenin kendi renderı (olza/lamba-yan.avif) eklem yerlerinden
// parçalara ayrılır ve küre eklemlerin çevresinde döndürülür. Ölçülü bir mekanik benzetim değildir.
import { yol, sinirla } from './araclar.js';
const J = { omuz: [489, 312], dirsek: [320, 127], bas: [150, 88] };
// Parça sınırları (render pikselleri, 1100 × 714)
const P = {
  taban: 'M455 330 L465 300 A26 26 0 0 1 514 300 L520 345 L1100 560 L1100 714 L0 714 L0 420 L455 420Z',
  ust: 'M300 118 A21 21 0 0 1 341 118 L496 290 A26 26 0 1 1 463 316 L302 140Z',
  alt: 'M137 74 L155 68 L322 104 A22 22 0 0 1 322 150 L300 134 L150 106 L141 98Z',
  bas: 'M0 0 L128 0 L142 78 L142 98 L120 240 L0 240Z',
};
export const SINIR = { omuz: [-42, 34], dirsek: [-78, 58], bas: [-80, 80] };
let sira = 0;
export function kolHTML(sinif = '') {
  const n = ++sira, im = (p) => `<image href="${yol('olza/lamba-yan.avif')}" width="1100" height="714" clip-path="url(#kol${n}-${p})"/>`;
  return `<svg class="kol ${sinif}" viewBox="-140 -190 1240 910" role="img" aria-label="OLZA çalışma lambasının eklemli kolu">
    <defs>${Object.entries(P).map(([k, d]) => `<clipPath id="kol${n}-${k}"><path d="${d}"/></clipPath>`).join('')}
    <radialGradient id="kol${n}-isik" gradientUnits="userSpaceOnUse" cx="34" cy="96" r="330"><stop offset="0" stop-color="#ffffff" stop-opacity=".98"/><stop offset=".35" stop-color="#f6f9ff" stop-opacity=".42"/><stop offset="1" stop-color="#eef4ff" stop-opacity="0"/></radialGradient></defs>
    <g data-e="omuz"><g data-e="dirsek"><g data-e="bas"><path class="kol-isik" d="M36 40 L-330 -60 L-420 300 L36 160Z" fill="url(#kol${n}-isik)"/>${im('bas')}</g>${im('alt')}</g>${im('ust')}</g>${im('taban')}
    ${Object.entries(J).map(([k, [x, y]]) => `<circle class="kol-tut" data-tut="${k}" cx="${x}" cy="${y}" r="46" tabindex="0" role="slider" aria-label="${{ omuz: 'Alt eklem', dirsek: 'Orta eklem', bas: 'Başlık' }[k]}" aria-valuemin="${SINIR[k][0]}" aria-valuemax="${SINIR[k][1]}" aria-valuenow="0"/>`).join('')}
  </svg>`;
}
export function kol(svg) {
  const a = { omuz: 0, dirsek: 0, bas: 0 }, h = { ...a };
  const g = (k) => svg.querySelector(`[data-e=${k}]`), t = (k) => svg.querySelector(`[data-tut=${k}]`);
  const don = ([x, y], [cx, cy], d) => { const r = d * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]; };
  const yer = () => { const o = J.omuz, d = don(J.dirsek, o, a.omuz), b = don(don(J.bas, J.dirsek, a.dirsek), o, a.omuz); return { omuz: o, dirsek: d, bas: b }; };
  const ciz = () => {
    for (const k in J) g(k).setAttribute('transform', `rotate(${a[k].toFixed(2)} ${J[k][0]} ${J[k][1]})`);
    const y = yer();
    for (const k in J) { const c = t(k); c.setAttribute('cx', y[k][0]); c.setAttribute('cy', y[k][1]); c.setAttribute('aria-valuenow', Math.round(h[k])); c.setAttribute('aria-valuetext', Math.round(h[k]) + ' derece'); }
  };
  let raf = 0;
  const kos = () => { let v = 0; for (const k in a) { const f = h[k] - a[k]; a[k] += f * .16; v = Math.max(v, Math.abs(f)); } ciz(); raf = v > .05 ? requestAnimationFrame(kos) : 0; };
  // Baş tabana ya da yere girmesin: fazla alçalan hareket durur
  const alcak = (o) => don(don(J.bas, J.dirsek, o.dirsek), J.omuz, o.omuz)[1];
  // Sınıra gelince takılmaz: istenen duruşa izin verilen yere kadar gider
  const dur = (y) => {
    for (const k in y) y[k] = sinirla(y[k], ...SINIR[k]);
    let t = 1; const ara = (t) => Object.fromEntries(Object.keys(h).map((k) => [k, h[k] + (y[k] - h[k]) * t]));
    if (alcak(y) > 350 && alcak(y) > alcak(h)) { let a = 0, b = 1; for (let i = 0; i < 12; i++) { t = (a + b) / 2; if (alcak(ara(t)) > 350) b = t; else a = t; } t = a; }
    Object.assign(h, ara(t)); if (!raf) raf = requestAnimationFrame(kos);
  };
  const git = (k, v) => dur({ ...h, [k]: v });
  const aci = (p, m) => Math.atan2(p[1] - m[1], p[0] - m[0]) * 180 / Math.PI, duz = (d) => ((d + 540) % 360 + 360) % 360 - 180, uz = (p, m) => Math.hypot(p[0] - m[0], p[1] - m[1]);
  const L1 = uz(J.dirsek, J.omuz), L2 = uz(J.bas, J.dirsek), A1 = aci(J.dirsek, J.omuz), A2 = aci(J.bas, J.dirsek);
  // Orta eklem imleci izler; ön kol ve başlık dengeli bir kol gibi yönünü korur
  const ortaCek = (p, b) => { const o = sinirla(duz(aci(p, J.omuz) - A1), ...SINIR.omuz); dur({ omuz: o, dirsek: b.dirsek - (o - b.omuz), bas: b.bas }); };
  // Başlık imleci izler; alt ve orta eklem birlikte bükülür, ışık yönünü korur
  const basCek = (p, b) => {
    const u = sinirla(uz(p, J.omuz), Math.abs(L1 - L2) + 30, L1 + L2 - 1), y = aci(p, J.omuz);
    const o = duz(y + Math.acos(sinirla((L1 * L1 + u * u - L2 * L2) / (2 * L1 * u), -1, 1)) * 180 / Math.PI - A1), r = (o + A1) * Math.PI / 180, e = [J.omuz[0] + L1 * Math.cos(r), J.omuz[1] + L1 * Math.sin(r)];
    const om = sinirla(o, ...SINIR.omuz), r2 = (om + A1) * Math.PI / 180, e2 = om === o ? e : [J.omuz[0] + L1 * Math.cos(r2), J.omuz[1] + L1 * Math.sin(r2)], d = duz(aci(p, e2) - A2 - om);
    dur({ omuz: om, dirsek: d, bas: b.bas - (om + sinirla(d, ...SINIR.dirsek) - b.omuz - b.dirsek) });
  };
  svg.addEventListener('pointerdown', (e) => {
    const k = e.target.dataset?.tut; if (!k) return;
    e.preventDefault(); e.target.focus({ preventScroll: true }); svg.setPointerCapture(e.pointerId); svg.classList.add('tutuyor');
    const nok = (ev) => { const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
    const b = { ...h }, p0 = nok(e), y0 = yer()[k];
    const oynat = (ev) => { const p = nok(ev), q = [y0[0] + p[0] - p0[0], y0[1] + p[1] - p0[1]]; if (k === 'omuz') git('omuz', b.omuz + (p[0] - p0[0]) * .2); else (k === 'bas' ? basCek : ortaCek)(q, b); };
    const birak = () => { svg.removeEventListener('pointermove', oynat); svg.classList.remove('tutuyor'); };
    svg.addEventListener('pointermove', oynat); svg.addEventListener('pointerup', birak, { once: true }); svg.addEventListener('pointercancel', birak, { once: true });
  });
  svg.addEventListener('keydown', (e) => {
    const k = e.target.dataset?.tut, d = { ArrowLeft: -4, ArrowDown: -4, ArrowRight: 4, ArrowUp: 4 }[e.key];
    if (k && d) { e.preventDefault(); git(k, h[k] + d); }
  });
  ciz();
  return { git, sifirla() { for (const k in h) git(k, 0); }, acilar: h };
}
