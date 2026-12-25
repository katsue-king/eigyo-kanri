/* 管理者ホームの入り口：しまってある入り口をすぐ出し、裏で新しい物を取って次に使う。数字・鍵・印は、ここには残さない */
var N='bucho-1',F=['./','icon-bucho-192.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(N).then(function(c){return c.addAll(F);}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('bucho-')===0&&x!==N;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);if(u.origin!==location.origin||e.request.mode!=='navigate')return;
  function toru(){return fetch('./',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;var c=r.clone();return caches.open(N).then(function(x){return x.put('./',c);}).then(function(){return r;});});}
  var aru=caches.open(N).then(function(c){return c.match('./');});
  e.respondWith(aru.then(function(r){return r||toru();}));
  e.waitUntil(aru.then(function(r){if(r)return new Promise(function(k){setTimeout(k,2000);}).then(toru).catch(function(){});}));
});
