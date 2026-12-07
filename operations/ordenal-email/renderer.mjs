// Canonical layout recovered from Gmail HEIICM sent message 1a2456d088414642.
// Do not send unless the matching-language URLs and recipient view are verified.
export const template = "<!doctype html><html lang=\"{{LANG}}\"><body style=\"margin:0;padding:16px;background:#fff\"><table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" style=\"width:100%;max-width:590px;border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#26332d\"><tr><td style=\"background:#193f34;border-bottom:3px solid #b49a64;padding:13px 18px;color:#fffefa\"><div style=\"font-size:23px;letter-spacing:3px;font-weight:bold\">ORDENAL</div><div style=\"font-size:11px;color:#dfe9df;letter-spacing:.6px\">{{TAGLINE}}</div></td></tr><tr><td style=\"padding:16px 0 10px\"><p style=\"margin:0 0 10px\">{{GREETING}}</p><p style=\"margin:0 0 10px\">{{OBSERVATION}}</p><p style=\"margin:0 0 12px\">{{OFFER}}</p></td></tr><tr><td style=\"padding:10px 13px;background:#f4f2e9;border-left:3px solid #b49a64;font-size:14px\">{{SCOPE}}</td></tr><tr><td style=\"padding:15px 0 0\"><table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"max-width:360px\"><tr><td bgcolor=\"#193f34\" align=\"center\" style=\"border-radius:7px\"><a href=\"{{HOME_URL}}\" style=\"display:block;padding:14px 18px;color:#fff;font-size:15px;font-weight:bold;text-decoration:none\">{{CTA}}</a></td></tr></table><p style=\"font-size:13px;margin:8px 0 12px\"><a href=\"{{AREA_URL}}\" style=\"color:#193f34\">{{AREA_LABEL}}</a> · <a href=\"{{CAPABILITIES_URL}}\" style=\"color:#193f34\">{{CAPABILITIES_LABEL}}</a></p><p style=\"margin:0 0 12px\">{{QUESTION}}</p><p style=\"margin:0 0 10px\">{{SIGNOFF}}</p><table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" style=\"border-collapse:collapse\"><tr><td style=\"border-left:3px solid #b49a64;padding:4px 0 4px 12px\"><strong style=\"font-size:15px;color:#222\">Eduardo Ambrosio</strong><br><strong style=\"font-size:20px;letter-spacing:1.3px;color:#193f34\">ORDENAL</strong><br><span style=\"font-size:12px;color:#365e50\">{{SIGNATURE}}</span><br><a href=\"mailto:contacto.ordenal@gmail.com\" style=\"font-size:12px;color:#193f34;text-decoration:none\">contacto.ordenal@gmail.com</a></td></tr></table></td></tr></table></body></html>";
export const locales = {
  "es": {
    "LANG": "es",
    "TAGLINE": "INVESTIGACIÓN · OPERACIONES · TECNOLOGÍA",
    "SCOPE": "Trabajamos en seis áreas: crecimiento, rentabilidad, operaciones, ecommerce, datos y tecnología. Acordamos el alcance, precio y entregables antes de iniciar.",
    "CTA": "Conoce lo que ORDENAL puede hacer →",
    "AREA_LABEL": "Explorar el área relacionada",
    "CAPABILITIES_LABEL": "Ver las 26 capacidades",
    "SIGNOFF": "Saludos,",
    "SIGNATURE": "Optimización de operaciones y soluciones tecnológicas"
  },
  "en": {
    "LANG": "en",
    "TAGLINE": "RESEARCH · OPERATIONS · TECHNOLOGY",
    "SCOPE": "We work across six areas: growth, profitability, operations, ecommerce, data and technology. We agree on scope, pricing and deliverables before starting.",
    "CTA": "Discover what ORDENAL can do →",
    "AREA_LABEL": "Explore the relevant area",
    "CAPABILITIES_LABEL": "View all 26 capabilities",
    "SIGNOFF": "Kind regards,",
    "SIGNATURE": "Operational improvement and technology solutions"
  }
};
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function renderEmail(lang, fields) {
  if (!Object.hasOwn(locales,lang)) throw new Error('Invalid language');
  const values = {...fields,...locales[lang]};
  const base = 'https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/'+(lang==='en'?'en/':'');
  for (const key of ['HOME_URL','AREA_URL','CAPABILITIES_URL']) {
    if (typeof values[key] !== 'string' || !values[key].startsWith(base) || (lang==='es' && values[key].startsWith(base+'en/'))) throw new Error('Invalid language route: '+key);
  }
  return template.replace(/\{\{([A-Z_]+)\}\}/g,(_,key)=>{
    if(typeof values[key] !== 'string' || !values[key].trim()) throw new Error('Missing '+key);
    return escape(values[key]);
  });
}

export const areas = Object.freeze(['oportunidad','rentabilidad','operacion','ecommerce','datos','tecnologia']);
// Personalize content; never alter the canonical visual markup.
// This only builds a message, not sends it. Validate live pages and recipient
// rendering before passing the result to the Gmail send operation.
export function prepareEmail({lang,area,subject,greeting,observation,offer,question}) {
  if(!Object.hasOwn(locales,lang)) throw new Error('Invalid language');
  if(!areas.includes(area)) throw new Error('Invalid area');
  for(const [key,value] of Object.entries({subject,greeting,observation,offer,question})) {
    if(typeof value!=='string'||!value.trim()) throw new Error('Missing '+key);
  }
  if(/[\r\n]/.test(subject)) throw new Error('Invalid subject');
  const l=locales[lang],root='https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/'+(lang==='en'?'en/':'');
  const fields={GREETING:greeting,OBSERVATION:observation,OFFER:offer,QUESTION:question,HOME_URL:root,AREA_URL:root+'area-'+area+'.html',CAPABILITIES_URL:root+'capacidades.html'};
  const body=[greeting,observation,offer,l.SCOPE,l.CTA+' '+fields.HOME_URL,l.AREA_LABEL+': '+fields.AREA_URL,l.CAPABILITIES_LABEL+': '+fields.CAPABILITIES_URL,question,l.SIGNOFF,'Eduardo Ambrosio\nORDENAL\n'+l.SIGNATURE+'\ncontacto.ordenal@gmail.com'].join('\n\n');
  return {subject,body,html_body:renderEmail(lang,fields)};
}
