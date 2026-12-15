/** Herramienta L1.1: mapa de las entidades que tienen que ver con el club, con sus contactos. */
import { campo, leerCampos, salida, montarCopiar, v } from './base.js';

const contacto = (d, p) => [d[p + 'Contacto'], d[p + 'Tel'], d[p + 'Correo']].filter(x => x && String(x).trim()).join(' · ') || '[completar contacto]';

export function texto(d, usuario) {
  d = d || {};
  const municipio = d.municipio || (usuario && usuario.municipio) || '';
  return `MAPA DE ENTIDADES DEL CLUB
Club: ${v(d.club || (usuario && usuario.club))}${d.presidente ? ' · Presidente: ' + d.presidente : ''}

LÍNEA DEL ESTADO (reconoce, vigila y apoya)
• Ministerio del Deporte: dirige el Sistema Nacional del Deporte.
• Instituto Departamental del Deporte de La Guajira (IDDG)
  ${contacto(d, 'dep')}
• Ente deportivo municipal de ${v(municipio)}: ${v(d.munNombre, '[nombre de la entidad]')}
  ${contacto(d, 'mun')}
  → Otorga el reconocimiento deportivo del club, a nombre del alcalde.
• Gobernación de La Guajira
  → Otorga la personería jurídica, si el club la necesita (plata pública, cuenta bancaria, contratos).

LÍNEA DEL FÚTBOL (organiza la competencia oficial)
• FIFA y CONMEBOL
• Federación Colombiana de Fútbol (FCF)
  - Dimayor: fútbol profesional
  - Difútbol: fútbol aficionado y juvenil
• Liga de Fútbol de La Guajira (LIFUTGUA)
  ${contacto(d, 'liga')}
  → El club se afilia aquí y por aquí inscribe a sus jugadores en los torneos oficiales.

• MI CLUB: ${v(d.club || (usuario && usuario.club))}

RUTA DE PROTECCIÓN (para el día de un problema)
• ICBF, centro zonal: ${v(d.protIcbf, '[completar]')}
• Comisaría de familia: ${v(d.protComisaria, '[completar]')}
• Policía de Infancia y Adolescencia: ${v(d.protPolicia, '[completar]')}
• Línea 141 del ICBF · 123 de la Policía · 122 de la Fiscalía
• Responsable de protección del club: ${v(d.protClub, '[completar]')} (inducción I3)

Revisar cada año, sobre todo en enero.`;
}

export const listo = d => Boolean(d && d.munNombre && (d.munTel || d.munCorreo) && (d.ligaTel || d.ligaCorreo) && (d.protIcbf || d.protComisaria));

export function montar(el, ctx) {
  const d = Object.assign({ club: ctx.usuario.club || '', municipio: ctx.usuario.municipio || '' }, ctx.datos);
  const contactos = (p, ayudaNombre) => `<div class="pair">
      ${campo(p + 'Contacto', 'Persona o dependencia', d[p + 'Contacto'], { placeholder: ayudaNombre, max: 80 })}
      ${campo(p + 'Tel', 'Teléfono o WhatsApp', d[p + 'Tel'], { tipo: 'tel', max: 30 })}
    </div>
    ${campo(p + 'Correo', 'Correo', d[p + 'Correo'], { tipo: 'email', max: 80 })}`;
  el.innerHTML = `<div class="herr">
    <form class="form" autocomplete="off" onsubmit="return false">
      <div class="pair">
        ${campo('club', 'Club', d.club, { max: 80 })}
        ${campo('presidente', 'Presidente o responsable', d.presidente, { max: 80 })}
      </div>
      <fieldset><legend>Tu municipio</legend>
        ${campo('municipio', 'Municipio', d.municipio, { max: 60 })}
        ${campo('munNombre', 'Entidad de deportes del municipio', d.munNombre, { placeholder: 'Ej.: instituto municipal de deportes u oficina de deportes de la alcaldía', max: 120 })}
        ${contactos('mun', 'Ej.: oficina de clubes')}
      </fieldset>
      <fieldset><legend>Liga de Fútbol de La Guajira</legend>
        ${contactos('liga', 'Ej.: secretaría de la liga')}
      </fieldset>
      <fieldset><legend>Ruta de protección de tu municipio</legend>
        ${campo('protIcbf', 'ICBF, centro zonal', d.protIcbf, { max: 100, placeholder: 'Dirección o teléfono' })}
        ${campo('protComisaria', 'Comisaría de familia', d.protComisaria, { max: 100 })}
        ${campo('protPolicia', 'Policía de Infancia y Adolescencia', d.protPolicia, { max: 100 })}
        ${campo('protClub', 'Responsable de protección del club', d.protClub, { max: 80 })}
      </fieldset>
      <fieldset><legend>Instituto Departamental del Deporte (opcional)</legend>
        ${contactos('dep', 'Ej.: área de fomento deportivo')}
      </fieldset>
      <p class="note">¿No sabes el nombre de la entidad de deportes de tu municipio? Llama a la alcaldía y pregunta quién otorga el reconocimiento deportivo de los clubes.</p>
    </form>
    ${salida()}
  </div>`;
  const form = el.querySelector('form');
  const pintar = () => { el.querySelector('#hSalida').textContent = texto(d, ctx.usuario); };
  form.addEventListener('input', () => {
    Object.assign(d, leerCampos(form));
    pintar();
    ctx.guardar(Object.assign({}, d));
  });
  montarCopiar(el, ctx);
  pintar();
}
