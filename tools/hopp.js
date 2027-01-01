// node tools/hopp.js fil.html [antall tidsaldre]: midt i hver tidsalder, hvor mange hopp kan du spare til på ti minutter?
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+path.resolve(process.argv[2]||__dirname+'/../index.html'));await p.waitForTimeout(300);await p.addScriptTag({path:__dirname+'/sim.js'});
const T=[21,35,60,120,258,449,1202,1855,2773];
for(const t of T.slice(0,+process.argv[3]||9)){const r=await p.evaluate(t=>{const E=Engine,C=Content,A=E.s.age,o={};SIM.age({target:t,res:700,cap:t*30});const s=E.s,ra=E.rates(),ao=C.ages[A].order;let n=0,lv=0,g=0,al=[],h3=0;
 const tid=c=>Math.max(0,...Object.keys(c).map(k=>c[k]<=(s.res[k]||0)?0:ra[k]>0?(c[k]-s.res[k])/ra[k]:1e99));
 for(const id in C.buildings){const x=C.buildings[id];if(x.role||C.ages[x.age].order>ao||x.terr&&x.terr!==s.terrain||E.isLocked(x))continue;const w=E.own(id),h=E.MILESTONES.find(([a])=>w.n<a),l=(E.LVMS||[]).find(([a])=>w.lv<a);const gm=C.ages[x.age].order<ao;
  for(const c of [h&&E.bulkCost(x,w.n,h[0]-w.n),l&&w.n&&E.upgCost(x,l[0]-w.lv)])if(c&&tid(c)<=1800)h3++;
  if(h&&tid(E.bulkCost(x,w.n,h[0]-w.n))<=600){n++;if(gm)g++}if(l&&w.n&&tid(E.upgCost(x,l[0]-w.lv))<=600){lv++;if(gm)g++}if(!gm)al.push(w.n+'/'+w.lv)}
 const ud=E.grunnmur?E.grunnmur():1;SIM.age({target:t,res:700});return [A,'bygghopp '+n,'nivåhopp '+lv,'innen 30 min '+h3,'herav gamle tidsaldre '+g,'grunnmur ×'+ud.toFixed(2),'bygg/nivå i tidsalderen: '+al.join(' ')].join(' · ')},t);console.log(r);}
await b.close()})()
