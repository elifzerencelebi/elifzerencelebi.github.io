/* ------------------------------------------------------------------
   PORTFOLYO İÇERİĞİ
   İki sürüm de (version-a, version-b) metinlerini ve görsel yollarını
   buradan okur. Metin, sıra ya da görsel değiştirmek için bu dosya yeterli.

   - gorsel yolları shared-assets/images klasörüne göredir.
   - İçindekiler sırası bu listedeki sıradır; numaraları (no) da birlikte değiştirin.
   - Bir projeyi gizlemek için listedeki satırına  gizli: true  ekleyin.
   - Boş bırakılan iletişim alanları sitede hiç gösterilmez.
   ------------------------------------------------------------------ */

export const kisi = {
  ad: 'elif zeren çelebi',
  selam: 'Eskişehir Teknik Üniversitesi’nde Endüstriyel Tasarım öğrencisiyim.',
  metin: [
    'Tasarıma merakla başlıyor, ürünün kendisi kadar arkasındaki süreci ve bağlamı da önemsiyorum. Çocuklardan yaşlı bireylere, hayvanlara uzanan farklı kullanıcıların ihtiyaçlarından yola çıkıyor; araştırma, konsept geliştirme ve prototiplemeyle işlevi deneyimle buluşturan ürünler ve sistemler tasarlıyorum.',
    'Her projeye kendimden bir iz bırakıyorum: bazen bir harfte, bazen bir rölyefte, bazen bir renkte. İlk bakışta sade görünen ama yakından bakanı düşündüren işler üretmeyi amaçlıyorum.',
  ],
  bilgiler: [
    { baslik: 'eğitim', satirlar: ['Eskişehir Teknik Üniversitesi, 2021 – mevcut', 'Alpha Aktiv, Heidelberg, 2020'] },
    { baslik: 'deneyim', satirlar: ['Nurus, ofis stajı', 'Black Mamba, fabrika stajı', 'Fagus Wood, kısa dönem çalışma'] },
    { baslik: 'diller', satirlar: ['Türkçe, ana dil', 'Almanca, B2', 'İngilizce, B1'] },
    { baslik: 'beceriler', satirlar: ['teknik resim', '3D modelleme', 'grup çalışması', 'yeni ürün geliştirme', 'tasarım odaklı düşünme', 'tasarım çizimi ve sunumu'] },
    { baslik: 'sertifikalar', satirlar: ['Devrim Arabaları’nın İzinde Geleceğin Ulaşımı Çalıştay ve Sergisi', 'UX-PM Türkiye: Ürün Yönetiminde UX, Seviye 1', '32. Ulusal Ergonomi Kongresi'] },
  ],
  // Doldurduğunuz satır iletişim sayfasında ve hakkımda sayfasında otomatik görünür. Bağlantılar adınızla yazılır.
  iletisim: { eposta: 'ezrenn5@gmail.com', telefon: '', linkedin: 'https://www.linkedin.com/in/elif-zeren-%C3%A7elebi-3a0aa82a7/', instagram: '', behance: '' },
};

