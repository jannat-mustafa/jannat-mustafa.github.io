// جنة مصطفى - المرحلة ١: سجل المشاعر + المراجعة المتباعدة + تتبع وقت التعلم
(function(){
function st(){try{return JSON.parse(localStorage.getItem('jm.v1')||'{}')}catch(e){return{}}}
function save(o){try{localStorage.setItem('jm.v1',JSON.stringify(o))}catch(e){}}
function today(){return new Date().toLocaleDateString('sv')}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var AR='٠١٢٣٤٥٦٧٨٩';function num(n){return String(n).replace(/\d/g,function(d){return AR[+d]})}

// وقت التعلم: كل ١٠ ثواني ظاهرة في وضع مصطفى على صفحات المحتوى
setInterval(function(){if(document.hidden||(window.jmPM&&window.jmPM()))return;
 var s=st(),l=s.llog||{},d=today();l[d]=(l[d]||0)+10;
 var ks=Object.keys(l);if(ks.length>40)ks.sort().slice(0,ks.length-40).forEach(function(k){delete l[k]});
 s.llog=l;save(s)},10000);

// سجل المشاعر
var MOODS=[['😄','فرحان'],['🙂','كويس'],['😐','عادي'],['😢','زعلان'],['😠','متضايق']];
function moodLog(){try{return JSON.parse(localStorage.getItem('jm_moodlog')||'[]')}catch(e){return[]}}
function moodToday(){var t=today();return moodLog().some(function(x){return x.d===t})}
function saveMood(m){var a=moodLog().filter(function(x){return x.d!==today()});a.push({d:today(),m:m});
 try{localStorage.setItem('jm_moodlog',JSON.stringify(a.slice(-60)))}catch(e){}}
function breathe(){if(document.getElementById('jm-brth'))return;
 var bg=el('div');bg.id='jm-brth';bg.style.cssText='position:fixed;inset:0;z-index:99999;background:#e9f7ef;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;padding:24px';
 var circle=el('div');circle.style.cssText='width:150px;height:150px;border-radius:50%;background:#7fc8a9;transition:transform 3.8s ease-in-out;box-shadow:0 4px 16px #0002';
 var t=el('div',null,'خد نفس…');t.style.cssText='font-size:24px;font-weight:700;color:#1b7a4b';
 var cnt=el('div',null,'١ من ٣');cnt.style.cssText='font-size:16px;color:#5a6b61';
 var x=el('button','jm-btn jm-sec','إغلاق');x.onclick=function(){bg.remove()};
 bg.appendChild(circle);bg.appendChild(t);bg.appendChild(cnt);bg.appendChild(x);document.body.appendChild(bg);
 var round=0,ph=0,steps=[['خد نفس من مناخيرك…',1.25],['امسك النفس شوية…',1.0],['طلّع النفس من بؤك…',0.8]];
 function tick(){if(!bg.isConnected)return;
  var stp=steps[ph];t.textContent=stp[0];circle.style.transform='scale('+stp[1]+')';
  ph++;if(ph>=steps.length){ph=0;round++;cnt.textContent=num(Math.min(round+1,3))+' من ٣';
   if(round>=3){t.textContent='أحسنت يا بطل 💚';circle.style.transform='scale(1)';cnt.textContent='';return}}
  setTimeout(tick,4000)}
 tick()}
function moodCard(){var c=el('div','jm-card');c.id='jm-mood';
 c.appendChild(el('b',null,'إحساسك إيه النهارده يا مصطفى؟'));
 var row=el('div');row.style.cssText='display:flex;gap:6px;margin-top:10px;justify-content:space-between';
 MOODS.forEach(function(m){var b=el('button',null,m[0]);b.title=m[1];
  b.style.cssText='font-size:28px;border:0;background:#fff;border-radius:14px;padding:8px 4px;box-shadow:0 1px 4px #0002;flex:1;min-height:48px';
  b.onclick=function(){saveMood(m[0]);c.textContent='';c.appendChild(el('b',null,m[0]+' '+m[1]));
   if(m[0]==='😢'||m[0]==='😠'){c.appendChild(el('p','jm-lockmsg','معلش يا حبيبي 💚 تعالى ناخد ٣ أنفاس عميقة مع بعض.'));
    var bb=el('button','jm-btn','🌬 نبدأ التنفس');bb.style.marginTop='6px';bb.onclick=breathe;c.appendChild(bb)}
   else if(m[0]==='😐'){c.appendChild(el('p','jm-lockmsg','طيب يلا نقوم نتحرك شوية، أو نسمع أذكارنا 💪'))}
   else{c.appendChild(el('p','jm-lockmsg','الحمد لله! يومك حلو إن شاء الله 💚'))}};
  row.appendChild(b)});
 c.appendChild(row);return c}

// المراجعة المتباعدة: صفحة من أسبوع فات + صفحة من شهر فات
function curUnit(){var els=document.querySelectorAll('.jm-root main .jm-card.jm-head .jm-small,.jm-root main .jm-card.jm-head div,.jm-root main .jm-card.jm-head span');
 for(var i=0;i<els.length;i++){var m=/الوحدة\s*([0-9٠-٩]+)\s*من/.exec(els[i].textContent);
  if(m)return +m[1].replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})-1}
 return null}
function revCard(){var U=window.jmUnits||[];if(!U.length)return null;
 var s=st(),cur=curUnit();
 if(cur==null)cur=(s.doneDate===today())?(s.done||0)-1:(s.done||0);
 try{var o=JSON.parse(localStorage.getItem('jm_pw')||'{}');if(o.u!=null)cur=o.u}catch(e){}
 if(cur<7)return null;
 var rv=s.revd||{};if(rv.d!==today())rv={d:today(),w:false,m:false};
 var c=el('div','jm-card');c.id='jm-rev';c.appendChild(el('b',null,'🔁 مراجعة النهارده'));
 function row(lbl,u,key){if(u<0||u>=U.length||!U[u])return;var pg=U[u][3];
  var r=el('div');r.style.cssText='display:flex;align-items:center;gap:8px;margin-top:8px';
  r.appendChild(el('span','jm-small',lbl+' · صفحة '+num(pg)));
  var b=el('button','jm-btn jm-sec',rv[key]?'✅ اتراجعت':'افتح وراجع');
  b.style.cssText='margin-inline-start:auto;min-height:40px;font-size:15px;padding:4px 12px';
  b.onclick=function(){var s2=st(),r2=s2.revd&&s2.revd.d===today()?s2.revd:{d:today(),w:false,m:false};r2[key]=true;s2.revd=r2;save(s2);
   b.textContent='✅ اتراجعت';location.href='mushaf.html#p='+pg};
  r.appendChild(b);c.appendChild(r)}
 row('من أسبوع فات',cur-7,'w');row('من شهر فات',cur-30,'m');
 return c}

function inject(){if(window.jmPM&&window.jmPM())return;
 var main=document.querySelector('.jm-root main');if(!main)return;
 var head=main.querySelector('.jm-card.jm-head');if(!head)return;
 if(!document.getElementById('jm-rev')){var r=revCard();if(r)main.insertBefore(r,head)}
 if(!moodToday()&&!document.getElementById('jm-mood'))main.insertBefore(moodCard(),document.getElementById('jm-rev')||head)}
new MutationObserver(inject).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inject);else inject();
})();
