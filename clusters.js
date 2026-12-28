/* A deterministic local k-means experiment; pure core also runs in the Node test suite. */
(function(){
'use strict';
const PALETTE=['#63e7d1','#7eaeff','#b498ff','#ffbc78'];
function data(){
  let seed=53061;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const normal=()=>Math.sqrt(-2*Math.log(Math.max(rand(),1e-9)))*Math.cos(2*Math.PI*rand());
  const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
  const points=[];
  for(const [x,y]of [[111,92],[379,100],[252,245]])for(let i=0;i<20;i++)points.push({x:clamp(x+normal()*37,14,486),y:clamp(y+normal()*32,14,312)});
  return points;
}
const dist=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
function assign(points,centers){
 const group=points.map(p=>{let best=0;for(let j=1;j<centers.length;j++)if(dist(p,centers[j])<dist(p,centers[best]))best=j;return best;});
 return {group,loss:points.reduce((sum,p,i)=>sum+dist(p,centers[group[i]]),0)};
}
function initial(points,k){
 if(![2,3,4].includes(k))throw new RangeError('K must be 2, 3, or 4.');
 const seeds=[{x:76,y:223},{x:423,y:230},{x:286,y:55},{x:143,y:47}];
 const centers=seeds.slice(0,k).map(p=>({...p}));
 return {centers,...assign(points,centers),iteration:0,converged:false};
}
function next(points,state){
 if(state.converged)return state;
 const groups=state.centers.map(()=>[]);points.forEach((p,i)=>groups[state.group[i]].push(p));
 const centers=groups.map((g,i)=>g.length?{x:g.reduce((s,p)=>s+p.x,0)/g.length,y:g.reduce((s,p)=>s+p.y,0)/g.length}:{...state.centers[i]});
 const moved=centers.some((c,i)=>dist(c,state.centers[i])>1e-8),iteration=state.iteration+1;
 return {centers,...assign(points,centers),iteration,converged:!moved||iteration>=60};
}
if(typeof module!=='undefined'){module.exports={data,assign,initial,next};return;}
const $=id=>document.getElementById(id),root=document.documentElement, L=(a,b)=>root.lang==='ar'?b:a,pts=data();
let k=3,mode='knn',state=initial(pts,k),timer=0,show=false;
function stop(){if(timer){clearInterval(timer);timer=0;} $('cluster-run').textContent=L('Run','شغّل');}
function render(){
 $('cluster-kn').textContent='K = '+k;
 $('cluster-status').textContent=state.converged?L('Converged','المجموعات استقرّت'):L('Iteration '+state.iteration,'الخطوة '+state.iteration);
 $('cluster-loss').textContent=L('SSE ','مجموع الخطأ ')+Math.round(state.loss).toLocaleString(root.lang==='ar'?'ar-EG':'en-US');
 $('cluster-status').style.color='#63e7d1';
 $('cluster-points').innerHTML=pts.map((p,i)=>'<circle cx="'+p.x.toFixed(2)+'" cy="'+p.y.toFixed(2)+'" r="5" fill="'+PALETTE[state.group[i]]+'" opacity=".87"/>').join('');
 $('cluster-lines').innerHTML=show?pts.map((p,i)=>{const c=state.centers[state.group[i]];return '<path d="M'+p.x.toFixed(2)+' '+p.y.toFixed(2)+'L'+c.x.toFixed(2)+' '+c.y.toFixed(2)+'" stroke="'+PALETTE[state.group[i]]+'" stroke-width=".8" stroke-opacity=".33" stroke-dasharray="3 3"/>'}).join(''):'';
 $('cluster-centers').innerHTML=state.centers.map((p,i)=>'<g transform="translate('+p.x.toFixed(2)+' '+p.y.toFixed(2)+')"><circle r="16" fill="'+PALETTE[i]+'" fill-opacity=".12" stroke="'+PALETTE[i]+'" stroke-width="1.5"/><path d="M0-9 9 0 0 9-9 0Z" fill="'+PALETTE[i]+'" stroke="#eaf8ff" stroke-width="1.5"/></g>').join('');
 $('cluster-legend').innerHTML=state.centers.map((_,i)=>'<span><i style="--cluster-color:'+PALETTE[i]+'"></i>'+L('Cluster ','المجموعة ')+(i+1)+'</span>').join('')+'<span><i class="cluster-diamond"></i>'+L('Centroid','المركز')+'</span>';
 $('cluster-step').disabled=state.converged;$('cluster-run').disabled=state.converged;
 $('cluster-assignments').setAttribute('aria-pressed',String(show));
 $('cluster-run').textContent=timer?L('Pause','وقّف'):L('Run','شغّل');
 $('cluster-plot').setAttribute('aria-label',L('K-Means clustering: '+k+' centroids, iteration '+state.iteration,'رسم تجميع K-Means، '+k+' مراكز، الخطوة '+state.iteration));
}
function reset(){stop();show=false;state=initial(pts,k);render();}
function step(){state=next(pts,state);if(state.converged)stop();render();}
function switchExperiment(t){mode=t;stop();document.querySelectorAll('[data-experiment]').forEach(x=>x.hidden=x.dataset.experiment!==mode);
 for(const [target,name]of [['knn-experiment','knn'],['cluster-experiment','cluster']]){const b=$(target);b.setAttribute('aria-selected',String(mode===name));b.tabIndex=mode===name?0:-1;}
 if(mode==='cluster')render();
}
$('knn-experiment').onclick=()=>switchExperiment('knn');$('cluster-experiment').onclick=()=>switchExperiment('cluster');
for(const id of ['knn-experiment','cluster-experiment'])$(id).onkeydown=e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();const t=e.key==='Home'?'knn':e.key==='End'?'cluster':mode==='knn'?'cluster':'knn';switchExperiment(t);$(t==='knn'?'knn-experiment':'cluster-experiment').focus();}};
$('cluster-k').oninput=e=>{k=Number(e.target.value);reset();};
$('cluster-step').onclick=()=>{stop();step();};
$('cluster-run').onclick=()=>{if(timer){stop();render();return;}if(state.converged)return;timer=setInterval(step,680);step();};
$('cluster-reset').onclick=reset;
$('cluster-assignments').onclick=()=>{show=!show;render();};
document.addEventListener('portfolio-language',()=>{document.querySelector('.experiment-switch').setAttribute('aria-label',L('Choose machine learning experiment','اختار تجربة Machine Learning'));render();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
switchExperiment('knn');document.querySelector('.experiment-switch').setAttribute('aria-label',L('Choose machine learning experiment','اختار تجربة Machine Learning'));render();
})();
