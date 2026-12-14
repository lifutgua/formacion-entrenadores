/**
 * Piezas comunes de las herramientas.
 * Cada herramienta (js/herramientas/<tipo>.js) exporta:
 *   montar(contenedor, ctx)  → dibuja el formulario. ctx: { config, datos, usuario, guardar(datos), evento(tipo) }
 *   texto(datos, usuario)    → el producto como texto (para copiar y para el panel de seguimiento)
 *   listo(datos)             → true si el producto está completo
 */
import { esc, copiar } from '../ui.js';

export function campo(id, etiqueta, valor = '', { tipo = 'text', placeholder = '', area = false, max = 200 } = {}) {
  const v = esc(valor || '');
  return area
    ? `<label for="h_${id}">${etiqueta}<textarea id="h_${id}" data-campo="${id}" maxlength="${max}" placeholder="${esc(placeholder)}">${v}</textarea></label>`
    : `<label for="h_${id}">${etiqueta}<input id="h_${id}" data-campo="${id}" type="${tipo}" maxlength="${max}" value="${v}" placeholder="${esc(placeholder)}"></label>`;
}

/** Recoge los valores de todos los campos [data-campo]. */
export function leerCampos(raiz) {
  const o = {};
  raiz.querySelectorAll('[data-campo]').forEach(el => { o[el.dataset.campo] = el.value; });
  return o;
}

export const salida = (botones = '') => `<div class="salida">
  <pre id="hSalida" aria-live="polite"></pre>
  <div class="row"><button type="button" data-copiar>Copiar</button>${botones}<span class="guardado"></span></div>
</div>`;

export function montarCopiar(raiz, ctx) {
  raiz.querySelector('[data-copiar]').addEventListener('click', async () => {
    if (await copiar(raiz.querySelector('#hSalida').textContent)) ctx.evento('herramienta_copiada');
  });
}

export const v = (x, porDefecto = '[completar]') => (x && String(x).trim()) || porDefecto;
