/** Inducción · Lección 4: Emergencia en cancha: los primeros 5 minutos. */
export default {
  id: 'I4',
  lead: 'Ante una lesión, los primeros minutos dependen de ti. No necesitas ser médico: necesitas saber qué hacer, qué no hacer y tener todo preparado antes. Te llevas el protocolo de emergencia de tu escenario.',
  momentos: { situacion: 1, clave: 5, herramienta: 3, comprueba: 2 },

  situacion: {
    titulo: 'Domingo, 10 a. m., partido de la sub-17 en la cancha del barrio',
    nota: 'Caso ilustrativo.',
    parrafos: [
      'En un choque de cabezas, el central queda tendido en el piso. Se levanta solo, un poco mareado, y dice que está bien. El partido va 1 a 1 y faltan 20 minutos.',
      'Un papá grita desde la tribuna:'
    ],
    cita: '“¡Déjelo jugar, profe, ya se paró!”',
    despues: [
      'No tienes botiquín, no sabes la dirección exacta del centro de salud más cercano y la mamá del muchacho no está.'
    ],
    pregunta: {
      titulo: 'Antes de seguir: ¿lo dejas volver al partido?',
      texto: 'Muchos entrenadores lo harían. Ante un golpe en la cabeza con mareo, la respuesta es no: sale y no vuelve ese día. En esta lección verás por qué y qué hacer en los primeros minutos de cualquier emergencia.'
    }
  },

  tituloClave: 'Tres ideas para actuar bien',
  ideas: [
    {
      titulo: 'Los primeros minutos, paso a paso',
      html: `<ol class="ladder">
          <li><div><h4>Protege</h4><p>Detén el juego y aleja a los demás. Si sospechas lesión de cuello o espalda, no muevas al jugador.</p></div></li>
          <li><div><h4>Revisa</h4><p>¿Responde cuando le hablas? ¿Respira normal? ¿Sangra mucho?</p></div></li>
          <li><div><h4>Avisa</h4><p>Llama al <b>123</b> si no responde, no respira normal, convulsiona, sangra sin parar o hay sospecha de fractura grave o de lesión de cuello. Decide antes quién llama.</p></div></li>
          <li><div><h4>Atiende</h4><p>Haz solo lo que sabes hacer. Acompaña, abriga y no le des comida ni bebida si está muy mareado o adormecido.</p></div></li>
          <li><div><h4>Informa</h4><p>Avisa a la familia y anota qué pasó, a qué hora y qué hiciste.</p></div></li>
        </ol>`
    },
    {
      titulo: 'Las situaciones más frecuentes',
      html: `<div class="cards">
          <div><h4>Golpe en la cabeza</h4><p>Si hay mareo, dolor de cabeza, confusión, vómito o pérdida del conocimiento: sale y no vuelve ese día, y debe verlo un médico antes de volver a entrenar. Si perdió el conocimiento o vomita varias veces, llama al 123.</p><em>Ante la duda, afuera.</em></div>
          <div><h4>Esguince o golpe fuerte</h4><p>Deja de jugar. Hielo envuelto en una tela por 15 a 20 minutos y la zona en alto. Si no puede apoyar o se ve deformado, a valoración médica.</p></div>
          <div><h4>Sangrado</h4><p>Presión directa con gasa o tela limpia, con guantes si los tienes. Si es abundante o no para en unos 10 minutos, llama al 123.</p></div>
          <div><h4>Golpe de calor</h4><p>A la sombra, ropa floja y agua para enfriarlo. Si está consciente, que beba a sorbos. Si está confundido o no responde bien, llama al 123.</p></div>
          <div><h4>No responde y no respira normal</h4><p>Llama al 123 de inmediato. Si sabes, empieza RCP: compresiones fuertes y rápidas en el centro del pecho. Si hay desfibrilador (DEA), úsalo.</p></div>
        </div>
        <p class="tip">Esta lección no reemplaza un curso de primeros auxilios. Si puedes, haz uno certificado, por ejemplo con la Cruz Roja Colombiana o con tu ARL.</p>`
    },
    {
      titulo: 'La emergencia se prepara antes',
      html: `<p>El caso del domingo salió mal antes del choque: no había botiquín, ni dirección del centro de salud, ni nadie con un rol definido.</p>
        <div class="cards">
          <div><h4>Botiquín básico</h4><p>En cada entrenamiento y cada partido, revisado una vez al mes.</p></div>
          <div><h4>Contactos a mano</h4><p>Teléfono de la familia y EPS de cada jugador, en tu celular o en una planilla.</p></div>
          <div><h4>Dirección exacta</h4><p>La del escenario, con un punto de referencia, para dársela al 123 sin dudar.</p></div>
          <div><h4>Roles claros</h4><p>Quién atiende, quién llama y quién se queda con el resto del grupo.</p></div>
        </div>
        <p class="tip"><b>Si tu club no tiene protocolo de emergencia:</b> el de esta lección es el primero. Llénalo y llévalo a la directiva.</p>`
    }
  ],

  herramienta: {
    tipo: 'emergencia',
    titulo: 'Arma el protocolo de emergencia de tu escenario',
    intro: 'Llénalo con los datos reales del lugar donde entrenas. Si entrenas en varios escenarios, empieza por el que más usas.',
    botiquin: [
      'Guantes desechables',
      'Gasas y vendas elásticas',
      'Esparadrapo',
      'Solución salina para lavar heridas',
      'Bolsas para hielo o compresas frías instantáneas',
      'Tijeras de punta roma',
      'Manta térmica',
      'Lista de contactos de las familias y EPS de cada jugador'
    ]
  },

  quiz: [
    {
      q: 'El central se levanta mareado después del choque de cabezas y dice que está bien. ¿Qué haces?',
      o: [
        ['Le preguntas si quiere seguir: él conoce su cuerpo.', 0, 'Un jugador golpeado no está en condiciones de decidir, y en un partido casi siempre va a querer seguir.'],
        ['Lo dejas cinco minutos afuera y, si se siente mejor, vuelve.', 0, 'Los síntomas pueden mejorar y luego empeorar. Con mareo después de un golpe en la cabeza, no vuelve ese día.'],
        ['Sale del partido y no vuelve ese día. Lo vigilas, avisas a su familia y recomiendas valoración médica.', 1, 'Correcto. Ante la duda, afuera. Ningún partido vale más que su cabeza.']
      ]
    },
    {
      q: 'Un jugador se desploma solo, sin ningún choque, y no responde. ¿Qué haces primero?',
      o: [
        ['Pides que alguien llame al 123 y revisas si respira normal. Si no respira normal, empiezas RCP si sabes.', 1, 'Así es. Primero la ayuda profesional en camino y luego lo que tú puedes hacer mientras llega.'],
        ['Lo subes a un carro y lo llevas al centro de salud más cercano.', 0, 'Mientras viajas no recibe ayuda, y puede empeorar en el camino. Llama al 123 y sigue sus instrucciones.'],
        ['Le das agua y lo sientas para que se recupere.', 0, 'A una persona que no responde no se le da nada por la boca: se puede ahogar.']
      ]
    },
    {
      q: 'Un jugador se tuerce el tobillo y puede caminar cojeando. ¿Qué haces?',
      o: [
        ['Le haces un masaje, lo vendas y termina el partido.', 0, 'Seguir jugando con un esguince agrava la lesión.'],
        ['Deja de jugar, le pones hielo envuelto en una tela y elevas el pie. Si no puede apoyarlo o se ve deformado, va a valoración médica.', 1, 'Correcto. Frío, reposo y elevación, y valoración médica si hay señales de algo más grave.'],
        ['Le aplicas calor para relajar la zona.', 0, 'En las primeras horas, el calor aumenta la inflamación. Se usa frío.']
      ]
    }
  ],

  reto: {
    titulo: 'Ten tu protocolo listo antes del próximo entrenamiento',
    texto: 'El protocolo sirve si existe antes de la emergencia.',
    tareas: [
      'Llena el protocolo con los datos reales de tu escenario.',
      'Revisa el botiquín con la lista de la herramienta y consigue lo que falte.',
      'Reparte los roles con tu asistente o con un padre de confianza: quién atiende, quién llama y quién cuida al grupo.',
      'Guarda en tu celular la dirección exacta del escenario para dársela al 123.'
    ]
  }
};
