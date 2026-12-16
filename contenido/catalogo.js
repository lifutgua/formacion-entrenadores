/**
 * Catálogo del programa: bloques, capítulos y lecciones.
 * Para publicar una lección nueva:
 *   1. Crea su archivo en contenido/lecciones/<ID>.js (copia uno existente como plantilla).
 *   2. Agrégala aquí en la lista "lecciones" de su bloque.
 *   3. Si el bloque estaba en "próximamente", cambia disponible a true.
 * En los bloques temáticos, "cap" es el número del capítulo (1 = primer elemento de "capitulos")
 * y el id sigue el formato <letra><capítulo>.<lección>, por ejemplo L2.3.
 * Los bloques temáticos se abren cuando el entrenador termina la inducción.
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
    letra: 'L',
    nombre: 'Bloque Legal',
    disponible: true,
    descripcion: 'Conformación del club, estatutos, afiliaciones a la liga y derechos deportivos de los jugadores.',
    capitulos: ['El club dentro del fútbol colombiano', 'Conformación del club', 'Estatutos y gobierno del club', 'Afiliaciones', 'Derechos deportivos de los jugadores'],
    lecciones: [
      { id: 'L1.1', cap: 1, titulo: 'Quién es quién en el fútbol colombiano', minutos: 10, producto: 'Mapa de entidades del club' },
      { id: 'L1.2', cap: 1, titulo: 'Qué tipo de club ser: club de hecho o club legal', minutos: 12, producto: 'Diagnóstico legal del club' },
      { id: 'L2.1', cap: 2, titulo: 'Fundar el club paso a paso', minutos: 13, producto: 'Borrador del acta de constitución' },
      { id: 'L2.2', cap: 2, titulo: 'El reconocimiento deportivo', minutos: 13, producto: 'Checklist del reconocimiento deportivo' },
      { id: 'L2.3', cap: 2, titulo: 'Personería jurídica, RUT y cuenta bancaria', minutos: 12, producto: 'Decisión y ruta de la personería jurídica' },
      { id: 'L3.1', cap: 3, titulo: 'Qué deben decir los estatutos', minutos: 13, producto: 'Revisión de los estatutos del club' },
      { id: 'L3.2', cap: 3, titulo: 'Los órganos del club y la verificación de los adultos', minutos: 13, producto: 'Estructura del club con alertas' },
      { id: 'L3.3', cap: 3, titulo: 'Asambleas, actas y cambio de junta', minutos: 13, producto: 'Convocatoria y tareas de la próxima asamblea' },
      { id: 'L4.1', cap: 4, titulo: 'Afiliar el club a la liga', minutos: 13, producto: 'Carpeta de afiliación a la liga' },
      { id: 'L4.2', cap: 4, titulo: 'Afiliar jugadores y cuidar sus datos', minutos: 13, producto: 'Formato de autorización de datos e imagen' },
      { id: 'L4.3', cap: 4, titulo: 'Inscribir jugadores en los torneos', minutos: 15, producto: 'Planilla de la categoría revisada' },
      { id: 'L5.1', cap: 5, titulo: 'Qué son los derechos deportivos', minutos: 13, producto: 'Diagnóstico de las prácticas del club' },
      { id: 'L5.2', cap: 5, titulo: 'La transferencia de un jugador aficionado', minutos: 13, producto: 'Autorización o solicitud de transferencia' },
      { id: 'L5.3', cap: 5, titulo: 'Derechos de formación y expediente', minutos: 15, producto: 'Cálculo de la indemnización de un jugador' },
      { id: 'L5.4', cap: 5, titulo: 'Ojeadores, empresarios y ofertas', minutos: 13, producto: 'Protocolo del club ante ofertas' }
    ]
  },
  {
    id: 'administrativo',
    letra: 'A',
    nombre: 'Bloque Administrativo',
    disponible: true,
    descripcion: 'Gestión diaria, finanzas, patrocinios, captación, familias, comunicación y liderazgo.',
    capitulos: ['Identidad del club', 'Gestión diaria', 'Formatos y herramientas', 'Finanzas', 'Recursos y patrocinios', 'Captación', 'Fidelización y familias', 'Comunicación', 'Proyección de jugadores', 'Liderazgo'],
    lecciones: [
      { id: 'A1.1', cap: 1, titulo: 'El ADN de tu club en una hoja', minutos: 13, producto: 'Hoja de identidad del club' },
      { id: 'A1.2', cap: 1, titulo: 'Quién hace qué: roles en un club pequeño', minutos: 13, producto: 'Mapa de quién hace qué' },
      { id: 'A2.1', cap: 2, titulo: 'Planea tu temporada en un calendario', minutos: 13, producto: 'Calendario de la temporada' },
      { id: 'A2.2', cap: 2, titulo: 'Cómo conseguir y negociar canchas', minutos: 13, producto: 'Carta de solicitud de cancha' },
      { id: 'A2.3', cap: 2, titulo: 'Logística de un día de partido sin caos', minutos: 13, producto: 'Lista del día de partido' },
      { id: 'A3.1', cap: 3, titulo: 'Los 5 formatos que todo club necesita', minutos: 13, producto: 'Kit de formatos del club' },
      { id: 'A3.2', cap: 3, titulo: 'Organiza tu club desde el celular', minutos: 13, producto: 'Plan digital del club' },
      { id: 'A4.1', cap: 4, titulo: 'Arma el presupuesto del año', minutos: 14, producto: 'Presupuesto anual del club' },
      { id: 'A4.2', cap: 4, titulo: 'Mensualidades y morosidad sin perder jugadores', minutos: 13, producto: 'Política de pagos del club' },
      { id: 'A4.3', cap: 4, titulo: 'Rinde cuentas a los padres en una página', minutos: 13, producto: 'Rendición de cuentas a las familias' },
      { id: 'A5.1', cap: 5, titulo: '10 formas de generar ingresos propios', minutos: 13, producto: 'Plan de ingresos propios' },
      { id: 'A5.2', cap: 5, titulo: 'Arma tu portafolio de patrocinio', minutos: 14, producto: 'Portafolio de patrocinio' },
      { id: 'A5.3', cap: 5, titulo: 'Cómo presentarte ante un comerciante', minutos: 13, producto: 'Guion de visita y acuerdo de patrocinio' },
      { id: 'A5.4', cap: 5, titulo: 'Convocatorias públicas', minutos: 13, producto: 'Carpeta para convocatorias' },
      { id: 'A6.1', cap: 6, titulo: 'Escuela de iniciación como semillero', minutos: 13, producto: 'Plan de la escuela de iniciación' },
      { id: 'A6.2', cap: 6, titulo: 'Cómo organizar una visoría bien hecha', minutos: 14, producto: 'Plan de visoría' },
      { id: 'A6.3', cap: 6, titulo: 'Abrir o fortalecer la rama femenina', minutos: 13, producto: 'Plan para la rama femenina' },
      { id: 'A7.1', cap: 7, titulo: 'Por qué se van los jugadores', minutos: 13, producto: 'Diagnóstico de permanencia' },
      { id: 'A7.2', cap: 7, titulo: 'Informe de progreso y reunión de padres', minutos: 13, producto: 'Formato de informe para las familias' },
      { id: 'A7.3', cap: 7, titulo: 'El padre conflictivo: guion', minutos: 13, producto: 'Guion de conversación' },
      { id: 'A8.1', cap: 8, titulo: 'Redes sociales desde el celular', minutos: 12, producto: 'Manual de redes del club' },
      { id: 'A8.2', cap: 8, titulo: 'Plan de contenido mensual', minutos: 13, producto: 'Plan de contenido del mes' },
      { id: 'A9.1', cap: 9, titulo: 'Mostrar a un jugador ante clubes profesionales', minutos: 13, producto: 'Plan para mostrar jugadores' },
      { id: 'A9.2', cap: 9, titulo: 'Becas universitarias deportivas', minutos: 13, producto: 'Ruta hacia una beca deportiva' },
      { id: 'A10.1', cap: 10, titulo: 'Liderar al cuerpo técnico', minutos: 13, producto: 'Plan del cuerpo técnico' },
      { id: 'A10.2', cap: 10, titulo: 'Resolver conflictos', minutos: 13, producto: 'Guion de mediación' },
      { id: 'A10.3', cap: 10, titulo: 'Evalúa tu club con 10 indicadores', minutos: 13, producto: 'Evaluación del club' }
    ]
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

/** Lecciones de un capítulo de un bloque temático. */
export const leccionesDeCapitulo = (bloque, cap) => bloque.lecciones.filter(l => l.cap === cap);

/** Bloques temáticos (todo menos la inducción). */
export const TEMATICOS = BLOQUES.slice(1);

export function siguienteLeccion(id) {
  const l = leccionPorId(id);
  if (!l) return null;
  return l.bloque.lecciones[l.indice + 1] || null;
}

/** ¿Terminó la inducción obligatoria? progreso: objeto { leccionId: filaProgreso } */
export function induccionCompleta(progreso) {
  return INDUCCION.every(id => progreso[id] && progreso[id].estado === 'completada');
}
