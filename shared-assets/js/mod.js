// Açık ve koyu mod. Seçim hatırlanır; ilk açılış her zaman açık moddur. Sayfa başındaki kısa betik seçimi çizimden önce uygular.
const h = document.documentElement;
export const koyuMu = () => h.dataset.mod === 'koyu';
const ad = () => (koyuMu() ? 'açık mod' : 'koyu mod');
export const modHTML = (simge) => `<button type="button" class="mod-d" aria-label="${ad()}">${simge}<span>${ad()}</span></button>`;
/** oval: yeni modun açıldığı pencerenin en/boy oranı (1: daire) */
export function modKur(oval = 1) {
  const b = document.querySelector('.mod-d'); let mesgul = false;
  const uygula = () => {
    if (koyuMu()) delete h.dataset.mod; else h.dataset.mod = 'koyu';
    try { localStorage.mod = koyuMu() ? 'koyu' : 'acik'; } catch {}
    b.setAttribute('aria-label', ad()); b.querySelector('span').textContent = ad(); dispatchEvent(new Event('mod'));
  };
  b.addEventListener('click', () => {
    if (mesgul) return;
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) return uygula();
    // Yeni mod, düğmenin olduğu yerden açılarak gelir
    const r = b.querySelector('svg').getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 1.05 / Math.min(oval, 1);
    mesgul = true; const g = document.startViewTransition(uygula);
    g.ready.then(() => h.animate({ clipPath: [`ellipse(0px 0px at ${x}px ${y}px)`, `ellipse(${R * oval}px ${R}px at ${x}px ${y}px)`] }, { duration: 750, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    g.finished.finally(() => { mesgul = false; });
  });
}
