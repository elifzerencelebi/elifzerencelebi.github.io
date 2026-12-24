// Her projenin kendi kurgusu. Metinler ve görseller shared-assets/data/projects.js dosyasından gelir.
import { koyuMu } from '../shared-assets/js/mod.js';
import { $, $$, resim, hiza, yol, yazi, ayrac, ayracHTML, secici, sinirla, hareket, az } from '../shared-assets/js/araclar.js';
import { proje, kisi } from '../shared-assets/data/projects.js';
import { cift, not, katman, giris, devam, surgu, defter } from './ortak.js';
import * as oyun from '../shared-assets/js/ekema-oyun.js';
import { Altigen, konum, kose } from '../shared-assets/js/altigen.js';
import { kolHTML, kol } from '../shared-assets/js/kol.js';
import { telefonHTML, telefon } from '../shared-assets/js/telefon.js';
import { yollar } from '../shared-assets/js/yollar.js';
import { temasHTML, bildirimHTML, temas } from '../shared-assets/js/temas.js';
import { iletisim as iletisimler, bag } from '../shared-assets/js/iletisim.js';
import { Model } from '../shared-assets/js/model.js';


/* ---------------- 01 EKEMA ---------------- */
export const ekema = {
  html() {
    const p = proje('ekema');
    return giris(p, katman(resim('ekema/yerleske-urun.jpg', 'EKEMA konteyner kentte; çevresinde oynayan çocuk siluetleri', 'loading="eager" fetchpriority="high"'), resim('ekema/yerleske.jpg', 'Aynı alanın ünitesiz hâli: sıra sıra konteynerler', 'loading="eager"')), { n: not(p.soz, 'gecici-1', 'gecici-2') }) + `
    <section class="serit">${resim('ekema/serit.jpg', 'Sıra sıra dizilmiş konteynerler')}${not('sıra sıra aynı kutular... çocuklar nerede oynuyor?', 'sira-1', 'sira-2')}</section>
    <section class="bolum"><div class="uc">${p.baglam.map(([b, m]) => `<div><h3>${b}</h3><p>${m}</p></div>`).join('')}</div></section>
    <section class="bolum" style="padding-top:0"><div class="iki kiyas"><div class="met"><h2>Kâğıttan gövdeye.</h2><p class="soluk">Solda bitmiş ürün, sağda formu arayan eskizlerden biri. Çizgiyi sürükleyin.</p></div>${ayracHTML(resim("ekema/urun-on.avif", "EKEMA’nın bitmiş renderı"), resim("ekema/eskiz-1.avif", "EKEMA gövdesinin kurşun kalem eskizi"), { b: "eskiz", sinif: "kare", etiket: "Render ile eskiz arasında kaydır" })}</div></section>
    <section class="bolum" id="moduler"><div class="iki"><div class="met"><h2>Bir oyun alanı da büyüyebilir mi?</h2><p>${p.moduler}</p>
        <div class="altigen-alt"><output aria-live="polite" aria-label="Modül sayısı">1</output><button type="button" class="metin-dugme" data-don>döndür</button><button type="button" class="metin-dugme" data-sil>sıfırla</button></div>
        <p class="soluk" data-ipucu role="status">Kesikli bir yere dokunarak modül ekleyin; modüle dokunarak çıkarın.</p>
        <p class="soluk">n &gt; 0 (n = dışarıda kalan köşe sayısı) · <b>n − 1</b></p></div>
      <div class="altigen"></div></div></section>
    <section class="bolum"><h2 style="margin-bottom:8vh">keşfet.</h2><div class="duyular"><article class="dokun">${oyun.dokunHTML(p)}<h3>dokun</h3><p>${p.dokun}</p></article><article class="duy">${oyun.duyHTML(p)}<h3>duy</h3><p>${p.duy}</p></article></div></section>
    <section class="bolum siyah yak"><div class="gece"><div>${oyun.yakHTML(p)}</div><div class="met"><h2>ışık yarat</h2><p>${p.isik}</p>${not('dokun, duy, yak.', 'dokun')}</div></div></section>
    <section class="bolum govde"><div class="iki ters orta"><div>${oyun.govdeHTML(p)}</div><div class="met"><h2>Bir gövde, birçok oyun.</h2><p>${p.govde}</p>${not('ve eğlenerek öğren.', 'eglen')}</div></div></section>
    <section class="bolum siyah"><div class="iki"><h2>Önce kâğıtta.</h2><dl class="kunye">${p.olculer.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
      ${defter(p.eskizler.slice(1), 'EKEMA eskizi')}
      ${ayracHTML(resim('ekema/gece.jpg', 'EKEMA’nın karşıdan gece renderı'), resim('ekema/teknik-gorunus.avif', 'Gövdenin karşıdan teknik çizimi'), { b: 'teknik çizim', sinif: 'cephe', etiket: 'Render ile teknik çizim arasında kaydır' })}</section>
    <section class="bolum"><div class="iki ters orta">${resim('ekema/uclu.avif', 'Birleşmiş üç EKEMA ünitesi')}${resim('ekema/teknik-zemin.avif', 'Zemin modülünün ölçülü teknik çizimi')}</div></section>` + devam(p);
  },
  kur(k) {
    const p = proje('ekema'); $$('.ayrac', k).forEach((a) => ayrac(a, a.matches('.kare,.cephe') ? 48 : 62));
    oyun.dokun($('.dokun', k)); oyun.duy($('.duy', k), p); oyun.yak($('.yak', k)); oyun.govde($('.govde', k), p, '<span class="soluk">Noktalara dokunarak gövdeye yaklaşın.</span>');
    // Altıgen kurucu: her modül projenin kendi üstten görünüş renderı
    const a = new Altigen(12), kap = $('.altigen', k), say = $('#moduler output'), ip = $('[data-ipucu]', k), ilk = ip.textContent; let don = 0, vb = null, raf = 0;
    const W = 3.358, H = 3.2536, sek = (x) => kose(...konum(x), 1).map((q) => q.map((n) => n.toFixed(3)).join()).join(' ');
    kap.innerHTML = '<svg role="group" aria-label="Altıgen modül yerleşimi"><g class="don"><g class="m"></g><g class="b"></g></g></svg>';
    const svg = $('svg', kap), gm = $('.m', kap), gb = $('.b', kap), var_ = new Map();
    const kadraj = () => {
      const c = [...a.liste, ...a.bos].map((h) => konum(h)), t = don * Math.PI / 180, d = c.map(([x, y]) => [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]), X = d.map((q) => q[0]), Y = d.map((q) => q[1]);
      const h = [Math.min(...X) - 1.15, Math.min(...Y) - 1.15]; h.push(Math.max(...X) + 1.15 - h[0], Math.max(...Y) + 1.15 - h[1]); cancelAnimationFrame(raf);
      const b = vb || h, t0 = performance.now(), f = () => { const u = az.matches || !vb ? 1 : Math.min(1, (performance.now() - t0) / 500), e = 1 - (1 - u) ** 3; const v = b.map((n, i) => n + (h[i] - n) * e); svg.setAttribute('viewBox', v.map((n) => n.toFixed(3)).join(' ')); if (u < 1) raf = requestAnimationFrame(f); else vb = h; }; if (vb) vb = b; f();
    };
    const ciz = (odak) => {
      const simdi = new Set(a.liste.map((h) => h.q + ',' + h.r)); var_.forEach((e, id) => { if (!simdi.has(id)) { e.remove(); var_.delete(id); } });
      a.liste.forEach((h) => { const id = h.q + ',' + h.r; if (var_.has(id)) return; const [x, y] = konum(h), e = document.createElementNS(svg.namespaceURI, 'g'); e.classList.add('mod'); e.setAttribute('tabindex', 0); e.setAttribute('role', 'button'); e.setAttribute('aria-label', 'Modülü çıkar'); e.dataset.h = id; e.innerHTML = `<image href="${yol('ekema/modul.avif')}" x="${x - W * .5345}" y="${y - H * .39}" width="${W}" height="${H}"/><polygon class="cizgi" points="${sek(h)}"/>`; gm.append(e); var_.set(id, e); });
      gb.innerHTML = a.bos.map((h) => `<polygon class="bos" points="${sek(h)}" tabindex="0" role="button" aria-label="Buraya modül ekle" data-h="${h.q},${h.r}"/>`).join('');
      say.textContent = a.h.size; kadraj(); if (odak) (var_.get(odak) || gb.firstChild)?.focus({ preventScroll: true });
    };
    const bas = (e) => { const t = e.target.closest('[data-h]'); if (!t) return; const [q, r] = t.dataset.h.split(',').map(Number); ip.textContent = ilk;
      if (t.classList.contains('bos')) { a.ekle(q, r); if (a.h.size === a.enCok) ip.textContent = 'Bu çizimde en çok 12 modül birleşiyor.'; } else if (!a.cikar(q, r)) { ip.textContent = a.h.size === 1 ? 'İlk modül yerinde kalıyor.' : 'Bu modül çıkarsa alan ikiye bölünür.'; return; }
      ciz(e.type === 'keydown' && t.dataset.h); };
    svg.addEventListener('click', bas); svg.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bas(e); } });
    $('[data-don]', k).addEventListener('click', () => { don += 60; $('.don', kap).style.transform = `rotate(${don}deg)`; kadraj(); });
    $('[data-sil]', k).addEventListener('click', () => { a.sifirla(); don = 0; $('.don', kap).style.transform = ''; ip.textContent = ilk; ciz(); });
    ciz();
  },
};