const tumu = [
  {
    id: 'ekema', no: '01', ad: 'EKEMA',
    kisa: 'konteyner kentlerdeki çocuklar için modüler oyun alanı',
    soz: 'geçici bir yerde, kalıcı bir oyun.',
    kapak: 'ekema/urun.avif', kapakAlt: 'EKEMA oyun ünitesi: altıgen zemin üzerinde nane yeşili delikli gövde ve üç küre lamba',
    baglam: [
      ['bağlam', 'Konteyner kentler geçici olarak kurulur. Ama içinde büyüyen çocuklar için orası bir süreliğine bütün dünyadır. Birbirinin aynı, sıra sıra dizilmiş yapıların arasında oynamak, keşfetmek ve bir araya gelmek için ayrılmış alanlar çoğu zaman sınırlıdır.'],
      ['soru', 'Hızla kurulabilen, alan büyüdükçe büyüyebilen ve çocukları yalnızca hareketle değil dokunarak, duyarak ve görerek oyuna davet eden bir oyun ünitesi nasıl olmalı?'],
      ['yaklaşım', 'EKEMA tek bir oyuncak değil, bir sistem. Altıgen zemin modülleri üzerinde duran gövde; tırmanma, saklanma, dokunma, ses ve ışık etkileşimlerini tek bir formda bir araya getiriyor.'],
    ],
    moduler: 'Her ünite altıgen bir zemin modülü üzerinde duruyor. Altıgenler kenarlarından birleşerek tek bir üniteden küçük bir oyun meydanına dönüşebiliyor. Böylece sistem, kurulduğu alanın büyüklüğüne ve oradaki çocuk sayısına göre büyüyüp küçülebiliyor.',
    dokun: 'Farklı doku ve malzemelerdeki küreler, çocukları dokunarak keşfetmeye çağırıyor.',
    duy: 'Farklı boyutlardaki çanlar farklı notalar çıkarıyor; sesler birlikte keşfediliyor.',
    isik: 'Oyunun enerjisi, alanı akşam da kullanılabilir kılan ışığa dönüşüyor.',
    govde: 'Gövdedeki farklı boyutlardaki boşluklar hem tırmanırken tutunulacak noktalar hem de içine girip saklanılacak bir iç mekân oluşturuyor. Renkli tutamaklar tırmanmayı bir oyuna dönüştürüyor; alt kısımdaki geçit ise en küçükleri içeri davet ediyor.',
    // x, y: ekema/govde.jpg üzerindeki yer (0–1); yakin: yaklaşma oranı
    noktalar: [
      { x: .411, y: .234, ad: 'büyük boşluk', metin: 'İçeriyle dışarıyı birbirine bağlıyor; içeri girip saklanılan mekâna açılıyor.' },
      { x: .376, y: .598, ad: 'tırmanma boşluğu', metin: 'Farklı boyutlardaki boşluklar tırmanırken tutunulacak noktalar oluyor.' },
      { x: .451, y: .499, ad: 'renkli tutamak', metin: 'Tırmanmayı bir oyuna dönüştürüyor.' },
      { x: .642, y: .60, ad: 'çanlar', metin: 'Yukarıdan aşağı büyüyor; her biri farklı bir nota.' },
      { x: .325, y: .86, ad: 'alt geçit', metin: 'En küçükleri emekleyerek içeri davet ediyor.' },
    ],
    // x, y, r: ekema/dokun.jpg üzerindeki küreler
    kureler: [
      { x: .729, y: .123, r: .036 }, { x: .828, y: .314, r: .036 }, { x: .729, y: .506, r: .036 },
      { x: .828, y: .699, r: .036 }, { x: .727, y: .894, r: .036 },
    ],
    // y, g(enişlik): ekema/govde.jpg üzerindeki çanlar; hz: çalınan ton (temsilî)
    canlar: [
      { y: .379, g: .05, hz: 1046.5 }, { y: .423, g: .05, hz: 932.3 }, { y: .472, g: .066, hz: 784 },
      { y: .526, g: .076, hz: 698.5 }, { y: .591, g: .098, hz: 587.3 }, { y: .669, g: .12, hz: 523.3 }, { y: .763, g: .15, hz: 392 },
    ],
    // ekema/gece.jpg üzerindeki üç lamba
    lambalar: [{ x: .13, y: .183 }, { x: .5, y: .204 }, { x: .895, y: .183 }],
    olculer: [['zemin', '2600 mm'], ['direk', '1570 mm'], ['modül', 'altıgen']],
    eskizler: [1, 11, 4, 9, 12, 10, 7, 13, 18, 8, 15, 5, 14, 2, 17, 16, 6, 19, 3, 20, 22].map((n) => `ekema/eskiz-${n}.avif`),
  },
  {
    id: 'ovi', no: '02', ad: 'OVİ',
    kisa: 'yaşlı bireyler için sosyal etkinlik cihazı',
    soz: 'yaklaşan etkinliğin var!',
    kapak: 'ovi/stant.avif', kapakAlt: 'OVİ cihazı beyaz koni standının üzerinde',
    giris: 'OVİ, yakaya takılan ya da elde taşınan bir cihaz, onu evde karşılayan ışıklı bir stant ve ikisine eşlik eden bir uygulamadan oluşuyor.',
    bildirimler: [
      { ad: 'sarı', renk: '#e5b93c', metin: 'Yaklaşan etkinliğin var!', gorsel: 'ovi/sari.jpg', alt: 'Çantasını hazırlayan bir kadın; önünde sarı yanan OVİ standı' },
      { ad: 'kırmızı', renk: '#cf3a34', metin: 'Satranç etkinliği başlamak üzere!', gorsel: 'ovi/kirmizi.jpg', alt: 'Kırmızı yanan stanttan OVİ’yi alan bir kadın' },
      { ad: 'yeşil', renk: '#43b45c', metin: 'Yemek pişirme etkinliği sona erdi.', gorsel: 'ovi/yesil.jpg', alt: 'Koltukta oturan bir kadın; yeşil yanan OVİ standı' },
    ],
    arkadas: 'Tanışmak için iki OVİ’yi birbirine dokundurmak yeterli.',
    ani: 'Kamerası etkinlik sırasında fotoğraf çekiyor; anılar uygulamada toplanıyor.',
    ekran: 'Ekran, takan kişinin adını ya da o sırada yaptığı etkinliği gösterebiliyor.',
    // 3B modelin parçaları: patlatılmış görünümde gösterilen açıklamalar
    parcalar: [
      { dugum: 'ekran', yan: 'sol', ad: 'ekran', metin: 'Işığı dağıtan yarı saydam PC / PMMA' },
      { dugum: 'kamera', yan: 'sol', ad: 'kamera', metin: 'Etkinlik sırasında anı biriktiriyor' },
      { dugum: 'govde', yan: 'sol', ad: 'gövde', metin: 'Koyu antrasit ABS / PC-ABS, mat · 110 × 60 mm' },
      { dugum: 'dugme', ad: 'düğme', metin: 'Uyarı kırmızısı silikon / TPE; noktalı dokusu parmakla bulunuyor' },
      { dugum: 'miknatis', ad: 'mıknatıs', metin: 'Cihazı giysiye tutturuyor' },
      { dugum: 'stant', ad: 'stant', metin: '140 mm yükseklik, 80 mm çap' },
    ],
    uygulama: 'https://ovvo-app.vercel.app/home',
    ekranlar: [
      ['ovi/ekran-stant.jpg', 'Standı eşleştirme ekranı'], ['ovi/ekran-esles.jpg', 'Bluetooth ile ürün eşleştirme ekranı'],
      ['ovi/ekran-hobi-1.jpg', 'Hobi seçimi ekranı'], ['ovi/ekran-modlar.jpg', 'Mod listesi ekranı'], ['ovi/ekran-mod.jpg', 'Yürüyüş modu ekranı'],
      ['ovi/ekran-arkadas.jpg', 'Arkadaş listesi ekranı'], ['ovi/ekran-ani.jpg', 'Kaydedilen anı ekranı'],
    ],
    eskizler: [2, 3, 1, 4, 7, 9, 8, 10, 6, 5, 11, 12].map((n) => `ovi/eskiz-${n}.avif`),
  },
  {
    id: 'olza', no: '03', ad: 'OLZA',
    kisa: 'dövme ve estetik uygulamaları için aydınlatma',
    soz: 'ışık odağı',
    kapak: 'olza/lamba.avif', kapakAlt: 'OLZA çalışma lambası: siyah eklemli gövde, delikli başlık, kırmızı uçlu tutamaklar',
    harfler: [
      ['O', 'Odak, Origin, Orbit', 'ışık odağı'],
      ['L', 'Light, Line, Linear form', 'ışık ve çizgi'],
      ['Z', 'Precision, Zigzag, Ink movement', 'hassasiyet ve mürekkebin hareketi'],
      ['A', 'Art', 'sanat'],
    ],
    arastirma: 'Stüdyolar yerinde ziyaret edildi; uygulama yapılan vücut bölgesine göre değişen duruşlar ve dövmenin tarihi incelendi.',
    kelimeler: ['ritim', 'süreklilik', 'totem', 'kara leke', 'vücut süsü', 'alt kimlik simgesi', 'ifade etme biçimi'],
    gereksinimler: ['yüksek CRI (genellikle +90)', 'ayarlanabilir renk sıcaklığı', 'polarize filtreler'],
    kol: 'Küre eklemler ışığı uygulama yapılan bölgeye taşıyor. Kırmızı uçlu tutamaklar elin nereye gideceğini gösteriyor.',
    aile: [
      { ad: 'çalışma lambası', metin: 'Eklemli kol, delikli başlık.', gorsel: 'olza/lamba.avif', alt: 'OLZA çalışma lambası' },
      { ad: 'duvar ve tavan', metin: 'İki ucu ışıyan tek çizgi; yatay, dikey ya da ritim kuran bir dizi.', gorsel: 'olza/duvar-yanik.jpg', alt: 'Duvarda yan yana yanan OLZA duvar lambaları' },
      { ad: 'tabela', metin: 'Zigzag form kaldırımda stüdyoyu haber veriyor.', gorsel: 'olza/tabela.jpg', alt: 'OLZA zigzag ışıklı tabela' },
    ],
    prototip: {
      yatay: ['olza/proto-yatay-kapali.jpg', 'olza/proto-yatay.jpg'],
      çapraz: [null, 'olza/proto-capraz.jpg'],
      dikey: ['olza/proto-dikey-kapali.jpg', 'olza/proto-dikey.jpg', 'olza/proto-dikey-parlak.jpg'],
    },
    /** Açık ve kapalı kareler ayrı çekilmiş; lamba hepsinde aynı yere gelsin diye küçük kaydırmalar */
    protoHiza: { 'olza/proto-yatay-kapali.jpg': [0, 0, 1.03], 'olza/proto-yatay.jpg': [0, -6.7, 1.14], 'olza/proto-dikey-kapali.jpg': [0, 0, 1.02], 'olza/proto-dikey.jpg': [-3.2, -1, 1.193], 'olza/proto-dikey-parlak.jpg': [0, -2.2, 1.14] },
    tabela: [['kırmızı', 'olza/tabela-isik-kirmizi.jpg', '#ff3b30'], ['beyaz', 'olza/tabela-isik-beyaz.jpg', '#ffffff'], ['mavi', 'olza/tabela-isik-mavi.jpg', '#6fb4ff'], ['yeşil', 'olza/tabela-isik-yesil.jpg', '#7be86f']],
  },
  {
    id: 'muv', no: '04', ad: 'MUV',
    kisa: 'modüler valiz ve sırt çantası sistemi',
    soz: 'modülerlik',
    kapak: 'muv/kapak.avif', kapakAlt: 'MUV valiz, önüne takılmış sırt çantasıyla',
    giris: 'MUV bir valiz ile bir sırt çantasını tek gövdede birleştiriyor. Çanta yolda valizin önünde duruyor, gerektiğinde ayrılıp sırta geçiyor.',
    olculer: [['valiz', '450 × 690 mm'], ['sırt çantası', '300 × 400 × 100 mm']],
    renkler: [
      { ad: 'siyah, lacivert köşe', gorsel: 'muv/renk-1.avif', govde: '#3a3d39', kose: '#1f2c4c', cizgi: '#1b1c1b' },
      { ad: 'bej, kiremit köşe', gorsel: 'muv/renk-2.avif', govde: '#cfc4b4', kose: '#8a4a30', cizgi: '#8a4a30' },
      { ad: 'haki, limon köşe', gorsel: 'muv/renk-3.avif', govde: '#353c33', kose: '#a7c234', cizgi: '#151715' },
    ],
    senaryo: [
      ['muv/kullanim-1.jpg', 'Eşyalar yerleşir.'], ['muv/kullanim-2.jpg', 'Bölmeler düzen kurar.'], ['muv/kullanim-3.jpg', 'Valiz kapanır.'],
      ['muv/kullanim-4.jpg', 'Sırt çantası öne takılır.'], ['muv/kullanim-5.jpg', 'Güvenlikte bilgisayar çantadan çıkar.'], ['muv/kullanim-6.jpg', 'Çanta sırta geçer, valiz yanda kalır.'],
    ],
    adimlar: [
      { ad: 'bütün', metin: 'Valiz kapalı, taşımaya hazır.' },
      { ad: 'tekerlek', metin: 'Dört tekerlek tek tek çıkıyor; yıpranan parça değişiyor.' },
      { ad: 'gövde', metin: 'Ön ve arka kabuk ayrılıyor. Köşeler darbeyi karşılayan ayrı parçalar.' },
      { ad: 'kol', metin: 'Teleskopik kol içeriden sökülüyor.' },
    ],
    onarim: 'Valiz bozulunca atılmasın diye tasarlandı. Teleskopik kol, tekerlekler ve kulp yıldız tornavidayla adım adım sökülüp yenilenebiliyor.',
    eskizler: [2, 1, 4, 3, 12, 5, 7, 6, 16, 9, 8, 14, 13, 20, 15, 19, 10, 17, 11, 18].map((n) => `muv/eskiz-${n}.avif`),
  },
  {
    id: '11e', no: '05', dizinde: false, ad: '11E JEWERLY',
    kisa: 'kişiselleştirilebilir takı tasarım uygulaması',
    soz: 'bu takıyı ben oluşturdum.',
    kapak: '11e/acilis.avif', kapakAlt: '11E JEWERLY uygulamasının bordo açılış ekranı',
    giris: 'Farklı stil dünyalarından parçaları seç, kendi takı dilini oluştur.',
    metin: 'Uygulama hazır bir takı seçtirmek yerine parçaları birleştirmeye çağırıyor. Zincir, taş, materyal, kolye ucu ve yüzey ayrı ayrı seçiliyor; vintage, modern ve brutal stiller aynı takıda karşılaşabiliyor.',
    stiller: ['Vintage', 'Modern', 'Brutal'],
    parcalar: ['zincir', 'taş', 'materyal', 'kolye ucu', 'yüzey'],
    ekranlar: [
      ['11e/ekran-e2.avif', 'İlgi alanı seçimi'], ['11e/ekran-a1.avif', 'Ana sayfa'], ['11e/ekran-a2.avif', 'Arama'], ['11e/ekran-b1.avif', 'Oluştur'],
      ['11e/ekran-d2.avif', 'Tasarım özeti'], ['11e/ekran-a3.avif', 'Kaydedilenler'], ['11e/ekran-a4.avif', 'Sepet'], ['11e/ekran-c1.avif', 'Öneriler'],
    ],
    ilk: [['11e/ilk-1.avif', 'Odağını Koru'], ['11e/ilk-2.avif', 'Desenlerini Keşfet'], ['11e/ilk-3.avif', 'Sakin Teknoloji']],
    ara: [
      ['11e/ara-1.avif', 'açılış'], ['11e/ara-2.avif', 'giriş'], ['11e/ara-3.avif', 'karşılama'], ['11e/ara-4.avif', 'tanıtım'],
      ['11e/ara-5.avif', 'stil keşfi'], ['11e/ara-6.avif', 'eşleştirilmiş setler'], ['11e/ara-7.avif', 'parça seçimi'], ['11e/ara-8.avif', 'sepet'],
    ],
    erken: 'İlk sürümler odak ve sakin teknoloji üzerineydi. Proje ilerledikçe merkeze takıyı birlikte kurma fikri geçti.',
  },
  {
    id: 'diger', no: '05', ad: 'DİĞER',
    kisa: 'takı uygulaması ve seramik',
    soz: 'asıl hikâye',
    kapak: 'seramik/kapak.avif', kapakAlt: 'Dikenli, dil çıkaran seramik canavar vazo',
    seramikler: [
      { id: 'canavar', ad: 'dikenli canavar', asama: ['çamur', 'kuruma', 'sır'] },
      { id: 'dis', ad: 'dişli ağız', asama: ['çamur', 'ham beyaz', 'boya', 'sır'] },
      { id: 'dil', ad: 'dilli ağız', asama: ['çamur', 'ham beyaz', 'boya', 'sır'] },
      { id: 'dudak', ad: 'dudaklı ağız', asama: ['çamur', 'ham beyaz', 'boya', 'sır'] },
      { id: 'tabak', ad: 'kabartmalı tabak', asama: ['çamur', 'ham beyaz', 'sır'] },
      { id: 'ceket', ad: 'ceket', asama: ['çamur', 'kuruma', 'sır'] },
      { id: 'bardak', ad: 'yonca bardak', asama: ['çamur', 'boya', 'sır'] },
      { id: 'karo', ad: 'karo', asama: ['çamur', 'kalıp', 'seri'] },
    ],
  },
].filter((p) => !p.gizli);

/** İçindekiler sırası. dizinde: false olan proje (11E JEWERLY) listede değil, DİĞER sayfasının içindedir. */
export const projeler = tumu.filter((p) => p.dizinde !== false);

export const proje = (id) => tumu.find((p) => p.id === id);
/** Son projeden (ve onun içindeki 11E JEWERLY'den) sonra bitiş sayfası gelir: null döner. */
export const sonraki = (id) => (id === '11e' ? null : projeler[projeler.findIndex((p) => p.id === id) + 1] || null);
