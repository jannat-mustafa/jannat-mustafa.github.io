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
function open(){var bg=el('div','jm-sheet-bg'),sh=el('div','jm-sheet');bg.appendChild(sh);document.body.appendChild(bg);bg.onclick=function(e){if(e.target===bg)bg.remove()};
 var hd=el('div','jm-sheet-h');hd.appendChild(el('b',null,'👨‍👩‍👦 للوالدين'));var x=el('button','jm-x','✕');x.onclick=function(){bg.remove()};hd.appendChild(x);sh.appendChild(hd);var box=el('div');sh.appendChild(box);
 if(window.jmPM())form(box);else{bg.remove();window.jmAskPin(function(s2,b2){s2.textContent='';var hd2=el('div','jm-sheet-h');hd2.appendChild(el('b',null,'👨‍👩‍👦 للوالدين'));var x2=el('button','jm-x','✕');x2.onclick=function(){b2.remove()};hd2.appendChild(x2);s2.appendChild(hd2);var bx=el('div');s2.appendChild(bx);form(bx)})}}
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
 lab('حدود وقت الألعاب:');
 var gl=inp('دقائق اللعب كل يوم (٠ = بدون حد)',(function(){try{var v=JSON.parse(localStorage.getItem('jm.v1'))||{};return v.glimit==null?30:v.glimit}catch(e){return 30}})(),'number');gl.inputMode='numeric';
 var glb=el('button','jm-btn jm-sec','حفظ حد اللعب');glb.style.marginTop='6px';box.appendChild(glb);
 glb.onclick=function(){var v={};try{v=JSON.parse(localStorage.getItem('jm.v1'))||{}}catch(e){}
  v.glimit=Math.max(0,+gl.value||0);localStorage.setItem('jm.v1',JSON.stringify(v));glb.textContent='✅ اتحفظ';setTimeout(function(){glb.textContent='حفظ حد اللعب'},1500)};
 var db=el('button','jm-btn','📊 تقرير الأسبوع');db.style.marginTop='10px';box.appendChild(db);
 db.onclick=function(){dash(box)};
 lab('التشغيل بدون إنترنت (أوفلاين):');
 var dl=el('button','jm-btn','⬇ حمّل التطبيق للأوفلاين');var ds=el('div','jm-small');ds.style.margin='4px 0';box.appendChild(dl);box.appendChild(ds);var tq=el('div','jm-small');tq.style.margin='4px 0';tq.innerHTML='التلاوة الصوتية (٣٬٨٣٩ ملف، حوالي ١٫٢ جيجا) ليها تحميل منفصل: <a class="jm-link" href="offline.html">⬇ صفحة تحميل التلاوة</a> — التفسير الصوتي والفيديوهات محتاجة نت';box.appendChild(tq);
 dl.onclick=function(){if(!window.caches||typeof window.caches.open!=='function'){ds.textContent='التخزين الأوفلاين مش مدعوم على الجهاز ده — الأقسام الأساسية شغالة';return}dl.disabled=true;dl.style.opacity=.6;
  ds.textContent='بنجهّز القائمة…';
  (async function(){
   var names=[],i;
   for(i=1;i<=604;i++)names.push('mushaf-img/'+String(i).padStart(3,'0')+'.webp');
   try{var t=await (await fetch('adhkar.js')).text(),re=/"file":"(audio\/adhkar\/[^"]+)"/g,m;while((m=re.exec(t)))names.push(m[1])}catch(e){}
   ['welcome','day_done','listen_done','locked','read_done','recite_ok','recite_retry','recite_start'].forEach(function(n){names.push('audio/'+n+'.mp3')});
   names=[...new Set(names)];
   var c=await caches.open('jm-rt-v1'),done=0,fail=0,idx=0;
   async function one(){while(idx<names.length){var u=names[idx++];try{var r=await fetch(u);if(r.ok)await c.put(u,r);else fail++}catch(e){fail++}
    done++;if(done%20===0||done===names.length)ds.textContent='جارٍ التحميل: '+done+' من '+names.length+' — خلّي التطبيق مفتوح'}}
   await Promise.all([one(),one(),one(),one()]);
   ds.textContent=fail?('تم تحميل '+(done-fail)+' ملف، و'+fail+' ما اتحمّلوش — جرّب تاني والنت أحسن'):('✅ اتحمّلت ('+done+' ملف): الورد والمصحف والأذكار شغالين أوفلاين. التلاوة تحتاج تحميل منفصل من صفحة تحميل التلاوة، والتفسير الصوتي والفيديوهات محتاجة نت');
   dl.disabled=false;dl.style.opacity=1;
  })().catch(function(){ds.textContent='حصلت مشكلة في التحميل — جرّب تاني';dl.disabled=false;dl.style.opacity=1})};
 lab('تغيير الرقم السري:');
 var cur=el('div','jm-small','الرقم الحالي: '+num(pin()));cur.style.margin='2px 0 6px';box.appendChild(cur);
 var p1=inp('رقم جديد (٤ أرقام)','','password');p1.inputMode='numeric';p1.maxLength=4;p1.style.marginTop='4px';
 var p2=inp('تأكيد الرقم الجديد','','password');p2.inputMode='numeric';p2.maxLength=4;p2.style.marginTop='6px';
 var pb=el('button','jm-btn','تغيير الرقم');pb.style.marginTop='8px';var per=el('div','jm-err');var pok=el('div','jm-small');box.appendChild(pb);box.appendChild(per);box.appendChild(pok);
 pb.onclick=function(){per.textContent='';pok.textContent='';
  if(!/^\d{4}$/.test(p1.value)){per.textContent='الرقم لازم يكون ٤ أرقام';return}
  if(p1.value!==p2.value){per.textContent='الرقمان غير متطابقين';return}
  var v={};try{v=JSON.parse(localStorage.getItem('jm.v1'))||{}}catch(e){}
  v.pin=p1.value;try{localStorage.setItem('jm.v1',JSON.stringify(v))}catch(e){}
  p1.value='';p2.value='';pok.textContent='✅ تم تغيير الرقم بنجاح'};
 cl.onclick=function(){localStorage.removeItem(K);location.reload()}}
