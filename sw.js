const C='tavern-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 // the AI libraries store model files themselves; do not keep a second copy
 if(/huggingface\.co$|hf\.co$/.test(new URL(r.url).hostname))return;
 const save=res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res};
 // own files: newest first, cached copy when offline. Model files: cached first.
 if(new URL(r.url).origin===location.origin)e.respondWith(fetch(r,{cache:'no-cache'}).then(save).catch(()=>caches.match(r)));
 else e.respondWith(caches.match(r).then(h=>h||fetch(r).then(save)));
});
