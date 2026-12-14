/** Herramienta I1: arma tu ruta de formación (ritmo, enfoque y momentos de estudio). */
import { CONFIG } from '../config.js';
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

const ENFOQUES = {
  equilibrado: { nombre: 'Equilibrado', ciclo: ['Deportivo', 'Administrativo', 'Deportivo', 'Legal'] },
  deportivo: { nombre: 'Más deportivo', ciclo: ['Deportivo', 'Deportivo', 'Administrativo', 'Deportivo', 'Deportivo', 'Legal'] },
  administrativo: { nombre: 'Más administrativo', ciclo: ['Administrativo', 'Administrativo', 'Deportivo', 'Administrativo', 'Legal'] },
  legal: { nombre: 'Primero lo legal', ciclo: ['Legal', 'Legal', 'Deportivo', 'Legal', 'Administrativo'] }
};
const MIN_POR_LECCION = 11;

function calcular(d) {
  const dias = Number(d.dias) || 3;
  const minutos = Number(d.minutos) || 10;
  const porSemana = dias * Math.max(1, Math.floor(minutos / MIN_POR_LECCION) || 1);
  const semanas = Math.ceil(CONFIG.TOTAL_LECCIONES_PROGRAMA / porSemana);
  const enfoque = ENFOQUES[d.enfoque] || ENFOQUES.equilibrado;
  const semana = Array.from({ length: porSemana }, (_, i) => enfoque.ciclo[i % enfoque.ciclo.length]);
  return { dias, minutos, porSemana, semanas, enfoque, semana };
}

export function texto(d) {
  const c = calcular(d || {});
  return `MI RUTA DE FORMACIÓN
Ritmo: ${c.dias} día${c.dias > 1 ? 's' : ''} por semana, ${c.minutos} minutos cada día → unas ${c.porSemana} ${c.porSemana > 1 ? 'lecciones' : 'lección'} por semana.
Momentos de estudio: ${v(d && d.momentos)}

1. Primero: termino las 4 lecciones de la inducción.
2. Después, cada semana (${c.enfoque.nombre.toLowerCase()}): ${c.semana.join(', ')}.

A este ritmo termino las ${CONFIG.TOTAL_LECCIONES_PROGRAMA} lecciones del programa en unas ${c.semanas} semanas (${Math.round(c.semanas / 4.3)} meses).`;
}

export const listo = d => Boolean(d && d.dias && d.momentos && String(d.momentos).trim());

export function montar(el, ctx) {
  const d = Object.assign({ dias: '3', minutos: '10', enfoque: 'equilibrado', momentos: '' }, ctx.datos);
  const opcion = (nombre, valor, texto, actual) => `<label><input type="radio" name="${nombre}" value="${valor}" ${String(actual) === String(valor) ? 'checked' : ''}>${texto}</label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <fieldset><legend>¿Cuántos días por semana puedes estudiar?</legend>
        <div class="opciones">${[1, 2, 3, 4, 5].map(n => opcion('dias', n, `${n} día${n > 1 ? 's' : ''}`, d.dias)).join('')}</div></fieldset>
      <fieldset><legend>¿Cuántos minutos cada día?</legend>
        <div class="opciones">${[10, 15, 20, 30].map(n => opcion('minutos', n, `${n} min`, d.minutos)).join('')}</div></fieldset>
      <fieldset><legend>¿Qué te interesa más después de la inducción?</legend>
        <div class="opciones">${Object.entries(ENFOQUES).map(([k, e]) => opcion('enfoque', k, e.nombre, d.enfoque)).join('')}</div></fieldset>
      ${campo('momentos', '¿En qué momentos de la semana vas a estudiar?', d.momentos, { placeholder: 'Ej.: martes y jueves mientras llega la sub-15; domingo en la noche' })}
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d); };
  form.addEventListener('input', () => {
    Object.assign(d, leerCampos(form));
    ['dias', 'minutos', 'enfoque'].forEach(n => { const r = form.querySelector(`input[name="${n}"]:checked`); if (r) d[n] = r.value; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  });
  montarCopiar(el, ctx);
  pintar();
}