/* ---------------- 02 OLZA ---------------- */
export const olza = {
  html() {
    const p = proje('olza'), P = p.prototip;
    return `<header class="ortam" style="--l:93%"><div class="giris giris-olza"><div class="giris-sol"><p class="no">${p.no}</p><div>${cift(p.id, p.ad)}<p class="kisa">${p.kisa}</p></div>
        <div class="met">${not('ışık odağı', 'odak')}${surgu('ortam ışığı', 'karanlık', 'aydınlık', 'value="100" data-ortam')}</div></div>
        <div class="giris-sag">${kolHTML()}<p class="kol-not">Eklemleri tutup çekin. <button type="button" class="metin-dugme" data-sifir>sıfırla</button></p></div></div></header>
    <section class="bolum"><div class="iki"><div class="met"><h2>El nereye, ışık oraya.</h2><p>${p.kol}</p></div>
      ${ayracHTML(resim('olza/bas.avif', 'Lambanın delikli başlığı ve kırmızı uçlu tutamakları'), resim('olza/cizim-bas.avif', 'Başlığın teknik çizimi'), { b: 'teknik çizim' }).replace('class="ayrac "', 'class="ayrac bas-kiyas"')}</div></section>
    <section class="bolum"><ol class="harfler">${p.harfler.map(([h, a, m]) => `<li>${h}<div><b>${a}</b>${m}</div></li>`).join('')}</ol></section>
    <section class="bolum siyah"><div class="iki ters orta"><div class="ust-uste proto" style="aspect-ratio:4/3"></div>
      <div class="met"><h2>Prototip yanıyor.</h2><p>Bu kareler render değil: OLZA’nın çalışan fiziksel prototipi, elde çevrilirken.</p><div class="secim aci" role="group" aria-label="Prototipin açısı">${Object.keys(P).map((a, i) => `<button type="button" data-d="${a}" aria-pressed="${!i}">${a}</button>`).join('')}</div>${surgu('parlaklık', 'kapalı', 'açık', 'value="100" data-parlak')}</div></div></section>
    <section class="bolum"><h2 style="margin-bottom:8vh">Aynı çizgi, üç yer.</h2><div class="aile">${p.aile.map((x) => `<figure>${resim(x.gorsel, x.alt)}<figcaption><b>${x.ad}</b>${x.metin}</figcaption></figure>`).join('')}</div></section>
    <section class="bolum" style="padding-top:0"><div class="tabela-bas"><h2>Tabela renk değiştiriyor.</h2><div class="secim renk" role="group" aria-label="Tabelanın ışık rengi">${p.tabela.map(([a], i) => `<button type="button" aria-pressed="${!i}">${a}</button>`).join('')}</div></div>
      <div class="tabela-sira"><div class="ust-uste tab sokak">${p.tabela.map(([a, g], i) => resim(`olza/sokak-${['kirmizi', 'beyaz', 'mavi', 'yesil'][i]}.jpg`, `Dövme stüdyosunun önünde ${a} yanan OLZA tabelası`, `class="${i ? '' : 'acik'}"`)).join('')}</div>
      <div class="tabela-3b"><div class="ust-uste tab">${p.tabela.map(([a, g], i) => resim(g, `${a} yanan zigzag tabela`, `class="${i ? '' : 'acik'}"`)).join('')}</div><div class="tabela-model"></div></div></div></section>
    <section class="bolum siyah"><p class="soluk" style="margin-bottom:28px">${p.arastirma}</p><ul class="kelimeler">${p.kelimeler.map((x) => `<li>${x}</li>`).join('')}</ul>
      <div class="kunye" style="margin-top:9vh">${p.gereksinimler.map((x) => `<div><h3>${x}</h3></div>`).join('')}</div>
      ${defter(['olza/cizim-lamba.avif', 'olza/cizim-patlama.avif', 'olza/cizim-tabela.avif', 'olza/cizim-kesit.avif', 'olza/cizim-tabela-patlama.avif', 'olza/cizim-lamba-on.avif'], 'OLZA teknik çizimi')}
      ${resim('olza/eskiz.jpg', 'OLZA harflerinden lambaya giden ilk eskizler', 'style="width:100%;margin-top:4vh"')}</section>` + devam(p);
  },
  kur(k) {
    const p = proje('olza'), o = $('.ortam', k), s = $('.kol', k), K = kol(s); $$('.ayrac', k).forEach((a) => ayrac(a, 58));
    const isik = () => { const v = +$('[data-ortam]', k).value; o.style.setProperty('--l', 9 + v * .84 + '%'); o.classList.toggle('koyu', v < 50); s.style.setProperty('--isik', sinirla(1.05 - v / 85)); };
    const mod = () => { $('[data-ortam]', k).value = koyuMu() ? 8 : 100; isik(); }; $('[data-ortam]', k).addEventListener('input', isik); addEventListener('mod', mod); mod(); $('[data-sifir]', k).addEventListener('click', () => { K.sifirla(); });
    const pr = $('.proto', k), sur = $('[data-parlak]', k); let aci = 'yatay';
    const kareler = () => p.prototip[aci].filter(Boolean);
    const parla = () => { const im = $$('img', pr), n = im.length - 1, v = +sur.value / 100 * n; im.forEach((x, i) => { x.classList.add('acik'); x.style.opacity = i === 0 ? 1 : sinirla(v - i + 1); }); if (!n) im[0].style.filter = `brightness(${.35 + .65 * sur.value / 100})`; };
    const yerles = () => { pr.innerHTML = kareler().map((g, i, l) => resim(g, i === l.length - 1 ? `Elde tutulan OLZA prototipi, ${aci}` : '', `loading="eager" style="object-fit:cover;transition:none;${hiza(p, g)}"`)).join(''); parla(); };
    secici($('.aci', k), (a) => { aci = a; yerles(); }); sur.addEventListener('input', parla); yerles();
    const T3 = new Model($('.tabela-model', k), 'tabela', { etiket: 'OLZA zigzag tabelanın döndürülebilir 3B modeli' }); T3.isikRengi(p.tabela[0][2]);
    secici($('.renk', k), (_, b, i) => (T3.isikRengi(p.tabela[i][2]), $$('.tab', k).forEach((t) => $$('img', t).forEach((x, j) => x.classList.toggle('acik', i === j)))));
  },
};

