// node tools/fin.js fil.html '{"stone":[g,b],...}': finjusterer bare monumentfaktoren (g), fire forslag om gangen, til tiden er innen 4 %
const {chromium}=require('playwright'),path=require('path');const [,,f,x0,nA=9]=process.argv,X=JSON.parse(x0);
const T=[21,35,60,120,258,449,1202,1855,2773],A=['stone','bronze','antique','medieval','renaissance','industry','modern','space','still'];
(async()=>{const b=await chromium.launch();const P=await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage();await p.goto('file://'+path.resolve(f));await p.waitForTimeout(400);await p.addScriptTag({path:__dirname+'/sim.js'});
 await p.evaluate(()=>{window.setF=(a,g,b)=>{const A=Content.ages[a],O=window.O=window.O||{};if(!O[a])O[a]={g:A.goals.map(x=>({...x.cost})),b:A.buildings.map(x=>[{...x.cost},{...x.upg}])};A.goals.forEach((x,i)=>{for(const k in x.cost)x.cost[k]=O[a].g[i][k]*g});A.buildings.forEach((x,i)=>{for(const k in x.cost)x.cost[k]=O[a].b[i][0][k]*b;for(const k in x.upg)x.upg[k]=O[a].b[i][1][k]*b});}});return p;}));
let snap=await P[0].evaluate(()=>JSON.stringify(Engine.s));const out={};
for(let i=0;i<+nA;i++){const a=A[i],t=T[i],B=X[a][1];let lo=null,hi=null,best=null,c=Math.log10(X[a][0]),st=.25;
 for(let n=0;n<4;n++){const c4=n&&lo&&hi?[.2,.4,.6,.8].map(q=>lo.x+(hi.x-lo.x)*q):[-1.5,-.5,.5,1.5].map(q=>c+q*st);
  const R=await Promise.all(c4.map((x,j)=>P[j].evaluate(([a,snap,g,b,t])=>{Engine.s=JSON.parse(snap);Engine._fxs=null;setF(a,g,b);const r=SIM.age({target:t,res:600,cap:t*60*2.5});return{...r,end:JSON.stringify(Engine.s)}},[a,snap,10**x,B,t]).then(r=>({x,r,e:Math.log(r.min/t)}))));
  for(const o of R){if(!best||Math.abs(o.e)<Math.abs(best.e))best=o;if(o.e<0&&(!lo||o.x>lo.x))lo=o;if(o.e>=0&&(!hi||o.x<hi.x))hi=o;}
  if(Math.abs(best.e)<.04)break;if(lo&&!hi)c=lo.x+.5;if(hi&&!lo)c=hi.x-.5;st=.3;}
 out[a]=[+(10**best.x).toPrecision(3),B];snap=best.r.end;for(const p of P)await p.evaluate(([a,x])=>setF(a,x[0],x[1]),[a,out[a]]);
 console.log(a.padEnd(11),out[a],best.r.min.toFixed(0)+'/'+t,best.r.marks.join(' '),'kjøp',best.r.n);}
console.log(JSON.stringify(out));await b.close()})()
