/**
 * Estado del avance del usuario en memoria y guardado en el servidor.
 * Las vistas leen con prog(id) y guardan con guardar(id, cambios).
 */
import { llamar } from './api.js';
import { aviso } from './ui.js';

let progreso = {};
const pendientes = {};

export function cargarProgreso(lista) {
  progreso = {};
  (lista || []).forEach(p => { progreso[p.leccionId] = p; });
}

export const prog = id => progreso[id] || null;
export const todoProgreso = () => progreso;

export async function guardar(id, cambios) {
  const r = await llamar('guardarProgreso', { leccionId: id, cambios });
  progreso[id] = r.progreso;
  return r.progreso;
}

/** Guarda lo que el usuario escribe en una herramienta, esperando a que deje de escribir. */
export function guardarDatos(id, datos, alGuardar) {
  progreso[id] = Object.assign({}, progreso[id] || {}, { datos });
  clearTimeout(pendientes[id]);
  pendientes[id] = setTimeout(() => {
    guardar(id, { datos })
      .then(() => alGuardar && alGuardar())
      .catch(e => aviso('No se pudo guardar: ' + e.message, 'error'));
  }, 1200);
}

export function evento(tipo, leccionId = '', detalle = '') {
  llamar('evento', { tipo, leccionId, detalle }).catch(() => { /* los eventos no deben interrumpir */ });
}
