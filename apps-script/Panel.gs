/**
 * Datos para el dashboard de seguimiento (roles seguimiento y admin)
 * y gestión de usuarios (solo admin).
 */

const DIAS_EVENTOS_PANEL = 365;

/** Todo lo que necesita el dashboard. Las estadísticas se calculan en el navegador (js/estadisticas.js). */
function datosPanel() {
  const limite = Date.now() - DIAS_EVENTOS_PANEL * 864e5;
  return {
    usuarios: leerTodo(HOJAS.USUARIOS).map(publico),
    progreso: leerTodo(HOJAS.PROGRESO).map(function (p) {
      const f = filaProgreso(p);
      delete f.datos;
      f.userId = p.userId;
      f.tieneDatos = p.datos && p.datos !== '{}';
      return f;
    }),
    eventos: leerTodo(HOJAS.EVENTOS)
      .filter(function (e) { return new Date(e.fecha).getTime() >= limite; })
      .map(function (e) { return { fecha: e.fecha, userId: e.userId, tipo: e.tipo, leccionId: e.leccionId }; })
  };
}

/** Detalle de un usuario: perfil, avance (con lo que escribió en las herramientas) y su historial. */
function usuarioDetalle(req) {
  const u = buscarUsuarioPorId(String(req.id || ''));
  if (!u) throw new ErrorApi('Usuario no encontrado.', 404);
  return {
    usuario: publico(u),
    progreso: progresoDe(u.id),
    eventos: leerTodo(HOJAS.EVENTOS)
      .filter(function (e) { return e.userId === u.id; })
      .map(function (e) { return { fecha: e.fecha, tipo: e.tipo, leccionId: e.leccionId, detalle: e.detalle }; })
  };
}

/** El administrador crea una cuenta con cualquier rol (por ejemplo, la cuenta de seguimiento). */
function crearUsuarioAdmin(req, admin) {
  const rol = String(req.rol || 'usuario');
  if (ROLES.indexOf(rol) < 0) throw new ErrorApi('Rol no válido.');
  const esEntrenador = rol === 'usuario';
  const d = validarDatosCuenta(req, { sinClub: !esEntrenador, sinCategorias: !esEntrenador });
  return conBloqueo(function () {
    const u = crearCuenta(d, rol, 'Creada por el administrador ' + admin.usuario + ' el ' + ahora());
    registrarEventoInterno(admin.id, 'admin_crear_usuario', '', u.usuario + ' (' + rol + ')');
    return { usuario: publico(u) };
  });
}

/** Cambia rol, estado o datos de perfil de un usuario. */
function actualizarUsuario(req, admin) {
  const id = String(req.id || '');
  const c = req.cambios || {};
  return conBloqueo(function () {
    const u = buscarUsuarioPorId(id);
    if (!u) throw new ErrorApi('Usuario no encontrado.', 404);
    if (u.id === admin.id && ((c.rol && c.rol !== 'admin') || (c.estado && c.estado !== 'activo'))) {
      throw new ErrorApi('No puedes quitarte el rol de administrador ni desactivar tu propia cuenta.');
    }
    if (c.rol !== undefined) {
      if (ROLES.indexOf(c.rol) < 0) throw new ErrorApi('Rol no válido.');
      u.rol = c.rol;
    }
    if (c.estado !== undefined) {
      if (['activo', 'inactivo'].indexOf(c.estado) < 0) throw new ErrorApi('Estado no válido.');
      u.estado = c.estado;
    }
    if (c.nombre !== undefined) u.nombre = mayus(texto(c.nombre, 80, 'Nombre completo'));
    if (c.club !== undefined) u.club = mayus(texto(c.club, 80, 'Club'));
    if (c.municipio !== undefined) {
      if (c.municipio && !municipioOficial(c.municipio)) throw new ErrorApi('Municipio no válido.');
      u.municipio = municipioOficial(c.municipio);
    }
    if (c.categorias !== undefined) {
      u.categorias = JSON.stringify((Array.isArray(c.categorias) ? c.categorias : []).filter(function (x) { return CATEGORIAS.indexOf(x) >= 0; }));
    }
    actualizarFila(HOJAS.USUARIOS, u._fila, u);
    if (u.estado !== 'activo') limpiarSesiones(u.id);
    registrarEventoInterno(admin.id, 'admin_actualizar_usuario', '', u.usuario + ': ' + JSON.stringify(c).slice(0, 150));
    return { usuario: publico(u) };
  });
}

/** El administrador asigna una contraseña nueva y cierra las sesiones abiertas de ese usuario. */
function restablecerClave(req, admin) {
  validarClave(req.nueva);
  return conBloqueo(function () {
    const u = buscarUsuarioPorId(String(req.id || ''));
    if (!u) throw new ErrorApi('Usuario no encontrado.', 404);
    u.sal = nuevoId();
    u.hash = hashClave(req.nueva, u.sal);
    actualizarFila(HOJAS.USUARIOS, u._fila, u);
    limpiarSesiones(u.id);
    registrarEventoInterno(admin.id, 'admin_restablecer_clave', '', u.usuario);
    return {};
  });
}

/**
 * Elimina por completo una cuenta: la fila del usuario, sus sesiones, su progreso y sus eventos.
 * No se puede deshacer. Para evitar errores, req.confirmar debe ser exactamente el usuario a borrar.
 * Queda un evento del administrador con el nombre de usuario borrado, para saber quién lo hizo.
 */
function eliminarUsuario(req, admin) {
  const id = String(req.id || '');
  return conBloqueo(function () {
    const u = buscarUsuarioPorId(id);
    if (!u) throw new ErrorApi('Usuario no encontrado.', 404);
    if (u.id === admin.id) throw new ErrorApi('No puedes eliminar tu propia cuenta.');
    if (String(req.confirmar || '') !== u.usuario) throw new ErrorApi('Escribe el usuario exacto para confirmar.');
    borrarFilasDonde(HOJAS.SESIONES, 'userId', u.id);
    borrarFilasDonde(HOJAS.PROGRESO, 'userId', u.id);
    borrarFilasDonde(HOJAS.EVENTOS, 'userId', u.id);
    hoja(HOJAS.USUARIOS).deleteRow(u._fila);
    registrarEventoInterno(admin.id, 'admin_eliminar_usuario', '', u.usuario);
    return {};
  });
}
