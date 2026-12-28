/* Two generated sets, Euclidean distance and an odd number of equal votes. */
(function(){
  function data(){
    let seed=671;
    const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
    const points=[];
    for(let group=0;group<2;group++){
      for(let i=0;i<26;i++){
        const a=.06+(i+rnd()*.8)*3.03/26;
        const x=group?314-140*Math.cos(a):186+140*Math.cos(a);
        const y=group?144+120*Math.sin(a):180-120*Math.sin(a);
        points.push({x:x+(rnd()-.5)*48,y:y+(rnd()-.5)*56,group});
      }
    }
    return points;
  }
  function vote(points,x,y,k){
    const list=points.map((p,i)=>({i,dist:(p.x-x)**2+(p.y-y)**2})).sort((a,b)=>a.dist-b.dist||a.i-b.i).slice(0,k);
    const ones=list.reduce((sum,n)=>sum+points[n.i].group,0);
    return {list,ones,winner:ones>k/2?1:0};
  }
  if(typeof module!=='undefined'){module.exports={data,vote};return}
  const $=s=>document.querySelector(s), L=T;
  const pts=data(),range=$("#k"),plot=$("#plot"),toggle=$("#boundary");
  let x=249,y=156,k=5,boundary=false;
  function render(){
    plot.setAttribute('aria-label',L('Drag the white dot or move it using arrow keys','حرّك النقطة البيضاء بالسحب أو بمفاتيح الأسهم'));
    const {list,ones,winner}=vote(pts,x,y,k);
    const top=new Set(list.map(n=>n.i));
    $("#kn").textContent="K = "+k;
    $("#prediction").textContent=winner?L("Blue triangles","المثلثات الزرقاء"):L("Turquoise circles","الدوائر الفيروزية");
    $("#prediction").style.color=winner?"#91bcff":"#63ffda";
    const total=winner?ones:k-ones;
    $("#count").textContent=L(total+" of "+k+(k===1?" vote":" votes"),"الأصوات: "+total+" من "+k);
    $("#points").innerHTML=pts.map(({x,y,group},i)=>
      `<g transform="translate(${x},${y})" opacity="${top.has(i)?1:.63}">
        ${group?'<path d="M0-6 6 5H-6Z" fill="#83a4ff"/>':'<circle r="5.3" fill="#47ebc4"/>'}
        ${top.has(i)?'<circle r="9" fill="none" stroke="#fff9"/>':''}</g>`).join("");
    $("#links").innerHTML=list.map(({i})=>`<path d="M${x} ${y} L${pts[i].x} ${pts[i].y}" stroke="#eeeeeec0" stroke-dasharray="3 3"/>`).join("");
    $("#cursor").setAttribute("transform",`translate(${x},${y})`);
  }
  const cache=new Map();
  function regions(){
    toggle.setAttribute("aria-pressed",boundary);
    if(!boundary){$("#cells").innerHTML="";return}
    if(!cache.has(k)){
      let paths=["",""];
      for(let a=0;a<500;a+=6)for(let b=0;b<326;b+=6){
        const {winner}=vote(pts,a+3,b+3,k);
        paths[winner]+=`M${a} ${b}h6v6h-6Z`;
      }
      cache.set(k,`<path d="${paths[0]}" fill="#47ebc42c"/><path d="${paths[1]}" fill="#669dff30"/>`);
    }
    $("#cells").innerHTML=cache.get(k);
  }
  function move(a,b){
    x=Math.max(12,Math.min(488,a));y=Math.max(12,Math.min(314,b));render();
  }
  function pointer(e){
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(plot.getScreenCTM().inverse());
    move(p.x,p.y);
  }
  plot.onpointerdown=e=>{plot.setPointerCapture(e.pointerId);pointer(e)};
  plot.onpointermove=e=>{if(plot.hasPointerCapture(e.pointerId))pointer(e)};
  plot.onkeydown=e=>{
    const delta={ArrowUp:[0,-7],ArrowLeft:[-7,0],ArrowDown:[0,7],ArrowRight:[7,0]}[e.key];
    if(delta){e.preventDefault();move(x+delta[0],y+delta[1])}
  };
  toggle.onclick=()=>{boundary=!boundary;regions()};
  range.oninput=()=>{k=Number(range.value);render();regions()};
  $("#restart").onclick=()=>{boundary=false;range.value=k=5;move(249,156);regions()};
  document.addEventListener("portfolio-language",render);
  render();
})();
