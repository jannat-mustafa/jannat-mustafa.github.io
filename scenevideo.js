(function(){
var q=new URLSearchParams(location.search),LES=+(q.get('l')||1),$=function(i){return document.getElementById(i)};
var items=[],cfg=null,ci=0,vd=$('vd'),started=false,next=0,lines=[],au=null,run=false;
function show(k){var it=items[k];$('en').textContent=it.en;$('ar').textContent=it.ar;$('cnt').textContent=(k+1)+'/'+items.length;[].forEach.call(document.querySelectorAll('.dots i'),function(d,j){d.classList.toggle('on',j===k)})}
function loadClip(n){var c=cfg.clips[n];ci=n;lines=c.lines.slice();next=0;vd.src=c.src;vd.currentTime=0;vd.defaultPlaybackRate=c.rate||1;vd.playbackRate=c.rate||1}
function playAudio(k){if(au){au.onended=null;au.pause()}show(k);au=new Audio(items[k].a);var r=au.play();if(r&&r.catch)r.catch(function(){})}
vd.addEventListener('timeupdate',function(){if(!run)return;while(next<lines.length&&vd.currentTime>=lines[next].at){playAudio(lines[next].k);next++}});
vd.addEventListener('error',function(){if(ci===0){location.replace('scene25_fallback.html?l='+LES)}else if(run){run=false;$('pl').textContent='↻ أعد المشهد';$('qz').style.display='block'}});
function afterClip(){if(!run)return;if(au&&!au.paused&&!au.ended){setTimeout(afterClip,150);return}if(ci+1<cfg.clips.length){loadClip(ci+1);vd.play()}else{run=false;$('pl').textContent='↻ أعد المشهد';$('qz').style.display='block'}}
vd.addEventListener('ended',afterClip);
$('pl').onclick=function(){if(run){run=false;vd.pause();if(au)au.pause();this.textContent='▶ كمّل';return}
 var again=this.textContent.indexOf('أعد')>-1;if(again||!started){loadClip(0);started=true;$('qz').style.display='none'}
 run=true;this.textContent='⏸ وقّف';vd.play();if(au&&au.currentTime>0&&!au.ended&&!again)au.play()};
$('nx').onclick=function(){run=false;vd.pause();if(au)au.pause();$('pl').textContent='▶ شغّل المشهد';var k=0;for(var j=0;j<items.length;j++)if($('en').textContent===items[j].en)k=j;show(Math.min(items.length-1,k+1))};
$('pv').onclick=function(){run=false;vd.pause();if(au)au.pause();$('pl').textContent='▶ شغّل المشهد';var k=0;for(var j=0;j<items.length;j++)if($('en').textContent===items[j].en)k=j;show(Math.max(0,k-1))};
Promise.all([fetch('courses/english.json').then(function(r){return r.json()}),fetch('video/lessons.json').then(function(r){return r.json()})]).then(function(rs){var d=rs[0],V=rs[1];
 if(!V[LES]){location.replace('scene25_fallback.html?l='+LES);return}
 var pr=new Image();
 cfg=V[LES];var l=d.lessons[LES-1],sp=[];l.dialogue.forEach(function(x){if(sp.indexOf(x.s)<0)sp.push(x.s)});
 items=l.dialogue.map(function(x){return{en:x.en,ar:x.ar,a:x.a.replace('en2/','en2v/')}});
 $('ttl').textContent=LES+'. '+l.title;$('bk').href='course.html?c=english&l='+LES;$('qa').href='course.html?c=english&l='+LES+'&quiz=1';
 var ds=$('dots');items.forEach(function(){ds.appendChild(document.createElement('i'))});vd.src=cfg.clips[0].src;vd.defaultPlaybackRate=cfg.clips[0].rate||1;show(0);window.READY=1});
})();
