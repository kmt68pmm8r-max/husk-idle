// Tester terrengene: alt innhold finnes, de fire rytmene virker, og Arv-treet åpner dem. node tools/terreng.js <mappe>
const {chromium}=require('playwright'),O=process.argv[2]||'/tmp';let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FEIL ')+m);if(!c)bad++;};
const NY=['bog','jungle','terrace','storm'];
const srv=require('http').createServer((q,r)=>{r.setHeader('content-type','text/html; charset=utf-8');r.end(require('fs').readFileSync(__dirname+'/../index.html'))});let F; // over http: nettleseren mister av og til lageret for file://
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));F='http://127.0.0.1:'+srv.address().port;const b=await chromium.launch(),er=[],open=async o=>{const c=await b.newContext(Object.assign({viewport:{width:390,height:844}},o)),p=await c.newPage();p.on('pageerror',e=>er.push(e.message));await p.goto(F);await p.waitForTimeout(500);return p;};
const p=await open();
const inn=await p.evaluate(()=>{const C=Content,e=[],AG=['stone','bronze','antique','medieval','renaissance','industry','modern','space'];for(const t in C.terrains){const T=C.terrains[t],x=(c,m)=>{if(!c)e.push(t+' '+m)};
 x(T.name&&T.tag&&/^#/.test(T.acc)&&T.mperk&&/Styrke.*Svakhet.*Monumentbonus/.test(T.desc),'beskrivelse');x(C.open[t]&&C.story['t_'+t],'åpning');x((C.mon.names[t]||[]).length===8,'monumentnavn');x((C.mon2.names[t]||[]).length===5,'ekstramonument');
 x(AG.every(a=>C.story['g_monument_'+a+'_'+t]),'monumenttekst');x(AG.slice(1).every(a=>C.story['iv_'+a+'_'+t]),'tidsaldertekst');x(Object.values(C.buildings).filter(b=>b.terr===t).length===3,'egne bygg');x(Object.values(C.events).filter(v=>v.terr===t).length>=(t==='ruins'?1:2),'hendelser');
 x(C.arvById['tb_'+t]||t==='ruins','mester');x(['plains','river','ruins'].includes(t)||C.arvById['u_'+t],'åpnes i treet');}
 const D=Object.values(C.story).filter(v=>typeof v!=='string'||/undefined/.test(v)).length;if(D)e.push('tom tekst '+D);return{e,n:Object.keys(C.terrains).length}});
ok(!inn.e.length&&inn.n===15,'15 terreng, alt innhold på plass '+inn.e);
const r=await p.evaluate(()=>{const E=Engine,o={},st=t=>{doReset(t);const s=E.s;s.ev=null;E._fxs=null;return s};
 let s=st('plains');const off=E.fx.offRate,cap=E.fx.offCap,gap=(()=>{let a=0;for(let i=0;i<4000;i++)a+=E.evGap();return a/4000})();
 s=st('bog');o.bog=[E.fx.offRate-off,E.fx.offCap-cap];st('plains');o.bogUt=E.fx.offRate-off;
 s=st('jungle');s.b.gather={n:10,lv:0};const m0=E.terrMult();for(let i=0;i<80;i++)E.click();o.sti=E.terrMult()/m0;o.stiOff=(()=>{const a=E.rates(true).berries;s.sti=0;return a/E.rates(true).berries})();s.sti=.5;for(let i=0;i<300;i++)E.tick(1);o.stiHalv=s.sti;for(let i=0;i<400;i++)E.tick(1);o.stiNull=s.sti;s.sti=.3;o.status=E.terrStatus();
 s.t=Date.now()-3600e3;E.offline();o.stiBorte=s.sti; s.chal='quiet';s.sti=0;E.click();o.quiet=s.sti;s.chal=null;
 s=st('plains');E.click();o.annet=s.sti||0;
 s=st('terrace');const t0=E.terrMult(),id=Object.keys(Content.buildings);s.b[id[0]]={n:24,lv:0};o.t24=E.terrMult()/t0;s.b[id[0]].n=25;o.t25=E.terrMult()/t0;id.slice(0,70).forEach(i=>s.b[i]={n:30,lv:0});o.tmax=E.terrMult()/t0;
 s=st('plains');s.b.gather={n:20,lv:0};const p0=E.terrMult();s.b.gather.n=500;o.slette=[E.terrMult()/p0];s.b.gather.n=9000;o.slette.push(E.terrMult()/p0,E.terrStatus());
 s=st('storm');o.gap=(()=>{let a=0;for(let i=0;i<4000;i++)a+=E.evGap();return a/4000})()/gap;const ev=Object.values(Content.events).find(e=>e.terr==='storm'&&e.mods.all<1);s.ev={id:ev.id,end:1e9};o.vond=[E.evMods().all,ev.mods.all];const g=Object.keys(ev.mods.res)[0];o.god=[E.evMods().res[g],ev.mods.res[g]];o.desc=Content.evDesc(ev);s=st('plains');s.ev={id:ev.id,end:1e9};o.vanlig=E.evMods().all===ev.mods.all;return o});
const n=(a,b)=>Math.abs(a-b)<.002;
ok(n(r.bog[0],.25)&&n(r.bog[1],8)&&n(r.bogUt,0),'Myrland: mer mens du er borte, og bare der '+r.bog);
ok(n(r.sti,1.5)&&n(r.stiOff,1)&&n(r.stiHalv,.25)&&r.stiNull===0&&r.stiBorte===0&&/Stier: all produksjon \+30 %/.test(r.status)&&r.annet===0&&r.quiet===0,'Jungel: klikk rydder stier, de gror igjen, og teller ikke offline '+JSON.stringify([r.sti,r.stiOff,r.stiHalv,r.stiNull,r.status]));
ok(n(r.t24,1)&&n(r.t25,1.02)&&n(r.tmax,2),'Terrasseland: byggslag med 25 teller, tak på +100 % '+[r.t24,r.t25,r.tmax]);
ok(n(r.slette[0],1.2)&&n(r.slette[1],3)&&/\+200 %/.test(r.slette[2]),'Slette: +1 % per 25 bygg, halvparten etter +40 % '+r.slette);
ok(n(r.vond[0],r.vond[1]**2)&&n(r.god[0],1+(r.god[1]-1)*1.5)&&r.gap>.45&&r.gap<.55&&r.vanlig,'Stormland: dobbelt så ofte, sterkere begge veier '+JSON.stringify([r.gap,r.vond,r.god,r.desc]));
// kjøp i Arv-treet, nullstilling og lagring
const k=await p.evaluate(ny=>{const s=Engine.s;s.nodes=[];s.resets=40;s.arv=1e6;ny.forEach(t=>s.nodes.push('u_'+t));Engine._fxs=null;const u=ny.every(t=>Engine.fx.unl.includes(t));s.done=['monument_stone','tech_fire','monument_bronze','tech_bronze','monument_antique'];s.age='antique';startReset(1);return u&&ny.every(t=>document.querySelector('#mb').innerText.includes(Content.terrains[t].name))},NY);ok(k,'åpnes i Arv-treet og kan velges ved nullstilling');
for(const [i,[w,cs]] of [[390,'light'],[320,'dark']].entries()){const q=await open({viewport:{width:w,height:844},colorScheme:cs,deviceScaleFactor:2});for(const t of NY){await q.evaluate(t=>{doReset(t);document.querySelectorAll('.kapw,.hk-fskip').forEach(x=>x.click());for(const x of Content.ages.stone.buildings)if(!x.terr||x.terr===t){Engine.s.b[x.id]={n:9,lv:0};Engine.s.vis['b_'+x.id]=1}Engine.s.sti=.3;build();update();renderScene(true);setTab('bygg');document.querySelector('#page').scrollTo(0,0)},t);await q.waitForTimeout(i?900:3500);const h=await q.evaluate(()=>[document.documentElement,document.querySelector('#page')].every(e=>e.scrollWidth<=innerWidth));ok(h,t+' '+w+' px uten sideveis rulling');await q.screenshot({path:O+'/t_'+t+i+'.png'});}
 await q.evaluate(ny=>{Engine.s.resets=40;ny.forEach(t=>Engine.s.nodes.push('u_'+t));Engine._fxs=null;Engine.s.mast=Object.fromEntries(Object.keys(Content.terrains).map(t=>[t,1]));Engine.save();kronikk();document.querySelector('.wmap').scrollIntoView({block:'center'})},NY);await q.waitForTimeout(400);await q.screenshot({path:O+'/t_kart'+i+'.png'});
 await q.reload();await q.waitForTimeout(500);ok(await q.evaluate(()=>Engine.s.terrain==='storm'),'terrenget lagres');}
ok(!er.length,'ingen feil '+er);await b.close();console.log(bad?bad+' feil':'Alt grønt');process.exit(bad?1:0)})().catch(e=>{console.error('STOPP',e.message.slice(0,500));process.exit(1)})
