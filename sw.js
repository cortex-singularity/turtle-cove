const prefix='turtle-cove-v1:'+self.registration.scope+':'
const version=prefix+'bf95bbb710c840b'
const assets=["app.webmanifest","assets/fraunces-latin-ext-wght-normal-BEz0SrGU.woff2","assets/fraunces-latin-wght-normal-rT_7SC_4.woff2","assets/fraunces-vietnamese-wght-normal-C9DpIQ5T.woff2","assets/index-BC_r7CiX.css","assets/index-LGIOqqof.js","assets/outfit-latin-ext-wght-normal-DdQaqQDo.woff2","assets/outfit-latin-wght-normal-Bc-8i84L.woff2","index.html","third-party-notices.txt","turtle-192.png","turtle-512.png","turtle.svg"]
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==version)
    .map(key=>caches.delete(key)))).then(()=>self.clients.claim()))
})
self.addEventListener('fetch',event=>{
  const {request}=event
  if(request.method!=='GET'||!request.url.startsWith(self.registration.scope))return
  const path=request.url.slice(self.registration.scope.length).split('?')[0]
  const asset=path===''?'index.html':path
  if(!assets.includes(asset))return
  event.respondWith(caches.open(version).then(cache=>cache.match(asset)).then(found=>found||fetch(request)))
})
