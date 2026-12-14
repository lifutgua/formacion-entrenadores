/**
 * Herramienta L2.3: estructura directiva del club según la Resolución 1286 de 2024 del Ministerio del Deporte
 * (asamblea, administración, comisión disciplinaria y control), con alertas de lo que falta.
 */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';
import { sumarAnos } from './checklist.js';

const lineas = t => String(t || '').split('\n').map(x => x.trim()).filter(Boolean);

function alertas(d) {
  const a = [];
  const miembros = lineas(d.miembros);
  if (!d.presidente) a.push('Falta el presidente o responsable (será el representante del club).');
  if (d.modo === 'colegiado' && miembros.length + (d.presidente ? 1 : 0) < 3) a.push('Un órgano de administración colegiado necesita mínimo 3 miembros, incluido el presidente.');
  const disc = [d.disc1, d.disc2, d.disc3].filter(x => x && String(x).trim());
  if (disc.length < 3) a.push(`La comisión disciplinaria tiene ${disc.length} de 3 miembros (2 los elige la asamblea y 1 el órgano de administración).`);
  if (d.capOk !== 'si') a.push('Confirma que los miembros de la administración tienen certificado de capacitación en administración deportiva (mínimo 40 horas).');
  if (d.inhabOk !== 'si') a.push('Consulta el registro de inhabilidades por delitos sexuales contra menores de todos los adultos que trabajan con los jugadores.');
  if (d.discOk !== 'si') a.push('Confirma que nadie de la comisión disciplinaria es afiliado del club ni miembro de la administración o del control.');
  if (d.personeria === 'si' && d.control !== 'revisor') a.push('Con personería jurídica, el club debe tener revisor fiscal (contador público titulado).');
  if (Number(d.deportistas) > 0 && Number(d.deportistas) < 10) a.push('Un club deportivo necesita al menos 10 deportistas inscritos.');
  if (!d.fecha) a.push('Anota la fecha de la asamblea electiva para saber cuándo termina el período.');
  return a;
}

export function texto(d, usuario) {
  d = d || {};
  const miembros = lineas(d.miembros);
  const control = { ninguno: 'No tiene (no es obligatorio si no hay personería jurídica)', fiscal: `Fiscal: ${v(d.controlNombre)}`, revisor: `Revisor fiscal (contador público): ${v(d.controlNombre)}` }[d.control || 'ninguno'];
  const a = alertas(d);
  return `ESTRUCTURA DIRECTIVA DEL CLUB
Club: ${v(d.club || (usuario && usuario.club))}
Deportistas afiliados: ${v(d.deportistas)}

ASAMBLEA DE AFILIADOS (máxima autoridad del club)
Asamblea electiva: ${d.fecha ? sumarAnos(d.fecha, 0) : '[completar fecha]'}${d.fecha ? `\nPeríodo de 4 años: hasta el ${sumarAnos(d.fecha, 4)}` : ''}

ADMINISTRACIÓN (${d.modo === 'colegiado' ? 'órgano colegiado' : 'responsable o presidente'})
Presidente: ${v(d.presidente)}${d.modo === 'colegiado' ? '\n' + (miembros.length ? miembros.map(m => '• ' + m).join('\n') : '• [completar miembros]') : ''}

COMISIÓN DISCIPLINARIA (3 miembros)
1. ${v(d.disc1)} (elegido por la asamblea)
2. ${v(d.disc2)} (elegido por la asamblea)
3. ${v(d.disc3)} (elegido por la administración)

CONTROL: ${control}
Personería jurídica: ${d.personeria === 'si' ? 'Sí' : 'No'}

Capacitación de la administración (40 horas): ${d.capOk === 'si' ? 'Sí' : 'Pendiente'}
Registro de inhabilidades consultado a todos los adultos: ${d.inhabOk === 'si' ? 'Sí' : 'Pendiente'}
${a.length ? '\nPENDIENTE\n' + a.map(x => '! ' + x).join('\n') : '\nLa estructura cumple lo mínimo. Revisa que los estatutos digan lo mismo.'}`;
}

