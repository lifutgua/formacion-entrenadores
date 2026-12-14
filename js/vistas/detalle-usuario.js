/** Detalle de un entrenador para el panel de seguimiento: avance por lección, productos e historial. */
import { llamar } from '../api.js';
import { esc, fecha, hace, duracion } from '../ui.js';
import { encabezado, montarEncabezado } from '../componentes/encabezado.js';
import { LECCIONES, INDUCCION } from '../../contenido/catalogo.js';

const EVENTOS = {
  registro: 'Creó su cuenta',
  entrada: 'Entró a la plataforma',
  inicio_leccion: 'Empezó la lección',
  abrir_leccion: 'Abrió la lección',
  quiz_terminado: 'Respondió el quiz',
  quiz_repetido: 'Repitió el quiz',
  leccion_completada: 'Completó la lección',
  reto_completado: 'Cumplió el reto de la semana',
  herramienta_copiada: 'Copió su producto',
  cambio_clave: 'Cambió su contraseña'
};

function detalleEvento(e) {
  try {
    const d = JSON.parse(e.detalle || '{}');
    if (d.puntaje !== undefined) return ` · ${d.puntaje} de ${d.total}${d.intento > 1 ? ` (intento ${d.intento})` : ''}`;
  } catch (x) { /* detalle en texto plano */ }
  return '';
}

export async function render(el, { id }) {
  el.innerHTML = `${encabezado('/seguimiento')}<main class="band"><div class="wrap"><p class="cargando">Cargando…</p></div></main>`;
  montarEncabezado(el);
  const r = await llamar('usuarioDetalle', { id: decodeURIComponent(id) });
  const u = r.usuario;
  const prog = {};
  r.progreso.forEach(p => { prog[p.leccionId] = p; });

  const lecciones = LECCIONES;
  const modulos = await Promise.all(lecciones.map(async l => {
    const L = (await import(`../../contenido/lecciones/${l.id}.js`)).default;
    const h = await import(`../herramientas/${L.herramienta.tipo}.js`);
    return { l, L, h };
  }));
  const ind = INDUCCION.filter(x => prog[x] && prog[x].estado === 'completada').length;
  const segundos = r.progreso.reduce((s, p) => s + (p.segundos || 0), 0);
  const eventos = r.eventos.slice().sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  const ultima = eventos[0] ? eventos[0].fecha : u.ultimoAcceso;

  el.querySelector('main').innerHTML = `<div class="wrap" style="display:grid;gap:22px">
    <div><a class="btn ghost chico" href="#/seguimiento">← Volver al panel</a></div>
    <div class="panel-cab">
      <div>
        <h1>${esc(u.nombre)}</h1>
        <p class="sub" style="margin:8px 0 0">${esc(u.usuario)} · ${esc(u.club || '—')} · ${esc(u.municipio || '—')} · ${esc((u.categorias || []).join(', ') || '—')}
          ${u.estado !== 'activo' ? ' · <span class="etq inactivo">cuenta inactiva</span>' : ''}</p>
        <p class="note" style="margin:4px 0 0">Registro: ${fecha(u.creado)} · Última actividad: ${hace(ultima)}</p>
      </div>
    </div>
    <div class="kpis" style="margin-top:0">
      <div class="kpi"><b>${ind} de ${INDUCCION.length}</b><span>lecciones de la inducción</span></div>
      <div class="kpi"><b>${duracion(segundos)}</b><span>de estudio</span></div>
      <div class="kpi"><b>${r.progreso.filter(p => Array.isArray(p.reto) && p.reto.length && p.reto.every(Boolean)).length}</b><span>retos cumplidos</span></div>
      <div class="kpi"><b>${eventos.length}</b><span>acciones registradas</span></div>
    </div>

    <section class="caja"><h3>Avance por lección</h3>
      <div class="tabla-wrap"><table class="tabla tarjetas">
        <thead><tr><th>Lección</th><th>Estado</th><th>Quiz (último intento)</th><th class="n">Intentos</th><th class="n">Minutos</th><th>Reto</th><th>Completada</th></tr></thead>
        <tbody>${modulos.map(({ l }) => {
          const p = prog[l.id];
          const reto = p && Array.isArray(p.reto) ? p.reto.filter(Boolean).length : 0;
          return `<tr>
            <td data-titulo><b>${l.id}</b> · ${esc(l.titulo)}</td>
            <td data-label="Estado">${!p ? '<span class="chip">Sin empezar</span>' : p.estado === 'completada' ? '<span class="chip ok">Completada</span>' : '<span class="chip curso">En curso</span>'}</td>
            <td data-label="Quiz">${p && p.respuestas && p.respuestas.length ? `<span class="respuestas">${p.respuestas.map((x, i) => `<i class="${x[1] ? '' : 'mal'}" title="Pregunta ${i + 1}: ${x[1] ? 'correcta' : 'incorrecta'}">${x[1] ? '✓' : '✗'}</i>`).join('')}</span>` : '—'}</td>
            <td data-label="Intentos" class="n">${p ? p.intentos || 0 : '—'}</td>
            <td data-label="Minutos" class="n">${p ? Math.round((p.segundos || 0) / 60) : '—'}</td>
            <td data-label="Reto">${p ? `${reto} de ${modulos.find(m => m.l.id === l.id).L.reto.tareas.length}` : '—'}</td>
            <td data-label="Completada">${p && p.completada ? fecha(p.completada) : '—'}</td>
          </tr>`;
        }).join('')}</tbody>
      </table></div>
    </section>

    <section class="caja"><h3>Productos</h3>
      <p class="sub">Lo que el entrenador construyó con las herramientas de cada lección.</p>
      ${modulos.map(({ l, L, h }) => {
        const p = prog[l.id];
        const datos = p && p.datos && Object.keys(p.datos).length ? p.datos : null;
        const listo = datos && h.listo ? h.listo(datos, L.herramienta) : false;
        return `<details><summary><b>${esc(l.producto)}</b> · ${datos ? (listo ? '<span class="chip ok">Listo</span>' : '<span class="chip curso">Incompleto</span>') : '<span class="chip">Sin empezar</span>'}</summary>
          ${datos ? `<pre class="producto-texto">${esc(h.texto(datos, u, L.herramienta))}</pre>` : ''}</details>`;
      }).join('')}
    </section>

    <section class="caja"><h3>Historial</h3>
      ${eventos.length ? `<ol class="linea-tiempo">${eventos.map(e => `<li><time datetime="${esc(e.fecha)}">${fecha(e.fecha, true)}</time>
        <span>${esc(EVENTOS[e.tipo] || e.tipo)}${e.leccionId ? ' ' + esc(e.leccionId) : ''}${esc(detalleEvento(e))}</span></li>`).join('')}</ol>` : '<p class="vacio">Sin actividad registrada.</p>'}
    </section>
  </div>`;
}
