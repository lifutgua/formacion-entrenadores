/**
 * Herramienta L3.3: convocatoria y orden del día de una asamblea, esqueleto del acta y,
 * si es electiva, las tareas después del cambio de junta. Sin nombres ni cifras de dinero.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

const TIPOS = { ordinaria: 'ORDINARIA', extraordinaria: 'EXTRAORDINARIA', electiva: 'ELECTIVA' };

const PREPARA = [
  { id: 'pEstatutos', t: 'Revisamos en los estatutos quién convoca, con cuánta anticipación, por qué medio y cuál es el quórum.' },
  { id: 'pLista', t: 'Tenemos la lista de afiliados al día (paz y salvo y sin suspensiones) para saber quién vota.' },
  { id: 'pPrueba', t: 'Vamos a guardar la prueba del envío de la convocatoria.' },
  { id: 'pInformes', t: 'Los informes (de gestión y de cuentas) se envían o se muestran antes de la asamblea.' }
];

const lineas = t => String(t || '').split('\n').map(x => x.trim()).filter(Boolean).slice(0, 12);

function fechaLarga(f) {
  if (!f) return '[fecha]';
  const [a, m, d] = f.split('-').map(Number);
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return a && m && d ? `${d} de ${meses[m - 1]} de ${a}` : f;
}

function diasEntre(a, b) {
  const x = Date.parse(a), y = Date.parse(b);
  return Number.isFinite(x) && Number.isFinite(y) ? Math.round((y - x) / 86400000) : null;
}

function limite(d) {
  const n = parseInt(d.anticipacion, 10);
  const t = Date.parse(d.fecha);
  if (!Number.isFinite(n) || n < 0 || n > 365 || !Number.isFinite(t)) return '';
  const f = new Date(t - n * 86400000).toISOString().slice(0, 10);
  return `Envía la convocatoria a más tardar el ${fechaLarga(f)} y guarda la prueba del envío.\n\n`;
}

function alertas(d) {
  const a = [];
  if (!d.fecha) a.push('Pon fecha a la asamblea.');
  const dias = diasEntre(d.envio, d.fecha);
  if (dias !== null && dias < 0) a.push('La fecha de envío de la convocatoria es posterior a la asamblea.');
  else if (dias !== null && d.anticipacion && dias < Number(d.anticipacion)) a.push(`La convocatoria sale con ${dias} días de anticipación y los estatutos piden ${d.anticipacion}. Corran la fecha o la asamblea se puede impugnar.`);
  if (!d.anticipacion) a.push('Anota cuántos días de anticipación piden los estatutos.');
  if (d.tipo === 'ordinaria' && d.personeria === 'si') a.push('Con personería, la ordinaria aprueba los estados financieros: hagan la asamblea en el primer trimestre, antes de los plazos de la DIAN.');
  PREPARA.forEach(x => { if (d[x.id] !== 'si') a.push('Falta: ' + x.t.charAt(0).toLowerCase() + x.t.slice(1)); });
  if (d.tipo === 'extraordinaria' && !lineas(d.temas).length) a.push('En una asamblea extraordinaria se tratan solo los temas de la convocatoria: escríbelos.');
  if (d.tipo === 'electiva') a.push('Los candidatos a la administración deben tener la capacitación y no tener cargos en otro organismo deportivo (lecciones L2.2 y L3.2).');
  return a;
}

export function texto(d, usuario) {
  d = d || {};
  const tipo = TIPOS[d.tipo] || 'ORDINARIA';
  const temas = lineas(d.temas);
  const orden = ['Verificación del quórum.', 'Elección de presidente y secretario de la asamblea.', 'Aprobación del orden del día.'];
  if (d.tipo === 'ordinaria' || !d.tipo) orden.push('Informe de gestión de la administración.', 'Informe de cuentas del año y presupuesto.');
  if ((d.tipo === 'ordinaria' || !d.tipo) && d.personeria === 'si') orden.push('Aprobación de los estados financieros del año anterior (con dictamen del revisor fiscal).');
  if (d.tipo === 'electiva') orden.push('Nombramiento de dos personas para contar los votos.');
  if (d.tipo === 'electiva') orden.push('Informe de gestión y de cuentas de la administración saliente.', 'Elección del órgano de administración (votación uninominal si es junta).', 'Elección de dos miembros de la comisión disciplinaria.', 'Elección del revisor fiscal, si los estatutos lo prevén.');
  temas.forEach(t => orden.push(t));
  orden.push('Proposiciones y varios.' + (d.tipo === 'extraordinaria' ? ' (Solo si los estatutos lo permiten en una extraordinaria.)' : ''), 'Cierre.');
  const a = alertas(d);
  const despues = d.tipo === 'electiva' ? `

DESPUÉS DE LA ELECCIÓN
[ ] Cartas de aceptación firmadas por cada persona elegida (el mismo día).
[ ] Si hay junta: reunión para repartir cargos y nombrar el tercer miembro de la comisión disciplinaria, con su acta.
[ ] Actualización del reconocimiento ante la oficina de deportes (lección L2.2).
[ ] Aviso a la liga con el acta de elección (capítulo L4).
[ ] Si hay personería: registro ante la Gobernación, RUT actualizado dentro del mes siguiente y cambio de firmas en el banco (lección L2.3).
[ ] Empalme: libros y soportes de cuentas, actas, carpeta de afiliados, contratos y convenios, claves de las redes y del correo del club, inventario.
[ ] En reserva, al nuevo responsable de protección: constancias de inhabilidades, autorizaciones de datos y casos abiertos.` : '';
  return `${limite(d)}RESOLUCIÓN DE CONVOCATORIA · BORRADOR
${v(d.club || (usuario && usuario.club), '[Club]')}

${v(d.convoca, '[El órgano que convoca según los estatutos]')}, en uso de sus facultades estatutarias, convoca a los afiliados a ASAMBLEA ${tipo}, que se realizará el ${fechaLarga(d.fecha)}, a las ${v(d.hora, '[hora]')}, en ${v(d.lugar, '[lugar]')}.

ORDEN DEL DÍA
${orden.map((x, i) => `${i + 1}. ${x}`).join('\n')}

Tienen derecho a voz y voto los afiliados a paz y salvo y sin suspensión de la comisión disciplinaria. Por cada afiliado menor de edad actúa su representante legal${d.segunda ? `. Si a la hora citada no hay quórum, la asamblea se reunirá en segunda convocatoria ${d.segunda}, según los estatutos` : ''}.

Se envía el ${fechaLarga(d.envio)} por ${v(d.medio, '[medio que permiten los estatutos]')}. Firma: [cargo de quien convoca].

EL ACTA DEBE DECIR
• Lugar, fecha y hora; quién convocó, cómo y cuándo.
• Asistentes y quórum (lista de asistencia firmada como anexo).
• Cada punto del orden del día, lo que se decidió y con cuántos votos.
• Si se votó por poder: quién votó por quién, con los poderes anexos.
• Firmas del presidente y el secretario de la asamblea (o de los dos asistentes nombrados para aprobarla).${despues}${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.fecha && d.envio && d.convoca && alertas(d).filter(x => !x.startsWith('Los candidatos') && !x.startsWith('Con personería')).length === 0);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', tipo: 'ordinaria' }, ctx.datos);
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  const radio = (val, t) => `<label class="confirma"><input type="radio" name="tipo" value="${val}" ${d.tipo === val ? 'checked' : ''}><span>${esc(t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Club', d.club, { max: 80 })}
      <fieldset><legend>Tipo de asamblea</legend>${radio('ordinaria', 'Ordinaria (la de cada año: informes y cuentas)')}${radio('extraordinaria', 'Extraordinaria (un tema puntual, como una reforma de estatutos)')}${radio('electiva', 'Electiva (elegir administración y comisión disciplinaria)')}</fieldset>
      <div class="pair">
        ${campo('fecha', 'Fecha de la asamblea', d.fecha, { tipo: 'date' })}
        ${campo('hora', 'Hora', d.hora, { max: 20 })}
      </div>
      ${campo('lugar', 'Lugar', d.lugar, { max: 100 })}
      <div class="pair">
        ${campo('convoca', 'Quién convoca (cargo u órgano)', d.convoca, { max: 80, placeholder: 'Ej.: el órgano de administración' })}
        ${campo('medio', 'Medio de convocatoria', d.medio, { max: 80, placeholder: 'Ej.: grupo de WhatsApp de familias y cartelera' })}
      </div>
      <div class="pair">
        ${campo('envio', 'Fecha de envío de la convocatoria', d.envio, { tipo: 'date' })}
        ${campo('anticipacion', 'Días de anticipación que piden los estatutos', d.anticipacion, { tipo: 'number', max: 3 })}
      </div>
      <fieldset><legend>¿El club tiene personería jurídica?</legend><label class="confirma"><input type="radio" name="personeria" value="no" ${d.personeria !== 'si' ? 'checked' : ''}><span>No</span></label><label class="confirma"><input type="radio" name="personeria" value="si" ${d.personeria === 'si' ? 'checked' : ''}><span>Sí</span></label></fieldset>
      ${campo('segunda', 'Segunda convocatoria, si los estatutos la prevén', d.segunda, { max: 100, placeholder: 'Ej.: una hora después, con los presentes' })}
      ${campo('temas', 'Otros temas del orden del día (uno por línea)', d.temas, { area: true, max: 600, placeholder: 'Ej.: Reforma de los estatutos para actualizarlos a la Resolución 410 de 2026' })}
      <fieldset><legend>Preparación</legend>${PREPARA.map(caja).join('')}</fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    PREPARA.forEach(x => { d[x.id] = form.querySelector('#' + x.id).checked ? 'si' : ''; });
    const r = form.querySelector('input[name="tipo"]:checked');
    d.tipo = r ? r.value : 'ordinaria';
    const p = form.querySelector('input[name="personeria"]:checked');
    d.personeria = p ? p.value : 'no';
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
