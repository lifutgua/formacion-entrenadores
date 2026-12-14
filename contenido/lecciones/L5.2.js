/** Bloque Legal · L5. Salud y seguros · Lección 2: Seguros y responsabilidad del club. */
export default {
  id: 'L5.2',
  lead: 'La EPS atiende al jugador, pero no responde por el club. Aquí ves cuándo se exige una póliza, qué pasa si alguien sale lastimado por un descuido y cómo transportar jugadores sin poner en riesgo al club. Al final te llevas la revisión de la póliza de tu club.',
  momentos: { situacion: 1, clave: 7, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La camioneta de la colecta',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Para ir a un partido en Maicao, la junta del club de Ernesto hizo una colecta entre las familias y le pagó a un vecino para que llevara a la sub-15 en su camioneta particular. En la vía, el vecino frenó de golpe y dos jugadores se golpearon.',
      'Uno necesitó puntos y una radiografía. La familia pidió que el club pagara los gastos que no cubrió la EPS y los días de trabajo perdidos. El club no tenía póliza, y el presidente descubrió que, como el club no tiene personería jurídica, la reclamación iba contra los directivos.'
    ],
    pregunta: {
      titulo: '¿Dónde estuvo el riesgo?',
      texto: 'Piensa en tres cosas: el vehículo, el pago al vecino y la falta de póliza.'
    }
  },

  tituloClave: 'Pólizas, responsabilidad y transporte',
  ideas: [
    {
      titulo: '¿Es obligatoria la póliza de accidentes?',
      html: `<ul>
          <li>Ninguna ley obliga a un club aficionado a tener póliza de accidentes para sus jugadores. La Ley 181 de 1995, el Decreto Ley 1228 de 1995 y la Resolución 1286 de 2024 no la exigen.</li>
          <li>Pero los reglamentos de competencia sí pueden exigirla. En los campeonatos nacionales de Difútbol, el club debe asegurar contra accidentes deportivos a todos sus jugadores; si no lo hace, <b>asume todos los gastos médicos y hospitalarios</b> (Reglamento Interclubes 2026, art. 99). Pregunta a la liga qué exige en sus torneos.</li>
          <li>La EPS cubre la atención en salud, pero no cubre todo: copagos, transporte, días de trabajo perdidos de la familia, incapacidad permanente o muerte accidental. Eso es lo que cubre una póliza de accidentes deportivos.</li>
        </ul>
        <p class="tip">Una póliza colectiva para todo el club suele costar menos por jugador que una individual. Pide cotizaciones a dos o tres aseguradoras y compara qué cubren, no solo el precio.</p>`
    },
    {
      titulo: 'Cuándo responde el club',
      html: `<ul>
          <li>Quien causa un daño por culpa o negligencia está obligado a repararlo (Código Civil, arts. 2341 y 2356). Si un jugador se lesiona porque la cancha tenía un hueco que nadie revisó, o porque el entrenador lo obligó a seguir con dolor, el club y quien estaba a cargo pueden tener que indemnizar.</li>
          <li>Quien tiene a un menor bajo su cuidado responde también por los daños que ese menor cause a otros, salvo que demuestre que con el cuidado debido no pudo impedirlo (art. 2347).</li>
          <li>Si el club no tiene personería jurídica, la reclamación va contra los directivos y entrenadores como personas (lección L2.1).</li>
        </ul>
        <p class="tip">La mejor defensa es la diligencia que se puede demostrar: cancha revisada antes de entrenar, cargas adecuadas a la edad, supervisión permanente, protocolos escritos y registro de cada lesión. Una póliza de <b>responsabilidad civil</b> cubre los daños que el club deba pagar a terceros.</p>`
    },
    {
      titulo: 'Transportar jugadores sin riesgos',
      html: `<div class="cards">
          <div><h4>Vehículo propio, sin cobrar</h4><p>Es transporte privado: el club o un adulto lleva a los jugadores en su propio vehículo para una necesidad propia, sin cobrar (Ley 336 de 1996, art. 5). Aun así, con autorización de las familias, conductor verificado y SOAT vigente.</p></div>
          <div><h4>Si se paga, empresa habilitada</h4><p>Si el club contrata o paga el transporte, debe hacerlo con una empresa habilitada en <b>servicio especial</b>, con contrato escrito (Decreto 1079 de 2015, art. 2.2.1.6.3.1). Esas empresas deben tener pólizas de responsabilidad civil contractual y extracontractual.</p></div>
          <div><h4>El carro particular “pagado”</h4><p>Usar un vehículo particular para un servicio distinto del que tiene autorizado es una infracción de tránsito que puede llevar a la inmovilización (Ley 769 de 2002, art. 131). Y si hay un accidente, el club queda sin las pólizas del servicio especial.</p></div>
        </div>
        <p class="tip">El SOAT cubre los gastos médicos de <b>todas las víctimas</b> de un accidente de tránsito, incluidos los pasajeros (Decreto 663 de 1993, art. 192). Antes de subir a los jugadores, verifica que el vehículo lo tenga vigente.</p>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Revisa la póliza de tu club',
    intro: 'Si el club ya tiene póliza, revísala con la lista. Si no tiene, úsala para comparar cotizaciones.',
    tituloSalida: 'REVISIÓN DE LA PÓLIZA DEL CLUB',
    campos: [
      { id: 'aseguradora', etiqueta: 'Aseguradora', placeholder: 'Escribe “sin póliza” si el club no tiene' },
      { id: 'valor', etiqueta: 'Valor por jugador o total', placeholder: 'Ej.: $00.000 por jugador al año' },
      { id: 'inicio', etiqueta: 'Fecha de inicio de la vigencia', tipo: 'date' }
    ],
    requeridos: ['aseguradora'],
    vence: { campo: 'inicio', anos: 1, etiqueta: 'La póliza vence el' },
    grupos: [
      { nombre: 'Qué cubre', items: [
        { t: 'Cubre entrenamientos, partidos y torneos, no solo los partidos oficiales.', nota: 'Pide que lo diga por escrito en la póliza.' },
        { t: 'Cubre los desplazamientos del equipo a partidos y torneos.', nota: 'Pregunta si cubre los trayectos de ida y vuelta.' },
        { t: 'Incluye gastos médicos, incapacidad permanente y muerte accidental, con montos claros.', nota: 'Compara los montos entre aseguradoras.' },
        { t: 'Leímos las exclusiones: qué no cubre.', nota: 'Revisa en especial lesiones previas y deportes de contacto.' }
      ] },
      { nombre: 'A quién cubre', items: [
        { t: 'Están incluidos todos los jugadores inscritos.', nota: 'Actualiza la lista cuando entren jugadores nuevos.' },
        { t: 'Están incluidos los entrenadores y el cuerpo técnico, o tienen su propia cobertura.', nota: 'Los adultos también pueden lesionarse.' }
      ] },
      { nombre: 'Responsabilidad y transporte', items: [
        { t: 'Evaluamos una póliza de responsabilidad civil para el club.', nota: 'Pide la cotización junto con la de accidentes.' },
        { t: 'Cuando pagamos transporte, contratamos una empresa habilitada en servicio especial, con contrato escrito.', nota: 'Pide la tarjeta de operación y las pólizas de la empresa.' }
      ] },
      { nombre: 'Cómo se usa', items: [
        { t: 'Sabemos cómo reclamar: a quién llamar, qué documentos y en qué plazo.', nota: 'Pídelo por escrito a la aseguradora (lección L5.3).' },
        { t: 'Las familias saben que existe la póliza y qué cubre.', nota: 'Cuéntalo en la reunión de inicio de temporada.' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'La póliza está bien revisada. Pon en el calendario la fecha de renovación.' : 'Hay puntos pendientes. Resuélvelos con la aseguradora antes del próximo torneo.'
  },

  quiz: [
    {
      q: 'El presidente de un club dice: “La ley no nos obliga a tener póliza, entonces no la necesitamos”. ¿Qué le respondes?',
      o: [
        ['Tiene razón: si la ley no la exige, el club no corre ningún riesgo.', 0, 'Sin póliza, el club o sus directivos asumen los gastos que no cubra la EPS y las posibles indemnizaciones.'],
        ['Es cierto que ninguna ley la exige, pero los torneos pueden exigirla y, sin ella, el club asume los gastos de un accidente.', 1, 'Correcto. Por ejemplo, en los nacionales de Difútbol el club sin póliza asume todos los gastos médicos (Reglamento Interclubes 2026, art. 99).'],
        ['No tiene razón: la Resolución 1286 de 2024 obliga a todos los clubes a tener póliza.', 0, 'La Resolución 1286 pide EPS y certificado médico, no póliza.']
      ]
    },
    {
      q: 'Para un torneo, el club recoge dinero entre las familias y le paga a un vecino para que lleve al equipo en su camioneta particular. ¿Qué es correcto?',
      o: [
        ['Está bien, porque el vecino tiene SOAT y licencia de conducción.', 0, 'El SOAT ayuda con los gastos médicos, pero un vehículo particular no puede prestar un servicio pagado.'],
        ['Está bien si las familias firman una autorización.', 0, 'La autorización es necesaria, pero no convierte un servicio pagado en uno legal.'],
        ['Si se paga el transporte, hay que contratar una empresa habilitada en servicio especial, con contrato escrito.', 1, 'Así es (Ley 336 de 1996, art. 5; Decreto 1079 de 2015).']
      ]
    },
    {
      q: 'Un jugador se lesiona al pisar un hueco en la cancha que el entrenador había visto días antes y no señalizó. ¿Qué es lo más probable?',
      o: [
        ['El club y quien estaba a cargo pueden tener que indemnizar, porque hubo negligencia.', 1, 'Correcto. Todo daño que pueda imputarse a negligencia debe repararse (Código Civil, arts. 2341 y 2356).'],
        ['Nadie responde, porque las lesiones son parte del deporte.', 0, 'El riesgo propio del deporte no cubre los daños que se pudieron evitar con un cuidado básico.'],
        ['Solo responde la alcaldía, porque la cancha es pública.', 0, 'El dueño del escenario puede responder, pero eso no libera al club, que conocía el riesgo y no actuó.']
      ]
    }
  ],

  reto: {
    titulo: 'Revisa la protección del club',
    texto: 'El accidente no avisa: la póliza y el transporte se resuelven antes.',
    tareas: [
      'Revisa con la herramienta la póliza del club o, si no tiene, pide dos cotizaciones.',
      'Pregunta a la liga si sus torneos exigen póliza de accidentes.',
      'Para el próximo viaje, define cómo se transportará el equipo según las reglas de esta lección.'
    ]
  }
};