export const listo = d => Boolean(d && d.presidente && d.fecha && alertas(d).length === 0);

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', modo: 'responsable', control: 'ninguno', personeria: 'no', discOk: '', capOk: '', inhabOk: '' }, ctx.datos);
  const opcion = (nombre, valor, txt) => `<label><input type="radio" name="${nombre}" value="${valor}" ${d[nombre] === valor ? 'checked' : ''}>${txt}</label>`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('deportistas', 'Deportistas afiliados', d.deportistas, { tipo: 'number', max: 4 })}
      </div>
      ${campo('fecha', 'Fecha de la asamblea electiva', d.fecha, { tipo: 'date' })}
      <fieldset><legend>¿Cómo se administra el club?</legend>
        <div class="opciones">${opcion('modo', 'responsable', 'Un responsable o presidente')}${opcion('modo', 'colegiado', 'Una junta de 3 o más')}</div>
        ${campo('presidente', 'Presidente o responsable', d.presidente, { max: 80 })}
        <label class="confirma"><input type="checkbox" id="capOk" ${d.capOk === 'si' ? 'checked' : ''}><span>Todos tienen certificado de capacitación en administración deportiva (mínimo 40 horas)</span></label>
        <div data-si="colegiado">${campo('miembros', 'Otros miembros de la junta (uno por línea: cargo y nombre)', d.miembros, { area: true, placeholder: 'Tesorero: Ana Pérez\nSecretario: Luis Gómez', max: 600 })}</div>
      </fieldset>
      <fieldset><legend>Comisión disciplinaria</legend>
        ${campo('disc1', 'Miembro 1 (lo elige la asamblea)', d.disc1, { max: 80 })}
        ${campo('disc2', 'Miembro 2 (lo elige la asamblea)', d.disc2, { max: 80 })}
        ${campo('disc3', 'Miembro 3 (lo elige la administración)', d.disc3, { max: 80 })}
        <label class="confirma"><input type="checkbox" id="discOk" ${d.discOk === 'si' ? 'checked' : ''}><span>Confirmo que ninguno es afiliado del club ni miembro de la administración o del control</span></label>
      </fieldset>
      <fieldset><legend>Control y personería</legend>
        <div class="opciones">${opcion('personeria', 'no', 'Sin personería jurídica')}${opcion('personeria', 'si', 'Con personería jurídica')}</div>
        <div class="opciones">${opcion('control', 'ninguno', 'Sin órgano de control')}${opcion('control', 'fiscal', 'Fiscal')}${opcion('control', 'revisor', 'Revisor fiscal')}</div>
        <div data-si-control>${campo('controlNombre', 'Nombre del fiscal o revisor', d.controlNombre, { max: 80 })}</div>
      </fieldset>
      <fieldset><legend>Protección de los jugadores</legend>
        <label class="confirma"><input type="checkbox" id="inhabOk" ${d.inhabOk === 'si' ? 'checked' : ''}><span>Consultamos el registro de inhabilidades de todos los adultos que tienen contacto con los jugadores (entrenadores, asistentes, utileros, transportadores y voluntarios)</span></label>
      </fieldset>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const mostrar = () => {
    form.querySelector('[data-si="colegiado"]').hidden = d.modo !== 'colegiado';
    form.querySelector('[data-si-control]').hidden = d.control === 'ninguno';
  };
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  form.addEventListener('input', () => {
    Object.assign(d, leerCampos(form));
    ['modo', 'control', 'personeria'].forEach(n => { const r = form.querySelector(`input[name="${n}"]:checked`); if (r) d[n] = r.value; });
    ['discOk', 'capOk', 'inhabOk'].forEach(id => { d[id] = form.querySelector('#' + id).checked ? 'si' : ''; });
    mostrar();
    pintar();
    ctx.guardar(Object.assign({}, d));
  });
  montarCopiar(el, ctx);
  mostrar();
  pintar();
}
