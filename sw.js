const C="expense-v5";
const FILES=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  // Never cache Google sign-in or Gmail data.
  if(/googleapis\.com\/gmail|accounts\.google\.com|oauth2/.test(u.href))return;
  const same=u.origin===location.origin;
  const req=same&&u.pathname.endsWith("/index.html")&&u.search?new Request(u.origin+u.pathname):e.request;
  e.respondWith(fetch(e.request).then(r=>{
    const cp=r.clone();
    if(r.ok&&(same||/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.href)))caches.open(C).then(c=>c.put(req,cp));
    return r;
  }).catch(()=>caches.match(req,{ignoreSearch:true})));
});
