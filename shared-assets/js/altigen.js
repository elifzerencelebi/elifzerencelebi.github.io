// Altıgen ızgara mantığı (eksensel koordinat, sivri uç yukarıda).
// Arayüzden bağımsızdır; iki sürüm aynı kuralları farklı çizer.
export const KOMSU = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]];
const an = (q, r) => q + ',' + r;
export class Altigen {
  constructor(enCok = 12) { this.enCok = enCok; this.sifirla(); }
  sifirla() { this.h = new Map([[an(0, 0), { q: 0, r: 0 }]]); }
  get liste() { return [...this.h.values()]; }
  var(q, r) { return this.h.has(an(q, r)); }
  /** Yalnızca boş ve bir kenarı değen yere eklenir: üst üste binme olmaz. */
  ekle(q, r) {
    if (this.var(q, r) || this.h.size >= this.enCok || !KOMSU.some(([a, b]) => this.var(q + a, r + b))) return false;
    this.h.set(an(q, r), { q, r }); return true;
  }
  /** Alanı ikiye bölecek modül çıkarılamaz. */
  cikar(q, r) {
    if (!this.var(q, r) || this.h.size === 1) return false;
    const eski = this.h.get(an(q, r)); this.h.delete(an(q, r));
    const [ilk] = this.h.values(), gor = new Set([an(ilk.q, ilk.r)]), sira = [ilk];
    while (sira.length) { const p = sira.pop(); for (const [a, b] of KOMSU) { const k = an(p.q + a, p.r + b); if (this.h.has(k) && !gor.has(k)) { gor.add(k); sira.push(this.h.get(k)); } } }
    if (gor.size !== this.h.size) { this.h.set(an(q, r), eski); return false; }
    return true;
  }
  /** Eklenebilecek komşu yerler */
  get bos() {
    if (this.h.size >= this.enCok) return [];
    const m = new Map();
    for (const { q, r } of this.liste) for (const [a, b] of KOMSU) if (!this.var(q + a, r + b)) m.set(an(q + a, r + b), { q: q + a, r: r + b });
    return [...m.values()];
  }
}
/** Merkez konumu; R = köşe yarıçapı */
export const konum = ({ q, r }, R = 1) => [R * Math.sqrt(3) * (q + r / 2), R * 1.5 * r];
export const kose = (cx, cy, R) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 180 * (60 * i - 90); return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
