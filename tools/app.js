// Tester appen: uten nett, sikkerhetskopier, skadet lagring, eksport/import, ny versjon
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),R=__dirname+'/../',O=process.argv[2]||'/tmp';let bad=0,ver=null,v;const ok=(c,m)=>{console.log((c?'OK   ':'FEIL ')+m);if(!c)bad++;};
const M={html:'text/html; charset=utf-8',js:'text/javascript',json:'application/json',png:'image/png',webmanifest:'application/manifest+json'};
const srv=http.createServer((q,r)=>{let f=q.url.split('?')[0].replace(/^\/husk\//,'')||'index.html';if(f==='version.json'&&ver)return r.end(JSON.stringify({v:ver}));try{const d=fs.readFileSync(R+f);r.setHeader('content-type',M[f.split('.').pop()]||'text/plain');r.end(d);}catch(e){r.statusCode=404;r.end();}});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+srv.address().port+'/husk/';const b=await chromium.launch(),c=await b.newContext({viewport:{width:390,height:844},acceptDownloads:true}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto(url);await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(600);
v=await p.evaluate(()=>Content.versions[0].v);ok(JSON.parse(fs.readFileSync(R+'version.json')).v===v,'version.json stemmer med spillet ('+v+')');
const m=await p.evaluate(async()=>{const j=await(await fetch('manifest.webmanifest')).json();return{d:j.display,i:(await Promise.all(j.icons.map(x=>fetch(x.src)))).every(r=>r.ok),a:(await fetch(document.querySelector('[rel=apple-touch-icon]').href)).ok}});ok(m.d==='standalone'&&m.i&&m.a,'manifest og ikoner');
await p.evaluate(()=>{Engine.s.b={gather:{n:12,lv:1}};Engine.s.arv=33;Engine.save();Engine.backup('h',true)});
await c.setOffline(true);await new Promise(r=>{srv.closeAllConnections();srv.close(r)});await p.reload();ok(await p.evaluate(()=>Engine.s.arv===33&&Engine.own('gather').n===12),'starter uten nett og beholder spillet');
await new Promise(r=>srv.listen(+new URL(url).port,'127.0.0.1',r));await c.setOffline(false);
// skadet lagring
await p.evaluate(()=>{Engine.save=()=>true;localStorage.setItem(Engine.KEY,'{"res":{"ber')});await p.reload();await p.waitForTimeout(500);ok(await p.evaluate(()=>Engine.s.arv===33&&!!Engine.rescued),'skadet lagring hentes fra kopi');
// eksport og import
await p.click('#gear');const [d]=await Promise.all([p.waitForEvent('download'),p.click('#export')]);const f=O+'/eksport.json';await d.saveAs(f);ok(JSON.parse(fs.readFileSync(f)).s.arv===33,'eksport gir en gyldig fil: '+d.suggestedFilename());
await p.evaluate(()=>{Engine.s.arv=1;});const [fc]=await Promise.all([p.waitForEvent('filechooser'),p.click('#import')]);await fc.setFiles(f);await p.click('#ic');ok(await p.evaluate(()=>Engine.s.arv===33),'import virker');
// slett og angre
await p.evaluate(()=>document.querySelector('#sysmenu').classList.add('on'));await p.click('#reset');await p.click('#rsY');ok(await p.evaluate(()=>Engine.s.arv===0),'slett virker');
await p.evaluate(()=>document.querySelector('#sysmenu').classList.add('on'));await p.getByRole('button',{name:'Sikkerhetskopier'}).click();await p.waitForTimeout(300);await p.screenshot({path:O+'/bak.png'});ok(await p.evaluate(()=>[...document.querySelectorAll('.hk-hint')].every(h=>!h.offsetParent)),'hint skjules bak menyer');const h=p.locator('[data-bak]').first();await h.click();await Promise.all([p.waitForNavigation(),h.click()]);await p.waitForTimeout(500);ok(await p.evaluate(()=>Engine.s.arv===33),'slettet spill kan hentes tilbake');
ver='9.9';await p.reload();await p.waitForTimeout(900);ok(await p.locator('#newv').isVisible(),'sier fra om ny versjon');await p.screenshot({path:O+'/newv.png'});ok(!er.length,'ingen feil '+er);
const q=await(await b.newContext()).newPage(),e2=[];q.on('pageerror',e=>e2.push(e.message));await q.goto('file://'+R+'index.html');await q.waitForTimeout(500);ok(!e2.length&&await q.evaluate(()=>Engine.s.age==='stone'),'virker fortsatt som enkeltfil');
await b.close();srv.close();srv.closeAllConnections();console.log(bad?bad+' feil':'Alt grønt');process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)})
