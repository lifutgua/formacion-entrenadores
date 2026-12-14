/** Bloque Legal · L3. Afiliación e inscripción · Lección 3: Inscribir jugadores en los torneos. */
export default {
  id: 'L3.3',
  lead: 'Un jugador mal inscrito le puede costar al equipo los puntos o el campeonato. Aquí ves cómo se inscribe un jugador, cómo se define la categoría y qué pasa con los traslados durante la temporada. Al final te llevas la planilla de tu categoría revisada.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'Los puntos que se perdieron en la mesa',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'La sub-13 de Orlando ganó los tres primeros partidos del torneo. En el cuarto, el club rival presentó una reclamación: uno de sus jugadores había nacido en diciembre de 2012, y la categoría era para nacidos a partir de 2013. “Pero si apenas cumple 13 este año”, se defendió Orlando.',
      'El equipo perdió los puntos de los partidos donde jugó ese jugador. Y el papá de otro niño le contó a Orlando que en otro club le habían ofrecido “arreglarle” el registro civil a su hijo para que jugara una categoría menor.'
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
          <li><div><h4>El club inscribe al jugador en la liga</h4><p>Con la solicitud, el documento de identidad, la foto, el certificado médico y, si es menor de 16 años, la autorización de los padres o representantes (Estatuto del Jugador de la FCF, anexo B).</p></div></li>
          <li><div><h4>La liga lo registra en el sistema de la Federación</h4><p>El registro se hace en <b>COMET</b>, el sistema de la Federación Colombiana de Fútbol. Allí queda la ficha del jugador, que lo acompaña si cambia de club.</p></div></li>
          <li><div><h4>Se inscribe en cada torneo</h4><p>Cada torneo tiene su reglamento, con fechas, cupos y documentos. En los campeonatos nacionales de Difútbol, por ejemplo, <b>sin carné no se juega</b> y el árbitro puede pedir además el documento de identidad (Reglamento Interclubes 2026, art. 19).</p></div></li>
        </ol>
        <p class="tip">El presidente del club responde por la veracidad de los datos y debe verificar los documentos en la fuente que los expidió (Reglamento Interclubes 2026, art. 20). Firmar una planilla sin revisarla no es un trámite menor.</p>`
    },
    {
      titulo: 'La categoría se define por el año de nacimiento',
      html: `<p>Los reglamentos de Difútbol definen cada categoría por el <b>año de nacimiento</b>, no por la edad que el jugador cumple. Para la temporada 2026 (Reglamento Interclubes 2026, art. 12):</p>
        <div class="cards">
          <div><h4>Sub-13</h4><p>Nacidos a partir del 1 de enero de 2013.</p></div>
          <div><h4>Sub-15</h4><p>Nacidos a partir del 1 de enero de 2011.</p></div>
          <div><h4>Sub-17</h4><p>Nacidos a partir del 1 de enero de 2009.</p></div>
        </div>
        <p class="tip">Regla práctica: <b>año de la temporada menos el número de la categoría</b>. Sub-13 en 2026: 2026 − 13 = 2013. Pero cada torneo de la liga fija sus propias categorías: confírmalas en su reglamento.</p>`
    },
    {
      titulo: 'La edad no se negocia',
      html: `<ul>
          <li>En los nacionales, el registro civil debe tener <b>al menos tres años de expedido</b> antes del inicio del campeonato, y en Sub-13, Sub-15 y Sub-17 otro club puede pedir una <b>resonancia magnética</b> para verificar la edad; la paga quien la pide (Reglamento Interclubes 2026, arts. 14 a 16).</li>
          <li>La falsedad en la edad, la adulteración del registro civil y la suplantación de jugadores son <b>faltas graves</b>: el equipo pierde los puntos y puede ser expulsado del campeonato (arts. 82 y 84). Quien falsifica documentos puede ser suspendido <b>hasta por cinco años</b> (art. 96).</li>
          <li>Además, alterar un registro civil es un delito, y el que más pierde es el jugador: compite con niños menores, aprende menos y queda con un documento falso.</li>
        </ul>
        <p class="tip">Si una familia te propone “arreglar” la edad de un jugador, la respuesta es no. Explícale que el jugador puede quedar sancionado y el club también.</p>`
    },
    {
      titulo: 'Traslados durante la temporada',
      html: `<ul>
          <li>Un jugador solo puede estar inscrito en <b>un club a la vez</b>, y en máximo dos clubes por temporada (Estatuto del Jugador de la FCF, art. 6).</li>
          <li>No se puede pedir la transferencia mientras se juega un campeonato oficial. Si el jugador es menor de 18, la solicitud la firma su representante legal (anexo D).</li>
          <li>Ojo con una diferencia entre normas: la Resolución 1286 de 2024 pide paz y salvo para la carta de libertad (art. 26), pero el Estatuto del Jugador dice que las deudas de cuotas con el club <b>no impiden la transferencia</b> en la Federación. Si un club retiene a un jugador por deudas, consulta a la liga.</li>
          <li><b>Jugadores extranjeros menores de edad</b>, por ejemplo niños venezolanos que viven en La Guajira: las reglas de la FIFA protegen a los menores y limitan su inscripción internacional (Reglamento sobre el Estatuto y la Transferencia de Jugadores, art. 19). Antes de inscribirlos, pregunta en la liga qué procedimiento aplica.</li>
        </ul>`
    }
  ],

  herramienta: {
    tipo: 'categorias',
    titulo: 'Revisa la planilla de tu categoría',
    intro: 'Escribe tus jugadores con su fecha de nacimiento. La herramienta te dice quiénes pueden jugar la categoría y te deja la lista de documentos por revisar.'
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
        ['Puede irse cuando quiera, porque la carta de libertad no tiene costo.', 0, 'La carta no tiene costo, pero el Estatuto del Jugador no permite pedir la transferencia mientras se juega un campeonato oficial.'],
        ['Puede irse si su nuevo club paga los derechos de formación.', 0, 'Los derechos de formación aplican en otros momentos, como cuando un jugador firma como profesional (capítulo L9). No resuelven el problema del campeonato en curso.'],
        ['Debe esperar a que termine el campeonato para pedir la transferencia.', 1, 'Así es (Estatuto del Jugador de la FCF, anexo D).']
      ]
    },
    {
      q: 'En una reclamación, se demuestra que un club inscribió a un jugador con el registro civil alterado. ¿Qué puede pasar?',
      o: [
        ['Solo una amonestación al club, porque fue la familia la que alteró el documento.', 0, 'El presidente del club responde por la veracidad de los datos y debe verificar los documentos.'],
        ['Pérdida de los puntos, posible expulsión del equipo del campeonato y suspensión de hasta cinco años para quien falsificó.', 1, 'Correcto (Reglamento Interclubes 2026 de Difútbol, arts. 82, 84 y 96).'],
        ['Nada, si el jugador se retira antes de que termine el campeonato.', 0, 'Los partidos donde jugó pueden anularse igual.']
      ]
    }
  ],

  reto: {
    titulo: 'Revisa tu planilla',
    texto: 'Revisar antes de inscribir es más fácil que defenderse de una reclamación.',
    tareas: [
      'Pide a la liga el reglamento del próximo torneo y confirma los años de nacimiento de tu categoría.',
      'Pasa tu lista de jugadores por la herramienta y revisa a los que salgan con alerta.',
      'Verifica el registro civil original de los jugadores que llegaron este año.'
    ]
  }
};
