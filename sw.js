const C='dinero-1',F=['./','index.html','sora.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const netz=r=>fetch(r).then(a=>{if(a.ok&&!a.redirected){const k=a.clone();caches.open(C).then(c=>c.put(r.mode==='navigate'?'./':r,k))}return a});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')e.respondWith(caches.match('./').then(k=>k?Promise.race([netz(r).then(a=>a.ok?a:k),new Promise(f=>setTimeout(()=>f(k),2000))]).catch(()=>k):netz(r)));
 else e.respondWith(caches.match(r).then(k=>k||netz(r)))});
