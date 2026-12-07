import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import {chromium} from 'playwright';
import axe from 'axe-core';
const root=path.resolve('ordenal-r2');
const pages=['index.html','00_ABRIR_ORDENAL.html','soluciones.html','capacidades.html','metodo.html','mesa.html','explorar.html','orientacion.html','laboratorio.html','evidencia.html','ABRIR_CLIENTE.html','area-oportunidad.html','area-rentabilidad.html','area-operacion.html','area-ecommerce.html','area-datos.html','area-tecnologia.html','contratar.html','costos.html'];
const server=http.createServer(async(req,res)=>{try{
 const u=new URL(req.url,'http://127.0.0.1');
 const file=path.resolve(root,'.'+decodeURIComponent(u.pathname));
 if(!file.startsWith(root+path.sep))throw Error('Invalid path');
 res.writeHead(200,{'content-type':file.endsWith('.html')?'text/html; charset=utf-8':'text/csv; charset=utf-8'});
 res.end(await fs.readFile(file));
}catch{res.writeHead(404);res.end('Not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port+'/';
const browser=await chromium.launch({headless:true});
const records=[],errors=[];
const tags=['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'];
await fs.mkdir('qa-output/screenshots',{recursive:true});
async function audit(page,key){
 await page.evaluate(axe.source);
 const result=await page.evaluate(async tags=>await window.axe.run(document,{runOnly:{type:'tag',values:tags}}),tags);
 return {key,violations:result.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,helpUrl:v.helpUrl,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:result.incomplete.map(v=>({id:v.id,nodes:v.nodes.length,details:v.nodes.map(n=>({target:n.target,summary:n.failureSummary??null,checks:[...n.any,...n.all,...n.none].map(c=>({id:c.id,message:c.message,data:c.data??null}))}))})),passes:result.passes.length};
}
try{
 for(const lang of ['es','en'])for(const width of [1440,390]){
  const context=await browser.newContext({viewport:{width,height:900},deviceScaleFactor:1});
  await context.route('**/*',r=>r.request().url().startsWith(base)||r.request().url().startsWith('data:')||r.request().url().startsWith('blob:')?r.continue():r.abort());
  const page=await context.newPage();
  for(const name of pages){
   const key=lang+'-'+width+'-'+name.replace('.html','');
   try{
    await page.goto(base+(lang==='en'?'en/':'')+name,{waitUntil:'domcontentloaded'});
    await page.waitForSelector('#ord-guide-launch');
    await page.evaluate(()=>document.fonts.ready);
    await page.screenshot({path:'qa-output/screenshots/'+key+'.png',fullPage:true,animations:'disabled'});
    records.push(await audit(page,key));
    if(['index.html','contratar.html','mesa.html','ABRIR_CLIENTE.html'].includes(name)){
     await page.locator('#ord-guide-launch').click();
     records.push(await audit(page,key+'-chat'));
     await page.screenshot({path:'qa-output/screenshots/'+key+'-chat.png',animations:'disabled'});
    }
   }catch(e){errors.push({key,error:e.message});}
  }
  await context.close();
 }
 const grouped={};
 for(const r of records)for(const v of r.violations){
  const g=grouped[v.id]??(grouped[v.id]={impact:v.impact,help:v.help,occurrences:0,views:new Set(),examples:[]});
  g.occurrences+=v.nodes.length;g.views.add(r.key);
  for(const n of v.nodes){if(g.examples.length<4)g.examples.push({view:r.key,...n});}
 }
 const summary={engine:axe.version,scope:'Automated WCAG A/AA checks; not certification or human visual review',views:records.length,clean:records.filter(r=>r.violations.length===0).length,errors,violations:Object.fromEntries(Object.entries(grouped).map(([k,v])=>[k,{...v,views:v.views.size}])),manualReviewRequired:records.filter(r=>r.incomplete.length>0).length};
 await fs.writeFile('qa-output/accessibility.json',JSON.stringify({summary,records},null,2));
 console.log('ACCESSIBILITY_SUMMARY '+JSON.stringify(summary));
 if(errors.length||Object.keys(grouped).length)process.exitCode=1;
}finally{await browser.close();await new Promise(r=>server.close(r));}
