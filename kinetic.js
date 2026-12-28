// A single control bar for the sculpture, point field, earth and discipline map.
let sceneMode=0;
(() => {
  const $=s=>document.querySelector(s), L=T;
  const label=(selector,value)=>{
    const el=$(selector);
    el.setAttribute("aria-label",value);
    el.title=value;
  };
  const scenes=['#form','#field','#earth','#canvas-zone'];
  let loading=false,loaded=false,ice=0,violet=0;
  const names=[["Kinetic knot","المجسّم المتحرك"],["Particle wave","موجة الـParticles"],["Globe","الكرة الأرضية"],["Discipline map","خريطة التخصصات"]];
  function labels(){
    $('#scene-count').textContent=(sceneMode+1)+'/'+scenes.length;
    for(const [i,id] of ['#form','#field','#atlas','#network'].entries()){
      label(id,P(names[i])+(i===3?'':L(' · Drag or use the arrow keys',' · اسحب أو استخدم الأسهم')));
    }
    label('#scene',L('Next scene · ','الشكل اللي بعده · ')+P(names[(sceneMode+1)%scenes.length]));
    label('#reset',L('Reset view','رجّع الشكل للوضع الأول'));
    label('#expand',expanded?L('Exit full view','اقفل العرض المكبّر'):L('Full view','كبّر العرض'));
    $('#motion').title=$('#motion').getAttribute('aria-label');
    $('#hint').textContent=sceneMode===3?P(names[3]):L('Drag to rotate','اسحب عشان تلف الشكل');
    $('.drag').title=P(names[sceneMode]);
  }
  function script(src){
    return new Promise((resolve,reject)=>{
      const el=document.createElement('script');el.src=src;
      el.onload=resolve;el.onerror=reject;document.head.append(el);
    });
  }
  // The library and coordinate data are only needed if someone asks for the globe.
  async function switchScene(){
    if(loading)return;
    let next=(sceneMode+1)%scenes.length;
    if(next===2&&!loaded){
      loading=true;$('#scene').setAttribute('aria-busy','true');
      try{
        if(!window.THREE)await script('assets/three.min.js');
        if(typeof coast==='undefined')await script('land.js');
        await script('globe.js');
        loaded=true;
      }catch{next=3}
      loading=false;$('#scene').removeAttribute('aria-busy');
    }
    sceneMode=next;
    scenes.forEach((sel,i)=>$(sel).hidden=i!==next);
    labels();
    dirty=true;
    if(next===3)resizeNetwork();
    if(!paused)$(scenes[next]).animate([{opacity:.12,transform:'scale(.88) rotate(-6deg)'},{opacity:1,transform:'none'}],{duration:610,easing:'cubic-bezier(.15,.8,.18,1)'});
  }
  $('#scene').onclick=switchScene;
  $('#reset').onclick=()=>{
    if(sceneMode===3){px=py=angle=0;renderNetwork()}
    else $(['#form','#field','#atlas'][sceneMode]).dispatchEvent(new Event('resetart'));
  };
  document.addEventListener('portfolio-language',labels);
  let lastDiscipline=focusIndex;
  document.addEventListener('discipline',()=>{
    dirty=true;
    if(!paused&&sceneMode===0&&lastDiscipline!==focusIndex){
      targetY+=1.035;targetX+=.16;
    }
    lastDiscipline=focusIndex;
  });

  let canvas=$("#form"),inView=true,busy=false,dirty=true,worker=null,draw=null;
  let ax=0,ay=0,targetX=0,targetY=0,vx=0,vy=0,drag=null;
  let time=0,last=0,hoverX=0,hoverY=0,hovered=false,expanded=false;
  const compact=matchMedia("(max-width:760px)").matches;
  canvas.width=canvas.height=compact?740:1240;
  const stage=$('.space');
  labels();
  const restore=()=>{
    ax=ay=targetX=targetY=vx=vy=time=hoverX=hoverY=0;
    if(!paused){ax=-.16;ay=-.54}
    dirty=true;
  };
  const visibility=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;dirty=true});
  function connect(){
    visibility.observe(canvas);
    canvas.addEventListener('resetart',restore);
    canvas.onpointerdown=e=>{
      if(e.button!==0)return;
      canvas.setPointerCapture(e.pointerId);
      drag=[e.clientX,e.clientY,performance.now()];vx=vy=0;
    };
    canvas.onpointermove=e=>{
      if(!drag){
        if(e.pointerType==='mouse'&&!paused){
          hovered=true;
          hoverX=(e.offsetY/canvas.clientHeight-.5)*-.42;
          hoverY=(e.offsetX/canvas.clientWidth-.5)*.55;
        }
        return;
      }
      const now=performance.now(),speed=5/canvas.clientWidth,dt=Math.max(12,now-drag[2]);
      const dx=(drag[1]-e.clientY)*speed,dy=(e.clientX-drag[0])*speed;
      targetX+=dx;targetY+=dy;
      vx=dx/dt;vy=dy/dt;drag=[e.clientX,e.clientY,now];
      dirty=true;
    };
    canvas.onlostpointercapture=()=>{
      if(!drag||performance.now()-drag[2]>100||paused)vx=vy=0;
      drag=null;
    };
    canvas.onpointerleave=()=>{hovered=false;hoverX=hoverY=0};
    canvas.onkeydown=e=>{
      switch(e.key){
        case "Home":restore();break;
        case "ArrowLeft":targetY-=.25;break;
        case "ArrowRight":targetY+=.25;break;
        case "ArrowUp":targetX+=.25;break;
        case "ArrowDown":targetX-=.25;break;
        default:return;
      }
      dirty=true;e.preventDefault();
    };
  }
  function fullscreen(value){
    expanded=value;
    root.classList.toggle('view-art',value);
    stage.classList.toggle("zoomed",value);
    for(const el of all("header,.hero-copy,main>:not(.hero),footer,.skip,.focus-panel"))el.inert=value;
    $("#expand").setAttribute("aria-pressed",value);
    label('#expand',value?L("Exit full view","اقفل العرض المكبّر"):L("Full view","كبّر العرض"));
    $("#expand svg path").setAttribute("d",value?"M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3":"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6");
    if(!value)$('#expand').focus({preventScroll:true});
    if(!paused)stage.querySelector(".orb").animate([{opacity:.4},{opacity:1}],{duration:350});
    dirty=true;
  }
  $('#expand').onclick=()=>fullscreen(!expanded);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&expanded)fullscreen(false)});
  function frame(now){
    requestAnimationFrame(frame);
    if(!inView||document.hidden||sceneMode!==0||document.querySelector("dialog[open]")||busy||now-last<(drag?15:31))return;
    const dt=Math.min(60,now-last);
    if(!paused && !drag){
      targetX+=vx*dt;targetY+=vy*dt;
      vx*=Math.exp(-dt/300);vy*=Math.exp(-dt/300);
      time+=dt*(hovered?.00038:.00068);
    }
    const dx=targetX+hoverX-ax,dy=targetY+hoverY-ay;
    if(paused&&!dirty&&Math.abs(dx)+Math.abs(dy)<.001)return;
    ax+=dx*(paused?1:drag?.65:.24);ay+=dy*(paused?1:drag?.65:.24);
    const scroll=expanded||paused?0:Math.min(1,scrollY/innerHeight);
    const f=paused?1:1-Math.exp(-dt/245);
    ice+=((focusIndex===1?1:0)-ice)*f;
    violet+=((focusIndex===2?1:0)-violet)*f;
    const state={time,ice,violet,ax:ax+.12+.135*Math.cos(time*.45),ay:ay-.21+.14*Math.sin(time*.32)+scroll*.85,
      az:.31+.19*Math.cos(time*.22)-scroll*.55, scale:.218-.018*scroll};
    if(worker){
      busy=true;worker.postMessage(state);
    }else if(draw){draw(state);canvas.classList.add("ready")}
    last=now;dirty=false;
  }
  function fallback(){
    if(worker){
      worker.terminate();worker=null;
      visibility.disconnect();
      const replacement=canvas.cloneNode(false);
      canvas.replaceWith(replacement);canvas=replacement;
    }
    busy=true;
    const script=document.createElement("script");
    script.src="sculpture.js";
    script.onload=()=>{
      connect();draw=window.initSculpture(canvas,true);busy=false;dirty=true;
    };
    document.head.append(script);
  }
  try{
    if(!canvas.transferControlToOffscreen||location.protocol==="file:")fallback();
    else{
      worker=new Worker("sculpture.js");
      worker.onerror=fallback;
      worker.onmessage=()=>{busy=false;if(!canvas.classList.contains("ready"))canvas.classList.add("ready")};
      const surface=canvas.transferControlToOffscreen();
      busy=true;
      worker.postMessage({canvas:surface,time,ax:.255,ay:-.21,az:.5,scale:.218},[surface]);
      connect();
    }
  }catch{fallback()}
  requestAnimationFrame(frame);
})();
