/**
 * Herramienta L2.1: borrador del acta de constitución del club (Resolución 410 de 2026, art. 29),
 * con la preparación de la asamblea y alertas. No guarda nombres: el acta deja los espacios en blanco.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { esc } from '../ui.js';

const PREPARA = [
  { id: 'pEstatutos', t: 'Tenemos el borrador de estatutos impreso para leerlo y votarlo (lección L3.1).' },
  { id: 'pCapacitacion', t: 'Quienes se postulan a la administración ya tienen el certificado de capacitación en administración deportiva.' },
  { id: 'pDoble', t: 'Ningún candidato tiene ya un cargo de elección en la liga o en otro club.' },
  { id: 'pDisciplina', t: 'Tenemos dos personas para la comisión disciplinaria que no son afiliadas al club ni se postulan a la administración.' },
  { id: 'pConvocatoria', t: 'Avisamos a todas las familias con anticipación: fecha, hora, lugar y orden del día.' },
  { id: 'pDatos', t: 'Tenemos el formato de autorización de datos para las familias (Ley 1581 de 2012).' }
];

const num = x => { const n = parseInt(x, 10); return Number.isFinite(n) && n > 0 ? Math.min(n, 999) : 0; };

function fechaLarga(f) {
  if (!f) return '[fecha]';
  const [a, m, d] = f.split('-').map(Number);
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return a && m && d ? `${d} de ${meses[m - 1]} de ${a}` : f;
}

function alertas(d) {
  const a = [];
  const nombre = String(d.club || '').toLowerCase();
  const tipo = d.tipo === 'promotor' ? 'promotor' : 'deportivo';
  if (d.club && !nombre.includes('club ' + tipo)) a.push(`El nombre debe decir que es un “Club ${tipo === 'promotor' ? 'Promotor' : 'Deportivo'}” y así debe quedar en los estatutos (art. 4).`);
  const f = num(d.fundadores);
  if (tipo === 'deportivo' && f > 0 && f < 10) a.push(`Hay ${f} deportistas fundadores: un club deportivo necesita mínimo 10, y en fútbol hay que mirar además lo que pida la Federación (art. 3).`);
  if (tipo === 'promotor' && f === 1) a.push('Un club promotor necesita un número plural de deportistas: mínimo 2 (art. 3).');
  if (d.adm === 'colegiado' && num(d.miembros) > 0 && num(d.miembros) < 3) a.push('Un órgano de administración colegiado tiene mínimo 3 miembros (art. 13).');
  if (d.control === 'si') a.push('El revisor fiscal debe ser contador público con tarjeta profesional vigente (art. 20).');
  if (d.cuotas !== 'si' && d.cuotas !== 'no') a.push('Decidan qué pasa con las cuotas: la norma pide que el acta apruebe su valor (art. 29). Si no van a cobrar, que el acta lo diga.');
  if (d.pCapacitacion !== 'si') a.push('Sin el certificado de capacitación de los directivos, la alcaldía no otorga el reconocimiento (art. 34). Si nadie lo tiene, hagan primero el curso y después la asamblea.');
  if (d.pDoble !== 'si') a.push('Nadie puede tener cargo de elección en más de un organismo deportivo (art. 15). Confírmenlo con cada candidato.');
  if (d.pDisciplina !== 'si') a.push('La comisión disciplinaria no puede tener afiliados ni miembros de la administración o del control (art. 27). Busquen dos personas de fuera.');
  if (d.pEstatutos !== 'si') a.push('Sin estatutos no hay constitución: el acta debe registrar que se aprobaron (art. 29).');
  if (d.pConvocatoria !== 'si') a.push('Avisen a todas las familias y guarden la prueba de la convocatoria con el acta: la piden para la renovación (art. 35).');
  if (d.pDatos !== 'si') a.push('La lista de asistencia y la de deportistas tienen datos de menores: pidan la autorización de las familias y guárdenlas con acceso restringido.');
  if (!d.fecha) a.push('Pongan fecha a la asamblea.');
  return a;
}

export function texto(d, usuario) {
  d = d || {};
  const tipo = d.tipo === 'promotor' ? 'Promotor' : 'Deportivo';
  const club = v(d.club || (usuario && usuario.club), `[Club ${tipo} …]`);
  const muni = v(d.municipio || (usuario && usuario.municipio), '[municipio]');
  const f = num(d.fundadores);
  const objeto = tipo === 'Deportivo'
    ? 'el fomento, la protección, el apoyo y el patrocinio del fútbol, la recreación y el aprovechamiento del tiempo libre en el municipio, e impulsar programas de interés público y social'
    : 'fomentar y patrocinar varias disciplinas deportivas [escribir cuáles], la recreación y el aprovechamiento del tiempo libre, e impulsar programas de interés público y social';
  const adm = d.adm === 'colegiado'
    ? `Se elige un órgano de administración colegiado de ${num(d.miembros) || '[número, mínimo 3]'} miembros, por votación uninominal (se vota por personas, no por planchas):\n   ${Array.from({ length: Math.min(Math.max(num(d.miembros), 3), 15) }, (_, i) => `${i + 1}. [nombre y documento]`).join('\n   ')}\n   En su primera reunión se asignarán los cargos, uno de ellos el de presidente, y se nombrará el tercer miembro de la comisión disciplinaria.`
    : 'Se elige como presidente (órgano de administración unipersonal) a [nombre y documento]. El presidente nombrará el tercer miembro de la comisión disciplinaria.';
  const control = d.control === 'si'
    ? 'Los estatutos aprobados contemplan revisor fiscal. Se elige a [nombre, documento y tarjeta profesional de contador público].'
    : 'Los estatutos aprobados no contemplan órgano de control. (Si el club obtiene personería jurídica, deberá tenerlo.)';
  const cuotas = d.cuotas === 'si'
    ? 'Se aprueban las siguientes cuotas: afiliación $[valor aprobado]; sostenimiento $[valor aprobado] [mensual/anual]. Votos a favor: [ ].'
    : d.cuotas === 'no'
      ? 'La asamblea decide que por ahora el club no cobra cuota de afiliación ni de sostenimiento.'
      : '[Valor de las cuotas de afiliación y de sostenimiento aprobadas, o constancia de que no se cobran.]';
  const a = alertas(d);
  return `ACTA DE CONSTITUCIÓN · BORRADOR
${club.toUpperCase()}

En ${muni}, el ${fechaLarga(d.fecha)}, a las ${v(d.hora, '[hora]')}, en ${v(d.lugar, '[lugar]')}, se reunieron las personas que firman la lista de asistencia anexa, con el fin de constituir un Club ${tipo}.

ORDEN DEL DÍA
1. Verificación de asistentes y elección de presidente y secretario de la reunión.
2. Nombre, objeto y domicilio del club.
3. Aprobación de los estatutos.
4. Elección del órgano de administración.
5. Órgano de control.
6. Elección de dos miembros de la comisión disciplinaria.
7. Cuotas de afiliación y de sostenimiento.
8. Cierre.

DESARROLLO
1. Asisten ${f || '[número]'} fundadores, afiliados deportistas, identificados en la lista anexa con nombre y documento. Por cada deportista menor de edad actúa y firma su representante legal, identificado en la lista en esa calidad. Presiden la reunión [nombre] y, como secretario, [nombre].
2. Nombre: ${club}. Objeto: ${objeto}. Domicilio: ${muni}.
3. Se leen los estatutos y se aprueban con [ ] votos a favor de [ ] asistentes.
4. ${adm} Período: cuatro (4) años.
5. ${control}
6. Se eligen como miembros de la comisión disciplinaria a [nombre y documento] y [nombre y documento], que no son afiliados al club ni hacen parte de la administración o del control.
7. ${cuotas}
8. Siendo las [hora] se cierra la reunión. Firman el presidente y el secretario de la reunión.

ANEXOS: prueba de la convocatoria · lista de asistencia firmada · estatutos aprobados · cartas de aceptación de cargos firmadas por cada persona elegida.

La lista de asistencia se llena en papel y se guarda con acceso restringido: no escribas aquí nombres ni documentos.${a.length ? '\n\nPARA REVISAR\n' + a.map(x => '! ' + x).join('\n') : ''}`;
}

export const listo = d => Boolean(d && d.club && d.fecha && num(d.fundadores) >= (d.tipo === 'promotor' ? 2 : 10)
  && d.pEstatutos === 'si' && d.pCapacitacion === 'si' && d.pDoble === 'si' && d.pDisciplina === 'si');

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', municipio: ctx.usuario.municipio || '', tipo: 'deportivo', adm: 'unipersonal', control: 'no' }, ctx.datos);
  const caja = x => `<label class="confirma"><input type="checkbox" id="${x.id}" ${d[x.id] === 'si' ? 'checked' : ''}><span>${esc(x.t)}</span></label>`;
  const radio = (name, val, t) => `<label class="confirma"><input type="radio" name="${name}" value="${val}" ${d[name] === val ? 'checked' : ''}><span>${esc(t)}</span></label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      ${campo('club', 'Nombre del club', d.club, { max: 80, placeholder: 'Ej.: Club Deportivo Los Cardonales' })}
      <fieldset><legend>Tipo de club</legend>${radio('tipo', 'deportivo', 'Club deportivo (un solo deporte, mínimo 10 deportistas)')}${radio('tipo', 'promotor', 'Club promotor (varios deportes)')}</fieldset>
      <div class="pair">
        ${campo('municipio', 'Municipio (domicilio)', d.municipio, { max: 60 })}
        ${campo('lugar', 'Lugar de la asamblea', d.lugar, { max: 100, placeholder: 'Ej.: caseta comunal del barrio' })}
      </div>
      <div class="pair">
        ${campo('fecha', 'Fecha de la asamblea', d.fecha, { tipo: 'date' })}
        ${campo('hora', 'Hora', d.hora, { max: 20, placeholder: 'Ej.: 4:00 p. m.' })}
      </div>
      ${campo('fundadores', 'Número de deportistas fundadores', d.fundadores, { tipo: 'number', max: 4 })}
      <fieldset><legend>Órgano de administración</legend>${radio('adm', 'unipersonal', 'Un presidente')}${radio('adm', 'colegiado', 'Una junta (órgano colegiado)')}
        ${campo('miembros', 'Si es una junta: número de miembros', d.miembros, { tipo: 'number', max: 2 })}</fieldset>
      <fieldset><legend>Revisor fiscal en los estatutos</legend>${radio('control', 'no', 'No (no es obligatorio sin personería jurídica)')}${radio('control', 'si', 'Sí')}</fieldset>
      <fieldset><legend>Cuotas</legend>${radio('cuotas', 'si', 'Vamos a aprobar cuotas (el valor lo decide la asamblea)')}${radio('cuotas', 'no', 'Por ahora no vamos a cobrar')}</fieldset>
      <fieldset><legend>Preparación de la asamblea</legend>${PREPARA.map(caja).join('')}</fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  const cambio = () => {
    Object.assign(d, leerCampos(form));
    PREPARA.forEach(x => { d[x.id] = form.querySelector('#' + x.id).checked ? 'si' : ''; });
    ['tipo', 'adm', 'control', 'cuotas'].forEach(n => { const r = form.querySelector(`input[name="${n}"]:checked`); d[n] = r ? r.value : ''; });
    pintar();
    ctx.guardar(Object.assign({}, d));
  };
  form.addEventListener('input', cambio);
  form.addEventListener('change', cambio);
  montarCopiar(el, ctx);
  pintar();
}
