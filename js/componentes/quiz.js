/**
 * Quiz de una lección.
 * preguntas: [{ q, o: [[texto, esCorrecta(0|1), retroalimentacion], ...] }]
 * previo: filaProgreso (si ya respondió, se muestran sus respuestas)
 * alTerminar(respuestas): respuestas = [[opcionElegida, 1|0], ...]
 */
import { esc } from '../ui.js';

export function montarQuiz(el, preguntas, previo, { alTerminar, alRepetir }) {
  let respuestas = [];

  function dibujar(mostrarPrevio) {
    const prev = mostrarPrevio && previo && previo.respuestas && previo.respuestas.length === preguntas.length ? previo.respuestas : null;
    respuestas = prev ? prev.slice() : [];
    el.innerHTML = `<div class="quiz">${preguntas.map((x, i) => `<div class="qq">
        <h3>${i + 1}. ${esc(x.q)}</h3>
        <div class="opts">${x.o.map((o, j) => `<button type="button" data-q="${i}" data-o="${j}">${esc(o[0])}</button>`).join('')}</div>
        <p class="fb" id="fb${i}" aria-live="polite"></p>
      </div>`).join('')}</div><div id="quizFin" style="margin-top:18px"></div>`;
    if (prev) prev.forEach((r, i) => marcar(i, r[0]));
    if (prev) final(true);
  }

  function marcar(i, j) {
    const caja = el.querySelectorAll('.opts')[i];
    if (!caja) return;
    caja.querySelectorAll('button').forEach((b, k) => {
      b.disabled = true;
      if (preguntas[i].o[k][1]) b.classList.add('right');
    });
    const elegido = caja.querySelectorAll('button')[j];
    const opcion = preguntas[i].o[j];
    if (elegido && !opcion[1]) elegido.classList.add('wrong');
    el.querySelector('#fb' + i).textContent = opcion ? opcion[2] : '';
  }

  function final(soloMostrar) {
    const ok = respuestas.filter(r => r && r[1]).length;
    const total = preguntas.length;
    const fin = el.querySelector('#quizFin');
    fin.innerHTML = `<div class="resultado">
      <b>${ok} de ${total}</b>
      <span>${ok === total ? 'Muy bien. Ahora lo importante: el reto de la semana.' : 'Revisa las explicaciones de las respuestas que fallaste antes de seguir con el reto.'}</span>
      <div class="row"><button type="button" class="ghost chico" data-repetir style="background:rgba(0,0,0,.06);color:#1d2a10;border-color:rgba(0,0,0,.2)">Repetir el quiz</button></div>
    </div>`;
    fin.querySelector('[data-repetir]').addEventListener('click', () => {
      if (alRepetir) alRepetir();
      dibujar(false);
      el.querySelector('.qq').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    if (!soloMostrar) alTerminar(respuestas.slice());
  }

  el.addEventListener('click', e => {
    const b = e.target.closest('button[data-q]');
    if (!b || b.disabled) return;
    const i = +b.dataset.q, j = +b.dataset.o;
    respuestas[i] = [j, preguntas[i].o[j][1] ? 1 : 0];
    marcar(i, j);
    if (respuestas.filter(Boolean).length === preguntas.length) final(false);
  });

  dibujar(true);
}
