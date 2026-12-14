/** Bloque Legal · L5. Salud y seguros · Lección 1: La salud de los jugadores: EPS, certificado médico y datos de salud. */
export default {
  id: 'L5.1',
  lead: 'Saber si un jugador tiene EPS, si está apto para entrenar y a quién llamar si se lastima es parte del trabajo del club. Pero esos datos son sensibles. Aquí ves qué exige la norma, qué es opcional y cómo cuidar la información. Al final te llevas la revisión de los requisitos de salud de tu club.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La carpeta en el grupo de WhatsApp',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Para un viaje a un torneo en Fonseca, el entrenador de la sub-13 pidió a las familias una “ficha médica” con EPS, tipo de sangre, alergias, medicamentos y enfermedades. Para tenerlas a mano, las fotografió y las subió al grupo de WhatsApp del equipo.',
      'Una mamá protestó: en la ficha de su hijo se veía que tomaba un medicamento para la epilepsia, y ahora lo sabían todos los papás. Otra familia dijo que no iba a llenar la ficha, y el entrenador respondió que entonces el niño no viajaba.'
    ],
    pregunta: {
      titulo: '¿Qué hizo bien y qué hizo mal?',
      texto: 'Tener esa información a mano en un viaje es buena idea. Piensa en cómo la pidió, cómo la guardó y qué hizo con la familia que no quiso darla. ¿Y qué hace ahora con las fotos que ya subió?'
    }
  },

  tituloClave: 'Lo obligatorio, lo opcional y cómo cuidarlo',
  ideas: [
    {
      titulo: 'Lo que exige la norma para afiliar a un jugador',
      html: `<div class="cards">
          <div><h4>Seguridad social en salud</h4><p>Certificado de afiliación a una EPS, contributiva o subsidiada (Resolución 1286 de 2024, art. 6, num. 3).</p></div>
          <div><h4>Certificado médico</h4><p>Sobre su salud en general y su <b>aptitud físico-deportiva</b> (art. 6, num. 4). Pídelo en la EPS o en el puesto de salud.</p></div>
        </div>
        <p>Esos dos documentos son requisitos de afiliación (lección L3.2). Si una familia no tiene EPS, oriéntala a la secretaría de salud de la alcaldía para el régimen subsidiado, y si el niño es migrante, primero a Migración Colombia para su Permiso por Protección Temporal (PPT) u otro documento válido.</p>
        <p class="tip">Ninguna EPS ni clínica puede negar la <b>atención inicial de urgencias</b>, sin importar la capacidad de pago (Ley 100 de 1993, art. 168). Y la atención de los niños no puede limitarse por restricciones administrativas o económicas (Ley 1751 de 2015, art. 11).</p>`
    },
    {
      titulo: 'La ficha de salud: útil, pero sensible',
      html: `<p>Los datos de salud son <b>datos sensibles</b>, y su tratamiento está prohibido salvo excepciones, como la autorización explícita (Ley 1581 de 2012, arts. 5 y 6). Si además son de un niño, solo se pueden tratar si sirven a su interés superior, y autoriza su representante legal después de escuchar al niño (art. 7; Decreto 1377 de 2013, art. 12). A los jugadores mayores, explícales también a ellos para qué sirve la ficha.</p>
        <ol class="ladder">
          <li><div><h4>Pide solo lo necesario</h4><p>Contacto de emergencia, EPS, alergias, medicamentos y condiciones que el entrenador deba conocer para actuar. No hace falta el historial completo.</p></div></li>
          <li><div><h4>Autorización explícita y voluntaria</h4><p>La familia debe saber que <b>no está obligada</b> a dar datos sensibles, y ninguna actividad puede condicionarse a que los entregue (Decreto 1377 de 2013, art. 6). Lo obligatorio son la EPS y el certificado médico, no la ficha.</p></div></li>
          <li><div><h4>Guárdala con reserva</h4><p>En papel, en una carpeta del entrenador o del responsable del club. Nunca en grupos de WhatsApp, redes ni carpetas compartidas.</p></div></li>
          <li><div><h4>Actualízala y destrúyela</h4><p>Pide actualizarla cada temporada. Cuando un jugador se va, destruye su ficha o devuélvela a la familia. Esto vale solo para la ficha: los informes de lesión se conservan (lección L5.3).</p></div></li>
          <li><div><h4>Si ya se compartió</h4><p>Bórrala del grupo y de tu celular, y pide a las familias que la borren de los suyos. Ofrece una disculpa a la familia afectada.</p></div></li>
        </ol>
        <p class="tip">Si una familia no quiere llenar la ficha, explícale para qué sirve. Si aun así no quiere, el niño igual puede entrenar y viajar: pide al menos un contacto de emergencia.</p>`
    },
    {
      titulo: 'Si hay una urgencia y la familia no contesta',
      html: `<ul>
          <li>Llama al 123 o lleva al jugador al servicio de urgencias más cercano. El protocolo de los primeros minutos está en la lección I4.</li>
          <li>Si hay peligro inminente y el representante legal no está o no puede dar su consentimiento a tiempo, el personal médico debe actuar de inmediato (Ley 1098 de 2006, art. 46, num. 6).</li>
          <li>Lleva la ficha del jugador y su documento si los tienes, y sigue llamando a la familia hasta que alguien llegue.</li>
        </ul>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Revisa los requisitos de salud de tu club',
    intro: 'Marca cómo está tu equipo. No escribas aquí datos de salud de ningún jugador: esta herramienta solo revisa el procedimiento.',
    tituloSalida: 'REQUISITOS DE SALUD DEL CLUB',
    campos: [
      { id: 'categoria', etiqueta: 'Categoría', placeholder: 'Ej.: Sub-13' },
      { id: 'urgencias', etiqueta: 'Servicio de urgencias más cercano a la cancha', placeholder: 'Nombre, dirección y teléfono' }
    ],
    requeridos: ['categoria', 'urgencias'],
    grupos: [
      { nombre: 'Requisitos de afiliación', items: [
        { t: 'Todos los jugadores tienen certificado de afiliación a una EPS.', nota: 'Orienta a las familias sin EPS a la secretaría de salud de la alcaldía.' },
        { t: 'Todos tienen certificado médico de aptitud físico-deportiva.', nota: 'Pídelo en la EPS o en el puesto de salud.' }
      ] },
      { nombre: 'Ficha de salud', items: [
        { t: 'La ficha pide solo lo necesario: contacto de emergencia, EPS, alergias, medicamentos y condiciones relevantes.', nota: 'Quita del formato lo que no necesitas para actuar.' },
        { t: 'La ficha incluye la autorización explícita del representante legal e informa que es voluntaria.', nota: 'Ley 1581 de 2012 y Decreto 1377 de 2013.' },
        { t: 'Las fichas se guardan con reserva y nunca se comparten en grupos ni redes.', nota: 'Una carpeta del entrenador o del responsable del club.' },
        { t: 'Las fichas se actualizan cada temporada y se destruyen o devuelven las de quienes se van.', nota: 'Solo las fichas: los informes de lesión se conservan.' }
      ] },
      { nombre: 'Preparación', items: [
        { t: 'Sabemos cuál es el servicio de urgencias más cercano a la cancha y cómo llegar.', nota: 'Anótalo arriba y compártelo con el cuerpo técnico.' },
        { t: 'En viajes llevamos las fichas y los contactos de emergencia de cada jugador.', nota: 'En un sobre cerrado a cargo de un adulto responsable.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'Tu equipo cumple los requisitos y cuida bien los datos de salud.' : 'Completa lo pendiente, empezando por la EPS y el certificado médico.'
  },

  quiz: [
    {
      q: 'Una familia no quiere llenar la ficha de salud con alergias y medicamentos de su hijo. El niño tiene EPS y certificado médico. ¿Qué haces?',
      o: [
        ['Le dices que sin ficha el niño no puede viajar al torneo.', 0, 'Ninguna actividad puede condicionarse a que la familia entregue datos sensibles (Decreto 1377 de 2013, art. 6).'],
        ['Le explicas para qué sirve; si igual no quiere, el niño viaja y le pides al menos un contacto de emergencia.', 1, 'Correcto. La ficha es voluntaria; lo obligatorio son la EPS y el certificado médico.'],
        ['Llenas tú la ficha con lo que sabes del niño.', 0, 'Tratar datos de salud de un menor sin autorización de su representante está prohibido (Ley 1581 de 2012, arts. 6 y 7).']
      ]
    },
    {
      q: '¿Dónde es correcto guardar las fichas de salud de los jugadores para un viaje?',
      o: [
        ['En un sobre a cargo de un adulto responsable del viaje.', 1, 'Así es: a mano para una urgencia, pero con reserva.'],
        ['En el grupo de WhatsApp del equipo, para que todos los adultos las tengan.', 0, 'Son datos sensibles: compartirlos con todas las familias viola la reserva.'],
        ['En una carpeta compartida en la nube, con enlace abierto.', 0, 'Un enlace abierto deja los datos al alcance de cualquiera.']
      ]
    },
    {
      q: 'Un jugador se fractura en un partido y en la clínica dicen que primero hay que verificar su EPS. ¿Qué es cierto?',
      o: [
        ['Si la EPS no está al día, la clínica puede negarle la atención.', 0, 'La atención inicial de urgencias es obligatoria, independientemente de la capacidad de pago.'],
        ['La atención inicial de urgencias no se puede negar ni condicionar a trámites.', 1, 'Correcto (Ley 100 de 1993, art. 168; Ley 1751 de 2015, arts. 11 y 14).'],
        ['El club debe pagar por adelantado para que lo atiendan.', 0, 'En urgencias no se puede exigir pago previo (Ley 1751 de 2015, art. 10).']
      ]
    }
  ],

  reto: {
    titulo: 'Ordena la información de salud',
    texto: 'Cuidar los datos también es cuidar a los jugadores.',
    tareas: [
      'Revisa tu formato de ficha de salud y quita lo que no necesitas para actuar en una urgencia.',
      'Agrega la autorización del representante legal y la frase “esta información es voluntaria”.',
      'Si tienes fichas o fotos de fichas en grupos o en tu celular, bórralas de ahí, pide a las familias que también las borren y guárdalas en papel con reserva.'
    ]
  }
};
