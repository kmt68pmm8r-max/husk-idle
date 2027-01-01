// Nett først (så nye versjoner kommer med en gang), lagret kopi når nettet mangler eller er tregt.
const C='husk-app-2', F=['./','manifest.webmanifest','icons/180.png','icons/192.png','icons/512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('husk-app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json')) return;
  const nav=e.request.mode==='navigate'; if(nav&&!/\/(index\.html)?$/.test(u.pathname)) return;
  const key=nav?'./':e.request;
  e.respondWith((async()=>{ const c=await caches.open(C), old=await c.match(key);
    const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{ if(r.ok) await c.put(key,r.clone()); return r; });
    if(!old) return net; e.waitUntil(net.catch(()=>{}));
    return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(r=>setTimeout(()=>r(old),4000))]); })()); });