/* ---------------- 03 OVİ ---------------- */
export const ovi = {
  html() {
    const p = proje('ovi');
    return giris(p, `<div class="kapla">${resim('ovi/sahne.jpg', 'Komodinin üzerinde, standında duran OVİ; arkada bir satranç takımı', 'loading="eager" fetchpriority="high"')}</div>`, { n: not(p.soz, 'etkinlik') }) + `
    <section class="bolum"><div class="iki orta"><div class="met"><h2>Dışarı çıkmak için küçük bir işaret.</h2><p>${p.giris}</p></div>${ayracHTML(resim('ovi/yan.avif', 'OVİ’nin yandan görünüşü'), resim('ovi/cizim-kesit.jpg', 'OVİ’nin iç yapısını gösteren kesit çizimi'), { b: 'kesit', etiket: 'Ürün ile kesit çizimi arasında kaydır' }).replace('class="ayrac "', 'class="ayrac ovi-kiyas"')}</div></section>
    <section class="bolum"><div class="iki"><div class="met"><h2>İçinde ne var?</h2><div class="secim patla" role="group" aria-label="Model görünümü"><button type="button" data-d="0" aria-pressed="true">bütün</button><button type="button" data-d="1" aria-pressed="false">parçalar</button></div><p class="soluk">Modeli sürükleyerek çevirin.</p></div><div class="model-kap"></div></div></section>
    <section class="bildirim bolum siyah"><div class="bildirim-metin"><h2 class="bil" role="status">${p.bildirimler[0].metin}</h2><div class="met"><p>Stant, etkinliği rengiyle haber veriyor.</p><div class="secim isik" role="group" aria-label="Stant ışığı">${p.bildirimler.map((b, i) => `<button type="button" aria-pressed="${!i}">${b.ad}</button>`).join('')}</div></div></div>
      <div class="bildirim-foto">${p.bildirimler.map((b, i) => resim(b.gorsel, b.alt, `class="${i ? '' : 'acik'}"`)).join('')}</div></section>
    <section class="bolum"><div class="iki"><div class="met"><h2>Dokundur ve tanış.</h2><p>${p.arkadas}</p><div class="tanis-not">${not('tanışalım mı?', 'tanis')}${bildirimHTML()}</div></div><div>${temasHTML()}${surgu('iki OVİ’yi yaklaştır', 'uzak', 'temas', 'value="0" data-temas')}</div></div>
      <div class="uc" style="margin-top:12vh"><figure>${resim('ovi/yaka.jpg', 'Hırkanın yakasına takılı OVİ; ekranında yürüyüş simgesi')}<figcaption><b>yakada</b>${p.ekran}</figcaption></figure><figure>${resim('ovi/ani.jpg', 'Koro konserinde OVİ ile fotoğraf çeken bir adam')}<figcaption><b>etkinlikte</b>${p.ani}</figcaption></figure><figure>${resim('ovi/nuran.avif', 'Ekranında Nuran yazan OVİ', 'class="mod-g"')}<figcaption><b>ekranda</b><span class="secim mod" role="group" aria-label="Ekranda ne görünsün"><button type="button" aria-pressed="true">adı</button><button type="button" aria-pressed="false">etkinliği</button></span></figcaption></figure></div></section>
    <section class="bolum siyah"><div class="iki ters orta"><div class="met"><h2>uygulamayı deneyimle</h2><p>Bu, OVİ uygulamasının kendisi. Giriş ekranı uygulamaya aittir.</p></div>${telefonHTML(p.uygulama)}</div></section>
    <section class="bolum" style="padding-inline:0"><div class="ekranlar" tabindex="0" role="region" aria-label="Uygulama ekranları, yatay kaydırılır">${p.ekranlar.map(([g, a]) => `<figure>${resim(g, a, /jpg$/.test(g) ? 'class="jpg"' : '')}</figure>`).join('')}</div></section>
    <section class="bolum"><h2>Kutudan yakaya.</h2>${defter(p.eskizler.slice(0, 9), 'OVİ eskiz ve maketi')}</section>` + devam(p);
  },
  kur(k) {
    const p = proje('ovi'); $$('.ayrac', k).forEach((a) => ayrac(a, 50));
    const m = new Model($('.model-kap', k), 'ovi', { etiket: 'OVİ’nin döndürülebilir 3B modeli', noktalar: p.parcalar });
    secici($('.patla', k), (d) => { m.patlat(+d); m.bak(+d ? [4, 1.5, 6.6] : [1.7, 1.5, 4.6], +d ? [0, .82, 0] : undefined); });
    secici($('.isik', k), (_, b, i) => { $$('.bildirim-foto img', k).forEach((x, j) => x.classList.toggle('acik', i === j)); $('.bil', k).textContent = p.bildirimler[i].metin; });
    secici($('.mod', k), (_, b, i) => { const g = $('.mod-g', k); g.src = yol(i ? 'ovi/yuruyus.avif' : 'ovi/nuran.avif'); g.alt = i ? 'Ekranında yürüyüş simgesi olan OVİ' : 'Ekranında Nuran yazan OVİ'; });
    temas(k);
    telefon($('.telefon', k), p.uygulama);
  },
};

