// Finner to prisfaktorer per tidsalder (g=monument/gjennombrudd, b=bygg/nivå): aktiv spiller treffer T minutter, og første trinn kommer etter ca. F av tiden.
const {chromium}=require('playwright'),path=require('path');const [,,f]=process.argv;
const T=[21,35,60,120,258,449,1202,1855,2773],F=[.38,.31,.19,.13,.13,.2,.13,.13,.13],A=['stone','bronze','antique','medieval','renaissance','industry','modern','space','still'];
const W=[.03,.07,.15,.28,.47];
(async()=>{const b=await chromium.launch();const P=await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage();await p.goto('file://'+path.resolve(f));await p.waitForTimeout(400);await p.addScriptTag({path:__dirname+'/sim.js'});
 await p.evaluate(W=>{for(const g of Object.values(Content.goals))if(g.stages)g.stages.forEach((s,i)=>s.w=W[i]);
  window.setF=(a,g,b)=>{const A=Content.ages[a],O=window.O=window.O||{};if(!O[a])O[a]={g:A.goals.map(x=>({...x.cost})),b:A.buildings.map(x=>[{...x.cost},{...x.upg}])};A.goals.forEach((x,i)=>{for(const k in x.cost)x.cost[k]=O[a].g[i][k]*g});A.buildings.forEach((x,i)=>{for(const k in x.cost)x.cost[k]=O[a].b[i][0][k]*b;for(const k in x.upg)x.upg[k]=O[a].b[i][1][k]*b});};},W);return p;}));
let snap=await P[0].evaluate(()=>JSON.stringify(Engine.s));const out={};
for(let i=0;i<9;i++){const a=A[i],t=T[i],seen=[];const fixB=i===0;
 const run=(p,x)=>(x[1]=Math.max(-1,Math.min(.7,x[1])),p).evaluate(([a,snap,x,t])=>{Engine.s=JSON.parse(snap);Engine._fxs=null;setF(a,10**x[0],10**x[1]);const r=SIM.age({target:t,res:600,cap:t*60*4});return{...r,end:JSON.stringify(Engine.s)}},[a,snap,x,t]).then(r=>{const f1=+((r.marks[0]||':9999').split(':')[1]);const y=[Math.log10(r.min/t),Math.log10(Math.max(f1,.5)/(t*F[i]))];const o={x,y,e:Math.abs(y[0])*1.5+(fixB?0:Math.max(0,Math.abs(y[1])-.05)),r};seen.push(o);return o;});
 let c=[i===0?-1:-.5,fixB?0:-.7],d=.5;
 for(let n=0;n<4;n++){const cand=fixB?[c,[c[0]-d,0],[c[0]+d,0],[c[0]+d/2,0]]:[c,[c[0]+d,c[1]],[c[0],c[1]+d],[c[0]-d,c[1]-d]];const R=await Promise.all(cand.map((x,j)=>run(P[j],x)));seen.sort((p,q)=>p.e-q.e);if(seen[0].e<.03)break;
  const [o,u,v]=R;const j11=(u.y[0]-o.y[0])/(u.x[0]-o.x[0]),j21=(u.y[1]-o.y[1])/(u.x[0]-o.x[0]);const best=seen[0];
  if(fixB){c=[best.x[0]-Math.max(-1,Math.min(1,best.y[0]/(j11||-.3||.3))),0];}
  else{const j12=(v.y[0]-o.y[0])/d,j22=(v.y[1]-o.y[1])/d,D=j11*j22-j12*j21;let dx=[-.5*Math.sign(best.y[0]),-.5*Math.sign(best.y[1])];if(Math.abs(D)>.003)dx=[-(j22*best.y[0]-j12*best.y[1])/D,-(-j21*best.y[0]+j11*best.y[1])/D];c=best.x.map((q,k)=>q+Math.max(-1.2,Math.min(1.2,dx[k])));}
  d*=.6;}
 const B=seen.sort((p,q)=>p.e-q.e)[0];out[a]=B.x.map(z=>+(10**z).toPrecision(3));snap=B.r.end;for(const p of P)await p.evaluate(([a,x])=>setF(a,x[0],x[1]),[a,out[a]]);
 console.log(a.padEnd(11),out[a],B.r.min.toFixed(0)+'/'+t,B.r.marks.join(' '),'gap',B.r.gap.toFixed(0),'kjøp',B.r.n);}
console.log(JSON.stringify(out));await b.close()})()
