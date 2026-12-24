// EKEMA çanları. Ses dosyası yok; tonlar Web Audio ile üretilir ve
// yalnızca kullanıcı dokunduktan sonra çalar.
let ctx, ana;
export function can(hz, guc = 0.22) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  if (!ctx) { ctx = new AC(); ana = ctx.createGain(); ana.gain.value = 0.7; ana.connect(ctx.destination); }
  if (ctx.state === 'suspended') ctx.resume();
  const t = ctx.currentTime;
  // Çan tınısı: temel ses ve uyumsuz üst tonlar
  [[1, 1, 2.4], [2.0, 0.45, 1.5], [2.76, 0.28, 1.0], [5.4, 0.1, 0.45]].forEach(([k, g, s]) => {
    const o = ctx.createOscillator(), z = ctx.createGain();
    o.frequency.value = hz * k;
    z.gain.setValueAtTime(0, t);
    z.gain.linearRampToValueAtTime(guc * g, t + 0.006);
    z.gain.exponentialRampToValueAtTime(0.0001, t + s);
    o.connect(z).connect(ana); o.start(t); o.stop(t + s + 0.05);
  });
}
