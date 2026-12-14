/** Bloque Legal · L7. Tributación · Lección 1: El club ante la DIAN: RUT, régimen y declaración de renta. */
export default {
  id: 'L7.1',
  lead: 'Muchos clubes creen que, por no tener ánimo de lucro, no tienen nada que ver con la DIAN. No es así. Aquí ves qué obligaciones tiene un club con personería jurídica, qué cambia si no la tiene y por qué le conviene pedir el régimen tributario especial. Al final te llevas el calendario tributario de tu club.',
  momentos: { situacion: 1, clave: 7, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La carta de la DIAN',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'Un club de Barrancas sacó su personería jurídica y el RUT hace cuatro años, para recibir un apoyo de la alcaldía. Como el club “no tiene ánimo de lucro” y casi no maneja plata, nunca presentó declaraciones.',
      'Este año llegó una carta de la DIAN: el club debía declaraciones de renta de varios años y tenía sanciones por no presentarlas. Además, el tesorero se había cambiado de casa y la dirección del RUT ya no era la del club.'
    ],
    pregunta: {
      titulo: '¿En qué se equivocó el club?',
      texto: 'Piensa en qué significa “no tener ánimo de lucro” para la DIAN, y en qué obligaciones nacen al sacar el RUT.'
    }
  },

  tituloClave: 'Sin ánimo de lucro no es lo mismo que sin impuestos',
  ideas: [
    {
      titulo: 'Qué es el club para la DIAN',
      html: `<ul>
          <li>Un club con personería jurídica es una entidad sin ánimo de lucro. Por regla general, es <b>contribuyente del impuesto de renta</b>, como una sociedad (Estatuto Tributario, art. 19).</li>
          <li>Los clubes deportivos no están en la lista de entidades que no son contribuyentes (arts. 22 y 23). Y el reconocimiento deportivo es un trámite del deporte: no cambia el régimen tributario.</li>
          <li>Excepcionalmente, el club puede pedir a la DIAN que lo califique en el <b>Régimen Tributario Especial</b>. La promoción y el apoyo de las actividades deportivas es una actividad meritoria (art. 359, num. 8).</li>
        </ul>
        <p class="tip"><b>Si tu club no tiene personería jurídica</b>, no es una entidad ante la DIAN: no tiene RUT propio ni declara. La plata que maneja queda a nombre de personas: si las cuotas, rifas o donaciones pasan por la cuenta del tesorero, los bancos se las reportan a la DIAN como movimientos de él. Si sus consignaciones del año superan 1.400 UVT (unos $73 millones en 2026), queda obligado a declarar renta (Estatuto Tributario, art. 594-3), y la DIAN puede pedirle que explique de dónde salió la plata. Lleva un libro de caja con recibos y actas que prueben que la plata es del club, y saca la personería si el club maneja montos importantes. Si el club recibe apoyos públicos, la Resolución 1286 de 2024 le exige personería y RUT (art. 23).</p>`
    },
    {
      titulo: 'El Régimen Tributario Especial: qué da y qué pide',
      html: `<div class="cards">
          <div><h4>Lo que da</h4><p>Tributa solo sobre el excedente, a una tarifa del 20%, y ese excedente queda exento si se reinvierte en el objeto del club el año siguiente (arts. 356 y 358). Además, quien le dona puede descontar el 25% de la donación de su impuesto (art. 257).</p></div>
          <div><h4>Lo que pide</h4><p>Estar legalmente constituido, tener una actividad meritoria abierta a la comunidad y no repartir excedentes (art. 19). Se pide en el aplicativo web de la DIAN (art. 356-2).</p></div>
          <div><h4>Lo que hay que mantener</h4><p>Actualizar el registro web cada año, en los primeros seis meses (art. 364-5). Si el club incumple los requisitos del régimen, pierde sus beneficios y vuelve a tributar como una sociedad (art. 364-3).</p></div>
        </div>
        <p>Si la DIAN no califica al club, este sigue en el régimen ordinario (art. 356-2).</p>`
    },
    {
      titulo: 'Las obligaciones que no se pueden olvidar',
      html: `<ol class="ladder">
          <li><div><h4>RUT al día</h4><p>La inscripción se hace antes de empezar la actividad (art. 555-2). Cualquier cambio (dirección, representante legal, actividad) se actualiza dentro del mes siguiente. Si no, la sanción es de una UVT por día de retraso (art. 658-3).</p></div></li>
          <li><div><h4>Declaración de renta cada año</h4><p>El club declara cada año, sea ordinario o del régimen especial, aunque haya tenido muy pocos ingresos. Las fechas cambian cada año: revísalas en el calendario tributario de la DIAN.</p></div></li>
          <li><div><h4>Sanciones</h4><p>Declarar tarde tiene sanción. Si no hay impuesto a cargo, se calcula sobre los ingresos brutos (art. 641), y la mínima es de 10 UVT (art. 639): en 2026, unos $523.740, con la UVT en $52.374 (Resolución DIAN 238 de 2025). Si el club declara antes de que la DIAN lo emplace, la sanción se reduce (art. 640).</p></div></li>
          <li><div><h4>Un contador</h4><p>Las declaraciones y la solicitud del régimen especial conviene hacerlas con un contador público. Pregunta en la liga o en el municipio si hay apoyo para clubes.</p></div></li>
        </ol>`
    }
  ],

  herramienta: {
    tipo: 'checklist',
    titulo: 'Arma el calendario tributario de tu club',
    intro: 'Marca cómo está tu club. Las fechas exactas cambian cada año: búscalas en el calendario tributario de la DIAN con el último dígito del NIT del club.',
    tituloSalida: 'CALENDARIO TRIBUTARIO DEL CLUB',
    campos: [
      { id: 'nit', etiqueta: 'NIT del club', placeholder: 'Escribe “sin personería” si no tiene' },
      { id: 'contador', etiqueta: 'Contador público que asesora al club', placeholder: 'Nombre y contacto' },
      { id: 'renta', etiqueta: 'Fecha límite de la próxima declaración de renta', tipo: 'date' }
    ],
    requeridos: ['nit'],
    grupos: [
      { nombre: 'Identidad del club', items: [
        { t: 'El club tiene personería jurídica, o la junta decidió conscientemente no tenerla.', nota: 'Sin personería, la plata queda a nombre de personas (lección L2.1).' },
        { t: 'El RUT está a nombre del club, con dirección, representante legal y actividad actualizados.', nota: 'Actualízalo dentro del mes siguiente a cualquier cambio.' }
      ] },
      { nombre: 'Régimen', items: [
        { t: 'Sabemos en qué régimen está el club: ordinario o especial.', nota: 'Lo dice el RUT. Pregúntalo al contador.' },
        { t: 'Evaluamos con el contador pedir el Régimen Tributario Especial.', nota: 'Revisa que los estatutos prohíban repartir excedentes.' },
        { t: 'Si estamos en el régimen especial, actualizamos el registro web en el primer semestre.', nota: 'Pon la fecha en el calendario del club.' }
      ] },
      { nombre: 'Declaraciones', items: [
        { t: 'El club presentó la declaración de renta de todos los años desde que tiene RUT.', nota: 'Si falta alguna, preséntala cuanto antes con el contador: si declaras antes de que la DIAN te requiera, la sanción es menor.' },
        { t: 'Tenemos anotada la fecha de la próxima declaración.', nota: 'Calendario tributario de la DIAN.' },
        { t: 'La contabilidad y los soportes del año están ordenados para el contador.', nota: 'Lección L7.3.' }
      ] }
    ],
    veredicto: (r, d) => (/sin/i.test((d && d.nit) || '') ? 'Ojo: sin personería, la plata del club queda a nombre de personas. Que no pase por la cuenta personal del tesorero, y lleva libro de caja con recibos y actas.\n' : '') + (r.si === r.total ? 'El club está al día con la DIAN.' : 'Empieza por lo atrasado: declaraciones sin presentar y RUT desactualizado.')
  },

  quiz: [
    {
      q: 'El tesorero dice: “Somos un club sin ánimo de lucro, así que no tenemos que declarar renta”. ¿Qué es correcto?',
      o: [
        ['Tiene razón: las entidades sin ánimo de lucro no declaran.', 0, 'Por regla general, las entidades sin ánimo de lucro son contribuyentes de renta (Estatuto Tributario, art. 19).'],
        ['El club con personería y RUT declara renta cada año, aunque esté en el régimen especial y tenga pocos ingresos.', 1, 'Correcto. Los clubes deportivos no están en la lista de no contribuyentes.'],
        ['Solo declara si tuvo excedentes.', 0, 'La obligación de declarar no depende de tener excedentes.']
      ]
    },
    {
      q: 'Una empresa quiere donarle al club y pregunta si puede descontar la donación de su impuesto. ¿Qué necesita el club?',
      o: [
        ['Basta con el reconocimiento deportivo de la alcaldía.', 0, 'El reconocimiento deportivo no es un régimen tributario.'],
        ['Estar calificado en el Régimen Tributario Especial antes de recibir la donación y expedir el certificado.', 1, 'Así es (Estatuto Tributario, arts. 125-1, 125-3 y 257).'],
        ['Que la donación se haga en efectivo, con un recibo del tesorero.', 0, 'Las donaciones con beneficio tributario se hacen por medios financieros (art. 125-2).']
      ]
    },
    {
      q: 'El club cambió de presidente, que es su representante legal. ¿Qué pasa con el RUT?',
      o: [
        ['Hay que actualizarlo dentro del mes siguiente; si no, la sanción es de una UVT por día de retraso.', 1, 'Correcto (Estatuto Tributario, art. 658-3).'],
        ['No hace falta: el RUT es del club, no del presidente.', 0, 'El representante legal es un dato del RUT y debe estar actualizado.'],
        ['Se actualiza al presentar la próxima declaración.', 0, 'El plazo es de un mes desde el cambio.']
      ]
    }
  ],

  reto: {
    titulo: 'Pon al club en regla con la DIAN',
    texto: 'Lo atrasado se vuelve más caro cada mes.',
    tareas: [
      'Revisa el RUT del club: dirección, representante legal y régimen.',
      'Averigua si el club tiene declaraciones sin presentar.',
      'Habla con un contador sobre el Régimen Tributario Especial.'
    ]
  }
};
