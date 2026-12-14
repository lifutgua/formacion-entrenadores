/** Bloque Legal · L1. Estructura del fútbol en Colombia · Lección 2: Dónde está tu club y qué te exige cada entidad. */
export default {
  id: 'L1.2',
  lead: 'Ya sabes quién es quién. Ahora, lo que cada entidad espera de tu club y cada cuánto. Al final te llevas la lista de obligaciones del club, con las fechas que no se pueden pasar.',
  momentos: { situacion: 1, clave: 5, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'El reconocimiento que nadie renovó',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'El club de Marcela tiene reconocimiento deportivo desde hace años. Lo tramitó el presidente anterior, que se fue del club. En la junta nadie sabe dónde quedó la resolución ni cuándo vence.',
      'En la última asamblea eligieron un tesorero nuevo y un nuevo miembro de la comisión disciplinaria. Nadie le avisó a la alcaldía. Ahora el club quiere presentarse a una convocatoria de apoyo y le piden “reconocimiento vigente y actualizado”.'
    ],
    pregunta: {
      titulo: '¿Qué falló aquí?',
      texto: 'No fue falta de papeles: el club los tuvo. Piensa qué obligaciones siguen después de obtener el reconocimiento.'
    }
  },

  tituloClave: 'Lo que te pide cada entidad',
  ideas: [
    {
      titulo: 'El municipio: reconocimiento vigente y al día',
      html: `<p>La Resolución 1286 de 2024 del Ministerio del Deporte reglamenta los clubes deportivos. Sobre el reconocimiento deportivo dice:</p>
        <ul>
          <li><b>Dura cinco años</b> desde que queda en firme la resolución que lo otorga (art. 17). “En firme” no es el día en que se firma: es cuando ya se notificó y pasó el plazo para presentar recursos. Antes de que venza hay que pedir la <b>renovación</b>.</li>
          <li>Si cambian los miembros de la administración o del control, hay que pedir la <b>actualización</b> (art. 20). No esperes a la renovación.</li>
          <li>Los <b>nuevos afiliados</b> se informan a la entidad que otorgó el reconocimiento dentro de los cinco días siguientes (arts. 18 a 20).</li>
          <li>La alcaldía revisa que el club siga cumpliendo los requisitos <b>como mínimo una vez al año</b>.</li>
        </ul>
        <p class="tip">El período de la junta (4 años) y la vigencia del reconocimiento (5 años) <b>no coinciden</b>. Anota las dos fechas por separado.</p>`
    },
    {
      titulo: 'La liga: afiliación y competencia',
      html: `<p>Para jugar los torneos oficiales, el club se afilia a la liga. La Resolución 1286 de 2024 (arts. 24 y 25) fija los requisitos para afiliarse a un organismo superior, y la liga además tiene sus propios estatutos y reglamentos.</p>
        <ul>
          <li>Pide a la liga, <b>por escrito</b>, la lista de requisitos de afiliación y las cuotas.</li>
          <li>Cada temporada la liga publica el reglamento de sus torneos, con fechas de inscripción de equipos y jugadores. Si te pasas de la fecha, ese año no juegas.</li>
        </ul>
        <p>La inscripción de jugadores, las fichas y los reglamentos de torneo los vemos en el capítulo L3.</p>`
    },
    {
      titulo: 'La Gobernación: solo si vas a recibir recursos públicos',
      html: `<p>Un club deportivo del nivel municipal <b>no está obligado a tener personería jurídica</b>. Solo la necesita si quiere acceder a recursos públicos o en los demás casos que diga la ley (Resolución 1286 de 2024, art. 23). La personería la otorga la Gobernación.</p>
        <p>Si el club va por ese camino, además debe:</p>
        <ul>
          <li>Tener <b>revisor fiscal</b> (contador público titulado).</li>
          <li>Ajustar sus estatutos y sacar el <b>RUT y el NIT</b>.</li>
        </ul>
        <p class="tip">No confundas: <b>reconocimiento deportivo</b> (alcaldía) es para existir como club en el sistema deportivo; <b>personería jurídica</b> (Gobernación) es para manejar recursos públicos como entidad sin ánimo de lucro.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Revisa las obligaciones de tu club',
    intro: 'Marca cómo está tu club en cada punto. La herramienta calcula cuándo vence el reconocimiento y te deja la lista de lo pendiente.',
    tituloSalida: 'OBLIGACIONES DEL CLUB ANTE CADA ENTIDAD',
    campos: [
      { id: 'fechaReconocimiento', etiqueta: 'Fecha en que quedó en firme la resolución (ejecutoria) del reconocimiento deportivo', tipo: 'date', ayuda: 'Si no la sabes, pregúntala en la oficina de deportes. Si solo tienes la fecha de la resolución, súmale un mes de margen.' },
      { id: 'fechaJunta', etiqueta: 'Fecha en que se eligió la junta actual', tipo: 'date' }
    ],
    vence: { campo: 'fechaReconocimiento', anos: 5, etiqueta: 'El reconocimiento vence el' },
    grupos: [
      { nombre: 'Alcaldía (ente deportivo municipal o distrital)', items: [
        { t: 'Tenemos la resolución del reconocimiento deportivo guardada (física y digital).', nota: 'Pide una copia en la entidad de deportes del municipio.' },
        { t: 'El reconocimiento está vigente.', nota: 'Si venció o está por vencer, prepara la renovación (lección L2.2).' },
        { t: 'Después del último cambio de junta pedimos la actualización.', nota: 'Pide la actualización con el acta de elección de los nuevos miembros.' },
        { t: 'Informamos los nuevos afiliados dentro de los 5 días siguientes.', nota: 'Envía la resolución de afiliación de los jugadores nuevos.' }
      ] },
      { nombre: 'Liga de Fútbol de La Guajira', items: [
        { t: 'El club está afiliado a la liga.', nota: 'Pide por escrito los requisitos de afiliación.' },
        { t: 'Estamos al día con las cuotas de la liga.', nota: 'Pregunta el estado de cuenta en la secretaría de la liga.' },
        { t: 'Tenemos el reglamento de los torneos de esta temporada y sus fechas de inscripción.', nota: 'Pídelo a la liga y anota las fechas en el calendario del club.' }
      ] },
      { nombre: 'Gobernación y DIAN (solo si el club recibe recursos públicos)', items: [
        { t: 'Sabemos si el club necesita personería jurídica.', nota: 'Si van a pedir apoyos económicos públicos, la necesitan.' },
        { t: 'Si tenemos personería: hay revisor fiscal, RUT y NIT.', nota: 'Si no tienen personería, marquen “Listo” en este punto: no les aplica.' }
      ] }
    ],
    veredicto: r => r.no ? 'Hay obligaciones sin cumplir: empieza por las de la alcaldía, porque sin reconocimiento vigente el club no accede a beneficios.' : r.tramite ? 'Vas bien: termina lo que está en trámite y pon las fechas en el calendario del club.' : 'El club está al día. Revisa esta lista cada año, después de la asamblea.'
  },

  quiz: [
    {
      q: 'El club de Marcela cambió de tesorero en marzo. Su reconocimiento vence en dos años. ¿Qué debe hacer?',
      o: [
        ['Esperar a la renovación y reportar ahí todos los cambios juntos.', 0, 'Es lo que hacen muchos clubes, pero la norma pide actualizar cuando cambian los órganos de administración o control, no esperar a la renovación.'],
        ['Pedir ya la actualización del reconocimiento deportivo.', 1, 'Correcto. Un cambio en la administración obliga a pedir la actualización (Resolución 1286 de 2024, art. 20).'],
        ['Nada: el tesorero no es el representante legal.', 0, 'El tesorero hace parte del órgano de administración, así que el cambio sí se reporta.']
      ]
    },
    {
      q: 'Un club con reconocimiento deportivo vigente quiere pedir un apoyo económico a la alcaldía. ¿Qué le falta?',
      o: [
        ['Nada: el reconocimiento deportivo es suficiente para recibir recursos públicos.', 0, 'El reconocimiento le permite existir en el sistema deportivo, pero los recursos públicos exigen personería jurídica.'],
        ['Afiliarse a Difútbol.', 0, 'La afiliación sirve para competir, no para recibir recursos públicos.'],
        ['Personería jurídica de la Gobernación, revisor fiscal y RUT y NIT.', 1, 'Así es. Para recursos públicos el club debe formalizarse (Resolución 1286 de 2024, art. 23).']
      ]
    },
    {
      q: 'La resolución del reconocimiento quedó en firme en junio de 2025 y la junta se eligió en febrero de 2026. ¿Qué es correcto?',
      o: [
        ['El reconocimiento vence en junio de 2030 y el período de la junta termina en febrero de 2030.', 1, 'Correcto. El reconocimiento dura 5 años y el período de la junta 4. Son fechas distintas y hay que vigilar las dos.'],
        ['Los dos vencen en febrero de 2030, porque el reconocimiento se ajusta al período de la junta.', 0, 'La norma dice expresamente que la vigencia del reconocimiento no coincide con el período de los directivos.'],
        ['El reconocimiento vence en junio de 2029, porque dura lo mismo que el período de la junta: 4 años.', 0, 'El período de la junta es de 4 años, pero el reconocimiento dura 5 (Resolución 1286 de 2024, art. 17).']
      ]
    }
  ],

  reto: {
    titulo: 'Encuentra las fechas del club',
    texto: 'Las obligaciones que no tienen fecha en el calendario se olvidan.',
    tareas: [
      'Encuentra la resolución del reconocimiento deportivo del club (o pide una copia en la alcaldía).',
      'Llena la herramienta con las dos fechas: la del reconocimiento y la de la elección de la junta.',
      'Pon en el calendario del club, seis meses antes, la fecha de vencimiento del reconocimiento.'
    ]
  }
};
