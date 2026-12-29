const C='boutique-v2',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maskable.png'];
const put=async(c,u)=>{const r=await fetch(u,{cache:'reload'});if(!r.ok)throw Error(u);await c.put(u,r.redirected?new Response(await r.blob(),{headers:r.headers}):r)};
oninstall=e=>e.waitUntil(caches.open(C).then(async c=>{await put(c,'./');await Promise.all(F.slice(1).map(u=>put(c,u).catch(()=>{})));await skipWaiting()}));
onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('boutique')).map(x=>caches.delete(x)))).then(()=>clients.claim()));
onfetch=e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))};
onnotificationclick=e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():clients.openWindow('./')))};