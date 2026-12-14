/** Dashboard del entrenador: su avance, sus lecciones, sus productos y los bloques del programa. */
import { sesion } from '../sesion.js';
import { todoProgreso } from '../estado.js';
import { esc, duracion, pct, barra, primerNombre, fecha } from '../ui.js';
import { encabezado, montarEncabezado } from '../componentes/encabezado.js';
import { BLOQUES, INDUCCION, TEMATICOS, induccionCompleta, leccionesDeCapitulo } from '../../contenido/catalogo.js';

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
  // Los bloques temáticos se abren al terminar la inducción (coordinación y administración los ven siempre).
  const abierto = terminada || u.rol !== 'usuario';
  const disponibles = TEMATICOS.filter(b => b.disponible && b.lecciones.length);
  const hecha = l => progreso[l.id] && progreso[l.id].estado === 'completada';
  // Siguiente lección sugerida en los bloques temáticos: la primera sin completar.
  const sigTematica = disponibles.flatMap(b => b.lecciones).find(l => !hecha(l));

  // Herramientas de cada lección a la que tiene acceso, para saber qué productos están listos.
  const accesibles = ind.lecciones.concat(abierto ? disponibles.flatMap(b => b.lecciones) : []);
  const modulos = await Promise.all(accesibles.map(async l => {
    try {
      const L = (await import(`../../contenido/lecciones/${l.id}.js`)).default;
      const h = await import(`../herramientas/${L.herramienta.tipo}.js`);
      return { l, h, conf: L.herramienta };
    } catch (e) { return { l, h: null, conf: null }; }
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
        ${!terminada || !disponibles.length ? `
          <span>Inducción obligatoria</span>
          <div class="cifra">${hechasInd} de ${INDUCCION.length}</div>
          ${barra(pct(hechasInd, INDUCCION.length))}
          ${terminada
            ? '<p>Terminaste la inducción. Los bloques temáticos se abrirán pronto.</p>'
            : `<p>Siguiente: <b>${esc(siguiente.id)} · ${esc(siguiente.titulo)}</b> (${siguiente.minutos} min)</p>
               <a class="btn gold" href="#/leccion/${siguiente.id}">${progreso[siguiente.id] ? 'Continuar' : 'Empezar'} lección</a>`}`
        : (() => {
          const todas = disponibles.flatMap(b => b.lecciones);
          const n = todas.filter(hecha).length;
          return `<span>Inducción completa · ${disponibles.map(b => esc(b.nombre)).join(', ')}</span>
          <div class="cifra">${n} de ${todas.length}</div>
          ${barra(pct(n, todas.length))}
          ${sigTematica
            ? `<p>Siguiente: <b>${esc(sigTematica.id)} · ${esc(sigTematica.titulo)}</b> (${sigTematica.minutos} min)</p>
               <a class="btn gold" href="#/leccion/${sigTematica.id}">${progreso[sigTematica.id] ? 'Continuar' : 'Empezar'} lección</a>`
            : '<p>Completaste todas las lecciones publicadas. Pronto se abren nuevos capítulos.</p>'}`;
        })()}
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

    ${disponibles.map(b => bloqueTematico(b)).join('')}

    <section class="band" style="padding-top:0"><div class="wrap">
      <div class="seccion-titulo"><h2>Mis productos</h2><span class="sub">Lo que construyes en cada lección para tu club</span></div>
      <div class="productos">
        ${modulos.map(({ l, h, conf }) => {
          const p = progreso[l.id];
          const listo = h && h.listo ? h.listo((p && p.datos) || {}, conf) : false;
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
      <div class="seccion-titulo"><h2>Los tres bloques</h2><span class="sub">${abierto ? 'Avanzan en paralelo: elige el que quieras' : 'Se abren al terminar la inducción'}</span></div>
      <div class="bloques">
        ${TEMATICOS.map(b => `<div class="bloque ${b.disponible && abierto ? '' : 'bloqueado'}">
          <span class="chip ${b.disponible ? 'ok' : ''}" style="justify-self:start">${b.disponible ? `Disponible · ${b.lecciones.length} lecciones` : 'Próximamente'}</span>
          <h3>${b.disponible && abierto ? `<a href="#/inicio" data-ir-bloque="${b.id}">${esc(b.nombre)}</a>` : esc(b.nombre)}</h3>
          <p class="sub" style="margin:0">${esc(b.descripcion)}</p>
          <ul>${b.capitulos.slice(0, 4).map(c => `<li>${esc(c)}</li>`).join('')}<li>y ${b.capitulos.length - 4} capítulos más</li></ul>
        </div>`).join('')}
      </div>
    </div></section>
  </main>`;
  montarEncabezado(el);
  el.querySelectorAll('[data-ir-bloque]').forEach(a => a.addEventListener('click', ev => {
    ev.preventDefault();
    const destino = el.querySelector('#bloque-' + a.dataset.irBloque);
    if (destino) destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));

  /** Sección de un bloque temático: sus capítulos publicados con sus lecciones y los que vienen. */
  function bloqueTematico(b) {
    const caps = b.capitulos.map((nombre, i) => ({ n: i + 1, nombre, lecciones: leccionesDeCapitulo(b, i + 1) }));
    const publicados = caps.filter(c => c.lecciones.length);
    const proximos = caps.filter(c => !c.lecciones.length);
    const minutos = b.lecciones.reduce((s, l) => s + l.minutos, 0);
    return `<section class="band bloque-tematico" id="bloque-${b.id}" style="padding-top:0"><div class="wrap">
      <div class="seccion-titulo"><h2>${esc(b.nombre)}</h2><span class="sub">${b.lecciones.filter(hecha).length} de ${b.lecciones.length} lecciones · ${minutos} minutos en total</span></div>
      <p class="sub" style="margin-top:8px">${esc(b.descripcion)}</p>
      ${abierto ? '' : '<p class="aviso-bloqueo">Termina las 4 lecciones de la inducción para abrir este bloque.</p>'}
      ${publicados.map(c => `<div class="capitulo">
        <h3><span>${b.letra}${c.n}</span>${esc(c.nombre)}</h3>
        <ol class="lista-lecciones">
          ${c.lecciones.map(l => {
            const e = estadoLeccion(l);
            return `<li class="${abierto ? '' : 'bloqueada'}">
              <span class="k cod ${e.hecha ? 'hecha' : ''}">${esc(l.id)}</span>
              <div><h3>${esc(l.titulo)}</h3><div class="meta">${abierto ? e.chip : '<span class="chip">Bloqueada</span>'}<span>${l.minutos} min</span><span>Te llevas: ${esc(l.producto)}</span></div></div>
              ${abierto ? `<a class="btn ${e.hecha ? 'ghost' : ''}" href="#/leccion/${l.id}">${e.boton}</a>` : ''}
            </li>`;
          }).join('')}
        </ol>
      </div>`).join('')}
      ${proximos.length ? `<details class="proximos"><summary>Próximos capítulos (${proximos.length})</summary>
        <ul>${proximos.map(c => `<li><b>${b.letra}${c.n}</b> ${esc(c.nombre)}</li>`).join('')}</ul></details>` : ''}
    </div></section>`;
  }
}
