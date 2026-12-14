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
  // Los 15 municipios del departamento de La Guajira. Si cambia la división política, actualiza
  // esta lista y la constante MUNICIPIOS de apps-script/Auth.gs (deben ser iguales).
  MUNICIPIOS: ['Albania', 'Barrancas', 'Dibulla', 'Distracción', 'El Molino', 'Fonseca', 'Hatonuevo', 'La Jagua del Pilar',
    'Maicao', 'Manaure', 'Riohacha', 'San Juan del Cesar', 'Uribia', 'Urumita', 'Villanueva'],
  TOTAL_LECCIONES_PROGRAMA: 94
};
