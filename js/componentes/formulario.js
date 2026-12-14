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

/** Misma validación que el servidor, para avisar antes de enviar. Devuelve un mensaje de error o ''. */
export function validarCuenta(d, { sinClub = false } = {}) {
  if (!/^[a-z0-9._-]{3,30}$/.test(d.usuario)) return 'El usuario debe tener entre 3 y 30 caracteres: letras sin tildes, números, punto, guion o guion bajo.';
  if (!d.clave || d.clave.length < 8) return 'La contraseña debe tener al menos 8 caracteres.';
  if (d.clave !== d.clave2) return 'Las contraseñas no coinciden.';
  if (!d.nombre || d.nombre.trim().length < 3) return 'Escribe tu nombre completo.';
  if (!sinClub && !d.club.trim()) return 'Escribe el nombre de tu club.';
  if (!sinClub && !d.municipio.trim()) return 'Escribe tu municipio.';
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
