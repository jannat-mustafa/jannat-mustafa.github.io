/* جنة مصطفى — تحميل التلاوة مرة واحدة للعمل بلا نت
   ينزّل ملفات التلاوة (العفاسي) لكل السور المستخدمة في التطبيق (١–٣٦ و١٠٣–١١٤)
   ويخزّنها في ذاكرة التخزين المؤقت تحت نفس روابط المصدر التي يطلبها التطبيق فعلًا
   (everyayah.com/...)، فلا يحتاج app.js ولا g13 أي تعديل — عامل الخدمة يقدّمها بلا نت.
   استئناف + تحقق بالحجم وsha256 + حالة ملفات ناقصة لا تُحسب نجاحًا. */
window.JM_DL=(function(){
var KEY='jm.dl.v2',HKEY='jm.dl.sha2',RTC='jm-rt-v1',
    DEF_BASE='https://everyayah.com/data/Alafasy_128kbps/',
    MANIFEST='audio/recit-manifest.json',CONC=4;
function pad(n){return String(n).padStart(3,'0')}
function key(s,a){return pad(s)+pad(a)}
function fileURL(s,a){return base()+key(s,a)+'.mp3'}
function base(){try{return localStorage.getItem('jm.dl.base')||DEF_BASE}catch(e){return DEF_BASE}}
function surahFilter(){try{var v=localStorage.getItem('jm.dl.surahs');if(!v)return null;return v.split(',').map(Number)}catch(e){return null}}
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function save(st){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function loadHashes(){try{return JSON.parse(localStorage.getItem(HKEY))||{}}catch(e){return{}}}
function saveHashes(h){try{localStorage.setItem(HKEY,JSON.stringify(h))}catch(e){}}
var manifest=null,running=false,paused=false,runState=null,listeners=[];
function emit(){var s=status();listeners.forEach(function(f){try{f(s)}catch(e){}})}
function onProgress(f){listeners.push(f)}
function fetchManifest(){
 if(manifest)return Promise.resolve(manifest);
 return fetch(MANIFEST).then(function(r){return r.json()}).then(function(m){
  var f=surahFilter();
  if(f)m=m.filter(function(x){return f.indexOf(x[0])>=0});
  manifest=m;return m});
}
async function sha256(buf){
 var h=await crypto.subtle.digest('SHA-256',buf);
 return Array.from(new Uint8Array(h)).map(function(b){return b.toString(16).padStart(2,'0')}).join('');
}
async function oneFile(entry){
 var s=entry[0],a=entry[1],sz=entry[2],k=key(s,a),u=fileURL(s,a);
 var c=await caches.open(RTC);
 var hit=await c.match(u);
 if(hit){
  var buf0=await hit.arrayBuffer();
  if(buf0.byteLength===sz)return {k:k,skip:true};
 }
 var r=await fetch(u,{mode:'cors'});
 if(!r.ok)return {k:k,missing:true,http:r.status};
 var buf=await r.arrayBuffer();
 if(buf.byteLength!==sz)return {k:k,missing:true,http:200,badSize:buf.byteLength};
 var hex=await sha256(buf);
 var hs=loadHashes();hs[k]=hex;saveHashes(hs);
 await c.put(u,new Response(buf,{headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes'}}));
 return {k:k,ok:true,bytes:buf.byteLength};
}
function status(){
 var st=runState||load();
 var total=manifest?manifest.length:(st.total||0);
 var totalBytes=manifest?manifest.reduce(function(x,e){return x+e[2]},0):(st.totalBytes||0);
 var done=st.done?Object.keys(st.done).length:0;
 var doneBytes=0;if(st.done&&manifest)manifest.forEach(function(e){if(st.done[key(e[0],e[1])])doneBytes+=e[2]});
 var missing=st.missing?Object.keys(st.missing).length:0;
 return {total:total,totalBytes:totalBytes,done:done,doneBytes:doneBytes,missing:missing,
  running:running,paused:paused,finished:!!st.finished,
  complete:total>0&&done===total&&missing===0,
  cur:st.cur||null};
}
async function start(){
 if(running)return;
 running=true;paused=false;
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(function(){})}catch(e){}
 var m=await fetchManifest();
 var st=load();st.done=st.done||{};st.missing=st.missing||{};st.total=m.length;
 st.totalBytes=m.reduce(function(x,e){return x+e[2]},0);save(st);
 runState=st;emit();
 var queue=m.filter(function(e){return !st.done[key(e[0],e[1])]&&!st.missing[key(e[0],e[1])]});
 var i=0;
 async function worker(){
  while(i<queue.length&&!paused){
   var e=queue[i++];
   try{
    var r=await oneFile(e);
    if(r.missing){st.missing[r.k]={http:r.http,badSize:r.badSize||0}}
    else{st.done[r.k]=1;delete st.missing[r.k]}
   }catch(err){
    st.missing[key(e[0],e[1])]={http:0,net:1};
   }
   st.cur=key(e[0],e[1]);save(st);emit();
  }
 }
 var ws=[];for(var w=0;w<CONC;w++)ws.push(worker());
 await Promise.all(ws);
 running=false;
 if(!paused&&i>=queue.length){st.finished=Date.now();save(st)}
 runState=null;emit();
}
function pause(){paused=true;emit()}
async function retryMissing(){
 var st=load();st.missing={};st.finished=null;save(st);start();
}
async function resetAll(){
 var c=await caches.open(RTC);
 var ks=await c.keys();
 await Promise.all(ks.filter(function(r){return /everyayah\.com\/data\//.test(new URL(r.url).href)||/\/audio\/quran\//.test(new URL(r.url).pathname)}).map(function(r){return c.delete(r)}));
 localStorage.removeItem(KEY);localStorage.removeItem(HKEY);emit();
}
async function verify(onOne){
 /* فحص: يعيد حساب sha256 لكل ملف مخزّن ويقارنه بسجلّ التنزيل */
 var m=await fetchManifest();var st=load();var hs=loadHashes();
 var bad=[],checked=0;
 for(var j=0;j<m.length;j++){
  var e=m[j],k=key(e[0],e[1]);
  if(!st.done||!st.done[k])continue;
  var c=await caches.open(RTC);
  var hit=await c.match(fileURL(e[0],e[1]));
  if(!hit){bad.push(k);continue}
  var buf=await hit.arrayBuffer();
  if(buf.byteLength!==e[2]){bad.push(k);continue}
  if(hs[k]){var hex=await sha256(buf);if(hex!==hs[k]){bad.push(k);continue}}
  checked++;if(onOne)onOne(checked);
 }
 return {checked:checked,bad:bad};
}
return {start:start,pause:pause,status:status,onProgress:onProgress,retryMissing:retryMissing,resetAll:resetAll,verify:verify,
 estimate:function(){return navigator.storage&&navigator.storage.estimate?navigator.storage.estimate():Promise.resolve(null)}};
})();
