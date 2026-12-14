/**
 * MODO DEMO: imita el backend de Google Apps Script guardando todo en el localStorage de este navegador.
 * Se usa solo cuando CONFIG.API_URL está vacío. Responde las mismas acciones y con el mismo formato
 * que apps-script/Main.gs, así las pantallas funcionan igual con o sin backend.
 *
 * Trae cuentas de prueba (contraseña demo1234): admin, seguimiento y entrenador,
 * más entrenadores de ejemplo con avance simulado para ver el panel con datos.
 * Para empezar de cero: localStorage.removeItem('pf_demo_db') y recargar.
 */
import { INDUCCION } from '../contenido/catalogo.js';
import { CONFIG } from './config.js';

const CLAVE_DB = 'pf_demo_db';
const CATEGORIAS = ['Sub-7', 'Sub-9', 'Sub-11', 'Sub-13', 'Sub-15', 'Sub-17'];
const DIA = 864e5;
const mayus = s => String(s || '').replace(/\s+/g, ' ').trim().toLocaleUpperCase('es-CO');
const municipioOficial = m => CONFIG.MUNICIPIOS.find(x => x.toLowerCase() === String(m || '').trim().toLowerCase()) || '';

class ErrorApi extends Error { constructor(m, codigo = 400) { super(m); this.codigo = codigo; } }

const ahora = () => new Date().toISOString();
const nuevoId = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));

async function sha256(texto) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
const hashClave = (clave, sal) => sha256(sal + '|' + clave + '|demo');

/* ---------- base de datos en localStorage ---------- */

let db = null;
function cargar() {
  if (db) return db;
  try { db = JSON.parse(localStorage.getItem(CLAVE_DB) || 'null'); } catch (e) { db = null; }
  return db;
}
function guardarDb() { localStorage.setItem(CLAVE_DB, JSON.stringify(db)); }

const publico = u => ({ id: u.id, usuario: u.usuario, nombre: u.nombre, club: u.club, municipio: u.municipio, categorias: u.categorias, rol: u.rol, estado: u.estado, creado: u.creado, ultimoAcceso: u.ultimoAcceso });
const progresoDe = id => db.progreso.filter(p => p.userId === id).map(p => { const c = Object.assign({}, p); delete c.userId; return c; });
const evento = (userId, tipo, leccionId = '', detalle = '', fecha = ahora()) => db.eventos.push({ fecha, userId, tipo, leccionId, detalle });

/* ---------- datos de ejemplo ---------- */

// Generador pseudoaleatorio con semilla, para que los datos de ejemplo sean siempre los mismos.
function azar(semilla) {
  let s = semilla;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}

const EJEMPLOS = [
  ['CARLOS ANDRÉS RÍOS PUSHAINA', 'CLUB DEPORTIVO LOS WAYUU', 'Riohacha', ['Sub-13', 'Sub-15']],
  ['LUISA FERNANDA GÓMEZ ARREGOCÉS', 'ESCUELA DE FÚTBOL SEMILLAS DEL SOL', 'Maicao', ['Sub-9', 'Sub-11']],
  ['JHON JAIRO PÉREZ BRITO', 'CLUB DEPORTIVO LOS WAYUU', 'Riohacha', ['Sub-17']],
  ['ANDRÉS FELIPE MOSQUERA DAZA', 'ATLÉTICO CARDONAL', 'Uribia', ['Sub-11', 'Sub-13']],
  ['DIANA MARCELA RESTREPO MAESTRE', 'ESCUELA DE FÚTBOL SEMILLAS DEL SOL', 'Maicao', ['Sub-7', 'Sub-9']],
  ['WILMER ALEXIS CÓRDOBA EPIAYÚ', 'REAL SAN JUAN FORMATIVO', 'San Juan del Cesar', ['Sub-15', 'Sub-17']],
  ['SEBASTIÁN HENAO IGUARÁN', 'ATLÉTICO CARDONAL', 'Uribia', ['Sub-13']],
  ['YEISON PALACIOS URIANA', 'CLUB DEPORTIVO LOS WAYUU', 'Riohacha', ['Sub-9', 'Sub-11']],
  ['MARÍA CAMILA OSPINA FUENTES', 'REAL SAN JUAN FORMATIVO', 'San Juan del Cesar', ['Sub-11']],
  ['JUAN DAVID CARDONA BERMÚDEZ', 'CLUB ESTRELLAS DEL CERREJÓN', 'Barrancas', ['Sub-13', 'Sub-15']],
  ['ÓSCAR IVÁN ZAPATA MENDOZA', 'CLUB ESTRELLAS DEL CERREJÓN', 'Barrancas', ['Sub-17']],
  ['PAULA ANDREA MONTOYA CUELLO', 'ATLÉTICO CARDONAL', 'Uribia', ['Sub-7']],
  ['HERNÁN DARÍO VALENCIA OÑATE', 'ESCUELA DE FÚTBOL SEMILLAS DEL SOL', 'Fonseca', ['Sub-15']],
  ['KEVIN STEVEN ARANGO SOLANO', 'REAL SAN JUAN FORMATIVO', 'Villanueva', ['Sub-9', 'Sub-13']]
];

