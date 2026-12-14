/** Panel de seguimiento: uso de la plataforma y avance de los entrenadores, en general y por persona. */
import { llamar } from '../api.js';
import { esc, fecha, hace, descargar } from '../ui.js';
import { encabezado, montarEncabezado } from '../componentes/encabezado.js';
import { columnas, barras, mapaCalor, activarTooltips } from '../componentes/graficos.js';
import * as E from '../estadisticas.js';
import { INDUCCION, LECCIONES } from '../../contenido/catalogo.js';

const PESTANAS = [['resumen', 'Resumen'], ['entrenadores', 'Entrenadores'], ['lecciones', 'Lecciones'], ['uso', 'Uso de la plataforma']];
// Lo que se elige en el panel se recuerda mientras la pestaña del navegador esté abierta.
const recuerdo = { pestana: 'resumen', filtros: {}, buscar: '', orden: ['ultima', -1] };

export async function render(el) {
  el.innerHTML = `${encabezado('/seguimiento')}<main class="band"><div class="wrap"><p class="cargando">Cargando datos del panel…</p></div></main>`;
  montarEncabezado(el);
  const [datos, quizzes] = await Promise.all([
    llamar('panel'),
    Promise.all(LECCIONES.map(l => import(`../../contenido/lecciones/${l.id}.js`).then(m => [l.id, m.default.quiz]))).then(Object.fromEntries)
  ]);

  el.querySelector('main').innerHTML = `<div class="wrap">
    <div class="panel-cab">
      <div><h1>Panel de seguimiento</h1>
        <p class="sub" style="margin:6px 0 0">Datos actualizados al ${fecha(new Date().toISOString(), true)}. Solo cuenta a los entrenadores (no a las cuentas de seguimiento ni de administración).</p></div>
      <button type="button" class="ghost chico" data-recargar>Actualizar datos</button>
    </div>
    <div class="filtros">
      ${filtro('club', 'Club', E.opciones(datos.usuarios, 'club'))}
      ${filtro('municipio', 'Municipio', E.opciones(datos.usuarios, 'municipio'))}
      ${filtro('categoria', 'Categoría', E.opciones(datos.usuarios, 'categorias'))}
      ${filtro('estado', 'Estado de la cuenta', ['activo', 'inactivo'])}
      <button type="button" class="ghost chico" data-limpiar>Quitar filtros</button>
    </div>
    <div class="pestanas" role="tablist">${PESTANAS.map(([k, t]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${recuerdo.pestana === k}">${t}</button>`).join('')}</div>
    <div id="contenido"></div>
  </div>`;

  const main = el.querySelector('main');
  const cont = el.querySelector('#contenido');
  const quitarTooltips = activarTooltips(main);
  main.querySelectorAll('.filtros select').forEach(s => { s.value = recuerdo.filtros[s.name] || ''; });

  function pintar() {
    const d = E.filtrar(datos, recuerdo.filtros);
    const vistas = { resumen, entrenadores, lecciones, uso };
    cont.innerHTML = vistas[recuerdo.pestana](d, quizzes);
    if (recuerdo.pestana === 'entrenadores') montarTabla(cont, d);
  }

  main.addEventListener('change', e => {
    if (e.target.matches('.filtros select')) { recuerdo.filtros[e.target.name] = e.target.value; pintar(); }
  });
  main.addEventListener('click', e => {
    const tab = e.target.closest('[data-tab]');
    if (tab) {
      recuerdo.pestana = tab.dataset.tab;
      main.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b === tab));
      pintar();
    }
    if (e.target.closest('[data-limpiar]')) {
      recuerdo.filtros = {};
      main.querySelectorAll('.filtros select').forEach(s => { s.value = ''; });
      pintar();
    }
    if (e.target.closest('[data-recargar]')) render(el);
  });
  pintar();
  return quitarTooltips;
}

function filtro(nombre, etiqueta, valores) {
  return `<label>${etiqueta}<select name="${nombre}"><option value="">Todos</option>${valores.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join('')}</select></label>`;
}

const kpi = (valor, texto, extra = '') => `<div class="kpi"><b>${valor}</b><span>${texto}</span>${extra ? `<small>${extra}</small>` : ''}</div>`;
const caja = (titulo, sub, cuerpo) => `<section class="caja"><h3>${titulo}</h3>${sub ? `<p class="sub">${sub}</p>` : ''}${cuerpo}</section>`;
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const corta = ms => { const d = new Date(ms); return `${d.getDate()} ${MESES[d.getMonth()]}`; };

function resumen(d) {
  const k = E.kpis(d);
  if (!k.usuarios) return '<p class="vacio">No hay entrenadores que cumplan estos filtros.</p>';
  const sem = E.semanas(d, 12);
  const emb = E.embudo(d);
  return `<div class="kpis">
      ${kpi(k.usuarios, 'entrenadores registrados', `${k.nuevos30} en los últimos 30 días`)}
      ${kpi(k.activos7, 'activos en los últimos 7 días', `${pct(k.activos7, k.usuarios)}% del total`)}
      ${kpi(k.activos30, 'activos en los últimos 30 días', `${pct(k.activos30, k.usuarios)}% del total`)}
      ${kpi(k.pctInduccion + '%', 'terminaron la inducción', `${k.induccionCompleta} de ${k.usuarios}`)}
      ${kpi(k.promedioAciertos === null ? '—' : k.promedioAciertos + '%', 'de aciertos en los quizzes', 'último intento de cada lección')}
      ${kpi(k.minutosMediana === null ? '—' : k.minutosMediana + ' min', 'de estudio por entrenador', 'mediana, entre quienes empezaron')}
      ${kpi(k.retos, 'retos de la semana cumplidos', `${k.leccionesCompletadas} lecciones completadas`)}
    </div>
    <div class="rejilla">
      ${caja('Entrenadores activos por semana', 'Entrenadores con al menos una acción en la plataforma (abrir una lección, responder un quiz, guardar una herramienta…). Últimas 12 semanas.',
        columnas(sem.map(s => ({ etiqueta: corta(s.inicio), valor: s.activos, tt: `Semana del ${corta(s.inicio)}: ${s.activos} entrenadores activos` })), { titulo: 'Entrenadores activos por semana', unidad: 'entrenadores', cadaEtiqueta: 2 }))}
      ${caja('Cuentas nuevas por semana', 'Entrenadores que se registraron cada semana. Últimas 12 semanas.',
        columnas(sem.map(s => ({ etiqueta: corta(s.inicio), valor: s.nuevos, tt: `Semana del ${corta(s.inicio)}: ${s.nuevos} cuentas nuevas` })), { titulo: 'Cuentas nuevas por semana', unidad: 'cuentas', cadaEtiqueta: 2 }))}
      ${caja('Embudo de la inducción', 'Cuántos entrenadores completaron la inducción hasta cada lección, en orden. La caída más grande muestra dónde se quedan.',
        barras(emb.map(p => ({ etiqueta: p.etiqueta, valor: p.valor, texto: `${p.valor} · ${pct(p.valor, emb[0].valor)}%`, tt: `${p.etiqueta}: ${p.valor} entrenadores (${pct(p.valor, emb[0].valor)}% de las cuentas)` })), { titulo: 'Embudo de la inducción', max: emb[0].valor, unidad: 'entrenadores' }))}
      ${caja('Entrenadores por categoría', 'Un entrenador puede tener varias categorías.',
        barras(E.distribucion(d.usuarios, 'categorias'), { titulo: 'Entrenadores por categoría', unidad: 'entrenadores' }))}
    </div>`;
}

const COLUMNAS = [
  ['nombre', 'Entrenador'], ['club', 'Club'], ['municipio', 'Municipio'], ['categorias', 'Categorías'],
  ['pctInduccion', 'Inducción'], ['aciertos', 'Aciertos'], ['minutos', 'Minutos'], ['retos', 'Retos'], ['ultima', 'Última actividad']
];

function entrenadores() {
  return `<div class="filtros" style="justify-content:space-between">
      <label style="flex:1;max-width:420px">Buscar por nombre, usuario o club<input type="search" id="buscar" value="${esc(recuerdo.buscar)}" placeholder="Escribe para buscar"></label>
      <label class="solo-movil">Ordenar por<select id="ordenMovil">
        <option value="ultima,-1">Actividad más reciente</option><option value="nombre,1">Nombre (A-Z)</option>
        <option value="pctInduccion,-1">Más avance en la inducción</option><option value="pctInduccion,1">Menos avance en la inducción</option>
        <option value="aciertos,-1">Más aciertos</option><option value="minutos,-1">Más minutos de estudio</option><option value="club,1">Club (A-Z)</option>
      </select></label>
      <button type="button" class="ghost chico" data-csv>Descargar CSV</button>
    </div>
    <p class="sub" id="cuenta" style="margin:10px 0 0"></p>
    <div class="tabla-wrap"><table class="tabla tarjetas">
      <thead><tr>${COLUMNAS.map(([k, t]) => `<th class="${['pctInduccion', 'aciertos', 'minutos', 'retos'].includes(k) ? 'n' : ''}"><button type="button" data-orden="${k}">${t}<span aria-hidden="true">${recuerdo.orden[0] === k ? (recuerdo.orden[1] > 0 ? '▲' : '▼') : ''}</span></button></th>`).join('')}</tr></thead>
      <tbody id="filas"></tbody>
    </table></div>`;
}

function montarTabla(cont, d) {
  const todas = E.filasEntrenadores(d);
  const tbody = cont.querySelector('#filas');
  const buscar = cont.querySelector('#buscar');
  const visibles = () => {
    const q = recuerdo.buscar.trim().toLowerCase();
    const [k, dir] = recuerdo.orden;
    return todas
      .filter(f => !q || [f.nombre, f.usuario, f.club, f.municipio].some(x => String(x || '').toLowerCase().includes(q)))
      .sort((a, b) => {
        const x = a[k] ?? -1, y = b[k] ?? -1;
        return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'es')) * dir;
      });
  };
  const pintar = () => {
    const fs = visibles();
    cont.querySelector('#cuenta').textContent = `${fs.length} de ${todas.length} entrenadores. Haz clic en un nombre para ver su avance completo.`;
    tbody.innerHTML = fs.length ? fs.map(f => `<tr>
      <td data-titulo><a href="#/seguimiento/usuario/${encodeURIComponent(f.id)}">${esc(f.nombre)}</a><br><span class="note">${esc(f.usuario)}${f.estado !== 'activo' ? ' · <span class="etq inactivo">inactivo</span>' : ''}</span></td>
      <td data-label="Club">${esc(f.club)}</td><td data-label="Municipio">${esc(f.municipio)}</td><td data-label="Categorías">${esc(f.categorias)}</td>
      <td data-label="Inducción" class="n"><span class="mini-prog"><i style="width:${f.pctInduccion}%"></i></span>${f.induccion}/${INDUCCION.length}</td>
      <td data-label="Aciertos" class="n">${f.aciertos === null ? '—' : f.aciertos + '%'}</td>
      <td data-label="Minutos" class="n">${f.minutos}</td><td data-label="Retos" class="n">${f.retos}</td>
      <td data-label="Última actividad">${f.ultima ? hace(f.ultima) : 'nunca'}</td>
    </tr>`).join('') : `<tr><td colspan="${COLUMNAS.length}" class="vacio">Ningún entrenador coincide con la búsqueda.</td></tr>`;
  };
  buscar.addEventListener('input', () => { recuerdo.buscar = buscar.value; pintar(); });
  const ordenMovil = cont.querySelector('#ordenMovil');
  ordenMovil.value = recuerdo.orden.join(',');
  ordenMovil.addEventListener('change', () => {
    const [k, dir] = ordenMovil.value.split(',');
    recuerdo.orden = [k, Number(dir)];
    pintar();
  });
  cont.querySelectorAll('[data-orden]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.orden;
    recuerdo.orden = [k, recuerdo.orden[0] === k ? -recuerdo.orden[1] : (['nombre', 'club', 'municipio', 'categorias'].includes(k) ? 1 : -1)];
    cont.querySelectorAll('[data-orden] span').forEach(s => { s.textContent = ''; });
    b.querySelector('span').textContent = recuerdo.orden[1] > 0 ? '▲' : '▼';
    pintar();
  }));
  cont.querySelector('[data-csv]').addEventListener('click', () => {
    const cols = [['nombre', 'Nombre'], ['usuario', 'Usuario'], ['club', 'Club'], ['municipio', 'Municipio'], ['categorias', 'Categorías'], ['estado', 'Estado'],
      ['creado', 'Registro'], ['induccion', 'Lecciones de inducción completadas'], ['completadas', 'Lecciones completadas'], ['aciertos', 'Aciertos (%)'],
      ['minutos', 'Minutos de estudio'], ['retos', 'Retos cumplidos'], ['ultima', 'Última actividad']];
    descargar(`entrenadores-${new Date().toISOString().slice(0, 10)}.csv`, E.aCSV(visibles(), cols));
  });
  pintar();
}

function lecciones(d, quizzes) {
  const filas = E.porLeccion(d);
  const dificiles = E.preguntasDificiles(d, quizzes).slice(0, 6);
  return `<div class="tabla-wrap" style="margin-top:20px"><table class="tabla tarjetas">
      <thead><tr><th>Lección</th><th class="n">Empezaron</th><th class="n">Completaron</th><th class="n">Tasa</th><th class="n">Aciertos</th><th class="n">Minutos (mediana)</th><th class="n">Repitieron el quiz</th><th class="n">Retos cumplidos</th><th class="n">Con producto</th></tr></thead>
      <tbody>${filas.map(f => `<tr>
        <td data-titulo><b>${f.id}</b> · ${esc(f.titulo)}</td>
        <td data-label="Empezaron" class="n">${f.iniciaron}</td><td data-label="Completaron" class="n">${f.completaron}</td>
        <td data-label="Tasa" class="n">${f.tasa === null ? '—' : f.tasa + '%'}</td>
        <td data-label="Aciertos" class="n">${f.aciertos === null ? '—' : f.aciertos + '%'}</td>
        <td data-label="Minutos (mediana)" class="n">${f.minutosMediana === null ? '—' : f.minutosMediana + ' de ' + f.minutosPrevistos}</td>
        <td data-label="Repitieron el quiz" class="n">${f.repitieron}</td><td data-label="Retos cumplidos" class="n">${f.retos}</td><td data-label="Con producto" class="n">${f.productos}</td>
      </tr>`).join('')}</tbody>
    </table></div>
    <p class="note" style="margin-top:8px">Tasa: de quienes abrieron la lección, cuántos terminaron el quiz. Minutos: tiempo con la lección abierta y visible, comparado con la duración prevista.</p>
    <div class="rejilla">
      ${caja('Aciertos por lección', 'Porcentaje de respuestas correctas en el último intento de cada entrenador.',
        barras(filas.filter(f => f.aciertos !== null).map(f => ({ etiqueta: `${f.id} · ${f.titulo}`, valor: f.aciertos, texto: f.aciertos + '%' })), { titulo: 'Aciertos por lección', max: 100, unidad: '% de aciertos' }))}
      ${caja('Tasa de finalización por lección', 'De quienes abrieron la lección, cuántos la completaron.',
        barras(filas.filter(f => f.tasa !== null).map(f => ({ etiqueta: `${f.id} · ${f.titulo}`, valor: f.tasa, texto: f.tasa + '%' })), { titulo: 'Tasa de finalización por lección', max: 100, unidad: '% que completó' }))}
    </div>
    <section class="caja" style="margin-top:16px"><h3>Preguntas con más errores</h3>
      <p class="sub">Sirve para detectar ideas que la lección no está dejando claras, o preguntas que hay que reescribir.</p>
      ${dificiles.length ? `<div class="tabla-wrap"><table class="tabla tarjetas">
        <thead><tr><th>Pregunta</th><th class="n">Fallaron</th><th>Respuesta incorrecta más elegida</th></tr></thead>
        <tbody>${dificiles.map(q => `<tr><td data-titulo><b>${q.leccionId} · P${q.n}</b> ${esc(q.pregunta)}</td>
          <td data-label="Fallaron" class="n">${q.pct}% <span class="note">(${q.mal} de ${q.total})</span></td>
          <td data-label="Respuesta incorrecta más elegida">${q.distractor ? esc(q.distractor.texto) + ` <span class="note">(${q.distractor.veces})</span>` : '—'}</td></tr>`).join('')}</tbody>
      </table></div>` : '<p class="vacio">Todavía no hay quizzes respondidos.</p>'}
    </section>`;
}

function uso(d) {
  const dias = E.actividadHoraria(d);
  return `<div class="rejilla">
      ${caja('¿Cuándo estudian?', 'Acciones en la plataforma por día de la semana y hora del día (hora local de este navegador). Ayuda a escoger cuándo enviar recordatorios.',
        mapaCalor(dias, { titulo: 'Actividad por día y hora' }))}
      ${caja('Actividad por día de la semana', '',
        columnas(['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((x, i) => ({ etiqueta: x, valor: dias[i].reduce((a, b) => a + b, 0) })), { titulo: 'Actividad por día de la semana', unidad: 'acciones' }))}
      ${caja('Entrenadores por municipio', '', barras(E.distribucion(d.usuarios, 'municipio'), { titulo: 'Entrenadores por municipio', unidad: 'entrenadores' }))}
      ${caja('Entrenadores por club', '', barras(E.distribucion(d.usuarios, 'club'), { titulo: 'Entrenadores por club', unidad: 'entrenadores' }))}
    </div>`;
}
