import { KOK, $, $$, resim, yazi, az, ince, dongu, hareket, sinirla } from '../shared-assets/js/araclar.js';
import { projeler, kisi } from '../shared-assets/data/projects.js';
import { cift } from './ortak.js';
import { koyuMu } from '../shared-assets/js/mod.js';

// Kapağın arkasında duran gerçek eskizler: [görsel, sol%, üst%, genişlik%, dönüş]
const ARKA = [['ekema/eskiz-1.avif', 6, 10, 15, -4], ['muv/eskiz-1.avif', 66, 4, 26, 3], ['ovi/eskiz-5.avif', 71, 60, 24, -2], ['ekema/eskiz-9.avif', 30, 66, 13, 5], ['muv/eskiz-7.avif', 2, 58, 23, 2], ['ekema/eskiz-4.avif', 40, 6, 15, -3], ['ovi/eskiz-11.avif', 48, 68, 17, 3], ['ekema/teknik-kesit.avif', 24, 30, 12, 8], ['olza/cizim-lamba-yan.avif', 84, 34, 13, 0]];

export function html() {
  return `<section class="kapak" aria-label="Kapak"><div class="sahne">
      <div class="ardinda" aria-hidden="true">${ARKA.map(([g, l, t, w, d]) => resim(g, '', `style="left:${l}%;top:${t}%;width:${w}%;transform:rotate(${d}deg)"`)).join('')}</div>
      <div class="kapak-ic"><p class="kapak-ad">${yazi('ad', { alt: kisi.ad })}</p><h1 class="kapak-on" aria-label="PORTFOLYO">${yazi('on-portfolyo')}</h1><div class="kapak-el" aria-hidden="true"></div></div>
      <a class="kapak-in" href="#icindekiler">içindekiler</a><div class="perde"></div></div></section>
    <section class="dizin siyah" id="icindekiler"><div class="dizin-ic"><div class="dizin-bas">${cift('icindekiler', 'İÇİNDEKİLER', 'h2')}
        <div class="takip" aria-hidden="true">${projeler.map((p) => resim(p.kapak, '', `loading="eager" data-id="${p.id}"`)).join('')}</div></div>
      <ol>${projeler.map((p) => `<li><a href="${p.id}.html" data-id="${p.id}"><span class="no">${p.no}</span><div>${cift(p.id, p.ad, 'h3')}<p>${p.kisa}</p></div>${resim(p.kapak, '', 'class="kucuk"')}</a></li>`).join('')}</ol></div></section>
    <section class="son"><h2>İlk bakışta sade görünen ama yakından bakanı düşündüren işler.</h2><div class="sag"><p>${kisi.selam}</p><p class="son-bag"><a class="metin-dugme" href="hakkimda.html">hakkımda</a><a class="metin-dugme" href="iletisim.html">iletişim</a></p></div></section>`;
}

