/**
 * Motor de lecciones: arma cualquier lección a partir de su archivo en contenido/lecciones/<ID>.js
 * con el formato de 5 momentos y guarda el avance (tiempo, herramienta, quiz y reto).
 *
 * Estructura del archivo de una lección (ver contenido/lecciones/I1.js):
 *   { id, lead, momentos: {situacion, clave, herramienta, comprueba},
 *     situacion: { titulo, nota, parrafos[], cita?, pregunta: {titulo, texto} },
 *     ideas: [{ titulo, html }],                 ← html de confianza escrito en el repositorio
 *     herramienta: { tipo, titulo, intro, ...configuración de js/herramientas/<tipo>.js },
 *     quiz: [{ q, o: [[texto, correcta, explicación]] }],
 *     reto: { titulo, texto, tareas[] },
 *     producto, siguiente }
 */
import { sesion } from '../sesion.js';
import { prog, guardar, guardarDatos, evento } from '../estado.js';
import { esc, aviso } from '../ui.js';
import { encabezado, montarEncabezado } from '../componentes/encabezado.js';
import { pizarraLeccion } from '../componentes/ilustraciones.js';
import { montarQuiz } from '../componentes/quiz.js';
import { montarReto } from '../componentes/reto.js';
import { leccionPorId, siguienteLeccion, INDUCCION, induccionCompleta, leccionesDeCapitulo } from '../../contenido/catalogo.js';
import { todoProgreso } from '../estado.js';

