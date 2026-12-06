import fs from 'node:fs';
import path from 'node:path';
import {inspectPages} from './markup.mjs';
import {prepareEmail} from '../ordenal-email/renderer.mjs';
const root=process.cwd(),site=path.join(root,'ordenal-r2');
const pages=['index.html','00_ABRIR_ORDENAL.html','soluciones.html','capacidades.html','metodo.html','mesa.html','explorar.html','orientacion.html','laboratorio.html','evidencia.html','ABRIR_CLIENTE.html','area-oportunidad.html','area-rentabilidad.html','area-operacion.html','area-ecommerce.html','area-datos.html','area-tecnologia.html','contratar.html','costos.html'];
const guide=fs.readFileSync(path.join(root,'operations/ordenal-chat/guide.js'),'utf8');
const block='<script id="ordenal-guide-source">'+guide.replace(/<\/script/gi,'<\\/script')+'</script>';
const errors=[],pageSources={};
const stats={es:0,en:0,exactGuide:0,selectors:0,email:0};
for(const lang of ['es','en']){
  const base=lang==='en'?path.join(site,'en'):site;
  for(const name of pages){
    const f=path.join(base,name);
    if(!fs.existsSync(f)){errors.push('Missing '+lang+'/'+name);continue;}
    stats[lang]++;
    const html=fs.readFileSync(f,'utf8');
    pageSources[(lang==='en'?'en/':'')+name]=html;
    if(!(new RegExp('<html[^>]*lang="'+lang+'(?:-[A-Za-z]+)?"','i')).test(html))errors.push('Language mismatch '+lang+'/'+name);
    if(html.includes(block)&&(html.match(/id="ordenal-guide-source"/g)||[]).length===1)stats.exactGuide++;else errors.push('Guide drift '+lang+'/'+name);
    if(html.includes('data-ord-lang-switch'))stats.selectors++;else errors.push('Missing language switch '+lang+'/'+name);
    const visible=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');
    for(const m of visible.matchAll(/(?:href|src)="([^"]+)"/g)){
      const raw=m[1];
      if(!raw||raw.startsWith('#')||/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw))continue;
      const target=raw.split(/[?#]/)[0];
      if(!target)continue;
      const resolved=path.resolve(base,decodeURIComponent(target));
      if(!fs.existsSync(resolved))errors.push('Broken local link '+lang+'/'+name+' -> '+target);
    }
  }
  const msg=prepareEmail({lang,area:'datos',subject:'Internal layout test',greeting:'Test',observation:'Test',offer:'Test',question:'Test'});
  for(const marker of ['background:#193f34;border-bottom:3px solid #b49a64','background:#f4f2e9;border-left:3px solid #b49a64','bgcolor="#193f34"','border-left:3px solid #b49a64;padding:4px 0 4px 12px']){
    if(!msg.html_body.includes(marker))errors.push('Email visual drift '+lang+': '+marker);
  }
  const expected='/ordenal-r2/'+(lang==='en'?'en/':'');
  if(!msg.body.includes(expected+'area-datos.html')||!msg.html_body.includes(expected+'capacidades.html')||/\{\{[A-Z_]+\}\}/.test(msg.html_body))errors.push('Email route/content drift '+lang);
  else stats.email++;
}
const assets=new Set(fs.readdirSync(site,{recursive:true}).filter(p=>fs.statSync(path.join(site,p)).isFile()).map(p=>p.split(path.sep).join('/')));
errors.push(...inspectPages(pageSources,assets));
console.log(JSON.stringify({stats,errors,release:errors.length?'BLOCKED':'STATIC_PASS_PENDING_BROWSER_AND_RECEIVER_QA'},null,2));
if(errors.length)process.exitCode=1;
