(function(){
var P=window.JM_PAGES,TOTAL=604;
var AR='٠١٢٣٤٥٦٧٨٩';function num(n){return String(n).replace(/\d/g,function(d){return AR[+d]})}
function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
var cur=1;try{cur=Math.min(TOTAL,Math.max(1,+localStorage.getItem('jm_rp')||1))}catch(e){}
var hm=/#j=(\d+)/.exec(location.hash),hp=/#p=(\d+)/.exec(location.hash);if(hm&&P.jstart[hm[1]])cur=P.jstart[hm[1]];else if(hp)cur=Math.min(TOTAL,Math.max(1,+hp[1]));
var box=document.getElementById('page');
function surahOn(p){var f=P.first[p-1][0];return f}
function render(){
 try{localStorage.setItem('jm_rp',cur)}catch(e){}
 document.getElementById('pn').value=cur;
 box.innerHTML='';var wr=el('div','jm-imgp');var im=el('img');im.alt='صفحة '+num(cur)+' من مصحف المدينة النبوية';im.src='mushaf-img/'+String(cur).padStart(3,'0')+'.webp';im.style.cssText='width:100%;height:auto;display:block;border-radius:8px;background:#d6f0d6';wr.appendChild(im);
 var cr=el('div',null,'صفحة المصحف كما نشرها مجمع الملك فهد لطباعة المصحف الشريف (مصحف المدينة النبوية، رواية حفص، طبعة ١٤٤١هـ) دون تعديل.');cr.style.cssText='font-size:11px;color:#7a867e;text-align:center;margin:6px 0';wr.appendChild(cr);box.appendChild(wr);
 document.getElementById('surah').value=surahOn(cur);document.getElementById('juz').value=P.juz[cur]||1;
 if(cur<TOTAL){var pre=new Image();pre.src='mushaf-img/'+String(cur+1).padStart(3,'0')+'.webp'}
}
function go(p){cur=Math.min(TOTAL,Math.max(1,p|0));render();window.scrollTo(0,0)}
var sel=document.getElementById('surah');for(var s=1;s<=114;s++){var o=el('option',null,s+' - '+(P.banner[s]||'').replace('سورة ',''));o.value=s;sel.appendChild(o)}
sel.onchange=function(){go(P.sstart[sel.value]||1)};
var jsel=document.getElementById('juz');for(var j2=1;j2<=30;j2++){var o2=el('option',null,'الجزء '+num(j2));o2.value=j2;jsel.appendChild(o2)}
jsel.onchange=function(){go(P.jstart[jsel.value]||1)};
document.getElementById('prev').onclick=function(){go(cur-1)};document.getElementById('next').onclick=function(){go(cur+1)};
document.getElementById('pn').onchange=function(){go(+this.value)};
var tx=null;document.addEventListener('touchstart',function(e){tx=e.touches[0].clientX});
document.addEventListener('touchend',function(e){if(tx==null)return;var dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>70){if(dx>0)go(cur+1);else go(cur-1)}});
render();
})();