const DATOS_EJEMPLO = {
  I1: (u, r) => ({ dias: String(2 + Math.floor(r() * 3)), minutos: '10', enfoque: ['equilibrado', 'deportivo', 'administrativo'][Math.floor(r() * 3)], momentos: 'Martes y jueves mientras llega la otra categoría' }),
  I2: (u, r, fecha) => ({ marcados: Array.from({ length: 12 }, (_, i) => i), nombre: u.nombre, club: u.club, firmado: r() < 0.85 ? fecha : '' }),
  I3: (u, r) => ({ club: u.club, municipio: u.municipio, responsable: r() < 0.6 ? 'Presidente del club' : '', telResponsable: r() < 0.6 ? '300 000 0000' : '', telComisaria: r() < 0.5 ? '604 000 0000' : '' }),
  I4: (u, r) => ({ escenario: 'Cancha del barrio', direccion: r() < 0.7 ? 'Calle 00 # 00-00' : '', llama: 'Asistente técnico', centro: r() < 0.6 ? 'Centro de salud del barrio' : '', botiquin: [0, 1, 2, 4].filter(() => r() < 0.8) })
};

async function sembrar() {
  db = { usuarios: [], sesiones: {}, progreso: [], eventos: [], fallos: {} };
  const r = azar(20261213);
  const hoy = Date.now();
  const quizzes = {};
  const retos = {};
  for (const id of INDUCCION) {
    const L = (await import(`../contenido/lecciones/${id}.js`)).default;
    quizzes[id] = L.quiz;
    retos[id] = L.reto.tareas.length;
  }
  const iso = ms => new Date(ms).toISOString();
  const crear = async (usuario, nombre, rol, club = '', municipio = '', categorias = [], creado = hoy - 80 * DIA) => {
    const sal = nuevoId();
    const u = { id: nuevoId(), usuario, hash: await hashClave('demo1234', sal), sal, nombre, club, municipio, categorias, rol, estado: 'activo', consentimiento: iso(creado), creado: iso(creado), ultimoAcceso: '' };
    db.usuarios.push(u);
    evento(u.id, 'registro', '', '', iso(creado));
    return u;
  };

  await crear('admin', 'ADMINISTRADOR DE LA PLATAFORMA', 'admin');
  await crear('seguimiento', 'COORDINACIÓN DE FORMACIÓN', 'seguimiento');
  await crear('entrenador', 'ENTRENADOR DE PRUEBA', 'usuario', 'CLUB DE PRUEBA', 'Riohacha', ['Sub-11', 'Sub-13'], hoy - 2 * DIA);

  // Entrenadores de ejemplo: cada uno avanza más o menos en la inducción.
  for (let k = 0; k < EJEMPLOS.length; k++) {
    const [nombre, club, municipio, cats] = EJEMPLOS[k];
    const usuario = nombre.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(' ').filter((_, i, a) => i === 0 || i === a.length - 1).join('.');
    const creado = hoy - Math.floor(5 + r() * 70) * DIA - Math.floor(r() * 12) * 36e5;
    const u = await crear(usuario, nombre, 'usuario', club, municipio, cats, creado);
    const hasta = Math.min(4, Math.floor(r() * 5.6));     // lecciones completadas
    const dejaEnCurso = hasta < 4 && r() < 0.5;
    let t = creado + Math.floor(r() * 3) * DIA;
    const hora = 18 + Math.floor(r() * 5);                 // la mayoría estudia en la noche
    for (let i = 0; i < hasta + (dejaEnCurso ? 1 : 0); i++) {
      const id = INDUCCION[i];
      t += Math.floor(r() * 6) * DIA;
      if (t > hoy - 36e5) t = hoy - Math.floor(r() * 20) * 36e5;
      const d = new Date(t); d.setHours(r() < 0.75 ? hora : 6 + Math.floor(r() * 12), Math.floor(r() * 60));
      const inicio = d.getTime();
      const completa = i < hasta;
      const respuestas = completa ? quizzes[id].map(q => {
        const buena = q.o.findIndex(o => o[1]);
        if (r() < 0.78) return [buena, 1];
        const malas = q.o.map((_, j) => j).filter(j => j !== buena);
        return [malas[Math.floor(r() * malas.length)], 0];
      }) : [];
      const intentos = completa ? (r() < 0.2 ? 2 : 1) : 0;
      const nRetos = retos[id];
      const reto = completa ? Array.from({ length: nRetos }, () => r() < 0.6) : [];
      const segundos = Math.round((completa ? 7 + r() * 9 : 2 + r() * 5) * 60);
      const fin = inicio + segundos * 1000;
      const puntaje = respuestas.filter(x => x[1]).length;
      db.progreso.push({
        userId: u.id, leccionId: id, estado: completa ? 'completada' : 'en_curso',
        puntaje: completa ? puntaje : null, mejorPuntaje: completa ? puntaje : null, intentos,
        respuestas, reto, datos: r() < 0.85 ? DATOS_EJEMPLO[id](u, r, iso(fin)) : {}, segundos,
        iniciada: iso(inicio), completada: completa ? iso(fin) : '', actualizada: iso(fin)
      });
      evento(u.id, 'entrada', '', '', iso(inicio - 6e4));
      evento(u.id, 'inicio_leccion', id, '', iso(inicio));
      evento(u.id, 'abrir_leccion', id, '', iso(inicio));
      if (completa) {
        if (intentos > 1) evento(u.id, 'quiz_repetido', id, '', iso(fin - 6e4));
        evento(u.id, 'quiz_terminado', id, JSON.stringify({ puntaje, total: respuestas.length, intento: intentos }), iso(fin));
        evento(u.id, 'leccion_completada', id, JSON.stringify({ puntaje, total: respuestas.length }), iso(fin));
        if (reto.every(Boolean)) evento(u.id, 'reto_completado', id, '', iso(fin + 2 * DIA));
        if (r() < 0.4) evento(u.id, 'herramienta_copiada', id, '', iso(fin - 3e4));
      }
      u.ultimoAcceso = iso(inicio - 6e4);
    }
    if (k === 6) u.estado = 'inactivo';
  }
  db.eventos.sort((a, b) => a.fecha.localeCompare(b.fecha));
  guardarDb();
}

