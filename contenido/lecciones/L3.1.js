/** Bloque Legal · L3. Estatutos y gobierno del club · Lección 1: Qué deben decir los estatutos. */
export default {
  id: 'L3.1',
  lead: 'Los estatutos son las reglas de juego del club: quién decide, cómo se elige, qué se cobra y qué pasa cuando hay un problema. Aquí ves los temas que exige la norma y los que conviene agregar para que el club funcione de verdad. Al final te llevas la revisión de los estatutos de tu club.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'Los estatutos copiados de internet',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Para fundar el club, la junta de Wilmer, en Fonseca, bajó de internet los estatutos de un club de otra ciudad y les cambió el nombre. Decían que la junta tenía siete miembros, que la asamblea se convocaba por carta certificada y que para reformar los estatutos se necesitaba la asistencia del 80 % de los afiliados.',
      'Dos años después, el club quiere reformarlos: la junta nunca ha tenido más de tres personas y las familias se comunican por WhatsApp. Pero a ninguna asamblea ha llegado el 80 %, así que no pueden cambiar ni la regla que les impide cambiarlos.'
    ],
    pregunta: {
      titulo: 'Antes de seguir',
      texto: '¿Alguien en tu club ha leído completos los estatutos? ¿Sabrías decir cuántos afiliados se necesitan para reformarlos?'
    }
  },

  tituloClave: 'Los estatutos, según la Resolución 410 de 2026',
  ideas: [
    {
      titulo: 'Los 11 temas que exige la norma',
      html: `<p>El artículo 30 de la Resolución 410 de 2026 del Ministerio del Deporte pide que los estatutos regulen como mínimo:</p>
        <div class="cards">
          <div><h4>El club</h4><p>1. Nombre (con “Club Deportivo” o “Club Promotor”, art. 4), objeto, domicilio, colores y actividades. 6. Cómo se fija o cambia el domicilio. 11. Causales de disolución y liquidación.</p></div>
          <div><h4>Los afiliados</h4><p>2. Derechos y deberes, y condiciones de admisión, retiro y suspensión.</p></div>
          <div><h4>El gobierno</h4><p>3. Estructura y funciones de la asamblea, la administración y la comisión disciplinaria (y del control, si lo hay). 4. Clases de asamblea, convocatoria y quórum. 5. Representación legal. 10. Cómo se eligen los órganos.</p></div>
          <div><h4>Las reglas y la plata</h4><p>7. Cómo se reforman los estatutos y los reglamentos. 8. Cómo se conforma el patrimonio: cuotas, donaciones, servicios, bienes y rendimientos (Decreto 1085 de 2015, art. 2.3.4.1). 9. Cómo se administran y manejan los fondos.</p></div>
        </div>
        <p class="tip">No copies los estatutos de otro club sin leerlos. Pide en la oficina de deportes de tu municipio, o en la liga, un modelo actualizado a la Resolución 410 de 2026 y ajústalo a tu club. Si el club tiene personería jurídica, cada reforma se inscribe ante la Gobernación (lección L2.3).</p>`
    },
    {
      titulo: 'Reglas que funcionen en un club pequeño',
      html: `<ul>
          <li><b>Quórum realista, pero no cualquiera.</b> Pon un quórum que el club pueda reunir y prevé una <b>segunda convocatoria</b>: si no llega el quórum a la hora citada, la asamblea puede sesionar después en las condiciones que digan los estatutos. Pero para las decisiones grandes (reformar los estatutos, elegir la junta, disolver el club) pide un mínimo de asistentes también en segunda convocatoria, o una mayoría calificada de los presentes. Así ningún grupo pequeño decide por todos. Para disolver un organismo deportivo, el Decreto 1085 de 2015 ya exige la decisión de las dos terceras partes de los afiliados (art. 2.3.5.2).</li>
          <li><b>Convocatoria por los medios que usan las familias.</b> Si todos están en un grupo de WhatsApp, que los estatutos lo permitan, con un plazo mínimo de anticipación y la obligación de guardar la prueba del envío (lección L3.3).</li>
          <li><b>Una junta del tamaño del club.</b> La norma permite un presidente o una junta de mínimo 3 (arts. 11 a 13). Es mejor un presidente que trabaja que siete cargos vacíos.</li>
          <li><b>Reformas posibles.</b> Si para reformar se exige una mayoría muy alta, el club queda atrapado en sus propias reglas, como el de Wilmer.</li>
          <li><b>Un voto por afiliado.</b> Si el afiliado es menor, vota uno solo de sus representantes; una familia con dos hijos afiliados tiene dos votos. Si se permite votar por <b>poder</b>, que sea por escrito y firmado, con un máximo de uno o dos poderes por persona.</li>
          <li><b>La voz de los jugadores.</b> Considera que los jugadores de 14 años en adelante puedan asistir con voz a la asamblea, o elegir un representante: los adolescentes tienen derecho a participar en lo que los afecta (Ley 1098 de 2006, art. 31).</li>
          <li><b>Reuniones a distancia.</b> Si hay familias en rancherías o corregimientos lejanos, que los estatutos digan si se permiten asambleas virtuales o mixtas y cómo se verifica la asistencia y el voto. Antes de usarlas, pide asesoría sobre las reglas vigentes.</li>
        </ul>`
    },
    {
      titulo: 'Lo que la norma ya no exige, pero conviene escribir',
      html: `<p>La Resolución 410 de 2026 reemplazó a la 1286 de 2024 y dejó por fuera algunas reglas. Tu club puede, y debería, ponerlas en sus estatutos:</p>
        <div class="cards">
          <div><h4>Plata y bienes</h4><p>Que solo se cobren las cuotas que aprobó la asamblea, con su valor exacto. La norma ya liga las cuotas a la asamblea (arts. 8 y 29); los estatutos lo dejan claro. Incluye las becas y exoneraciones, y desde cuándo se considera que alguien no pagó, porque la desafiliación por no pago es automática (art. 7; lección L2.1). Agrega una <b>regla de compras</b> (cuántas cotizaciones según el monto) y una de <b>conflictos de interés</b>: un directivo no aprueba compras a su familia o a su negocio (bloque Administrativo, A10.2). Y si el club se liquida, que sus bienes pasen a otra entidad sin ánimo de lucro con un objeto parecido: <b>nunca se reparten</b> entre afiliados o directivos.</p></div>
          <div><h4>Protección de los jugadores</h4><p>La norma anterior pedía reglas de buena gobernanza y de prevención de la violencia basada en género. Ya no es un tema obligatorio de los estatutos, pero sí lo es proteger a los menores. Escribe que el club tiene código de conducta (inducción I2), ruta de protección (inducción I3), que verifica a los adultos (lección L3.2) y que prohíbe las represalias contra quien denuncia.</p></div>
          <div><h4>Cambio de club</h4><p>Cómo se pide la autorización de transferencia (art. 8) y en qué plazo se responde. En el capítulo L5 vemos qué dicen las reglas del fútbol sobre su costo; mientras tanto, la recomendación de este curso es no cobrar por ella.</p></div>
          <div><h4>Datos personales</h4><p>Quién guarda los datos de los jugadores, con qué autorización y para qué se usan (Ley 1581 de 2012; lección L4.2).</p></div>
        </div>
        <p class="tip">La comisión disciplinaria decide con base en la Ley 49 de 1993 y en un código disciplinario acorde con el de la Federación (art. 26). Pide a la liga el código que deben seguir los clubes.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Revisa los estatutos de tu club',
    intro: 'Con los estatutos en la mano, marca cada tema. Si el club todavía no los tiene, usa la lista para redactarlos.',
    tituloSalida: 'REVISIÓN DE LOS ESTATUTOS DEL CLUB',
    campos: [
      { id: 'fechaEstatutos', etiqueta: 'Fecha de aprobación (o de la última reforma)', tipo: 'date' },
      { id: 'version', etiqueta: 'Norma que citan los estatutos', placeholder: 'Ej.: Resolución 410 de 2026, Resolución 1286 de 2024, ninguna' }
    ],
    grupos: [
      { nombre: 'El club y los afiliados (art. 30)', items: [
        { t: '1. Nombre con “Club Deportivo” o “Club Promotor”, objeto, domicilio, colores y actividades.', nota: 'El tipo de club debe estar en el nombre (art. 4).' },
        { t: '2. Derechos y deberes de los afiliados; admisión, retiro y suspensión.', nota: 'Incluye que si el afiliado es menor, actúa su representante legal.' },
        { t: '6. Cómo se fija o cambia el domicilio.', nota: 'Basta un artículo corto que diga quién lo decide.' },
        { t: '11. Causales de disolución y liquidación.', nota: 'Di a quién pasan los bienes si el club se liquida: a otra entidad sin ánimo de lucro con un objeto parecido (otro club, la liga, una fundación deportiva). Nunca se reparten entre afiliados o directivos.' }
      ] },
      { nombre: 'El gobierno del club (art. 30)', items: [
        { t: '3. Estructura y funciones de la asamblea, la administración y la comisión disciplinaria.', nota: 'Revisa la lección L3.2.' },
        { t: '4. Clases de asamblea, convocatoria y quórum.', nota: 'Quórum realista, segunda convocatoria y un mínimo para las decisiones grandes (lección L3.3).' },
        { t: '5. Representación legal, funciones y responsabilidades.', nota: 'Con personería, el presidente es el representante legal (arts. 12 y 13).' },
        { t: '10. Forma de elección de los órganos.', nota: 'Si hay junta, votación uninominal (art. 13).' },
        { t: '7. Procedimiento para reformar estatutos y reglamentos.', nota: 'Que la mayoría exigida sea alcanzable.' }
      ] },
      { nombre: 'La plata (art. 30)', items: [
        { t: '8. Conformación del patrimonio.', nota: 'Revísalo con el Decreto 1085 de 2015, art. 2.3.4.1.' },
        { t: '9. Administración y manejo de fondos.', nota: 'Quién autoriza gastos, regla de compras, conflictos de interés, rendición de cuentas y firmas conjuntas (lección L2.3).' }
      ] },
      { nombre: 'Lo que conviene agregar', items: [
        { t: 'Solo se cobran las cuotas aprobadas por la asamblea; becas y desde cuándo hay mora.', nota: 'Evita cobros que nadie aprobó y desafiliaciones injustas (art. 7).' },
        { t: 'Protección de los jugadores: código de conducta, ruta, verificación de adultos y no represalias.', nota: 'Inducción I2 e I3, lección L3.2.' },
        { t: 'Cómo se pide y en qué plazo se responde la autorización de transferencia.', nota: 'Capítulo L5.' },
        { t: 'Convocatoria por los medios que usan las familias, con prueba del envío.', nota: 'Lección L3.3.' },
        { t: 'Un voto por afiliado y, si se permite votar por poder, por escrito y con un máximo por persona.', nota: 'Evita que alguien llegue con diez poderes y decida la elección.' },
        { t: 'Los estatutos citan la Resolución 410 de 2026, no la 1286 de 2024.', nota: 'Si citan la norma anterior, planeen una reforma.' }
      ] }
    ],
    veredicto: r => r.no ? 'Los estatutos necesitan una reforma: llévala a la próxima asamblea (lección L3.3). Si el club tiene personería, después se inscribe en la Gobernación.' : r.si === r.total ? 'Los estatutos cubren lo que exige la norma y lo que conviene. Revísalos cada vez que cambie la norma.' : 'Termina de revisar los puntos sin marcar.'
  },

  quiz: [
    {
      q: 'El club de Wilmer no logra reunir el 80 % que exigen sus estatutos para reformarlos. ¿Qué es lo más sensato?',
      o: [
        ['Reformarlos en una reunión de junta, porque la asamblea no se puede reunir.', 0, 'Reformar los estatutos es función de la asamblea según sus propias reglas. Una reforma de la junta se puede impugnar y la alcaldía puede rechazarla.'],
        ['Revisar si los estatutos prevén una segunda convocatoria y, si no, hacer el esfuerzo de reunir el quórum una vez para aprobar una reforma con reglas realistas.', 1, 'Correcto. La salida es cumplir una vez la regla difícil para cambiarla por una que el club pueda cumplir, y pedir asesoría en la oficina de deportes.'],
        ['Ignorar los estatutos y seguir la Resolución 410, que no exige ningún porcentaje.', 0, 'La norma deja el quórum a los estatutos (art. 30): mientras no se reformen, son las reglas del club.']
      ]
    },
    {
      q: 'Unos estatutos de 2025 dicen que el club solo cobra las cuotas que aprueba la asamblea y citan la Resolución 1286 de 2024. ¿Qué pasa con esa regla?',
      o: [
        ['Sigue valiendo como regla del club, porque está en sus estatutos; conviene actualizar la cita a la Resolución 410 de 2026 en la próxima reforma.', 1, 'Así es. Que la norma nacional cambie no borra lo que el club decidió en sus estatutos, siempre que no la contradiga.'],
        ['Quedó sin efecto, porque la Resolución 1286 fue derogada.', 0, 'La derogatoria afecta a la norma nacional, no a las reglas que el club adoptó en sus estatutos, mientras no contradigan la nueva.'],
        ['Hay que reformar los estatutos de inmediato o el club pierde el reconocimiento.', 0, 'La Resolución 410 no tiene un régimen de transición que obligue a reformar de inmediato. Conviene actualizar las citas, pero no hay pérdida automática.']
      ]
    },
    {
      q: '¿Cuál de estos temas NO está entre los 11 que exige el artículo 30 de la Resolución 410 de 2026, aunque conviene incluirlo?',
      o: [
        ['El procedimiento para reformar los estatutos.', 0, 'Sí lo exige: es el punto 7.'],
        ['Las reglas de protección de los jugadores y de prevención de la violencia basada en género.', 1, 'Correcto. La Resolución 1286 lo pedía; la 410 no. Igual conviene escribirlo, porque el club está obligado a proteger a los menores.'],
        ['Las disposiciones para administrar y manejar los fondos.', 0, 'Sí lo exige: es el punto 9.']
      ]
    }
  ],

  reto: {
    titulo: 'Lee los estatutos de tu club',
    texto: 'Las reglas que nadie conoce no protegen a nadie.',
    tareas: [
      'Consigue los estatutos vigentes del club (o el modelo de la oficina de deportes, si todavía no los tienen).',
      'Llena la herramienta y anota los artículos que habría que reformar.',
      'Lleva la propuesta de reforma a la junta para incluirla en la próxima asamblea.'
    ]
  }
};
