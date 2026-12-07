// Independent static release checks. No network, publication or dispatch.
export function extractMarkup(html) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<!--[\s\S]*?-->/gi,'');
}
export function inspectPages(pages,assets) {
  const errors=[],docs=new Map();
  for(const [name,html] of Object.entries(pages)){
    const markup=extractMarkup(html);
    const ids=[...markup.matchAll(/\sid=["']([^"']+)["']/gi)].map(m=>m[1]);
    if(new Set(ids).size!==ids.length)errors.push('Duplicate ID: '+name);
    if(/R2 test fixture|lorem ipsum|\{\{[A-Z_]+\}\}/i.test(markup.replace(/data:[^"']+/g,'')))errors.push('Test or unfinished content: '+name);
    docs.set(name,{markup,ids:new Set(ids)});
  }
  for(const [name,{markup}] of docs){
    const en=name.startsWith('en/'),page=en?name.slice(3):name;
    const expected=en?'../'+page:'en/'+page;
    // Handle boolean attribute followed immediately by a closing bracket.
    const actual=[...markup.matchAll(/<a\b[^>]*>/gi)].filter(m=>/\sdata-ord-lang-switch(?:\s|=|>)/i.test(m[0]));
    if(actual.length!==(page==='ABRIR_CLIENTE.html'?1:2)||actual.some(m=>!m[0].includes('href="'+expected+'"')))errors.push('Wrong language selector: '+name);
    if(!docs.has(en?page:'en/'+page))errors.push('Missing language pair: '+name);
    for(const m of markup.matchAll(/\s(href|src)=["']([^"']+)["']/gi)){
      const raw=m[2].replaceAll('&amp;','&');
      if(/^javascript:/i.test(raw)){errors.push('Unsafe URL: '+name);continue;}
      if(/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw))continue;
      let u;
      try{u=new URL(raw,'https://audit.invalid/ordenal-r2/'+name)}catch{errors.push('Invalid URL: '+name+' -> '+raw);continue;}
      if(!u.pathname.startsWith('/ordenal-r2/')){errors.push('Path outside release: '+name+' -> '+raw);continue;}
      let target,anchor;
      try{target=decodeURIComponent(u.pathname.slice('/ordenal-r2/'.length));anchor=decodeURIComponent(u.hash.slice(1));}catch{errors.push('Malformed URL encoding: '+name+' -> '+raw);continue;}
      if(target.endsWith('/'))target+='index.html';
      if(!docs.has(target)&&!assets.has(target)){errors.push('Missing destination: '+name+' -> '+raw);continue;}
      if(anchor&&docs.has(target)&&!docs.get(target).ids.has(anchor))errors.push('Missing anchor: '+name+' -> '+raw);
    }
  }
  return errors;
}
