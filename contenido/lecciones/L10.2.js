/** Bloque Legal · L10. Disciplina deportiva · Lección 2: Reclamaciones y recursos: defender al club a tiempo. */
export default {
  id: 'L10.2',
  lead: 'En la justicia deportiva los plazos se cuentan en horas y en días hábiles. Una reclamación presentada tarde o un recurso sin pruebas se pierde aunque el club tenga la razón. Aquí ves cómo reclamar y cómo recurrir una sanción. Al final te llevas un escrito de recurso listo para completar.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'El jugador que parecía mayor',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En un torneo sub-15, el entrenador de un club de Albania sospechó que un jugador rival era mayor. Lo comentó con los papás y esperó al día siguiente para escribir un reclamo por WhatsApp a la liga.',
      'Ese mismo fin de semana, el comité sancionó a su arquero con cuatro fechas por “agresión”, aunque el video mostraba que solo había chocado con un rival al saltar. El club se enteró por el boletín del lunes y apeló el viernes.'
    ],
    pregunta: {
      titulo: '¿Qué hizo mal el club en cada caso?',
      texto: 'Piensa en los plazos, la forma y las pruebas.'
    }
  },

  tituloClave: 'A tiempo, por escrito y con pruebas',
  ideas: [
    {
      titulo: 'Reclamar contra otro equipo',
      html: `<ul>
          <li>Si un rival alinea a un jugador suspendido, no inscrito, suplantado o fuera de la edad, el club afectado puede presentar una queja por escrito dentro de los <b>dos días hábiles</b> siguientes al partido, con los hechos y las pruebas (Código Disciplinario Único, art. 83, parágrafo).</li>
          <li>En los campeonatos nacionales de Difútbol los plazos pueden ser mucho más cortos. Por ejemplo, en el Interligas 2026, que juegan las selecciones de las ligas y no los clubes, la reclamación se presenta <b>dentro de las dos horas siguientes al partido</b> (una hora en sede fija), firmada por el presidente de la liga, con un depósito de 5 salarios mínimos que se devuelve si prospera (Reglamento Interligas 2026, arts. 58 y 59). Cada torneo fija sus propios plazos: revisa el reglamento del tuyo.</li>
          <li>La edad se prueba con el registro civil, y en algunos torneos con exámenes como la resonancia magnética (Interligas 2026, arts. 17, 18 y 83). Es un procedimiento médico sobre un menor: requiere el consentimiento informado de su representante legal (lección L3.3).</li>
          <li>La reclamación y el recurso se presentan por el canal oficial que fije el reglamento, normalmente un correo del comité, no por WhatsApp. Guarda la constancia de envío.</li>
        </ul>
        <p class="tip">Una sospecha no es una prueba. Si crees que un rival es mayor, presenta la reclamación en el plazo y pide la verificación; no lo comentes con las familias ni lo expongas en redes: es un menor (lección L6.3).</p>`
    },
    {
      titulo: 'Recurrir una sanción',
      html: `<ol class="ladder">
          <li><div><h4>Plazo</h4><p>Dos días hábiles desde la notificación de la decisión del comité del campeonato (Código Disciplinario Único, art. 173). La notificación puede ser la publicación del boletín. El sábado no es día hábil (art. 151).</p></div></li>
          <li><div><h4>Qué recurso</h4><p>La reposición, ante el mismo comité, procede siempre. La apelación solo contra sanciones mayores, como suspensiones largas, pérdida del partido o deducción de puntos (art. 171). Se puede pedir la reposición y, en subsidio, la apelación.</p></div></li>
          <li><div><h4>Quién</h4><p>El representante legal del club o la persona sancionada. Si recurre el club, necesita la conformidad expresa de la persona sancionada (arts. 172 y 173); si es menor, la de su representante legal, después de escuchar al jugador su versión y lo que quiere (Ley 1098 de 2006, art. 26).</p></div></li>
          <li><div><h4>Depósito</h4><p>Para apelar hay que consignar el valor que exija el reglamento o el Código dentro del mismo plazo, o el recurso se declara desierto (art. 174).</p></div></li>
          <li><div><h4>Efecto</h4><p>El recurso no suspende la sanción: el jugador no juega mientras se decide (art. 175).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Cómo escribir un buen recurso',
      html: `<div class="cards">
          <div><h4>Hechos</h4><p>Qué pasó, en orden y sin adjetivos.</p></div>
          <div><h4>Razones</h4><p>Por qué la decisión debe cambiar: el hecho no ocurrió como dice el informe, la sanción no corresponde a la falta o no se escuchó al club.</p></div>
          <div><h4>Pruebas</h4><p>El informe del árbitro se presume veraz, pero se puede probar lo contrario (art. 159). Un video vale más que diez opiniones.</p></div>
          <div><h4>Petición</h4><p>Qué pides exactamente: revocar, reducir o cambiar la sanción.</p></div>
        </div>
        <p class="tip">El reglamento de cada torneo puede tener plazos o depósitos distintos. Léelo antes de que empiece el torneo y ten el formato de recurso listo.</p>`
    }
  ],

  herramienta: {
    tipo: 'recurso',
    titulo: 'Prepara un recurso',
    intro: 'Úsalo con una sanción real o inventada. La herramienta calcula el último día del plazo sin contar sábados, domingos ni festivos nacionales.'
  },

  quiz: [
    {
      q: 'El comité sancionó al arquero con cuatro fechas. El club se enteró por el boletín publicado el lunes. ¿Hasta cuándo puede recurrir, si no hay festivos?',
      o: [
        ['Hasta el viernes, porque tiene cinco días.', 0, 'Ante el comité del campeonato el plazo es de dos días hábiles (Código Disciplinario Único, art. 173).'],
        ['Hasta el miércoles: dos días hábiles desde la notificación.', 1, 'Correcto. La publicación del boletín es la notificación.'],
        ['Hasta que el jugador cumpla la sanción.', 0, 'El plazo se cuenta desde la notificación, no desde el cumplimiento.']
      ]
    },
    {
      q: 'El club apela la suspensión de su arquero y espera que pueda jugar el próximo partido mientras se decide. ¿Qué es correcto?',
      o: [
        ['Puede jugar, porque la apelación suspende la sanción.', 0, 'El recurso no suspende los efectos de la decisión, salvo las sanciones de dinero (art. 175).'],
        ['No puede jugar: la sanción se cumple mientras se decide el recurso.', 1, 'Así es. Si lo alinea, el club puede perder el partido.'],
        ['Puede jugar si el club consigna el depósito.', 0, 'El depósito es para tramitar la apelación, no para suspender la sanción.']
      ]
    }
  ],

  reto: {
    titulo: 'Ten listo el recurso',
    texto: 'Cuando llega la sanción, ya no hay tiempo para aprender.',
    tareas: [
      'Averigua en el reglamento de tu torneo los plazos y depósitos para reclamar y recurrir.',
      'Guarda el formato de recurso con los datos del club ya completos.',
      'Define quién graba los partidos del club para tener pruebas. Los videos son de uso interno: se guardan en la carpeta del club y no se publican (lección L6.3).'
    ]
  }
};
