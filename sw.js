// UTI Plantão: funciona sem internet. Não guarda dados de paciente (esses ficam no localStorage do aparelho).
// A página vem sempre da rede quando há internet (versão nova na hora); o cache é só para abrir sem internet.
const V='uti-plantao-2b1645639f';
const FILES=["./","index.html","manifest.webmanifest","pdf-lib.min.js","sbar-editavel.pdf","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(Promise.race([fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put('index.html',y))}return x}),new Promise((_,rej)=>setTimeout(rej,6000))]).catch(()=>caches.match('index.html',{ignoreSearch:true})));return}
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(x=>x||fetch(r)))});
