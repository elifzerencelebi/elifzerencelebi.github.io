// İletişim satırları: [ad, bağlantı, görünen metin]. Yalnızca doldurulmuş alanlar gelir.
import { kisi } from '../data/projects.js';
const TUR = {
  eposta: ['e-posta', (v) => 'mailto:' + v, (v) => v], telefon: ['telefon', (v) => 'tel:' + v.replace(/\s/g, ''), (v) => v],
  linkedin: ['linkedin', (v) => v, () => kisi.ad], instagram: ['instagram', (v) => v, () => kisi.ad], behance: ['behance', (v) => v, () => kisi.ad],
};
export const iletisim = () => Object.entries(kisi.iletisim).filter(([, v]) => v).map(([a, v]) => [TUR[a][0], TUR[a][1](v), TUR[a][2](v)]);
export const bag = ([ad, href, metin]) => `<a href="${href}"${/^http/.test(href) ? ' target="_blank" rel="noopener"' : ''} aria-label="${ad}: ${metin}">${metin}</a>`;
