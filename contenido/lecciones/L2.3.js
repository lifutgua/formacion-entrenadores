/** Bloque Legal · L2. Conformación del club · Lección 3: Personería jurídica, RUT y cuenta bancaria. */
export default {
  id: 'L2.3',
  lead: 'El reconocimiento hace que el club exista para el deporte. La personería jurídica lo convierte en una entidad con patrimonio propio, que puede tener NIT, cuenta y contratos. Aquí ves cuándo hace falta, en qué orden se tramita y qué obligaciones trae. Al final sabrás si tu club la necesita y quién hace cada trámite.',
  momentos: { situacion: 1, clave: 6, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La plata en la cuenta de la tesorera',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'El club de Ana Isabel, en Barrancas, consiguió un patrocinador y empezó a cobrar mensualidades. Como el club no tenía cuenta, todo se consignaba en la cuenta de ahorros de la tesorera.',
      'A fin de año, el banco le reportó a la DIAN los movimientos de la tesorera como si fueran suyos, el patrocinador pidió una factura o un certificado que el club no podía dar, y una familia preguntó en la asamblea por qué la plata del club estaba a nombre de una persona.'
    ],
    pregunta: {
      titulo: '¿Qué le faltó al club?',
      texto: 'El club tenía reconocimiento deportivo y estaba afiliado a la liga. ¿Por qué no podía tener una cuenta a su nombre?'
    }
  },

  tituloClave: 'Personería, RUT y cuenta: en ese orden',
  ideas: [
    {
      titulo: 'Cuándo la necesita tu club',
      html: `<p>Por regla general, un club deportivo o promotor municipal <b>no está obligado</b> a tener personería jurídica, salvo cuando quiere acceder a recursos públicos y en los demás casos que diga la ley (Resolución 410 de 2026 del Ministerio del Deporte, art. 37). En la práctica, también la necesitas para:</p>
        <ul>
          <li><b>Abrir una cuenta bancaria a nombre del club.</b> Sin personería, el club no tiene NIT propio y la plata termina en la cuenta de una persona.</li>
          <li><b>Firmar contratos</b> con patrocinadores, proveedores o entrenadores a nombre del club.</li>
          <li><b>Separar el patrimonio</b>: con personería, el club responde con lo suyo. Sin ella, ante una deuda o una demanda responden los directivos y asociados.</li>
        </ul>
        <p class="tip">Los clubes de entidades no deportivas (un colegio, una junta de acción comunal) usan la personería de su entidad o el reconocimiento oficial del colegio (art. 37). No sacan una propia. En un colegio oficial, la plata del club entra por el fondo de servicios educativos del colegio y la aprueba el consejo directivo.</p>`
    },
    {
      titulo: 'Los tres trámites, en orden',
      html: `<ol class="ladder">
          <li><div><h4>Gobernación → personería jurídica</h4><p>La otorga la Gobernación del departamento donde el club tiene su domicilio: en nuestro caso, la Gobernación de La Guajira (art. 37). Pide por escrito la lista de requisitos y formatos. Antes de ir, ajusta los estatutos: con personería, el club debe tener <b>órgano de control</b>, con revisor fiscal que sea contador público con tarjeta profesional vigente (arts. 20 y 23), y el presidente pasa a ser el <b>representante legal</b> (arts. 12 y 13). Desde entonces, cada reforma de estatutos tiene su trámite ante la Gobernación: para afiliarse a la liga, un club con personería presenta sus estatutos con la inscripción ante la autoridad competente (art. 39).</p></div></li>
          <li><div><h4>DIAN → RUT y NIT</h4><p>Con la personería, el club se inscribe en el Registro Único Tributario y recibe su NIT. La inscripción es gratis y se hace antes de empezar a manejar plata (Estatuto Tributario, art. 555-2). Cualquier cambio de dirección, representante legal o actividad se actualiza dentro del mes siguiente; si no, hay sanción por cada día de retraso (art. 658-3). El representante legal suele necesitar la <b>firma electrónica</b> de la DIAN para firmar las declaraciones: tramítala de una vez, porque es lo que más atasca a los clubes nuevos.</p></div></li>
          <li><div><h4>Banco → cuenta del club</h4><p>Con la personería, el certificado de existencia y representación legal y el RUT, el representante legal abre la cuenta a nombre del club. Pide en el banco o la cooperativa su lista de requisitos: cambia de una entidad a otra. Pide que la cuenta tenga <b>firmas conjuntas</b> (por ejemplo, presidente y tesorero), para que nadie mueva la plata solo. Evita la tarjeta débito en manos de una sola persona y presenta los extractos en cada reunión de junta (bloque Administrativo, A4.3).</p></div></li>
        </ol>`
    },
    {
      titulo: 'Lo que trae la personería',
      html: `<div class="cards">
          <div><h4>Obligaciones tributarias</h4><p>Un club con personería es una entidad sin ánimo de lucro, pero eso no lo exime de impuestos: por regla general es contribuyente de renta y <b>declara cada año</b>, aunque haya tenido pocos ingresos (Estatuto Tributario, art. 19). Puede pedir a la DIAN que lo califique en el Régimen Tributario Especial, porque el deporte es una actividad meritoria (arts. 356-2 y 359). Esa calificación se mantiene solo si el club actualiza su información ante la DIAN <b>cada año</b> (art. 364-5): decídanlo con un contador.</p></div>
          <div><h4>Patrocinios y donaciones</h4><p>No es lo mismo una donación que un patrocinio. Para que una empresa tenga un beneficio tributario por donar, el club debe estar en el Régimen Tributario Especial y expedir el certificado de donación (art. 257). Si la empresa paga a cambio de publicidad, puede ser una venta de servicios que obligue al club a facturar. Antes de firmar el primer patrocinio, revísalo con el contador (bloque Administrativo, capítulo A5).</p></div>
          <div><h4>Revisor fiscal y contabilidad</h4><p>El revisor fiscal es obligatorio y el club debe llevar sus cuentas en orden. Busca un contador que conozca entidades sin ánimo de lucro: pregunta en la liga, en el municipio o en los consultorios contables de las universidades de la región.</p></div>
          <div><h4>Papeles al día</h4><p>Para afiliarse a la liga, un club con personería presenta su certificado de existencia y representación legal con <b>no más de tres meses</b> (art. 39). Pregunta en la Gobernación cómo se registran allí los cambios de junta y las reformas de estatutos.</p></div>
        </div>
        <p class="tip"><b>Si tu club todavía no tiene personería</b>, la plata que maneja queda a nombre de personas: si las cuotas, rifas o patrocinios pasan por la cuenta del tesorero, el banco se los reporta a la DIAN como movimientos de él, y puede quedar obligado a declarar renta. Mientras tanto, lleva un libro de caja con recibos y actas que prueben que la plata es del club, y dale al tesorero una carta de la junta que diga que esa cuenta se usa para recaudar fondos del club (no elimina el riesgo tributario, pero ayuda a probarlo), rinde cuentas en cada asamblea y saca la personería apenas el club maneje montos importantes. Consulta las cifras y los topes de cada año con un contador.</p>`
    }
  ],

  herramienta: {
    tipo: 'personeria',
    titulo: '¿Tu club necesita personería jurídica?',
    intro: 'Marca para qué la necesitaría el club y qué tiene listo. La herramienta te dice si es obligatoria o conveniente, en qué orden hacer los trámites y qué falta antes de ir a la Gobernación.'
  },

  quiz: [
    {
      q: 'El club de Ana Isabel tiene reconocimiento deportivo y está afiliado a la liga. ¿Por qué no puede abrir una cuenta a su nombre?',
      o: [
        ['Porque le falta la afiliación a Difútbol.', 0, 'La afiliación sirve para competir; no le da al club existencia como entidad ante un banco.'],
        ['Porque no tiene personería jurídica: sin ella no tiene NIT propio ni existe como entidad con patrimonio propio.', 1, 'Correcto. El reconocimiento es un trámite del deporte; la personería es la que convierte al club en una entidad que puede tener RUT, NIT y cuenta.'],
        ['Porque los clubes de fútbol aficionado no pueden tener cuentas bancarias.', 0, 'Sí pueden, cuando tienen personería, RUT y los documentos que pida el banco.']
      ]
    },
    {
      q: 'Un club acaba de recibir su personería jurídica de la Gobernación. ¿Qué es lo primero que debe hacer antes de recibir la primera consignación?',
      o: [
        ['Inscribirse en el RUT ante la DIAN para obtener su NIT, y luego abrir la cuenta.', 1, 'Así es. El RUT se saca antes de empezar a manejar plata, y el banco lo pide para abrir la cuenta.'],
        ['Abrir la cuenta con la cédula del presidente, que ahora es el representante legal.', 0, 'Una cuenta con la cédula del presidente sigue siendo una cuenta personal. La cuenta debe estar a nombre del club, con su NIT.'],
        ['Esperar a la primera declaración de renta, que es cuando la DIAN asigna el NIT.', 0, 'Es al revés: primero el RUT y el NIT, y después las declaraciones.']
      ]
    },
    {
      q: 'Un directivo dice: “Si sacamos la personería, como somos sin ánimo de lucro, no tenemos que declarar nada”. ¿Qué le respondes?',
      o: [
        ['Tiene razón: las entidades sin ánimo de lucro no son contribuyentes.', 0, 'Los clubes deportivos no están en la lista de entidades no contribuyentes: por regla general declaran renta.'],
        ['Tiene razón, siempre que el club tenga pocos ingresos.', 0, 'Los pocos ingresos no lo eximen: el club declara cada año, aunque haya tenido muy pocos.'],
        ['No: el club declara renta cada año. Puede pedir el Régimen Tributario Especial, pero igual declara. Conviene hacerlo con un contador.', 1, 'Correcto. Sin ánimo de lucro no es lo mismo que sin impuestos (Estatuto Tributario, arts. 19 y 356-2).']
      ]
    }
  ],

  reto: {
    titulo: 'Decidan en junta',
    texto: 'Sacar o no la personería es una decisión del club, no de una persona.',
    tareas: [
      'Llena la herramienta con la junta.',
      'Si la necesitan, pidan por escrito en la Gobernación la lista de requisitos y pregunten en un banco o cooperativa de la región qué piden para abrir la cuenta.',
      'Si deciden seguir sin personería, dejen la decisión en un acta y abran el libro de caja del club.'
    ]
  }
};
