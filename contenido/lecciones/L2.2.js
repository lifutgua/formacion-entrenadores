/** Bloque Legal · L2. Constitución y legalización del club · Lección 2: Reconocimiento deportivo paso a paso. */
export default {
  id: 'L2.2',
  lead: 'El reconocimiento deportivo es el papel que hace que tu club exista en el sistema deportivo. Aquí está, documento por documento, lo que pide la norma vigente. Al final te llevas tu checklist con la fecha de vencimiento calculada.',
  momentos: { situacion: 1, clave: 5, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'La carpeta que volvió tres veces',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Luz Marina radicó la carpeta del reconocimiento en la oficina de deportes de su municipio. A la semana se la devolvieron: faltaba el acta donde se nombraba el tercer miembro de la comisión disciplinaria.',
      'La segunda vez faltó la aceptación expresa de los deportistas. La tercera, el plan de desarrollo deportivo. Tres meses después, el club seguía sin reconocimiento, y no porque los requisitos fueran difíciles: nadie los había revisado completos antes de radicar.'
    ],
    pregunta: {
      titulo: '¿Cómo lo habrías evitado?',
      texto: 'Piensa qué habría cambiado si Luz Marina hubiera tenido la lista completa y la hubiera revisado punto por punto antes de ir.'
    }
  },

  tituloClave: 'El trámite, según la Resolución 1286 de 2024',
  ideas: [
    {
      titulo: 'Quién lo da, cuánto dura y cuándo se actualiza',
      html: `<ul>
          <li><b>Lo otorga</b> el alcalde del municipio donde tiene domicilio el club, a través de la entidad de deportes del municipio (art. 15). Esa misma entidad lo renueva, lo suspende o lo revoca.</li>
          <li><b>Dura cinco años</b>, contados desde que queda en firme la resolución (art. 17): cuando ya se notificó y pasó el plazo para recursos, no el día en que se firmó.</li>
          <li>Se pide <b>actualización</b> cuando cambian los miembros de la administración o del control (art. 20), y se informan los <b>nuevos afiliados</b> dentro de los cinco días siguientes.</li>
          <li>Si un documento ya lo entregaste antes, sigue vigente y no ha cambiado, <b>no tienes que volver a adjuntarlo</b>: indícalo en la solicitud.</li>
        </ul>
        <p class="tip">Cada municipio puede reglamentar cómo se radica (art. 29). Antes de armar la carpeta, pide en la oficina de deportes sus formatos, cuántas copias quieren y si aceptan radicación digital.</p>`
    },
    {
      titulo: 'Los 11 documentos para obtenerlo',
      html: `<p>Para un club deportivo, el artículo 18 pide:</p>
        <ol class="docs">
          <li>Solicitud firmada por el presidente, responsable o representante legal.</li>
          <li>Listado de deportistas con dirección y teléfono.</li>
          <li>Resolución de afiliación de quienes entraron después de la constitución.</li>
          <li>Acta de constitución, con la elección de los órganos.</li>
          <li>Acta del órgano de administración con la distribución de cargos y la elección del tercer miembro de la comisión disciplinaria (o el documento de nombramiento, si hay un responsable).</li>
          <li>Tarjeta profesional del revisor fiscal, si lo hay.</li>
          <li>Aceptación expresa de los deportistas.</li>
          <li>Estatutos.</li>
          <li>Acreditación de la capacitación de los miembros del órgano de administración.</li>
          <li>Dirección, teléfono y correo de la oficina y de las instalaciones deportivas.</li>
          <li>Plan de desarrollo deportivo.</li>
        </ol>`
    },
    {
      titulo: 'Los dos documentos que más se olvidan',
      html: `<div class="cards">
          <div><h4>La capacitación de los directivos</h4><p>Los miembros de la administración deben acreditar un curso de mínimo 40 horas en administración deportiva (Resolución 1203 de 2025 del Ministerio del Deporte). Lo dictan el Ministerio, el Comité Olímpico Colombiano y otras entidades autorizadas. <b>Háganlo antes de la elección</b>: si eligen una junta sin capacitación, el problema aparece al radicar. Pregunta en la oficina de deportes o en el IDDG qué cursos y certificados aceptan.</p></div>
          <div><h4>El plan de desarrollo deportivo</h4><p>No tiene que ser largo. Basta con dejar claro qué categorías tiene el club, qué objetivos formativos tiene para los próximos años, dónde entrena y con qué recursos cuenta. Las lecciones del bloque Administrativo te ayudarán a armarlo.</p></div>
        </div>
        <p class="tip">Saca una copia de todo antes de radicar y pide que te sellen el recibido. Si te devuelven la carpeta, pide por escrito qué falta.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Tu checklist del reconocimiento deportivo',
    intro: 'Marca cada documento. Cuando llegue la resolución, anota su fecha y la herramienta te dice cuándo vence.',
    tituloSalida: 'CHECKLIST DEL RECONOCIMIENTO DEPORTIVO',
    campos: [
      { id: 'tramite', etiqueta: 'Trámite', placeholder: 'Otorgamiento, renovación o actualización' },
      { id: 'radicado', etiqueta: 'Fecha de radicación', tipo: 'date' },
      { id: 'fechaResolucion', etiqueta: 'Fecha en que quedó en firme la resolución (ejecutoria)', tipo: 'date', ayuda: 'Si no la sabes, pregúntala en la oficina de deportes. Si solo tienes la fecha de la resolución, súmale un mes de margen.' }
    ],
    requeridos: ['tramite'],
    vence: { campo: 'fechaResolucion', anos: 5, etiqueta: 'El reconocimiento vence el' },
    grupos: [
      { nombre: 'Solicitud y deportistas', items: [
        { t: '1. Solicitud firmada por el presidente o responsable.', nota: 'Pide el formato en la oficina de deportes o redáctala dirigida al alcalde.' },
        { t: '2. Listado de deportistas con dirección y teléfono.', nota: 'Mínimo 10 deportistas. Son datos de menores: ten la autorización firmada de cada familia.' },
        { t: '3. Resolución de afiliación de los que entraron después de la constitución.', nota: 'La expide el órgano de administración del club.' },
        { t: '7. Aceptación expresa de los deportistas (firmada por el representante legal si es menor).', nota: 'Un formato sencillo firmado por cada familia.' }
      ] },
      { nombre: 'Actas y estatutos', items: [
        { t: '4. Acta de constitución con la elección de los órganos.', nota: 'Revisa que tenga los 8 puntos de la lección L2.3.' },
        { t: '5. Acta de distribución de cargos y elección del tercer miembro de la comisión disciplinaria.', nota: 'El tercer miembro lo elige el órgano de administración.' },
        { t: '8. Estatutos aprobados por la asamblea.', nota: 'Revisa los temas mínimos en la lección L2.3.' },
        { t: '6. Tarjeta profesional del revisor fiscal (si el club tiene).', nota: 'Si el club no tiene revisor fiscal, marca “Listo”: no aplica.' }
      ] },
      { nombre: 'Funcionamiento', items: [
        { t: '9. Certificados de capacitación de los directivos (mínimo 40 horas).', nota: 'Resolución 1203 de 2025. Pregunta en la oficina de deportes qué certificados aceptan.' },
        { t: '10. Dirección, teléfono y correo de la oficina y de la cancha.', nota: 'Si no hay oficina, usa la dirección del presidente. Ojo: quedará en el expediente, que es público.' },
        { t: '11. Plan de desarrollo deportivo.', nota: 'Categorías, objetivos, escenario y recursos.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'La carpeta está completa: saca copias, radica y pide el sello de recibido.' : 'Todavía no radiques: una carpeta incompleta te la devuelven y pierdes semanas.'
  },

  quiz: [
    {
      q: 'Luz Marina ya radicó una vez y le devolvieron la carpeta por un solo documento. ¿Qué es lo correcto al volver a radicar?',
      o: [
        ['Entregar solo el documento que faltaba y pedir que lo agreguen a la carpeta anterior.', 0, 'Puede pasar en algunas oficinas, pero sin una respuesta escrita no tienes cómo probar qué entregaste.'],
        ['Pedir por escrito qué falta, completar y radicar de nuevo con copia sellada de recibido.', 1, 'Correcto. Lo escrito y el sello de recibido te protegen si hay demoras o pérdidas.'],
        ['Volver a armar toda la carpeta desde cero, por si acaso.', 0, 'No hace falta: los documentos vigentes y sin cambios no se vuelven a adjuntar si lo indicas en la solicitud.']
      ]
    },
    {
      q: '¿Cuál de estos documentos NO está entre los que pide la Resolución 1286 de 2024 para el reconocimiento de un club deportivo?',
      o: [
        ['El plan de desarrollo deportivo.', 0, 'Sí lo pide: es el documento 11.'],
        ['La acreditación de la capacitación de los directivos.', 0, 'Sí la pide: es el documento 9.'],
        ['El certificado de personería jurídica expedido por la Gobernación.', 1, 'Correcto. Un club deportivo municipal no necesita personería para el reconocimiento: solo para recibir recursos públicos.']
      ]
    },
    {
      q: 'El reconocimiento del club quedó en firme el 10 de agosto de 2025. Un nuevo jugador se afilia el 1 de marzo de 2026. ¿Qué hay que hacer?',
      o: [
        ['Informarlo a la entidad que otorgó el reconocimiento dentro de los 5 días siguientes.', 1, 'Así es. Los nuevos afiliados se informan dentro de los cinco días siguientes (Resolución 1286 de 2024).'],
        ['Nada hasta la renovación, en agosto de 2030.', 0, 'Esperar cinco años deja al club con un listado desactualizado ante la alcaldía.'],
        ['Pedir una actualización completa del reconocimiento.', 0, 'La actualización es para cambios en la administración o el control. Un nuevo jugador solo se informa.']
      ]
    }
  ],

  reto: {
    titulo: 'Arma la carpeta',
    texto: 'Esta semana no tienes que radicar: tienes que saber exactamente qué te falta.',
    tareas: [
      'Ve o llama a la oficina de deportes de tu municipio y pide sus formatos y requisitos de radicación.',
      'Marca la checklist con lo que el club ya tiene.',
      'Asigna cada documento pendiente a una persona de la junta, con fecha.'
    ]
  }
};
