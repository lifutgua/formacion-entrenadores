/** Bloque Legal · L5. Salud y seguros · Lección 3: Después de una lesión: informe, reclamación y regreso. */
export default {
  id: 'L5.3',
  lead: 'Cuando la ambulancia se va, el trabajo del club no termina. Hay que dejar registro, acompañar a la familia, reclamar lo que cubre la póliza y decidir cuándo vuelve el jugador. Al final te llevas el protocolo de tu club para después de una lesión, con un formato de informe listo para imprimir.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 1 },

  situacion: {
    titulo: 'Tres semanas después',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En un partido en San Juan del Cesar, Kevin, de 15 años, se torció el tobillo y lo llevaron a urgencias. Tres semanas después, su mamá llamó al club: quería saber cómo reclamar la póliza para que le devolvieran lo que pagó en la ortesis y los taxis.',
      'Nadie había anotado la hora ni cómo pasó la lesión, el papel de la póliza estaba en la casa de un directivo y la aseguradora decía que la reclamación se debía avisar antes. Mientras tanto, Kevin volvió a entrenar porque “ya no le dolía”, sin que nadie le pidiera la autorización del médico.'
    ],
    pregunta: {
      titulo: '¿Qué faltó?',
      texto: 'Piensa en lo que el club debió hacer el mismo día de la lesión y en lo que debió pedir antes de que Kevin volviera a entrenar.'
    }
  },

  tituloClave: 'Registrar, reclamar y volver con seguridad',
  ideas: [
    {
      titulo: 'El informe de lesión, el mismo día',
      html: `<p>Un informe escrito protege al jugador, porque ayuda al médico y a la reclamación, y protege al club, porque muestra que actuó con diligencia (lección L5.2).</p>
        <ol class="ladder">
          <li><div><h4>Qué anotar</h4><p>Fecha, hora y lugar; qué estaba haciendo el jugador; cómo pasó; qué primeros auxilios se dieron; a dónde lo llevaron y a qué hora se avisó a la familia; testigos.</p></div></li>
          <li><div><h4>Qué no anotar</h4><p>Diagnósticos que no te ha dado un médico ni opiniones sobre culpables. Escribe hechos.</p></div></li>
          <li><div><h4>Quién lo guarda</h4><p>Es información de salud de un menor: un dato sensible (Ley 1581 de 2012, art. 5). Lo guarda el responsable del club con reserva, y se le entrega copia a la familia.</p></div></li>
          <li><div><h4>Cuánto se guarda</h4><p>El informe <b>no se destruye</b> cuando el jugador se va: es la prueba de cómo actuó el club. Una reclamación civil puede presentarse hasta diez años después (Código Civil, art. 2536), y la prescripción se suspende a favor de los incapaces (art. 2530). Guárdalo por lo menos varios años después de que el jugador cumpla la mayoría de edad.</p></div></li>
        </ol>
        <p class="tip">La herramienta de esta lección te deja un formato de informe de lesión para imprimir y llevar en el botiquín.</p>`
    },
    {
      titulo: 'Reclamar a tiempo',
      html: `<div class="cards">
          <div><h4>La póliza de accidentes</h4><p>Cada póliza fija cómo y en qué plazo se avisa un accidente. Ten una copia de la póliza y el teléfono de la aseguradora en el botiquín, no en la casa de un directivo.</p></div>
          <div><h4>Los documentos</h4><p>Normalmente piden el informe del club, la historia clínica o epicrisis, las facturas originales y el documento del jugador. Pide a la familia que guarde todas las facturas.</p></div>
          <div><h4>Accidentes de tránsito</h4><p>Si el jugador se lesionó en un vehículo, la atención se cobra primero al SOAT de ese vehículo (Decreto 663 de 1993, art. 192). Anota la placa.</p></div>
        </div>
        <p class="tip">Si el club no tiene póliza y el torneo la exigía, el club asume los gastos médicos (lección L5.2). Hablar con la familia desde el principio evita que el problema crezca.</p>`
    },
    {
      titulo: 'El regreso al entrenamiento',
      html: `<ul>
          <li>Que ya no le duela no significa que esté recuperado. Después de una lesión que necesitó atención médica, el jugador vuelve con la <b>autorización escrita del médico</b>.</li>
          <li>Ante un golpe en la cabeza con síntomas, el jugador no vuelve ese día y no regresa sin valoración médica (lección I4).</li>
          <li>El regreso es gradual: primero trabajo suave y sin contacto, y luego el resto. Si el dolor vuelve, se para.</li>
          <li>Presionar a un jugador para que juegue lesionado es una de las prácticas que hay que cambiar (lección L4.2).</li>
        </ul>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Arma el protocolo de tu club después de una lesión',
    intro: 'Define quién hace qué después de una lesión. No escribas aquí datos de ningún jugador: el formato de informe del final es para imprimir y llenar a mano.',
    tituloSalida: 'PROTOCOLO DEL CLUB DESPUÉS DE UNA LESIÓN',
    campos: [
      { id: 'responsable', etiqueta: 'Responsable del informe y del seguimiento', placeholder: 'Nombre y cargo' },
      { id: 'aseguradora', etiqueta: 'Aseguradora y teléfono para avisar un accidente', placeholder: 'Escribe “sin póliza” si el club no tiene' }
    ],
    requeridos: ['responsable', 'aseguradora'],
    grupos: [
      { nombre: 'El mismo día', items: [
        { t: 'Se llena el informe de lesión con hechos, no con diagnósticos ni culpables.', nota: 'Usa el formato que aparece al final.' },
        { t: 'Se avisa a la familia y se le entrega copia del informe.', nota: 'El mismo día, por el canal acordado.' },
        { t: 'El informe se guarda con reserva y no se destruye cuando el jugador se va.', nota: 'Es un dato sensible y, a la vez, la prueba de la diligencia del club.' }
      ] },
      { nombre: 'La reclamación', items: [
        { t: 'Tenemos copia de la póliza y el teléfono de la aseguradora en el botiquín.', nota: 'Pide la copia a la junta.' },
        { t: 'Conocemos el plazo y los documentos para avisar un accidente.', nota: 'Pídelos por escrito a la aseguradora.' },
        { t: 'Le explicamos a la familia qué cubre la póliza y qué facturas guardar.', nota: 'Así la reclamación no se pierde por falta de papeles.' }
      ] },
      { nombre: 'El regreso', items: [
        { t: 'Ningún jugador vuelve después de una lesión atendida sin autorización escrita del médico.', nota: 'Pídela a la familia antes del primer entrenamiento.' },
        { t: 'Ante un golpe en la cabeza con síntomas, el jugador no vuelve ese día.', nota: 'Lección I4.' },
        { t: 'El regreso es gradual y se para si el dolor vuelve.', nota: 'Planifica las primeras sesiones con menos carga.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'Tu club tiene un protocolo completo. Imprime el formato y ponlo en el botiquín.' : 'Completa lo pendiente antes del próximo partido.',
    anexo: `FORMATO DE INFORME DE LESIÓN (imprimir y llenar a mano)
Jugador: ______________________  Categoría: ________
Fecha: ___/___/______  Hora: ______  Lugar: ______________________
Actividad: [ ] entrenamiento  [ ] partido  [ ] viaje  [ ] otra: ________
Cómo pasó (solo hechos): ______________________________________
_______________________________________________________________
Parte del cuerpo afectada: ____________________________________
Primeros auxilios dados y por quién: ___________________________
Se llamó al 123: [ ] sí  [ ] no   Trasladado a: ________________
Hora de aviso a la familia: ______  Quién avisó: ________________
Testigos: _____________________________________________________
¿Volvía de una lesión anterior?  [ ] no  [ ] sí, con autorización médica  [ ] sí, sin autorización
Si fue en un vehículo, placa: __________
Responsable que llena el informe: ____________  Firma: __________
Copia entregada a la familia: [ ] sí   Fecha: ___/___/______
Firma del acudiente que recibe la copia: ____________________
Conservar después de que el jugador se vaya del club.
Documento reservado: contiene datos de salud de un menor (Ley 1581 de 2012).`
  },

  quiz: [
    {
      q: 'Un jugador se lesiona en un partido. ¿Qué debe decir el informe del club?',
      o: [
        ['Fecha, hora, cómo pasó, qué primeros auxilios se dieron, a dónde lo llevaron y cuándo se avisó a la familia.', 1, 'Correcto: hechos que sirven al médico, a la reclamación y al club.'],
        ['El diagnóstico probable y quién tuvo la culpa, para adelantar la reclamación.', 0, 'El diagnóstico lo da el médico, y señalar culpables sin pruebas puede generar conflictos.'],
        ['Nada: basta con la historia clínica de urgencias.', 0, 'La historia clínica no dice cómo pasó la lesión ni qué hizo el club.']
      ]
    },
    {
      q: 'Dos semanas después de un esguince, el jugador dice que ya no le duele y quiere jugar la final. No tiene autorización médica. ¿Qué haces?',
      o: [
        ['Lo dejas jugar, porque él conoce mejor su cuerpo.', 0, 'Que no duela no significa que esté recuperado.'],
        ['Le pides la autorización escrita del médico antes de que vuelva, y luego haces un regreso gradual.', 1, 'Así es. Protege al jugador y deja constancia de la diligencia del club.'],
        ['Lo dejas jugar si la familia firma que asume la responsabilidad.', 0, 'Esa firma no reemplaza la valoración médica ni libera al club de su deber de cuidado.']
      ]
    }
  ],

  reto: {
    titulo: 'Prepara el botiquín de papeles',
    texto: 'Lo que no está en la cancha el día de la lesión no sirve.',
    tareas: [
      'Imprime varias copias del formato de informe de lesión y guárdalas en el botiquín.',
      'Pon en el botiquín una copia de la póliza y el teléfono de la aseguradora.',
      'Explica a los jugadores y a las familias que nadie vuelve de una lesión atendida sin autorización médica.'
    ]
  }
};
