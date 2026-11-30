(function(){
window.JM_SECS=[['mushaf','المصحف'],['tafsir','التفسير'],['wird','الورد'],['adhkar','الأذكار'],['stories','القصص والفيديوهات'],['games','الألعاب'],['quiz','المسابقات والألغاز'],['english','الإنجليزي'],['azhar','منهج الأزهر']];
window.jmPM=function(){try{return sessionStorage.getItem('jm_pm')==='1'}catch(e){return false}};
window.jmSetPM=function(v){try{if(v)sessionStorage.setItem('jm_pm','1');else sessionStorage.removeItem('jm_pm')}catch(e){}};
window.jmLocks=function(){try{return JSON.parse(localStorage.getItem('jm_lock'))||{}}catch(e){return{}}};
window.jmSaveLocks=function(o){try{localStorage.setItem('jm_lock',JSON.stringify(o))}catch(e){}};
window.jmLocked=function(sec){return !window.jmPM()&&!!window.jmLocks()[sec]};
window.jmPin=function(){try{return(JSON.parse(localStorage.getItem('jm.v1'))||{}).pin||'1234'}catch(e){return'1234'}};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
window.jmAskPin=function(ok){var bg=el('div','jm-sheet-bg'),sh=el('div','jm-sheet');bg.appendChild(sh);document.body.appendChild(bg);bg.onclick=function(e){if(e.target===bg)bg.remove()};
 var hd=el('div','jm-sheet-h');hd.appendChild(el('b',null,'👨‍👩‍👦 للوالدين'));var x=el('button','jm-x','✕');x.onclick=function(){bg.remove()};hd.appendChild(x);sh.appendChild(hd);
 var pi=el('input');pi.type='password';pi.inputMode='numeric';pi.maxLength=4;pi.placeholder='رمز الوالد (٤ أرقام)';pi.style.cssText='width:100%;box-sizing:border-box;min-height:44px;font-size:18px;border:1px solid #cfd8d2;border-radius:10px;padding:0 10px;margin:6px 0';
 var go=el('button','jm-btn','دخول'),er=el('div','jm-err');sh.appendChild(pi);sh.appendChild(go);sh.appendChild(er);
 go.onclick=function(){if(pi.value!==window.jmPin()){er.textContent='الرمز غير صحيح';return}window.jmSetPM(true);ok(sh,bg)}};
// guard for section pages
var sec=document.body&&document.body.getAttribute('data-sec');
if(sec&&window.jmLocked(sec)){document.body.innerHTML='<div class="jm-sec"><a class="back" href="./">🏠 الرئيسية</a><div class="jm-card jm-lock"><div class="jm-bigemoji">🔒</div><h2>هذا القسم مقفول الآن</h2><p class="jm-lockmsg">اطلب من ماما أو بابا يفتحه لك.</p></div></div>'}
})();
