/**
 * Plataforma formativa de entrenadores — API (punto de entrada).
 *
 * El sitio (GitHub Pages) envía peticiones POST con un cuerpo JSON:
 *   { accion: 'entrar', token: '...', ...datos }
 * y recibe { ok: true, ... } o { ok: false, error: 'mensaje', codigo: 400 }.
 *
 * Archivos del proyecto:
 *   Main.gs      → este archivo: enrutador de acciones y respuesta JSON
 *   Datos.gs     → lectura y escritura en la hoja de cálculo
 *   Auth.gs      → cuentas, contraseñas y sesiones
 *   Progreso.gs  → avance de lecciones y eventos de uso
 *   Panel.gs     → datos para el dashboard de seguimiento y gestión de usuarios (admin)
 *   Setup.gs     → configuración inicial (se ejecuta una vez desde el editor)
 */

const HOJAS = {
  USUARIOS: 'Usuarios',
  SESIONES: 'Sesiones',
  PROGRESO: 'Progreso',
  EVENTOS: 'Eventos'
};

const COLUMNAS = {
  Usuarios: ['id', 'usuario', 'hash', 'sal', 'nombre', 'club', 'municipio', 'categorias', 'rol', 'estado', 'consentimiento', 'creado', 'ultimoAcceso'],
  Sesiones: ['token', 'userId', 'creada', 'expira'],
  Progreso: ['userId', 'leccionId', 'estado', 'puntaje', 'mejorPuntaje', 'intentos', 'respuestas', 'reto', 'datos', 'segundos', 'iniciada', 'completada', 'actualizada'],
  Eventos: ['fecha', 'userId', 'tipo', 'leccionId', 'detalle']
};

/** Acciones disponibles. publica: no requiere sesión. roles: roles permitidos (si se omite, cualquier usuario con sesión). */
const ACCIONES = {
  registrar:         { fn: registrar, publica: true },
  entrar:            { fn: entrar, publica: true },
  salir:             { fn: salir },
  yo:                { fn: yo },
  cambiarClave:      { fn: cambiarClave },
  guardarProgreso:   { fn: guardarProgreso },
  evento:            { fn: registrarEvento },
  panel:             { fn: datosPanel, roles: ['seguimiento', 'admin'] },
  usuarioDetalle:    { fn: usuarioDetalle, roles: ['seguimiento', 'admin'] },
  crearUsuario:      { fn: crearUsuarioAdmin, roles: ['admin'] },
  actualizarUsuario: { fn: actualizarUsuario, roles: ['admin'] },
  restablecerClave:  { fn: restablecerClave, roles: ['admin'] },
  eliminarUsuario:   { fn: eliminarUsuario, roles: ['admin'] }
};

function doPost(e) {
  let respuesta;
  try {
    const req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const def = ACCIONES[req.accion];
    if (!def) throw new ErrorApi('Acción no válida.');
    let usuario = null;
    if (!def.publica) {
      usuario = validarSesion(req.token);
      if (def.roles && def.roles.indexOf(usuario.rol) < 0) {
        throw new ErrorApi('No tienes permiso para esta acción.', 403);
      }
    }
    respuesta = Object.assign({ ok: true }, def.fn(req, usuario) || {});
  } catch (err) {
    const conocido = err instanceof ErrorApi;
    if (!conocido) console.error(err && err.stack ? err.stack : err);
    respuesta = {
      ok: false,
      error: conocido ? err.message : 'Error interno del servidor. Intenta de nuevo en un momento.',
      codigo: conocido ? err.codigo : 500
    };
  }
  return ContentService.createTextOutput(JSON.stringify(respuesta)).setMimeType(ContentService.MimeType.JSON);
}

/** Permite comprobar desde el navegador que la implementación responde. */
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, servicio: 'Plataforma formativa de entrenadores', version: 1 }))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Error con mensaje apto para mostrar al usuario. */
class ErrorApi extends Error {
  constructor(mensaje, codigo) {
    super(mensaje);
    this.codigo = codigo || 400;
  }
}
