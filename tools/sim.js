// Delt simulering som kjøres inne i spillsiden. window.SIM.age({visit}) spiller til neste tidsalder.
window.SIM=(function(){for(let i=1;i<9999;i++){clearInterval(i);clearTimeout(i);}
 window.__bot=1;update=()=>{};build=()=>{};toast=window.toast=()=>{};window.sfx=()=>{};const E=Engine,C=Content;
 let seed=7;Math.random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 const next=()=>C.ages[E.s.age].goals.find(g=>!E.s.done.includes(g.id)&&!(g.requires||[]).some(r=>!E.s.done.includes(r)));
 // mangler monumentet en vare ingen lager, kjøpes bygget som lager den (slik «Neste steg» sier)
 const g2x=()=>{const g=next();if(!g)return false;const c=g.stages?E.stageInfo(g).cost:E.goalCost(g),r=E.rates();for(const k in c)if(c[k]>(E.s.res[k]||0)&&!(r[k]>0)){const b=Object.values(C.buildings).filter(b=>b.prod&&b.prod[k]&&C.ages[b.age].order<=C.ages[E.s.age].order&&(!b.terr||b.terr===E.s.terrain)&&!E.isLocked(b)&&!E.own(b.id).n&&E.canPay(E.bulkCost(b,0,1)))[0];if(b)return E.buy(b.id,1);}return false;};
 // visit=0: aktiv spiller. visit=sek mellom besøk: idle (de første 10 min spilles aktivt)
 function age({visit=0,res=1500,target=60,cap=1e7,active0=600,step=30}={}){const from=E.s.age,t0=E.s.runT||0;let el=0,marks=[],n=0,gap=0,lastEv=0;
  while(el<cap){const s=E.s,early=(s.runT||0)<active0;const dt=visit&&!early?visit:Math.max(1,Math.min(step,target*60/res*Math.min(1,.15+el/(target*60))));
   if(early)for(let i=0;i<2*Math.min(dt,3);i++)E.click();E.tick(dt);el+=dt;const ao=C.ages[s.age].order;
   for(const id in C.buildings){const x=C.buildings[id];if(C.ages[x.age].order<=ao&&(!x.terr||x.terr===s.terrain))s.vis['b_'+id]=1;}
   E.fx.autoSmart=1;
   if(s.age==='still'&&window.slukk)for(const k in C.stars)slukk(k);
   for(let loop=0;loop<(visit?6:1);loop++){const g=next();let did=0;
    if(g){const k=g.stages?E.stageInfo(g).k+1:'T';if(E.complete(g.id)){did=1;marks.push((g.m2?'b':'')+k+':'+Math.round(el/60));gap=Math.max(gap,el-lastEv);lastEv=el;if(g.type==='tech')return{from,min:el/60,marks,n,gap:gap/60};}
     const g2=next(),i=g2.stages?E.stageInfo(g2):null,c=i?i.cost:E.goalCost(g2),r=E.rates();let T=0;for(const k in c)if(c[k]>s.res[k])T=Math.max(T,r[k]>0?(c[k]-s.res[k])/r[k]:1e9);
     if(T<Math.max(45,Math.min(1800,el*.1),visit)&&(!i||i.have>=i.st.gate)){if(did)continue;break;}}
    if(window.__roles)for(const id in C.roles){const b=C.buildings[id];if(C.ages[b.age].order<=ao){const c=E.bulkCost(b,E.own(id).n,1);for(const k in c)c[k]*=2;if(E.canPay(c)){E.buy(id,1);n++;did=1;}}}
    if(g2x()){n++;did=1;}
    for(let i=0;i<(visit?80:6);i++){const id=E.autoPick('buy');if(!id)break;E.buy(id,1);n++;did=1;}
    for(let i=0;i<(visit?10:2);i++){const u=E.autoPick('up');if(!u)break;E.upgrade(u);n++;did=1;}
    if(!did)break;}}
  return{from,min:el/60,marks,n,gap:gap/60,stopp:1};}
 function spendArv(){let ok=true;while(ok){ok=false;const L=C.arvNodes.filter(n=>!E.s.nodes.includes(n.id)&&(!n.req||E.s.nodes.includes(n.req))&&n.mr<=E.s.resets&&n.cost<=E.s.arv&&!['last','wx','auto'].includes(n.br)&&!n.ex).sort((a,b)=>a.cost-b.cost);if(L[0]){E.s.arv-=L[0].cost;E.s.nodes.push(L[0].id);E._fxs=null;ok=true;}}}
 return{age,spendArv};})();
