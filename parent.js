(function(){
var K='jm_pw';function get(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}}
function pin(){try{return (JSON.parse(localStorage.getItem('jm.v1'))||{}).pin||'1234'}catch(e){return'1234'}}
var AR='٠١٢٣٤٥٦٧٨٩';function num(n){return String(n).replace(/\d/g,function(d){return AR[+d]})}
window.jmOv=function(r){var p=get();return(p.u!=null&&window.jmUnits&&window.jmUnits[p.u])?p.u:r};
window.jmParentCard=function(h){var p=get();var has=p.nt||p.u!=null||p.rv||p.rj;
 var kids=[h('div',{key:'t',className:'jm-small'},'ورد اليوم كما حدّده الوالد')];
 if(has){
  if(p.nt||p.u!=null)kids.push(h('div',{key:'n',className:'jm-lockmsg',style:{margin:'6px 0'}},'📖 الورد الجديد: ',p.nt||('صفحة '+num(p.pg||''))));
  if(p.rv||p.rj)kids.push(h('div',{key:'r',className:'jm-lockmsg',style:{margin:'6px 0'}},'🔁 ورد الماضي: ',p.rv||'',p.rj?h('a',{key:'a',href:'mushaf.html#j='+p.rj,className:'jm-link',style:{marginInlineStart:'8px'}},'افتح الجزء '+num(p.rj)):null));
 }else kids.push(h('div',{key:'e',className:'jm-hint'},'لم يحدّد الوالد ورد اليوم بعد، فنعرض الترتيب التلقائي.'));
 return h('div',{className:'jm-card jm-ok'},kids)};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function open(){var bg=el('div','jm-sheet-bg'),sh=el('div','jm-sheet');bg.appendChild(sh);document.body.appendChild(bg);
 bg.onclick=function(e){if(e.target===bg)bg.remove()};
 var hd=el('div','jm-sheet-h');hd.appendChild(el('b',null,'👨‍👩‍👦 للوالدين'));var x=el('button','jm-x','✕');x.onclick=function(){bg.remove()};hd.appendChild(x);sh.appendChild(hd);
 var box=el('div');sh.appendChild(box);
 var pi=el('input');pi.type='password';pi.inputMode='numeric';pi.maxLength=4;pi.placeholder='رمز الوالد (٤ أرقام)';pi.style.cssText='width:100%;box-sizing:border-box;min-height:44px;font-size:18px;border:1px solid #cfd8d2;border-radius:10px;padding:0 10px;margin:6px 0';
 var go=el('button','jm-btn','دخول'),er=el('div','jm-err');box.appendChild(pi);box.appendChild(go);box.appendChild(er);
 go.onclick=function(){if(pi.value!==pin()){er.textContent='الرمز غير صحيح';return}form(box)}}
function form(box){box.textContent='';var p=get(),U=window.jmUnits||[],B=(window.JM_PAGES||{}).banner||{};
 function lab(t){var l=el('div','jm-small',t);l.style.margin='10px 0 2px';box.appendChild(l)}
 function inp(ph,v,type){var i=el('input');i.placeholder=ph;i.value=v||'';if(type)i.type=type;i.style.cssText='width:100%;box-sizing:border-box;min-height:44px;font-size:17px;border:1px solid #cfd8d2;border-radius:10px;padding:0 10px';box.appendChild(i);return i}
 lab('الورد الجديد (حفظ جديد). اكتب رقم الصفحة، أو اختر أول صفحة من سورة:');
 var pg=inp('رقم الصفحة في المصحف (مثال ٤٤٠)',p.pg,'number');pg.inputMode='numeric';
 var ss=el('select');ss.style.cssText='width:100%;min-height:44px;font-size:16px;border-radius:10px;margin-top:6px;border:1px solid #cfd8d2';var o0=el('option',null,'— أو اختر أول صفحة من سورة —');o0.value='';ss.appendChild(o0);
 var seen={};U.forEach(function(u,i){if(u[1]===1&&!seen[u[0]]){seen[u[0]]=1;var o=el('option',null,(B[u[0]]||'').replace('سُورَةُ ','').replace(/[\u06E1]/g,'\u0652').replace(/[\u0656-\u065F\u0670\u06D6-\u06ED]/g,''));o.value=i;ss.appendChild(o)}});box.appendChild(ss);
 var nt=inp('ملاحظة تظهر لمصطفى (اختياري) مثال: أول صفحة من يس',p.nt);nt.style.marginTop='6px';
 lab('ورد الماضي (مراجعة):');
 var rv=inp('مثال: راجع جزء عمّ، أو سورة الملك',p.rv);
 var js=el('select');js.style.cssText='width:100%;min-height:44px;font-size:16px;border-radius:10px;margin-top:6px;border:1px solid #cfd8d2';var j0=el('option',null,'— الجزء (اختياري) —');j0.value='';js.appendChild(j0);for(var j=1;j<=30;j++){var o=el('option',null,'الجزء '+num(j));o.value=j;if(p.rj==j)o.selected=true;js.appendChild(o)}box.appendChild(js);
 var er=el('div','jm-err');var sv=el('button','jm-btn','حفظ');sv.style.marginTop='12px';var cl=el('button','jm-link','مسح الإعدادات (الرجوع للترتيب التلقائي)');box.appendChild(sv);box.appendChild(cl);box.appendChild(er);
 sv.onclick=function(){var n={},u=null;
  if(ss.value!=='')u=+ss.value;
  else if(pg.value){var q=+pg.value;for(var i=0;i<U.length;i++)if(U[i][3]===q){u=i;break}if(u==null){er.textContent='هذه الصفحة ليست في مسار الحفظ (من صفحة ١ إلى ٤٤٥ تقريبًا). جرّب رقمًا آخر.';return}}
  if(u!=null){n.u=u;n.pg=U[u][3]}if(nt.value.trim())n.nt=nt.value.trim();if(rv.value.trim())n.rv=rv.value.trim();if(js.value)n.rj=+js.value;
  localStorage.setItem(K,JSON.stringify(n));location.reload()};
 cl.onclick=function(){localStorage.removeItem(K);location.reload()}}
function add(){var hd=document.querySelector('.jm-top');if(hd&&!hd.querySelector('.jm-parent')){var a=el('button','jm-homelink jm-parent','👨‍👩‍👦 للوالدين');a.style.cssText='background:none;border:0;font:inherit;font-size:15px;color:#fff';a.onclick=open;hd.appendChild(a)}}
new MutationObserver(add).observe(document.documentElement,{childList:true,subtree:true});add();
})();
