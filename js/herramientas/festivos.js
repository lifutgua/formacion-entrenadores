/**
 * Festivos nacionales de Colombia (Ley 51 de 1983), para las herramientas que arman calendarios.
 */
const iso = d => d.toISOString().slice(0, 10);
const utc = (a, m, d) => new Date(Date.UTC(a, m - 1, d));
const masDias = (d, n) => { const x = new Date(d); x.setUTCDate(x.getUTCDate() + n); return x; };
/** Traslada una fecha al lunes siguiente si no cae en lunes (Ley 51 de 1983). */
const alLunes = d => { const dia = d.getUTCDay(); return dia === 1 ? d : masDias(d, (8 - dia) % 7); };

/** Domingo de Pascua (algoritmo de Meeus para el calendario gregoriano). */
function pascua(a) {
  const b = a % 19, c = Math.floor(a / 100), e = a % 100, f = Math.floor(c / 4), g = c % 4;
  const h = Math.floor((c + 8) / 25), i = Math.floor((c - h + 1) / 3);
  const k = (19 * b + c - f - i + 15) % 30, l = Math.floor(e / 4), m = e % 4;
  const n = (32 + 2 * g + 2 * l - k - m) % 7, o = Math.floor((b + 11 * k + 22 * n) / 451);
  const mes = Math.floor((k + n - 7 * o + 114) / 31), dia = ((k + n - 7 * o + 114) % 31) + 1;
  return utc(a, mes, dia);
}

const cache = {};
/** Festivos nacionales de Colombia de un año, como AAAA-MM-DD. */
export function festivos(a) {
  if (cache[a]) return cache[a];
  const fijos = [[1, 1], [5, 1], [7, 20], [8, 7], [12, 8], [12, 25]].map(([m, d]) => utc(a, m, d));
  const trasladables = [[1, 6], [3, 19], [6, 29], [8, 15], [10, 12], [11, 1], [11, 11]].map(([m, d]) => alLunes(utc(a, m, d)));
  const p = pascua(a);
  const religiosos = [masDias(p, -3), masDias(p, -2), masDias(p, 43), masDias(p, 64), masDias(p, 71)];
  cache[a] = new Set([...fijos, ...trasladables, ...religiosos].map(iso));
  return cache[a];
}