export async function render(el, { id }, consulta) {
  const info = leccionPorId(id);
  if (!info) {
    el.innerHTML = `${encabezado('/inicio')}<main class="band"><div class="wrap narrow"><h2>Esta lección no existe o todavía no está publicada.</h2><a class="btn" href="#/inicio">Volver al inicio</a></div></main>`;
    montarEncabezado(el);
    return;
  }
  const usuario = sesion.usuario();
  // Los bloques temáticos se abren al terminar la inducción (coordinación y administración pueden verlos siempre).
  if (!INDUCCION.includes(id) && usuario.rol === 'usuario' && !induccionCompleta(todoProgreso())) {
    const falta = INDUCCION.find(x => !(prog(x) && prog(x).estado === 'completada'));
    el.innerHTML = `${encabezado('/inicio')}<main class="band"><div class="wrap narrow" style="display:grid;gap:14px">
      <span class="tag">${esc(info.bloque.nombre)}</span>
      <h2>Primero termina la inducción</h2>
      <p>Esta lección se abre cuando completes las 4 lecciones de la inducción. Te falta empezar o terminar la <b>${esc(falta)}</b>.</p>
      <div class="row"><a class="btn gold" href="#/leccion/${falta}">Ir a la ${esc(falta)}</a><a class="btn ghost" href="#/inicio">Volver al inicio</a></div>
    </div></main>`;
    montarEncabezado(el);
    return;
  }
  const L = (await import(`../../contenido/lecciones/${id}.js`)).default;
  let p = prog(id);
  if (!p) {
    try { p = await guardar(id, {}); } catch (e) { aviso('No se pudo registrar el inicio de la lección: ' + e.message, 'error'); }
  }
  evento('abrir_leccion', id);

  const sig = siguienteLeccion(id);
  const m = L.momentos || {};
  el.innerHTML = `${encabezado('/inicio')}
  <div class="leccion">
    <header class="band hero"><div class="wrap">
      <div>
        <div class="crumb">${miga(info)}</div>
        <h1>${esc(info.titulo)}</h1>
        <p class="lead">${esc(L.lead)}</p>
        <div class="meta-chips">
          <span class="hchip gold">≈ ${info.minutos} minutos</span>
          <span class="hchip">Te llevas: ${esc(info.producto)}</span>
          <span class="hchip">Reto para esta semana</span>
        </div>
      </div>
      ${L.ilustracion || pizarraLeccion(id)}
    </div></header>

    <nav class="steps" aria-label="Momentos de la lección"><div class="scroll">
      <button type="button" data-ir="situacion">La situación <small>${m.situacion || 1} min</small></button>
      <button type="button" data-ir="clave">Lo clave <small>${m.clave || 5} min</small></button>
      <button type="button" data-ir="herramienta">La herramienta <small>${m.herramienta || 2} min</small></button>
      <button type="button" data-ir="comprueba">Comprueba <small>${m.comprueba || 2} min</small></button>
      <button type="button" data-ir="reto">Reto de la semana</button>
    </div></nav>

    <main>
      <section id="situacion" class="band"><div class="wrap">
        <span class="tag">La situación</span>
        <h2>${esc(L.situacion.titulo)}</h2>
        <p class="case">${esc(L.situacion.nota)}</p>
        <div class="story">
          <div>
            ${L.situacion.parrafos.map(t => `<p>${esc(t)}</p>`).join('')}
            ${L.situacion.cita ? `<p class="say">${esc(L.situacion.cita)}</p>` : ''}
            ${(L.situacion.despues || []).map(t => `<p>${esc(t)}</p>`).join('')}
          </div>
          <div class="q"><h3>${esc(L.situacion.pregunta.titulo)}</h3><p>${esc(L.situacion.pregunta.texto)}</p></div>
        </div>
      </div></section>

      <section id="clave" class="band"><div class="wrap">
        <span class="tag">Lo clave</span>
        <h2>${esc(L.tituloClave || 'Lo que necesitas saber')}</h2>
        ${L.ideas.map((x, i) => `<div class="idea">
          <div><div class="n">Idea ${i + 1}</div><h3>${esc(x.titulo)}</h3></div>
          <div>${x.html}</div>
        </div>`).join('')}
      </div></section>

      <section id="herramienta" class="band"><div class="wrap">
        <span class="tag">La herramienta</span>
        <h2>${esc(L.herramienta.titulo)}</h2>
        <p class="sub" style="margin-top:10px">${esc(L.herramienta.intro)}</p>
        <div id="herr"></div>
      </div></section>

      <section id="comprueba" class="band"><div class="wrap narrow">
        <span class="tag">Comprueba</span>
        <h2>Tres preguntas rápidas</h2>
        <p class="sub" style="margin-top:10px">Al terminar el quiz, la lección queda completada.</p>
        <div id="quiz"></div>
      </div></section>

      <section id="reto" class="band reto"><div class="wrap">
        <span class="tag">Reto de la semana</span>
        <h2>${esc(L.reto.titulo)}</h2>
        <p style="margin-top:14px;max-width:44em">${esc(L.reto.texto)}</p>
        <ul class="checks" id="retoLista"></ul>
        <div class="fin">
          <div><b>Producto de esta lección</b><span>${esc(info.producto)}. Lo encuentras siempre en tu inicio, en "Mis productos".</span></div>
          <div id="siguiente"></div>
        </div>
      </div></section>
    </main>
  </div>`;
  montarEncabezado(el);

  el.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => {
    el.querySelector('#' + b.dataset.ir).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));

  // Marca en la barra de momentos la sección que se está leyendo (útil sobre todo en el celular).
  const botonesPaso = [...el.querySelectorAll('[data-ir]')];
  const observador = 'IntersectionObserver' in window ? new IntersectionObserver(entradas => {
    entradas.filter(x => x.isIntersecting).forEach(x => {
      botonesPaso.forEach(b => {
        const activo = b.dataset.ir === x.target.id;
        b.classList.toggle('activo', activo);
        if (activo) {
          b.setAttribute('aria-current', 'step');
          const barra = b.parentElement;
          barra.scrollTo({ left: b.offsetLeft - (barra.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
        } else b.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-35% 0px -60% 0px' }) : null;
  if (observador) botonesPaso.forEach(b => observador.observe(el.querySelector('#' + b.dataset.ir)));

  // Siguiente paso
  const pintarSiguiente = () => {
    const actual = prog(id);
    const hecha = actual && actual.estado === 'completada';
    const caja = el.querySelector('#siguiente');
    const finInduccion = !sig && INDUCCION.includes(id);
    const finBloque = !sig && !finInduccion;
    caja.innerHTML = sig
      ? `<b>Siguiente lección</b><span>${esc(sig.id)} · ${esc(sig.titulo)}</span><a class="btn gold" href="#/leccion/${sig.id}">${hecha ? 'Ir a la siguiente' : 'Ver la siguiente'}</a>`
      : `<b>${finInduccion ? 'Fin de la inducción' : finBloque ? 'Por ahora, fin del bloque' : 'Fin del bloque'}</b><span>${hecha ? (finInduccion ? 'Completaste la inducción. Ya se abrieron los bloques temáticos en tu inicio.' : finBloque ? 'Completaste la última lección publicada. Pronto se abren nuevos capítulos.' : 'Completaste la última lección. ¡Bien hecho!') : 'Termina el quiz para completar esta lección.'}</span><a class="btn gold" href="#/inicio">Volver al inicio</a>`;
  };
  pintarSiguiente();

  // Herramienta
  const caja = el.querySelector('#herr');
  const nota = () => { const g = caja.querySelector('.guardado'); if (g) g.textContent = 'Guardado ✓'; };
  try {
    const herr = await import(`../herramientas/${L.herramienta.tipo}.js`);
    herr.montar(caja, {
      config: L.herramienta,
      datos: (prog(id) && prog(id).datos) || {},
      usuario,
      guardar: datos => {
        const g = caja.querySelector('.guardado');
        if (g) g.textContent = 'Guardando…';
        guardarDatos(id, datos, nota);
      },
      evento: (tipo, detalle) => evento(tipo, id, detalle)
    });
  } catch (e) {
    console.error(e);
    caja.innerHTML = `<p class="error">No se pudo cargar la herramienta (${esc(e.message)}).</p>`;
  }

  // Quiz
  montarQuiz(el.querySelector('#quiz'), L.quiz, prog(id), {
    alTerminar: async respuestas => {
      const puntaje = respuestas.filter(r => r[1]).length;
      try {
        await guardar(id, { quiz: { respuestas, puntaje }, segundos: tomarSegundos() });
        aviso('Lección completada.', 'ok');
        pintarSiguiente();
      } catch (e) { aviso('No se pudo guardar el quiz: ' + e.message, 'error'); }
    },
    alRepetir: () => evento('quiz_repetido', id)
  });

  // Reto
  montarReto(el.querySelector('#retoLista'), L.reto.tareas, prog(id) && prog(id).reto, marcadas => {
    guardar(id, { reto: marcadas }).catch(e => aviso('No se pudo guardar el reto: ' + e.message, 'error'));
  });

  // Tiempo activo en la lección (solo cuenta con la pestaña visible)
  let segundos = 0;
  const tomarSegundos = () => { const s = segundos; segundos = 0; return s; };
  const reloj = setInterval(() => { if (!document.hidden) segundos++; }, 1000);
  const envio = setInterval(() => {
    if (segundos >= 60) guardar(id, { segundos: tomarSegundos() }).catch(() => {});
  }, 60000);
  const alOcultar = () => { if (document.hidden && segundos >= 5) guardar(id, { segundos: tomarSegundos() }).catch(() => {}); };
  document.addEventListener('visibilitychange', alOcultar);

  if (consulta === 'herramienta') {
    setTimeout(() => el.querySelector('#herramienta').scrollIntoView({ block: 'start' }), 50);
  }

  return () => {
    if (observador) observador.disconnect();
    clearInterval(reloj);
    clearInterval(envio);
    document.removeEventListener('visibilitychange', alOcultar);
    if (segundos >= 5) guardar(id, { segundos: tomarSegundos() }).catch(() => {});
  };
}

/** Miga de pan: bloque, y en los bloques temáticos también el capítulo y la posición dentro de él. */
function miga(info) {
  const b = info.bloque;
  if (!info.cap) return `<a href="#/inicio">${esc(b.nombre)}</a> · <b>Lección ${info.indice + 1} de ${b.lecciones.length}</b>`;
  const delCap = leccionesDeCapitulo(b, info.cap);
  const pos = delCap.findIndex(l => l.id === info.id) + 1;
  return `<a href="#/inicio">${esc(b.nombre)}</a> · ${esc(b.letra + info.cap)}. ${esc(b.capitulos[info.cap - 1])} · <b>Lección ${pos} de ${delCap.length}</b>`;
}
