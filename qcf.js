(function(){
var ok=false;try{ok=CSS.supports('font-tech(color-COLRv1)')}catch(e){}
if(!ok){try{var m=navigator.userAgent.match(/(Chrome|Chromium)\/(\d+)/);ok=!!m&&+m[2]>=98&&!/Firefox/.test(navigator.userAgent)}catch(e){}}
window.jmColr=ok;
if(!ok)document.documentElement.className+=' jm-nocolr';
var made={};
window.jmFont=function(p,tj){var col=tj&&ok,fam=(col?'QT':'QP')+p;
 if(!made[fam]){made[fam]=1;var st=document.createElement('style');st.textContent='@font-face{font-family:'+fam+';src:url(fonts/'+(col?'v4':'v1')+'/p'+p+'.woff2) format("woff2");font-display:block}';document.head.appendChild(st)}
 return fam+',KFHafs,serif'};
window.jmFam=function(p,tj){return window.jmFont(p,tj).split(',')[0]};
window.jmGl=function(w,tj){return(tj&&ok)?w[5]:w[4]};
window.jmLegend=[['#09b000','غُنّة أو إخفاء: صوت لطيف من الأنف'],['#ce9e00','مدّ طبيعي: نطوّل الصوت حركتين'],['#ff7b00','مدّ جائز: ممكن نطوّله ٢ أو ٤ أو ٦'],['#f40000','مدّ واجب: نطوّله ٤ أو ٥ حركات'],['#b50000','مدّ لازم: نطوّله ٦ حركات'],['#2fadff','قلقلة: الحرف يهتزّ ويرتدّ'],['#a3a5a5','حروف لا تُنطق']];
window.jmLegendNote='تجريبي: ألوان التجويد من خطوط Quran.com، ومعاني الألوان هنا مُستنتَجة بمقارنة البيانات ولم تُراجَع بعد من المراجع';
})();
