/**
 * Cuentas, contraseñas y sesiones.
 * - Las contraseñas se guardan como hash SHA-256 iterado con sal por usuario y un "pepper"
 *   secreto guardado en las propiedades del script. Nunca se guarda la contraseña.
 * - Los tokens de sesión se guardan también como hash: si alguien ve la hoja, no puede usarlos.
 * - Tras 5 intentos fallidos, el usuario queda bloqueado 15 minutos.
 */

const ROLES = ['usuario', 'seguimiento', 'admin'];
const CATEGORIAS = ['Sub-7', 'Sub-9', 'Sub-11', 'Sub-13', 'Sub-15', 'Sub-17'];
// Los 15 municipios del departamento de La Guajira (igual que CONFIG.MUNICIPIOS en js/config.js).
const MUNICIPIOS = ['Albania', 'Barrancas', 'Dibulla', 'Distracción', 'El Molino', 'Fonseca', 'Hatonuevo', 'La Jagua del Pilar',
  'Maicao', 'Manaure', 'Riohacha', 'San Juan del Cesar', 'Uribia', 'Urumita', 'Villanueva'];

/** Mayúsculas en español (conserva tildes y ñ) y sin espacios repetidos. */
function mayus(s) {
  return String(s || '').replace(/\s+/g, ' ').trim().toLocaleUpperCase('es-CO');
}

/** Devuelve el nombre oficial del municipio, o '' si no está en la lista. */
function municipioOficial(m) {
  const buscado = String(m || '').trim().toLowerCase();
  return MUNICIPIOS.filter(function (x) { return x.toLowerCase() === buscado; })[0] || '';
}
const DIAS_SESION = 7;
const ITERACIONES_HASH = 1000;

/* ---------- utilidades ---------- */

function hex(bytes) {
  return bytes.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
}

function sha256(texto) {
  return hex(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, texto, Utilities.Charset.UTF_8));
}

function hashClave(clave, sal) {
  const pepper = prop('PEPPER') || '';
  let h = sal + clave + pepper;
  for (let i = 0; i < ITERACIONES_HASH; i++) h = sha256(h + sal);
  return h;
}

function nuevoId() {
  return Utilities.getUuid();
}

function normUsuario(u) {
  return String(u || '').trim().toLowerCase();
}

function validarClave(clave) {
  if (typeof clave !== 'string' || clave.length < 8) throw new ErrorApi('La contraseña debe tener al menos 8 caracteres.');
  if (clave.length > 100) throw new ErrorApi('La contraseña es demasiado larga.');
}

/** Datos del usuario que se pueden enviar al navegador (sin hash ni sal). */
function publico(u) {
  return {
    id: u.id,
    usuario: u.usuario,
    nombre: u.nombre,
    club: u.club,
    municipio: u.municipio,
    categorias: json(u.categorias, []),
    rol: u.rol,
    estado: u.estado,
    creado: u.creado,
    ultimoAcceso: u.ultimoAcceso
  };
}

function buscarUsuarioPorId(id) {
  return leerTodo(HOJAS.USUARIOS).filter(function (u) { return u.id === id; })[0] || null;
}

/** Valida los datos de una cuenta nueva. Devuelve los datos limpios. */
function validarDatosCuenta(req, opciones) {
  opciones = opciones || {};
  const usuario = normUsuario(req.usuario);
  if (!/^[a-z0-9._-]{3,30}$/.test(usuario)) {
    throw new ErrorApi('El usuario debe tener entre 3 y 30 caracteres: letras sin tildes, números, punto, guion o guion bajo.');
  }
  validarClave(req.clave);
  if (req.clave !== req.clave2) throw new ErrorApi('Las contraseñas no coinciden.');
  // Nombres y apellidos llegan por separado; se guardan juntos y en mayúsculas.
  let nombre;
  if (req.nombres !== undefined || req.apellidos !== undefined) {
    const nombres = mayus(texto(req.nombres, 40, 'Nombres'));
    const apellidos = mayus(texto(req.apellidos, 40, 'Apellidos'));
    if (nombres.length < 2) throw new ErrorApi('Escribe tus nombres.');
    if (apellidos.length < 2) throw new ErrorApi('Escribe tus apellidos.');
    nombre = nombres + ' ' + apellidos;
  } else {
    nombre = mayus(texto(req.nombre, 80, 'Nombre completo'));
    if (nombre.length < 3) throw new ErrorApi('Escribe tu nombre completo.');
  }
  const club = mayus(texto(req.club, 80, 'Club'));
  const municipio = municipioOficial(req.municipio);
  if (!opciones.sinClub && !club) throw new ErrorApi('Escribe el nombre de tu club.');
  if (!opciones.sinClub && !municipio) throw new ErrorApi('Escoge tu municipio de la lista de municipios de La Guajira.');
  const categorias = (Array.isArray(req.categorias) ? req.categorias : [])
    .filter(function (c, i, arr) { return CATEGORIAS.indexOf(c) >= 0 && arr.indexOf(c) === i; });
  if (!opciones.sinCategorias && !categorias.length) throw new ErrorApi('Selecciona al menos una categoría.');
  return { usuario: usuario, clave: req.clave, nombre: nombre, club: club, municipio: municipio, categorias: categorias };
}

