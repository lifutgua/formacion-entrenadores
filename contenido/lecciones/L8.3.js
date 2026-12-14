/** Bloque Legal · L8. Contratación · Lección 3: Seguridad social, pagos y terminación. */
export default {
  id: 'L8.3',
  lead: 'Firmar bien es la mitad del trabajo. La otra mitad es cumplir mientras dura la relación y terminarla bien. Aquí ves qué revisar cada mes, cómo pagar y cómo terminar un vínculo sin crear un problema. Al final te llevas la lista de cumplimiento laboral de tu club.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La lesión del preparador',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Un preparador físico con contrato de servicios de seis meses se rompió los ligamentos durante un entrenamiento en Maicao. Nadie lo había afiliado a la ARL y llevaba dos meses sin pagar su seguridad social.',
      'Ese mismo mes, el club despidió a la entrenadora de la sub-11, que tenía contrato de trabajo, por mensaje de WhatsApp y sin decirle por qué.'
    ],
    pregunta: {
      titulo: '¿Qué hizo mal el club en cada caso?',
      texto: 'Piensa en lo que había que revisar antes de pagar y en cómo se termina un contrato de trabajo.'
    }
  },

  tituloClave: 'Cumplir cada mes y terminar bien',
  ideas: [
    {
      titulo: 'Lo que se revisa cada mes',
      html: `<div class="cards">
          <div><h4>Contratistas</h4><p>Antes de pagar, pide la planilla de seguridad social del mes. Además de proteger al club, es la condición para que el pago se pueda deducir en renta (Estatuto Tributario, art. 108, par. 2).</p></div>
          <div><h4>ARL</h4><p>El club afilia al contratista con contrato de más de un mes. El contratista paga si el riesgo es I, II o III, y el club si es IV o V (Ley 1562 de 2012, art. 2; Decreto 1072 de 2015, art. 2.2.4.2.2.13). Si el club no lo afilia y hay un accidente, puede tener que responder por lo que habría cubierto la ARL: consúltalo con el asesor.</p></div>
          <div><h4>Trabajadores</h4><p>Salario, aportes a seguridad social y prestaciones al día. Con el contador, la nómina y la planilla de cada mes.</p></div>
        </div>`
    },
    {
      titulo: 'Jornada y recargos de los trabajadores',
      html: `<ul>
          <li>La jornada máxima es de 42 horas a la semana desde julio de 2026, después de la reducción gradual de la Ley 2101 de 2021 (Código Sustantivo del Trabajo, art. 161, modificado por la Ley 2466 de 2025).</li>
          <li>El trabajo nocturno empieza a las 7 de la noche y tiene un recargo del 35% (arts. 160 y 168).</li>
          <li>El recargo por trabajar en domingo o festivo es del 90% desde julio de 2026 y del 100% desde julio de 2027 (art. 179).</li>
        </ul>
        <p class="tip">Jornada y recargos aplican a los trabajadores, no a contratistas ni voluntarios. Los partidos suelen ser los fines de semana. Si el club tiene trabajadores, planifica sus días de descanso y los recargos con el contador.</p>`
    },
    {
      titulo: 'Terminar bien',
      html: `<ol class="ladder">
          <li><div><h4>Contratista</h4><p>Según el contrato: con el preaviso pactado o de inmediato por incumplimiento de las cláusulas de protección. Por escrito.</p></div></li>
          <li><div><h4>Antes de despedir, pregunta</h4><p>A una trabajadora embarazada o en las 18 semanas posteriores al parto no se la puede despedir sin autorización del inspector de trabajo (Código Sustantivo del Trabajo, arts. 239 y 240). Tampoco a una persona por razón de su discapacidad sin autorización de la oficina de trabajo (Ley 361 de 1997, art. 26). Si hay embarazo, lactancia, incapacidad o una condición de salud, consulta antes con un abogado laboral.</p></div></li>
          <li><div><h4>Trabajador con justa causa</h4><p>La causa debe ser una de las de la ley, por ejemplo un acto inmoral o delictuoso en el trabajo, y se le dice por escrito al terminar (art. 62). Antes, infórmale los hechos y escúchalo: es una garantía mínima aunque el despido no sea una sanción (Corte Constitucional, Sentencia SU-449 de 2020). En las empresas de menos de diez trabajadores, eso es lo mínimo exigible; con más, aplica el procedimiento completo (art. 115, modificado por la Ley 2466 de 2025; Circular 0048 de 2026 del Ministerio del Trabajo).</p></div></li>
          <li><div><h4>Trabajador sin justa causa</h4><p>Se paga la indemnización: en un contrato indefinido, por lo menos 30 días de salario el primer año (art. 64).</p></div></li>
          <li><div><h4>Siempre</h4><p>Liquidación y pago de salarios y prestaciones al terminar: si se demoran, puede haber una indemnización por cada día de retardo (art. 65). Paz y salvo y entrega de los materiales y datos del club. Ante una denuncia, primero la separación preventiva: con un trabajador, otras funciones o licencia remunerada (lección L8.2).</p></div></li>
        </ol>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Revisa el cumplimiento laboral de tu club',
    intro: 'Marca cómo está tu club. Si no tiene contratistas o trabajadores, marca “Listo” en esos puntos y concéntrate en los voluntarios.',
    tituloSalida: 'LISTA DE CUMPLIMIENTO LABORAL DEL CLUB',
    campos: [
      { id: 'responsable', etiqueta: 'Responsable de los contratos en el club', placeholder: 'Nombre y cargo' },
      { id: 'asesor', etiqueta: 'Abogado o contador laboral que asesora al club', placeholder: 'Nombre y contacto' }
    ],
    requeridos: ['responsable'],
    grupos: [
      { nombre: 'Vínculos', items: [
        { t: 'Cada persona tiene su ficha de vinculación y el vínculo corresponde a la realidad.', nota: 'Lección L8.1.' },
        { t: 'Cada contratista y voluntario tiene su acuerdo escrito con las cláusulas de protección.', nota: 'Lección L8.2.' },
        { t: 'Hay reglamento de voluntariado a la vista y registro de voluntarios.', nota: 'Decreto 4290 de 2005.' }
      ] },
      { nombre: 'Cada mes', items: [
        { t: 'Antes de pagar a un contratista, revisamos su planilla de seguridad social.', nota: 'Pídela con la cuenta de cobro.' },
        { t: 'Los contratistas con contrato de más de un mes están afiliados a la ARL.', nota: 'La afiliación la hace el club.' },
        { t: 'Los trabajadores tienen salario, aportes y prestaciones al día.', nota: 'Con el contador.' }
      ] },
      { nombre: 'Entrenadores', items: [
        { t: 'Cada entrenador está inscrito en el Registro de Entrenadores Deportivos y guardamos copia.', nota: 'Ley 2210 de 2022, art. 7.' }
      ] },
      { nombre: 'Terminación', items: [
        { t: 'Sabemos cómo terminar cada vínculo: por escrito, con la causa y escuchando antes a la persona.', nota: 'Consulta con el asesor antes de terminar un contrato de trabajo.' },
        { t: 'Antes de terminar un contrato de trabajo, verificamos que no haya embarazo, lactancia, incapacidad o condición de salud que exija autorización.', nota: 'CST arts. 239 y 240; Ley 361 de 1997, art. 26.' },
        { t: 'Al terminar, pagamos la liquidación de inmediato y hacemos paz y salvo y entrega de materiales y datos.', nota: 'La demora en pagar genera indemnización (CST art. 65).' }
      ] }
    ],
    veredicto: r => r.si === r.total ? 'El club cumple con quienes trabajan en él.' : 'Empieza por la ARL de los contratistas: un accidente sin ARL es el riesgo más grande.'
  },

  quiz: [
    {
      q: 'Un preparador físico con contrato de servicios de seis meses se lesiona entrenando. No estaba afiliado a la ARL. ¿Qué falló?',
      o: [
        ['Nada: los contratistas no necesitan ARL.', 0, 'Con contratos de más de un mes, la afiliación es obligatoria (Ley 1562 de 2012, art. 2).'],
        ['El club debía afiliarlo a la ARL porque el contrato duraba más de un mes, y revisar sus aportes cada mes.', 1, 'Correcto: la afiliación corre por cuenta del contratante.'],
        ['Él debía afiliarse solo, y el club no tiene ninguna responsabilidad.', 0, 'La ley pone la afiliación a cargo del contratante.']
      ]
    },
    {
      q: 'El club quiere terminar el contrato de trabajo de una entrenadora por bajo rendimiento, que no es una justa causa de la ley. ¿Qué corresponde?',
      o: [
        ['Avisarle por WhatsApp y no pagar nada.', 0, 'Sin justa causa hay indemnización (Código Sustantivo del Trabajo, art. 64).'],
        ['Terminarlo por escrito, pagar la indemnización y hacer la liquidación.', 1, 'Así es. Consulta antes con un abogado o contador laboral.'],
        ['Cambiarle el contrato a uno de servicios para poder terminarlo sin pagar.', 0, 'Eso no cambia la realidad y puede agravar el problema.']
      ]
    }
  ],

  reto: {
    titulo: 'Pon al día el cumplimiento',
    texto: 'Lo laboral se revisa cada mes, no solo cuando hay un problema.',
    tareas: [
      'Revisa que cada contratista con contrato de más de un mes esté afiliado a la ARL.',
      'Desde el próximo pago, pide la planilla de seguridad social con cada cuenta de cobro.',
      'Define con la junta cómo se termina cada tipo de vínculo.'
    ]
  }
};
