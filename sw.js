const C="dob-7-v5",F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==self.location.origin)return;
e.respondWith(caches.open(C).then(c=>c.match(q,{ignoreSearch:true}).then(r=>{const f=fetch(q).then(n=>{if(n&&n.ok)c.put(q,n.clone());return n}).catch(()=>null);e.waitUntil(f);return r||f.then(n=>n||(q.mode==="navigate"?c.match("index.html"):Response.error()))})))});
