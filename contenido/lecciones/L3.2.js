/** Bloque Legal · L3. Afiliación e inscripción · Lección 2: Afiliar jugadores al club. */
export default {
  id: 'L3.2',
  lead: 'Un jugador que entrena con tu club no siempre está afiliado. Aquí ves qué pide la norma para afiliarlo, qué hacer si viene de otro club y qué pasa después. Al final te llevas el expediente de afiliación que puedes usar con cada jugador nuevo.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'El jugador que “ya era nuestro”',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'A mitad de año llegó a la sub-15 de Wilmer un jugador de otro club del municipio. La familia pagó la mensualidad, el jugador empezó a entrenar y a la semana ya jugaba los partidos amistosos.',
      'Cuando Wilmer quiso inscribirlo en el torneo, el otro club dijo que el jugador seguía afiliado allá y no le daba la carta de libertad. Además, en la carpeta no había certificado médico ni constancia de EPS. Y la semana anterior el jugador se había torcido un tobillo en un amistoso.'
    ],
    pregunta: {
      titulo: '¿Qué faltó?',
      texto: 'El jugador entrenaba y pagaba, pero piensa si de verdad estaba afiliado a tu club y qué riesgo corrió el club mientras tanto.'
    }
  },

  tituloClave: 'Afiliar a un jugador paso a paso',
  ideas: [
    {
      titulo: 'Dos clases de afiliados',
      html: `<div class="cards">
          <div><h4>Afiliados constituyentes</h4><p>Los que fundaron el club y firmaron el acta de constitución (Resolución 1286 de 2024, art. 5).</p></div>
          <div><h4>Afiliados posteriores</h4><p>Todos los que entran después. Necesitan una <b>resolución de afiliación</b> del club, después de cumplir los requisitos de la ley y de los estatutos (art. 5). Esa resolución se informa a la alcaldía dentro de los <b>cinco días</b> siguientes (art. 18).</p></div>
        </div>
        <p class="tip">Entrenar con el club no es estar afiliado. Hasta que exista la resolución, el jugador no hace parte del club y no lo puedes inscribir a su nombre.</p>`
    },
    {
      titulo: 'Los requisitos para afiliar a un jugador',
      html: `<p>El artículo 6 de la Resolución 1286 de 2024 pide:</p>
        <ol class="docs">
          <li>Solicitud escrita con nombres, documento, domicilio, fecha y lugar de nacimiento. Si el jugador es menor de edad, la presenta <b>su representante legal</b>.</li>
          <li>Copia del documento de identidad.</li>
          <li>Certificado de afiliación a <b>seguridad social en salud</b>.</li>
          <li>Certificado médico de <b>aptitud físico-deportiva</b>.</li>
          <li>Autorización de transferencia del club anterior, si venía de otro club.</li>
          <li>Compromiso de cumplir la Ley 181 de 1995 y el Decreto Ley 1228 de 1995.</li>
          <li>Aceptación de las normas antidopaje.</li>
          <li>Pago de la cuota de afiliación, si la asamblea la aprobó.</li>
          <li>Los demás requisitos de los estatutos del club.</li>
        </ol>
        <p class="tip">Sin EPS y sin certificado médico, el jugador no cumple los requisitos. Si se lesiona en un partido, el club queda expuesto. Si una familia no tiene EPS, oriéntala para afiliarse al régimen subsidiado en la secretaría de salud de la alcaldía.</p>`
    },
    {
      titulo: 'Si el jugador viene de otro club',
      html: `<ul>
          <li>Necesita la <b>autorización del club anterior</b> (carta de libertad). Para pedirla, el jugador presenta paz y salvo y renuncia por escrito; si es menor, la firma su representante legal (art. 26).</li>
          <li>El club anterior <b>no puede cobrar por la carta</b>, y solo puede negarla si el retiro afecta su participación en el calendario oficial (art. 26).</li>
          <li>¿Y si el jugador debe cuotas? La Resolución 1286 pide paz y salvo, pero el Estatuto del Jugador de la FCF dice que las deudas de cuotas <b>no impiden la transferencia</b> en la Federación. Lo sano es que la familia pague lo que debe y que el club no use la deuda para retener al jugador. Si hay conflicto, consulta a la liga.</li>
          <li>Si el club anterior no tiene reconocimiento vigente ni estructura que funcione, y lleva más de <b>seis meses inactivo</b>, el jugador puede hacer una declaración extrajudicial ante notaría, con copia a la entidad de deportes del municipio, y afiliarse a otro club (art. 6, parágrafo).</li>
        </ul>
        <p class="tip">No pongas a jugar a un jugador que viene de otro club hasta tener la carta. Te ahorras conflictos con el otro club y con la liga.</p>`
    },
    {
      titulo: 'Después de la afiliación',
      html: `<ul>
          <li>Informa la afiliación a la entidad de deportes del municipio dentro de los cinco días siguientes.</li>
          <li>Inscribe al jugador en la liga para los torneos (lección L3.3).</li>
          <li>Guarda el expediente de cada jugador: tiene datos de un menor, así que necesitas la autorización de la familia para tratarlos y debes guardarlos con cuidado (Ley 1581 de 2012).</li>
          <li>La desafiliación por no pagar cuotas puede ser automática, pero los estatutos deben decir cuándo. Otras sanciones las decide la comisión disciplinaria (art. 5).</li>
        </ul>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Expediente de afiliación de un jugador',
    intro: 'Úsalo con cada jugador nuevo. Copia el resultado y guárdalo con sus documentos.',
    tituloSalida: 'EXPEDIENTE DE AFILIACIÓN DEL JUGADOR',
    campos: [
      { id: 'jugador', etiqueta: 'Nombre del jugador', placeholder: 'Nombres y apellidos' },
      { id: 'nacimiento', etiqueta: 'Fecha de nacimiento', tipo: 'date' },
      { id: 'acudiente', etiqueta: 'Representante legal (si es menor)', placeholder: 'Nombre y parentesco' },
      { id: 'clubAnterior', etiqueta: 'Club anterior', placeholder: 'Escribe “ninguno” si es su primer club' }
    ],
    requeridos: ['jugador', 'clubAnterior'],
    grupos: [
      { nombre: 'Solicitud e identidad', items: [
        { t: 'Solicitud escrita firmada por el representante legal.', nota: 'Con nombres, documento, domicilio, fecha y lugar de nacimiento.' },
        { t: 'Copia del documento de identidad (registro civil o tarjeta de identidad).', nota: 'Verifica que la fecha de nacimiento coincida con la solicitud.' },
        { t: 'Autorización firmada para el tratamiento de datos e imagen.', nota: 'Ley 1581 de 2012: la firma el representante legal.' }
      ] },
      { nombre: 'Salud', items: [
        { t: 'Certificado de afiliación a EPS.', nota: 'Si no tiene, orienta a la familia a la secretaría de salud de la alcaldía para afiliarse al régimen subsidiado.' },
        { t: 'Certificado médico de aptitud físico-deportiva.', nota: 'Pregunta en el puesto de salud o en la EPS.' }
      ] },
      { nombre: 'Compromisos y cuota', items: [
        { t: 'Compromiso de cumplir la Ley 181 de 1995 y el Decreto Ley 1228 de 1995, y aceptación de las normas antidopaje.', nota: 'Pueden ir en el mismo formato de solicitud.' },
        { t: 'Cuota de afiliación pagada (solo si la aprobó la asamblea).', nota: 'Si no hay cuota aprobada, marca “Listo”: no aplica.' }
      ] },
      { nombre: 'Si viene de otro club', items: [
        { t: 'Carta de libertad o autorización del club anterior (o declaración extrajudicial si ese club lleva más de 6 meses inactivo).', nota: 'Si es su primer club, marca “Listo”: no aplica.' }
      ] },
      { nombre: 'Cierre', items: [
        { t: 'Resolución de afiliación expedida por el club.', nota: 'La firma el órgano de administración, según los estatutos.' },
        { t: 'Afiliación informada a la entidad de deportes del municipio (dentro de 5 días).', nota: 'Guarda la constancia de envío.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El jugador está afiliado y su expediente está completo.' : 'Todavía no está afiliado: no lo inscribas en torneos hasta completar lo pendiente.'
  },

  quiz: [
    {
      q: 'El club anterior de un jugador le pide $50.000 “por la carta de libertad”. ¿Qué es correcto?',
      o: [
        ['Es válido si la asamblea de ese club aprobó el cobro.', 0, 'La asamblea solo aprueba cuotas de afiliación, de sostenimiento y para competencias (art. 27). La carta de libertad no tiene costo (art. 26).'],
        ['Es válido porque el club invirtió en la formación del jugador.', 0, 'Los derechos de formación aplican en otros momentos, como cuando un jugador firma como profesional (capítulo L9). No se cobran en una carta de libertad.'],
        ['La carta no tiene costo. Si el jugador debe cuotas aprobadas, esa es otra cuenta.', 1, 'Correcto (Resolución 1286 de 2024, art. 26, parágrafo).']
      ]
    },
    {
      q: 'Un jugador de 14 años viene de un club que no entrena desde hace ocho meses y no tiene reconocimiento vigente. Nadie de ese club responde. ¿Qué puede hacer?',
      o: [
        ['Esperar a que el club anterior se reactive y le dé la carta de libertad.', 0, 'La norma prevé una salida para no dejar al jugador sin club.'],
        ['Afiliarse a tu club sin ningún documento, porque el club anterior ya no existe.', 0, 'Necesita dejar constancia de la situación del club anterior.'],
        ['Hacer, por medio de su representante legal, una declaración extrajudicial ante notaría, con copia a la entidad de deportes del municipio.', 1, 'Así es (Resolución 1286 de 2024, art. 6, parágrafo).']
      ]
    },
    {
      q: 'Una familia quiere afiliar a su hijo, pero no tiene EPS. Propone firmar una carta en la que asume cualquier lesión. ¿Qué haces?',
      o: [
        ['La aceptas: con la carta firmada el club queda protegido.', 0, 'Una carta así no reemplaza un requisito de la norma ni garantiza la atención del jugador.'],
        ['Lo dejas entrenar, pero sin jugar partidos, hasta que tenga EPS.', 0, 'Puede lesionarse igual en el entrenamiento. El requisito es para afiliar al jugador, no solo para competir.'],
        ['Le explicas que la afiliación a seguridad social es requisito y la orientas para afiliarse al régimen subsidiado.', 1, 'Correcto. El certificado de seguridad social en salud es requisito (art. 6, numeral 3).']
      ]
    }
  ],

  reto: {
    titulo: 'Revisa los expedientes',
    texto: 'Un jugador que entrena sin estar afiliado es un riesgo para él y para el club.',
    tareas: [
      'Haz la lista de los jugadores de tu categoría y marca cuáles tienen resolución de afiliación.',
      'Revisa con la herramienta el expediente de un jugador que haya llegado este año.',
      'Para los que no tienen EPS o certificado médico, acuerda con las familias una fecha para traerlos.'
    ]
  }
};