/* ---------- sesiones ---------- */

async function crearSesion(userId) {
  const token = nuevoId().replace(/-/g, '') + nuevoId().replace(/-/g, '');
  db.sesiones[await sha256(token)] = { userId, expira: Date.now() + 7 * DIA };
  return token;
}

async function validarSesion(token) {
  if (!token) throw new ErrorApi('Tu sesión terminó. Vuelve a entrar.', 401);
  const h = await sha256(token);
  const s = db.sesiones[h];
  if (!s || s.expira < Date.now()) throw new ErrorApi('Tu sesión terminó. Vuelve a entrar.', 401);
  const u = db.usuarios.find(x => x.id === s.userId);
  if (!u) throw new ErrorApi('Tu sesión terminó. Vuelve a entrar.', 401);
  if (u.estado !== 'activo') throw new ErrorApi('Tu cuenta está desactivada. Habla con el administrador.', 403);
  u._h = h;
  return u;
}

const cerrarSesionesDe = id => Object.keys(db.sesiones).forEach(h => { if (db.sesiones[h].userId === id) delete db.sesiones[h]; });

/* ---------- validación (igual que Auth.gs) ---------- */

function validarClave(c) {
  if (typeof c !== 'string' || c.length < 8) throw new ErrorApi('La contraseña debe tener al menos 8 caracteres.');
  if (c.length > 100) throw new ErrorApi('La contraseña es demasiado larga.');
}
const texto = (v, max) => String(v ?? '').trim().replace(/^[=+@]+/, '').slice(0, max);

