// Fail-closed decision function. A controlled caller must obtain real live probes and verify the actual Gmail payload. This is not a global Gmail permission lock.
export function authorizeDispatch({state,expected,actual,probes,now,templateVersion}) {
  const failures=[];
  if(state?.schema!==1||state?.dispatch!=="APPROVED"||!state?.release||!state?.approvedTemplate||state.approvedTemplate!==templateVersion)failures.push("Release/template not approved");
  for(const key of ["siteParity","desktopMobile","chatAndTools","downloadsContact","receiverES","receiverEN"])if(state?.checks?.[key]!==true)failures.push("Missing approval: "+key);
  if(!expected||!actual||!["subject","body","html_body"].every(k=>typeof expected[k]==="string"&&expected[k].length>0&&actual[k]===expected[k]))failures.push("Message differs from canonical renderer");
  if(!Number.isFinite(now))failures.push("Invalid check time");
  const links=[...new Set([...(expected?.html_body??"").matchAll(/href="(https:\/\/[^"]+)"/g)].map(m=>m[1]))];
  if(links.length!==3)failures.push("Expected exactly three canonical links");
  const base="https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/";
  for(const url of links){
    if(!url.startsWith(base))failures.push("Unexpected link: "+url);
    const p=probes?.find(x=>x.url===url);
    const lang=url.startsWith(base+"en/")?"en":"es";
    if(!p||p.finalURL!==url||p.status!==200||p.language!==lang||p.guide!==true||p.release!==state?.release||!Number.isFinite(p.checkedAt)||!Number.isFinite(now)||p.checkedAt>now||now-p.checkedAt>600000)failures.push("Unverified or stale live destination: "+url);
  }
  return {allowed:failures.length===0,failures};
}