/* ---------------- 04 MUV ---------------- */
export const muv = {
  html() {
    const p = proje('muv');
    return giris(p, `<div class="kapla">${resim('muv/kalabalik.jpg', 'Kalabalık bir yaya geçidinde valiziyle duran bir adam', 'loading="eager" fetchpriority="high"')}</div>`, { sinif: 'siyah', n: not(p.soz, 'moduler') }) + `
    <section class="montaj" aria-label="Valizin parçalara ayrılması"><div class="montaj-ic"><div class="model-kap2"></div><ol class="adim">${p.adimlar.map((a, i) => `<li class="${i ? '' : 'acik'}"><b>${a.ad}</b>${a.metin}</li>`).join('')}</ol></div></section>
    <section class="bolum siyah"><div class="iki orta"><div class="met"><h2>Çantayı valize takın.</h2><p>${p.giris}</p><button type="button" class="metin-dugme" data-tak aria-pressed="false">çantayı tak</button></div><div class="tak"><div class="tak-ic">${resim('muv/cizim-valiz.avif', 'MUV valizin çizimi', 'class="valiz" draggable="false"')}<div class="cnt">${resim('muv/canta-aski.avif', '', 'class="aski" draggable="false"')}${resim('muv/canta-cizim.avif', 'MUV sırt çantasının, valizle aynı bakış açısından çizimi', 'draggable="false"')}</div></div></div></div></section>
    <section class="bolum yollu renk-bolum">${yollar()}<div class="iki ters orta"><div class="ust-uste renkg">${p.renkler.map((r, i) => resim(r.gorsel, 'MUV, ' + r.ad, `class="${i ? '' : 'acik'}" `)).join('')}</div><div class="met"><h2>Köşeden köşeye üç karakter.</h2><div class="secim renk" role="group" aria-label="Renk">${p.renkler.map((r, i) => `<button type="button" aria-pressed="${!i}">${r.ad}</button>`).join('')}</div><dl class="kunye">${p.olculer.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></div></section>
    <section class="bolum yollu" style="padding-inline:0">${yollar('ters')}<h2 style="padding:0 var(--p) 6vh">Evden kapıya.</h2><div class="film" tabindex="0" role="region" aria-label="Kullanım senaryosu, yatay kaydırılır">${p.senaryo.map(([g, a]) => `<figure>${resim(g, a)}<figcaption>${a}</figcaption></figure>`).join('')}</div></section>
    <section class="bolum yollu">${yollar()}<div class="iki"><div class="met"><h2>Bozulunca atılmıyor.</h2><p>${p.onarim}</p>${not('onar, atma', 'onar')}</div><div class="met">${resim('muv/tekerlek.jpg', 'Tekerleğin dört adımda sökülmesi', 'style="width:100%"')}${resim('muv/onarim-kol.jpg', 'Teleskopik kolun altı adımda sökülmesi', 'style="width:100%"')}</div></div></section>
    <section class="bolum yollu">${yollar('ters')}<h2>Önce karalama.</h2>${defter(p.eskizler, 'MUV eskizi')}</section>` + devam(p);
  },
  async kur(k) {
    const p = proje('muv'), kap = $('.model-kap2', k), li = $$('.adim li', k);
    const m = new Model(kap, 'muv', { etiket: 'MUV valizin döndürülebilir 3B modeli', dugmeler: true, uzaklik: 1.24 }); m.boya({ govde: p.renkler[0].govde, kose: p.renkler[0].kose, cizgi: p.renkler[0].cizgi });
    const rb = $('.renk-bolum', k); rb.style.setProperty('--yolr', p.renkler[0].kose);
    secici($('.renk', k), (_, b, i) => { $$('.renkg img', k).forEach((x, j) => x.classList.toggle('acik', i === j)); rb.style.setProperty('--yolr', p.renkler[i].kose); m.boya(p.renkler[i]); });
    // Kaydırdıkça parça grupları sırayla ayrılır, sonda yeniden toplanır
    const T = ['tekerlek-1on', 'tekerlek-2on', 'tekerlek-1arka', 'tekerlek-2arka'], G = ['on-kabuk', 'desen-ust', 'aski', 'alt-bolme', 'desen-alt', 'koseler-ust', 'koseler-alt', 'kulp-yan', 'kulp-ust', 'fermuar', 'arka-kabuk'];
    const uygula = (t) => { const ar = (a, b) => { const u = sinirla((t - a) / (b - a)); return u * u * (3 - 2 * u); }, geri = 1 - ar(.86, 1), h = {}; T.forEach((n) => { h[n] = ar(.12, .34) * geri; }); G.forEach((n) => { h[n] = ar(.36, .6) * geri; }); h.teleskopik = ar(.62, .82) * geri; m.dagit(h); const a = t < .12 || t > .97 ? 0 : t < .36 ? 1 : t < .62 ? 2 : 3; li.forEach((x, i) => x.classList.toggle('acik', i === a)); };
    const H = await hareket();
    if (H && !az.matches) H.ScrollTrigger.create({ trigger: '.montaj', start: 'top top', end: 'bottom bottom', scrub: .5, onUpdate: (s) => uygula(s.progress), animation: undefined });
    else { $('.montaj', k).style.height = 'auto'; m.patlat(1); li.forEach((x) => { x.style.position = 'static'; x.classList.add('acik'); }); }
    // Sırt çantasını takma. Çanta, valiz çiziminin kendi perspektifiyle çizildi; kaydırma sıfırken tam yerine oturur.
    const c = $('.cnt', k), alan = $('.tak-ic', k), d = $('[data-tak]', k); let x = 0, y = 0;
    const ayri = () => (innerWidth <= 820 ? [alan.clientWidth * -.8, alan.clientHeight * .13] : [alan.clientWidth * -.88, alan.clientHeight * .13]);
    const yaz = () => { c.style.transform = `translate(${x}px,${y}px)`; }, durum = (v) => { [x, y] = v ? [0, 0] : ayri(); yaz(); c.classList.toggle('takili', v); d.setAttribute('aria-pressed', v); d.textContent = v ? 'çantayı ayır' : 'çantayı tak'; if (v) navigator.vibrate?.(15); };
    d.addEventListener('click', () => durum(d.getAttribute('aria-pressed') !== 'true'));
    c.addEventListener('pointerdown', (e) => { e.preventDefault(); c.setPointerCapture(e.pointerId); c.classList.add('tut'); c.classList.remove('takili'); const a = e.clientX - x, b = e.clientY - y, o = (z) => { x = z.clientX - a; y = z.clientY - b; yaz(); }; c.addEventListener('pointermove', o); c.addEventListener('lostpointercapture', () => { c.removeEventListener('pointermove', o); c.classList.remove('tut'); durum(Math.hypot(x, y) < alan.clientWidth * .34); }, { once: true }); });
    durum(false); addEventListener('resize', () => durum(d.getAttribute('aria-pressed') === 'true'));
  },
};

