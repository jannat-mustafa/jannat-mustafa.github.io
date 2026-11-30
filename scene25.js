(function(){
var q=new URLSearchParams(location.search),LES=+(q.get('l')||1),$=function(i){return document.getElementById(i)};
var CH=[{id:'cA',img:'img3/closed.webp',eyes:[[.385,.475],[.612,.475]],mouth:[.495,.588],skin:'#e0a07a',mw:.1,ew:.1},
        {id:'cB',img:'img3/adam.webp',eyes:[[.393,.381],[.604,.381]],mouth:[.508,.481],skin:'#d98f66',mw:.095,ew:.1,flip:0}];
CH.forEach(function(c,n){var d=$(c.id);var h='<img src="'+c.img+'" alt="">';
 h+='<div class="mo" style="left:'+c.mouth[0]*100+'%;top:'+c.mouth[1]*100+'%;width:'+c.mw*130+'%;height:'+c.mw*50+'%"></div>';
 c.eyes.forEach(function(e){h+='<div class="lid" style="left:'+e[0]*100+'%;top:'+(e[1]-.004)*100+'%;width:'+c.ew*100+'%;height:'+c.ew*46+'%;background:'+c.skin+'"></div>'});
 h+='<div class="nm"><span id="nm'+n+'"></span></div>';d.innerHTML=h;c.el=d;c.mo=d.querySelector('.mo');c.lids=d.querySelectorAll('.lid');c.t0=n*1.7;c.blinkAt=2+n});
var items=[],i=0,au=null,run=false,sp=[],speaker=-1,amp=0,ana=null,data=null,ac=null,t=0;
function setAmp(){if(!ana)return false;ana.getByteTimeDomainData(data);var m=0;for(var k=0;k<data.length;k++){var v=Math.abs(data[k]-128)/128;if(v>m)m=v}amp=Math.min(1,m*2.4);return true}
function show(k){i=k;var it=items[k];$('en').textContent=it.en;$('ar').textContent=it.ar;$('cnt').textContent=(k+1)+'/'+items.length;[].forEach.call(document.querySelectorAll('.dots i'),function(d,j){d.classList.toggle('on',j===k)});speaker=it.sp}
function stop(){if(au){au.onended=null;au.pause()}speaker=-1;amp=0}
function say(k){stop();if(k>=items.length){run=false;$('pl').textContent='↻ أعد المشهد';$('qz').style.display='block';return}
 show(k);var it=items[k];au=new Audio(it.a);
 try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();var src=ac.createMediaElementSource(au);ana=ana||ac.createAnalyser();ana.fftSize=512;data=data||new Uint8Array(512);src.connect(ana);ana.connect(ac.destination)}catch(e){ana=null}
 au.onended=function(){speaker=-1;amp=0;if(run)setTimeout(function(){say(k+1)},500)};var r=au.play();if(r&&r.catch)r.catch(function(){speaker=-1;run=false})}
$('pl').onclick=function(){if(ac&&ac.state==='suspended')ac.resume();if(run){run=false;stop();this.textContent='▶ كمّل';return}run=true;this.textContent='⏸ وقّف';say(this.textContent.indexOf('أعد')>-1?0:i)};
$('nx').onclick=function(){run=false;stop();$('pl').textContent='▶ شغّل المشهد';show(Math.min(items.length-1,i+1))};
$('pv').onclick=function(){run=false;stop();$('pl').textContent='▶ شغّل المشهد';show(Math.max(0,i-1))};
fetch('courses/english.json').then(function(r){return r.json()}).then(function(d){var l=d.lessons[LES-1];l.dialogue.forEach(function(x){if(sp.indexOf(x.s)<0)sp.push(x.s)});
 items=l.dialogue.map(function(x){return{en:x.en,ar:x.ar,sp:sp.indexOf(x.s)%2,a:x.a.replace('en2/','en2v/')}});
 $('nm0').textContent=sp[0];$('nm1').textContent=sp[1]||'';$('ttl').textContent=LES+'. '+l.title;$('bk').href='course.html?c=english&l='+LES;$('qa').href='course.html?c=english&l='+LES+'&quiz=1';
 var ds=$('dots');items.forEach(function(){ds.appendChild(document.createElement('i'))});show(0);window.READY=1});
window.__say=function(k){run=false;show(k);window.__fake=1};
var last=performance.now(),sm=0;
function frame(now){var dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
 var talking=speaker>=0&&((au&&!au.paused)||window.__fake);
 if(talking){if(!(ana&&ac&&ac.state==='running'&&setAmp()&&amp>.015)){amp=Math.max(0,.45+.45*Math.sin(t*15)+.1*Math.sin(t*23))}}else amp*=.7;
 sm+=(amp-sm)*.5;
 CH.forEach(function(c,n){var on=speaker===n,ph=t+c.t0;
  var bob=Math.sin(ph*2)*3+(on?-Math.abs(Math.sin(ph*5))*5*sm:0),rot=Math.sin(ph*.9)*.6+(on?Math.sin(ph*3.2)*1.4:0),sc=on?1.05:1;
  c.cur=(c.cur||1)+(sc-(c.cur||1))*.12;
  c.el.style.transform='translateY('+bob+'px) rotate('+rot+'deg) scale('+c.cur+','+(c.cur*(1+(on?sm*.012:0)))+')';
  c.el.style.zIndex=on?2:1;
  var m=on?sm:0;c.mo.style.opacity=m>.06?1:0;c.mo.style.transform='translate(-50%,-50%) scaleY('+(.3+m*1.0)+') scaleX('+(.85+m*.2)+')';
  var bl=0;if(t>c.blinkAt){var e=t-c.blinkAt;if(e<.16)bl=Math.sin(e/.16*Math.PI);else{c.blinkAt=t+2+Math.random()*3}}
  for(var k=0;k<c.lids.length;k++)c.lids[k].style.transform='translate(-50%,-50%) scaleY('+bl+')'});
 requestAnimationFrame(frame)}
requestAnimationFrame(frame)})();
