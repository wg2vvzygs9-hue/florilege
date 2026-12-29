// Réseau d'abord (mises à jour), cache sinon (hors ligne). Aucun livre ne passe par ici.
const C='florilege-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-180.png','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('florilege-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const font=/\/\/fonts\.g/.test(r.url);if(!font&&!r.url.startsWith(self.registration.scope))return;
  const net=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x});
  e.respondWith(font?caches.match(r).then(x=>x||net()):net().catch(async()=>await caches.match(r)||(r.mode==='navigate'?caches.match('./'):Response.error())));
});
