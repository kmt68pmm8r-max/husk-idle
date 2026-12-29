// Tester Ekko-følget, Nettverk og valgene i Bærerne. node tools/late.js <mappe>
const {chromium}=require('playwright'),O=process.argv[2]||'/tmp';let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FEIL ')+m);if(!c)bad++;};
const srv=require('http').createServer((q,r)=>{r.setHeader('content-type','text/html; charset=utf-8');r.end(require('fs').readFileSync(__dirname+'/../index.html'))});let F; // over http: nettleseren mister av og til lageret for file://
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));F='http://127.0.0.1:'+srv.address().port;const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}}),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto(F);await p.waitForTimeout(500);
await p.evaluate(()=>{const s=Engine.s;s.epWin=false;s.hints={mon:1,arv:1,quest:1,gear:1,ws:1,ev:1};s.resets=30;s.arvTotal=900;s.arv=50;s.kap=8;s.nodes=['p0'];doReset('plains');});
await p.evaluate(()=>{setTab('arv');update()});await p.click('#ekkob');await p.click('#eky');await p.waitForTimeout(400);
const c=await p.evaluate(()=>({n:[...document.querySelectorAll('[data-fol]')].map(x=>x.dataset.fol),e:Engine.s.ekko,p:Engine.s.ekPick}));ok(c.n.join()==='Siv,Falk,Stein'&&c.e===3&&c.p===1,'tre bærere etter Ekko '+JSON.stringify(c));
await p.screenshot({path:O+'/la_ekko.png'});await p.click('[data-fol=Falk]');
ok(await p.evaluate(()=>Engine.fx.offRate===.1&&Engine.s.fol.join()==='Falk'&&!document.querySelector('[data-fol]')&&/Følget ditt/.test(document.querySelector('#ekko').textContent)),'valget virker, og kan bare tas én gang');
ok(await p.evaluate(()=>{doReset('plains');return Engine.s.fol[0]==='Falk'&&Engine.fx.offRate===.1}),'følget overlever nullstilling');
ok(await p.evaluate(()=>{Engine.s.ekPick=1;Engine.s.kap=24;const g=[];for(let i=0;i<8;i++){setTab('arv');update();document.querySelector('[data-fol]').click();Engine.s.ekPick=1;g.push(1)}update();const f=Engine.fx;return new Set(Engine.s.fol).size===9&&!document.querySelector('[data-fol]')&&f.click===3&&f.cat.Mat===1.25&&f.offCap===4&&Object.values(f.cat).every(isFinite)}),'alle ni kan samles, så er listen tom');
ok(await p.evaluate(()=>{const s=Engine.s;s.ekko=2;delete s.ekPick;s.fol=['Siv'];s.kap=9;update();return document.querySelectorAll('[data-fol]').length===3}),'gammelt Ekko gir ett valg i etterkant');
// Nettverk
await p.evaluate(()=>{const s=Engine.s;s.age='modern';for(const x of [...Content.ages.modern.buildings,...Content.ages.industry.buildings,...Content.ages.stone.buildings])if(!x.terr){s.b[x.id]={n:30,lv:2};s.vis['b_'+x.id]=1}for(const k in s.res)s.res[k]=1e12;s.fold={};build();update();setTab('mon');window.r0=Engine.rates(true).cu7});
const klikk=t=>p.locator('#xbox .xw button',{hasText:t}).first().click();
await klikk('Kontorbygg');await klikk('Serverrom');await p.waitForTimeout(200);
ok(await p.evaluate(()=>JSON.stringify(Engine.s.net)==='[["office","server"]]'&&Engine.rates(true).cu7>r0*1.1),'kabel øker produksjonen');
await klikk('Serverrom');await klikk('Universitet');ok(await p.evaluate(()=>Engine.s.net.length===2&&/2 av 2/.test(document.querySelector('#xbox').textContent)),'to kabler');await p.locator('#xbox').scrollIntoViewIfNeeded();await p.screenshot({path:O+'/la_nett.png'});
await klikk('Laboratorium');ok(await p.locator('#xbox .xw button',{hasText:'Koble til'}).count()===0,'ikke flere kabler enn lov');await klikk('Avbryt');
await klikk('Kontorbygg');await klikk('Koble fra');ok(await p.evaluate(()=>Engine.s.net.length===1),'koble fra');
ok(await p.evaluate(()=>{doReset('plains');return !Engine.s.net}),'nettet nullstilles med runden');
// valg
const v=await p.evaluate(()=>{const s=Engine.s,o=[];s.seen=s.seen.filter(x=>!/^(br|ep|lv)/.test(x));s.kap=0;delete s.val;setTab('kron');for(let i=1;i<=26;i++){doReset('plains');setTab('kron');update();const q=document.querySelectorAll('#kapbox [data-v]');if(q.length){o.push([i,q.length]);if(i===7)continue;q[1].click()}}return{o,val:Engine.s.val,t7:Content.story.br7_2,b:Content.bear[6].t[2],ep:Content.story.ep1,igjen:document.querySelectorAll('#kapbox [data-v]').length}});
ok(v.o.map(x=>x[0]).join()==='7,8,13,19,25'&&v.val[6]===1&&v.val[24]===1&&v.igjen===0,'valg etter hver bolk, og de venter til du svarer '+JSON.stringify(v.o));
ok(/blankt skinn/.test(v.t7)&&v.t7===v.b&&/to kopper/.test(v.ep),'svaret står i fortellingen');
await p.evaluate(()=>{Engine.save()});await p.reload();await p.waitForTimeout(500);
ok(await p.evaluate(()=>/blankt skinn/.test(Content.story.br7_2)&&(Content.story.br7_2.match(/blankt/g)||[]).length===1&&Engine.s.fol.length===1),'valg og følge lagres');
await p.evaluate(()=>{delete Engine.s.val[18];setTab('kron');update();document.querySelector('#toast').style.display='none';document.querySelector('#page').scrollTo(0,0)});await p.waitForTimeout(200);await p.screenshot({path:O+'/la_valg.png'});
// hendelser med valg
const h=await p.evaluate(async()=>{const s=Engine.s,e=[];window.toast=()=>{};s.fold={};setTab('bygg');for(const a of Object.keys(Content.ages)){s.age=a;for(const x of Content.ages[a].buildings)if(!x.terr){s.b[x.id]={n:30,lv:1};s.vis['b_'+x.id]=1}for(const k in s.res)s.res[k]=1e15;build();for(let i=0;i<3;i++)for(const v of [1,2]){s.valEv=a+i;s.buff={};update();const b=document.querySelectorAll('#valbox [data-ve]');if(b.length!==2){e.push(a+i);continue}const k=b[v-1].textContent,r=JSON.stringify(s.res);b[v-1].click();const B=Object.keys(s.buff);if(s.valEv||(!B.length&&r===JSON.stringify(s.res)&&!/eller ingenting/.test(k)))e.push(a+i+v+k)}}return e});
ok(!h.length,'24 hendelser med to svar som virker '+h);
ok(await p.evaluate(()=>{const s=Engine.s,f=b=>{s.buff=b;Engine.emit('contrib',{});return[Engine.rates().knowledge,Engine.rates(true).knowledge]},t=(s.runT||0)+99;s.ev=null;const a=f({}),k=f({v_know:t}),g=f({v_glow:t}),h=f({feast:t}),u=f({v_glow:(s.runT||0)-1}),n=(x,y)=>Math.abs(x/a[0]-y)<.01;s.buff={};Engine.emit('contrib',{});window.lagret=[k,g,h].every(x=>x[1]===a[1]);return n(k[0],2)&&n(g[0],1.2)&&n(h[0],1.3)&&n(u[0],1)}),'virkningen stemmer og går ut');
ok(await p.evaluate(()=>lagret),'midlertidige bonuser er ikke med i lagret fart');
await p.evaluate(()=>{const s=Engine.s;s.valEv=null;s.valD=[];s.valT=1;s.age='stone';build();update()});await p.waitForTimeout(1500);
ok(await p.evaluate(()=>/^stone/.test(Engine.s.valEv||'')&&document.querySelectorAll('#valbox [data-ve]').length===2),'hendelsen kommer av seg selv');await p.evaluate(()=>document.querySelector('#page').scrollTo(0,0));await p.screenshot({path:O+'/la_hend.png'});
ok(await p.evaluate(()=>{doReset('plains');return !Engine.s.valEv&&!document.querySelector('#valbox [data-ve]')}),'hendelsen følger ikke med til neste runde');
// omstart etter 20 timer borte: Siv, Falk og Stein virker fra start
await p.evaluate(()=>{const s=Engine.s;s.fol=['Siv','Falk','Stein'];s.nodes=[];s.val={6:1};s.b.well={n:30,lv:1};Engine._fxs=null;Engine.save();Engine.save=()=>{};const o=JSON.parse(localStorage.husk_v15);o.t-=20*3600e3;o.res.water=0;localStorage.husk_v15=JSON.stringify(o)});await p.reload();await p.waitForTimeout(400);
const f=await p.evaluate(()=>({k:Engine.fx.res.knowledge,r:Engine.fx.offRate,c:Engine.fx.offCap,t:/blankt skinn/.test(Content.story.br7_2)}));ok(f.k===1.25&&f.r===.1&&f.c===4,'følget virker etter omstart '+JSON.stringify(f));
await p.evaluate(()=>{Engine.save();Engine.save=()=>{};const o=JSON.parse(localStorage.husk_v15);o.t-=20*3600e3;o.res.water=0;localStorage.husk_v15=JSON.stringify(o);localStorage.vf=o.rt.water});await p.reload();await p.waitForTimeout(400);
const q=await p.evaluate(()=>Engine.s.res.water/localStorage.vf/3600);ok(Math.abs(q-7.2)<.05,'fravær regnes med følget: '+q.toFixed(2)+' timer full fart (12 t × 60 %)');
await p.evaluate(()=>{document.querySelector('#reset').onclick();document.querySelector('#rsY').onclick()});
ok(f.t&&await p.evaluate(()=>!Engine.s.val&&!/blankt skinn/.test(Content.story.br7_2)&&!/blankt skinn/.test(Content.bear[6].t[2])),'Slett alt fjerner svarene fra fortellingen');
// oppdrag og Arv ved nullstilling
const qn=await p.evaluate(()=>{const s=Engine.s;s.resets=2;s.arv=1;s.arvTotal=62;s.age='antique';s.done=['monument_stone','tech_fire','monument_bronze','tech_bronze','monument_antique'];return Object.keys(Content.quests).filter(id=>{s.quests=[{id,ok:1}];return![1,2,3].includes(Content.quests[id].d)||!(Engine.arvGain()>0)})});ok(!qn.length,'alle oppdrag gir et gyldig tall for Arv '+qn);
const kn=await p.evaluate(()=>{const s=Engine.s;s.quests=[{id:'e11',ok:1}];s.qv=12;setTab('arv');update();const t=document.querySelector('#goUnder').textContent,g=Engine.arvGain();doReset('plains');return{t,g,a:Engine.s.arv,T:Engine.s.arvTotal}});ok(new RegExp('\\+'+kn.g+' Arv').test(kn.t)&&kn.a===1+kn.g&&kn.T===62+kn.g,'knappen viser tallet, og Arven øker riktig '+JSON.stringify(kn));
ok(await p.evaluate(()=>{const f=Engine.arvGain,a=Engine.s.arv,t=Engine.s.arvTotal;Engine.arvGain=()=>NaN;doReset('plains');Engine.arvGain=f;return Engine.s.arv===a&&Engine.s.arvTotal===t}),'ugyldig gevinst ødelegger ikke Arven');
ok(!er.length,'ingen feil '+er);await b.close();console.log(bad?bad+' feil':'Alt grønt');process.exit(bad?1:0)})().catch(e=>{console.error('STOPP',e.message.slice(0,600));process.exit(1)})
