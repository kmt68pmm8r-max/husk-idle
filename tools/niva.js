// node tools/niva.js [mappe]: små nivåer, hopp, grunnmur, og at knappene viser det du får
const {chromium}=require('playwright'),fs=require('fs'),O=process.argv[2]||'/tmp',F=process.env.FIL||__dirname+'/../index.html';let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FEIL ')+m);if(!c)bad++;};
const srv=require('http').createServer((q,r)=>{r.setHeader('content-type','text/html; charset=utf-8');r.end(fs.readFileSync(F))}).listen(0,'127.0.0.1');
(async()=>{await new Promise(r=>srv.listening?r():srv.on('listening',r));const org='http://127.0.0.1:'+srv.address().port;const b=await chromium.launch();
const open=async(s,o={})=>{const c=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',...o,storageState:s?{cookies:[],origins:[{origin:org,localStorage:[{name:'husk_v15',value:JSON.stringify(s)}]}]}:undefined}),p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto(org+'/');await p.waitForTimeout(500);return p;};
const old={v:1,t:Date.now(),age:'medieval',terrain:'river',res:{berries:5e6},b:{gather:{n:60,lv:2},wood:{n:30,lv:1},hall:{n:24,lv:3}},done:['monument_stone','tech_fire','monument_bronze','tech_bronze','monument_antique','tech_antique'],clicks:9,played:5000,seen:['intro'],vis:{},arv:9,arvTotal:40,resets:4,nodes:['p0'],stg:{},dv:2,arvBase:0};
await Promise.all([(async()=>{const p=await open();
 const r=await p.evaluate(()=>{const E=Engine,s=E.s,C=Content,o={};s.age='renaissance';s.ev=null;const g=C.buildings.gather;s.b={gather:{n:9,lv:0}};
  const sum=c=>Object.values(c).reduce((a,x)=>a+x,0);
  o.fem=sum(E.upgCost(g,5))/sum(g.upg);s.b.gather.lv=5;o.fem2=sum(E.upgCost(g,5))/sum(g.upg);s.b.gather.lv=0;
  let t=0;for(let i=0;i<5;i++){s.b.gather.lv=i;t+=sum(E.upgCost(g))}o.enkelt=t/sum(g.upg);
  o.hopp=[9,10,24,25,35,50,75,100].map(l=>+(E.levelMult(l+0)/(1+.02*l)).toFixed(2));
  // ingen skal få mindre enn i v0.30, og hvert nye trinn skal finnes
  const G=[[[10,2],[25,2],[50,3],[100,4],[250,5]],[[10,1.25],[25,1.25],[50,1.5],[100,1.5],[250,2]],[[10,1.25],[25,1.5],[50,2],[100,3]]],Ny=[E.MILESTONES,E.AMPMS,E.LVMS];o.svak=[];G.forEach((g,i)=>{for(let n=1;n<=400;n++)if(E.hopp(Ny[i],n)<E.hopp(g,n)-1e-9)o.svak.push(i+':'+n)});o.trinn=Ny.map(t=>t.map(x=>x[0]).join());
  s.b.gather={n:9,lv:0};for(const k in s.res)s.res[k]=1e7;const f={...s.res};const k=E.maxUp(g);o.k=k;o.kan=E.upgrade('gather',k);o.minus=Object.values(s.res).some(x=>x<0);o.lv=s.b.gather.lv;for(const x in g.upg)s.res[x]=f[x];s.b.gather.lv=0;o.for=E.canPay(E.upgCost(g,k+1));
  // bygg som gir prosent til andre, og verksteder: det kortet lover, skjer
  o.lov=Object.values(C.buildings).filter(x=>!x.terr&&!x.role).flatMap(x=>E.MILESTONES.map(x=>x[0]).map(n=>{const v=m=>x.amp?E.ampEff(x,m,0)/m:x.use?(s.b[x.id]={n:m,lv:0},E.outMult(x)):E.milestoneMult(m)/(1+.05*Math.floor(m/5));const w=E.nextReward(x,n-1),d=v(n)/v(n-1);delete s.b[x.id];return Math.abs(d/w-1)<.05?0:x.name+n+':'+d.toFixed(2)+'/'+w})).filter(Boolean);
  s.b={gather:{n:49,lv:9},bank:{n:60,lv:30}};const g0=E.grunnmur();s.b.gather.lv=10;o.g=[g0,E.grunnmur()];s.b.bank.n=9;o.g.push(E.grunnmur());
  s.b={gather:{n:9,lv:9},wood:{n:9,lv:0}};s.age='stone';o.g0=E.grunnmur();return o});
 ok(Math.abs(r.fem-1)<1e-9&&Math.abs(r.fem2-15)<1e-9&&Math.abs(r.enkelt-1)<1e-9,'fem små nivåer koster som ett gammelt '+[r.fem,r.fem2,r.enkelt]);
 ok(r.hopp.join()==='1,1.25,1.25,1.88,2.62,3.75,6.38,11.3','hopp ved nivå 10, 25, 35, 50, 75 og 100: '+r.hopp);ok(!r.svak.length&&r.trinn.join('|')==='10,25,50,75,100,150,200,250|10,25,50,75,100,150,200,250|10,25,35,50,75,100','tettere trapp, og ingen får mindre enn før '+r.svak.slice(0,3)+' '+r.trinn[2]);
 ok(r.kan&&!r.minus&&r.lv===r.k&&r.k>5&&!r.for,'Maks bruker alt du kan, aldri mer ('+r.k+' nivåer)');ok(!r.lov.length,'hvert bygg gir hoppet kortet lover '+r.lov.slice(0,4));
 ok(Math.abs(r.g[1]-r.g[0]-.01)<1e-9&&r.g[2]===r.g[1]&&r.g0===1,'grunnmuren: +1 % per hopp, bare fra tidligere tidsaldre '+r.g);ok(!p.errs.length,'ingen feil '+p.errs);
})(),(async()=>{const p=await open(old);const L=()=>p.evaluate(()=>[Engine.s.b.gather.lv,Engine.s.b.wood.lv,Engine.s.b.hall.lv,Engine.s.lvv]+'');
 ok(await L()==='10,5,15,3','gammel lagring: nivåene ganges med fem '+await L());ok(await p.evaluate(()=>Engine.s.pAll>=5000&&Engine.s.cAll>=9),'samlet spilletid og klikk følger med');
 await p.evaluate(()=>Engine.save());await p.reload();await p.waitForTimeout(500);ok(await L()==='10,5,15,3','bare én gang, også etter omstart');
 ok(await p.evaluate(o=>{const raw=JSON.stringify(Engine.s);Engine.restore(raw);const a=Engine.s.b.gather.lv;Engine.restore(JSON.stringify({husk:1,s:o}));return a===10&&Engine.s.b.gather.lv===10},old),'import av ny og gammel fil');
 const by=await p.evaluate(o=>{const E=Engine;E.restore(JSON.stringify(o));const g=Content.goals.monument_medieval,m=Content.goals.monument_renaissance,f=E.bytF(g);E.restore(JSON.stringify(E.s));return [f,E.bytF(g),E.bytF(m)]},old);
 const b2=await p.evaluate(o=>{const E=Engine,g=Content.goals.monument_medieval,t=f=>{const x=JSON.parse(JSON.stringify(o));Object.assign(x,f);x.b.gather={n:80,lv:10};E.restore(JSON.stringify(x));const a=E.bytF(g);E.restore(JSON.stringify(E.s));return [a,E.bytF(g),E.s.b.gather.lv,E.s.lvv]};return [t({lvv:2}),t({lvv:2,byt:['medieval',.1]}),t({lvv:2,byt:1})]},old);
 ok(b2.every(x=>x[0]===x[1]&&x[0]>0&&x[0]<=1&&x[2]===10&&x[3]===3)&&b2[1][0]<b2[0][0]&&Math.abs(b2[2][0]-b2[0][0])>1e-6,'lagring fra v0.29 og v0.30: nivåene beholdes, og en overgang i gang ganges videre '+b2.map(x=>x[0].toFixed(3)));
 ok(by[0]<1&&by[0]>0&&by[1]===by[0]&&by[2]===1,'runden du er i, får tilpassede monumentpriser, bare i denne tidsalderen '+by);
 ok(await p.evaluate(()=>{doReset('plains');return Engine.s.lvv===3&&!Engine.s.byt}),'ny runde har merket og vanlige priser');
})(),(async()=>{ // klikk
 const p=await open();const r=await p.evaluate(()=>{const E=Engine,s=E.s,o={};s.ev=null;s.evT=-1e9;s.b={gather:{n:20,lv:0}};
  const kjor=(cps,sek)=>{s.varme=0;s.sti=0;for(let i=0;i<sek*10;i++){s.evT=-1e9;s.ev=null;for(let k=Math.floor((i+1)*cps/10)-Math.floor(i*cps/10);k>0;k--)E.click();E.tick(.1)}return s.varme||0};
  const fart=()=>{const v=s.varme;s.varme=0;const a=E.rates().berries;s.varme=v;return E.rates().berries/a-1};
  o.tab=[1,2,5].map(c=>{kjor(c,400);return fart()});o.tak=kjor(50,200);kjor(5,400);const f0=fart(),st=E.rates(true).berries;s.varme=0;o.borte=E.rates(true).berries/st;s.varme=f0;for(let i=0;i<600;i++)E.tick(.1);o.ett=fart()/f0;for(let i=0;i<1800;i++)E.tick(.1);o.fire=fart()/f0;
  const tk=c=>{E.fx.click=c;return E.klikkTak()};o.opp=[1,2,32,1e6,.5,.01].map(tk);E.fx.click=1;
  s.chal='quiet';o.stille=kjor(5,20);s.chal=null;s.terrain='jungle';const g=E.globalMult();s.varme=0;for(let i=0;i<80;i++)E.click();o.jungel=[s.varme||0,s.sti,E.globalMult()/g];s.terrain='plains';s.varme=.2;doReset('plains');o.ny=Engine.s.varme||0;return o});
 const n=(a,b,d)=>Math.abs(a-b)<d;ok(n(r.tab[0],.12,.015)&&n(r.tab[1],.18,.015)&&n(r.tab[2],.25,.015)&&r.tak>.3&&r.tak<=.33,'1, 2 og 5 klikk i sekundet gir +12, +18 og +25 %, tak 33 % '+r.tab.concat(r.tak).map(x=>(x*100).toFixed(1)));
 ok(n(r.ett,.37,.02)&&r.fire<.03&&r.borte===1,'farten faller, og teller ikke mens du er borte '+[r.ett.toFixed(2),r.fire.toFixed(3),r.borte]);
 ok(n(r.opp[0],.33,1e-9)&&r.opp[1]>r.opp[0]&&r.opp[2]>r.opp[1]&&n(r.opp[3],.66,1e-9)&&r.opp[4]<.33&&n(r.opp[5],.165,1e-9),'oppgraderinger øker taket, høyst det dobbelte '+r.opp.map(x=>x.toFixed(2)));
 ok(r.stille===0&&r.jungel[0]===0&&n(r.jungel[1],.5,1e-9)&&n(r.jungel[2],1.5,1e-9)&&r.ny===0,'Stille hender gir ingenting, Jungel har stiene, ny runde starter på null '+r.jungel);
 for(const w of [390,320]){await p.setViewportSize({width:w,height:700});const t=await p.evaluate(()=>{const s=Engine.s,b=document.querySelector('#click'),o=[];setTab('bygg');for(const n of [9,10]){s.b={gather:{n,lv:0}};s.varme=.123;update();o.push(b.textContent,b.scrollWidth<=b.clientWidth+1,b.getBoundingClientRect().height>=44)}return o});ok(t.join()==='Samle mat,true,true,Hjelp til · +12 %,true,true','knappen '+w+' px '+t);}
 const x=await p.evaluate(()=>{const b=document.querySelector('#click');Engine.s.b={gather:{n:60,lv:5}};update();b.click();return [...document.querySelectorAll('.hk-fl')].pop().textContent});ok(/fart/.test(x),'trykk viser farten '+x);ok(!p.errs.length,'ingen feil '+p.errs);
})(),...[[390,'light'],[320,'dark']].map(async([w,cs])=>{const s={...old,b:Object.fromEntries(['gather','wood','quarry','well','hall','mill'].map(k=>[k,{n:49,lv:1}])),res:Object.fromEntries(['berries','wood','stone','wealth','metal','water'].map(k=>[k,3e9])),epWin:false,hints:{mon:1,arv:1,quest:1,gear:1,ws:1,ev:1}};
 const p=await open(s,{viewport:{width:w,height:844},colorScheme:cs});await p.evaluate(()=>{const s=Engine.s;s.ev=null;s.evT=-1e9;s.b=Object.fromEntries(Object.values(Content.buildings).filter(b=>Content.ages[b.age].order<=4&&(!b.terr||b.terr==='river')).map((b,i)=>[b.id,{n:[49,9,130,24][i%4],lv:[9,24,3,49][i%4]}]));for(const k in s.res)s.res[k]=3e33;s.fold={};build();update()});await p.waitForTimeout(400);
 const kutt=()=>p.evaluate(()=>Object.keys(Content.ages).filter(a=>Content.ages[a].order<=Content.ages[Engine.s.age].order).flatMap(a=>{velgAlder(a);return [...document.querySelectorAll('#blds .card')].filter(d=>d.offsetParent).flatMap(d=>[...d.querySelectorAll('.row button,.row small,.info,.hop')].filter(e=>e.offsetParent&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1)).map(e=>d.dataset.b+'.'+e.className+':'+e.textContent))}));
 for(const q of [1,10,100,'max']){await p.evaluate(q=>{qty=q;update()},q);await p.waitForTimeout(150);const k=await kutt();ok(!k.length,w+' px, '+q+': ingen tekst kuttes '+k.slice(0,3));}
 await p.evaluate(()=>{qty=1;update()});await p.waitForTimeout(1600);
 const t=await p.evaluate(()=>{const o=[];update();for(const id of ['gather','hall','castle']){const d=els.b[id],E=Engine,x=E.own(id);for(const [q,f] of [['.buy','n'],['.up','lv']]){const s=d.querySelector(q).textContent,m=s.match(/\+([\d,]+) %/),r0=E.rates();const a=x[f];x[f]++;const r1=E.rates();x[f]=a;const g=diffOf(Content.buildings[id],r0,r1).rel*100,h=/×/.test(s);o.push([id+q,s,g.toFixed(1),!!(h||m&&Math.abs(+m[1].replace(',','.')-g)<Math.max(.6,g*.03))])}}return o});
 ok(t.every(x=>x[3])&&t.some(x=>/×/.test(x[1])),w+' px: knappene viser det du får '+JSON.stringify(t.map(x=>x[1])));
 await p.evaluate(()=>{build();velgAlder('stone')});await p.waitForTimeout(1300);ok(/\+\d+ % til alt/.test(await p.locator('.ageh[data-a=stone]').innerText()),w+' px: gammel tidsalder viser grunnmuren');
 ok(await p.evaluate(()=>{const c=[...document.querySelectorAll('.ageh')].every(h=>h.scrollWidth<=h.clientWidth+1);return c&&document.querySelector('#page').scrollWidth<=innerWidth}),w+' px: ingen sideveis rulling');
 await p.evaluate(()=>{els.b.castle&&els.b.castle.scrollIntoView({block:'center'})});await p.waitForTimeout(200);await p.screenshot({path:O+'/niva'+w+'.png'});ok(!p.errs.length,'ingen feil '+p.errs);
})]);await b.close();console.log(bad?bad+' feil':'Alt grønt');process.exit(bad?1:0)})().catch(e=>{console.error('STOPP',e.message.slice(0,500));process.exit(1)})
