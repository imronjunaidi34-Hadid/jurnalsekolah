var C="jurnal-v2";
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","index.html","config.js","manifest.json","icon-192.png"]).catch(function(){});}).then(function(){return self.skipWaiting();}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
self.addEventListener("fetch",function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||/supabase\.co$/.test(u.hostname)||u.protocol.indexOf("http")!==0)return;
  e.respondWith(fetch(r).then(function(res){
    if(res&&(res.ok||res.type==="opaque")){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp);});}
    return res;
  }).catch(function(){
    return caches.match(r).then(function(m){return m||(r.mode==="navigate"?caches.match("index.html"):Response.error());});
  }));
});
