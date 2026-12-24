// OVİ uygulaması: gerçek, canlı adres telefon çerçevesinin içinde açılır.
// Oturum açma ekranı uygulamanın kendisine aittir; burada atlanmaz ya da taklit edilmez.
import { $, yol } from './araclar.js';
export function telefonHTML(url, { kapak = 'ovi/ekran-esles.jpg' } = {}) {
  return `<div class="telefon" data-durum="bekliyor">
    <div class="telefon-govde"><div class="telefon-ekran">
      <img class="telefon-kapak" src="${yol(kapak)}" alt="" loading="lazy">
      <button class="telefon-ac" type="button">Uygulamayı aç</button>
      <p class="telefon-bilgi" role="status"></p>
    </div></div>
    <div class="telefon-alt">
      <button type="button" class="metin-dugme" data-tam hidden>tam ekran</button>
      <button type="button" class="metin-dugme" data-kapat hidden>kapat</button>
      <a class="metin-dugme" href="${url}" target="_blank" rel="noopener">yeni sekmede aç</a>
    </div></div>`;
}
export function telefon(kok, url) {
  const ekran = $('.telefon-ekran', kok), bilgi = $('.telefon-bilgi', kok), ac = $('.telefon-ac', kok), tam = $('[data-tam]', kok), kapat = $('[data-kapat]', kok);
  let cerceve, sayac;
  const basla = () => {
    // Küçük ekranda uygulamayı doğrudan açmak daha kullanışlı
    if (matchMedia('(max-width: 760px)').matches) { window.open(url, '_blank', 'noopener'); return; }
    if (cerceve) return;
    kok.dataset.durum = 'yukleniyor'; bilgi.textContent = 'Uygulama yükleniyor.';
    cerceve = Object.assign(document.createElement('iframe'), { src: url, title: 'OVİ uygulaması (canlı)', allow: 'fullscreen; clipboard-write' });
    cerceve.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    cerceve.addEventListener('load', () => { clearTimeout(sayac); kok.dataset.durum = 'acik'; bilgi.textContent = ''; cerceve.focus(); });
    sayac = setTimeout(() => { if (kok.dataset.durum !== 'acik') { kok.dataset.durum = 'hata'; bilgi.textContent = 'Uygulama burada açılamadı. Yeni sekmede deneyebilirsiniz.'; } }, 12000);
    ekran.append(cerceve); tam.hidden = !document.fullscreenEnabled; kapat.hidden = false;
  };
  ac.addEventListener('click', basla);
  tam.addEventListener('click', () => ekran.requestFullscreen?.());
  kapat.addEventListener('click', () => { clearTimeout(sayac); cerceve?.remove(); cerceve = null; kok.dataset.durum = 'bekliyor'; bilgi.textContent = ''; tam.hidden = kapat.hidden = true; ac.focus(); });
  // İçeride kaydırmak sayfayı ve kaydırma animasyonlarını etkilemesin
  ekran.addEventListener('wheel', (e) => { if (cerceve) e.preventDefault(); }, { passive: false });
}