/* ---------------- 05 11E JEWERLY ---------------- */
export const takilar = {
  html() {
    const p = proje('11e');
    return `<header class="siyah akis"><div class="arka" aria-hidden="true">${resim('11e/cizim.avif', '', 'loading="eager" style="width:100%"')}</div>${resim(p.kapak, p.kapakAlt, 'class="on-ekran" loading="eager" fetchpriority="high"')}</header>
    <section class="bolum siyah" style="padding-top:4vh"><div class="iki ters"><div><p class="bolum-no" style="margin-bottom:40px">${p.no}</p>${cift(p.id, p.ad, 'h1', 'data-tek')}</div><div class="met"><p style="font-size:1.25em;line-height:1.4">${p.kisa}</p><p class="soluk">${p.metin}</p></div></div></section>
    <section class="bolum"><h2 style="margin-bottom:7vh">Beş parça, üç dünya.</h2><form class="kur">${p.parcalar.map((x, i) => `<fieldset><legend class="gizle">${x}</legend><i aria-hidden="true">${x}</i>${p.stiller.map((s, j) => `<label><input type="radio" name="p${i}" value="${s}" ${j === [0, 2, 1, 2, 0][i] ? 'checked' : ''}><span>${s}</span></label>`).join('')}</fieldset>`).join('')}</form>
      <div class="iki" style="margin-top:7vh"><p class="sozluk" role="status"></p>${not(p.soz, 'ben-1', 'ben-2')}</div></section>
    <section class="bolum"><div class="iki" style="margin-bottom:8vh"><h2>Griden bordoya.</h2><p>${p.erken}</p></div>
      <div class="donusum" tabindex="0" role="region" aria-label="Wireframe ve final ekranları, yan yana">${[['açılış', 'acilis'], ['ana sayfa', 'ekran-a1'], ['arama', 'ekran-a2'], ['sepet', 'ekran-a4'], ['ödeme', 'ekran-d1']].map(([a, g], i) => `<figure>${resim(`11e/tel-${i + 1}.avif`, `${a}, wireframe`, 'class="tel"')}<figcaption>${a}</figcaption>${resim(`11e/${g}.avif`, `${a}, final tasarım`)}</figure>`).join('')}</div></section>
    <section class="bolum siyah" style="padding-inline:0"><div class="ekranlar" tabindex="0" role="region" aria-label="Uygulama ekranları, yatay kaydırılır">${p.ekranlar.map(([g, a]) => `<figure>${resim(g, a, /jpg$/.test(g) ? 'class="jpg"' : '')}<figcaption>${a}</figcaption></figure>`).join('')}</div></section>
    <section class="bolum kare-bolum"><div class="kareler"><div class="met"><h2>önce</h2><p>Odak ve sakin teknoloji üzerine ilk açılış ekranları.</p></div>${p.ilk.map(([g, a]) => `<figure>${resim(g, `İlk sürüm: ${a}`)}<figcaption>${a}</figcaption></figure>`).join('')}</div>
      <div class="kareler ara"><div class="met"><h2>arada</h2><p>Renk ve yerleşim denemeleri.</p></div>${p.ara.map(([g, a]) => `<figure>${resim(g, `Ara sürüm: ${a}`)}<figcaption>${a}</figcaption></figure>`).join('')}</div></section>` + devam(p);
  },
  kur(k) {
    const p = proje('11e'); $$('.ayrac', k).forEach((a) => ayrac(a, 50));
    const f = $('.kur', k), s = $('.sozluk', k), yaz = () => { const v = p.parcalar.map((_, i) => new FormData(f).get('p' + i)); s.textContent = v.map((x, i) => `${x.toLocaleLowerCase('tr')} ${p.parcalar[i]}`).join(', ') + '.'; }; f.addEventListener('change', yaz); yaz();
  },
};

