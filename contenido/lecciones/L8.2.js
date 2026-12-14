/** Bloque Legal · L8. Contratación · Lección 2: El acuerdo por escrito: qué debe decir. */
export default {
  id: 'L8.2',
  lead: 'Un acuerdo por escrito evita malentendidos y protege a todos: al club, a quien trabaja y a los jugadores. Aquí ves qué debe decir un contrato de servicios o un acuerdo de voluntariado, y qué cláusulas de protección no pueden faltar. Al final te llevas una minuta lista para revisar con un abogado.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'El contrato de internet',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Un club de Riohacha descargó de internet un “contrato de prestación de servicios” para su nuevo entrenador. Decía que el entrenador cumpliría horario de 2 a 6 de la tarde, “bajo la dirección del presidente”, y no decía nada sobre seguridad social ni sobre los jugadores.',
      'Meses después hubo una denuncia contra el entrenador. El club quiso apartarlo mientras se investigaba, pero el contrato no decía nada sobre eso, y el entrenador amenazó con demandar.'
    ],
    pregunta: {
      titulo: '¿Qué le faltaba y qué le sobraba al contrato?',
      texto: 'Piensa en lo que convierte un contrato de servicios en uno de trabajo, y en lo que necesitaba el club para proteger a los jugadores.'
    }
  },

  tituloClave: 'Un buen acuerdo protege a todos',
  ideas: [
    {
      titulo: 'Lo que debe decir un contrato de servicios',
      html: `<ol class="ladder">
          <li><div><h4>Objeto y entregables</h4><p>Qué servicio presta y qué entrega, por ejemplo la planificación mensual de una categoría. No “cumplir horario bajo la dirección del presidente”: eso es subordinación (Código Sustantivo del Trabajo, art. 23).</p></div></li>
          <li><div><h4>Plazo, valor y forma de pago</h4><p>Contra cuenta de cobro o factura y la planilla de seguridad social (lecciones L7.3 y L8.3).</p></div></li>
          <li><div><h4>Seguridad social</h4><p>Si gana un salario mínimo o más, cotiza sobre el 40% del valor mensual; si gana menos, revísalo con el contador. Afiliación a la ARL si dura más de un mes.</p></div></li>
          <li><div><h4>Terminación</h4><p>Con cuántos días de aviso, y la terminación inmediata si incumple las reglas de protección.</p></div></li>
        </ol>
        <p class="tip">Un contrato de trabajo a término fijo o por obra también tiene que ser escrito; si no, se entiende a término indefinido, y el de término fijo no puede pasar de cuatro años (Código Sustantivo del Trabajo, art. 46, modificado por la Ley 2466 de 2025). Algunas medidas con trabajadores, como las sanciones, deben estar en el reglamento interno de trabajo: pregunta al asesor si el club debe tenerlo. El periodo de prueba se pacta por escrito y no puede pasar de dos meses (arts. 77 y 78). El contrato de trabajo hazlo con un abogado o contador laboral.</p>`
    },
    {
      titulo: 'Las cláusulas de protección que no pueden faltar',
      html: `<div class="cards">
          <div><h4>Consulta de inhabilidades</h4><p>Autorización para consultar el registro al vincularse y cada cuatro meses (Ley 1918 de 2018; lección L4.1). Es también una autorización de tratamiento de datos (Ley 1581 de 2012).</p></div>
          <div><h4>Compromiso de conducta</h4><p>Las reglas del club: dos adultos, canales del equipo, sin castigos físicos, aviso en 24 horas (lecciones L4.1 y L4.2).</p></div>
          <div><h4>Separación preventiva</h4><p>Que el club pueda apartarlo del contacto con los jugadores ante una denuncia, como medida preventiva y no como sanción (lección L4.3). Si es contratista o voluntario, se pacta en el acuerdo. Si es trabajador, la forma segura es asignarle otras funciones sin contacto con los jugadores o darle una licencia remunerada: una suspensión sin pago es una sanción y necesita debido proceso.</p></div>
          <div><h4>Datos e imagen</h4><p>Reserva de los datos de los jugadores y nada de fotos fuera de los canales del club (lecciones L6.1 y L6.3).</p></div>
          <div><h4>Registro de entrenador</h4><p>Si entrena, su inscripción en el Registro de Entrenadores Deportivos (Ley 2210 de 2022, art. 7).</p></div>
        </div>`
    },
    {
      titulo: 'El acuerdo de voluntariado',
      html: `<ul>
          <li>La ley no exige un acuerdo individual escrito con cada voluntario, pero sí que el club tenga un reglamento de voluntariado con sus derechos y deberes, a la vista, y un registro de voluntarios (Decreto 4290 de 2005, arts. 2 y 3).</li>
          <li>Un acuerdo escrito es la mejor forma de dejar claras las tareas, que no hay remuneración y que el voluntario acepta las reglas de protección.</li>
          <li>El voluntario puede pedir una certificación de los servicios que prestó (Ley 720 de 2001, art. 7).</li>
        </ul>`
    }
  ],

  herramienta: {
    tipo: 'minuta',
    titulo: 'Genera la minuta',
    intro: 'Escoge si es un contrato de prestación de servicios o un acuerdo de voluntariado y completa los datos. La minuta incluye las cláusulas de protección. Revísala con un abogado antes de firmarla.'
  },

  quiz: [
    {
      q: 'Un “contrato de prestación de servicios” dice que el entrenador cumplirá horario de 2 a 6 “bajo la dirección del presidente”. ¿Qué riesgo tiene?',
      o: [
        ['Ninguno: lo que importa es que se llame “prestación de servicios”.', 0, 'El nombre no cambia la realidad (Código Sustantivo del Trabajo, art. 23).'],
        ['Que describe subordinación, y con pago y trabajo personal la relación sería un contrato de trabajo.', 1, 'Correcto. El contrato de servicios debe describir autonomía y entregables.'],
        ['Que el horario es muy corto.', 0, 'El problema no es la duración, sino la subordinación.']
      ]
    },
    {
      q: 'Hay una denuncia contra un entrenador contratista. ¿Qué le permite al club apartarlo de los jugadores sin violar el contrato?',
      o: [
        ['Una cláusula de separación preventiva pactada en el contrato.', 1, 'Así es: permite actuar rápido, como medida preventiva y no como sanción. Con un trabajador sería distinto: otras funciones o licencia remunerada, nunca una suspensión sin pago.'],
        ['Nada: tiene que esperar a que haya una condena.', 0, 'La protección de los jugadores no espera a la condena; por eso conviene pactar la cláusula.'],
        ['Publicar la denuncia para justificar la decisión.', 0, 'La reserva protege al jugador y a la investigación (lección L4.3).']
      ]
    }
  ],

  reto: {
    titulo: 'Pon por escrito los acuerdos',
    texto: 'Lo que no está escrito se discute.',
    tareas: [
      'Genera la minuta para cada entrenador o voluntario que no tenga un acuerdo escrito.',
      'Revisa los contratos actuales y quita lo que describa horario impuesto u órdenes en un contrato de servicios.',
      'Lleva las minutas a un abogado antes de firmarlas.'
    ]
  }
};
