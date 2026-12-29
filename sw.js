const C='merrt-119',LIB='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(['./',LIB].map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,page=r.mode=='navigate';if(r.method!='GET'||!(page||/cdn\.jsdelivr|fonts\.g/.test(r.url)))return;
const net=()=>fetch(r).then(x=>{if(x.ok||x.type=='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x});
const old=()=>caches.match(r,{ignoreSearch:page}).then(m=>m||caches.match('./'));
e.respondWith(page?Promise.race([net(),new Promise((_,no)=>setTimeout(no,3500))]).catch(old):caches.match(r).then(m=>m||net()))});
