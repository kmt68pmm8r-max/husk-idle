// Ligger alt i ro? Sju tidsaldre, åpne og foldet, på 320 og 390 px. Bruk: node tools/ro.js
const {chromium}=require('playwright'),path=require('path');let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FEIL ')+m);if(!c)bad++;};
(async()=>{const b=await chromium.launch(),F='file://'+path.join(__dirname,'..','index.html');
await Promise.all([[390,0],[390,1],[320,0],[320,1]].map(async([w,fold])=>{const N=w+' px, '+(fold?'foldet':'åpne')+': ';const p=await b.newPage({viewport:{width:w,height:844}});const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto(F);await p.waitForTimeout(500);
const h0=await p.evaluate(fold=>{const s=Engine.s,C=Content,o=7,age='modern';s.age=age;s.epWin=false;s.hints={mon:1,arv:1,quest:1,gear:1,ws:1,ev:1};s.resets=4;s.done=Object.values(C.ages).filter(a=>a.order<o).flatMap(a=>a.goals.map(g=>g.id));
 Object.values(C.buildings).filter(b=>C.ages[b.age].order<=o&&(!b.terr||b.terr===s.terrain)).forEach((b,i)=>{s.b[b.id]={n:b.role?3:[40,55,73,98][i%4],lv:b.role?0:[9,14,24,30][i%4]};s.vis['b_'+b.id]=1});for(const k in s.res){s.res[k]=1e6;s.vis['r_'+k]=1}s.gFold={};
 s.fold=fold?Object.fromEntries(Object.keys(C.ages).filter(a=>a!==age).map(a=>[a,1])):{};s.auto={buy:false,up:false};build();setTab('bygg');update();return document.querySelector('#page').scrollHeight},fold);
const H=()=>p.evaluate(()=>document.querySelector('#page').scrollHeight);
for(let y=0;y<h0;y+=700){await p.evaluate(y=>document.querySelector('#page').scrollTop=y,y);await p.waitForTimeout(260)}
const h1=await H();ok(h0===h1,N+'siden er like lang etter rulling ('+h0+' > '+h1+')');
// 12 s der alt vokser, antall passerer hopp og meldinger kommer og går
const r=await p.evaluate(async()=>{const s=Engine.s,q=x=>document.querySelector(x),h={},f={};q('#page').scrollTop=600;const t0=performance.now();let i=0;
 while(performance.now()-t0<12000){i++;if(i%8===0){for(const k in s.b){const B=Content.buildings[k];if(!B.role){s.b[k].n+=7;s.b[k].lv+=3}}for(const k in s.res)s.res[k]*=6}
  if(i%25===5)toast('Prøvemelding '+i+(i%50===5?' som er lang nok til å gå over flere linjer på en liten skjerm, og så litt til.':''),900);
  const L=[['dock',q('#dock')],['topp',q('#top')],['res',q('#res')],...[...document.querySelectorAll('.ageh')].map(e=>['overskrift '+e.dataset.a,e]),...[...document.querySelectorAll('#blds .card[data-b]')].filter(e=>e.offsetHeight).map(e=>['kort '+e.dataset.b,e])];
  for(const [k,e] of L){const v=e.offsetHeight;if(h[k]!==undefined&&h[k]!==v)(f[k]=f[k]||[]).push(h[k]+'>'+v);h[k]=v}await new Promise(r=>setTimeout(r,60))}
 return {i,f}});
ok(!Object.keys(r.f).length,N+'ingenting endrer høyde på 12 s'+(Object.keys(r.f).length?': '+JSON.stringify(r.f).slice(0,260):''));
ok(await p.evaluate(()=>[...document.querySelectorAll('.ageh')].every(h=>{const R=e=>e.getBoundingClientRect(),n=R(h.querySelector('b')),t=R(h.querySelector('.sub:last-of-type'));return n.right<=t.left+1&&t.right<=R(h).right+1})),N+'overskriftene får plass');
// synlig bevegelse bilde for bilde, også skalering, mens ressursene vokser fort
const v=await p.evaluate(async()=>{const s=Engine.s,f={},pr=new Map();document.querySelector('#page').scrollTop=600;for(const k in s.b)if(!Content.buildings[k].role)s.b[k]={n:60,lv:20};for(const k in s.res)s.res[k]=1e9;update();await new Promise(r=>setTimeout(r,2500));const t0=performance.now();while(performance.now()-t0<5000){for(const e of document.querySelectorAll('#res .r,#dock,#blds .card,.ageh')){const R=e.getBoundingClientRect();if(!R.height||R.bottom<0||R.top>844)continue;const x=R.top.toFixed(1)+' '+R.height.toFixed(1);if(pr.has(e)&&pr.get(e)!==x){const k=e.id||e.className.split(' ')[0];f[k]=(f[k]||0)+1}pr.set(e,x)}await new Promise(requestAnimationFrame)}return f});
ok(!Object.keys(v).length,N+'ingenting spretter '+JSON.stringify(v));
// høyeste tall: får teksten plass?
const k=await p.evaluate(async()=>{const s=Engine.s,out=[];for(const [n,lv] of [[9,9],[149,74],[240,98]]){for(const k in s.b)if(!Content.buildings[k].role)s.b[k]={n,lv};s.fold={};build();update();for(let y=0;y<document.querySelector('#page').scrollHeight;y+=900){document.querySelector('#page').scrollTop=y;await new Promise(r=>setTimeout(r,230));
  for(const e of document.querySelectorAll('#blds .hop,#blds .info,.ageh>b,.ageh>.sub,#guide b,#guide small,#terrst')){const R=e.getBoundingClientRect();if(!R.height||R.bottom<0||R.top>844)continue;if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'||e.scrollHeight>e.clientHeight+1&&e.matches('.hop,.info'))out.push((e.className||e.id)+': '+e.textContent)}}}return [...new Set(out)]});
ok(!k.length,N+'ingen tekst kuttes '+k.slice(0,5).join(' | '));ok(!er.length,N+'ingen feil '+er)}));
console.log(bad?bad+' feil':'Alt grønt');await b.close();process.exit(bad?1:0)})();
