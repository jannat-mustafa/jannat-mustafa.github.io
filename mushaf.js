(function(){
var P=window.JM_PAGES,TJ=window.JM_TJ,TOTAL=604;
var AR='٠١٢٣٤٥٦٧٨٩';function num(n){return String(n).replace(/\d/g,function(d){return AR[+d]})}
var TJC={ghunnah:['#e07a00','غُنَّة: صوت لطيف من الأنف'],idghaam_ghunnah:['#e07a00'],idghaam_shafawi:['#e07a00'],ikhfa:['#7b3fbf','إخفاء: نقول الحرف بهدوء'],ikhfa_shafawi:['#7b3fbf'],iqlab:['#7b3fbf'],idghaam_no_ghunnah:['#2a9d8f','إدغام بلا غُنَّة'],idghaam_mutajanisayn:['#2a9d8f'],idghaam_mutaqaribayn:['#2a9d8f'],qalqalah:['#1b6ec2','قلقلة: الحرف يهتزّ ويرتدّ'],madd_2:['#d62828','مدّ: نطوّل الصوت'],madd_246:['#d62828'],madd_6:['#d62828'],madd_munfasil:['#d62828'],madd_muttasil:['#d62828'],hamzat_wasl:['#999','حروف لا تُنطق'],lam_shamsiyyah:['#999'],silent:['#999']};
var wordIdx=null;
function buildIdx(){wordIdx=new Map();var cnt={};for(var p=1;p<=TOTAL;p++){var pg=P.pages[p];if(!pg)continue;Object.keys(pg).sort(function(a,b){return a-b}).forEach(function(lk){pg[lk].forEach(function(x){if(x[3]===0){var k=x[1]+':'+x[2];wordIdx.set(x,cnt[k]||0);cnt[k]=(cnt[k]||0)+1}})})}}
function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
var tjOn=true;try{tjOn=localStorage.getItem('jm_tj')!=='0'}catch(e){}
function wordNode(x){var t=x[0].replace(/\u06DF/g,'\u06E0');var s=el('span');
 var d=TJ&&tjOn&&!x[3]&&TJ.d[x[1]+':'+x[2]];var ann=d&&d[String(wordIdx.get(x))];
 if(!ann){s.textContent=t;return s}
 var rl={};ann.forEach(function(a){rl[a[0]]=TJ.rules[a[1]]});var orig=x[0],run='',cur='';
 function flush(){if(!run)return;if(cur&&TJC[cur]){var c=el('span',null,run);c.style.color=TJC[cur][0];s.appendChild(c)}else s.appendChild(document.createTextNode(run));run=''}
 for(var i=0;i<orig.length;i++){var r=rl[i]||'';if(r!==cur){flush();cur=r}run+=orig[i]==='\u06DF'?'\u06E0':orig[i]}
 flush();return s}
function buildLines(page){var pg=P.pages[page],first={};
 Object.keys(pg).forEach(function(k){var ws=pg[k];if(ws[0]&&ws[0][2]===1&&!ws[0][3])first[ws[0][1]]=+k});
 var total=page<=2?8:15,spec={};
 Object.keys(first).forEach(function(s){var sn=+s,l=first[s];
  if(sn===1){spec[0]={kind:'banner',surah:1};return}
  if(sn===9){if(!pg[l-1])spec[l-1]={kind:'banner',surah:9};return}
  if(!pg[l-1])spec[l-1]={kind:'bas'};if(!pg[l-2])spec[l-2]={kind:'banner',surah:sn}});
 var lines=[];if(spec[0])lines.push(spec[0]);
 for(var l=1;l<=total;l++){if(pg[l])lines.push({kind:'text',words:pg[l]});else if(spec[l])lines.push(spec[l])}
 return lines}
var BAS='بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
var cur=1;try{cur=Math.min(TOTAL,Math.max(1,+localStorage.getItem('jm_rp')||1))}catch(e){}
var box=document.getElementById('page');
function surahsOn(page){var s=[];Object.keys(P.pages[page]).forEach(function(k){P.pages[page][k].forEach(function(w){if(s.indexOf(w[1])<0)s.push(w[1])})});return s}
function render(){
 try{localStorage.setItem('jm_rp',cur)}catch(e){}
 document.getElementById('pn').value=cur;
 var lines=buildLines(cur),ss=surahsOn(cur);
 box.innerHTML='';var pageEl=el('div','jm-page');
 var ph=el('div','jm-ph');ph.appendChild(el('span',null,P.banner[ss[ss.length-1]]||''));ph.appendChild(el('span',null,'الجزء '+num(P.juz[cur]||'')));pageEl.appendChild(ph);
 var pl=el('div','jm-pl');pl.style.fontSize='20px';pageEl.appendChild(pl);
 var nxt=P.pages[cur+1],nextFirst=-1;if(nxt){var k0=Object.keys(nxt).map(Number).sort(function(a,b){return a-b})[0];nextFirst=nxt[k0][0][1]}
 var maxChars=0;lines.forEach(function(l){if(l.kind==='text'){var c=l.words.reduce(function(a,w){return a+w[0].length},0);if(c>maxChars)maxChars=c}});
 lines.forEach(function(ln,i){
  if(ln.kind==='banner'){var b=el('div','jm-ban');b.appendChild(el('span',null,P.banner[ln.surah]||''));pl.appendChild(b);return}
  if(ln.kind==='bas'){var d=el('div','jm-ln jm-center');d.dataset.full='0';d.appendChild(el('span',null,BAS));pl.appendChild(d);return}
  var ws=ln.words,chars=ws.reduce(function(a,w){return a+w[0].length},0),nx=lines[i+1],lw=ws[ws.length-1];
  var ends=(nx&&nx.kind==='banner')||(!nx&&lw[3]===1&&nextFirst!==lw[1]&&nextFirst!==-1);
  var short=ends&&chars<maxChars*0.72;
  var d=el('div','jm-ln'+(short?' jm-center':''));d.dataset.full=short?'0':'1';
  ws.forEach(function(w){d.appendChild(wordNode(w))});pl.appendChild(d)});
 var pn=el('div','jm-pn');pn.appendChild(el('span',null,num(cur)));pageEl.appendChild(pn);
 box.appendChild(pageEl);
 document.fonts.load('20px KFHafs').then(function(){return document.fonts.ready}).then(function(){fit(pageEl,pl)});
 var jl=document.getElementById('surah');var s0=ss[0];if(jl)jl.value=s0;
 var jz=document.getElementById('juz');if(jz)jz.value=P.juz[cur]||1;
}
function fit(pageEl,pl){pl.style.fontSize='20px';var w=pageEl.clientWidth-16,fs=20,maxN=0;
 pl.querySelectorAll('.jm-ln[data-full="1"]').forEach(function(ln){var ws=Array.prototype.slice.call(ln.children);var sum=ws.reduce(function(a,c){return a+c.getBoundingClientRect().width},0);maxN=Math.max(maxN,(sum+(ws.length-1)*0.28*fs)/fs)});
 if(maxN>0)pl.style.fontSize=(Math.floor((w/maxN)*10)/10)+'px'}
function go(p){cur=Math.min(TOTAL,Math.max(1,p|0));render();window.scrollTo(0,0)}
window.addEventListener('resize',function(){var pe=document.querySelector('.jm-page');if(pe)fit(pe,pe.querySelector('.jm-pl'))});
buildIdx();
// controls
var firstPage={};for(var p=1;p<=TOTAL;p++){var pg=P.pages[p];if(!pg)continue;Object.keys(pg).forEach(function(k){pg[k].forEach(function(w){if(w[2]===1&&!w[3]&&firstPage[w[1]]==null)firstPage[w[1]]=p})})}
var sel=document.getElementById('surah');for(var s=1;s<=114;s++){var o=el('option',null,s+' - '+(P.banner[s]||'').replace('سُورَةُ ',''));o.value=s;sel.appendChild(o)}
sel.onchange=function(){go(firstPage[sel.value]||1)};
var jsel=document.getElementById('juz'),jf={};for(var q=1;q<=TOTAL;q++){var j=P.juz[q];if(j&&jf[j]==null)jf[j]=q}
for(var j2=1;j2<=30;j2++){var o2=el('option',null,'الجزء '+num(j2));o2.value=j2;jsel.appendChild(o2)}
jsel.onchange=function(){go(jf[jsel.value]||1)};
document.getElementById('prev').onclick=function(){go(cur-1)};document.getElementById('next').onclick=function(){go(cur+1)};
document.getElementById('pn').onchange=function(){go(+this.value)};
var tg=document.getElementById('tj'),lg=document.getElementById('legend');
function tjUi(){tg.textContent=tjOn?'🎨 إخفاء ألوان التجويد':'🎨 ألوان التجويد';lg.style.display=tjOn?'block':'none'}
tg.onclick=function(){tjOn=!tjOn;try{localStorage.setItem('jm_tj',tjOn?'1':'0')}catch(e){}tjUi();render()};
var seen=[];Object.keys(TJC).forEach(function(k){var v=TJC[k];if(v[1]&&!seen.some(function(z){return z[0]===v[0]}))seen.push(v)});
seen.forEach(function(v){var s=el('span');var b=el('b');b.style.background=v[0];s.appendChild(b);s.appendChild(document.createTextNode(v[1]));lg.firstChild.appendChild(s)});
tjUi();
var tx=null;document.addEventListener('touchstart',function(e){tx=e.touches[0].clientX});
document.addEventListener('touchend',function(e){if(tx==null)return;var dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>70){if(dx>0)go(cur+1);else go(cur-1)}});
render();
})();
