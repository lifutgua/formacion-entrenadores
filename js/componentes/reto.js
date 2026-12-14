/** Lista de tareas del reto de la semana. alCambiar(marcadas: boolean[]) */
import { esc } from '../ui.js';

export function montarReto(el, tareas, marcadasPrevias, alCambiar) {
  const prev = Array.isArray(marcadasPrevias) ? marcadasPrevias : [];
  el.innerHTML = tareas.map((t, i) => `<li><label for="reto${i}"><input type="checkbox" id="reto${i}" ${prev[i] ? 'checked' : ''}><span>${esc(t)}</span></label></li>`).join('');
  el.addEventListener('change', () => {
    alCambiar(tareas.map((_, i) => el.querySelector('#reto' + i).checked));
  });
}