function dash(box){box.textContent='';
 var DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
 var s={};try{s=JSON.parse(localStorage.getItem('jm.v1'))||{}}catch(e){}
 var days=s.days||[],ll=s.llog||{},gl2=s.glog||{};
 var ml=[];try{ml=JSON.parse(localStorage.getItem('jm_moodlog')||'[]')}catch(e){}
 var qz={};try{qz=JSON.parse(localStorage.getItem('jm_quiz')||'{}')}catch(e){}
 var hd=el('div','jm-sheet-h');hd.appendChild(el('b',null,'📊 تقرير آخر ٧ أيام'));
 var bk=el('button','jm-x','✕');bk.onclick=function(){form(box)};hd.appendChild(bk);box.appendChild(hd);
 var wd=0,tot={l:0,g:0};
 for(var i=6;i>=0;i--){var dt=new Date(Date.now()-i*864e5),ds=dt.toLocaleDateString('sv');
  var did=days.indexOf(ds)>=0;if(did)wd++;
  var l=Math.round((ll[ds]||0)/60),g=Math.round((gl2[ds]||0)/60);tot.l+=l;tot.g+=g;
  var mo=(ml.find(function(x){return x.d===ds})||{}).m||'';
  var r=el('div','jm-small');r.style.cssText='display:flex;gap:8px;padding:6px 0;border-bottom:1px solid #e5ede8;align-items:center';
  r.appendChild(el('span',null,DAYS[dt.getDay()]));r.style.direction='rtl';
  r.appendChild(el('span',null,did?'📖 ✅':'📖 —'));
  r.appendChild(el('span',null,'🎓 '+num(l)+'د'));r.appendChild(el('span',null,'🎮 '+num(g)+'د'));
  if(mo)r.appendChild(el('span',null,mo));
  box.appendChild(r)}
 var sum=el('div','jm-lockmsg','أيام الورد: '+num(wd)+' من ٧ · مجموع التعلم: '+num(tot.l)+' دقيقة · مجموع اللعب: '+num(tot.g)+' دقيقة');sum.style.margin='10px 0';box.appendChild(sum);
 var weak=Object.keys(qz).filter(function(k){return qz[k]<7});
 if(weak.length){box.appendChild(el('div','jm-small','🧩 مسابقات محتاجة تدريب (أقل من ٧/١٠): '+weak.join('، ')))}
 else box.appendChild(el('div','jm-small','🧩 المسابقات: مفيش نقاط ضعف مسجلة.'));
 var rev=s.revd;if(rev&&rev.d)box.appendChild(el('div','jm-small','🔁 مراجعة اليوم ('+rev.d+'): '+(rev.w?'أسبوع ✅':'أسبوع —')+' · '+(rev.m?'شهر ✅':'شهر —')));
 box.appendChild(el('div','jm-hint','الأرقام بتتجمع من أول ما التحديث اتنزل على الجهاز ده.'))}
function add(){var hd=document.querySelector('.jm-top');if(hd&&!hd.querySelector('.jm-parent')){var a=el('button','jm-homelink jm-parent','👨‍👩‍👦 للوالدين');a.style.cssText='background:none;border:0;font:inherit;font-size:15px;color:#fff';a.onclick=open;hd.appendChild(a)}}
new MutationObserver(add).observe(document.documentElement,{childList:true,subtree:true});add();
})();
