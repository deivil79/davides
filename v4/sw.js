const id='landerillo-313',root=self.registration.scope,page=root+'index.html'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const store=await caches.open(id)
 await store.add(new Request(page,{cache:'reload'}))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(let k of await caches.keys())if(k.startsWith('landerillo-')&&k!==id)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate'&&[root,page].includes(e.request.url.split('?')[0]))e.respondWith(caches.open(id).then(c=>c.match(page)).then(r=>r||fetch(e.request)))
})