/** Bloque Administrativo · A1. Identidad del club · Lección 2: Quién hace qué: roles en un club pequeño. */
export default {
  id: 'A1.2',
  lead: 'En muchos clubes pequeños una sola persona entrena, cobra, inscribe, lleva el botiquín y maneja el grupo de WhatsApp. Funciona hasta el día en que esa persona se enferma, se cansa o se va. Aquí repartes las funciones del club entre varias personas, cada una con su suplente. Al final te llevas el mapa de quién hace qué.',
  momentos: { situacion: 1, clave: 6, herramienta: 4, comprueba: 2 },

  situacion: {
    titulo: 'El profe que hacía todo',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Durante cinco años, el profe Hernán fue el club: entrenaba tres categorías, cobraba las mensualidades en efectivo, guardaba en su casa las carpetas de los jugadores, con sus registros civiles y datos de salud, y era el único que hablaba con la liga.',
      'En marzo se fue a trabajar a Valledupar. El club no sabía cuánta plata había, no encontraba los registros civiles para inscribir a los jugadores y perdió el plazo de inscripción del torneo.'
    ],
    pregunta: {
      titulo: '¿Qué tendría que haber hecho el club antes?',
      texto: 'Piensa en qué funciones dependían de una sola persona.'
    }
  },

  tituloClave: 'Repartir para durar',
  ideas: [
    {
      titulo: 'Las funciones de un club, aunque sea pequeño',
      html: `<div class="cards">
          <div><h4>Representación</h4><p>Firma, trámites y relación con la liga, la alcaldía y quien presta la cancha (permisos, horarios, llaves).</p></div>
          <div><h4>Tesorería</h4><p>Recibe cuotas, paga, guarda soportes y rinde cuentas (capítulo A4).</p></div>
          <div><h4>Secretaría</h4><p>Carpetas de jugadores, inscripciones y actas (lección L3.2). Puede ser también la responsable de los datos personales (lección L6.1).</p></div>
          <div><h4>Cumplimiento</h4><p>Lleva el calendario de vencimientos: reconocimiento, consultas de inhabilidades, inscripciones, póliza y obligaciones con la DIAN. Puede ser la misma persona de la secretaría, pero alguien tiene que tenerlo a cargo.</p></div>
          <div><h4>Coordinación deportiva</h4><p>Categorías, horarios, entrenadores y plan de la temporada (capítulo A2).</p></div>
          <div><h4>Protección</h4><p>Recibe alertas y activa la ruta (lecciones I3 y L4.3). Mejor que no sea un entrenador, y que su suplente sea otra persona: si el señalado es el responsable, el suplente actúa.</p></div>
          <div><h4>Emergencias</h4><p>Botiquín completo y protocolo a mano (lección I4).</p></div>
          <div><h4>Delegado de partido</h4><p>Planillas, carnés, tarjetas y boletines (lección L10.1). Revisa si el reglamento del torneo exige inscribirlo como oficial.</p></div>
          <div><h4>Comunicaciones</h4><p>Grupo de familias y redes del club (capítulo A8).</p></div>
        </div>
        <p class="tip">Estas son funciones del día a día. Los órganos de gobierno (asamblea, administración, comisión disciplinaria y control) son otra cosa y los define la norma y los estatutos (lección L2.3).</p>`
    },
    {
      titulo: 'Tres reglas para repartir',
      html: `<ol class="ladder">
          <li><div><h4>Nadie con más de tres funciones</h4><p>Si una persona tiene cuatro o más, el club se para cuando ella falta. Los papás y mamás suelen ayudar con gusto si se les pide algo concreto y por un tiempo definido. Si asumen una función con contacto con los jugadores (emergencias, delegado, transporte), regístralos como voluntarios y haz la consulta de inhabilidades antes de empezar (lecciones L4.1 y L8.1).</p></div></li>
          <li><div><h4>Cada función clave con suplente</h4><p>Representación, tesorería, secretaría, protección y emergencias no pueden quedar en el aire.</p></div></li>
          <li><div><h4>La plata con control</h4><p>Quien cobra no debería ser la única persona que revisa las cuentas. Como ejemplo: dos firmas para los pagos, o un informe mensual que revisa otra persona (capítulo A4). Los entrenadores no cobran en efectivo, y la plata nunca entra a cuentas personales, tampoco a un Nequi o Daviplata personal: si el club no tiene cuenta, libro de caja con recibos numerados y firmado por dos directivos (lecciones L7.1 y L7.2).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Que la información no viva en una casa',
      html: `<ul>
          <li>Las carpetas de los jugadores, las actas y los soportes de pagos se guardan en la sede o en una carpeta en la nube del club, con acceso para más de una persona (lección L6.1).</li>
          <li>Las cuentas del club (correo, redes, grupos, banco) son del club, no de una persona. Cada una tiene al menos dos administradores y un correo de recuperación del club. Cuando cambia la junta, se actualizan las firmas del banco junto con el reconocimiento y el RUT (lecciones L2.2 y L7.1).</li>
          <li>Cuando alguien deja una función, entrega con un acta sencilla: carpetas, claves, plata y pendientes.</li>
          <li>Cada función tiene una hoja de una página: qué hace, cada cuánto y dónde están las cosas. Así el suplente puede asumir sin empezar de cero.</li>
        </ul>
        <p class="tip">Si tu club es tan pequeño que no hay a quién repartir, empieza por dos cosas: un suplente para la plata y que las carpetas no estén solo en tu casa.</p>`
    }
  ],

  herramienta: {
    tipo: 'roles',
    titulo: 'Arma el mapa de quién hace qué',
    intro: 'Escribe quién hace cada función hoy, no quién debería hacerla. La herramienta te avisa dónde está el riesgo.'
  },

  quiz: [
    {
      q: 'En un club, la misma persona es presidente, cobra las mensualidades, paga los gastos y nadie más revisa las cuentas. ¿Cuál es el mejor primer paso?',
      o: [
        ['Ninguno: si es de confianza, no hace falta control.', 0, 'El control protege también a quien maneja la plata, porque le permite mostrar que todo está en orden.'],
        ['Que otra persona revise un informe mensual de ingresos y gastos, o que los pagos lleven dos firmas.', 1, 'Correcto: es un control sencillo que no exige contratar a nadie.'],
        ['Cambiar al presidente.', 0, 'El problema no es la persona, sino la falta de control.']
      ]
    },
    {
      q: '¿Cuál de estas funciones necesita suplente con más urgencia?',
      o: [
        ['Comunicaciones: si nadie publica en redes, el club se olvida.', 0, 'Es útil, pero su ausencia por unos días no pone en riesgo a nadie.'],
        ['Protección de los jugadores: si llega una alerta y el responsable no está, alguien tiene que activar la ruta.', 1, 'Así es. Junto con emergencias, es una función que no puede esperar.'],
        ['Material y uniformes.', 0, 'Puede esperar unos días sin consecuencias graves.']
      ]
    }
  ],

  reto: {
    titulo: 'Reparte las funciones',
    texto: 'Un club que depende de una sola persona dura lo que esa persona aguante.',
    tareas: [
      'Completa el mapa con la realidad de hoy.',
      'Busca un suplente para cada función clave; pídele a una familia una tarea concreta.',
      'Saca las carpetas y las claves del club de las casas personales, y arma el calendario de vencimientos.'
    ]
  }
};
