/** Ilustraciones SVG reutilizables. */

export const logo = () => `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#0f6b38" stroke="#fff" stroke-opacity=".3"/><circle cx="32" cy="32" r="16" fill="none" stroke="#fff" stroke-width="4"/><path d="M32 4v56" stroke="#fff" stroke-width="4"/><circle cx="32" cy="32" r="4" fill="#ffd21f"/></svg>`;

/** Portada de las pantallas de acceso: pizarra táctica con una sesión de juego reducido. */
export function portada() {
  const mini = (x, y) => `<g transform="translate(${x} ${y})">
    <rect width="150" height="110" rx="4" fill="#2a8a4c" stroke="#fff" stroke-width="2.5"/>
    <path d="M75 0V110" stroke="#fff" stroke-width="1.5" opacity=".5"/>
    <rect x="-6" y="40" width="6" height="30" fill="#fff"/><rect x="150" y="40" width="6" height="30" fill="#fff"/>
    <path d="M40 72 Q70 44 104 60" stroke="#ffd21f" stroke-width="2.5" fill="none" stroke-dasharray="6 5"/>
    <circle cx="38" cy="74" r="9" fill="#2f6fe4" stroke="#fff" stroke-width="2"/><circle cx="106" cy="60" r="9" fill="#2f6fe4" stroke="#fff" stroke-width="2"/>
    <circle cx="70" cy="30" r="9" fill="#e8452c" stroke="#fff" stroke-width="2"/><circle cx="118" cy="88" r="9" fill="#e8452c" stroke="#fff" stroke-width="2"/>
    <circle cx="46" cy="80" r="4" fill="#fff"/></g>`;
  return `<svg viewBox="0 0 560 330" role="img" aria-label="Pizarra táctica con cuatro juegos reducidos y un entrenador con su planilla.">
    <rect width="560" height="330" rx="14" fill="#0b5a2f"/>
    <g opacity=".08" fill="#fff"><rect x="0" width="70" height="330"/><rect x="140" width="70" height="330"/><rect x="280" width="70" height="330"/><rect x="420" width="70" height="330"/></g>
    ${mini(30, 30)}${mini(210, 30)}${mini(30, 180)}${mini(210, 180)}
    <g transform="translate(420 60)">
      <rect x="0" y="0" width="112" height="150" rx="8" fill="#f4f1e6"/>
      <rect x="38" y="-8" width="36" height="16" rx="4" fill="#9aa3a8"/>
      <path d="M16 34h80M16 54h80M16 74h60M16 94h80M16 114h46" stroke="#8a948f" stroke-width="3"/>
      <path d="M14 30l6 6 10-12" stroke="#0f6b38" stroke-width="4" fill="none"/>
      <path d="M14 50l6 6 10-12" stroke="#0f6b38" stroke-width="4" fill="none"/>
    </g>
    <g transform="translate(436 238)">
      <circle cx="40" cy="30" r="26" fill="#ffd21f"/><circle cx="40" cy="30" r="10" fill="#0b5a2f"/>
      <rect x="62" y="22" width="40" height="16" rx="8" fill="#ffd21f"/>
    </g>
  </svg>`;
}

/** Ilustración genérica de lección: pizarra con el código de la lección. */
export function pizarraLeccion(codigo, color = '#ffd21f') {
  return `<svg viewBox="0 0 560 340" role="img" aria-label="Pizarra táctica de la lección ${codigo}">
    <rect width="560" height="340" rx="14" fill="#0b5a2f"/>
    <g opacity=".08" fill="#fff"><rect x="0" width="70" height="340"/><rect x="140" width="70" height="340"/><rect x="280" width="70" height="340"/><rect x="420" width="70" height="340"/></g>
    <rect x="28" y="28" width="504" height="284" rx="4" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>
    <path d="M280 28V312" stroke="#fff" stroke-width="3" opacity=".85"/>
    <circle cx="280" cy="170" r="58" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>
    <rect x="28" y="110" width="70" height="120" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>
    <rect x="462" y="110" width="70" height="120" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>
    <path d="M120 250 Q210 110 330 112 T450 90" stroke="${color}" stroke-width="4" fill="none" stroke-dasharray="10 8"/>
    <path d="M440 80l14 8-12 12" stroke="${color}" stroke-width="4" fill="none"/>
    <circle cx="118" cy="252" r="12" fill="#2f6fe4" stroke="#fff" stroke-width="3"/>
    <circle cx="330" cy="112" r="12" fill="#2f6fe4" stroke="#fff" stroke-width="3"/>
    <circle cx="380" cy="230" r="12" fill="#e8452c" stroke="#fff" stroke-width="3"/>
    <circle cx="200" cy="90" r="12" fill="#e8452c" stroke="#fff" stroke-width="3"/>
    <text x="280" y="186" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="56" fill="#fff">${codigo}</text>
  </svg>`;
}
