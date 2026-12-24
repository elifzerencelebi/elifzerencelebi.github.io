// EKEMA çanları. Ses dosyası yok; tonlar Web Audio ile üretilir ve
// yalnızca kullanıcı dokunduktan sonra çalar.
let ctx, ana;
export function can(hz, guc = 0.22) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  // iPhone sessizdeyken de duyulsun: ses, müzik gibi "çalma" sayılır
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
  if (!ctx || ctx.state === 'closed') {
    ctx = new AC(); ana = ctx.createGain();
    // Telefon hoparlörü kısık kalır: ses yükselir, üst üste çalan çanlar sınırlayıcıyla cızırdamaz
    if (matchMedia('(pointer: coarse)').matches) { const s = ctx.createDynamicsCompressor(), son = ctx.createGain(); s.threshold.value = -12; s.knee.value = 6; s.ratio.value = 20; s.attack.value = .002; ana.gain.value = 2.6; son.gain.value = .9; ana.connect(s).connect(son).connect(ctx.destination); }
    else { ana.gain.value = 0.7; ana.connect(ctx.destination); }
  }
  // Tarayıcı sesi açana kadar bekle (iOS'ta arka plandan dönünce "interrupted" olur)
  if (ctx.state === 'running') cal(hz, guc); else ctx.resume().then(() => cal(hz, guc)).catch(() => {});
}
function cal(hz, guc) {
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