function validarDatosCuenta(req, { sinClub = false, sinCategorias = false } = {}) {
  const usuario = String(req.usuario || '').trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,30}$/.test(usuario)) throw new ErrorApi('El usuario debe tener entre 3 y 30 caracteres: letras sin tildes, números, punto, guion o guion bajo.');
  validarClave(req.clave);
  if (req.clave !== req.clave2) throw new ErrorApi('Las contraseñas no coinciden.');
  const d = { usuario, clave: req.clave, club: mayus(texto(req.club, 80)), municipio: municipioOficial(req.municipio) };
  if (req.nombres !== undefined || req.apellidos !== undefined) {
    const nombres = mayus(texto(req.nombres, 40)), apellidos = mayus(texto(req.apellidos, 40));
    if (nombres.length < 2) throw new ErrorApi('Escribe tus nombres.');
    if (apellidos.length < 2) throw new ErrorApi('Escribe tus apellidos.');
    d.nombre = nombres + ' ' + apellidos;
  } else {
    d.nombre = mayus(texto(req.nombre, 80));
    if (d.nombre.length < 3) throw new ErrorApi('Escribe tu nombre completo.');
  }
  if (!sinClub && !d.club) throw new ErrorApi('Escribe el nombre de tu club.');
  if (!sinClub && !d.municipio) throw new ErrorApi('Escoge tu municipio de la lista de municipios de La Guajira.');
  d.categorias = (Array.isArray(req.categorias) ? req.categorias : []).filter((c, i, a) => CATEGORIAS.includes(c) && a.indexOf(c) === i);
  if (!sinCategorias && !d.categorias.length) throw new ErrorApi('Selecciona al menos una categoría.');
  return d;
}

async function crearCuenta(d, rol, consentimiento) {
  if (db.usuarios.some(u => u.usuario === d.usuario)) throw new ErrorApi('Ese usuario ya existe. Elige otro.');
  const sal = nuevoId();
  const u = { id: nuevoId(), usuario: d.usuario, hash: await hashClave(d.clave, sal), sal, nombre: d.nombre, club: d.club, municipio: d.municipio, categorias: d.categorias, rol, estado: 'activo', consentimiento, creado: ahora(), ultimoAcceso: '' };
  db.usuarios.push(u);
  return u;
}

/* ---------- acciones ---------- */

