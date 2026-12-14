/**
 * Catálogo del programa: bloques, capítulos y lecciones.
 * Para publicar una lección nueva:
 *   1. Crea su archivo en contenido/lecciones/<ID>.js (copia uno existente como plantilla).
 *   2. Agrégala aquí en la lista "lecciones" de su bloque.
 *   3. Si el bloque estaba en "próximamente", cambia disponible a true.
 */
export const BLOQUES = [
  {
    id: 'induccion',
    nombre: 'Inducción',
    obligatorio: true,
    disponible: true,
    descripcion: 'Lo mínimo que todo entrenador debe saber desde el primer día: cómo funciona la plataforma, conducta, protección del menor y emergencias.',
    lecciones: [
      { id: 'I1', titulo: 'Cómo funciona la plataforma y cómo armar tu ruta', minutos: 8, producto: 'Mi ruta de formación' },
      { id: 'I2', titulo: 'El código de conducta del entrenador', minutos: 10, producto: 'Código de conducta firmado' },
      { id: 'I3', titulo: 'Protección del menor: señales de alerta y qué hacer', minutos: 12, producto: 'Ruta de protección del club' },
      { id: 'I4', titulo: 'Emergencia en cancha: los primeros 5 minutos', minutos: 11, producto: 'Protocolo de emergencia' }
    ]
  },
  {
    id: 'legal',
    nombre: 'Bloque Legal',
    disponible: false,
    descripcion: 'Legalización del club, afiliaciones, seguros, datos, contratación y derechos de formación.',
    capitulos: ['Estructura del fútbol en Colombia', 'Constitución y legalización del club', 'Afiliación e inscripción', 'Protección del menor (profundización)', 'Salud y seguros', 'Datos e imagen', 'Tributación', 'Contratación', 'Derechos de formación', 'Disciplina deportiva'],
    lecciones: []
  },
  {
    id: 'administrativo',
    nombre: 'Bloque Administrativo',
    disponible: false,
    descripcion: 'Gestión diaria, finanzas, patrocinios, captación, familias, comunicación y liderazgo.',
    capitulos: ['Identidad del club', 'Gestión diaria', 'Formatos y herramientas', 'Finanzas', 'Recursos y patrocinios', 'Captación', 'Fidelización y familias', 'Comunicación', 'Proyección de jugadores', 'Liderazgo'],
    lecciones: []
  },
  {
    id: 'deportivo',
    nombre: 'Bloque Deportivo',
    disponible: false,
    descripcion: 'Desarrollo del jugador, metodología, técnica, táctica, preparación física, psicología y salud.',
    capitulos: ['Desarrollo del jugador', 'Metodología', 'Técnica', 'Táctica', 'Preparación física', 'Estrategia y partido', 'Arqueros', 'Psicología', 'Salud y prevención', 'Nutrición y hábitos', 'Evaluación', 'Reglamento y valores'],
    lecciones: []
  }
];

export const INDUCCION = BLOQUES[0].lecciones.map(l => l.id);

/** Todas las lecciones publicadas, en orden. */
export const LECCIONES = BLOQUES.flatMap(b => b.lecciones.map((l, i) => Object.assign({}, l, { bloque: b, indice: i })));

export function leccionPorId(id) {
  return LECCIONES.find(l => l.id === id) || null;
}

export function siguienteLeccion(id) {
  const l = leccionPorId(id);
  if (!l) return null;
  return l.bloque.lecciones[l.indice + 1] || null;
}

/** ¿Terminó la inducción obligatoria? progreso: objeto { leccionId: filaProgreso } */
export function induccionCompleta(progreso) {
  return INDUCCION.every(id => progreso[id] && progreso[id].estado === 'completada');
}
