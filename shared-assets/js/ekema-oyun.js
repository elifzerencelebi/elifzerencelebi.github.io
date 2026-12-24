// EKEMA'nın duyusal etkileşimleri. Oyunla biriken "enerji" bütün bölümlerde ortaktır:
// küreye dokunmak ve çan çalmak, IŞIK YARAT bölümündeki lambaları da besler.
import { $, $$, yol, resim, oran, sinirla, az } from './araclar.js';
import { can } from './ses.js';

const dinle = new Set(); let enerji = 0;
export const EN_COK = 12;
export const oyna = (n = 1) => { enerji = sinirla(enerji + n, 0, EN_COK); dinle.forEach((f) => f(enerji)); };
export const sifirla = () => oyna(-EN_COK);

/** Görselin bir bölgesini, aynı yerde duran bir düğmeye dönüştürür. */
const kes = (g, x, y, w, h) => `left:${(x - w / 2) * 100}%;top:${(y - h / 2) * 100}%;width:${w * 100}%;height:${h * 100}%;background-image:url('${yol(g)}');background-size:${100 / w}% ${100 / h}%;background-position:${(x - w / 2) / (1 - w) * 100}% ${(y - h / 2) / (1 - h) * 100}%`;

export function dokunHTML(p) {
  const o = oran('ekema/dokun.jpg'), ad = ['mavi küre', 'parlak küre', 'mavi küre', 'damarlı küre', 'parlak küre'];
  return `<div class="oyun oyun-dokun">${resim('ekema/dokun.jpg', 'Gövdedeki dikey raylarda dönen farklı dokulardaki kürelere uzanan çocuk siluetleri')}
    ${p.kureler.map((k, i) => `<button type="button" class="kure" style="${kes('ekema/dokun.jpg', k.x, k.y, k.r * 2, k.r * 2 * o)}" aria-label="${i + 1}. küre: ${ad[i]}" aria-pressed="false"></button>`).join('')}</div>
    <p class="oyun-durum" role="status" data-dokun>Kürelere dokunun.</p>`;
}
export function dokun(kok) {
  const d = $$('.kure', kok), y = $('[data-dokun]', kok);
  d.forEach((b) => b.addEventListener('click', () => {
    b.setAttribute('aria-pressed', true); b.classList.remove('dondu'); void b.offsetWidth; b.classList.add('dondu'); navigator.vibrate?.(12); oyna();
    const n = d.filter((x) => x.getAttribute('aria-pressed') === 'true').length;
    y.textContent = n < d.length ? `${d.length} küreden ${n} tanesi keşfedildi.` : 'Bütün küreler keşfedildi.';
  }));
}

export function duyHTML(p) {
  // govde.jpg'nin çanların olduğu bölgesi: kırpma CSS ile yapılır
  return `<div class="oyun oyun-duy"><div class="oyun-kadraj">${resim('ekema/govde.jpg', 'Gövdeye asılı, yukarıdan aşağı büyüyen yedi sarı çan')}
    ${p.canlar.map((c, i) => `<button type="button" class="can" style="${kes('ekema/govde.jpg', .6425, c.y, c.g, .03 + c.g * .45)}" aria-label="${i + 1}. çan, ${i ? i === 6 ? 'en kalın ses' : 'daha kalın ses' : 'en ince ses'}"></button>`).join('')}</div></div>
    <p class="oyun-durum">Çanlara dokunun<span class="fareli"> ya da 1–7 tuşlarına basın</span>. Sesi açın.</p>`;
}
export function duy(kok, p) {
  const d = $$('.can', kok);
  const cal = (i) => { const b = d[i]; if (!b) return; can(p.canlar[i].hz); oyna(); b.classList.remove('caldi'); void b.offsetWidth; b.classList.add('caldi'); };
  // Fareyle bastığı anda; dokunmada parmak kalkınca (telefonlar sese ancak o zaman izin verir)
  let bas = false;
  d.forEach((b, i) => b.addEventListener('pointerdown', (e) => { bas = e.pointerType === 'mouse'; if (bas) cal(i); }));
  // Klavye: Enter/Boşluk düğmede, 1–7 bölüm ekrandayken
  d.forEach((b, i) => b.addEventListener('click', (e) => { if (e.detail === 0 || !bas) cal(i); bas = false; }));
  addEventListener('keydown', (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return;
    const n = +e.key, r = kok.getBoundingClientRect(); if (n >= 1 && n <= 7 && r.top < innerHeight && r.bottom > 0) cal(n - 1);
  });
}

export function yakHTML(p) {
  return `<div class="oyun oyun-yak" style="--e:0">${resim('ekema/gece.jpg', 'Gece karanlığında EKEMA; lambalar oyunla birlikte aydınlanıyor')}
    ${p.lambalar.map((l) => `<span class="isima" style="left:${l.x * 100}%;top:${l.y * 100}%"></span>`).join('')}
    <button type="button" class="oyun-alan" aria-label="Oyna: her dokunuş lambaları biraz daha aydınlatır"></button></div>
    <p class="oyun-durum"><span role="status" data-yak>Karanlık. Oynamak için dokunun.</span> <button type="button" class="metin-dugme" data-sondur hidden>söndür</button></p>`;
}
export function yak(kok) {
  const k = $('.oyun-yak', kok), y = $('[data-yak]', kok), s = $('[data-sondur]', kok);
  $('.oyun-alan', kok).addEventListener('click', () => oyna(1)); s.addEventListener('click', sifirla);
  const f = (e) => { k.style.setProperty('--e', (e / EN_COK).toFixed(3)); s.hidden = !e; y.textContent = !e ? 'Karanlık. Oynamak için dokunun.' : e < EN_COK ? 'Oyun sürdükçe ışık artıyor.' : 'Alan aydınlandı.'; };
  dinle.add(f); f(enerji);
}

/** Gövde keşif noktaları: seçince görsel o noktaya yaklaşır. */
export function govdeHTML(p) {
  return `<div class="kesif"><div class="kesif-gorsel"><div class="kesif-ic">${resim('ekema/govde.jpg', 'EKEMA gövdesi; tırmanan, emekleyen ve çanlara uzanan çocuk siluetleri')}
    ${p.noktalar.map((n, i) => `<button type="button" class="nokta" style="left:${n.x * 100}%;top:${n.y * 100}%" aria-pressed="false" aria-label="${n.ad}" data-i="${i}"></button>`).join('')}</div></div>
    <div class="kesif-metin" role="status"></div></div>`;
}
export function govde(kok, p, bos = '') {
  const ic = $('.kesif-ic', kok), m = $('.kesif-metin', kok), d = $$('.nokta', kok); let a = -1;
  const sec = (i) => {
    a = a === i ? -1 : i; d.forEach((b, j) => b.setAttribute('aria-pressed', j === a)); const n = p.noktalar[a];
    ic.style.transformOrigin = n ? `${n.x * 100}% ${n.y * 100}%` : ''; ic.style.transform = n && !az.matches ? 'scale(1.7)' : '';
    ic.style.setProperty('--ters', n && !az.matches ? 1 / 1.7 : 1); m.innerHTML = n ? `<b>${n.ad}</b> ${n.metin}` : bos;
  };
  d.forEach((b, i) => b.addEventListener('click', () => sec(i)));
  kok.addEventListener('keydown', (e) => { if (e.key === 'Escape' && a >= 0) sec(a); }); m.innerHTML = bos;
}
