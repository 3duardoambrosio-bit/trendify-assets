import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {prepareEmail} from '../ordenal-email/renderer.mjs';
import {authorizeDispatch} from './preflight.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const read=p=>fs.readFileSync(path.join(root,p));
const json=p=>JSON.parse(read(p).toString('utf8'));
const hash=b=>createHash('sha256').update(b).digest('hex');
const base='https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/';
const pages=['index.html','00_ABRIR_ORDENAL.html','soluciones.html','capacidades.html','metodo.html','mesa.html','explorar.html','orientacion.html','laboratorio.html','evidencia.html','ABRIR_CLIENTE.html','area-oportunidad.html','area-rentabilidad.html','area-operacion.html','area-ecommerce.html','area-datos.html','area-tecnologia.html','contratar.html','costos.html'];
function approved(state){
  const names=['siteParity','desktopMobile','chatAndTools','downloadsContact','receiverES','receiverEN'];
  if(state.schema!==1||state.dispatch!=='APPROVED'||!state.release||!state.approvedTemplate||names.some(k=>state.checks?.[k]!==true))throw Error('BLOCKED: release and both recipient views must be approved');
}
function manifestFor(state){
  const raw=read('operations/ordenal-release/approved-manifest.json');
  if(hash(raw)!==state.release)throw Error('Approved manifest changed');
  const manifest=JSON.parse(raw.toString('utf8'));
  if(!manifest||typeof manifest!=='object'||Array.isArray(manifest))throw Error('Invalid manifest');
  for(const lang of ['es','en'])for(const page of pages){
    const prefix=lang==='en'?'en/':'';
    const url=base+prefix+(page==='index.html'?'':page);
    const expected=manifest[url];
    if(!/^[a-f0-9]{64}$/.test(expected??'')||hash(read('ordenal-r2/'+prefix+page))!==expected)throw Error('Missing or changed approved page: '+url);
  }
  return manifest;
}
async function probe(url,manifest,release){
  if(!Object.hasOwn(manifest,url))throw Error('Destination not in approved manifest: '+url);
  const response=await fetch(url,{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(12000)});
  const bytes=Buffer.from(await response.arrayBuffer()),html=bytes.toString('utf8');
  const language=html.match(/<html\b[^>]*\blang=["'](es|en)(?:-[A-Za-z]+)?["']/i)?.[1];
  if(response.status!==200||response.url!==url||!response.headers.get('content-type')?.includes('text/html')||hash(bytes)!==manifest[url])throw Error('Live destination differs from approved HTML: '+url);
  return {url,finalURL:response.url,status:response.status,language,guide:html.includes('id="ordenal-guide-source"'),release,checkedAt:Date.now()};
}
async function main(){
  const state=json('operations/ordenal-release/state.json');
  approved(state);
  const version=hash(read('operations/ordenal-email/renderer.mjs'));
  if(version!==state.approvedTemplate)throw Error('Approved email template changed');
  const manifest=manifestFor(state);
  const input=JSON.parse(fs.readFileSync(0,'utf8'));
  const expected=prepareEmail(input);
  const links=[...new Set([...expected.html_body.matchAll(/href="(https:\/\/[^"]+)"/g)].map(m=>m[1]))];
  const probes=await Promise.all(links.map(url=>probe(url,manifest,state.release)));
  const result=authorizeDispatch({state,expected,actual:expected,probes,now:Date.now(),templateVersion:version});
  if(!result.allowed)throw Error(result.failures.join('\n'));
  // No direct send: use this exact returned subject/body/html_body, then
  // verify saved Gmail draft MIME and the recipient before sending.
  process.stdout.write(JSON.stringify({message:expected,release:state.release,templateVersion:version,probes},null,2)+'\n');
}
main().catch(e=>{process.stderr.write(String(e.message)+'\n');process.exitCode=1;});
