/* Affektus Fidelitas: service worker. Jaringan lebih dulu, cache hanya cadangan saat offline/lambat. */
var V='af-v7',STATIC=['./','index.html','logo.png','icon-192.png','icon-512.png','manifest.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(STATIC.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
function netFirst(req,keyReq,ms){
  return new Promise(function(resolve){
    var done=false;
    function fallback(){return caches.match(keyReq,{ignoreSearch:true}).then(function(m){return m||caches.match('index.html')})}
    var timer=setTimeout(function(){if(done)return;fallback().then(function(m){if(m&&!done){done=true;resolve(m)}})},ms);
    fetch(req).then(function(r){
      if(done){if(r&&r.ok){var c0=r.clone();caches.open(V).then(function(c){c.put(keyReq,c0)})}return}
      clearTimeout(timer);done=true;
      if(r&&r.ok){var c1=r.clone();caches.open(V).then(function(c){c.put(keyReq,c1)})}
      resolve(r);
    }).catch(function(){clearTimeout(timer);if(done)return;fallback().then(function(m){done=true;resolve(m||Response.error())})});
  });
}
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin===self.location.origin){
    var key=new Request(u.origin+u.pathname);
    e.respondWith(netFirst(new Request(r.url,{cache:'no-store'}),r.mode==='navigate'?new Request('index.html'):key,6000));return;
  }
  if(u.hostname==='api.github.com'&&/\/contents\/data\.json$/.test(u.pathname)&&!r.headers.get('Authorization')){
    e.respondWith(netFirst(new Request(r.url,{headers:r.headers,cache:'no-store'}),new Request(u.origin+u.pathname),6000));return;
  }
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open(V).then(function(c){return c.match(r).then(function(m){
      var f=fetch(r).then(function(n){if(n&&(n.ok||n.type==='opaque'))c.put(r,n.clone());return n}).catch(function(){return m});
      return m||f})}));
  }
});
