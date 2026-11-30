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
function gate(V,homeHref){
 if(unlocked())return true;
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
window.JMG={num:num,el:el,gate:gate,timer:timer,end:end,sh:sh,best:best,today:today,st:st};
})();
