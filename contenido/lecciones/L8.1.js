/** Bloque Legal · L8. Contratación · Lección 1: Voluntario, contratista o trabajador: cómo vincular a quien entrena. */
export default {
  id: 'L8.1',
  lead: 'En los clubes aficionados casi nadie firma nada: hay voluntarios, “colaboradores” a los que se les da algo cada mes y entrenadores con “contrato de servicios”. Pero para la ley lo que cuenta es cómo se trabaja, no el nombre del papel. Aquí ves cómo distinguir los tres vínculos. Al final te llevas una ficha de vinculación para cada persona del club.',
  momentos: { situacion: 1, clave: 7, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'El “apoyo” de cada mes',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Durante tres años, el profe Rafael entrenó la sub-15 de un club de Fonseca. El club le daba $600.000 cada mes como “apoyo voluntario”, le fijaba los horarios de lunes a viernes y el presidente le decía a quién convocar y le llamaba la atención si llegaba tarde.',
      'Cuando el club decidió cambiarlo, Rafael reclamó prestaciones sociales e indemnización. El presidente respondió: “Usted era voluntario, nunca firmó contrato”.'
    ],
    pregunta: {
      titulo: '¿Quién tiene razón?',
      texto: 'Piensa en lo que pasaba en la realidad: pago, horario y órdenes.'
    }
  },

  tituloClave: 'Lo que cuenta es la realidad',
  ideas: [
    {
      titulo: 'Los tres elementos del contrato de trabajo',
      html: `<div class="cards">
          <div><h4>Actividad personal</h4><p>La persona hace el trabajo ella misma.</p></div>
          <div><h4>Subordinación</h4><p>El club puede darle órdenes sobre el modo, el tiempo o la cantidad de trabajo, e imponerle reglamentos.</p></div>
          <div><h4>Salario</h4><p>Recibe un pago como retribución por su trabajo, sin importar cómo se llame: “apoyo”, “bonificación” o “pago por partido” (Código Sustantivo del Trabajo, art. 127).</p></div>
        </div>
        <p>Si se reúnen los tres, hay contrato de trabajo, y no deja de serlo por el nombre que se le dé (art. 23). Además, la ley presume que toda relación de trabajo personal es un contrato de trabajo (art. 24), y la Constitución da primacía a la realidad sobre las formalidades (art. 53).</p>`
    },
    {
      titulo: 'Tres vínculos, tres reglas',
      html: `<ol class="ladder">
          <li><div><h4>Voluntario</h4><p>Colabora sin remuneración, de forma libre (Ley 720 de 2001, art. 3). El club debe tener un reglamento de voluntariado visible y un registro de voluntarios (Decreto 4290 de 2005, arts. 2 y 3). Si se le reembolsan gastos, solo contra soportes y nunca como una suma fija.</p></div></li>
          <li><div><h4>Contratista de prestación de servicios</h4><p>Trabaja con autonomía, sin horario impuesto ni órdenes sobre cómo hacer su trabajo, y entrega resultados. Si gana un salario mínimo o más al mes, cotiza a salud y pensión sobre una base mínima del 40% del valor mensual del contrato (Ley 2277 de 2022, art. 89). Si gana menos, esa regla no aplica igual, y el costo de la seguridad social puede ser alto frente al pago: revísalo con el contador antes de contratar. Si el contrato dura más de un mes, el club lo afilia a la ARL (Ley 1562 de 2012, art. 2).</p></div></li>
          <li><div><h4>Trabajador</h4><p>Hay pago, subordinación y trabajo personal. El contrato a término indefinido es la regla general; el de término fijo o por obra debe hacerse por escrito o se entiende indefinido (Código Sustantivo del Trabajo, arts. 46 y 47, modificados por la Ley 2466 de 2025). Tiene derecho a salario mínimo o proporcional, seguridad social y prestaciones.</p></div></li>
        </ol>
        <p class="tip">El salario mínimo de 2026 es de $1.750.905 (Decreto 1469 de 2025; mientras estuvo suspendido, el Decreto 0159 de 2026 mantuvo el mismo valor) y el auxilio de transporte de $249.095 (Decreto 1470 de 2025). Para trabajadores de tiempo parcial que ganan menos de un salario mínimo existe la cotización por semanas (Decreto 1072 de 2015, arts. 2.2.1.6.4.1 y siguientes): pregúntale al contador.</p>`
    },
    {
      titulo: 'Las señales de alerta',
      html: `<ul>
          <li>Pagos fijos cada mes o “por partido” de forma regular a alguien que se llama voluntario.</li>
          <li>Un “contratista” al que el club le fija horario, le da órdenes y le llama la atención.</li>
          <li>Un contrato de servicios que se renueva año tras año para la misma labor diaria.</li>
        </ul>
        <p>Si ves estas señales, la relación probablemente es laboral. Lo más seguro es formalizarla como tal o cambiar de verdad la forma de trabajar. Consulta con un abogado o contador laboral.</p>
        <p class="tip">Sea cual sea el vínculo, quien entrena debe estar inscrito en el Registro de Entrenadores Deportivos (Ley 2210 de 2022, art. 7) y tener su consulta de inhabilidades al día (lección L4.1).</p>`
    }
  ],

  herramienta: {
    tipo: 'vinculo',
    titulo: 'Haz la ficha de vinculación',
    intro: 'Hazla para cada persona que colabora con el club, empezando por los entrenadores. Responde según lo que pasa en la realidad.'
  },

  quiz: [
    {
      q: 'Un club le da $600.000 cada mes a un entrenador “voluntario”, le fija horario de lunes a viernes y el presidente le da órdenes. Nunca firmó nada. ¿Qué es?',
      o: [
        ['Un voluntario, porque así lo llamaron y no hay contrato escrito.', 0, 'El nombre no cambia la realidad, y el contrato de trabajo puede ser verbal (Código Sustantivo del Trabajo, art. 37).'],
        ['Un contrato de trabajo: hay trabajo personal, subordinación y pago periódico.', 1, 'Correcto (arts. 23 y 24; Constitución, art. 53).'],
        ['Un contratista, porque no tiene un contrato laboral firmado.', 0, 'Un contratista trabaja con autonomía, sin horario ni órdenes.']
      ]
    },
    {
      q: 'Una preparadora física trabaja con el club por contrato de servicios de seis meses, con autonomía y sin horario impuesto. ¿Qué debe verificar el club?',
      o: [
        ['Nada: es independiente y se encarga de todo.', 0, 'El club debe afiliarla a la ARL y conviene que verifique sus aportes.'],
        ['Que pague su seguridad social y afiliarla a la ARL, porque el contrato dura más de un mes.', 1, 'Así es. Si gana un salario mínimo o más, cotiza sobre el 40% del valor mensual (Ley 2277 de 2022, art. 89; Ley 1562 de 2012, art. 2).'],
        ['Que tenga salario mínimo y prestaciones sociales.', 0, 'Eso corresponde a un contrato de trabajo, no a uno de servicios.']
      ]
    },
    {
      q: 'Un papá colabora como utilero los sábados, sin pago. A veces el club le reembolsa la gasolina. ¿Qué es lo correcto?',
      o: [
        ['Reembolsarle una suma fija cada mes, para simplificar.', 0, 'Una suma fija y periódica puede parecer un salario.'],
        ['Reembolsar solo los gastos con soportes, registrarlo como voluntario y que conozca el reglamento de voluntariado.', 1, 'Correcto (Ley 720 de 2001; Decreto 4290 de 2005). Y conviene incluirlo en la póliza de accidentes del club (lección L5.2).'],
        ['Hacerle un contrato de trabajo.', 0, 'Si no hay remuneración ni subordinación, es voluntariado.']
      ]
    }
  ],

  reto: {
    titulo: 'Revisa los vínculos del club',
    texto: 'Un reclamo laboral puede costarle al club más que un año de cuotas.',
    tareas: [
      'Haz la ficha de vinculación de cada entrenador y colaborador del club.',
      'Identifica las relaciones con señales de alerta y llévalas a la junta.',
      'Si el club tiene voluntarios, prepara el reglamento de voluntariado y el registro.'
    ]
  }
};
