/**
 * Configuración inicial. Ejecuta configurarPlataforma() UNA VEZ desde el editor de Apps Script.
 *
 * Antes de ejecutarla, agrega en Configuración del proyecto → Propiedades del script:
 *   ADMIN_USUARIO  → el usuario del administrador (ej.: admin)
 *   ADMIN_CLAVE    → su contraseña (mínimo 8 caracteres). Se borra automáticamente al crear la cuenta.
 * Y, si quieres dejar también la cuenta de seguimiento lista (opcional):
 *   SEGUIMIENTO_USUARIO → el usuario de seguimiento (ej.: seguimiento)
 *   SEGUIMIENTO_CLAVE   → su contraseña (mínimo 8 caracteres). También se borra al crear la cuenta.
 *
 * La función:
 *   1. Crea la hoja de cálculo "Plataforma formativa - Datos" en tu Google Drive (o usa SHEET_ID si ya existe).
 *   2. Crea las hojas Usuarios, Sesiones, Progreso y Eventos con sus encabezados.
 *   3. Genera el secreto PEPPER para las contraseñas.
 *   4. Crea la cuenta de administrador y, si se configuró, la de seguimiento.
 *
 * Se puede volver a ejecutar sin perder datos.
 */
function configurarPlataforma() {
  const props = PropertiesService.getScriptProperties();

  let ss;
  const id = props.getProperty('SHEET_ID');
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create('Plataforma formativa - Datos');
    props.setProperty('SHEET_ID', ss.getId());
  }

  if (!props.getProperty('PEPPER')) {
    props.setProperty('PEPPER', Utilities.getUuid() + Utilities.getUuid());
  }

  Object.keys(COLUMNAS).forEach(function (nombre) {
    let h = ss.getSheetByName(nombre);
    if (!h) h = ss.insertSheet(nombre);
    const cols = COLUMNAS[nombre];
    h.getRange(1, 1, h.getMaxRows(), cols.length).setNumberFormat('@');
    h.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold');
    h.setFrozenRows(1);
  });
  ['Hoja 1', 'Sheet1', 'Hoja1'].forEach(function (n) {
    const h = ss.getSheetByName(n);
    if (h && ss.getSheets().length > 1) ss.deleteSheet(h);
  });

  crearCuentaInicial(props, 'ADMIN', 'admin', 'ADMINISTRADOR', true);
  crearCuentaInicial(props, 'SEGUIMIENTO', 'seguimiento', 'SEGUIMIENTO', false);

  Logger.log('Hoja de datos: ' + ss.getUrl());
}

/**
 * Crea una cuenta a partir de las propiedades <PREFIJO>_USUARIO y <PREFIJO>_CLAVE, y borra la clave.
 * Si la clave ya no está (cuenta creada antes) no hace nada, así que se puede volver a ejecutar.
 */
function crearCuentaInicial(props, prefijo, rol, nombre, avisarSiFalta) {
  const usuario = props.getProperty(prefijo + '_USUARIO');
  const clave = props.getProperty(prefijo + '_CLAVE');
  if (!usuario) {
    if (avisarSiFalta) Logger.log('Para crear la cuenta "' + rol + '", agrega ' + prefijo + '_USUARIO y ' + prefijo + '_CLAVE en Propiedades del script y vuelve a ejecutar esta función.');
    return;
  }
  if (!clave) return;   // ya se creó antes (la clave se borra al crearla)
  try {
    validarClave(clave);
    conBloqueo(function () {
      crearCuenta({
        usuario: normUsuario(usuario),
        clave: clave,
        nombre: nombre,
        club: '',
        municipio: '',
        categorias: []
      }, rol, 'Cuenta inicial creada en la configuración');
    });
    props.deleteProperty(prefijo + '_CLAVE');
    Logger.log('Cuenta "' + normUsuario(usuario) + '" (' + rol + ') creada. ' + prefijo + '_CLAVE fue borrada de las propiedades.');
  } catch (e) {
    // Por seguridad la contraseña no se deja guardada aunque falle; corrige y vuelve a agregarla.
    props.deleteProperty(prefijo + '_CLAVE');
    Logger.log('No se creó la cuenta ' + rol + ': ' + e.message + ' (' + prefijo + '_CLAVE fue borrada; agrégala de nuevo si quieres reintentar).');
  }
}
