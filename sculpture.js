/*
 * A folded continuous tube, cut into narrow fins. Build the geometry once,
 * then light each facet in view space. The same vertex data drives the
 * hardware pipeline and a small depth buffer for browsers without WebGL.
 */
(function(scope) {
'use strict';
const {sin,cos,sqrt,abs,min,max,PI,exp}=Math, tau=PI*2;
function buildMesh(rings=222,sides=56){
  const curve=t=>[2*sin(2*t)+1.21*sin(t), -2*cos(2*t)+1.21*cos(t), -1.22*sin(3*t)];
  const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
  const unit=v=>{let k=1/Math.hypot(...v);return v.map(x=>k*x)};
  // Even spacing by arc length keeps the grooves parallel on tighter turns.
  const length=[0], pts=[curve(0)], N=3000;
  for(let i=1;i<=N;i++){
    pts.push(curve(tau*i/N));
    length.push(length[i-1]+Math.hypot(...pts[i].map((x,j)=>x-pts[i-1][j])));
  }
  const at=f=>{
    const d=length[N]*(f%1);
    let lo=0,hi=N;
    while(hi-lo>1){
      const mid=(lo+hi)>>1;
      if(length[mid]<d)lo=mid;else hi=mid;
    }
    return tau*(lo+(d-length[lo])/(length[hi]-length[lo]))/N;
  };
  // Fraction of a pitch, radius, bevel angle, ambient occlusion.
  const profile=[[0,.737,-1.33,.11],[.24,.893,-.56,.69],[.34,.903,-.10,1],[.65,.903,.10,.96],[.76,.893,.56,.68],[.99,.737,1.33,.10]];
  const count=rings*sides*profile.length;
  const mesh=new Float32Array(count*8),index=new Uint32Array(count*6);
  const shadow=new Float32Array(sides);
  const samples=Array.from({length:96},(_,i)=>curve(tau*i/96));
  for(let ring=0;ring<rings;ring++){
    for(let j=0;j<profile.length;j++){
      const [offset,r,bevel,ambient]=profile[j],t=at((ring+offset)/rings);
      const C=curve(t),D=curve(t-.0001),T=unit(curve(t+.0001).map((c,k)=>c-D[k]));
      const U=unit(cross(T,[0,0,1])),V=cross(T,U);
      for(let a=0;a<sides;a++){
        const v=tau*a/sides;
        const S=U.map((u,k)=>u*cos(v)+V[k]*sin(v));
        const m=(ring*profile.length+j)*sides+a;
        if(!j){
          let occ=0;
          for(const p of samples){
            const x=p[0]-C[0],y=p[1]-C[1],z=p[2]-C[2],d=x*x+y*y+z*z;
            if(d<1.7)continue;
            const h=x*S[0]+y*S[1]+z*S[2]-.6;
            if(h>0)occ+=h/(d*d);
          }
          shadow[a]=.16+.84*exp(-occ*1.04);
        }
        for(let k=0;k<3;k++){
          mesh[8*m+k]=C[k]+r*S[k];
          mesh[8*m+k+3]=S[k]*cos(bevel)+T[k]*sin(bevel);
        }
        mesh[8*m+6]=ambient*shadow[a];mesh[8*m+7]=ring/rings;
        const b=a===sides-1?m+1-sides:m+1,c=(m+sides)%count,d=(b+sides)%count;
        index.set([m,b,c,b,d,c],6*m);
      }
    }
  }
  return {mesh,index,rings,sides,steps:profile.length};
}
function init(canvas,softwareOnly=false){
  let gl=softwareOnly?null:canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:false});
  const mobile=canvas.width<840;
  const {mesh,index,rings,sides,steps}=buildMesh(mobile?186:222,gl?80:44);
  const vertices=new Float32Array(mesh.length/8*6);
  let render,ctx;
  if(gl){
    const prog=gl.createProgram();
    function attach(type,code){
      const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(prog,s);
    }
    attach(gl.VERTEX_SHADER,`#version 300 es
      layout(location=0) in vec3 p;
      layout(location=1) in vec3 c;
      out vec3 surface;
      void main(){surface=c/255.;gl_Position=vec4(p.x,-p.y,-p.z*.2,1.);}`);
    attach(gl.FRAGMENT_SHADER,`#version 300 es
      precision highp float;
      in vec3 surface;out vec4 color;
      void main(){color=vec4(surface,1.);}`);
    gl.linkProgram(prog);gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,12*i)}
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,index,gl.STATIC_DRAW);
    render=()=>{
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.DYNAMIC_DRAW);
      gl.drawElements(gl.TRIANGLES,index.length,gl.UNSIGNED_INT,0);
    };
  }else{
    if(canvas.width>940)canvas.width=canvas.height=940;
    ctx=canvas.getContext('2d');
    const w=canvas.width, image=ctx.createImageData(w,w), pixel=new Uint32Array(image.data.buffer);
    const depth=new Float32Array(w*w);
    render=()=>{
      depth.fill(-10);pixel.fill(0);
      const v=vertices;
      for(let i=0;i<index.length;i+=3){
        const A=index[i]*6,B=index[i+1]*6,C=index[i+2]*6;
        const x=v[A],y=v[A+1],bx=v[B],by=v[B+1],cx=v[C],cy=v[C+1];
        const x0=max(0,Math.ceil(min(x,bx,cx))),x1=min(w-1,max(x,bx,cx)|0);
        const y0=max(0,Math.ceil(min(y,by,cy))),y1=min(w-1,max(y,by,cy)|0);
        const det=(bx-x)*(cy-y)-(cx-x)*(by-y);
        if(det<.001||x0>x1||y0>y1)continue;
        const du=(cy-y)/det,dv=(y-by)/det,uy=(x-cx)/det,vy=(bx-x)/det;
        for(let py=y0;py<=y1;py++){
          let u=(x0-x)*du+(py-y)*uy,f=(x0-x)*dv+(py-y)*vy,q=w*py+x0;
          for(let px=x0;px<=x1;px++,q++,u+=du,f+=dv){
            const g=1-u-f;
            if(u<-.00001||f<-.00001||g<-.00001)continue;
            const z=g*v[A+2]+u*v[B+2]+f*v[C+2];
            if(z<depth[q])continue;
            depth[q]=z;
            const r=g*v[A+3]+u*v[B+3]+f*v[C+3],green=g*v[A+4]+u*v[B+4]+f*v[C+4],b=g*v[A+5]+u*v[B+5]+f*v[C+5];
            pixel[q]=0xff000000|((b|0)<<16)|((green|0)<<8)|(r|0);
          }
        }
      }
      ctx.putImageData(image,0,0);
    };
  }
  // Softboxes, a narrow overhead strip and a cool edge light on cobalt.
  const maps=new Float32Array(256*256*2);
  for(let a=0;a<256;a++)for(let b=0;b<256;b++){
    const x=(a-127.5)/127.5,y=(b-127.5)/127.5,z=sqrt(max(0,1-x*x-y*y));
    const key=exp(-((x+.42)**2*6+(y+.57)**2*18));
    const strip=exp(-((x+.4*y-.37)**2*145+(y+.12)**2*3.3));
    const box=exp(-((x+.64)**2*105+(y-.05)**2*5));
    const rim=(1-z)**3;
    const shade=10+19*(1-y)+key*229+strip*218+box*156+rim*195+32*cos(13*y)*max(0,-y);
    maps[(a+256*b)*2]=shade;
    maps[(a+256*b)*2+1]=exp(-((y-.6+x*.29)**2*24+(x-.25)**2*2))*67;
  }
  const pitch=sides*steps*8;
  return function draw({time,ax,ay,az,scale,ice=0,violet=0}){
    const sx=sin(ax),cx=cos(ax),sy=sin(ay),cy=cos(ay),sz=sin(az),cz=cos(az);
    const a=cy*cz-sx*sy*sz,b=-cx*sz,c=sy*cz+sx*cy*sz;
    const d=cy*sz+sx*sy*cz,e=cx*cz,f=sy*sz-sx*cy*cz;
    const g=-cx*sy,h=sx,k=cx*cy;
    const m=mesh,v=vertices,mid=gl?0:canvas.width*.5,zoom=(gl?1:mid)*scale;
    const phase=.101+time*.027;
    for(let r=0,o=0;r<rings;r++){
      const wave=abs(((r/rings+10000-phase)*3+.5)%1-.5);
      const hot=max(0,min(1,(.101-wave)*85)),aura=exp(-wave*13);
      for(let j=r*pitch;j<(r+1)*pitch;j+=8){
        const x=m[j],y=m[j+1],z=m[j+2],nx=m[j+3],ny=m[j+4],nz=m[j+5];
        const px=a*x+b*y+c*z,py=d*x+e*y+f*z,pz=g*x+h*y+k*z;
        const s=zoom*(1+pz*.024);
        v[o++]=mid+px*s;v[o++]=mid+(py+.04)*s;v[o++]=pz;
        const light=2*(((a*nx+b*ny+c*nz)*127+127.5|0)+256*((d*nx+e*ny+f*nz)*127+127.5|0));
        const ao=m[j+6],lit=ao*(.88+pz*.083);
        let shade=maps[light]*lit,heat=maps[light+1]*lit;
        const edge=(r%2)*.055+.94;
        shade*=edge;
        const glow=hot*(.16+.92*ao);
        const fire=aura*(.34+.66*ao);
        const metal=shade*(1-hot*.82);
        v[o++]=min(255,4+metal*.54+heat*.09+glow*(19+114*violet)+fire*(4+53*violet));
        v[o++]=min(255,10+metal*.81+heat*.65+glow*(188+60*ice-104*violet)+fire*(31+82*ice));
        v[o++]=min(255,25+metal*1.14+heat*1.62+glow*(278-105*ice)+fire*(156-76*ice));
      }
    }
    render();
  };
}
if(typeof module!=='undefined')module.exports={buildMesh,init};
else if(typeof document==='undefined'){
  let draw;
  scope.onmessage=({data})=>{
    if(data.canvas)draw=init(data.canvas);
    draw(data);
    scope.postMessage(true);
  };
}else scope.initSculpture=init;
})(typeof self==='undefined'?{}:self);
