/**
 * Configuración general del sitio.
 *
 * API_URL: URL de la aplicación web de Google Apps Script (termina en /exec).
 *   - Si está vacía, el sitio funciona en MODO DEMO: los datos se guardan solo en este navegador
 *     y se cargan cuentas y entrenadores de ejemplo. Sirve para probar sin backend.
 */
export const CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbxKcDt-ZMxQZ1J7efya88UqyjqVWdLqw-RAtKYMumFR0RIwShH4gbRXfLaeo8J43kWR/exec',
  NOMBRE: 'Formación de entrenadores',
  LIGA: 'Liga de Fútbol de La Guajira',
  SIGLA: 'LIFUTGUA',
  LOGO: 'img/logo-lifutgua.png',
  CATEGORIAS: ['Sub-7', 'Sub-9', 'Sub-11', 'Sub-13', 'Sub-15', 'Sub-17'],
  TOTAL_LECCIONES_PROGRAMA: 94
};
