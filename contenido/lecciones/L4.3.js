/** Bloque Legal · L4. Afiliaciones · Lección 3: Inscribir jugadores en los torneos. */
export default {
  id: 'L4.3',
  lead: 'Un jugador mal inscrito le puede costar al equipo los puntos o el campeonato. Aquí ves cómo se inscribe un jugador, cuántos jugadores pide cada torneo, cómo se define la categoría y qué pasa con los traslados durante la temporada. Al final te llevas la planilla de tu categoría revisada.',
  momentos: { situacion: 1, clave: 8, herramienta: 3, comprueba: 3 },

  situacion: {
    titulo: 'Los puntos que se perdieron en la mesa',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'La sub-13 de Orlando ganó los tres primeros partidos del torneo. En el cuarto, el club rival presentó una reclamación: uno de sus jugadores había nacido en diciembre de 2012, y la categoría era para nacidos a partir de 2013. “Pero si cumplió 13 apenas en diciembre pasado”, se defendió Orlando.',
      'El equipo perdió los puntos de los partidos donde jugó ese jugador. Y el papá de otro jugador le contó a Orlando que en otro club le habían ofrecido “arreglarle” el registro civil a su hijo para que jugara una categoría menor.'
    ],
    pregunta: {
      titulo: '¿Qué debió revisar Orlando?',
      texto: 'Piensa cómo se define una categoría: ¿por la edad que el jugador cumple o por el año en que nació?'
    }
  },

  tituloClave: 'Inscripción, categorías y traslados',
  ideas: [
    {
      titulo: 'Cómo se inscribe un jugador',
      html: `<ol class="ladder">
          <li><div><h4>El club inscribe al jugador en la liga</h4><p>Solo se inscriben jugadores afiliados al club (lección L4.2). Con la solicitud, el documento de identidad, la foto y el certificado médico (Estatuto del Jugador de la FCF (Res. 2798 de 2011, versión 2018), anexo B). El Estatuto pide autorización de los padres para los menores de 16, pero en la ley colombiana todo menor de 18 actúa por medio de su representante legal: <b>pide su firma para todos los menores</b>.</p></div></li>
          <li><div><h4>La liga lo registra en el sistema de la Federación</h4><p>El registro se hace en <b>COMET</b>, el sistema de la Federación Colombiana de Fútbol que exige el Reglamento Interclubes 2026 de Difútbol (art. 14); confirma en la liga que es el que usa para sus torneos. Allí queda la ficha del jugador, que lo acompaña si cambia de club.</p></div></li>
          <li><div><h4>Se inscribe en cada torneo</h4><p>Cada torneo tiene su reglamento, con fechas, cupos y documentos. En los campeonatos nacionales de Difútbol (Reglamento Interclubes 2026, Res. 06125 de 2025), por ejemplo, <b>sin carné no se juega</b> y el árbitro puede pedir además el documento de identidad (Reglamento Interclubes 2026, art. 19).</p></div></li>
        </ol>
        <p><b>¿Cuántos jugadores?</b> Para constituir el club bastan 10 deportistas (lección L1.2), pero cada torneo fija en su reglamento cuántos jugadores debe tener inscritos cada equipo, como mínimo y como máximo, y cuántos se pueden inscribir o cambiar durante el torneo. Pide el reglamento antes de abrir una categoría: un equipo con el mínimo justo se queda sin jugar si dos jugadores se enferman o se lesionan.</p>
        <p>Los carnés los guarda el <b>delegado</b> del club: se revisan antes de cada partido y no se entregan a los jugadores, para que no se pierdan (bloque Administrativo, A2.3). Si uno se pierde, pregunta en la liga cuánto tarda y cuánto cuesta el duplicado.</p>
        <p class="tip">El presidente del club responde por la veracidad de los datos y debe verificar los documentos en la fuente que los expidió (Reglamento Interclubes 2026, art. 20). El registro civil se verifica con la Registraduría o la notaría que lo expidió: es la mejor defensa ante una reclamación. Firmar una planilla sin revisarla no es un trámite menor.</p>`
    },
    {
      titulo: 'La categoría se define por el año de nacimiento',
      html: `<p>Los reglamentos de Difútbol definen cada categoría por el <b>año de nacimiento</b>, no por la edad que el jugador cumple. Para la temporada 2026 (Reglamento Interclubes 2026, art. 12):</p>
        <div class="cards">
          <div><h4>Sub-13</h4><p>Nacidos a partir del 1 de enero de 2013.</p></div>
          <div><h4>Sub-15</h4><p>Nacidos a partir del 1 de enero de 2011.</p></div>
          <div><h4>Sub-17</h4><p>Nacidos a partir del 1 de enero de 2009.</p></div>
        </div>
        <p class="tip">Regla práctica: <b>año de la temporada menos el número de la categoría</b>. Sub-13 en 2026: 2026 − 13 = 2013. Pero cada torneo de la liga fija sus propias categorías: algunos usan categorías de dos años o mixtas en las edades tempranas. Confírmalas en su reglamento cada temporada.</p>`
    },
    {
      titulo: 'La edad no se negocia',
      html: `<ul>
          <li>En los nacionales, el registro civil debe tener <b>al menos tres años de expedido</b> antes del inicio del campeonato, y en Sub-13, Sub-15 y Sub-17 otro club puede pedir una <b>resonancia magnética</b> para verificar la edad; la paga quien la pide (Reglamento Interclubes 2026, arts. 14 a 16). Es un procedimiento médico sobre un menor: requiere el consentimiento informado de su representante legal, y sus resultados son datos de salud que se guardan con reserva (Ley 1581 de 2012).</li>
          <li>La falsedad en la edad, la adulteración del registro civil y la suplantación de jugadores son <b>faltas graves</b>: el equipo pierde los puntos y puede ser expulsado del campeonato (arts. 82 y 84). Quien falsifica documentos puede ser suspendido <b>hasta por cinco años</b> (art. 96).</li>
          <li>Además, alterar un registro civil es un delito, y el que más pierde es el jugador: compite con jugadores menores, aprende menos y queda con un documento falso.</li>
        </ul>
        <p class="tip"><b>Documentos recientes.</b> Un jugador migrante o un colombiano nacido en el exterior puede tener un registro civil expedido hace poco, aunque su edad sea real, y la regla de los tres años lo puede dejar por fuera de un nacional. Pregunta con tiempo en la liga cómo prueba su edad, qué documentos del país de origen sirven y si necesitan apostilla. Pregunta también qué pasa si la familia no da el consentimiento para la resonancia, y explícaselo antes de inscribirlo en un nacional.</p>
        <p class="tip">Si una familia te propone “arreglar” la edad de un jugador, la respuesta es no. Explícale que el jugador puede quedar sancionado y el club también. Y si sabes que otro club ofrece falsificar documentos, infórmalo a la liga: perjudica a todos los que compiten limpio.</p>`
    },
    {
      titulo: 'Traslados durante la temporada',
      html: `<ul>
          <li>Un jugador solo puede estar inscrito en <b>un club a la vez</b>, y el Estatuto del Jugador de la FCF (Res. 2798 de 2011, versión 2018) limita a dos los clubes por temporada (art. 6). En el reglamento de la FIFA la regla general es un poco distinta: hasta tres clubes registrados en una temporada, con partidos oficiales en máximo dos. Antes de prometerle algo a una familia, confirma en la liga la regla vigente.</li>
          <li>No se puede pedir la transferencia mientras se juega un campeonato oficial. Si el jugador es menor de 18, la solicitud la firma su representante legal (Estatuto, anexo D).</li>
          <li>Ojo con las deudas: el Estatuto del Jugador (anexo D) dice que las deudas de cuotas con el club <b>no impiden la transferencia</b> en la Federación. Con un menor, prima su interés superior: la deuda no se cobra reteniéndolo (lección L4.2). Las reglas completas de la transferencia, en el capítulo L5.</li>
        </ul>`
    },
    {
      titulo: 'Jugadores extranjeros menores de edad',
      html: `<p>En La Guajira es común entrenar a jugadores venezolanos. El Reglamento de la FIFA sobre el Estatuto y la Transferencia de Jugadores (art. 19) protege a los menores: prohíbe su transferencia internacional y también la <b>primera inscripción de un menor extranjero</b>, aunque nunca haya jugado federado en su país, salvo excepciones. Las que más aplican aquí:</p>
        <div class="cards">
          <div><h4>Los padres se trasladaron</h4><p>La familia llegó a Colombia por razones ajenas al fútbol, como trabajo o protección. Es la excepción típica de las familias migrantes.</p></div>
          <div><h4>Zona de frontera</h4><p>El jugador vive a máximo 50 km de la frontera, el club está a máximo 50 km del otro lado, entre la casa y el club no hay más de 100 km, el jugador sigue viviendo con sus padres y <b>las dos federaciones dan su consentimiento</b>. Es para el jugador que vive del otro lado y cruza a entrenar, por ejemplo desde Paraguachón a Maicao. El que ya vive en Colombia entra normalmente por la excepción de los padres trasladados.</p></div>
          <div><h4>Cinco años en el país</h4><p>Si el menor ha vivido al menos cinco años seguidos en Colombia, la restricción de primera inscripción no aplica.</p></div>
        </div>
        <p>Hay también una excepción humanitaria para menores que salieron de su país sin sus padres y están protegidos. Si el jugador tiene <b>menos de 10 años</b>, la Federación verifica la excepción sin pedir aprobación a la FIFA; desde los 10 años, por regla general, se necesita aprobación de la FIFA.</p>
        <p><b>Antes de inscribirlo en un torneo oficial:</b></p>
        <ol class="docs">
          <li>Confirma con la liga si necesita aprobación de la Federación o de la FIFA.</li>
          <li>Reúne los documentos que prueban por qué vive en Colombia y su documento migratorio.</li>
          <li>No lo inscribas sin la aprobación: el equipo puede perder los puntos.</li>
          <li>Guarda copia de la aprobación en el expediente del jugador: si se va a otro club, ese club la va a necesitar.</li>
        </ol>
        <p class="tip">Mientras tanto, <b>el jugador puede entrenar y jugar amistosos con el club</b>. La regla de la FIFA limita la inscripción en competencias oficiales, no su derecho a hacer deporte.</p>`
    }
  ],

  herramienta: {
    tipo: 'categorias',
    titulo: 'Revisa la planilla de tu categoría',
    intro: 'Escribe a cada jugador con un código (el dorsal o sus iniciales, no su nombre) y su fecha de nacimiento. La herramienta te dice quiénes pueden jugar la categoría, si llegas al mínimo del reglamento y qué documentos faltan.'
  },

  quiz: [
    {
      q: 'Temporada 2026, categoría Sub-15. Un jugador nació el 20 de diciembre de 2010 y cumple 15 años a fin de año. ¿Puede jugar?',
      o: [
        ['Sí, porque durante casi toda la temporada tiene 14 años.', 0, 'La categoría no se define por la edad durante la temporada, sino por el año de nacimiento.'],
        ['No: la Sub-15 de 2026 es para nacidos a partir del 1 de enero de 2011.', 1, 'Correcto. 2026 − 15 = 2011 (Reglamento Interclubes 2026 de Difútbol, art. 12).'],
        ['Sí, si el club presenta una carta explicando que nació en diciembre.', 0, 'No hay excepción por el mes de nacimiento.']
      ]
    },
    {
      q: 'Un jugador de tu club quiere irse a otro club a mitad del torneo oficial, que todavía se está jugando. ¿Qué es correcto?',
      o: [
        ['Puede irse cuando quiera, porque es aficionado y no tiene contrato.', 0, 'Ser aficionado no cambia la regla: el Estatuto del Jugador de la FCF no permite pedir la transferencia mientras se juega un campeonato oficial.'],
        ['Puede irse si su nuevo club paga los derechos de formación.', 0, 'Los derechos de formación aplican en otros momentos, como cuando un jugador firma como profesional (capítulo L5). No resuelven el problema del campeonato en curso.'],
        ['Debe esperar a que termine el campeonato para pedir la transferencia.', 1, 'Así es (Estatuto del Jugador de la FCF (Res. 2798 de 2011, versión 2018), anexo D).']
      ]
    },
    {
      q: 'En una reclamación, se demuestra que un club inscribió a un jugador con el registro civil alterado. ¿Qué puede pasar?',
      o: [
        ['Solo una amonestación al club, porque fue la familia la que alteró el documento.', 0, 'El presidente del club responde por la veracidad de los datos y debe verificar los documentos.'],
        ['Pérdida de los puntos, posible expulsión del equipo del campeonato y suspensión de hasta cinco años para quien falsificó.', 1, 'Correcto (Reglamento Interclubes 2026 de Difútbol, arts. 82, 84 y 96).'],
        ['Nada, si el jugador se retira antes de que termine el campeonato.', 0, 'Los partidos donde jugó pueden anularse igual.']
      ]
    },
    {
      q: 'Un jugador venezolano de 11 años llegó a Maicao hace dos años con sus padres, que trabajan en el comercio. Nunca jugó federado. Quieres inscribirlo en el torneo de la liga. ¿Qué es lo correcto?',
      o: [
        ['Inscribirlo de una vez: como nunca jugó federado, no hay transferencia y la regla de la FIFA no aplica.', 0, 'La regla también cubre la primera inscripción de un menor extranjero que no lleva cinco años en el país.'],
        ['No dejarlo entrenar con el club hasta que la FIFA lo apruebe.', 0, 'La regla limita la inscripción en competencias oficiales, no su derecho a entrenar y jugar amistosos.'],
        ['Reunir las pruebas de que la familia llegó por razones ajenas al fútbol y pedir a la liga que tramite la aprobación antes de inscribirlo.', 1, 'Correcto. Es la excepción por traslado de los padres; como tiene más de 10 años, por regla general se necesita aprobación de la FIFA (art. 19).']
      ]
    }
  ],

  reto: {
    titulo: 'Revisa tu planilla',
    texto: 'Revisar antes de inscribir es más fácil que defenderse de una reclamación.',
    tareas: [
      'Pide a la liga el reglamento del próximo torneo y confirma los años de nacimiento de tu categoría y el mínimo de jugadores inscritos.',
      'Pasa tu lista de jugadores por la herramienta y revisa a los que salgan con alerta.',
      'Verifica el registro civil original de los jugadores que llegaron este año.'
    ]
  }
};
