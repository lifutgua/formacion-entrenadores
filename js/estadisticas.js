/**
 * Estadísticas del panel de seguimiento. Funciones puras: reciben los datos del panel
 * ({ usuarios, progreso, eventos }) y devuelven números y listas listos para mostrar.
 */
import { INDUCCION, LECCIONES } from '../contenido/catalogo.js';

const DIA = 864e5;
const t = iso => { const n = new Date(iso).getTime(); return isNaN(n) ? 0 : n; };
const prom = xs => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
export const mediana = xs => {
  if (!xs.length) return null;
  const s = xs.slice().sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/** Solo entrenadores (rol usuario) que cumplen los filtros; progreso y eventos de esos entrenadores. */
export function filtrar(datos, f = {}) {
  const usuarios = datos.usuarios.filter(u => u.rol === 'usuario'
    && (!f.club || u.club === f.club)
    && (!f.municipio || u.municipio === f.municipio)
    && (!f.categoria || (u.categorias || []).includes(f.categoria))
    && (!f.estado || u.estado === f.estado));
  const ids = new Set(usuarios.map(u => u.id));
  return {
    usuarios,
    progreso: datos.progreso.filter(p => ids.has(p.userId)),
    eventos: datos.eventos.filter(e => ids.has(e.userId))
  };
}

/** Valores distintos de un campo, para llenar los filtros. */
export function opciones(usuarios, campo) {
  const s = new Set();
  usuarios.filter(u => u.rol === 'usuario').forEach(u => {
    const v = u[campo];
    (Array.isArray(v) ? v : [v]).forEach(x => { if (x) s.add(x); });
  });
  return [...s].sort((a, b) => a.localeCompare(b, 'es'));
}

const aciertos = p => p.respuestas && p.respuestas.length ? p.respuestas.filter(r => r[1]).length / p.respuestas.length : null;
const retoCumplido = p => Array.isArray(p.reto) && p.reto.length > 0 && p.reto.every(Boolean);

/** Último momento de actividad de cada usuario (eventos o último acceso). */
function ultimaActividad(d) {
  const m = {};
  d.usuarios.forEach(u => { m[u.id] = t(u.ultimoAcceso); });
  d.eventos.forEach(e => { const x = t(e.fecha); if (x > (m[e.userId] || 0)) m[e.userId] = x; });
  return m;
}

export function kpis(d, ahora = Date.now()) {
  const ult = ultimaActividad(d);
  const n = d.usuarios.length;
  const activos = dias => d.usuarios.filter(u => ult[u.id] >= ahora - dias * DIA).length;
  const porUsuario = agruparProgreso(d.progreso);
  const indCompleta = d.usuarios.filter(u => INDUCCION.every(id => porUsuario[u.id] && porUsuario[u.id][id] && porUsuario[u.id][id].estado === 'completada')).length;
  const conAlgo = d.usuarios.filter(u => porUsuario[u.id]).length;
  const completadas = d.progreso.filter(p => p.estado === 'completada');
  const acs = completadas.map(aciertos).filter(x => x !== null);
  const segundosPorUsuario = d.usuarios.map(u => d.progreso.filter(p => p.userId === u.id).reduce((s, p) => s + (p.segundos || 0), 0)).filter(s => s > 0);
  return {
    usuarios: n,
    nuevos30: d.usuarios.filter(u => t(u.creado) >= ahora - 30 * DIA).length,
    activos7: activos(7),
    activos30: activos(30),
    empezaron: conAlgo,
    induccionCompleta: indCompleta,
    pctInduccion: n ? Math.round(indCompleta / n * 100) : 0,
    leccionesCompletadas: completadas.length,
    promedioAciertos: acs.length ? Math.round(prom(acs) * 100) : null,
    minutosMediana: segundosPorUsuario.length ? Math.round(mediana(segundosPorUsuario) / 60) : null,
    retos: d.progreso.filter(retoCumplido).length
  };
}

export function agruparProgreso(progreso) {
  const m = {};
  progreso.forEach(p => { (m[p.userId] = m[p.userId] || {})[p.leccionId] = p; });
  return m;
}

/** Lunes 00:00 (hora local) de la semana de una fecha. */
function lunes(ms) {
  const d = new Date(ms); d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.getTime();
}

/** Últimas n semanas: entrenadores activos (con algún evento) y cuentas nuevas por semana. */
export function semanas(d, n = 12, ahora = Date.now()) {
  const fin = lunes(ahora);
  const lista = [];
  for (let i = n - 1; i >= 0; i--) lista.push({ inicio: fin - i * 7 * DIA, activos: new Set(), nuevos: 0 });
  const idx = ms => { const l = lunes(ms); return lista.findIndex(s => s.inicio === l); };
  d.eventos.forEach(e => { const i = idx(t(e.fecha)); if (i >= 0) lista[i].activos.add(e.userId); });
  d.usuarios.forEach(u => { const i = idx(t(u.creado)); if (i >= 0) lista[i].nuevos++; });
  return lista.map(s => ({ inicio: s.inicio, activos: s.activos.size, nuevos: s.nuevos }));
}

/** Embudo de la inducción: cuántos entrenadores llegan a completar cada lección. */
export function embudo(d) {
  const por = agruparProgreso(d.progreso);
  const pasos = [{ etiqueta: 'Cuentas creadas', valor: d.usuarios.length }];
  INDUCCION.forEach((id, i) => {
    const valor = d.usuarios.filter(u => INDUCCION.slice(0, i + 1).every(x => por[u.id] && por[u.id][x] && por[u.id][x].estado === 'completada')).length;
    pasos.push({ etiqueta: `Hasta ${id}`, valor });
  });
  return pasos;
}

/** Indicadores por lección. */
export function porLeccion(d) {
  return LECCIONES.map(l => {
    const ps = d.progreso.filter(p => p.leccionId === l.id);
    const comp = ps.filter(p => p.estado === 'completada');
    const acs = comp.map(aciertos).filter(x => x !== null);
    const mins = comp.map(p => (p.segundos || 0) / 60).filter(x => x > 0);
    return {
      id: l.id,
      titulo: l.titulo,
      minutosPrevistos: l.minutos,
      iniciaron: ps.length,
      completaron: comp.length,
      tasa: ps.length ? Math.round(comp.length / ps.length * 100) : null,
      aciertos: acs.length ? Math.round(prom(acs) * 100) : null,
      minutosMediana: mins.length ? Math.round(mediana(mins)) : null,
      repitieron: comp.filter(p => (p.intentos || 0) > 1).length,
      retos: ps.filter(retoCumplido).length,
      productos: ps.filter(p => p.tieneDatos).length
    };
  });
}

/**
 * Preguntas con más errores. quizzes: { leccionId: [{q, o}] } (del contenido de cada lección).
 * Usa el último intento de cada entrenador.
 */
export function preguntasDificiles(d, quizzes) {
  const lista = [];
  Object.entries(quizzes).forEach(([id, preguntas]) => {
    preguntas.forEach((pr, i) => {
      let total = 0, mal = 0;
      const elegidas = {};
      d.progreso.forEach(p => {
        if (p.leccionId !== id || !p.respuestas || !p.respuestas[i]) return;
        total++;
        if (!p.respuestas[i][1]) { mal++; elegidas[p.respuestas[i][0]] = (elegidas[p.respuestas[i][0]] || 0) + 1; }
      });
      const top = Object.entries(elegidas).sort((a, b) => b[1] - a[1])[0];
      lista.push({
        leccionId: id, n: i + 1, pregunta: pr.q, total, mal,
        pct: total ? Math.round(mal / total * 100) : 0,
        distractor: top ? { texto: pr.o[top[0]] ? pr.o[top[0]][0] : '', veces: top[1] } : null
      });
    });
  });
  return lista.filter(x => x.total > 0).sort((a, b) => b.pct - a.pct || b.total - a.total);
}

/** Matriz 7×24 de eventos por día de la semana (0 = lunes) y hora local. */
export function actividadHoraria(d) {
  const m = Array.from({ length: 7 }, () => Array(24).fill(0));
  d.eventos.forEach(e => {
    const x = new Date(e.fecha);
    if (isNaN(x)) return;
    m[(x.getDay() + 6) % 7][x.getHours()]++;
  });
  return m;
}

/** Conteo de entrenadores por un campo (categorias cuenta cada categoría marcada). */
export function distribucion(usuarios, campo, max = 10) {
  const c = {};
  usuarios.forEach(u => {
    const v = u[campo];
    (Array.isArray(v) ? v : [v || 'Sin dato']).forEach(x => { c[x] = (c[x] || 0) + 1; });
  });
  let lista = Object.entries(c).map(([etiqueta, valor]) => ({ etiqueta, valor }));
  if (campo === 'categorias') {
    const orden = ['Sub-7', 'Sub-9', 'Sub-11', 'Sub-13', 'Sub-15', 'Sub-17'];
    return lista.sort((a, b) => orden.indexOf(a.etiqueta) - orden.indexOf(b.etiqueta));
  }
  lista.sort((a, b) => b.valor - a.valor || a.etiqueta.localeCompare(b.etiqueta, 'es'));
  if (lista.length > max) {
    const resto = lista.slice(max - 1).reduce((s, x) => s + x.valor, 0);
    lista = lista.slice(0, max - 1).concat([{ etiqueta: 'Otros', valor: resto }]);
  }
  return lista;
}

/** Una fila por entrenador con su resumen de avance. */
export function filasEntrenadores(d) {
  const por = agruparProgreso(d.progreso);
  const ult = ultimaActividad(d);
  return d.usuarios.map(u => {
    const ps = Object.values(por[u.id] || {});
    const comp = ps.filter(p => p.estado === 'completada');
    const acs = comp.map(aciertos).filter(x => x !== null);
    const ind = INDUCCION.filter(id => por[u.id] && por[u.id][id] && por[u.id][id].estado === 'completada').length;
    return {
      id: u.id, nombre: u.nombre, usuario: u.usuario, club: u.club, municipio: u.municipio,
      categorias: (u.categorias || []).join(', '), estado: u.estado, creado: u.creado,
      completadas: comp.length,
      induccion: ind,
      pctInduccion: Math.round(ind / INDUCCION.length * 100),
      aciertos: acs.length ? Math.round(prom(acs) * 100) : null,
      minutos: Math.round(ps.reduce((s, p) => s + (p.segundos || 0), 0) / 60),
      retos: ps.filter(retoCumplido).length,
      ultima: ult[u.id] ? new Date(ult[u.id]).toISOString() : ''
    };
  });
}

/** Convierte filas a CSV (separado por punto y coma, como lo abre Excel en español). */
export function aCSV(filas, columnas) {
  const c = v => {
    const s = String(v ?? '');
    const seguro = /^[=+\-@]/.test(s) ? "'" + s : s;
    return /[";\n]/.test(seguro) ? '"' + seguro.replace(/"/g, '""') + '"' : seguro;
  };
  return [columnas.map(x => c(x[1])).join(';')].concat(filas.map(f => columnas.map(x => c(f[x[0]])).join(';'))).join('\r\n');
}
