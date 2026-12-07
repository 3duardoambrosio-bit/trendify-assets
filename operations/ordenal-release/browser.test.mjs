import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import {chromium} from 'playwright';
const root=path.resolve(process.cwd(),'ordenal-r2');
const pages=['index.html','00_ABRIR_ORDENAL.html','soluciones.html','capacidades.html','metodo.html','mesa.html','explorar.html','orientacion.html','laboratorio.html','evidencia.html','ABRIR_CLIENTE.html','area-oportunidad.html','area-rentabilidad.html','area-operacion.html','area-ecommerce.html','area-datos.html','area-tecnologia.html','contratar.html','costos.html'];
const mime={'.html':'text/html; charset=utf-8','.csv':'text/csv; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
const server=http.createServer(async(req,res)=>{
 try{
  const u=new URL(req.url,'http://127.0.0.1'),prefix='/trendify-assets/ordenal-r2/';
  if(!u.pathname.startsWith(prefix))throw Error('Invalid path');
  const relative=decodeURIComponent(u.pathname.slice(prefix.length))+(u.pathname.endsWith('/')?'index.html':'');
  const f=path.resolve(root,relative);
  if(!f.startsWith(root+path.sep))throw Error('Invalid path');
  const bytes=await fs.readFile(f);
  res.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});res.end(bytes);
 }catch{res.writeHead(404);res.end('Not found');}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port+'/trendify-assets/ordenal-r2/';
const browser=await chromium.launch({headless:true});
const errors=[];let passed=0;
async function check(name,fn){try{await fn();passed++;console.log('PASS '+name)}catch(e){errors.push({name,error:e.message});console.error('FAIL '+name+': '+e.message)}}
const assertVisible=async(page,selector)=>assert.equal(await page.locator(selector).first().isVisible(),true,selector);
try{
 for(const lang of ['es','en']){
  const prefix=lang==='en'?'en/':'';
  for(const width of [1440,390]){
   const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true});
   await context.route('**/*',route=>route.request().url().startsWith(base)||route.request().url().startsWith('data:')||route.request().url().startsWith('blob:')?route.continue():route.abort());
   const page=await context.newPage();page.setDefaultTimeout(4000);
   let exceptions=[];page.on('pageerror',e=>exceptions.push(e.message));
   const go=async name=>{exceptions=[];const res=await page.goto(base+prefix+name,{waitUntil:'domcontentloaded'});assert.equal(res.status(),200);await page.waitForSelector('#ord-guide-launch',{state:'visible'});};
   for(const name of pages)await check(lang+'/'+width+'/'+name,async()=>{
    await go(name);
    assert.equal((await page.locator('html').getAttribute('lang')).split('-')[0],lang);
    assert.equal(await page.locator('#ord-guide-launch').count(),1);
    const switchHref=await page.locator('[data-ord-lang-switch]').first().getAttribute('href');
    assert.equal(new URL(switchHref,page.url()).pathname,new URL(base+(lang==='es'?'en/':'')+name).pathname);
    const dims=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,width:document.documentElement.scrollWidth}));
    assert.ok(dims.width<=dims.viewport+2,'Horizontal overflow '+JSON.stringify(dims));
    await page.locator('#ord-guide-launch').click();
    await assertVisible(page,'#ord-guide-panel');
    const chips=page.locator('#ord-guide-panel .og-chips button');
    await chips.nth(1).click();
    assert.ok((await page.locator('#ord-guide-panel .og-log').innerText()).includes(lang==='es'?'alcance':'Scope'));
    const dest=await page.locator('#ord-guide-panel .og-log a').last().getAttribute('href');
    assert.equal(dest,'costos.html');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#ord-guide-panel').isVisible(),false);
    assert.deepEqual(exceptions,[]);
   });
   await check(lang+'/'+width+'/client direct delivery and tabs',async()=>{
    await go('ABRIR_CLIENTE.html#entrega');await assertVisible(page,'#entrega');
    assert.equal(await page.locator('#filas tr').count(),5);
    await page.locator('#filtro').click();assert.equal(await page.locator('#filas tr').count(),20);
    await page.locator('[data-tab="propuesta"]').click();await assertVisible(page,'#propuesta');
    assert.equal(new URL(page.url()).hash,'#propuesta');
    const href=await page.locator('[data-ord-lang-switch]').first().getAttribute('href');
    assert.equal(new URL(href,page.url()).hash,'#propuesta');
    assert.deepEqual(exceptions,[]);
   });
   await check(lang+'/'+width+'/orientation accessible progress',async()=>{
    await go('orientacion.html');const progress=page.locator('#ord-orientation-progress');
    assert.equal(await progress.getAttribute('role'),'progressbar');
    assert.equal(await progress.getAttribute('aria-valuenow'),'0');
    for(let i=0;i<3;i++){
     await page.locator('#guide-content input[type="radio"]').first().check();
     await page.locator('#guide-content').getByRole('button',{name:i===2?(lang==='es'?'Ver mi orientación →':'View my guidance →'):(lang==='es'?'Continuar →':'Continue →'),exact:true}).click();
     assert.equal(await progress.getAttribute('aria-valuenow'),String(i+1));
    }
    assert.equal(await progress.getAttribute('aria-valuetext'),lang==='es'?'Orientación completada':'Guidance complete');
    await page.locator('#guide-content').getByRole('button',{name:lang==='es'?'Cambiar respuestas':'Change answers',exact:true}).click();
    assert.equal(await progress.getAttribute('aria-valuenow'),'0');
    assert.deepEqual(exceptions,[]);
   });
   await check(lang+'/'+width+'/catalog filter',async()=>{
    await go('capacidades.html');assert.equal(await page.locator('.cap').count(),26);
    await page.locator('#search').fill(lang==='es'?'proveedor':'supplier');
    const n=await page.locator('.cap:not([hidden])').count();assert.ok(n>0&&n<26);
    await page.locator('#clear').click();assert.equal(await page.locator('.cap:not([hidden])').count(),26);assert.deepEqual(exceptions,[]);
   });
   await check(lang+'/'+width+'/search index',async()=>{
    await go('explorar.html');await page.locator('#find-query').fill(lang==='es'?'automatización':'automation');
    assert.ok(await page.locator('#find-list a').count()>0);assert.deepEqual(exceptions,[]);
   });
   await check(lang+'/'+width+'/enquiry',async()=>{
    await go('contratar.html?area=datos&cap=D01&time=pronto');
    await page.locator('#b-goal').fill(lang==='es'?'Revisar un catálogo de ejemplo.':'Review a sample catalog.');
    await page.locator('button[value="correo"]').click();await assertVisible(page,'#b-preview');
    assert.ok((await page.locator('#b-message').inputValue()).includes(lang==='es'?'Objetivo:':'Objective:'));
    assert.ok((await page.locator('#b-email').getAttribute('href')).startsWith('mailto:contacto.ordenal@gmail.com'));
    const d=page.waitForEvent('download');await page.locator('button[value="descargar"]').click();const downloaded=await d;
    assert.ok(downloaded.suggestedFilename().endsWith('.txt'));assert.deepEqual(exceptions,[]);
   });
   await check(lang+'/'+width+'/decision desk',async()=>{
    await go('mesa.html?caso=data');await assertVisible(page,'#panel-data');await assertVisible(page,'#audit');
    await page.locator('#d-shared').click();await assertVisible(page,'#audit');
    await page.locator('#d-missing').click();await assertVisible(page,'#audit');
    await page.locator('[data-case="tech"]').click();await assertVisible(page,'#panel-tech');assert.ok((await page.locator('#result-kpis').innerText()).includes('18,400'));
    await page.locator('[data-case="growth"]').click();await assertVisible(page,'#panel-growth');
    const d=page.waitForEvent('download');await page.locator('#download').click();assert.ok((await d).suggestedFilename().endsWith('.txt'));assert.deepEqual(exceptions,[]);
   });
   await check(lang+'/'+width+'/laboratory',async()=>{
    await go('laboratorio.html');await page.locator('[data-n-preset="ok"]').click();
    assert.equal(await page.locator('#n-result').getAttribute('data-state'),'ok');
    await page.locator('[data-n-preset="unit"]').click();assert.equal(await page.locator('#n-result').getAttribute('data-state'),'hold');assert.deepEqual(exceptions,[]);
   });
   await context.close();
  }
 }
 console.log(JSON.stringify({passed,failed:errors.length,errors},null,2));
 if(errors.length)process.exitCode=1;
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
