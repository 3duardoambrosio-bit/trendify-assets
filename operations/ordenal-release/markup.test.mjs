import assert from 'node:assert/strict';
import {inspectPages} from './markup.mjs';
const en='<a data-ord-lang-switch href="../index.html">ES</a>';
const es='<a data-ord-lang-switch href="en/index.html">EN</a>';
const base={'index.html':'<html lang="es"><body>'+es+es+'<h1 id="home">Home</h1><a href="sample.csv">Download</a><a href="#home">Here</a></body></html>','en/index.html':'<html lang="en"><body>'+en+en+'<h1 id="home">Home</h1><a href="sample.csv">Download</a></body></html>'};
const assets=new Set(['sample.csv','en/sample.csv']);
const cases=[
 ['valid',base,assets,null],
 ['missing EN',{ 'index.html':base['index.html'] },assets,'Missing language pair'],
 ['wrong locale route',{...base,'index.html':base['index.html'].replaceAll('href="en/index.html"','href="index.html"')},assets,'Wrong language selector'],
 ['missing switch',{...base,'index.html':base['index.html'].replace(es,'')},assets,'Wrong language selector'],
 ['missing anchor',{...base,'index.html':base['index.html'].replace('href="#home"','href="#lost"')},assets,'Missing anchor'],
 ['cross-page anchor',{...base,'index.html':base['index.html'].replace('href="#home"','href="en/index.html#lost"')},assets,'Missing anchor'],
 ['duplicate id',{...base,'index.html':base['index.html'].replace('</body>','<div id="home"></div></body>')},assets,'Duplicate ID'],
 ['test content',{...base,'index.html':base['index.html'].replace('</body>','<p>R2 test fixture</p></body>')},assets,'Test or unfinished content'],
 ['template marker',{...base,'index.html':base['index.html'].replace('</body>','<p>{{NAME}}</p></body>')},assets,'Test or unfinished content'],
 ['missing download',base,new Set(['sample.csv']),'Missing destination'],
 ['outside scope',{...base,'index.html':base['index.html'].replace('href="sample.csv"','href="../../private.csv"')},assets,'Path outside release'],
 ['unsafe href',{...base,'index.html':base['index.html'].replace('href="sample.csv"','href="javascript:alert(1)"')},assets,'Unsafe URL'],
 ['bad encoding',{...base,'index.html':base['index.html'].replace('href="sample.csv"','href="%ZZ"')},assets,'Malformed URL encoding'],
 ['script text not markup',{...base,'index.html':base['index.html'].replace('</body>','<script>const sample=\'R2 test fixture\';</script></body>')},assets,null]
];
for(const [name,p,a,expected] of cases){const failures=inspectPages(p,a);if(expected)assert.ok(failures.some(x=>x.startsWith(expected)),name+': '+JSON.stringify(failures));else assert.deepEqual(failures,[],name);}
console.log(cases.length+' static adversarial cases passed');
