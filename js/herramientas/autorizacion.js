/**
 * Herramienta L4.2: genera el formato de autorización de datos e imagen que firma la familia
 * (Ley 1581 de 2012; Decreto 1377 de 2013). Cada finalidad opcional se autoriza por separado.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

/** Finalidades. obligatoria: sin ella no se puede afiliar ni inscribir; las demás se marcan sí/no en el formato. */
export const FINALIDADES = [
  { id: 'fAfiliacion', obligatoria: true, t: 'Afiliar al jugador al club e inscribirlo en los torneos, lo que incluye entregar sus datos a la liga y a los organizadores de los torneos.' },
  { id: 'fContacto', obligatoria: true, t: 'Comunicarnos con la familia sobre entrenamientos, partidos, viajes y emergencias.' },
  { id: 'fSalud', t: 'Guardar una ficha de salud (alergias, medicamentos, condiciones) para actuar en una urgencia. Son datos sensibles: no está obligado a entregarlos.' },
  { id: 'fFotosInternas', t: 'Tomar fotos y videos de entrenamientos y partidos para uso interno del cuerpo técnico (análisis y formación), sin publicarlos.' },
  { id: 'fRedes', t: 'Publicar fotos y videos del jugador en las redes sociales y canales del club.' },
  { id: 'fNombre', t: 'Publicar su nombre junto con su foto (por ejemplo, en convocatorias o resultados).' },
  { id: 'fPatrocinio', t: 'Usar fotos o videos del jugador en piezas de patrocinadores del club (uso comercial).' },
  { id: 'fProyeccion', t: 'Enviar sus datos deportivos (videos, informes) a un club profesional o a una academia en un proceso de proyección. El club pedirá además su autorización en cada caso.' }
];

export function texto(d, usuario) {
  d = d || {};
  const club = v(d.club || (usuario && usuario.club), '[nombre del club]');
  const opcionales = FINALIDADES.filter(f => !f.obligatoria && d[f.id] === 'si');
  const obligatorias = FINALIDADES.filter(f => f.obligatoria && d[f.id] === 'si');
  let n = 0;
  const lineasObl = obligatorias.map(f => `${++n}. ${f.t}`).join('\n');
  const lineasOpc = opcionales.map(f => `${++n}. ${f.t}\n   [ ] Sí autorizo    [ ] No autorizo`).join('\n');
  return `AUTORIZACIÓN PARA EL TRATAMIENTO DE DATOS PERSONALES E IMAGEN
${club}${d.nit ? ' · NIT ' + d.nit : ''}

Yo, ______________________________, con documento ____________, como representante legal del jugador ______________________________, con documento ____________, autorizo de manera previa, expresa e informada a ${club} para tratar los datos personales de mi representado con las siguientes finalidades:

${lineasObl || '[marca las finalidades necesarias]'}
${lineasOpc ? `\nFinalidades opcionales (marque una opción en cada una; si no autoriza, el jugador puede participar igual):\n${lineasOpc}\n` : ''}
Declaro que me informaron que:
• Las respuestas sobre datos de menores y sobre datos sensibles, como los de salud, son voluntarias. Sin los datos de las finalidades necesarias, el club no puede afiliar ni inscribir al jugador.
• Puedo conocer, actualizar y rectificar los datos; pedir prueba de esta autorización; saber cómo se han usado; revocarla o pedir que se supriman cuando no haya un deber de conservarlos; acceder a ellos gratis, y quejarme ante la Superintendencia de Industria y Comercio (Ley 1581 de 2012, art. 8).
• Puedo retirar cuando quiera la autorización de las finalidades opcionales. Retirar la de las finalidades necesarias no procede mientras el jugador esté afiliado: equivale a pedir su desafiliación (Decreto 1377 de 2013, art. 9).
${d.servicios ? `• Para comunicarse y guardar información, el club usa ${d.servicios}, cuyos servidores pueden estar fuera de Colombia.\n` : ''}• Para ejercer esos derechos o presentar un reclamo puedo escribir a: ${v(d.contacto, '[correo o teléfono del responsable]')}${d.responsable ? ` (responsable: ${d.responsable})` : ''}.
• Los datos se guardan mientras el jugador esté en el club, salvo los que el club deba conservar como prueba, por ejemplo los informes de lesión y el expediente de formación.
• Del certificado médico, el club solo necesita saber si el jugador está apto, sin diagnósticos.
${d.politica === 'si' ? '• La política de tratamiento de datos del club está disponible en: ' + v(d.dondePolitica, '[dónde se consulta]') + '.\n' : ''}
El jugador fue escuchado y conoce para qué se usan sus datos.
Opinión del jugador: ________________________________________

Firma del representante legal: ____________________  Fecha: ____________
Jugador (recomendado desde los 12 años): “Estoy de acuerdo”. Nombre: ____________________

REVOCACIÓN DE FINALIDADES OPCIONALES
Finalidad que retiro: ____________________  Fecha: ____________  Firma: ____________________

────────────────────────────────────────
POLÍTICA DE TRATAMIENTO DE DATOS · BORRADOR
${club}${d.nit ? ' · NIT ' + d.nit : ''}

1. Responsable: ${club}. Contacto: ${v(d.contacto, '[correo o teléfono]')}${d.responsable ? `. Persona encargada: ${d.responsable}` : ''}.
2. Datos que tratamos: los de identificación, contacto, afiliación a salud y aptitud deportiva de los jugadores y de sus representantes, y los opcionales que cada familia autorice.
3. Finalidades: las que aparecen en el formato de autorización. No usamos los datos para otra cosa sin una nueva autorización.
4. Niños y adolescentes: tratamos sus datos según su interés superior, con autorización de su representante legal y después de escuchar su opinión.
5. Cuidado: los datos se guardan con acceso restringido, no se comparten en grupos de mensajería y se entregan solo a la liga y a los organizadores de los torneos, o a quien la familia autorice.
6. Derechos: conocer, actualizar, rectificar, pedir prueba de la autorización, revocarla, pedir la supresión cuando no haya un deber de conservar los datos y quejarse ante la Superintendencia de Industria y Comercio.
7. Consultas y reclamos: se presentan a ${v(d.contacto, '[contacto]')}. Las consultas se responden en máximo 10 días hábiles y los reclamos en máximo 15 (Ley 1581 de 2012, arts. 14 y 15).
8. Vigencia: desde ____________. Los datos se conservan mientras el jugador esté afiliado, salvo los que deban guardarse como prueba.
Aprobada por la administración del club el ____________.`;
}

