/* PPEWISE service worker: isi aplikasi tetap bisa dibuka tanpa internet */
const V='ppewise-2.0-57d77f28b7';
const PRE=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "img/acidglove.webp", "img/apron.webp", "img/arcsuit.webp", "img/avglove.webp", "img/boots.webp", "img/chemglove.webp", "img/coldsuit.webp", "img/coverall.webp", "img/cutglove.webp", "img/earmuff.webp", "img/earplug.webp", "img/faceshield.webp", "img/fullface.webp", "img/gasdetector.webp", "img/glasses.webp", "img/goggles.webp", "img/gown.webp", "img/halfmask.webp", "img/harness.webp", "img/harness2.webp", "img/heatsuit.webp", "img/helmet.webp", "img/insglove.webp", "img/leather.webp", "img/n95.webp", "img/nitrile.webp", "img/papr.webp", "img/pfd.webp", "img/rubberboots.webp", "img/scba.webp", "img/surgmask.webp", "img/vest.webp", "img/welder.webp", "img/weldhelmet.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ppewise-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const url=new URL(r.url);
  if(url.origin!==location.origin||url.pathname.endsWith('.mp4'))return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res;}).catch(()=>caches.match('index.html')));return;}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;})));});
