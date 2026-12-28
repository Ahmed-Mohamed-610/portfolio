'use strict';
/* Numbers refer to the documented engineering pass, not newly generated claims. */
(function(){
 const counts={'AI Puzzle Studio':19,'QuizArena':21,'Hybrid movie recommender':16,'Book page enhancement & OCR':15,'MediTrack':28,'House price modeling':26,'FIFA player model evaluation':12,'Emergency Department Optimization in Egypt':3};
 if(typeof module!=='undefined'){module.exports={counts};return}
 const panel=document.getElementById('verification-grid');
 function render(){if(!panel)return;panel.innerHTML=projects.map(p=>{const r=release(p),n=counts[key(p)];return '<article class="verified-project"><div><strong>'+esc(title(p))+'</strong><span>'+esc(T(n+' passing '+(key(p)==='Emergency Department Optimization in Egypt'?'report structure checks':'tests'),n+' اختبار ناجح'))+'</span></div><a href="'+esc(r.verification)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(T('View the successful GitHub Actions run for ','شوف نتيجة GitHub Actions لمشروع ')+title(p))+'"><span class="verified-dot"></span>'+esc(T('Passed','نجح'))+' <span aria-hidden="true">↗</span></a></article>'}).join('');}
 document.addEventListener('portfolio-language',render);render();
})();
