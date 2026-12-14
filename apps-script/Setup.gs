/**
 * Configuración inicial. Ejecuta configurarPlataforma() UNA VEZ desde el editor de Apps Script.
 *
 * Antes de ejecutarla, agrega en Configuración del proyecto → Propiedades del script:
 *   ADMIN_USUARIO  → el usuario del administrador (ej.: admin)
 *   ADMIN_CLAVE    → su contraseña (mínimo 8 caracteres). Se borra automáticamente al crear la cuenta.
 *
 * La función:
 *   1. Crea la hoja de cálculo "Plataforma formativa - Datos" en tu Google Drive (o usa SHEET_ID si ya existe).
 *   2. Crea las hojas Usuarios, Sesiones, Progreso y Eventos con sus encabezados.
 *   3. Genera el secreto PEPPER para las contraseñas.
 *   4. Crea la cuenta de administrador.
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

  const adminUsuario = props.getProperty('ADMIN_USUARIO');
  const adminClave = props.getProperty('ADMIN_CLAVE');
  if (adminUsuario && adminClave) {
    try {
      validarClave(adminClave);
      conBloqueo(function () {
        crearCuenta({
          usuario: normUsuario(adminUsuario),
          clave: adminClave,
          nombre: 'Administrador',
          club: '',
          municipio: '',
          categorias: []
        }, 'admin', 'Cuenta inicial creada en la configuración');
      });
      props.deleteProperty('ADMIN_CLAVE');
      Logger.log('Cuenta de administrador "' + normUsuario(adminUsuario) + '" creada. ADMIN_CLAVE fue borrada de las propiedades.');
    } catch (e) {
      Logger.log('No se creó el administrador: ' + e.message);
    }
  } else {
    Logger.log('Para crear el administrador, agrega ADMIN_USUARIO y ADMIN_CLAVE en Propiedades del script y vuelve a ejecutar esta función.');
  }

  Logger.log('Hoja de datos: ' + ss.getUrl());
}
