/* جنة مصطفى — service worker: offline-first for same-origin assets */
(function(){
var SH='jm-sh-v19',RT='jm-rt-v1';
var SHELL=['./','index.html','app.html','mushaf.html','stories.html','quiz.html','course.html','taqyim.html','tafsir.html','soon.html',
'app.css','app.js','pm.js','parent.js','p1.js','adhkar.js','pages.js','icons.js','mushaf.js','photo.js',
'azhar.html','haraka.html','deen.html','aqly.html','najm.html','azhar-data.js','offline.html','offline.js','audio/recit-manifest.json','books.html','books-data.js','stories-data.js','courses/aql.json','games/jm-game.js','games/g11.html','games/g12.html','games/g13.html','games/g14.html','games/g15.html','games/g16.html','games/g17.html','games/g18.html','games/g19.html','games/g20.html','games/g21.html','games/g22.html','games/g23.html','games/g24.html','games/g25.html','games/g26.html','games/g27.html','scene.html','scene25.html','scene25.js','scene25_fallback.html','scene3d.html','scene3d.js','scene_video.html','scenevideo.js',
'AmiriQuran.woff2','AmiriQuran.woff','UthmanicHafs.woff2','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-192.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon-32.png','icons/favicon-48.png'];

self.addEventListener('install',function(e){
 e.waitUntil(caches.open(SH).then(function(c){return c.addAll(SHELL).catch(function(){})}).then(function(){return self.skipWaiting()}));
});
// one-time targeted purge of stale English audio / lesson timings from the runtime cache (Quran/tafsir audio untouched)
function purgeEn2(){
 return caches.open(RT).then(function(c){
  var flag=new Request(location.origin+'/__jm_purged_en2_1');
  return c.match(flag).then(function(done){
   if(done)return;
   return c.keys().then(function(ks){
    return Promise.all(ks.filter(function(r){var p=new URL(r.url).pathname;return /\/audio\/en2v?\//.test(p)||/\/video\/lessons\.json$/.test(p)}).map(function(r){return c.delete(r)}));
   }).then(function(){return c.put(flag,new Response('1'))});
  });
 }).catch(function(){});
}
// one-time targeted purge of stale games/jm-game.js from the runtime cache (review-gate update)
function purgeJmg(){
 return caches.open(RT).then(function(c){
  var flag=new Request(location.origin+'/__jm_purged_jmg_1');
  return c.match(flag).then(function(done){
   if(done)return;
   return c.keys().then(function(ks){
    return Promise.all(ks.filter(function(r){return /\/games\/jm-game\.js$/.test(new URL(r.url).pathname)}).map(function(r){return c.delete(r)}));
   }).then(function(){return c.put(flag,new Response('1'))});
  });
 }).catch(function(){});
}
self.addEventListener('activate',function(e){
 e.waitUntil(Promise.all([caches.keys().then(function(ks){return Promise.all(ks.map(function(k){if(k!==SH&&k!==RT)return caches.delete(k)}))}),purgeEn2(),purgeJmg()]).then(function(){return self.clients.claim()}));
});

function rangeResponse(req,res){
 return res.arrayBuffer().then(function(buf){
  var rh=req.headers.get('range')||'',m=/bytes=(\d*)-(\d*)/.exec(rh),len=buf.byteLength;
  if(!m)return new Response(buf,{status:200,headers:{'Content-Type':res.headers.get('Content-Type')||'application/octet-stream','Accept-Ranges':'bytes'}});
  var s0=m[1]?+m[1]:0,e0=m[2]?Math.min(+m[2],len-1):len-1;
  if(m[1]===''&&m[2]){s0=Math.max(0,len-(+m[2]));e0=len-1}
  if(s0>e0||s0>=len)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+len}});
  return new Response(buf.slice(s0,e0+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||'application/octet-stream','Content-Range':'bytes '+s0+'-'+e0+'/'+len,'Accept-Ranges':'bytes','Content-Length':String(e0-s0+1)}});
 });
}

self.addEventListener('fetch',function(e){
 var req=e.request;
 if(req.method!=='GET')return;
 var u;try{u=new URL(req.url)}catch(_){return}
 // same-origin, plus recitation (everyayah) and tafsir (islamhouse) audio: cache for offline
 if(u.origin!==location.origin&&u.hostname!=='everyayah.com'&&u.hostname!=='d1.islamhouse.com')return;
 e.respondWith((async function(){
  var c=await caches.open(RT);
  if(req.headers.has('range')){
   var hit=await c.match(req.url);
   if(!hit){
    try{var full=await fetch(new Request(req.url,{headers:{}}));if(full.ok){await c.put(req.url,full.clone());hit=full}}catch(_){return new Response(null,{status:504})}
   }
   return rangeResponse(req,hit);
  }
  var m0=await c.match(req,{ignoreSearch:false})||await caches.match(req);
  if(m0)return m0;
  try{
   var net=await fetch(req);
   if(net&&net.ok&&(u.protocol==='http:'||u.protocol==='https:')){c.put(req,net.clone())}
   return net;
  }catch(_){
   if(req.mode==='navigate'){var f=await caches.match('app.html');if(f)return f}
   return new Response('offline',{status:504,statusText:'Offline'});
  }
 })());
});
})();
