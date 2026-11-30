// جنة مصطفى - نواة الألعاب المشتركة (قفل الورد، النجوم، نقاط الحكمة، مؤقّت)
(function(){
var AR='٠١٢٣٦٧٨٩٤٥';
AR='٠١٢٣٤٥٦٧٨٩';
function num(n){return String(n).replace(/\d/g,function(d){return AR[+d]})}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function today(){return new Date().toLocaleDateString('sv')}
function st(){try{return JSON.parse(localStorage.getItem('jm.v1')||'{}')}catch(e){return{}}}
function save(patch){var s=st();for(var k in patch){if(k==='best'){s.best=s.best||{};for(var g in patch.best)s.best[g]=patch.best[g]}else s[k]=patch[k]}try{localStorage.setItem('jm.v1',JSON.stringify(s))}catch(e){}}
function unlocked(){return (window.jmPM&&window.jmPM())||st().doneDate===today()}
function glimit(){var s=st();return s.glimit==null?30:+s.glimit}
function glog(add){var s=st(),g=s.glog||{},d=today();if(add)g[d]=(g[d]||0)+add;var ks=Object.keys(g);if(ks.length>40)ks.sort().slice(0,ks.length-40).forEach(function(k){delete g[k]});s.glog=g;try{localStorage.setItem('jm.v1',JSON.stringify(s))}catch(e){}return g[d]||0}
function gused(){var s=st(),g=s.glog||{};return g[today()]||0}
function ovlay(id,ttl,msg,btns){if(document.getElementById(id))return;var bg=el('div');bg.id=id;bg.style.cssText='position:fixed;inset:0;z-index:99998;background:#e9f7ef;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;direction:rtl';
 var h=el('div',null,ttl);h.style.cssText='font-size:26px;font-weight:700;color:#1b7a4b';var p=el('div',null,msg);p.style.cssText='font-size:17px;color:#1f2d24;max-width:330px';
 bg.appendChild(h);bg.appendChild(p);btns.forEach(function(b){bg.appendChild(b)});document.body.appendChild(bg);return bg}
function bigBtn(t,fn){var b=el('button',null,t);b.style.cssText='font:inherit;font-size:20px;border:0;border-radius:14px;padding:14px 28px;background:#1b7a4b;color:#fff';b.onclick=fn;return b}
function lnkBtn(t,fn){var b=el('button',null,t);b.style.cssText='font:inherit;font-size:15px;border:0;background:none;color:#1b7a4b;text-decoration:underline';b.onclick=fn;return b}
function gate(V,homeHref){
 if(unlocked()){if(!(window.jmPM&&window.jmPM())&&glimit()>0&&gused()>=glimit()*60){
  V.textContent='';var c2=el('div','jm-card jm-lock');c2.appendChild(el('div','jm-bigemoji','🌟'));c2.appendChild(el('h3',null,'خلّصنا وقت اللعب النهارده'));
  c2.appendChild(el('p','jm-lockmsg','لعبت '+num(glimit())+' دقيقة. بكرة نلعب تاني إن شاء الله — دلوقتي وقت الدروس أو الورد.'));
  var hb=el('a','jm-btn','🏠 الرئيسية');hb.href=homeHref||'../app.html';hb.style.cssText='display:block;text-decoration:none;text-align:center;margin-top:8px';c2.appendChild(hb);
  var pb=el('button','jm-btn jm-sec','👨‍👩‍👦 أنا الوالد');pb.style.marginTop='8px';pb.onclick=function(){if(window.jmAskPin)window.jmAskPin(function(sh,bg){bg.remove();location.reload()})};c2.appendChild(pb);
  V.appendChild(c2);return false}return true}
 V.textContent='';
 var c=el('div','jm-card jm-lock');c.appendChild(el('div','jm-bigemoji','🔒'));c.appendChild(el('h3',null,'الألعاب لسه مقفولة'));
 c.appendChild(el('p','jm-lockmsg','عشان تلعب لازم تخلّص وردك الأول: اقرأ خمس مرّات، واسمع خمس مرّات، وبعدين الألعاب تتفتحلك.'));
 var b=el('a','jm-btn','📖 روح للورد');b.href=homeHref||'../app.html#wird';b.style.cssText='display:block;text-decoration:none;text-align:center';c.appendChild(b);
 var p=el('button','jm-btn jm-sec','👨‍👩‍👦 أنا الوالد');p.style.marginTop='8px';p.onclick=function(){if(window.jmAskPin)window.jmAskPin(function(sh,bg){bg.remove();location.reload()})};c.appendChild(p);
 V.appendChild(c);return false}
function best(g){return (st().best||{})[g]||0}
function record(g,stars,pts){var s=st(),b=s.best||{};var patch={};if((b[g]||0)<stars){patch.best={};patch.best[g]=stars}var p=(s.points||0)+pts;patch.points=p;save(patch);return p}
function timer(sec,onEnd){var left=sec;
 function fmt(){var m=Math.max(left,0);return '⏱ '+num(Math.floor(m/60))+':'+num(String(m%60).padStart(2,'0'))}
 var chip=el('div','g-timer',fmt());
 var iv=setInterval(function(){left--;chip.textContent=fmt();if(left<=10)chip.classList.add('low');if(left<=0){stop();onEnd()}},1000);
 function stop(){clearInterval(iv)}return{el:chip,stop:stop,left:function(){return left}}}
function end(V,o){
 V.textContent='';var total=record(o.game,o.stars,o.pts);
 var c=el('div','cp-c');c.appendChild(el('div','cp-star','★'.repeat(o.stars)+'☆'.repeat(3-o.stars)));
 c.appendChild(el('p',null,o.msg));
 if(o.sentence){var sc=el('div','g-sentence',o.sentence);if(o.ltr)sc.style.direction='ltr';c.appendChild(sc)}
 c.appendChild(el('p','g-pts','🌟 نقاط الحكمة: '+num(total)));
 V.appendChild(c);
 var a=el('button','cp-nx','العب مرة ثانية');a.onclick=o.replay;V.appendChild(a);
 var h=el('button','cp-nx','🏠 الرئيسية');h.style.cssText='margin-top:8px;background:#fff;color:#1b7a4b;border:2px solid #1b7a4b';h.onclick=function(){location.href='../'};V.appendChild(h)}
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var css=document.createElement('style');css.textContent='.g-timer{position:fixed;top:8px;left:8px;z-index:8000;background:#fff;border-radius:12px;padding:4px 12px;font-size:16px;box-shadow:0 1px 4px #0003;color:#1f2d24}.g-timer.low{background:#ffd5d5;color:#b3261e;font-weight:700}.g-packs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.g-pack{border:0;border-radius:16px;padding:14px 4px;background:#fff;box-shadow:0 2px 4px #0002;font:inherit;font-size:15px;color:#222;min-height:70px}.g-pack b{display:block;font-size:24px}.g-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.g-card{border:0;border-radius:14px;min-height:84px;font:inherit;font-size:17px;background:#2a9d8f;color:#fff;box-shadow:0 2px 4px #0002;padding:6px}.g-card.open{background:#fff;color:#173;border:2px solid #2a9d8f;font-weight:700}.g-card.done{background:#c9f2d6;color:#173;border:2px solid #2a9d52;font-weight:700;opacity:.85}.g-cont{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.g-cont.b2{grid-template-columns:1fr 1fr}.g-bin{border:2px dashed #8fb8a6;border-radius:16px;min-height:96px;background:#fff;font:inherit;font-size:16px;color:#173;padding:8px 4px}.g-bin b{display:block;font-size:26px}.g-bin.hit{border-color:#2a9d52;background:#c9f2d6}.g-big{display:block;margin:14px auto;border:0;border-radius:18px;background:#fff6dd;box-shadow:0 2px 6px #0002;font:inherit;font-size:24px;font-weight:700;color:#173;padding:22px 30px;min-width:60%}.g-big small{display:block;font-size:15px;font-weight:400;color:#555;margin-top:4px}.g-shake{animation:gsh .4s}.g-pop{animation:gpop .3s}@keyframes gsh{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}@keyframes gpop{0%{transform:scale(.85)}60%{transform:scale(1.07)}100%{transform:scale(1)}}.g-pts{font-weight:700;color:#8a5a00}.g-sentence{background:#e8f5ec;border-radius:12px;padding:12px;font-size:19px;font-weight:700;color:#173;margin:8px 0;text-align:center}.g-hint{font-size:14px;color:#7a5c14;margin:6px 0;min-height:20px;text-align:center}.g-count{text-align:center;color:#5b6b61;font-size:14px;margin:4px 0}';
document.head.appendChild(css);
var warned15=false,warnedEnd=false;
setInterval(function(){
 if(document.hidden||(window.jmPM&&window.jmPM())||!unlocked())return;
 var lim=glimit();if(lim<=0)return;
 var used=glog(5);
 if(used>=900&&!warned15){warned15=true;
  var b0=bigBtn('🤸 افتح ركن الحركة',function(){location.href='../haraka.html'});var b1=bigBtn('✅ خلاص اتحركت',function(){var g=document.getElementById('jm-brk');if(g)g.remove()});
  ovlay('jm-brk','🤸 استراحة حركة!','لعبت ربع ساعة — قوم اتحرك ٥ دقايق: امشِ في المكان، افتح ذراعيك، وخد نفس عميق. وبعدين ارجع كمّل.',[b0,b1])}
 if(lim*60-used<=300&&used<lim*60&&!warnedEnd){warnedEnd=true;
  var t=el('div',null,'⏳ فاضل ٥ دقايق ونرتاح يا بطل 💚');t.style.cssText='position:fixed;top:48px;left:50%;transform:translateX(-50%);z-index:99999;background:#1b7a4b;color:#fff;border-radius:14px;padding:10px 16px;font-size:16px;box-shadow:0 2px 8px #0004';document.body.appendChild(t);setTimeout(function(){t.remove()},7000)}
 if(used>=lim*60&&!document.getElementById('jm-rest')){
  var h1=bigBtn('🏠 الرئيسية',function(){location.href='../'});
  var p1=lnkBtn('👨‍👩‍👦 أنا الوالد',function(){if(window.jmAskPin)window.jmAskPin(function(sh,b2){b2.remove();var g=document.getElementById('jm-rest');if(g)g.remove()})});
  ovlay('jm-rest','🌟 ما شاء الله عليك!','خلّصنا وقت اللعب النهارده. بكرة نلعب تاني — دلوقتي ممكن تقرأ وردك أو تسمع الأذكار.',[h1,p1])}
},5000);
function revgate(V,key){
 if(window.jmReviewOk&&!window.jmReviewOk('game-'+key)){
  V.textContent='';var c=el('div','jm-card jm-lock');c.appendChild(el('div','jm-bigemoji','🔒'));c.appendChild(el('h3',null,'اللعبة دي بيتراجع حاليًا'));
  c.appendChild(el('p','jm-lockmsg','لسه تحت مراجعة الوالد، وهتتفتح بعد الاعتماد بإذن الله.'));V.appendChild(c);return false}
 return true}
window.JMG={num:num,el:el,gate:gate,revgate:revgate,timer:timer,end:end,sh:sh,best:best,today:today,st:st,glog:glog,gused:gused,glimit:glimit};
})();
