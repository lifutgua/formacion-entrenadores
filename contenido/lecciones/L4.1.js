/** Bloque Legal · L4. Afiliaciones · Lección 1: Afiliar el club a la liga. */
export default {
  id: 'L4.1',
  lead: 'La liga es la puerta de entrada al fútbol oficial. Aquí ves qué documentos pide la norma para afiliar el club, qué puede pedir la liga además y cómo mantener la afiliación al día. Al final te llevas la carpeta de afiliación de tu club.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'Un mes antes del torneo',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'El club de Carmen, en Manaure, sacó su reconocimiento deportivo en enero. En marzo, cuando la liga abrió las inscripciones del torneo departamental, Carmen llegó con la lista de jugadores para inscribir la sub-13.',
      'En la secretaría le explicaron que el club no estaba afiliado: tenía reconocimiento, pero nunca había pedido la afiliación a la liga. La carpeta pedía el acta de elección, los estatutos, la constancia de que conocían los reglamentos de la liga y el pago de la cuota de afiliación. Faltaban tres semanas para el cierre de inscripciones.'
    ],
    pregunta: {
      titulo: 'Antes de seguir',
      texto: '¿Tu club está afiliado a la liga, o solo ha inscrito equipos en sus torneos? ¿Tienes copia de la resolución o la constancia de afiliación?'
    }
  },

  tituloClave: 'La afiliación, según la Resolución 410 de 2026',
  ideas: [
    {
      titulo: 'Reconocimiento, afiliación e inscripción: tres pasos distintos',
      html: `<ol class="ladder">
          <li><div><h4>Reconocimiento deportivo</h4><p>Lo da la alcaldía (lección L2.2). Sin reconocimiento vigente, la liga no puede afiliar al club: es el segundo documento de la lista (Resolución 410 de 2026 del Ministerio del Deporte, art. 39).</p></div></li>
          <li><div><h4>Afiliación a la liga</h4><p>En el fútbol, la Federación está conformada por ligas, así que el club se afilia a la <b>liga de su departamento</b> (art. 38). Se pide una vez y se mantiene: cuotas al día, datos actualizados y cumplimiento de los reglamentos.</p></div></li>
          <li><div><h4>Inscripción en cada torneo</h4><p>Cada temporada se inscriben los equipos y los jugadores, con las fechas y los documentos del reglamento del torneo (lección L4.3).</p></div></li>
        </ol>
        <p class="tip">Afiliación e inscripción no son lo mismo. Un club afiliado que no inscribe a tiempo sus equipos se queda por fuera de ese torneo, y un club sin afiliación no puede inscribirlos.</p>`
    },
    {
      titulo: 'Los documentos que pide la norma',
      html: `<p>El artículo 39 de la Resolución 410 de 2026 pide al club:</p>
        <ol class="docs">
          <li>Solicitud del presidente o representante legal.</li>
          <li>Copia de la resolución de reconocimiento deportivo <b>vigente</b>.</li>
          <li>Listado de deportistas afiliados, debidamente identificados, con <b>fecha de nacimiento, sexo, dirección y teléfono</b>, con el mínimo de deportistas del club.</li>
          <li>Copia del acta de la asamblea que eligió la administración y la comisión disciplinaria (y el control, si lo hay).</li>
          <li>Documento con el nombramiento del tercer miembro de la comisión disciplinaria (si hay junta, el acta donde se reparten los cargos).</li>
          <li>Copia de los estatutos aprobados por la asamblea; si el club tiene personería, con su inscripción ante la autoridad competente.</li>
          <li>Constancia de que el club conoce los estatutos, las reformas y los reglamentos de la liga, y de su voluntad de cumplirlos.</li>
          <li>Si tiene personería: copia de la personería y certificado de existencia y representación legal de <b>no más de tres meses</b>.</li>
          <li>Dirección, teléfono y correo de la parte administrativa del club.</li>
          <li>Si es un club de una entidad no deportiva (un colegio, una empresa, una caja de compensación): certificado de existencia de la entidad, o el reconocimiento oficial si es un colegio.</li>
          <li>Si es un club de un colegio: la constancia de nombramiento del rector o director.</li>
          <li>Los demás requisitos de los estatutos y reglamentos de la liga.</li>
        </ol>
        <p>Los numerales 10 y 11 solo aplican a los clubes de entidades no deportivas, como los colegios. Un club deportivo común presenta los otros diez.</p>
        <p class="tip">El listado tiene datos de menores. Entrégalo solo a la liga, por el canal que ella indique, nunca por grupos de WhatsApp. La norma pide dirección y teléfono, pero no más: no agregues EPS, colegio ni otros datos que no se piden. En el teléfono puedes poner el del representante legal (lección L4.2), y la familia debe saber, por la autorización de datos, que el club los entrega a la liga.</p>`
    },
    {
      titulo: 'Lo que puede pedir la liga, y qué hacer si no responde',
      html: `<ul>
          <li>La liga puede pedir requisitos propios de sus estatutos y reglamentos, como una <b>cuota de afiliación</b> o un formato de solicitud (art. 39, num. 12). Pídelos por escrito, con el documento de la liga que fija la cuota, antes de armar la carpeta.</li>
          <li>Pon en el presupuesto del club todos los costos de la liga: afiliación, sostenimiento si lo hay, inscripción de cada equipo y carnés (bloque Administrativo, A4.1). Muchos clubes los descubren el día de la inscripción.</li>
          <li>Que la junta designe por escrito a <b>una persona</b> para los trámites ante la liga, como el secretario o el delegado, para que la liga no reciba instrucciones de tres personas distintas.</li>
          <li>Radica la solicitud por escrito y con sello de recibido. Si la liga no responde, puedes presentar un <b>derecho de petición</b> para que te informe en qué va el trámite. La liga es una entidad privada, pero cumple funciones de interés público en el deporte; el derecho de petición ante organizaciones privadas está en la Ley 1755 de 2015 (art. 32). Si tienes dudas sobre cómo plantearlo, pide asesoría.</li>
          <li>Si la liga niega la afiliación, pide que te expliquen por escrito el motivo. Si crees que no hay razón válida, puedes acudir al Ministerio del Deporte, que ejerce inspección, vigilancia y control sobre los organismos deportivos.</li>
        </ul>
        <p class="tip"><b>Para mantener la afiliación:</b> cuotas al día, aviso a la liga cada vez que cambie la junta (con el acta de elección y las cartas de aceptación, lección L3.3) y el reconocimiento siempre vigente. Si el reconocimiento vence, la afiliación queda en el aire. Una vez al año, pide a la liga la constancia de afiliación y el <b>paz y salvo</b>: los piden algunos torneos, patrocinadores y convocatorias públicas.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Tu carpeta de afiliación a la liga',
    intro: 'Marca cada documento. Si el club ya está afiliado, úsala para revisar que la liga tenga los datos al día.',
    tituloSalida: 'CARPETA DE AFILIACIÓN A LA LIGA',
    campos: [
      { id: 'estado', etiqueta: 'Situación del club', placeholder: 'Afiliación nueva o club ya afiliado' },
      { id: 'radicado', etiqueta: 'Fecha de radicación en la liga', tipo: 'date' },
      { id: 'cierre', etiqueta: 'Fecha de cierre de inscripciones del próximo torneo', tipo: 'date' },
      { id: 'vencRec', etiqueta: 'Fecha de vencimiento del reconocimiento deportivo', tipo: 'date' }
    ],
    requeridos: ['estado'],
    grupos: [
      { nombre: 'Documentos del club (art. 39)', items: [
        { t: '1. Solicitud de afiliación firmada por el presidente o representante legal.', nota: 'Pregunta si la liga tiene un formato.' },
        { t: '2. Copia de la resolución de reconocimiento deportivo vigente.', nota: 'Si venció o está por vencer, renuévala primero (lección L2.2).' },
        { t: '3. Listado de afiliados con fecha de nacimiento, sexo, dirección y teléfono.', nota: 'Revisa el mínimo de deportistas. Solo los datos que pide la norma o la liga, por un canal seguro.' },
        { t: '4. Acta de la asamblea que eligió la administración y la comisión disciplinaria.', nota: 'Si fue la asamblea de constitución, es el acta de constitución (lección L2.1).' },
        { t: '5. Nombramiento del tercer miembro de la comisión disciplinaria.', nota: 'Lo hace el presidente o, si hay junta, consta en el acta de reparto de cargos.' },
        { t: '6. Estatutos aprobados (inscritos, si hay personería).', nota: 'Revisa que estén actualizados a la Resolución 410 de 2026 (lección L3.1).' },
        { t: '7. Constancia de que el club conoce y cumplirá los estatutos y reglamentos de la liga.', nota: 'Pide a la liga sus estatutos y reglamentos antes de firmarla.' },
        { t: '8. Personería y certificado de existencia de no más de 3 meses (si aplica).', nota: 'Si el club no tiene personería, marca “Listo”: no aplica.' },
        { t: '9. Dirección, teléfono y correo de la parte administrativa.', nota: 'Usa un correo del club, no uno personal.' },
        { t: '10 y 11. Documentos de la entidad y del rector (solo clubes de colegios u otras entidades no deportivas).', nota: 'Si tu club no es de una de esas entidades, marca “Listo”: no aplica.' }
      ] },
      { nombre: 'Requisitos de la liga', items: [
        { t: 'Tenemos por escrito la lista de requisitos propios de la liga.', nota: 'Pídela en la secretaría de la liga.' },
        { t: 'Pagamos la cuota de afiliación (si la hay) y guardamos el recibo.', nota: 'Pide el documento de la liga que fija la cuota y ponla en el presupuesto, con las inscripciones y los carnés.' },
        { t: 'La junta designó por escrito a la persona que hace los trámites ante la liga.', nota: 'El secretario o el delegado.' }
      ] },
      { nombre: 'Después de radicar', items: [
        { t: 'Tenemos copia de lo radicado con sello de recibido.', nota: 'Es tu prueba si hay demoras.' },
        { t: 'Recibimos la resolución o constancia de afiliación y la guardamos.', nota: 'Si pasan semanas sin respuesta, presenta un derecho de petición.' }
      ] }
    ],
    veredicto: (r, d) => {
      const aviso = d && d.vencRec && d.cierre && d.vencRec <= d.cierre ? '! El reconocimiento vence antes del cierre de inscripciones: renuévalo ya (lección L2.2).\n' : '';
      return aviso + (r.si === r.total ? (aviso ? 'La carpeta está completa, pero sin reconocimiento vigente la afiliación queda en el aire.' : 'La afiliación está completa.') + ' Mantén las cuotas al día y avisa a la liga cada cambio de junta.' : 'Termina la carpeta antes de la fecha de cierre del torneo: sin afiliación no se inscriben equipos.');
    }
  },

  quiz: [
    {
      q: 'El club de Carmen tiene reconocimiento deportivo vigente. ¿Puede inscribir su sub-13 en el torneo de la liga?',
      o: [
        ['Sí: el reconocimiento ya lo vincula al Sistema Nacional del Deporte.', 0, 'El reconocimiento es necesario, pero no reemplaza la afiliación a la liga.'],
        ['No hasta que la liga apruebe su afiliación; después inscribe el equipo y los jugadores según el reglamento del torneo.', 1, 'Correcto. Son tres pasos distintos: reconocimiento, afiliación e inscripción.'],
        ['Sí, si paga la inscripción del torneo, porque eso equivale a afiliarse.', 0, 'Pagar la inscripción de un torneo no es afiliarse. La afiliación tiene sus propios documentos (art. 39).']
      ]
    },
    {
      q: 'Un club con personería jurídica presenta un certificado de existencia y representación de hace cinco meses. ¿Qué pasa?',
      o: [
        ['Sirve, porque la personería sigue vigente.', 0, 'La personería puede estar vigente, pero la norma pide un certificado de no más de tres meses (art. 39).'],
        ['No sirve: debe presentar un certificado de no más de tres meses.', 1, 'Así es. El certificado reciente prueba quién es hoy el representante legal.'],
        ['No importa, porque el certificado solo lo piden a los clubes de colegios.', 0, 'Lo piden a todo club que tenga personería jurídica.']
      ]
    },
    {
      q: 'El club cambió de presidente en la asamblea electiva. Ya actualizó el reconocimiento en la alcaldía. ¿Qué le falta?',
      o: [
        ['Nada: la alcaldía le avisa a la liga.', 0, 'Son entidades distintas. El club debe avisar directamente a la liga.'],
        ['Volver a pedir la afiliación desde cero.', 0, 'La afiliación se mantiene; lo que se actualiza es la información.'],
        ['Avisar a la liga con el acta de elección y las cartas de aceptación, para que sepa quién firma por el club.', 1, 'Correcto. La liga necesita saber quién representa al club para inscripciones, reclamaciones y comunicaciones.']
      ]
    }
  ],

  reto: {
    titulo: 'Confirma la afiliación de tu club',
    texto: 'Muchos clubes creen que están afiliados porque juegan los torneos.',
    tareas: [
      'Pide en la secretaría de la liga una constancia de afiliación del club y la lista de requisitos propios.',
      'Marca la herramienta con lo que el club tiene.',
      'Anota en el calendario del club la fecha de cierre de inscripciones del próximo torneo.'
    ]
  }
};
