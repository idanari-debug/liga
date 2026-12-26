const V='liga-11',SHELL=['./','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('liga-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request.mode==='navigate'?'./':e.request,c))}return r}).catch(()=>caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request))))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){}
 e.waitUntil(Promise.all([self.registration.showNotification(d.title||'ליגת הבית',{body:d.body||'',tag:d.tag,renotify:!!d.tag,image:d.image,icon:'icon-192.png',badge:'icon-192.png',dir:'rtl',lang:'he'}),self.clients.matchAll({type:'window'}).then(l=>l.forEach(c=>c.postMessage('push')))]))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>x.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow('./')}))});