/** Crea la cuenta en la hoja. Debe llamarse dentro de conBloqueo. */
function crearCuenta(d, rol, consentimiento, ultimoAcceso) {
  const existe = leerTodo(HOJAS.USUARIOS).some(function (u) { return u.usuario === d.usuario; });
  if (existe) throw new ErrorApi('Ese usuario ya existe. Elige otro.');
  const sal = nuevoId();
  const u = {
    id: nuevoId(),
    usuario: d.usuario,
    hash: hashClave(d.clave, sal),
    sal: sal,
    nombre: d.nombre,
    club: d.club,
    municipio: d.municipio,
    categorias: JSON.stringify(d.categorias),
    rol: rol,
    estado: 'activo',
    consentimiento: consentimiento,
    creado: ahora(),
    ultimoAcceso: ultimoAcceso || ''
  };
  agregar(HOJAS.USUARIOS, u);
  return u;
}

/* ---------- sesiones ---------- */

function crearSesion(userId) {
  const token = nuevoId().replace(/-/g, '') + nuevoId().replace(/-/g, '');
  agregar(HOJAS.SESIONES, {
    token: sha256(token),
    userId: userId,
    creada: ahora(),
    expira: new Date(Date.now() + DIAS_SESION * 864e5).toISOString()
  });
  return token;
}

/** Devuelve el usuario dueño del token, o lanza un error 401. */
function validarSesion(token) {
  if (!token) throw new ErrorApi('Tu sesión terminó. Vuelve a entrar.', 401);
  const h = sha256(String(token));
  const cache = CacheService.getScriptCache();
  let userId = cache.get('ses_' + h);
  if (!userId) {
    const s = leerTodo(HOJAS.SESIONES).filter(function (x) { return x.token === h; })[0];
    if (!s || new Date(s.expira).getTime() < Date.now()) throw new ErrorApi('Tu sesión terminó. Vuelve a entrar.', 401);
    userId = s.userId;
    cache.put('ses_' + h, userId, 600);
  }
  const u = buscarUsuarioPorId(userId);
  if (!u) throw new ErrorApi('Tu sesión terminó. Vuelve a entrar.', 401);
  if (u.estado !== 'activo') throw new ErrorApi('Tu cuenta está desactivada. Habla con el administrador.', 403);
  u._tokenHash = h;
  return u;
}

/** Borra las sesiones vencidas (o todas las de un usuario si se indica userId). Debe llamarse dentro de conBloqueo. */
function limpiarSesiones(userId) {
  const h = hoja(HOJAS.SESIONES);
  const filas = leerTodo(HOJAS.SESIONES);
  const cache = CacheService.getScriptCache();
  for (let i = filas.length - 1; i >= 0; i--) {
    const s = filas[i];
    if ((userId && s.userId === userId) || new Date(s.expira).getTime() < Date.now()) {
      h.deleteRow(s._fila);
      cache.remove('ses_' + s.token);
    }
  }
}

/* ---------- acciones ---------- */

function registrar(req) {
  const d = validarDatosCuenta(req);
  if (req.consentimiento !== true) {
    throw new ErrorApi('Debes autorizar el tratamiento de tus datos para crear la cuenta.');
  }
  return conBloqueo(function () {
    const u = crearCuenta(d, 'usuario', ahora(), ahora());
    registrarEventoInterno(u.id, 'registro', '', '');
    return { token: crearSesion(u.id), usuario: publico(u), progreso: [] };
  });
}

function entrar(req) {
  const usuario = normUsuario(req.usuario);
  const clave = String(req.clave || '');
  const cache = CacheService.getScriptCache();
  const clave_cache = 'fallos_' + usuario;
  const fallos = num(cache.get(clave_cache));
  if (fallos >= 5) throw new ErrorApi('Demasiados intentos fallidos. Espera 15 minutos e intenta de nuevo.', 429);

  const u = leerTodo(HOJAS.USUARIOS).filter(function (x) { return x.usuario === usuario; })[0];
  const valido = u ? hashClave(clave, u.sal) === u.hash : (hashClave(clave, 'sin-usuario'), false);
  if (!valido) {
    cache.put(clave_cache, String(fallos + 1), 900);
    throw new ErrorApi('Usuario o contraseña incorrectos.', 401);
  }
  if (u.estado !== 'activo') throw new ErrorApi('Tu cuenta está desactivada. Habla con el administrador.', 403);
  cache.remove(clave_cache);

  return conBloqueo(function () {
    u.ultimoAcceso = ahora();
    actualizarFila(HOJAS.USUARIOS, u._fila, u);
    limpiarSesiones();
    registrarEventoInterno(u.id, 'entrada', '', '');
    return { token: crearSesion(u.id), usuario: publico(u), progreso: progresoDe(u.id) };
  });
}

function salir(req, u) {
  conBloqueo(function () {
    const h = hoja(HOJAS.SESIONES);
    const s = leerTodo(HOJAS.SESIONES).filter(function (x) { return x.token === u._tokenHash; })[0];
    if (s) h.deleteRow(s._fila);
    CacheService.getScriptCache().remove('ses_' + u._tokenHash);
  });
  return {};
}

function yo(req, u) {
  return { usuario: publico(u), progreso: progresoDe(u.id) };
}

function cambiarClave(req, u) {
  if (hashClave(String(req.actual || ''), u.sal) !== u.hash) throw new ErrorApi('La contraseña actual no es correcta.');
  validarClave(req.nueva);
  if (req.nueva !== req.nueva2) throw new ErrorApi('Las contraseñas nuevas no coinciden.');
  return conBloqueo(function () {
    u.sal = nuevoId();
    u.hash = hashClave(req.nueva, u.sal);
    actualizarFila(HOJAS.USUARIOS, u._fila, u);
    registrarEventoInterno(u.id, 'cambio_clave', '', '');
    return {};
  });
}
