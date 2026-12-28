// A deforming point mesh. Perspective, rotation and lighting stay local to this canvas.
(() => {
  const canvas = document.getElementById('field');
  const ctx = canvas.getContext('2d');
  const {PI, sin, cos, min, max, abs, random} = Math, tau=2*PI;
  const compact = matchMedia('(max-width:700px)').matches;
  const size=compact?860:1280, scale=size/800;
  canvas.width=canvas.height=size;
  ctx.setTransform(scale,0,0,scale,size/2,size/2);
  const buffer=document.createElement('canvas');
  buffer.width=buffer.height=200;
  const glow=buffer.getContext('2d');
  let t=0, yaw=0, pitch=0, targetYaw=0,targetPitch=0, driftX=0, driftY=0;
  let grab=null, visible=true, dirty=true, previous=0;
  const rows=compact?118:154, cols=compact?194:264;
  const cloud=Array.from({length:compact?700:1400},()=>[random()*tau,random()*PI,220+random()**2*165,random()]);
  const gradient=ctx.createLinearGradient(-165,-200,152,220);
  for(const [n,color] of [[0,"#75f5ff"],[.23,"#159dff"],[.48,"#2360ff"],[.68,"#483dff"],[.88,"#9f71ff"],[1,"#619aff"]])gradient.addColorStop(n,color);
  const mist=ctx.createRadialGradient(0,0,30,0,0,355);
  mist.addColorStop(0,"#0a154b");mist.addColorStop(.52,"#0b2a8680");mist.addColorStop(.75,"#113cff30");mist.addColorStop(1,"#082bf000");
  const rim=ctx.createLinearGradient(-275,-110,240,120);
  rim.addColorStop(0,'#4abaff');rim.addColorStop(.52,'#264eff');rim.addColorStop(1,'#ac70ff');
  const X=new Float32Array(cols+1),Y=new Float32Array(cols+1);
  function orbit(r,b,angle,offset,front){
    ctx.save();
    ctx.rotate(angle);
    ctx.strokeStyle=rim;
    ctx.lineWidth=front?1.1:.8;
    ctx.globalAlpha=front?.72:.38;
    ctx.beginPath();ctx.ellipse(0,0,r,b,0,front?0:PI,front?PI:tau);ctx.stroke();
    const a=(offset+tau+.29*t)%tau;
    if(front===(a<PI)){
      const x=r*cos(a),y=b*sin(a);
      const halo=ctx.createRadialGradient(x,y,0,x,y,26);
      halo.addColorStop(0,"#eefaff");halo.addColorStop(.14,"#8ecfff");halo.addColorStop(.34,"#1c75ff99");halo.addColorStop(1,"#0828ff00");
      ctx.fillStyle=halo;ctx.globalAlpha=1;ctx.fillRect(x-26,y-26,52,52);
      ctx.fillStyle='white';ctx.beginPath();ctx.arc(x,y,3.5,0,tau);ctx.fill();
    }
    ctx.restore();
  }
  function paths(front){
    orbit(382,111+sin(.3*t)*14,-.43+.06*cos(.22*t)+pitch*.11,2.55,front);
    orbit(340,176+cos(.21*t)*9,.8+.065*sin(.15*t)+yaw*.05,4.84,front);
  }
  function draw(){
    const tilt=-.33+pitch+.10*sin(.4*t), rot=yaw+t*.097;
    const ct=cos(tilt),st=sin(tilt),cr=cos(rot),sr=sin(rot);
    ctx.globalCompositeOperation='source-over';
    ctx.globalAlpha=1;ctx.clearRect(-400,-400,800,800);
    ctx.fillStyle=mist;ctx.fillRect(-400,-400,800,800);
    paths(false);
    ctx.globalCompositeOperation='lighter';
    ctx.strokeStyle=ctx.fillStyle=gradient;
    ctx.save();ctx.rotate(-.42+.08*sin(.23*t));
    for(let i=0;i<rows;i++){
      const u=PI*(i+.5)/rows, su=sin(u), cu=cos(u);
      const n= Math.floor(cols*(.15+.85*su));
      const wave=sin(9*u+t*.65);
      for(let j=0;j<=n;j++){
        const v=tau*j/n+.085*sin(6*u-t*.44)+.08*t;
        const w=u+su*(.12*sin(3*v+t*.47+u*3)+.066*cos(5*v-4*u-t*.3)+.035*sin(12*u+v*4+t*.48));
        const sw=sin(w);
        const r=249+sw*(22*sin(3*v+5*u-t*.52)+15*cos(6*v-6*u+t*.35)+8*sin(v*7+11*u+t*.6))+6*wave;
        const x=sw*cos(v),y=cos(w),z=sw*sin(v);
        const xx=x*cr+z*sr,zz=z*cr-x*sr;
        const depth=ct*zz+st*y;
        const k=r*(1+.09*depth), px=X[j]=k*xx,py=Y[j]=k*(y*ct-zz*st);
        if(j===n)continue;
        const intensity=.5+.5*sin(23*u+sin(v*4+u*2+t)*1.9+v*2-.65*t);
        ctx.globalAlpha=(depth<0?.09:.34+.46*intensity)*(.4+.6*su);
        const d=(depth<0?1.15:1.52+.74*intensity)*(.68+.32*su);
        ctx.fillRect(px,py,d,d);
      }
      ctx.beginPath();
      for(let j=0;j<=n;j++)ctx.lineTo(X[j],Y[j]);
      ctx.lineWidth=i%9===0?.92:.55;
      ctx.globalAlpha=(i%9===0?.41:.16)*su;
      ctx.stroke();
    }
    ctx.restore();
    for(const [a,b,r,l] of cloud){
      const s=a+rot*.62+.03*t,k=r*sin(b);
      ctx.globalAlpha=l**3*.8;
      const d=l*1.9;
      ctx.fillRect(k*cos(s),r*cos(b)*ct-k*sin(s)*st,d,d);
    }
    ctx.globalAlpha=1;
    glow.clearRect(0,0,200,200);
    glow.drawImage(canvas,0,0,200,200);
    ctx.globalAlpha=.72;
    ctx.drawImage(buffer,-400,-400,800,800);
    ctx.globalAlpha=1;paths(true);
  }
  function frame(now){
    if(sceneMode===1 && visible&&!document.hidden&&!document.querySelector("dialog[open]") && now-previous>(grab?15:compact?49:32)){
      const dx=targetYaw+driftX-yaw,dy=targetPitch+driftY-pitch;
      if(!paused||dirty||abs(dx)+abs(dy)>.0005){
        yaw+=dx*.22;pitch+=dy*.22;
        if(!paused)t+=min(65,now-previous)/1000;
        draw();dirty=false;
      }
      previous=now;
    }
    requestAnimationFrame(frame);
  }
  canvas.onpointerdown=e=>{
    grab=[e.clientX,e.clientY,targetYaw,targetPitch];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(grab){
      targetYaw=grab[2]+(e.clientX-grab[0])*5/canvas.clientWidth;
      targetPitch=grab[3]+(e.clientY-grab[1])*4/canvas.clientWidth;
    }else if(!paused && e.pointerType==='mouse'){
      driftX=(e.offsetX/canvas.clientWidth-.5)*.36;
      driftY=(e.offsetY/canvas.clientHeight-.5)*.28;
    }
  };
  canvas.onpointerleave=()=>{driftX=driftY=0};
  canvas.onlostpointercapture=()=>grab=null;
  function reset(){targetYaw=targetPitch=driftX=driftY=t=0;dirty=true}
  canvas.addEventListener('resetart',reset);
  canvas.onkeydown=e=>{
    if(e.key==="Home") reset();
    else if(e.key==="ArrowRight"||e.key==="ArrowLeft") targetYaw+=e.key==="ArrowRight"?.26:-.26;
    else return;
    e.preventDefault();
  };
  new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(canvas);
  requestAnimationFrame(frame);
})();
