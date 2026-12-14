/** Dashboard del entrenador: su avance, sus lecciones, sus productos y los bloques del programa. */
import { sesion } from '../sesion.js';
import { todoProgreso } from '../estado.js';
import { esc, duracion, pct, barra, primerNombre, fecha } from '../ui.js';
import { encabezado, montarEncabezado } from '../componentes/encabezado.js';
import { BLOQUES, INDUCCION, induccionCompleta } from '../../contenido/catalogo.js';

export async function render(el) {
  const u = sesion.usuario();
  const progreso = todoProgreso();
  const ind = BLOQUES[0];
  const lecciones = Object.values(progreso);
  const completadas = lecciones.filter(p => p.estado === 'completada');
  const hechasInd = INDUCCION.filter(id => progreso[id] && progreso[id].estado === 'completada').length;
  const siguiente = ind.lecciones.find(l => !progreso[l.id] || progreso[l.id].estado !== 'completada');
  const segundos = lecciones.reduce((s, p) => s + (p.segundos || 0), 0);
  const conQuiz = completadas.filter(p => p.puntaje !== null && p.respuestas && p.respuestas.length);
  const promedio = conQuiz.length ? Math.round(conQuiz.reduce((s, p) => s + p.puntaje / p.respuestas.length, 0) / conQuiz.length * 100) : null;
  const retos = lecciones.filter(p => p.reto && p.reto.length && p.reto.every(Boolean)).length;
  const terminada = induccionCompleta(progreso);

  // Herramientas de cada lección, para saber qué productos están listos.
  const modulos = await Promise.all(ind.lecciones.map(async l => {
    try {
      const L = (await import(`../../contenido/lecciones/${l.id}.js`)).default;
      const h = await import(`../herramientas/${L.herramienta.tipo}.js`);
      return { l, h };
    } catch (e) { return { l, h: null }; }
  }));

  const estadoLeccion = l => {
    const p = progreso[l.id];
    if (!p) return { chip: '<span class="chip">Pendiente</span>', boton: 'Empezar', hecha: false };
    if (p.estado === 'completada') return { chip: `<span class="chip ok">Completada${p.respuestas && p.respuestas.length ? ` · quiz ${p.puntaje}/${p.respuestas.length}` : ''}</span>`, boton: 'Repasar', hecha: true };
    return { chip: '<span class="chip curso">En curso</span>', boton: 'Continuar', hecha: false };
  };

  el.innerHTML = `${encabezado('/inicio')}
  <main>
    <section class="band saludo"><div class="wrap">
      <div>
        <h1>Hola, ${esc(primerNombre(u.nombre))}</h1>
        ${u.rol === 'usuario' ? `<p class="perfil club-muni"><b>${esc(u.club)}</b><span><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>${esc(u.municipio)}, La Guajira</span></p>` : '<p class="perfil">Vista de lecciones como entrenador.</p>'}
      </div>
      <div class="avance">
        <span>Inducción obligatoria</span>
        <div class="cifra">${hechasInd} de ${INDUCCION.length}</div>
        ${barra(pct(hechasInd, INDUCCION.length))}
        ${terminada
          ? `<p>Terminaste la inducción. Los bloques Legal, Administrativo y Deportivo se abrirán en la siguiente fase de la plataforma.</p>`
          : `<p>Siguiente: <b>${esc(siguiente.id)} · ${esc(siguiente.titulo)}</b> (${siguiente.minutos} min)</p>
             <a class="btn gold" href="#/leccion/${siguiente.id}">${progreso[siguiente.id] ? 'Continuar' : 'Empezar'} lección</a>`}
      </div>
    </div></section>

    <section class="band"><div class="wrap">
      <div class="tiles">
        <div class="tile"><b>${completadas.length}</b><span>lecciones completadas</span></div>
        <div class="tile"><b>${duracion(segundos)}</b><span>de estudio</span></div>
        <div class="tile"><b>${promedio === null ? '—' : promedio + '%'}</b><span>de aciertos en los quizzes</span></div>
        <div class="tile"><b>${retos}</b><span>retos cumplidos</span></div>
      </div>
    </div></section>

    <section class="band" style="padding-top:0"><div class="wrap">
      <div class="seccion-titulo"><h2>Inducción</h2><span class="sub">Obligatoria · ${ind.lecciones.reduce((s, l) => s + l.minutos, 0)} minutos en total</span></div>
      <p class="sub" style="margin-top:8px">${esc(ind.descripcion)}</p>
      <ol class="lista-lecciones">
        ${ind.lecciones.map((l, i) => {
          const e = estadoLeccion(l);
          return `<li>
            <span class="k ${e.hecha ? 'hecha' : ''}">${i + 1}</span>
            <div><h3>${esc(l.titulo)}</h3><div class="meta">${e.chip}<span>${l.minutos} min</span></div></div>
            <a class="btn ${e.hecha ? 'ghost' : ''}" href="#/leccion/${l.id}">${e.boton}</a>
          </li>`;
        }).join('')}
      </ol>
    </div></section>

    <section class="band" style="padding-top:0"><div class="wrap">
      <div class="seccion-titulo"><h2>Mis productos</h2><span class="sub">Lo que construyes en cada lección para tu club</span></div>
      <div class="productos">
        ${modulos.map(({ l, h }) => {
          const p = progreso[l.id];
          const listo = h && h.listo ? h.listo((p && p.datos) || {}) : false;
          return `<div class="producto">
            <span class="chip ${listo ? 'ok' : ''}" style="justify-self:start">${listo ? 'Listo' : 'Pendiente'}</span>
            <h3>${esc(l.producto)}</h3>
            <span class="note">Lección ${l.id}${p && p.actualizada ? ' · actualizado ' + fecha(p.actualizada) : ''}</span>
            <a class="btn ghost chico" href="#/leccion/${l.id}?herramienta">${listo ? 'Ver o editar' : 'Construirlo'}</a>
          </div>`;
        }).join('')}
      </div>
    </div></section>

    <section class="band" style="padding-top:0"><div class="wrap">
      <div class="seccion-titulo"><h2>Los tres bloques</h2><span class="sub">${terminada ? 'Próximamente' : 'Se abren al terminar la inducción'}</span></div>
      <div class="bloques">
        ${BLOQUES.slice(1).map(b => `<div class="bloque bloqueado">
          <span class="chip" style="justify-self:start">${b.disponible ? 'Disponible' : 'Próximamente'}</span>
          <h3>${esc(b.nombre)}</h3>
          <p class="sub" style="margin:0">${esc(b.descripcion)}</p>
          <ul>${b.capitulos.slice(0, 4).map(c => `<li>${esc(c)}</li>`).join('')}<li>y ${b.capitulos.length - 4} capítulos más</li></ul>
        </div>`).join('')}
      </div>
    </div></section>
  </main>`;
  montarEncabezado(el);
}