const ACCIONES = {
  async registrar(req) {
    const d = validarDatosCuenta(req);
    if (req.consentimiento !== true) throw new ErrorApi('Debes autorizar el tratamiento de tus datos para crear la cuenta.');
    const u = await crearCuenta(d, 'usuario', ahora());
    u.ultimoAcceso = ahora();
    evento(u.id, 'registro');
    return { token: await crearSesion(u.id), usuario: publico(u), progreso: [] };
  },

  async entrar(req) {
    const usuario = String(req.usuario || '').trim().toLowerCase();
    const f = db.fallos[usuario];
    if (f && f.n >= 5 && f.hasta > Date.now()) throw new ErrorApi('Demasiados intentos fallidos. Espera 15 minutos e intenta de nuevo.', 429);
    const u = db.usuarios.find(x => x.usuario === usuario);
    const valido = u ? (await hashClave(String(req.clave || ''), u.sal)) === u.hash : false;
    if (!valido) {
      const n = (f && f.hasta > Date.now() ? f.n : 0) + 1;
      db.fallos[usuario] = { n, hasta: Date.now() + 15 * 6e4 };
      throw new ErrorApi('Usuario o contraseña incorrectos.', 401);
    }
    if (u.estado !== 'activo') throw new ErrorApi('Tu cuenta está desactivada. Habla con el administrador.', 403);
    delete db.fallos[usuario];
    u.ultimoAcceso = ahora();
    evento(u.id, 'entrada');
    return { token: await crearSesion(u.id), usuario: publico(u), progreso: progresoDe(u.id) };
  },

  async salir(req, u) { delete db.sesiones[u._h]; return {}; },
  async yo(req, u) { return { usuario: publico(u), progreso: progresoDe(u.id) }; },

  async cambiarClave(req, u) {
    if ((await hashClave(String(req.actual || ''), u.sal)) !== u.hash) throw new ErrorApi('La contraseña actual no es correcta.');
    validarClave(req.nueva);
    if (req.nueva !== req.nueva2) throw new ErrorApi('Las contraseñas nuevas no coinciden.');
    u.sal = nuevoId();
    u.hash = await hashClave(req.nueva, u.sal);
    evento(u.id, 'cambio_clave');
    return {};
  },

  async guardarProgreso(req, u) {
    const id = String(req.leccionId || '');
    if (!/^[A-Z][0-9]{1,2}(\.[0-9]{1,2})?$/.test(id)) throw new ErrorApi('Lección no válida.');
    const c = req.cambios || {};
    let p = db.progreso.find(x => x.userId === u.id && x.leccionId === id);
    if (!p) {
      p = { userId: u.id, leccionId: id, estado: 'en_curso', puntaje: null, mejorPuntaje: null, intentos: 0, respuestas: [], reto: [], datos: {}, segundos: 0, iniciada: ahora(), completada: '', actualizada: '' };
      db.progreso.push(p);
      evento(u.id, 'inicio_leccion', id);
    }
    if (c.quiz) {
      const r = c.quiz.respuestas;
      if (!Array.isArray(r) || !r.length || r.length > 20) throw new ErrorApi('Respuestas del quiz no válidas.');
      p.respuestas = r.map(x => [Math.max(0, Math.min(9, Math.round(Number(x[0]) || 0))), x[1] ? 1 : 0]);
      p.puntaje = p.respuestas.filter(x => x[1]).length;
      p.intentos++;
      p.mejorPuntaje = Math.max(p.mejorPuntaje || 0, p.puntaje);
      evento(u.id, 'quiz_terminado', id, JSON.stringify({ puntaje: p.puntaje, total: r.length, intento: p.intentos }));
      if (p.estado !== 'completada') {
        p.estado = 'completada';
        p.completada = ahora();
        evento(u.id, 'leccion_completada', id, JSON.stringify({ puntaje: p.puntaje, total: r.length }));
      }
    }
    if (Array.isArray(c.reto)) {
      const antes = p.reto.length && p.reto.every(Boolean);
      p.reto = c.reto.slice(0, 20).map(Boolean);
      if (p.reto.length && p.reto.every(Boolean) && !antes) evento(u.id, 'reto_completado', id);
    }
    if (c.datos !== undefined) {
      if (JSON.stringify(c.datos || {}).length > 20000) throw new ErrorApi('La información de la herramienta es demasiado larga.');
      p.datos = c.datos || {};
    }
    if (c.segundos) p.segundos += Math.min(3600, Math.max(0, Math.round(Number(c.segundos) || 0)));
    p.actualizada = ahora();
    const copia = Object.assign({}, p); delete copia.userId;
    return { progreso: JSON.parse(JSON.stringify(copia)) };
  },

  async evento(req, u) {
    if (!['abrir_leccion', 'quiz_repetido', 'herramienta_copiada'].includes(req.tipo)) throw new ErrorApi('Evento no válido.');
    evento(u.id, req.tipo, req.leccionId || '', texto(req.detalle, 200));
    return {};
  },

  async panel() {
    const limite = Date.now() - 365 * DIA;
    return {
      usuarios: db.usuarios.map(publico),
      progreso: db.progreso.map(p => { const c = Object.assign({}, p); c.tieneDatos = Object.keys(p.datos || {}).length > 0; delete c.datos; return c; }),
      eventos: db.eventos.filter(e => new Date(e.fecha).getTime() >= limite).map(e => ({ fecha: e.fecha, userId: e.userId, tipo: e.tipo, leccionId: e.leccionId }))
    };
  },

  async usuarioDetalle(req) {
    const u = db.usuarios.find(x => x.id === String(req.id || ''));
    if (!u) throw new ErrorApi('Usuario no encontrado.', 404);
    return { usuario: publico(u), progreso: progresoDe(u.id), eventos: db.eventos.filter(e => e.userId === u.id) };
  },

  async crearUsuario(req, admin) {
    const rol = String(req.rol || 'usuario');
    if (!['usuario', 'seguimiento', 'admin'].includes(rol)) throw new ErrorApi('Rol no válido.');
    const d = validarDatosCuenta(req, { sinClub: rol !== 'usuario', sinCategorias: rol !== 'usuario' });
    const u = await crearCuenta(d, rol, 'Creada por el administrador ' + admin.usuario + ' el ' + ahora());
    evento(admin.id, 'admin_crear_usuario', '', u.usuario + ' (' + rol + ')');
    return { usuario: publico(u) };
  },

  async actualizarUsuario(req, admin) {
    const u = db.usuarios.find(x => x.id === String(req.id || ''));
    if (!u) throw new ErrorApi('Usuario no encontrado.', 404);
    const c = req.cambios || {};
    if (u.id === admin.id && ((c.rol && c.rol !== 'admin') || (c.estado && c.estado !== 'activo'))) throw new ErrorApi('No puedes quitarte el rol de administrador ni desactivar tu propia cuenta.');
    if (c.rol !== undefined) { if (!['usuario', 'seguimiento', 'admin'].includes(c.rol)) throw new ErrorApi('Rol no válido.'); u.rol = c.rol; }
    if (c.estado !== undefined) { if (!['activo', 'inactivo'].includes(c.estado)) throw new ErrorApi('Estado no válido.'); u.estado = c.estado; }
    ['nombre', 'club'].forEach(k => { if (c[k] !== undefined) u[k] = mayus(texto(c[k], 80)); });
    if (c.municipio !== undefined) {
      if (c.municipio && !municipioOficial(c.municipio)) throw new ErrorApi('Municipio no válido.');
      u.municipio = municipioOficial(c.municipio);
    }
    if (c.categorias !== undefined) u.categorias = (c.categorias || []).filter(x => CATEGORIAS.includes(x));
    if (u.estado !== 'activo') cerrarSesionesDe(u.id);
    evento(admin.id, 'admin_actualizar_usuario', '', u.usuario);
    return { usuario: publico(u) };
  },

  async restablecerClave(req, admin) {
    validarClave(req.nueva);
    const u = db.usuarios.find(x => x.id === String(req.id || ''));
    if (!u) throw new ErrorApi('Usuario no encontrado.', 404);
    u.sal = nuevoId();
    u.hash = await hashClave(req.nueva, u.sal);
    cerrarSesionesDe(u.id);
    evento(admin.id, 'admin_restablecer_clave', '', u.usuario);
    return {};
  },

  async eliminarUsuario(req, admin) {
    const u = db.usuarios.find(x => x.id === String(req.id || ''));
    if (!u) throw new ErrorApi('Usuario no encontrado.', 404);
    if (u.id === admin.id) throw new ErrorApi('No puedes eliminar tu propia cuenta.');
    if (String(req.confirmar || '') !== u.usuario) throw new ErrorApi('Escribe el usuario exacto para confirmar.');
    cerrarSesionesDe(u.id);
    db.progreso = db.progreso.filter(p => p.userId !== u.id);
    db.eventos = db.eventos.filter(e => e.userId !== u.id);
    db.usuarios = db.usuarios.filter(x => x.id !== u.id);
    evento(admin.id, 'admin_eliminar_usuario', '', u.usuario);
    return {};
  }
};

const PUBLICAS = ['registrar', 'entrar'];
const PERMISOS = { panel: ['seguimiento', 'admin'], usuarioDetalle: ['seguimiento', 'admin'], crearUsuario: ['admin'], actualizarUsuario: ['admin'], restablecerClave: ['admin'], eliminarUsuario: ['admin'] };

export async function manejar(req) {
  await new Promise(r => setTimeout(r, 120));   // simula la espera de la red
  try {
    if (!cargar()) await sembrar();
    const fn = ACCIONES[req.accion];
    if (!fn) throw new ErrorApi('Acción desconocida.');
    let u = null;
    if (!PUBLICAS.includes(req.accion)) {
      u = await validarSesion(req.token);
      if (PERMISOS[req.accion] && !PERMISOS[req.accion].includes(u.rol)) throw new ErrorApi('No tienes permiso para esta acción.', 403);
    }
    const res = await fn(req, u);
    if (u) delete u._h;
    guardarDb();
    return Object.assign({ ok: true }, res);
  } catch (e) {
    if (db) guardarDb();
    if (!(e instanceof ErrorApi)) console.error(e);
    return { ok: false, error: e.message || 'Error inesperado.', codigo: e.codigo || 500 };
  }
}