/* ---------------- 05 DİĞER ---------------- */
// Seramikler zeminsiz durur. Arkalarındaki gri iz, başlıklardaki el yazısı gibi: çamurdayken üst üste, sırlandıkça ayrılır.
const asamaHTML = (s) => { const n = s.asama.length - 1; return `<article class="asama as-${s.id}" style="--a:1"><div class="kes"><div class="iz" aria-hidden="true">${resim(`seramik/kes-${s.id}-1.avif`, '')}</div>${s.id === 'karo' ? `<div class="kopya" aria-hidden="true">${[-2, -1, 1, 2].map((i) => resim('seramik/kes-karo-3.avif', '', `style="--i:${i}"`)).join('')}</div>` : ''}${s.asama.map((a, i) => resim(`seramik/kes-${s.id}-${i + 1}.avif`, `${s.ad}, ${a}`, `class="k ${i === n ? 'acik' : ''}"`)).join('')}</div><h3>${s.ad}</h3><label class="surgu"><span class="gizle">${s.ad}: yapım aşaması</span><input type="range" min="0" max="${n}" step=".01" value="${n}" aria-valuetext="${s.asama[n]}"></label><div class="adlar" aria-hidden="true">${s.asama.map((a, i) => `<span class="${i === n ? 'acik' : ''}">${a}</span>`).join('')}</div></article>`; };
export const diger = {
  html() {
    const p = proje('diger');
    return giris(p, katman(resim('seramik/kes-canavar-3.avif', p.kapakAlt, 'loading="eager" fetchpriority="high"'), resim('seramik/kes-canavar-1.avif', 'Aynı canavarın çamur hâli', 'loading="eager"')), { n: not('asıl hikâye', 'hikaye'), sinif: 'zeminsiz' }) + `
    <section class="bolum seramik-bolum"><div class="iki" style="margin-bottom:10vh"><h2>Çamurdan sıra.</h2><p>Her objenin altındaki çizgiyi kaydırınca yapım aşamaları açılıyor.</p></div><div class="seramik">${p.seramikler.map(asamaHTML).join('')}</div></section>
    <section class="bolum"><div class="iki orta"><div class="met">${cift('11e', '11E JEWERLY', 'h2')}<p>${proje('11e').kisa}</p><a class="metin-dugme" href="11e.html">projeye bak</a></div><a href="11e.html" tabindex="-1" aria-hidden="true" class="taki-ek">${['acilis', 'ekran-a1', 'ekran-b1'].map((x) => resim(`11e/${x}.avif`, '')).join('')}</a></div></section>` + devam(p);
  },
  kur(k) {
    $$('.asama', k).forEach((a) => {
      const s = $('input', a), im = $$('.k', a), ad = $$('.adlar span', a), n = im.length - 1;
      s.addEventListener('input', () => {
        const v = +s.value, y = Math.round(v); a.style.setProperty('--a', (v / n).toFixed(3));
        // Alttaki aşama, üstteki tam görünene kadar yerinde kalır; arada saydamlaşma olmaz
        im.forEach((x, i) => { x.style.opacity = i === 0 ? (v < 1 ? 1 : 0) : v >= i + 1 ? 0 : sinirla(v - i + 1); });
        a.style.setProperty('--son', sinirla(v - n + 1).toFixed(3));
        ad.forEach((x, i) => x.classList.toggle('acik', i === y)); s.setAttribute('aria-valuetext', ad[y].textContent);
      });
    });
    const b = $('.seramik', k); if (!az.matches) b.addEventListener('pointermove', (e) => { b.style.setProperty('--gx', (e.clientX / innerWidth - .5).toFixed(3)); b.style.setProperty('--gy', (e.clientY / innerHeight - .5).toFixed(3)); }, { passive: true });
  },
};

