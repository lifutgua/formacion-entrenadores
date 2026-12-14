/** Utilidades de interfaz compartidas por todas las vistas. */

/** Escapa texto para insertarlo en HTML. Úsalo con todo dato que venga del usuario o del servidor. */
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function aviso(mensaje, tipo = 'info') {
  const el = document.getElementById('aviso');
  if (!el) return;
  el.textContent = mensaje;
  el.className = tipo + ' visible';
  clearTimeout(aviso.t);
  aviso.t = setTimeout(() => el.classList.remove('visible'), 4000);
}

export function fecha(iso, conHora = false) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d)) return '—';
  const f = d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });
  return conHora ? f + ', ' + d.toLocaleTimeString('es-CO', { hour: 'numeric', minute: '2-digit' }) : f;
}

/** "hoy", "ayer", "hace 5 días"… */
export function hace(iso) {
  if (!iso) return 'nunca';
  const d = new Date(iso);
  if (isNaN(d)) return '—';
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const dia = new Date(d); dia.setHours(0, 0, 0, 0);
  const n = Math.round((hoy - dia) / 864e5);
  if (n <= 0) return 'hoy';
  if (n === 1) return 'ayer';
  if (n < 30) return `hace ${n} días`;
  return fecha(iso);
}

export function duracion(segundos) {
  const m = Math.round((segundos || 0) / 60);
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} h ${m % 60} min`;
}

export function pct(a, b) {
  return b ? Math.round((a / b) * 100) : 0;
}

export async function copiar(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    aviso('Copiado. Pégalo en tus notas o en WhatsApp.', 'ok');
    return true;
  } catch (e) {
    aviso('No se pudo copiar automáticamente. Selecciona el texto y cópialo.', 'error');
    return false;
  }
}

/** Pone un botón en estado "trabajando" y lo restaura. */
export function ocupado(boton, si, texto = 'Un momento…') {
  if (!boton) return;
  if (si) {
    boton.dataset.texto = boton.textContent;
    boton.textContent = texto;
    boton.disabled = true;
  } else {
    boton.textContent = boton.dataset.texto || boton.textContent;
    boton.disabled = false;
  }
}

export const barra = p => `<div class="prog" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>`;

export function descargar(nombre, contenido, tipo = 'text/csv;charset=utf-8') {
  const blob = new Blob(['﻿' + contenido], { type: tipo });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/** Primer nombre para saludar. */
export const primerNombre = n => { const p = String(n || '').trim().split(/\s+/)[0] || ''; return p.charAt(0).toLocaleUpperCase('es-CO') + p.slice(1).toLocaleLowerCase('es-CO'); };
