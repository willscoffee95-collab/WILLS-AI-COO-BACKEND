/* Simpan berkas aplikasi supaya kebukanya cepat. Laporan tidak pernah lewat sini. */
const V='wills-office-%%VERSI%%',ISI=%%ISI%%;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ISI.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('wills-office-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate'||u.pathname.endsWith('/js/alamat.js')||u.pathname.includes('/data/')){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const s=r.clone();caches.open(V).then(c=>c.put(e.request.mode==='navigate'?'./':e.request,s))}return r}).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request)));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