export const listo = d => Boolean(d && (d.club) && d.contacto && FINALIDADES.filter(f => f.obligatoria).every(f => d[f.id] === 'si') && d.politica === 'si' && d.dondePolitica);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', fAfiliacion: 'si', fContacto: 'si' }, ctx.datos);
  const caja = (id, t) => `<label class="confirma"><input type="checkbox" id="${id}" ${d[id] === 'si' ? 'checked' : ''}><span>${t}</span></label>`;
  const ids = FINALIDADES.map(f => f.id).concat('politica');
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('nit', 'NIT (si lo tiene)', d.nit, { max: 20 })}
      </div>
      <div class="pair">
        ${campo('responsable', 'Responsable de los datos en el club', d.responsable, { max: 80 })}
        ${campo('contacto', 'Correo o teléfono para consultas y reclamos', d.contacto, { max: 80 })}
      </div>
      ${campo('servicios', 'Servicios que usa el club para comunicarse o guardar datos', d.servicios, { max: 120, placeholder: 'Ej.: WhatsApp, Google Drive y Facebook' })}
      <fieldset><legend>Finalidades que incluye el formato</legend>
        ${FINALIDADES.map(f => caja(f.id, f.t + (f.obligatoria ? ' <b>(necesaria)</b>' : ' <i>(opcional: la familia marca sí o no)</i>'))).join('')}
      </fieldset>
      <fieldset><legend>Política de tratamiento</legend>
        ${caja('politica', 'El club tiene una política de tratamiento de datos escrita (o adoptará el borrador de abajo)')}
        ${campo('dondePolitica', 'Dónde la pueden consultar las familias', d.dondePolitica, { max: 120, placeholder: 'Ej.: copia impresa en la sede o enlace en la página del club' })}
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
