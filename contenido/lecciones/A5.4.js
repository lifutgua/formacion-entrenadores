/** Bloque Administrativo · A5. Recursos y patrocinios · Lección 4: Convocatorias públicas. */
export default {
  id: 'A5.4',
  lead: 'Cada año, entidades públicas y fundaciones abren convocatorias para apoyar proyectos deportivos y sociales. Muchos clubes de la región se enteran tarde o se presentan sin los papeles en regla. Aquí ves dónde buscar, qué suelen pedir y cómo tener listo al club antes de que abra la próxima convocatoria.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'Tres días para presentarse',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Una entidad abrió una convocatoria para dotar de implementos a escuelas deportivas. Un club de Uribia se enteró tres días antes del cierre.',
      'Pedían personería jurídica, RUT, reconocimiento deportivo vigente, cuenta bancaria del club y un proyecto escrito. El reconocimiento estaba vencido y no había proyecto. El club no se pudo presentar.'
    ],
    pregunta: {
      titulo: '¿Qué podía tener listo el club desde antes?',
      texto: 'Piensa en lo que no se consigue en tres días.'
    }
  },

  tituloClave: 'Estar listo antes de que abra',
  ideas: [
    {
      titulo: 'Dónde buscar',
      html: `<div class="cards">
          <div><h4>Lo público</h4><p>La alcaldía y el ente deportivo municipal, el instituto departamental de deportes y el Ministerio del Deporte. Pregunta también en las secretarías de desarrollo social o de cultura. Algunas entidades publican sus procesos en el SECOP.</p></div>
          <div><h4>Fundaciones y empresas</h4><p>Fundaciones de empresas con presencia en el departamento, la caja de compensación familiar y organizaciones de cooperación que trabajan con niñez, en especial con población migrante. Los programas cambian cada año: confirma que estén abiertos antes de preparar nada.</p></div>
          <div><h4>La liga</h4><p>A veces canaliza programas o dotaciones para sus clubes afiliados.</p></div>
        </div>
        <p class="tip">Asigna a una persona para revisar cada mes las páginas y redes de estas entidades, y anota en el calendario (lección A2.1) las fechas de las convocatorias de años anteriores: muchas se repiten.</p>`
    },
    {
      titulo: 'Lo que suelen pedir',
      html: `<ol class="ladder">
          <li><div><h4>Papeles del club</h4><p>Personería jurídica (sin ella no se pueden recibir recursos públicos, lección L1.2) con el certificado de existencia y representación reciente que expide la Gobernación, RUT, reconocimiento deportivo vigente (lección L2.2) y cuenta bancaria a nombre del club. Muchas convocatorias piden una cuenta exclusiva para los recursos del proyecto.</p></div></li>
          <li><div><h4>Papeles del representante</h4><p>Documento de identidad y, casi siempre, los antecedentes de Procuraduría, Contraloría y Policía y el registro de medidas correctivas. Para proyectos con niños, cada vez más piden la consulta del registro de inhabilidades del equipo (lección L3.2). Revisa en cada convocatoria cuáles piden.</p></div></li>
          <li><div><h4>Pruebas de lo que hace el club</h4><p>Listado de categorías y número de jugadores (sin datos personales si no los piden), fotos autorizadas, informes y la rendición de cuentas o los estados financieros (lección A4.3).</p></div></li>
          <li><div><h4>El proyecto</h4><p>Qué problema se atiende, qué se va a hacer, con quiénes, cuánto cuesta, qué aporta el club (también en especie: cancha, voluntarios, material, lección A4.1) y cómo se va a mostrar el resultado.</p></div></li>
        </ol>`
    },
    {
      titulo: 'Cómo contrata el Estado con un club',
      html: `<p>Cuando una entidad pública apoya un programa de una entidad sin ánimo de lucro, normalmente lo hace con un convenio regulado por el Decreto 092 de 2017. Tres ideas sirven al club:</p>
        <div class="cards">
          <div><h4>Reconocida idoneidad</h4><p>La entidad debe ser adecuada para la actividad y tener experiencia en ella (art. 3). Por eso importan los informes, las fotos autorizadas y la rendición de cuentas de cada temporada.</p></div>
          <div><h4>Actividades deportivas</h4><p>El decreto prevé que, para actividades artísticas, culturales, deportivas y de promoción de la diversidad étnica que solo pueden hacer determinadas organizaciones, la entidad no esté obligada a abrir un proceso competitivo, si lo justifica (art. 4).</p></div>
          <div><h4>Convenios de asociación</h4><p>Cuando la organización compromete recursos en dinero, propios o de cooperación, por al menos el 30 % del valor del convenio, la entidad tiene otras reglas de selección (art. 5). No es obligatorio para todos los convenios, pero un aporte propio fortalece la propuesta.</p></div>
        </div>
        <p class="tip">Estas son ideas generales. Las condiciones de cada convenio las pone la entidad: léelas completas y, si hay dudas, consulta con un abogado o el contador.</p>`
    },
    {
      titulo: 'Si ganan',
      html: `<ul>
          <li>Los recursos públicos tienen reglas estrictas: se usan solo para lo aprobado, con soportes de cada gasto, y se rinden cuentas en las fechas pactadas.</li>
          <li>Lee el convenio completo antes de firmar y, si hay dudas, consulta con el contador o un abogado.</li>
          <li>Guarda todo en la carpeta del club: el convenio, los soportes y los informes (lección A3.2). Cumplir bien abre la puerta a la siguiente convocatoria.</li>
        </ul>
        <p class="tip">Si tu club todavía no tiene personería, puede aliarse con la liga o con otra organización que sí la tenga para presentar un proyecto conjunto, siempre que la convocatoria lo permita y con un acuerdo escrito.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Revisa si el club está listo para una convocatoria',
    intro: 'Marca cómo está el club hoy. Lo que esté pendiente, ponlo en el calendario: casi nada de esto se consigue en una semana.',
    tituloSalida: 'CARPETA PARA CONVOCATORIAS',
    campos: [
      { id: 'responsable', etiqueta: 'Quién busca y revisa las convocatorias', placeholder: 'Nombre' },
      { id: 'fuentes', etiqueta: 'Entidades que vamos a revisar cada mes', placeholder: 'Ej.: alcaldía, instituto departamental, fundaciones de la región' }
    ],
    requeridos: ['responsable'],
    grupos: [
      { nombre: 'Papeles del club', items: [
        { t: 'Personería jurídica vigente y certificado de existencia y representación reciente.', nota: 'Lo expide la Gobernación; sin personería no se reciben recursos públicos (lección L1.2).' },
        { t: 'RUT actualizado a nombre del club.', nota: 'Lección L2.3.' },
        { t: 'Reconocimiento deportivo vigente.', nota: 'Lección L2.2.' },
        { t: 'Cuenta bancaria a nombre del club, con certificación reciente.', nota: 'Algunas convocatorias piden una cuenta exclusiva para el proyecto.' }
      ] },
      { nombre: 'Papeles del representante', items: [
        { t: 'Copia del documento y antecedentes al día: Procuraduría, Contraloría, Policía y medidas correctivas.', nota: 'Revisa cuáles pide cada convocatoria.' },
        { t: 'Consulta del registro de inhabilidades del equipo que trabajará con los niños.', nota: 'Lección L3.2.' }
      ] },
      { nombre: 'Pruebas de lo que hace el club', items: [
        { t: 'Listado de categorías y número de jugadores por categoría.', nota: 'Sin datos personales si no los piden.' },
        { t: 'Fotos autorizadas de actividades y un informe de la última temporada.', nota: 'Lección L4.2.' },
        { t: 'Rendición de cuentas o estados financieros del último año.', nota: 'Lección A4.3; con el contador si hay personería.' },
        { t: 'Certificación de experiencia: informes de las temporadas anteriores.', nota: 'Sirve para demostrar idoneidad (Decreto 092 de 2017, art. 3).' }
      ] },
      { nombre: 'El proyecto', items: [
        { t: 'Una ficha de proyecto escrita, lista para ajustar a cada convocatoria.', nota: 'Usa el modelo de abajo.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El club está listo para presentarse cuando abra una convocatoria.' : 'Empieza por los papeles del club: personería, RUT, reconocimiento y cuenta son lo que más tarda.',
    anexo: `MODELO DE FICHA DE PROYECTO
Nombre del proyecto: ______________________________
Club: ______________________  Municipio: ______________
1. El problema: ¿qué pasa hoy con los niños y jóvenes de la zona? (con datos, si los hay)
2. Lo que proponemos: actividades, frecuencia y lugar.
3. Con quiénes: edades y número de participantes, y cómo se incluye a niñas, comunidades wayuu y población migrante.
4. Cuánto cuesta: presupuesto por rubros (lección A4.1) y lo que aporta el club, en dinero y en especie.
5. Resultados: qué se va a lograr y cómo se va a medir.
6. Quién responde: equipo del club y su experiencia.
7. Cómo se rinden cuentas: informes, soportes y fechas.`
  },

  quiz: [
    {
      q: 'Un club sin personería jurídica quiere presentarse a una convocatoria de la alcaldía con recursos públicos. ¿Qué es lo correcto?',
      o: [
        ['Presentarse a nombre del presidente.', 0, 'Los recursos quedarían a nombre de una persona, no del club.'],
        ['Saber que sin personería no puede recibir recursos públicos y empezar el trámite; mientras tanto, ver si la convocatoria permite una alianza con una organización que sí la tenga.', 1, 'Correcto: la personería es la llave para los recursos públicos (lección L1.2).'],
        ['Presentarse igual y ver si no se dan cuenta.', 0, 'Es un requisito, y presentar información falsa trae consecuencias.']
      ]
    },
    {
      q: '¿Qué debería tener listo el club antes de que abra cualquier convocatoria?',
      o: [
        ['Nada: se prepara todo cuando salga.', 0, 'Varios papeles tardan semanas, como pasó en el caso de la lección.'],
        ['Personería, RUT, reconocimiento vigente, cuenta del club, rendición de cuentas y una ficha de proyecto para ajustar.', 1, 'Así es: con eso, el club solo ajusta el proyecto a cada convocatoria.'],
        ['Solo el proyecto escrito.', 0, 'Sin los papeles del club, el proyecto no se puede presentar.']
      ]
    },
    {
      q: 'El club ganó una dotación de implementos con recursos públicos. ¿Qué tiene que cuidar?',
      o: [
        ['Nada: ya son del club y se usan como quiera.', 0, 'Los recursos públicos se usan solo para lo aprobado y se rinden cuentas.'],
        ['Usarlos para lo aprobado, guardar los soportes, cumplir los informes en las fechas pactadas y guardar todo en la carpeta del club.', 1, 'Correcto: cumplir bien abre la puerta a la siguiente convocatoria.'],
        ['Repartirlos entre las familias que más aportan.', 0, 'La dotación es del club, para lo que se aprobó.']
      ]
    }
  ],

  reto: {
    titulo: 'Carpeta lista',
    texto: 'Las convocatorias las ganan los clubes que están listos antes de que abran.',
    tareas: [
      'Revisa la lista y pon en el calendario lo que falta.',
      'Escribe la ficha de proyecto del club.',
      'Asigna a alguien para revisar las convocatorias cada mes.'
    ]
  }
};
