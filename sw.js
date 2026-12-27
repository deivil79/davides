const name='malatao-v1'
const page=new URL('index.html',self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.add(page)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate' && [page,self.registration.scope].includes(e.request.url.split('?')[0]))
 e.respondWith(fetch(e.request).catch(()=>caches.open(name).then(c=>c.match(page))))
})
