// node tools/tempo.js fil.html [besøk i sek, 0=aktiv] [antall tidsaldre] [runder] [1=kjøp også bygg med egen rolle]
const {chromium}=require('playwright'),path=require('path');const [,,f,v='0',nA='9',R='1',ro='0']=process.argv;
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));await p.goto('file://'+path.resolve(f));await p.waitForTimeout(300);await p.addScriptTag({path:__dirname+'/sim.js'});await p.evaluate(r=>{window.__roles=r},+ro);
const T=[21,35,60,120,258,449,1202,1855,2773];
for(let r=1;r<=+R;r++){let sum=0;for(let i=0;i<+nA;i++){const x=await p.evaluate(o=>SIM.age(o),{visit:+v,target:T[i]/r});sum+=x.min;console.log('R'+r,x.from.padEnd(12),x.min.toFixed(0).padStart(5)+' min  ['+x.marks.join(' ')+'] trinnpause '+x.gap.toFixed(0)+'m kjøp '+x.n);}
 const g=await p.evaluate(()=>{const g=Engine.arvGain();doReset(Engine.s.terrain);SIM.spendArv();return g});console.log('R'+r+' sum '+(sum/60).toFixed(1)+' t, Arv +'+g);}
await b.close()})()
