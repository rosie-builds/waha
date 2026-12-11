export const BASE = '/waha';

export function price(n, lang) {
  const v = n.toLocaleString('en-US');
  return lang === 'ar' ? `${v} ج.م` : `EGP ${v}`;
}

export function priceShort(n, lang) {
  const m = n / 1000000;
  const txt = Number.isInteger(m) ? String(m) : m.toFixed(1);
  return lang === 'ar' ? `${txt} مليون ج.م` : `EGP ${txt}M`;
}

export function area(n, lang) {
  return lang === 'ar' ? `${n} م²` : `${n} m²`;
}

export function monthly(total, down, years) {
  const financed = total * (1 - down / 100);
  return Math.round(financed / (years * 12) / 100) * 100;
}

export function l(obj, lang) {
  if (obj == null) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] ?? obj.ar ?? obj.en ?? '';
}
