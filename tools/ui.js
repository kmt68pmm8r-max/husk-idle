const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),O=process.argv[2]||'/tmp';let bad=0;const ok=(c,m)=>{console.log((c?'OK   ':'FEIL ')+m);if(!c)bad++;};
const srv=require('http').createServer((q,r)=>{r.setHeader('content-type','text/html; charset=utf-8');r.end(fs.readFileSync(__dirname+'/../index.html'))}).listen(0,'127.0.0.1');let url;
(async()=>{await new Promise(r=>srv.listening?r():srv.on('listening',r));const org='http://127.0.0.1:'+srv.address().port;url=org+'/';const b=await chromium.launch();
async function fresh(init){const c=await b.newContext({viewport:{width:390,height:844},storageState:init?{cookies:[],origins:[{origin:org,localStorage:[{name:'husk_v14',value:JSON.stringify(init)}]}]}:undefined});const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto(url);await p.waitForTimeout(1200);return p;}
const shot=(p,n)=>p.screenshot({path:O+'/'+n+'.png'});const overlap=p=>p.evaluate(()=>{const d=document.querySelector('#dock');return ['toast','qtyb','guide'].every(i=>d.contains(document.getElementById(i)))&&[...document.querySelectorAll('.hk-hint')].every(h=>d.contains(h))});
await Promise.all([(async()=>{ // ny spiller, ekte klikk
 const p=await fresh();await shot(p,'n1');ok(await p.locator('#guide').innerText().then(t=>/Samlerplass/.test(t)),'veiviser starter med Samlerplass');
 ok(!(await p.locator('.goalbox').first().isVisible()),'monument skjult i starten');
 await p.click('[data-b=gather] .buy');await p.waitForTimeout(400);ok(await p.evaluate(()=>Engine.own('gather').n===1),'første kjøp virker');
 for(let i=0;i<30;i++)await p.click('#click');await p.waitForTimeout(500);ok(/Vannhull/.test(await p.locator('#guide').innerText()),'veiviser går videre til Vannhull');
 await p.evaluate(()=>{Engine.s.res.berries=400;Engine.s.b={gather:{n:3,lv:0},well:{n:2,lv:0},wood:{n:2,lv:0}};update()});await p.waitForTimeout(2500);
 ok(await p.locator('.goalbox').first().isVisible(),'monument vises etter seks bygg');ok(await overlap(p),'meldinger ligger i eget felt');await shot(p,'n2');
 const h=p.locator('.hk-hint button');ok(await h.count()===1,'ett hint om gangen');if(await h.count())await h.click();await p.click('#guide');await p.waitForTimeout(900);await shot(p,'n3');ok(!p.errs.length,'ingen feil '+p.errs);
 await p.evaluate(()=>{Engine.s.stg.monument_stone=1;update()});ok(await p.evaluate(()=>!/st[012]/.test(document.body.className)),'alt åpent etter første trinn');
 await p.locator('#gear').click();await p.waitForTimeout(300);await shot(p,'n4');
})(),(async()=>{ // gammel lagring fra v0.14
 const p=await fresh(({v:1,t:Date.now()-7200e3,age:'medieval',terrain:'river',res:{berries:5e6,wood:4e6,stone:3e6,metal:1e6},b:{gather:{n:80,lv:4},wood:{n:60,lv:2},quarry:{n:50,lv:2}},done:['monument_stone','tech_fire','monument_bronze','tech_bronze','monument_antique','tech_antique'],clicks:9,seen:[],vis:{},arv:12,arvTotal:40,resets:4,nodes:['p0'],stg:{monument2_medieval:2},dv:2,hints:{mon:1}}));
 ok(await p.evaluate(()=>Engine.s.age==='medieval'&&Engine.s.arv===12&&Engine.s.stg.monument2_medieval===2&&Engine.s.resets===4),'v0.14-lagring beholdes');await shot(p,'o1');
 await p.evaluate(()=>Engine.save());await p.reload();await p.waitForTimeout(800);ok(await p.evaluate(()=>Engine.s.age==='medieval'&&!!localStorage.getItem('husk_v15')),'lagres og lastes på nytt');
 await p.evaluate(()=>doReset('plains'));await p.waitForTimeout(500);ok(await p.evaluate(()=>Engine.s.resets===5&&startStep()===3&&document.querySelector('#guide').innerText.length>5),'nullstilling virker, og systemene er åpne');ok(await p.evaluate(()=>fmt(1e24)==='1,00Sp'),'store tall');ok(!p.errs.length,'ingen feil '+p.errs);
 for(const w of [320,1280]){await p.setViewportSize({width:w,height:750});await p.waitForTimeout(400);ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'ingen sideveis rulling '+w);await shot(p,'w'+w);}
})()]);await b.close();console.log(bad?bad+' feil':'Alt grønt');process.exit(bad?1:0)})()
