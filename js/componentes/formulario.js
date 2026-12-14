/** Piezas de formulario reutilizables: contraseña con botón mostrar, categorías y validación de cuenta. */
import { CONFIG } from '../config.js';
import { esc } from '../ui.js';

export function campoClave(id, etiqueta, autocomplete = 'new-password') {
  return `<label for="${id}">${etiqueta}<span class="clave"><input id="${id}" name="${id}" type="password" autocomplete="${autocomplete}" required><button type="button" data-ver="${id}" aria-label="Mostrar contraseña">Mostrar</button></span></label>`;
}

export function montarCamposClave(raiz) {
  raiz.querySelectorAll('[data-ver]').forEach(b => {
    b.addEventListener('click', () => {
      const input = raiz.querySelector('#' + b.dataset.ver);
      const ver = input.type === 'password';
      input.type = ver ? 'text' : 'password';
      b.textContent = ver ? 'Ocultar' : 'Mostrar';
    });
  });
}

export function campoCategorias(seleccionadas = [], nombre = 'cat') {
  return `<fieldset><legend>Categorías que entrenas (puedes marcar varias)</legend>
    <div class="cats">${CONFIG.CATEGORIAS.map(c => `<label><input type="checkbox" name="${nombre}" value="${esc(c)}" ${seleccionadas.includes(c) ? 'checked' : ''}>${esc(c)}</label>`).join('')}</div>
  </fieldset>`;
}

export const categoriasMarcadas = (form, nombre = 'cat') => [...form.querySelectorAll(`input[name="${nombre}"]:checked`)].map(i => i.value);

/** Mayúsculas con las reglas del español (conserva tildes y ñ). */
export const mayus = s => String(s || '').toLocaleUpperCase('es-CO');

/** Nombres y apellidos en dos campos; se escriben siempre en mayúsculas. prefijo evita choques de id. */
export function campoNombreApellido(prefijo = '', nombres = '', apellidos = '') {
  return `<div class="pair">
    <label for="${prefijo}nombres">Nombres<input id="${prefijo}nombres" name="nombres" data-mayus autocomplete="given-name" autocapitalize="characters" maxlength="40" value="${esc(nombres)}" required></label>
    <label for="${prefijo}apellidos">Apellidos<input id="${prefijo}apellidos" name="apellidos" data-mayus autocomplete="family-name" autocapitalize="characters" maxlength="40" value="${esc(apellidos)}" required></label>
  </div>`;
}

/** Lista de los municipios oficiales de La Guajira. */
export function campoMunicipio(id = 'municipio', valor = '') {
  return `<label for="${id}">Municipio<select id="${id}" name="municipio" required>
    <option value="">Escoge tu municipio</option>
    ${CONFIG.MUNICIPIOS.map(m => `<option value="${esc(m)}" ${m === valor ? 'selected' : ''}>${esc(m)}</option>`).join('')}
  </select></label>`;
}

/** Convierte a mayúsculas mientras se escribe en los campos marcados con data-mayus, sin mover el cursor. */
export function activarMayusculas(raiz) {
  raiz.addEventListener('input', e => {
    const el = e.target;
    if (!el.matches || !el.matches('[data-mayus]')) return;
    const pos = el.selectionStart;
    const nuevo = mayus(el.value);
    if (nuevo !== el.value) {
      el.value = nuevo;
      try { el.setSelectionRange(pos, pos); } catch (x) { /* algunos tipos de campo no lo permiten */ }
    }
  });
}

/** Misma validación que el servidor, para avisar antes de enviar. Devuelve un mensaje de error o ''. */
export function validarCuenta(d, { sinClub = false } = {}) {
  if (!/^[a-z0-9._-]{3,30}$/.test(d.usuario)) return 'El usuario debe tener entre 3 y 30 caracteres: letras sin tildes, números, punto, guion o guion bajo.';
  if (!d.clave || d.clave.length < 8) return 'La contraseña debe tener al menos 8 caracteres.';
  if (d.clave !== d.clave2) return 'Las contraseñas no coinciden.';
  if (!d.nombres || d.nombres.trim().length < 2) return 'Escribe tus nombres.';
  if (!d.apellidos || d.apellidos.trim().length < 2) return 'Escribe tus apellidos.';
  if (!sinClub && !d.club.trim()) return 'Escribe el nombre de tu club.';
  if (!sinClub && !CONFIG.MUNICIPIOS.includes(d.municipio)) return 'Escoge tu municipio de la lista.';
  if (!sinClub && !d.categorias.length) return 'Selecciona al menos una categoría.';
  return '';
}

/** Indicación simple de la fuerza de la contraseña. */
export function fuerzaClave(c) {
  if (!c) return '';
  let p = 0;
  if (c.length >= 8) p++;
  if (c.length >= 12) p++;
  if (/[A-Z]/.test(c) && /[a-z]/.test(c)) p++;
  if (/\d/.test(c)) p++;
  if (/[^A-Za-z0-9]/.test(c)) p++;
  if (c.length < 8) return 'Muy corta: mínimo 8 caracteres.';
  return p <= 2 ? 'Aceptable. Mejor si mezclas números y mayúsculas.' : p === 3 ? 'Buena.' : 'Muy buena.';
}
