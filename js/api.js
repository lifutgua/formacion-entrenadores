/**
 * Conexión con el backend (Google Apps Script).
 * Todas las llamadas son POST con cuerpo JSON enviado como text/plain
 * (así el navegador no hace la consulta previa CORS que Apps Script no responde).
 */
import { CONFIG } from './config.js';
import { sesion } from './sesion.js';

export const modoDemo = !CONFIG.API_URL;

export async function llamar(accion, datos = {}) {
  const cuerpo = Object.assign({ accion, token: sesion.token() || '' }, datos);
  let res;
  if (modoDemo) {
    const demo = await import('./api-demo.js');
    res = await demo.manejar(cuerpo);
  } else {
    let r;
    try {
      r = await fetch(CONFIG.API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(cuerpo),
        redirect: 'follow'
      });
    } catch (e) {
      throw new Error('No hay conexión con el servidor. Revisa tu internet e intenta de nuevo.');
    }
    res = await r.json().catch(() => ({ ok: false, error: 'El servidor respondió algo inesperado. Intenta de nuevo.' }));
  }
  if (!res.ok) {
    const err = new Error(res.error || 'Ocurrió un error.');
    err.codigo = res.codigo;
    if (res.codigo === 401 && accion !== 'entrar') {
      sesion.cerrar();
      location.hash = '#/entrar';
    }
    throw err;
  }
  return res;
}