export async function kur() {
  const el = $('.kapak-el'), sahne = $('.sahne'), arka = $('.ardinda');
  // El yazısı harf harf: her harf imlece kendi gecikmesiyle yanıt verir
  const L = await fetch(KOK + 'svg/kapak-harfler.json').then((r) => r.json()).catch(() => null);
  const harf = L ? L.map(([x, d]) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 -750 1000 1000'); s.style.left = x / 1000 + 'em'; s.innerHTML = `<path d="${d}"/>`; el.append(s); return { s, x: 0, y: 0 }; }) : [];
  let ilerleme = 0;
  if (ince.matches && !az.matches) {
    let hx = 0, hy = 0, fx = innerWidth / 2, fy = innerHeight / 2, gx = fx, gy = fy, r = 0, hr = 0;
    const basla = dongu(() => {
      let k = 0;
      harf.forEach((h, i) => { const u = .035 + (i % 4) * .017; h.x += (hx - h.x) * u; h.y += (hy - h.y) * u; k += Math.abs(hx - h.x) + Math.abs(hy - h.y); h.s.style.transform = `translate(${(h.x * .11).toFixed(4)}em,${(h.y * .09).toFixed(4)}em) rotate(${(h.x * (i % 2 ? 1.6 : -1.4)).toFixed(2)}deg)`; });
      gx += (fx - gx) * .12; gy += (fy - gy) * .12; r += (hr - r) * .08; k += Math.abs(hr - r) * .01 + (Math.abs(fx - gx) + Math.abs(fy - gy)) * .01;
      arka.style.setProperty('--fx', gx + 'px'); arka.style.setProperty('--fy', gy + 'px'); arka.style.setProperty('--fr', r.toFixed(1)); return k > .01;
    });
    sahne.addEventListener('pointermove', (e) => { hx = (e.clientX / innerWidth - .5) * 2; hy = (e.clientY / innerHeight - .5) * 2; fx = e.clientX; fy = e.clientY; hr = ilerleme > .5 ? 0 : Math.min(innerWidth, innerHeight) * .27; basla(); });
    sahne.addEventListener('pointerleave', () => { hx = hy = hr = 0; basla(); });
  }
  // Kaydırma: katmanlar ayrılır, el yazısının içine girilir, dizin onun içinden çıkar
  const H = await hareket();
  if (!H || az.matches) { $('.kapak').style.height = '100svh'; $('#icindekiler').classList.remove('siyah'); }
  else {
    const { gsap, ScrollTrigger } = H;
    // Dizin, perde karardığı anda alttan girer; arada boş siyah ekran kalmaz
    $('.dizin').style.marginTop = '-70vh';
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.kapak', start: 'top top', end: 'bottom bottom+=70%', scrub: .6, onUpdate: (s) => { ilerleme = s.progress; } } })
      .to('.kapak-in', { autoAlpha: 0, duration: .08 }, 0)
      .to('.kapak-ad', { y: () => -innerHeight * .8, duration: .55, ease: 'power1.in' }, 0)
      .to('.kapak-on', { y: () => -innerHeight * .8, duration: .55, ease: 'power1.in' }, 0)
      .to('.kapak-el', { scale: 1.35, rotation: 1.8, duration: .4 }, 0)
      .to('.ardinda', { opacity: 0, duration: .3 }, .35)
      .to('.kapak-el', { scale: 90, duration: .6, ease: 'power3.in' }, .4)
      .to('.perde', { opacity: 1, duration: .14 }, .84);
    // Dizin siyahta başlar; ekranı tamamen kaplayınca hızla beyaza döner (üstte siyah bant kalmaz)
    const d = $('.dizin'), kar = gsap.utils.interpolate; let son = null;
    const boya = (t) => {
      son = t; const e = sinirla((t - .3) / .22), y = (ad, a, b) => d.style.setProperty(ad, kar(a, b, e));
      if (koyuMu()) { y('--zemin', '#080808', '#171717'); y('--mur', '#f5f5f5', '#f2f2f2'); y('--el', '#8a8a8a', '#8f8f8f'); y('--soluk', '#a6a6a6', '#a6a6a6'); y('--ince', '#3a3a3a', '#3d3d3d'); d.style.setProperty('--odak', '#fff'); return; }
      d.style.setProperty('--zemin', kar('#0a0a0a', '#ffffff', e)); d.style.setProperty('--mur', e < .5 ? kar('#f5f5f5', '#8a8a8a', e * 2) : kar('#767676', '#0a0a0a', e * 2 - 1)); d.style.setProperty('--el', kar('#8a8a8a', '#4d4d4d', e)); d.style.setProperty('--soluk', kar('#a6a6a6', '#5c5c5c', e)); d.style.setProperty('--ince', kar('#3a3a3a', '#d5d5d5', e)); d.style.setProperty('--odak', e > .5 ? '#0a0a0a' : '#fff');
    };
    ScrollTrigger.create({ trigger: d, start: 'top 20%', end: 'top -50%', scrub: true, onUpdate: (s) => boya(s.progress) });
    addEventListener('mod', () => { if (son !== null) boya(son); });
  }
  // Başka sayfadan "içindekiler" ile gelindiyse listeye in (düzen oturunca bir kez daha)
  if (location.hash === '#icindekiler') { let el = false; ['wheel', 'touchstart', 'keydown'].forEach((o) => addEventListener(o, () => { el = true; }, { once: true, passive: true })); const in_ = () => { if (!el) $('#icindekiler').scrollIntoView({ behavior: 'instant' }); }; requestAnimationFrame(in_); setTimeout(in_, 350); }
  // Başlığın altındaki pencere: üzerine gelinen projenin renderı (üst üste binmeden değişir)
  const t = $('.takip'), ac = (id) => $$('img', t).forEach((i) => i.classList.toggle('acik', i.dataset.id === id));
  ac(projeler[0].id);
  $$('.dizin li a').forEach((a) => ['pointerenter', 'focus'].forEach((o) => a.addEventListener(o, () => ac(a.dataset.id))));
}
