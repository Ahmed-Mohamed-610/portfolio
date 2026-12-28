'use strict';
// Progressive enhancements on the original portfolio, independent of its data and links.
(() => {
  let collection=projects, showcased=0, layout='show', tabs;
  const byId=id=>document.getElementById(id);
  const svgSearch='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg>';
  const demoIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>';
  const caseIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4zm4 4h8m-8 4h8m-8 4h5"/></svg>';
  const toolsList=[['Python','Py','#6fbaf2'],['JavaScript','JS','#eecf67'],['Flask','Fl','#9db0d3'],['Flutter','F','#62baff'],['FastAPI','FA','#55e1bc'],['OpenCV','CV','#b0a3ff'],['Power BI','BI','#f5cf59'],['Machine learning','ML','#7ed9c2']];
  const isReduced=()=>root.dataset.motion==='paused'||matchMedia('(prefers-reduced-motion: reduce)').matches;
  function updateShowcase(i,userAction=false){
    if(!collection.length)return;
    showcased=(i+collection.length)%collection.length;
    const p=collection[showcased],r=release(p),im=byId('showcase-image');
    im.src='assets/'+p.image;
    im.alt=title(p)+' — '+P(p.evidence);
    byId('showcase-image-button').setAttribute('aria-label',T('View project details: ','افتح تفاصيل المشروع: ')+title(p));
    byId('showcase-project').textContent=title(p);
    byId('showcase-file').textContent='project / '+p.image.replace(/\.[^.]+$/,'');
    byId('showcase-counter').textContent=String(showcased+1).padStart(2,'0')+' / '+String(collection.length).padStart(2,'0');
    byId('showcase-stack').textContent=p.tool;
    byId('showcase-question').textContent=P(p.question);
    byId('showcase-metric').textContent=p.metric;
    byId('showcase-caption').textContent=P(p.caption);
    const check=byId('showcase-verification');
    if(check)check.innerHTML='<span class="verification-tag">'+esc(P(r.state))+'</span>'+(r.verification?'<a href="'+esc(r.verification)+'" target="_blank" rel="noopener noreferrer">'+esc(T('CI evidence','نتائج الاختبارات'))+'</a>':'');

    byId('showcase-actions').innerHTML='<button type="button" id="showcase-open-case" class="button primary">'+caseIcon+'<span>'+esc(T('View project details','شوف تفاصيل المشروع'))+'</span></button>'+
      (r.demo?'<a class="button secondary" href="'+esc(localDemo(r.demo))+'" target="_blank" rel="noopener noreferrer">'+demoIcon+'<span>'+esc(T('Live demo','جرّب الـDemo'))+'</span></a>':
      r.reportViewer?'<a class="button secondary" href="'+esc(localDemo(r.reportViewer))+'" target="_blank" rel="noopener noreferrer">'+demoIcon+'<span>'+esc(T('Report explorer','عرض التقرير'))+'</span></a>':
      r.github||r.caseStudy?'<a class="button secondary" href="'+esc(r.github||r.caseStudy)+'" target="_blank" rel="noopener noreferrer">'+esc(T('GitHub','GitHub'))+'</a>':'');
    byId('showcase-open-case').onclick=e=>openCase(p,e.currentTarget);
    byId('showcase-image-button').onclick=e=>openCase(p,e.currentTarget);
    if(!tabs)tabs=byId('showcase-tabs');
    const previousTab=tabs.querySelector(':focus')?.dataset.projectIndex;
    tabs.innerHTML=collection.map((v,n)=>'<button type="button" data-project-index="'+n+'" class="showcase-tab" aria-pressed="'+String(n===showcased)+'"><img src="assets/'+esc(v.image)+'" alt="" width="42" height="28" loading="lazy"><span>'+esc(title(v))+'</span></button>').join('');
    tabs.querySelectorAll('button').forEach(btn=>btn.onclick=()=>updateShowcase(Number(btn.dataset.projectIndex),true));
    const active=tabs.querySelector('[aria-pressed=true]');
    if(!userAction&&active){
      requestAnimationFrame(()=>{
        if(!active.isConnected||!tabs.clientWidth)return;
        const r=active.getBoundingClientRect(),view=tabs.getBoundingClientRect();
        if(r.left<view.left||r.right>view.right)tabs.scrollLeft+=(r.left+r.right-view.left-view.right)/2;
      });
    }
    if(previousTab!==undefined && userAction)active?.focus({preventScroll:true});
    if(userAction){if(active){const a=active.getBoundingClientRect(),b=tabs.getBoundingClientRect();let delta=0;if(a.left<b.left+5)delta=a.left-b.left-8;else if(a.right>b.right-5)delta=a.right-b.right+8;if(delta)tabs.scrollBy({left:delta,behavior:isReduced()?'instant':'smooth'});}if(!isReduced()) {
      im.animate([{opacity:.35,transform:'scale(.985)'},{opacity:1,transform:'none'}],{duration:360,easing:'cubic-bezier(.18,.8,.25,1)'});
      byId('showcase-project').animate([{opacity:.2,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'ease-out'});
    }}
  }
  byId('showcase-prev').onclick=()=>updateShowcase(showcased-1,true);
  byId('showcase-next').onclick=()=>updateShowcase(showcased+1,true);
  byId('showcase-tabs').addEventListener('keydown',e=>{
    if(!e.target.matches('.showcase-tab')) return;
    const sign=ar?-1:1;
    if(e.key==='ArrowRight'){e.preventDefault();updateShowcase(showcased+sign,true)}
    if(e.key==='ArrowLeft'){e.preventDefault();updateShowcase(showcased-sign,true)}
    if(e.key==='Home'){e.preventDefault();updateShowcase(0,true)}
    if(e.key==='End'){e.preventDefault();updateShowcase(collection.length-1,true)}
  });
  function setLayout(v){
    layout=v;
    byId('showcase').hidden=layout!=='show'||!collection.length;
    byId('grid').hidden=layout==='show'&&collection.length>0;
    byId('show-view').setAttribute('aria-pressed', String(layout==='show'));
    byId('showcase-next').disabled=byId('showcase-prev').disabled=collection.length<2;
    byId('grid').classList.toggle('list-mode',layout==='list');
    byId('grid-view').setAttribute('aria-pressed',String(layout==='grid'));
    byId('list-view').setAttribute('aria-pressed',String(layout==='list'));
    try{localStorage.setItem('ak-project-layout',layout)}catch{}
  }
  try{const last=localStorage.getItem('ak-project-layout');if(['show','list','grid'].includes(last))layout=last}catch{}
  window.addEventListener('selection',({detail})=>{
    const previous=collection[showcased];
    collection=detail;
    const i=collection.indexOf(previous);
    setLayout(layout);
    updateShowcase(Math.max(0,i));
    if(i<0)tabs.scrollLeft=0;
  });
  byId('show-view').onclick=()=>setLayout('show');
  setLayout(layout);
  byId('grid-view').onclick=()=>setLayout('grid');
  byId('list-view').onclick=()=>setLayout('list');
  function toolkit(){
    byId('toolkit-buttons').innerHTML=toolsList.map(([name,initials,color])=>'<button type="button" data-tech="'+esc(name)+'" aria-label="'+esc(T('Find projects using ','شوف المشاريع اللي بتستخدم ')+name)+'"><span class="tool-symbol" aria-hidden="true" style="--tool-color:'+color+'">'+initials+'</span>'+esc(name)+'</button>').join('');
    byId('toolkit-buttons').querySelectorAll('button').forEach(b=>b.onclick=()=>{
      category=0;query=b.dataset.tech;byId('project-search').value=query;
      renderFilters();renderProjects();byId('project-search').scrollIntoView({block:'center',behavior:isReduced()?'instant':'smooth'});byId('project-search').focus({preventScroll:true});
    });
  }
  const spot = e=>{
    if(e.pointerType==='touch'||isReduced())return;
    let card=e.target.closest('.project-card,.skill-card');
    if(!card)return;let r=card.getBoundingClientRect();
    card.style.setProperty('--mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');
    card.style.setProperty('--my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%');
  };
  document.addEventListener('pointermove',spot,{passive:true});
  // It is possible to select an evidence image directly without opening another page.
  // Preserve every original evidence href; the image itself opens the corresponding original.
  function enhanceCase(){
    const container=byId('case-content'),p=activeCase;
    const inner=container.querySelector('.case-inner');
    if(!p||!inner||inner.dataset.enhanced)return;
    inner.dataset.enhanced='true';
    const r=release(p);
    const shot=container.querySelector('.case-shot'), mainLink=shot?.querySelector('a'),img=mainLink?.querySelector('img'),caption=shot?.querySelector('figcaption');
    if(shot&&img&&caption&&mainLink){
      const variants=[[p.image,T('Main view','الواجهة الرئيسية'),P(p.evidence)]];
      for(const [f,label] of [[r.mobileImage,T('Mobile','الموبايل')],[r.resultImage,T('Result','النتيجة')],[r.evaluation,T('Evaluation','التقييم')],[r.historicalImage,T('Earlier view','صورة من نسخة قديمة')],[r.original,T('Original','الأصلية')]])if(f&&!variants.some(x=>x[0]===f))variants.push([f,label,label]);
      if(r.gallery?.length) for(const g of r.gallery)if(!variants.some(x=>x[0]===g.image))variants.push([g.image,P(g.label),P(g.label)]);
      if(variants.length>1){
        const bar=document.createElement('div');bar.className='case-story-tabs';bar.setAttribute('role','group');bar.setAttribute('aria-label',T('Select evidence image','اختار صورة من المشروع'));
        bar.innerHTML=variants.map(([f,label],n)=>'<button type="button" data-variant="'+n+'" aria-pressed="'+String(n===0)+'">'+esc(label)+'</button>').join('');
        shot.insertBefore(bar,mainLink);
        bar.querySelectorAll('button').forEach(b=>b.onclick=()=>{
          const [f,label,description]=variants[Number(b.dataset.variant)];
          mainLink.href='assets/'+f;img.src='assets/'+f;img.alt=title(p)+' — '+description;caption.textContent=description;
          bar.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
          if(!isReduced())img.animate([{opacity:.55},{opacity:1}],{duration:250});
        });
      }
    }
    const related=collection.includes(p)?collection:projects;
    if(related.length<2)return;
    const pos=related.indexOf(p);
    const prevProject=related[(pos+related.length-1)%related.length];
    const nextProject=related[(pos+1)%related.length];
    const nav=document.createElement('div');nav.className='case-nav';nav.innerHTML='<button type="button" id="case-previous">'+esc(T('Previous: ','المشروع اللي قبل: ')+title(prevProject))+'</button><button type="button" id="case-next">'+esc(T('Next: ','المشروع اللي بعد: ')+title(nextProject))+'</button>';
    container.querySelector('.case-inner').append(nav);
    byId('case-previous').onclick=()=>openCase(prevProject);
    byId('case-next').onclick=()=>openCase(nextProject);
  }
  new MutationObserver(enhanceCase).observe(byId('case-content'),{childList:true,subtree:true});
  let lastLab=null;
  const labProjects=[{index:0,title:['AI Puzzle Studio','AI Puzzle Studio'],detail:['Solve an 8-puzzle or Sudoku and compare actual algorithm performance.','حل لغز الـ8-puzzle أو Sudoku وقارن نتايج الخوارزميات بنفسك.'],label:['Algorithms','الخوارزميات']},{index:4,title:['MediTrack','MediTrack'],detail:['Explore the compiled mobile-style medication organizer with fictional data.','جرّب نسخة الويب لتنظيم الأدوية والمواعيد ببيانات تجريبية.'],label:['Mobile app','تطبيق موبايل']},{index:7,title:['DEPI Report Explorer','عرض تقرير DEPI'],detail:['Navigate five published Power BI dashboard captures and read the results.','شوف 5 صور من داشبورد Power BI الأصلي واقرأ النتايج.'],label:['Data & BI','تحليل البيانات']}];
  function renderLab(){
    byId('lab-grid').innerHTML=labProjects.map((item,n)=>{const p=projects[item.index],r=release(p),url=localDemo(r.demo||r.reportViewer);return '<article class="lab-card"><button type="button" class="lab-shot" data-lab="'+n+'" aria-label="'+esc(T('Try ','جرّب ')+P(item.title))+'"><img src="assets/'+esc(p.image)+'" alt="'+esc(P(p.evidence))+'" loading="lazy"><span class="lab-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 5 12 7-12 7z"/></svg></span></button><div class="lab-copy"><span class="stack-text">'+esc(P(item.label))+'</span><h4>'+esc(P(item.title))+'</h4><p>'+esc(P(item.detail))+'</p><div class="lab-actions"><button class="button primary" type="button" data-lab="'+n+'">'+esc(T('Launch demo','شغّل الـDemo'))+'</button><a class="button secondary" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(T('Open in a new tab','افتحه في تبويب جديد'))+'</a></div></div></article>'}).join('');
    byId('lab-grid').querySelectorAll('[data-lab]').forEach(b=>b.onclick=()=>openLab(Number(b.dataset.lab),b));
  }
  function openLab(n,trigger){const item=labProjects[n];if(!item)return;const p=projects[item.index],r=release(p),url=localDemo(r.demo||r.reportViewer);lastLab=trigger;byId('lab-dialog-title').textContent=P(item.title);byId('lab-dialog-description').textContent=P(item.detail);byId('lab-newtab').href=url;const frame=byId('lab-frame');frame.title=P(item.title)+' — '+T('interactive demo','Demo تفاعلي');frame.src=url;byId('lab-dialog').showModal();byId('lab-close').focus();}
  byId('lab-close').onclick=()=>byId('lab-dialog').close();
  byId('lab-dialog').addEventListener('close',()=>{byId('lab-frame').removeAttribute('src');lastLab?.focus({preventScroll:true});lastLab=null});
  function localized(){
    updateShowcase(showcased,false);toolkit();renderLab();byId('lab-close').setAttribute('aria-label',T('Close live demo','اقفل الـDemo'));
    for(const [id,english,arabic] of [['showcase-prev','Previous project','المشروع السابق'],['showcase-next','Next project','المشروع التالي'],['showcase-tabs','Select showcased project','اختار مشروع'],['show-view','Showcase','Demo تفاعلي'],['grid-view','Grid layout','عرض كروت'],['list-view','List layout','عرض قائمة']]){
      byId(id).setAttribute('aria-label',T(english,arabic));if(byId(id).tagName==='BUTTON')byId(id).title=T(english,arabic);
    }
  }
  new MutationObserver(localized).observe(root,{attributes:true,attributeFilter:['lang']});
  localized();
  // Label the shortcut honestly for the current operating system.
  const mac=/Mac|iPhone|iPad/.test(navigator.platform);
  byId('palette-open').querySelector('kbd').textContent=mac?'⌘ K':'Ctrl K';
  // Keep count evidence accurate and static for assistive technology.
  const values=[...document.querySelectorAll('.proof-value')];
  if(!isReduced() && 'IntersectionObserver' in window){
    const io=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
      if(!isIntersecting)return;
      io.unobserve(target);
      if(isReduced())return;
      target.animate([{transform:'translateY(6px)',opacity:.65},{transform:'translateY(0)',opacity:1}],{duration:650,easing:'cubic-bezier(.18,.8,.25,1)'});
    }),{threshold:.4});values.forEach(x=>io.observe(x));
  }
})();
