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
    descripcion: 'Legalización del club, afiliaciones, seguros, datos, contratación y derechos de formación.',
    capitulos: ['Estructura del fútbol en Colombia', 'Constitución y legalización del club', 'Afiliación e inscripción', 'Protección del menor (profundización)', 'Salud y seguros', 'Datos e imagen', 'Tributación', 'Contratación', 'Derechos de formación', 'Disciplina deportiva'],
    lecciones: [
      { id: 'L1.1', cap: 1, titulo: 'Quién es quién en el fútbol colombiano', minutos: 10, producto: 'Mapa de entidades del club' },
      { id: 'L1.2', cap: 1, titulo: 'Dónde está tu club y qué te exige cada entidad', minutos: 11, producto: 'Obligaciones del club ante cada entidad' },
      { id: 'L2.1', cap: 2, titulo: 'Club de hecho o club legal: por qué legalizarse', minutos: 10, producto: 'Diagnóstico legal del club' },
      { id: 'L2.2', cap: 2, titulo: 'Reconocimiento deportivo paso a paso', minutos: 13, producto: 'Checklist del reconocimiento deportivo' },
      { id: 'L2.3', cap: 2, titulo: 'Estatutos y junta directiva que funcionen de verdad', minutos: 15, producto: 'Estructura directiva del club' },
      { id: 'L3.1', cap: 3, titulo: 'Afiliar el club a la liga', minutos: 11, producto: 'Carpeta de afiliación a la liga' },
      { id: 'L3.2', cap: 3, titulo: 'Afiliar jugadores al club', minutos: 13, producto: 'Expediente de afiliación del jugador' },
      { id: 'L3.3', cap: 3, titulo: 'Inscribir jugadores en los torneos', minutos: 15, producto: 'Planilla de inscripción por categorías' },
      { id: 'L4.1', cap: 4, titulo: 'Adultos de confianza: verificar a quien trabaja con los jugadores', minutos: 12, producto: 'Registro de adultos verificados' },
      { id: 'L4.2', cap: 4, titulo: 'Entrenar sin maltrato', minutos: 12, producto: 'Revisión de prácticas del entrenamiento' },
      { id: 'L4.3', cap: 4, titulo: 'Cuando hay un caso: denunciar, proteger y no revictimizar', minutos: 13, producto: 'Protocolo del club ante un caso' },
      { id: 'L5.1', cap: 5, titulo: 'La salud de los jugadores: EPS, certificado médico y datos de salud', minutos: 12, producto: 'Requisitos de salud del club' },
      { id: 'L5.2', cap: 5, titulo: 'Seguros y responsabilidad del club', minutos: 13, producto: 'Revisión de la póliza del club' },
      { id: 'L5.3', cap: 5, titulo: 'Después de una lesión: informe, reclamación y regreso', minutos: 11, producto: 'Protocolo después de una lesión' },
      { id: 'L6.1', cap: 6, titulo: 'Los datos de los jugadores: qué pedir, cómo guardarlos y hasta cuándo', minutos: 12, producto: 'Inventario de datos del club' },
      { id: 'L6.2', cap: 6, titulo: 'La autorización de las familias', minutos: 11, producto: 'Formato de autorización de datos e imagen' },
      { id: 'L6.3', cap: 6, titulo: 'Fotos, videos y redes sociales del club', minutos: 12, producto: 'Reglas de publicación del club' },
      { id: 'L7.1', cap: 7, titulo: 'El club ante la DIAN: RUT, régimen y declaración de renta', minutos: 13, producto: 'Calendario tributario del club' },
      { id: 'L7.2', cap: 7, titulo: 'La plata del club: cuotas, ventas, donaciones y rifas', minutos: 12, producto: 'Reglas para manejar el dinero del club' },
      { id: 'L7.3', cap: 7, titulo: 'Pagar a entrenadores, árbitros y proveedores: soportes y retenciones', minutos: 11, producto: 'Procedimiento de pagos del club' },
      { id: 'L8.1', cap: 8, titulo: 'Voluntario, contratista o trabajador: cómo vincular a quien entrena', minutos: 13, producto: 'Ficha de vinculación de cada persona' },
      { id: 'L8.2', cap: 8, titulo: 'El acuerdo por escrito: qué debe decir', minutos: 11, producto: 'Minuta de contrato o de acuerdo de voluntariado' },
      { id: 'L8.3', cap: 8, titulo: 'Seguridad social, pagos y terminación', minutos: 12, producto: 'Lista de cumplimiento laboral del club' },
      { id: 'L9.1', cap: 9, titulo: 'Derechos de formación: qué son y cuándo se cobran', minutos: 12, producto: 'Cálculo de la indemnización por formación de un jugador' },
      { id: 'L9.2', cap: 9, titulo: 'Las pruebas de la formación: el expediente de cada jugador', minutos: 11, producto: 'Expediente de formación del jugador' },
      { id: 'L9.3', cap: 9, titulo: 'Ojeadores, empresarios y ofertas: lo que no se puede firmar', minutos: 12, producto: 'Protocolo del club ante ofertas por un jugador' },
      { id: 'L10.1', cap: 10, titulo: 'La justicia deportiva: quién sanciona y cómo', minutos: 13, producto: 'Mapa disciplinario del club' },
      { id: 'L10.2', cap: 10, titulo: 'Reclamaciones y recursos: defender al club a tiempo', minutos: 13, producto: 'Escrito de recurso contra una sanción' },
      { id: 'L10.3', cap: 10, titulo: 'Disciplina dentro del club: corregir sin maltratar', minutos: 13, producto: 'Reglamento disciplinario interno del club' }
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
