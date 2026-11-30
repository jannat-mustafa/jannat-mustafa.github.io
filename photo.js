(function(){
window.jmPhoto=function(){try{return localStorage.getItem('jm_photo')||''}catch(e){return''}};
window.jmApplyPhoto=function(box){var p=window.jmPhoto();if(!box)return;if(p){box.innerHTML='';var i=document.createElement('img');i.src=p;i.alt='';i.style.cssText='width:100%;height:100%;border-radius:50%;object-fit:cover;border:3px solid #fff;box-sizing:border-box';box.appendChild(i)}else if(window.JM_ICONS)box.innerHTML=window.JM_ICONS.mascot};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
// editor shown inside a container (parent panel)
window.jmPhotoEditor=function(host,done){
 host.appendChild(el('div','jm-small','صورة مصطفى بدل الفارس (تُحفظ على هذا الجهاز فقط، ولا تُرفع إلى الإنترنت):'));
 var f=el('input');f.type='file';f.accept='image/*';f.style.margin='6px 0';host.appendChild(f);
 var wrap=el('div');wrap.style.display='none';host.appendChild(wrap);
 var cv=el('canvas');cv.width=240;cv.height=240;cv.style.cssText='width:160px;height:160px;border-radius:50%;display:block;margin:6px auto;border:3px solid #1b7a4b';wrap.appendChild(cv);
 function sl(lbl,min,max,val,step){var l=el('label');l.style.cssText='display:flex;gap:8px;align-items:center;font-size:14px';l.appendChild(el('span',null,lbl));var r=el('input');r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.style.flex='1';l.appendChild(r);wrap.appendChild(l);return r}
 var z=sl('تكبير',1,3,1,0.05),x=sl('يمين/يسار',-1,1,0,0.02),y=sl('فوق/تحت',-1,1,0,0.02);
 var img=null;
 function draw(c,size){var g=c.getContext('2d');c.width=c.height=size;g.fillStyle='#fff';g.fillRect(0,0,size,size);if(!img)return;var m=Math.min(img.width,img.height)/ +z.value,sx=(img.width-m)/2+ +x.value*(img.width-m)/2,sy=(img.height-m)/2+ +y.value*(img.height-m)/2;g.drawImage(img,sx,sy,m,m,0,0,size,size)}
 function redraw(){draw(cv,240)}
 [z,x,y].forEach(function(r){r.oninput=redraw});
 f.onchange=function(){var fl=f.files&&f.files[0];if(!fl)return;var u=URL.createObjectURL(fl),im=new Image();im.onload=function(){img=im;z.value=1;x.value=0;y.value=0;wrap.style.display='block';redraw();URL.revokeObjectURL(u)};im.onerror=function(){er.textContent='تعذّر فتح الصورة'};im.src=u};
 var er=el('div','jm-err');
 var sv=el('button','jm-btn','حفظ الصورة');sv.style.marginTop='8px';sv.onclick=function(){if(!img)return;var c=el('canvas');draw(c,256);try{localStorage.setItem('jm_photo',c.toDataURL('image/jpeg',.82));done&&done()}catch(e){er.textContent='تعذّر حفظ الصورة على الجهاز'}};wrap.appendChild(sv);
 if(window.jmPhoto()){var rm=el('button','jm-link','🗑 إزالة الصورة والرجوع للفارس');rm.onclick=function(){try{localStorage.removeItem('jm_photo')}catch(e){}done&&done()};host.appendChild(rm)}
 host.appendChild(er)};
})();
