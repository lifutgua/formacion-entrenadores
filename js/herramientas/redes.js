/**
 * Herramienta A8.1: manual de redes del club (cuentas, responsables, revisión antes de publicar, comentarios y
 * crisis) y revisión de una publicación concreta. Se apoya en las reglas de publicación de la lección L6.3.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

export const OBJETIVOS = [
  { id: 'oFamilias', t: 'Informar a las familias', idea: 'avisos, calendario y lo que se aprende en los entrenamientos' },
  { id: 'oJugadores', t: 'Atraer jugadores nuevos', idea: 'escuela de iniciación, visorías y cómo trabaja el club (capítulo A6)' },
  { id: 'oPatro', t: 'Mostrar el club a patrocinadores', idea: 'cifras totales, actividades y agradecimientos acordados (capítulo A5)' },
  { id: 'oComunidad', t: 'Unir al club con su comunidad', idea: 'historias del club, sus entrenadores y voluntarios, y sus valores (A1.1)' }
];

export const SEGURIDAD = [
  { id: 'sCorreo', t: 'La página de Facebook tiene al menos dos administradores con control total (o un portafolio comercial con el correo del club), y la cuenta de Instagram está creada con el correo del club.', falta: 'Una página de Facebook se administra desde perfiles personales: pon dos administradores con control total y, si puedes, un portafolio comercial con el correo del club como dueño. La cuenta de Instagram, con el correo del club (lección A3.2).' },
  { id: 'sDosPasos', t: 'Tienen verificación en dos pasos.', falta: 'Activa la verificación en dos pasos: evita la mayoría de los robos de cuenta.' },
  { id: 'sUbicacion', t: 'Los celulares que toman fotos para el club no guardan la ubicación en las fotos.', falta: 'Desactiva en la cámara la opción de guardar la ubicación, y no etiquetes el lugar al publicar desde un viaje o un alojamiento.' },
  { id: 'sPagina', t: 'En Facebook es una página, no un perfil personal; en Instagram, una cuenta profesional.', falta: 'Un club no usa un perfil personal: las normas de Facebook piden que los perfiles sean de personas. Una página o una cuenta profesional, además, muestra estadísticas.' }
];

export const CHEQUEO = [
  { id: 'pAutoriz', t: 'Todos los jugadores que se reconocen tienen autorización de imagen (L6.2).' },
  { id: 'pDeportivo', t: 'Es una foto deportiva: nada de vestuarios ni alojamientos.' },
  { id: 'pDespues', t: 'Se publica después y sin etiqueta de lugar: no muestra dónde están los jugadores.' },
  { id: 'pMusica', t: 'Si lleva música, es de la biblioteca de la red social.' },
  { id: 'pPatro', t: 'Si menciona a un patrocinador, está acordado con él (A5.3).' }
];

function revisarPie(pie) {
  const r = [];
  if (/hotel|hospedad|estamos en|ahora en|en vivo|en directo|rumbo a|saliendo hacia/i.test(pie)) r.push('El texto dice dónde están los jugadores. Publica cuando ya se fueron (lección L6.3).');
  if (/colegio|escuela [A-ZÁÉÍÓÚ]|barrio|vive en|calle \d|carrera \d|direcci/i.test(pie)) r.push('El texto da datos para ubicar a un jugador (colegio, barrio, dirección). Basta el nombre de pila o el número.');
  if (/árbitr|arbitr|robo|robaron|ladr|vendid|amañ|corrupt|tramp/i.test(pie)) r.push('El texto ataca al árbitro o a los organizadores. Eso no se publica: el club responde por lo que dice (lección L10.1) y los reclamos van por escrito y a tiempo (L10.2).');
  if (/llor|lesi[oó]n|lesionad|se equivoc|error de|expulsad|tarjeta roja|por culpa de/i.test(pie)) r.push('El texto expone a un jugador en un mal momento (llanto, lesión, error, expulsión). Eso no se publica (L6.3).');
  if (/paliza|humill|aplast|baile|goleada hist|les dimos/i.test(pie)) r.push('El texto se burla del rival. Los rivales también son menores: celebra lo propio sin humillar a nadie.');
  if (/\b3\d{2}[\s.-]?\d{3}[\s.-]?\d{4}\b/.test(pie)) r.push('El texto tiene un número de celular. Si no es el número del club, quítalo.');
  if (/sorteo|giveaway|concurso|rifa|participa por|gánate|ganate/i.test(pie)) r.push('El texto habla de un sorteo o concurso. Un sorteo en redes es un juego de suerte y azar aunque sea gratis: necesita autorización y no se ofrece a menores (lección A8.2).');
  if (/candidat|alcald|concejal|gobernad|campaña|vot[ae]n? por/i.test(pie)) r.push('El texto menciona candidatos o campañas. El club no hace política (lección A5.2).');
  if (/@\w/.test(pie)) r.push('El texto etiqueta una cuenta. No etiquetes las cuentas personales de los jugadores; solo las del club, la liga o patrocinadores que lo acordaron.');
  return r;
}

export function texto(d, usuario) {
  d = d || {};
  const obj = OBJETIVOS.filter(x => d[x.id] === 'si');
  const pie = String(d.pie || '').trim();
  const revisar = pie || CHEQUEO.some(x => d[x.id] === 'si');
  const a = [];
  if (!d.admin2) a.push('Pon un segundo administrador: si el único pierde el celular o se va, el club se queda sin redes (lección A3.2).');
  SEGURIDAD.forEach(x => { if (d[x.id] !== 'si') a.push(x.falta); });
  if (!obj.length) a.push('Elige para qué publica el club: sin un propósito, las redes se llenan de cualquier cosa.');
  if (!d.aprueba) a.push('Escribe quién revisa antes de publicar lo que tenga jugadores.');
  const obs = pie ? revisarPie(pie) : [];
  if (revisar) CHEQUEO.forEach(x => { if (d[x.id] !== 'si') obs.push('Sin confirmar · ' + x.t); });
  return `MANUAL DE REDES · ${v(d.club || (usuario && usuario.club))}

1. CUENTAS Y RESPONSABLES
Redes del club: ${v(d.redes, '[cuáles]')}
Administran: ${v(d.admin1, '[nombre]')} y ${v(d.admin2, '[segundo administrador]')}
Revisa antes de publicar lo que tiene jugadores: ${v(d.aprueba, '[nombre]')}
En Facebook, administradores con control total o un portafolio comercial del club. Quien deja su función pierde el acceso y se cambian las claves (lección A1.2).

2. PARA QUÉ PUBLICAMOS
${obj.length ? obj.map(x => `- ${x.t}: ${x.idea}.`).join('\n') : '[Elige los objetivos]'}
Lo que publicamos muestra a los jugadores aprendiendo y jugando, no solo los resultados.

3. ANTES DE PUBLICAR (reglas de la lección L6.3)
- ¿Todos los que se reconocen tienen autorización de imagen? Si no, se recorta o no se publica.
- ¿Nada de vestuarios, alojamientos ni ubicación en tiempo real? ¿Sin etiqueta de lugar ni ubicación guardada en la foto?
- ¿Solo nombre de pila o número, sin apellido junto con colegio o barrio?
- ¿Nadie aparece llorando, lesionado, equivocándose o sancionado?
- ¿Respeta al rival, al árbitro y a los organizadores?
- ¿Sin etiquetar cuentas personales de jugadores?
- ¿Música de la biblioteca de la red? Con canciones ajenas, la red puede silenciar o bajar el video.
- ¿El patrocinador que aparece lo acordó?
- ¿Sin sorteos ni concursos de azar, y sin campañas ni candidatos?

4. COMENTARIOS Y MENSAJES
- Se responden desde la cuenta del club, ${v(d.horario, 'en el horario que fije el club')}.
- La cuenta del club no sigue ni escribe por privado a los jugadores. Con los menores se habla por medio de su familia (lección L4.1).
- Una crítica respetuosa se responde una vez, con calma, y se invita a hablar por el número del club.
- Insultos, burlas a un jugador o datos de menores: se ocultan o se borran, y se bloquea a quien los escribió.
- Nunca se discute en público con árbitros, rivales u otras familias.
- El filtro de palabras de la red oculta automáticamente los comentarios con insultos comunes.

5. SI ALGO SALE MAL
- Se baja la publicación de inmediato si expone a un jugador o si la familia lo pide (Ley 1581, art. 8).
- Se avisa a la familia y se le explica qué se hizo.
- Si involucra acoso o riesgo para un jugador, se informa al responsable de protección (lección L4.3).
- Si se pierde el acceso a una cuenta, se sigue el plan de la lección A3.2.${revisar ? `

6. REVISIÓN DE LA PUBLICACIÓN
${pie ? 'Texto: ' + pie + '\n' : ''}${obs.length ? obs.map(x => '- ' + x).join('\n') : '- No se encontraron problemas. Revisa también la foto o el video antes de publicar.'}` : ''}${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.club && d.redes && d.admin1 && d.admin2 && d.aprueba && OBJETIVOS.some(x => d[x.id] === 'si'));

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '' }, ctx.datos);
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  const ids = OBJETIVOS.concat(SEGURIDAD, CHEQUEO).map(x => x.id);
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('redes', 'Redes del club', d.redes, { max: 100, placeholder: 'Ej.: Facebook, Instagram y canal de WhatsApp' })}
      </div>
      <div class="pair">
        ${campo('admin1', 'Administra', d.admin1, { max: 60 })}
        ${campo('admin2', 'Segundo administrador', d.admin2, { max: 60 })}
      </div>
      <div class="pair">
        ${campo('aprueba', 'Quién revisa antes de publicar', d.aprueba, { max: 60, placeholder: 'Ej.: coordinador deportivo' })}
        ${campo('horario', 'Cuándo se responden los mensajes', d.horario, { max: 80, placeholder: 'Ej.: de lunes a sábado, de 8 a 6' })}
      </div>
      <fieldset><legend>Para qué publica el club</legend>${OBJETIVOS.map(caja).join('')}</fieldset>
      <fieldset><legend>Cuentas seguras</legend>${SEGURIDAD.map(caja).join('')}</fieldset>
      <fieldset><legend>Revisa una publicación (opcional)</legend>
        ${campo('pie', 'Texto que va con la foto o el video', d.pie, { area: true, max: 600 })}
        ${CHEQUEO.map(caja).join('')}
      </fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    ids.forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
