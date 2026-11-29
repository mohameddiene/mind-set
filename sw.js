const CACHE="mindset-shell-v5";
const CORE=[
  "./","./index.html","./styles.css","./app.js","./covers.js",
  "./content/book-1-part1.js","./content/book-1-part2.js","./content/book-1-part3.js",
  "./content/book-2.js","./content/book-3.js","./content/book-4.js","./content/book-5.js","./content/book-6.js",
  "./manifest.webmanifest","./assets/icon-192.png","./assets/icon-512.png",
  "./assets/icon-maskable-512.png","./assets/apple-touch-icon.png","./assets/favicon-32.png"
];
self.addEventListener("install",event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(CORE);
  await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith("mindset-shell-")&&k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const url=new URL(event.request.url);
  if(url.origin!==location.origin||url.pathname.includes("config.js")||url.pathname.includes("admin"))return;
  event.respondWith((async()=>{
    try{
      const response=await fetch(event.request,{cache:"no-store"});
      if(response&&response.ok){
        const cache=await caches.open(CACHE);
        cache.put(event.request,response.clone()).catch(()=>{});
      }
      return response;
    }catch(error){
      const cached=await caches.match(event.request);
      return cached||caches.match("./index.html");
    }
  })());
});
