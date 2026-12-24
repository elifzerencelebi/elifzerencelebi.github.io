// Sayfa girişi: <body data-sayfa="..."> değerine göre doğru içeriği kurar.
import { $ } from '../shared-assets/js/araclar.js';
import { cerceve, canlandir } from './ortak.js';
const ad = document.body.dataset.sayfa, ana = $('#ana');
cerceve(ad);
const m = ad === 'anasayfa' ? await import('./anasayfa.js') : (await import('./projeler.js'))[ad];
ana.innerHTML = m.html();
canlandir();
await m.kur?.(ana);
