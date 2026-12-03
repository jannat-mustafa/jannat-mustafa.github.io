(function(){
window.JM_SECS=[['mushaf','المصحف'],['tafsir','التفسير'],['wird','الورد'],['adhkar','الأذكار'],['stories','القصص والفيديوهات'],['games','الألعاب'],['quiz','المسابقات والألغاز'],['english','الإنجليزي'],['azhar','منهج الأزهر'],['haraka','ركن الحركة'],['deen','روحي وأخلاقي'],['aqly','عقلي ونفسي'],['najm','نجومي ومكافآتي'],['books','مكتبتي']];
window.jmPM=function(){try{return sessionStorage.getItem('jm_pm')==='1'}catch(e){return false}};
window.jmSetPM=function(v){try{if(v){sessionStorage.setItem('jm_pm','1');sessionStorage.setItem('jm_who','parent')}else{sessionStorage.removeItem('jm_pm');sessionStorage.setItem('jm_who','child')}}catch(e){}};
window.jmLocks=function(){try{return JSON.parse(localStorage.getItem('jm_lock'))||{}}catch(e){return{}}};
window.jmSaveLocks=function(o){try{localStorage.setItem('jm_lock',JSON.stringify(o))}catch(e){}};
window.jmLocked=function(sec){return !window.jmPM()&&!!window.jmLocks()[sec]};
window.jmPin=function(){try{return(JSON.parse(localStorage.getItem('jm.v1'))||{}).pin||'1234'}catch(e){return'1234'}};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
window.jmAskPin=function(ok){var bg=el('div','jm-sheet-bg'),sh=el('div','jm-sheet');bg.appendChild(sh);document.body.appendChild(bg);bg.onclick=function(e){if(e.target===bg)bg.remove()};
 var hd=el('div','jm-sheet-h');hd.appendChild(el('b',null,'للوالدين'));var x=el('button','jm-x','✕');x.onclick=function(){bg.remove()};hd.appendChild(x);sh.appendChild(hd);
 var pi=el('input');pi.type='password';pi.inputMode='numeric';pi.maxLength=4;pi.placeholder='رمز الوالد (٤ أرقام)';pi.style.cssText='width:100%;box-sizing:border-box;min-height:44px;font-size:18px;border:1px solid #cfd8d2;border-radius:10px;padding:0 10px;margin:6px 0';
 var go=el('button','jm-btn','دخول'),er=el('div','jm-err');sh.appendChild(pi);sh.appendChild(go);sh.appendChild(er);
 go.onclick=function(){if(pi.value!==window.jmPin()){er.textContent='الرمز غير صحيح';return}var was=window.jmPM();window.jmSetPM(true);ok(sh,bg);if(!was){var mo=new MutationObserver(function(){if(!bg.isConnected){mo.disconnect();location.reload()}});mo.observe(document.body,{childList:true})}}};
// guard for section pages
var sec=document.body&&document.body.getAttribute('data-sec');
if(sec&&window.jmLocked(sec)){document.body.innerHTML='<div class="jm-sec"><a class="back" href="./">🏠 الرئيسية</a><div class="jm-card jm-lock"><div class="jm-bigemoji">🔒</div><h2>هذا القسم مقفول الآن</h2><p class="jm-lockmsg">اطلب من ماما أو بابا يفتحه لك.</p></div></div>'}

// start gate: who is opening the app? (asked once per app session)
function who(){try{return sessionStorage.getItem('jm_who')}catch(e){return 'child'}}
function css(e,t){e.style.cssText=t}
function gate(){if(who())return;var bg=el('div');css(bg,'position:fixed;inset:0;z-index:99999;background:#e9f7ef;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;box-sizing:border-box;font-family:inherit;text-align:center;direction:rtl');
 var h=el('div',null,'مين بيفتح التطبيق دلوقتي؟');css(h,'font-size:24px;font-weight:700;color:#1b7a4b');bg.appendChild(h);
 var b1=el('button',null,'أنا مصطفى');var b2=el('button',null,'ماما أو بابا');
 [b1,b2].forEach(function(b){css(b,'font:inherit;font-size:22px;border:0;border-radius:18px;padding:18px 10px;width:100%;max-width:320px;background:#fff;box-shadow:0 2px 6px #0003;color:#1f2d24')});
 var sub=el('div',null,'مصطفى يشوف اللي الوالدين فتحوه فقط. الوالد يفتح كل حاجة بما فيها الألعاب.');css(sub,'font-size:14px;color:#5a6b61;max-width:320px');
 var pw=el('div');css(pw,'display:none;width:100%;max-width:320px');var pi=el('input');pi.type='password';pi.inputMode='numeric';pi.maxLength=4;pi.placeholder='رمز الوالد (٤ أرقام)';css(pi,'width:100%;box-sizing:border-box;min-height:48px;font-size:20px;border:1px solid #cfd8d2;border-radius:12px;padding:0 10px;text-align:center');
 var go=el('button',null,'دخول');css(go,'font:inherit;font-size:20px;border:0;border-radius:14px;padding:12px;width:100%;margin-top:8px;background:#1b7a4b;color:#fff');var er=el('div');css(er,'color:#b3261e;font-size:15px;margin-top:6px');pw.appendChild(pi);pw.appendChild(go);pw.appendChild(er);
 bg.appendChild(b1);bg.appendChild(b2);bg.appendChild(pw);bg.appendChild(sub);
 b1.onclick=function(){window.jmSetPM(false);location.reload()};
 b2.onclick=function(){pw.style.display='block';pi.focus()};
 go.onclick=function(){if(pi.value!==window.jmPin()){er.textContent='الرمز غير صحيح';return}window.jmSetPM(true);location.reload()};
 document.body.appendChild(bg)}
function chip(){if(document.getElementById('jm-who'))return;var c=el('button',null,window.jmPM()?'وضع الوالد · اضغط للخروج':'وضع مصطفى · للوالدين');c.id='jm-who';css(c,'position:fixed;bottom:8px;left:8px;z-index:9000;font:inherit;font-size:12px;border:0;border-radius:14px;padding:6px 10px;background:'+(window.jmPM()?'#ffd166':'#ffffffcc')+';box-shadow:0 1px 4px #0003;color:#1f2d24');
 c.onclick=function(){if(window.jmPM()){window.jmSetPM(false);location.reload()}else{try{sessionStorage.removeItem('jm_who')}catch(e){}gate()}};document.body.appendChild(c)}
function boot(){if(!document.body)return;gate();if(who())chip()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();

// tap a mushaf page image: full-screen view, back button, zoom
document.addEventListener('click',function(e){var im=e.target;if(!im||im.tagName!=='IMG'||!/mushaf-img\//.test(im.getAttribute('src')||''))return;
 var z=el('div');z.id='jm-zoom';var big=el('img');big.src=im.src;big.alt=im.alt;var bar=el('div','zb');var back=el('button',null,'✕ رجوع');var zm=el('button',null,'🔍 تكبير');var on=false;
 zm.onclick=function(){on=!on;big.style.width=on?'190%':'100%';zm.textContent=on?'🔍 تصغير':'🔍 تكبير'};back.onclick=function(){z.remove();document.body.style.overflow=''};
 bar.appendChild(zm);bar.appendChild(back);z.appendChild(bar);z.appendChild(big);document.body.appendChild(z);document.body.style.overflow='hidden'});

// wird full screen: image alone + thin bar
(function(){var bar=null,last='';
function tx(n){return n?n.textContent.replace(/\s+/g,' ').trim():''}
function tick(){var root=document.querySelector('.jm-root');if(!root)return;
 var on=root.querySelector('.jm-tabs button.on'),isW=on&&/الورد/.test(on.textContent)&&root.querySelector('main>.jm-page img');
 document.body.classList.toggle('jm-wfs',!!isW);if(!isW){if(bar)bar.style.display='none';return}
 if(!bar){bar=el('div');bar.id='jm-wbar';var m=el('button',null,'☰ القائمة'),t=el('div','t'),st=el('button',null,'🎧 الخطوات ▾'),zm=el('button',null,'🔍');bar.appendChild(m);bar.appendChild(t);bar.appendChild(st);bar.appendChild(zm);document.body.appendChild(bar);
  m.onclick=function(){document.body.classList.toggle('jm-wmenu');window.scrollTo(0,0)};
  st.onclick=function(){var pg=document.querySelector('main>.jm-page');var nx=pg&&pg.nextElementSibling;(nx||pg).scrollIntoView({block:'start'});window.scrollBy(0,-48)};
  zm.onclick=function(){var i=document.querySelector('main>.jm-page img');if(i)i.click()}}
 bar.style.display='flex';var head=root.querySelector('main>.jm-card.jm-head'),sel=root.querySelector('main select'),
 name=head&&head.querySelector('h2'),sm=head?head.querySelectorAll('.jm-small'):[];
 var txt=(name?tx(name):'')+' · '+(sm[1]?tx(sm[1]):'')+(sel&&sel.selectedOptions[0]?' · '+sel.selectedOptions[0].textContent:'');
 if(txt!==last){last=txt;bar.querySelector('.t').textContent=txt}}
new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});setTimeout(tick,300);
})();
})();
/* بوابة الاعتماد: المحتوى اللي بانتظار مراجعة الوالد مقفول على مصطفى حتى الاعتماد */
window.JM_REVIEW=[
 ['stories-seerah','القصص: السيرة النبوية (١٨ حلقة)'],
 ['stories-anbiya','القصص: قصص الأنبياء (١٥ حلقة)'],
 ['stories-sahaba','القصص: قصص الصحابة (١٢ حلقة)'],
 ['stories-akhlaq','القصص: الأخلاق الحميدة والمذمومة (١٢ حلقة)'],
 ['stories-quran','القصص: قصص القرآن (١٤ حلقة)'],
 ['deen-dua','روحي وأخلاقي: أدعيتي'],
 ['deen-wudu','روحي وأخلاقي: الوضوء والصلاة'],
 ['books-kalila','مكتبتي: كليلة ودمنة'],
 ['books-juha','مكتبتي: حكايات جحا'],
 ['books-sindbad','مكتبتي: السندباد البحري'],
 ['books-olama','مكتبتي: علماء المسلمين'],
 ['azhar-u1','منهج الأزهر: دروس الوحدة ١'],
 ['azhar-u2','منهج الأزهر: دروس الوحدة ٢'],
 ['azhar-u3','منهج الأزهر: دروس الوحدة ٣'],
 ['game-g14','لعبة: رتّب الوضوء'],
 ['game-g18','لعبة: من أنا؟'],
 ['game-g19','لعبة: صح ولا غلط'],
 ['game-g24','لعبة: أسماء الله الحسنى'],
 ['aql','عقلي ونفسي: دورة عقل مصطفى (١٢ درس)'],
 ['deen-daily','روحي وأخلاقي: خُلق وذكر اليوم']
];
window.jmApprovals=function(){try{return JSON.parse(localStorage.getItem('jm.approvals')||'{}')}catch(e){return {}}};
window.jmApproved=function(k){return jmApprovals()[k]===1};
window.jmSetApproved=function(k,v){var o=jmApprovals();if(v)o[k]=1;else delete o[k];try{localStorage.setItem('jm.approvals',JSON.stringify(o))}catch(e){}};
window.jmReviewOk=function(k){return (window.jmPM&&window.jmPM())||jmApproved(k)};
