function sn(t){return t.replace('سُورَةُ ','').replace(/\u06E1/g,'\u0652').replace(/[\u0656-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E0\u06E2-\u06ED]/g,'')}
(function(){
var P=window.JM_PAGES,TJ=window.JM_TJ,TOTAL=604;
var AR='٠١٢٣٤٥٦٧٨٩';function num(n){return String(n).replace(/\d/g,function(d){return AR[+d]})}
function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
var tjOn=!!window.jmColr;try{tjOn=window.jmColr&&localStorage.getItem('jm_tj')!=='0'}catch(e){}
function wordNode(x){return el('span',null,window.jmGl(x,tjOn))}
var SS=null;function surahStarts(){if(SS)return SS;SS={};for(var p=1;p<=604;p++){var pg=P.pages[p];Object.keys(pg).map(Number).sort(function(a,b){return a-b}).forEach(function(k){var w=pg[k][0];if(w&&w[2]===1&&!SS[w[1]])SS[w[1]]=[p,k]})}return SS}
function buildLines(page){var pg=P.pages[page],first={},st=surahStarts();
 Object.keys(st).forEach(function(s){if(st[s][0]===page)first[s]=st[s][1]});
 var total=page<=2?8:15,spec={};
 Object.keys(first).forEach(function(s){var sn=+s,l=first[s];
  if(sn===1){spec[0]={kind:'banner',surah:1};return}
  if(sn===9){if(!pg[l-1])spec[l-1]={kind:'banner',surah:9};return}
  if(!pg[l-1])spec[l-1]={kind:'bas'};if(!pg[l-2])spec[l-2]={kind:'banner',surah:sn}});
 var lines=[];if(spec[0])lines.push(spec[0]);
 for(var l=1;l<=total;l++){if(pg[l])lines.push({kind:'text',words:pg[l]});else if(spec[l])lines.push(spec[l])}
 return lines}
var BAS='بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
var MODE='img';try{MODE=localStorage.getItem('jm_rmode')==='txt'?'txt':'img'}catch(e){}
var cur=1;try{cur=Math.min(TOTAL,Math.max(1,+localStorage.getItem('jm_rp')||1))}catch(e){}
var hm=/#j=(\d+)/.exec(location.hash),hp=/#p=(\d+)/.exec(location.hash);if(hm){for(var q0=1;q0<=TOTAL;q0++){if(P.juz[q0]===+hm[1]){cur=q0;break}}}else if(hp)cur=Math.min(TOTAL,Math.max(1,+hp[1]));
var box=document.getElementById('page');
function surahsOn(page){var s=[];Object.keys(P.pages[page]).forEach(function(k){P.pages[page][k].forEach(function(w){if(s.indexOf(w[1])<0)s.push(w[1])})});return s}
function render(){
 try{localStorage.setItem('jm_rp',cur)}catch(e){}
 document.getElementById('pn').value=cur;
 if(MODE==='img'){box.innerHTML='';var wr=el('div','jm-imgp');var im=el('img');im.alt='صفحة '+num(cur)+' من مصحف المدينة النبوية';im.src='mushaf-img/'+String(cur).padStart(3,'0')+'.webp';im.style.cssText='width:100%;height:auto;display:block;border-radius:8px;background:#d6f0d6';wr.appendChild(im);var cr=el('div',null,'صفحة المصحف كما نشرها مجمع الملك فهد لطباعة المصحف الشريف (مصحف المدينة النبوية، رواية حفص، طبعة ١٤٤١هـ) دون تعديل.');cr.style.cssText='font-size:11px;color:#7a867e;text-align:center;margin:6px 0';wr.appendChild(cr);box.appendChild(wr);var ss0=surahsOn(cur);var jl0=document.getElementById('surah');if(jl0)jl0.value=ss0[0];var jz0=document.getElementById('juz');if(jz0)jz0.value=P.juz[cur]||1;if(cur<TOTAL){var pre=new Image();pre.src='mushaf-img/'+String(cur+1).padStart(3,'0')+'.webp'}return}
 var lines=buildLines(cur),ss=surahsOn(cur);
 box.innerHTML='';var pageEl=el('div','jm-page');
 var ph=el('div','jm-ph');ph.appendChild(el('span',null,P.banner[ss[ss.length-1]]||''));ph.appendChild(el('span',null,'الجزء '+num(P.juz[cur]||'')));pageEl.appendChild(ph);
 var pl=el('div','jm-pl');pl.style.fontSize='20px';pl.style.fontFamily=window.jmFont(cur,tjOn);pageEl.appendChild(pl);
 var nxt=P.pages[cur+1],nextFirst=-1;if(nxt){var k0=Object.keys(nxt).map(Number).sort(function(a,b){return a-b})[0];nextFirst=nxt[k0][0][1]}
 var maxChars=0;lines.forEach(function(l){if(l.kind==='text'){var c=l.words.reduce(function(a,w){return a+w[0].length},0);if(c>maxChars)maxChars=c}});
 lines.forEach(function(ln,i){
  if(ln.kind==='banner'){var b=el('div','jm-ban');b.appendChild(el('span',null,P.banner[ln.surah]||''));pl.appendChild(b);return}
  if(ln.kind==='bas'){var d=el('div','jm-ln jm-center');d.dataset.full='0';d.appendChild(el('span','jm-bs',BAS));pl.appendChild(d);return}
  var ws=ln.words,chars=ws.reduce(function(a,w){return a+w[0].length},0),nx=lines[i+1],lw=ws[ws.length-1];
  var ends=(nx&&nx.kind==='banner')||(!nx&&lw[3]===1&&nextFirst!==lw[1]&&nextFirst!==-1);
  var short=ends&&chars<maxChars*0.72;
  var d=el('div','jm-ln'+(short?' jm-center':''));d.dataset.full=short?'0':'1';
  ws.forEach(function(w){d.appendChild(wordNode(w))});pl.appendChild(d)});
 var pn=el('div','jm-pn');pn.appendChild(el('span',null,num(cur)));pageEl.appendChild(pn);
 box.appendChild(pageEl);
 document.fonts.load('20px '+window.jmFam(cur,tjOn)).then(function(){return document.fonts.ready}).then(function(){fit(pageEl,pl)});
 var jl=document.getElementById('surah');var s0=ss[0];if(jl)jl.value=s0;
 var jz=document.getElementById('juz');if(jz)jz.value=P.juz[cur]||1;
}
function fit(pageEl,pl){pl.style.fontSize='20px';var w=pageEl.clientWidth-16,fs=20,maxN=0;
 pl.querySelectorAll('.jm-ln[data-full="1"]').forEach(function(ln){var ws=Array.prototype.slice.call(ln.children);var sum=ws.reduce(function(a,c){return a+c.getBoundingClientRect().width},0);maxN=Math.max(maxN,(sum+(ws.length-1)*0.28*fs)/fs)});
 if(maxN>0)pl.style.fontSize=(Math.floor((w/maxN)*10)/10)+'px'}
function go(p){cur=Math.min(TOTAL,Math.max(1,p|0));render();window.scrollTo(0,0)}
window.addEventListener('resize',function(){var pe=document.querySelector('.jm-page');if(pe)fit(pe,pe.querySelector('.jm-pl'))});
// controls
var firstPage={};for(var p=1;p<=TOTAL;p++){var pg=P.pages[p];if(!pg)continue;Object.keys(pg).forEach(function(k){pg[k].forEach(function(w){if(w[2]===1&&!w[3]&&firstPage[w[1]]==null)firstPage[w[1]]=p})})}

var sel=document.getElementById('surah');for(var s=1;s<=114;s++){var o=el('option',null,s+' - '+sn(P.banner[s]||''));o.value=s;sel.appendChild(o)}
sel.onchange=function(){go(firstPage[sel.value]||1)};
var jsel=document.getElementById('juz'),jf={};for(var q=1;q<=TOTAL;q++){var j=P.juz[q];if(j&&jf[j]==null)jf[j]=q}
for(var j2=1;j2<=30;j2++){var o2=el('option',null,'الجزء '+num(j2));o2.value=j2;jsel.appendChild(o2)}
jsel.onchange=function(){go(jf[jsel.value]||1)};
document.getElementById('prev').onclick=function(){go(cur-1)};document.getElementById('next').onclick=function(){go(cur+1)};
document.getElementById('pn').onchange=function(){go(+this.value)};
var md=document.getElementById('md');function mdUi(){md.textContent=MODE==='img'?'📖 عرض النص بألوان التجويد':'🖼 صفحة المصحف المطبوعة (مجمع الملك فهد)';document.getElementById('tjrow').style.display=(MODE==='txt'&&window.jmColr)?'block':'none';if(MODE==='img')document.getElementById('legend').style.display='none'}
md.onclick=function(){MODE=MODE==='img'?'txt':'img';try{localStorage.setItem('jm_rmode',MODE)}catch(e){}mdUi();tjUi();render()};
var tg=document.getElementById('tj'),lg=document.getElementById('legend');
function tjUi(){if(MODE==='img'){lg.style.display='none';return}tg.textContent=tjOn?'🎨 إخفاء ألوان التجويد':'🎨 ألوان التجويد';lg.style.display=tjOn?'block':'none'}
tg.onclick=function(){tjOn=!tjOn;try{localStorage.setItem('jm_tj',tjOn?'1':'0')}catch(e){}tjUi();render()};
window.jmLegend.forEach(function(v){var s=el('span');var b=el('b');b.style.background=v[0];s.appendChild(b);s.appendChild(document.createTextNode(v[1]));lg.firstChild.appendChild(s)});document.getElementById('lnote').textContent=window.jmLegendNote;
mdUi();tjUi();
var tx=null;document.addEventListener('touchstart',function(e){tx=e.touches[0].clientX});
document.addEventListener('touchend',function(e){if(tx==null)return;var dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>70){if(dx>0)go(cur+1);else go(cur-1)}});
render();
})();
