const V='rafiq-v1';
const FILES=['./','./index.html','./quran.json','./manifest.webmanifest','./icon-192.png','./icon-512.png','amiri-arabic-400-normal.woff2','amiri-arabic-700-normal.woff2','cairo-arabic-400-normal.woff2','cairo-arabic-600-normal.woff2','cairo-arabic-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
