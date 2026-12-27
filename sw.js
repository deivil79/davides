const name='malatao-v2.0.1'
const root=self.registration.scope
const page=root+'index.html',kit=root+'kit.html'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(name)
 await c.addAll([page,kit].map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const id of await caches.keys())if(id!==name&&id.startsWith('malatao-v'))await caches.delete(id)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const url=e.request.url.split('?')[0]
 if(e.request.mode==='navigate'&&[page,root,kit].includes(url))
 e.respondWith(caches.open(name).then(c=>c.match(url===kit?kit:page)).then(r=>r||fetch(e.request)))
})
