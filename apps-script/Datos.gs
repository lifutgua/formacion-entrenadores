/**
 * Acceso a la hoja de cálculo. Cada hoja tiene una fila de encabezados (COLUMNAS en Main.gs)
 * y todas las celdas en formato texto para que Sheets no convierta fechas ni números.
 */

function prop(clave) {
  return PropertiesService.getScriptProperties().getProperty(clave);
}

function libro() {
  const id = prop('SHEET_ID');
  if (!id) throw new Error('Falta SHEET_ID. Ejecuta configurarPlataforma() desde el editor.');
  return SpreadsheetApp.openById(id);
}

function hoja(nombre) {
  const h = libro().getSheetByName(nombre);
  if (!h) throw new Error('Falta la hoja "' + nombre + '". Ejecuta configurarPlataforma() desde el editor.');
  return h;
}

/** Devuelve todas las filas como objetos. Cada objeto incluye _fila (número de fila en la hoja). */
function leerTodo(nombre) {
  const h = hoja(nombre);
  const n = h.getLastRow();
  if (n < 2) return [];
  const cols = COLUMNAS[nombre];
  const valores = h.getRange(2, 1, n - 1, cols.length).getDisplayValues();
  return valores.map(function (fila, i) {
    const o = { _fila: i + 2 };
    cols.forEach(function (c, j) { o[c] = fila[j]; });
    return o;
  });
}

function aFila(nombre, obj) {
  return COLUMNAS[nombre].map(function (c) {
    const v = obj[c];
    return v === undefined || v === null ? '' : String(v);
  });
}

function agregar(nombre, obj) {
  const h = hoja(nombre);
  const fila = h.getLastRow() + 1;
  const rango = h.getRange(fila, 1, 1, COLUMNAS[nombre].length);
  rango.setNumberFormat('@');
  rango.setValues([aFila(nombre, obj)]);
}

function actualizarFila(nombre, fila, obj) {
  const rango = hoja(nombre).getRange(fila, 1, 1, COLUMNAS[nombre].length);
  rango.setNumberFormat('@');
  rango.setValues([aFila(nombre, obj)]);
}

/**
 * Borra de una hoja todas las filas cuyo campo sea igual a valor. Reescribe la hoja de una vez
 * (más rápido que borrar fila por fila). Llamar dentro de conBloqueo. Devuelve cuántas borró.
 */
function borrarFilasDonde(nombre, campo, valor) {
  const h = hoja(nombre);
  const n = h.getLastRow();
  if (n < 2) return 0;
  const cols = COLUMNAS[nombre].length;
  const idx = COLUMNAS[nombre].indexOf(campo);
  const rango = h.getRange(2, 1, n - 1, cols);
  const filas = rango.getDisplayValues();
  const quedan = filas.filter(function (f) { return f[idx] !== valor; });
  const borradas = filas.length - quedan.length;
  if (!borradas) return 0;
  rango.clearContent();
  if (quedan.length) {
    const nuevo = h.getRange(2, 1, quedan.length, cols);
    nuevo.setNumberFormat('@');
    nuevo.setValues(quedan);
  }
  return borradas;
}

/** Ejecuta fn con un bloqueo global para evitar escrituras simultáneas. */
function conBloqueo(fn) {
  const bloqueo = LockService.getScriptLock();
  bloqueo.waitLock(20000);
  try {
    return fn();
  } finally {
    bloqueo.releaseLock();
  }
}

function ahora() {
  return new Date().toISOString();
}

function json(valor, porDefecto) {
  if (!valor) return porDefecto;
  try { return JSON.parse(valor); } catch (e) { return porDefecto; }
}

function num(valor) {
  const n = Number(valor);
  return isFinite(n) ? n : 0;
}

/** Limpia un texto recibido del usuario: recorta, limita longitud y evita fórmulas. */
function texto(valor, max, campo) {
  const v = String(valor === undefined || valor === null ? '' : valor).trim().replace(/^[=+@]+/, '');
  if (max && v.length > max) throw new ErrorApi('El campo "' + (campo || 'texto') + '" es demasiado largo (máximo ' + max + ' caracteres).');
  return v;
}