/* ---------------- HAKKIMDA ---------------- */
const iletisimHTML = () => `<dl class="ilet">${iletisimler().map((x) => `<div><dt>${x[0]}</dt><dd>${bag(x)}</dd></div>`).join('')}</dl>`;
export const hakkimda = {
  html() {
    return `<section class="hak"><div>${cift('merhaba', 'MERHABA')}<figure class="portre">${resim('kisi/portre.jpg', 'Elif Zeren Çelebi, siyah beyaz portre', 'loading="eager" fetchpriority="high"')}</figure><p class="buyuk">${kisi.selam}</p></div><div class="hak-sag"><div class="met">${kisi.metin.map((m) => `<p>${m}</p>`).join('')}</div><dl>${kisi.bilgiler.map((b) => `<div><dt>${b.baslik}</dt><dd><ul>${b.satirlar.map((s) => `<li>${s}</li>`).join('')}</ul></dd></div>`).join('')}</dl></div></section>
    <section class="bolum siyah" id="iletisim"><div class="iki"><h2>iletişim</h2>${iletisimHTML()}</div></section>`;
  },
};

/* ---------------- BİTİŞ ve İLETİŞİM ---------------- */
// Son kare: beş iş yan yana. Önde sonuç, üzerine gelince arkasındaki çizim ya da çamur.
const AILE = [['ekema', 'ekema/urun.avif', 'ekema/teknik-kesit.avif'], ['ovi', 'ovi/on.avif', 'ovi/cizim-govde.avif'], ['olza', 'olza/lamba.avif', 'olza/cizim-lamba.avif'], ['muv', 'muv/renk-1.avif', 'muv/cizim-valiz.avif'], ['diger', 'seramik/kes-canavar-3.avif', 'seramik/kes-canavar-1.avif']];
export const iletisim = {
  html() {
    return `<section class="bitis"><div class="bitis-bas">${not('yakından baktığınız için', 'baktiginiz')}${cift('tesekkurler', 'TEŞEKKÜRLER')}</div>
      <ul class="toplu">${AILE.map(([id, a, b]) => { const p = proje(id); return `<li><a href="${id}.html"><span class="cerc">${resim(a, p.kapakAlt, 'loading="eager" class="onu"')}${resim(b, '', 'loading="eager" class="arkasi"')}</span><b>${p.ad}</b></a></li>`; }).join('')}</ul></section>
    <section class="bolum siyah" id="iletisim"><div class="iki"><div class="met"><h2>Sonrasını birlikte konuşalım.</h2><p class="soluk">${kisi.selam}</p></div>${iletisimHTML()}</div></section>`;
  },
};
