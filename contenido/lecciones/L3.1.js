/** Bloque Legal · L3. Afiliación e inscripción · Lección 1: Afiliar el club a la liga. */
export default {
  id: 'L3.1',
  lead: 'Con el reconocimiento deportivo, el club existe en el sistema. Para jugar los torneos oficiales le falta afiliarse a la liga. Aquí ves qué pide la norma y qué puede pedir la liga. Al final te llevas la carpeta de afiliación revisada.',
  momentos: { situacion: 1, clave: 5, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'Un mes perdido por una fotocopia',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'El club de Dairo, en Maicao, recibió en diciembre su reconocimiento deportivo. En enero llevó a la liga la solicitud de afiliación con todos los papeles que tenía a mano.',
      'La liga le pidió el acta de distribución de cargos en original o copia autenticada, y el listado de jugadores con fecha de nacimiento y sexo: el suyo solo tenía nombres y teléfonos. Cuando volvió con todo, ya había cerrado la inscripción de equipos del primer torneo del año.'
    ],
    pregunta: {
      titulo: 'Antes de seguir',
      texto: '¿Sabes qué documentos te pide la liga y en qué fechas recibe afiliaciones? Si no lo sabes, el riesgo es el mismo de Dairo.'
    }
  },

  tituloClave: 'Cómo se afilia el club a la liga',
  ideas: [
    {
      titulo: 'Primero el reconocimiento, después la liga',
      html: `<p>En el fútbol, la Federación está conformada por ligas. Por eso un club se afilia a la <b>liga de su departamento</b> (Resolución 1286 de 2024, art. 24), y por conducto de la liga los jugadores quedan inscritos en la Federación (art. 6, último inciso). El procedimiento de esa inscripción lo fija el Estatuto del Jugador de la FCF (lección L3.3).</p>
        <ol class="ladder">
          <li><div><h4>Reconocimiento deportivo vigente</h4><p>Es el primer requisito de la lista: sin él, la liga no puede afiliar al club (lecciones L2.1 y L2.2).</p></div></li>
          <li><div><h4>Afiliación a la liga</h4><p>Se hace una vez y se mantiene: cuotas al día, datos actualizados y cumplimiento de los reglamentos de la liga.</p></div></li>
          <li><div><h4>Inscripción en cada torneo</h4><p>Cada temporada se inscriben los equipos y los jugadores, con las fechas y los documentos que fije el reglamento del torneo (lección L3.3).</p></div></li>
        </ol>
        <p class="tip">Afiliación e inscripción no son lo mismo. Un club afiliado que no inscribe a tiempo sus equipos se queda por fuera de ese torneo.</p>`
    },
    {
      titulo: 'Lo que pide la norma',
      html: `<p>El artículo 25 de la Resolución 1286 de 2024 fija 13 requisitos para que un club se afilie. Para un club deportivo de fútbol, en resumen:</p>
        <ol class="docs">
          <li>Solicitud firmada por el presidente, responsable o representante legal.</li>
          <li>Copia de la resolución de reconocimiento deportivo <b>vigente</b>.</li>
          <li>Listado de afiliados con <b>fecha de nacimiento, sexo, dirección y teléfono</b>. Son datos de menores: entrégalos solo a la liga y por un canal seguro, nunca por grupos de WhatsApp.</li>
          <li>Acta de elección de los órganos de administración, control (si hay) y disciplina.</li>
          <li>Acta de distribución de cargos y nombramiento del tercer miembro de la comisión disciplinaria, en <b>original o copia autenticada</b>.</li>
          <li>Estatutos aprobados por la asamblea.</li>
          <li>Constancia de que el club conoce los estatutos y reglamentos de la liga y se compromete a cumplirlos.</li>
          <li>Dirección, teléfono y correo de la oficina, y dirección del escenario donde entrena.</li>
          <li>Si tiene personería jurídica: certificado de existencia y representación legal de <b>no más de tres meses</b>.</li>
          <li>Los demás requisitos de los estatutos y reglamentos de la liga.</li>
        </ol>`
    },
    {
      titulo: 'Lo que puede pedir la liga, y lo que no',
      html: `<ul>
          <li>La liga puede exigir requisitos propios en sus estatutos y reglamentos, como una cuota de afiliación. Pero esos requisitos <b>no pueden restringir el derecho de asociación</b> ni el libre acceso al deporte (art. 25, parágrafo).</li>
          <li>La Resolución 1286 no fija un plazo para que la liga responda, pero el club no queda desprotegido: la solicitud puede presentarse como <b>derecho de petición</b> (Ley 1755 de 2015), que obliga a responder de fondo. Si la liga no responde o niega la afiliación sin explicar por qué, el club puede quejarse ante el Ministerio del Deporte, que vigila a las ligas.</li>
          <li>El club actúa en el municipio donde tiene su domicilio (art. 4). Si cambia de municipio, cambia también el ente que le da el reconocimiento.</li>
        </ul>
        <p class="tip">Antes de armar la carpeta, pide en la secretaría de la liga su lista de requisitos, el valor de la cuota de afiliación y el calendario de inscripciones del año. Radica la solicitud por escrito y con sello de recibido.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Tu carpeta de afiliación a la liga',
    intro: 'Marca cada documento. Si el club ya está afiliado, úsala para revisar que la liga tenga los datos al día.',
    tituloSalida: 'CARPETA DE AFILIACIÓN A LA LIGA',
    campos: [
      { id: 'estado', etiqueta: 'Situación del club', placeholder: 'Afiliación nueva o club ya afiliado' },
      { id: 'contactoLiga', etiqueta: 'Contacto en la secretaría de la liga', placeholder: 'Nombre y teléfono o correo' },
      { id: 'radicado', etiqueta: 'Fecha de radicación en la liga', tipo: 'date' }
    ],
    requeridos: ['estado'],
    grupos: [
      { nombre: 'Documentos del club', items: [
        { t: 'Solicitud de afiliación firmada por el presidente o responsable.', nota: 'Dirígela al órgano de administración de la liga.' },
        { t: 'Copia de la resolución de reconocimiento deportivo vigente.', nota: 'Si venció o está por vencer, renuévala primero (lección L2.2).' },
        { t: 'Listado de afiliados con fecha de nacimiento, sexo, dirección y teléfono.', nota: 'Revisa el mínimo de deportistas. Entrégalo solo a la liga, por un canal seguro.' },
        { t: 'Acta de elección de los órganos (administración, control si hay, y disciplina).', nota: 'Es el acta de la asamblea que los eligió.' },
        { t: 'Acta de distribución de cargos y del tercer miembro de la comisión disciplinaria, en original o copia autenticada.', nota: 'Autentícala en notaría antes de ir.' },
        { t: 'Estatutos aprobados por la asamblea.', nota: 'Que estén actualizados a la Resolución 1286 de 2024 (lección L2.3).' },
        { t: 'Constancia de que conocemos y acatamos los estatutos y reglamentos de la liga.', nota: 'Pide a la liga sus estatutos y reglamentos vigentes.' }
      ] },
      { nombre: 'Datos de contacto', items: [
        { t: 'Dirección, teléfono y correo de la oficina del club.', nota: 'Usa un correo del club, no uno personal que se pierda si cambia la junta.' },
        { t: 'Dirección del escenario donde entrena el club.', nota: 'Si es una cancha pública, indica cuál.' }
      ] },
      { nombre: 'Requisitos de la liga y casos especiales', items: [
        { t: 'Tenemos por escrito los requisitos propios de la liga y pagamos la cuota de afiliación.', nota: 'Pide el recibo de pago.' },
        { t: 'Si el club tiene personería: certificado de existencia y representación de no más de 3 meses.', nota: 'Si el club no tiene personería, marca “Listo”: no aplica.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'La carpeta está completa: radícala con copia y pide que te sellen el recibido.' : 'Completa lo pendiente antes de radicar y revisa las fechas de inscripción de los torneos.'
  },

  quiz: [
    {
      q: 'Un club nuevo quiere jugar el torneo de la liga este año. Todavía está tramitando su reconocimiento deportivo en la alcaldía. ¿Qué es lo correcto?',
      o: [
        ['Afiliarse ya a la liga con la constancia de radicación del reconocimiento.', 0, 'La norma pide copia de la resolución de reconocimiento vigente, no la constancia de que está en trámite.'],
        ['Terminar el reconocimiento y, con la resolución, solicitar la afiliación a la liga.', 1, 'Correcto. El reconocimiento vigente es requisito para la afiliación (Resolución 1286 de 2024, art. 25).'],
        ['Afiliarse directamente a Difútbol, que no exige reconocimiento.', 0, 'En el fútbol, el club se afilia a la liga departamental, y la liga inscribe a sus jugadores ante la Federación.']
      ]
    },
    {
      q: 'El club tiene personería jurídica. Su certificado de existencia y representación legal es de hace cinco meses. ¿Sirve para la afiliación?',
      o: [
        ['Sí, porque la personería sigue vigente.', 0, 'La personería puede estar vigente, pero la norma pide un certificado reciente.'],
        ['Sí, si lo acompaña de una carta del presidente que confirme que nada ha cambiado.', 0, 'Una carta no reemplaza el certificado actualizado.'],
        ['No: debe tener máximo tres meses de expedido.', 1, 'Así es (Resolución 1286 de 2024, art. 25).']
      ]
    },
    {
      q: 'Un club ya afiliado a la liga cambió de presidente y de tesorero en la asamblea. ¿A quién le debe informar?',
      o: [
        ['Solo a la liga, porque es el organismo al que está afiliado.', 0, 'La liga necesita los datos al día, pero el cambio de órganos también obliga a actualizar el reconocimiento en la alcaldía.'],
        ['A la alcaldía, que actualiza el reconocimiento, y a la liga, para que tenga los datos al día.', 1, 'Correcto. Son dos trámites distintos, ante dos entidades distintas.'],
        ['A nadie hasta la renovación del reconocimiento.', 0, 'El cambio en la administración obliga a pedir la actualización (art. 20), sin esperar la renovación.']
      ]
    }
  ],

  reto: {
    titulo: 'Habla con la liga',
    texto: 'Las fechas de la liga mandan sobre tu calendario.',
    tareas: [
      'Pide a la secretaría de la liga, por escrito, sus requisitos de afiliación y el calendario de inscripciones del año.',
      'Revisa la carpeta con la herramienta y completa lo que falte.',
      'Anota en el calendario del club la fecha de cierre de inscripción del primer torneo del año.'
    ]
  }
};
