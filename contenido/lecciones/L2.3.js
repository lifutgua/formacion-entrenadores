/** Bloque Legal · L2. Constitución y legalización del club · Lección 3: Estatutos y junta directiva que funcionen de verdad. */
export default {
  id: 'L2.3',
  lead: 'Muchos clubes tienen una junta que solo existe en el papel. Aquí ves qué órganos exige la norma, quién puede estar en cada uno y qué deben decir los estatutos. Al final te llevas la estructura directiva de tu club con alertas de lo que falta.',
  momentos: { situacion: 1, clave: 5, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'La sanción que nadie podía decidir',
    nota: 'Caso ilustrativo; los nombres son ficticios.',
    parrafos: [
      'En el club de Hernán, un jugador de la sub-17 insultó a un árbitro y la liga pidió que el club tomara medidas. Hernán buscó a la comisión disciplinaria: uno de sus miembros era el papá del jugador, otro era el tesorero del club y el tercero nunca se nombró.',
      'Sin una comisión que pudiera decidir, la sanción la puso el entrenador “a dedo”. La familia reclamó que era injusta, y tenía un punto: el club no había seguido su propio procedimiento.'
    ],
    pregunta: {
      titulo: '¿Qué habría cambiado una comisión bien conformada?',
      texto: 'Piensa en quién debería decidir una sanción y quién no debería estar en esa decisión.'
    }
  },

  tituloClave: 'Los órganos del club y sus reglas',
  ideas: [
    {
      titulo: 'Cuatro órganos, cada uno con su papel',
      html: `<p>La Resolución 1286 de 2024 (arts. 7 a 11) fija la estructura mínima de un club deportivo:</p>
        <ol class="ladder">
          <li><div><h4>Asamblea de afiliados</h4><p>Es la máxima autoridad del club. Aprueba los estatutos y elige a los demás órganos.</p></div></li>
          <li><div><h4>Administración</h4><p>Puede ser <b>un responsable o presidente</b>, o un <b>órgano colegiado de mínimo 3 miembros</b>. Su período es de 4 años y puede ser reelegido hasta por dos períodos seguidos. Sus miembros deben acreditar capacitación.</p></div></li>
          <li><div><h4>Comisión disciplinaria</h4><p><b>Tres miembros</b>: dos los elige la asamblea y uno la administración. No pueden integrarla los afiliados del club ni los miembros de la administración o del control. Se recomienda que uno sea abogado.</p></div></li>
          <li><div><h4>Control (fiscal o revisor fiscal)</h4><p>No es obligatorio, salvo que el club tenga personería jurídica: en ese caso necesita revisor fiscal, que debe ser contador público titulado.</p></div></li>
        </ol>`
    },
    {
      titulo: 'Lo que deben decir el acta y los estatutos',
      html: `<p>El <b>acta de constitución</b> (art. 13) debe tener como mínimo: lugar, fecha y hora; los fundadores identificados; nombre, objeto y domicilio del club; la aprobación de los estatutos; la elección de la administración; la elección del control, si se aprobó; la elección de dos miembros de la comisión disciplinaria; y las cuotas de afiliación y sostenimiento, si las hay.</p>
        <p>Los <b>estatutos</b> (art. 14) deben regular al menos 13 temas. Entre ellos: nombre, naturaleza jurídica y objeto; estructura y órganos; derechos y deberes de los afiliados; patrimonio; duración y causales de disolución; y <b>buena gobernanza y prevención de la violencia basada en género</b>.</p>
        <p class="tip">No copies los estatutos de otro club sin leerlos. Pide en la oficina de deportes de tu municipio un modelo actualizado a la Resolución 1286 de 2024 y ajústalo a tu club.</p>`
    },
    {
      titulo: 'Una junta que funciona de verdad',
      html: `<ul>
          <li><b>Pocos cargos, pero reales.</b> Un club pequeño puede funcionar con un responsable. Es mejor un presidente que trabaja que una junta de siete personas que nunca se reúne.</li>
          <li><b>Todo queda en actas.</b> Las decisiones del órgano colegiado se dejan por escrito (art. 9). Sin acta, una decisión no se puede probar.</li>
          <li><b>La comisión disciplinaria, fuera del club.</b> Busca personas respetadas que no sean papás de jugadores ni directivos: un profesor, un líder comunal, un abogado conocido.</li>
          <li><b>Fechas a la vista.</b> Anota cuándo termina el período de la junta y avisa a la alcaldía cada cambio (actualización del reconocimiento).</li>
        </ul>`
    }
  ],

  herramienta: {
    tipo: 'estructura',
    titulo: 'Arma la estructura directiva de tu club',
    intro: 'Llena quién está en cada órgano. La herramienta te avisa si algo no cumple la norma y calcula cuándo termina el período de la junta.'
  },

  quiz: [
    {
      q: 'Hernán quiere arreglar la comisión disciplinaria. ¿Cuál de estas personas SÍ puede integrarla?',
      o: [
        ['El papá de un jugador, porque conoce bien el club.', 0, 'Aunque no esté afiliado, el papá de un jugador tiene interés directo en las decisiones disciplinarias. Y si está afiliado al club, la norma no lo permite.'],
        ['El tesorero, porque ya está comprometido con el club.', 0, 'Los miembros de la administración no pueden estar en la comisión disciplinaria.'],
        ['Una profesora del barrio que no es afiliada ni directiva del club.', 1, 'Correcto. La comisión no puede tener afiliados ni miembros de la administración o del control.']
      ]
    },
    {
      q: 'Un club pequeño de Albania tiene 12 jugadores y pocos adultos comprometidos. ¿Qué estructura de administración puede tener?',
      o: [
        ['Un responsable o presidente elegido por la asamblea.', 1, 'Así es. La norma permite un responsable en lugar de un órgano colegiado.'],
        ['Obligatoriamente una junta de 5 miembros: presidente, vicepresidente, tesorero, secretario y vocal.', 0, 'Es un modelo común, pero la norma no lo exige: basta un responsable o un órgano colegiado de mínimo 3.'],
        ['Ninguna: con tan pocos adultos no puede ser club deportivo.', 0, 'El mínimo que pide la norma es de deportistas (10), no de directivos.']
      ]
    },
    {
      q: 'El club de Hernán no tiene personería jurídica ni recibe recursos públicos. ¿Necesita revisor fiscal?',
      o: [
        ['Sí: todo club deportivo debe tener revisor fiscal.', 0, 'Muchos lo creen, pero la Resolución 1286 de 2024 deja el control como opcional para los clubes sin personería jurídica.'],
        ['No es obligatorio; puede tener un fiscal o revisor si los estatutos lo prevén.', 1, 'Correcto. El control solo es obligatorio cuando el club tiene personería jurídica.'],
        ['Sí, pero puede ser cualquier persona de confianza.', 0, 'Si hay revisor fiscal, debe ser contador público titulado.']
      ]
    }
  ],

  reto: {
    titulo: 'Revisa la junta de tu club',
    texto: 'Una estructura que cumple en el papel y funciona en la práctica evita la mayoría de los conflictos.',
    tareas: [
      'Llena la herramienta con los nombres reales de cada órgano.',
      'Si la comisión disciplinaria está incompleta o tiene afiliados, propón en la junta dos o tres personas que podrían integrarla.',
      'Busca los estatutos del club y revisa si hablan de buena gobernanza y prevención de la violencia basada en género.'
    ]
  }
};
