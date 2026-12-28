const fs=require('node:fs'), vm=require('node:vm'), test=require('node:test'), assert=require('node:assert/strict');
const path=require('node:path'); const p=(fs.existsSync(path.join(__dirname,'index.html'))?__dirname:path.resolve(__dirname,'..'))+path.sep;
const zipNames=(()=>{const f=p+'portfolio-source.zip';if(!fs.existsSync(f))return new Set();const b=fs.readFileSync(f),names=new Set();let end=b.length-22;while(end>=Math.max(0,b.length-65557)&&b.readUInt32LE(end)!==0x06054b50)end--;if(end<0)return names;let at=b.readUInt32LE(end+16),count=b.readUInt16LE(end+10);for(let i=0;i<count;i++){assert.equal(b.readUInt32LE(at),0x02014b50);const n=b.readUInt16LE(at+28),extra=b.readUInt16LE(at+30),comment=b.readUInt16LE(at+32);names.add(b.subarray(at+46,at+46+n).toString());at+=46+n+extra+comment}return names})();
const siteHas=rel=>fs.existsSync(p+rel)||zipNames.has(rel);
 const html=fs.readFileSync(p+'index.html','utf8'), app=fs.readFileSync(p+'app.js','utf8');
const ctx=vm.createContext({});
vm.runInContext(fs.readFileSync(p+'projects.js','utf8')+'\n'+fs.readFileSync(p+'release-data.js','utf8')+'\nthis.result={projects,projectReleases}',ctx);
const {projects,projectReleases}=ctx.result;
test('eight genuine projects: seven distinct GitHub sources plus public DEPI team dashboard',()=>{
 assert.equal(projects.length,8);assert.equal(new Set(projects.map(x=>x.name[0])).size,8);
 const links=new Set();
 for(const project of projects){
   const r=projectReleases[project.name[0]];assert.ok(r);assert.equal(r.state.length,2);
   if (project.name[0]==='Emergency Department Optimization in Egypt'){
     assert.equal(r.publication,'https://lnkd.in/p/e2RbPT2v');
     assert.equal(r.dashboard,undefined);assert.equal(r.caseStudy,"https://github.com/Ahmed-Mohamed-610/Smart-Triage-Egypt/tree/main/docs/depi-dashboard");assert.equal(r.dashboardUnavailable,true);assert.match(r.checks[0],/content unavailable/);
     assert.equal(r.github,undefined);assert.equal(r.demo,undefined);
     assert.equal(r.gallery.length,5);for(const view of r.gallery)assert.ok(fs.existsSync(p+"assets/"+view.image));assert.ok(project.team);assert.match(project.result[0],/Mohamed Attia, Ahmed Khater, Seif El-Sabaa and Ahmed Shebl/);
     assert.match(project.result[0],/Abdelrahman Elfarsy/);assert.match(project.result[0],/not presented here as a clinical decision tool/);
   }else{
     assert.match(r.github,/^https:\/\/github\.com\/Ahmed-Mohamed-610\/[^/]+$/);
     links.add(r.github);assert.ok(project.image);
   }
   assert.equal(project.pendingPublication,undefined);
   if(project.image)assert.ok(fs.existsSync(p+'assets/'+project.image),project.image);
 }
 assert.equal(links.size,7);
});
test('every internal static navigation target exists',()=>{
 const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]));
 for(const x of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(x[1]),x[1]);
 assert.match(html,/https:\/\/github\.com\/Ahmed-Mohamed-610/);
});

test('both download links serve the approved canonical CV and unchanged original portrait',()=>{
 assert.equal((html.match(/href="Ahmed_Khater_CV.pdf"/g)||[]).length,2);
 assert.ok(fs.readFileSync(p+'Ahmed_Khater_CV.pdf').subarray(0,4).equals(Buffer.from('%PDF')));
 assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(p+'Ahmed_Khater_CV.pdf')).digest('hex'),'f92de0e4e64a3d11472473adebde20eaa76e8457aa47cd8e8f6b052678e91e76');
 assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(p+'assets/profile.jpg')).digest('hex'),'56f4f54189b368e214b2f47069981c45bde28c6c956a510b38559eceb7c65a9a');
});

test('all local release assets, demo entry points and script references resolve',()=>{
 for(const r of Object.values(projectReleases)){
   for(const field of ['mobileImage','resultImage','evaluation','original','historicalImage','testLog']){
     if(r[field])assert.ok(fs.existsSync(p+'assets/'+r[field]),r[field]);
   }
   for(const key of ['demo','reportViewer'])if(r[key])assert.ok(siteHas(r[key]+'index.html'),r[key]);
 }
 for(const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)){
   if(!m[1].includes(':'))assert.ok(fs.existsSync(p+m[1]),m[1]);
 }
 assert.equal(projectReleases.MediTrack.demo,'demos/meditrack/');
 for(const file of ['main.dart.js','flutter_bootstrap.js','canvaskit/canvaskit.wasm','canvaskit/chromium/canvaskit.wasm'])assert.ok(siteHas('demos/meditrack/'+file));
});
test("KNN uses the nearest points and correctly flips the default vote",()=>{
 const {data,vote}=require(p+'neighbors.js');
 const points=data();
 assert.equal(points.length,52);
 assert.deepEqual(points,data());
 const a=vote(points,249,156,5),b=vote(points,249,156,3);
 assert.equal(a.winner,0);assert.equal(5-a.ones,3);
 assert.equal(b.winner,1);assert.equal(b.ones,2);
 for(const k of [1,3,5,7,9,11,13,15]){
   for(const [x,y] of [[12,12],[480,310],[100,180],[315,127]]){
     const result=vote(points,x,y,k);
     const sorted=points.map(p=>({...p,d:Math.hypot(x-p.x,y-p.y)})).sort((m,n)=>m.d-n.d).slice(0,k);
     const total=sorted.filter(p=>p.group).length;
     assert.equal(result.ones,total);
     assert.equal(result.winner,Number(total*2>k));
     assert.equal(result.list.length,k);
   }
 }
});
test("closed sculpture mesh has valid indices, positions and normalized normals",()=>{
 const {buildMesh}=require(p+'sculpture.js');
 const {mesh,index}=buildMesh(48,22);
 assert.ok(mesh.every(Number.isFinite));
 assert.ok(index.every(n=>n>=0 && n<mesh.length/8));
 for(let i=0;i<mesh.length;i+=8){
   assert.ok(Math.abs(Math.hypot(mesh[i+3],mesh[i+4],mesh[i+5])-1)<1e-5);
 }
 const last=mesh.length/8-1; assert.deepEqual(Array.from(index.slice(-6)),[last,last-21,21,last-21,0,21]);
});
test("fallback draws an opaque moving sculpture with a transparent background",()=>{
 const {init}=require(p+'sculpture.js');let image;
 const paint=init({width:320,height:320,getContext:()=>({createImageData:()=>({data:new Uint8ClampedArray(320*320*4)}),putImageData:p=>image=p.data})},true);
 const first={ax:.255,ay:-.21,az:.50,time:0,scale:.218};paint(first);
 const visible=image.filter((n,i)=>i%4===3&&n>0).length;
 assert.ok(visible>15000 && visible<85000);const copy=image.slice();
 paint({...first,ay:.5,time:2});
 assert.ok(copy.some((c,i)=>Math.abs(image[i]-c)>24));
});
test('all portfolio script files parse',()=>{
 for(const file of fs.readdirSync(p).filter(name=>name.endsWith('.js'))){
    new vm.Script(fs.readFileSync(p+file,'utf8'),{filename:file});
 }
});
test('no duplicate DOM IDs and all four interactive scenes have controls and dependencies',()=>{
 const ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
 assert.equal(ids.length,new Set(ids).size);
 for(const id of ['scene','expand','reset','motion','form','field','atlas','network','focus-explore','boundary','plot','k','restart'])assert.ok(ids.includes(id),id);
 for(const f of ['land.js','globe.js','assets/three.min.js','sculpture.js','assets/frame.webp','assets/atlas-LICENSE.txt','assets/three-LICENSE.txt'])assert.ok(fs.existsSync(p+f),f);
 for(const ref of html.matchAll(/aria-controls="([^"]+)"/g))assert.ok(ids.includes(ref[1]),ref[1]);
});
test('each project maps to a unique readable link and the correct discipline count',()=>{
 const slugs=vm.runInContext(app.match(/const caseSlugs=(\[.*?\]);/)[1],ctx);
 assert.equal(new Set(slugs).size,projects.length);
 assert.ok(slugs.every(s=>/^[a-z-]+$/.test(s)));
 assert.equal(projects[slugs.indexOf('meditrack')].name[0],'MediTrack');
 assert.equal(projects[slugs.indexOf('ai-puzzle-studio')].name[0],'AI Puzzle Studio');
 for(const [id,number] of [[2,4],[3,4],[4,2]])assert.equal(projects.filter(p=>p.group===id||p.groups?.includes(id)).length,number);
});
test('bilingual profile includes all original sections and seven credentials',()=>{
 const data=vm.runInContext(fs.readFileSync(p+'content.js','utf8')+';profileData',ctx);
 assert.equal(data.skills.length,6);
 assert.equal(data.credentials.length,7);
 assert.equal(data.training.length,7);
 for(const x of projects)for(const field of ['name','question','caption','result'])assert.ok(x[field].length===2&&x[field].every(Boolean));
});
test('each discipline can light the same mesh in a distinct palette without altering its silhouette',()=>{
 const {init}=require(p+'sculpture.js');let image;
 const w=240,paint=init({width:w,height:w,getContext:()=>({createImageData:()=>({data:new Uint8ClampedArray(w*w*4)}),putImageData:p=>image=p.data})},true);
 const samples=[[0,0],[1,0],[0,1]].map(([ice,violet])=>{
   paint({time:0,ax:.255,ay:-.21,az:.5,scale:.218,ice,violet});
   return [0,1,2,3].map(c=>image.reduce((sum,n,i)=>sum+(i%4===c?n:0),0));
 });
 assert.equal(new Set(samples.map(x=>x[3])).size,1);
 assert.ok(samples[1][1]>samples[0][1]&&samples[2][0]>samples[0][0]&&samples[0][2]>samples[0][0]);
});

test('documented CI evidence covers all eight curated projects and totals 138 real checks',()=>{
 const {counts}=require(p+'verified.js');
 assert.equal(Object.keys(counts).length,8);
 assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),138);
 for(const p of projects){
  assert.ok(Number.isInteger(counts[p.name[0]])&&counts[p.name[0]]>0);
  const r=projectReleases[p.name[0]];
  assert.match(r.verification,/^https:\/\/github\.com\/Ahmed-Mohamed-610\/[^/]+\/actions\/runs\/\d+$/);
  if(p.name[0]==='Emergency Department Optimization in Egypt') assert.equal(counts[p.name[0]],3);
  else assert.match(r.state[0],new RegExp('\\b'+counts[p.name[0]]+'\\b'));
 }
 assert.match(html,/data-value="138"/);
 assert.match(html,/8\/8/);
});
test('K-means returns deterministic initial data, stable assignments and converges with non-increasing SSE',()=>{
 const {data,assign,initial,next}=require(p+'clusters.js');
 const points=data();assert.equal(points.length,60);assert.deepEqual(points,data());
 for(const k of [2,3,4]){
  let s=initial(points,k);assert.equal(s.centers.length,k);assert.equal(s.group.length,60);
  assert.ok(s.group.every(n=>n>=0&&n<k));assert.deepEqual(assign(points,s.centers),{group:s.group,loss:s.loss});
  let changes=0;
  while(!s.converged&&s.iteration<60){let n=next(points,s);assert.equal(n.iteration,s.iteration+1);assert.ok(n.loss<=s.loss+1e-6);if(n.loss<s.loss-1e-6)changes++;assert.ok(n.centers.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.y)));s=n;}
  assert.ok(s.converged);assert.ok(changes>0);assert.equal(s.centers.length,k);assert.deepEqual(next(points,s),s);
 }
 assert.throws(()=>initial(points,1),RangeError);
});
test('both ML experiments have independent controls and the original KNN plot remains intact',()=>{
 for(const id of ['knn-experiment','cluster-experiment','knn-copy','cluster-copy','cluster-k','cluster-step','cluster-run','cluster-reset','cluster-assignments','cluster-plot','cluster-legend','verification-grid','showcase-verification'])assert.match(html,new RegExp('id="'+id+'"'));
 assert.equal((html.match(/id="plot"/g)||[]).length,1);
 assert.match(html,/data-experiment="cluster"[^>]*hidden/);
});
test('paused motion does not leave an opened case study or live demo invisible',()=>{
 const css=fs.readFileSync(p+'verified.css','utf8');
 assert.match(css,/\[data-motion=paused\] dialog\[open\]\{animation:none!important;opacity:1!important;transform:none!important\}/);
});

test('approved hero title has no Student label and production supports indexing',()=>{
 assert.match(html, /class="hero-thesis" data-ar="النظم الذكية">Intelligent Systems<\/p>/);
 assert.doesNotMatch(html, /Intelligent Systems Student|طالب نظم ذكية/);
 assert.match(html, /name="robots" content="index,follow"/);
 assert.match(html, /rel="canonical" href="https:\/\/ahmed-mohamed-610\.github\.io\/portfolio\/"/);
});
test('no removed projects were restored; exact real contact and companion repo links remain',()=>{
 assert.ok(!projects.some(x=>/vehicle cost|AWS face detection|stroke|olist|student performance modeling|Mail Lab/i.test(x.name[0])));
 assert.equal(projectReleases['House price modeling'].github,'https://github.com/Ahmed-Mohamed-610/house-price-prediction');
 for(const link of ['mailto:ahmedkhater610@gmail.com','https://wa.me/201069056813','https://www.linkedin.com/in/ahmed-mohamed-ahmed-khater/','https://github.com/Ahmed-Mohamed-610/mlflow-model-selection','https://github.com/Ahmed-Mohamed-610/explainable-ai-shap','https://github.com/Ahmed-Mohamed-610/smart-habit-tracker'])assert.ok(html.includes(link),link);
 const d=projectReleases['Emergency Department Optimization in Egypt'];
 for(const view of d.gallery)assert.deepEqual(fs.readFileSync(p+d.reportViewer+view.image),fs.readFileSync(p+'assets/'+view.image));
 const viewer=fs.readFileSync(p+d.reportViewer+'index.html','utf8');assert.match(viewer,/not a live Power BI report/);assert.doesNotMatch(viewer,/<(?:input|form)\b/);
});
test('professional English copy and natural Egyptian Arabic preserve the approved identity',()=>{
 assert.match(html,/I study Intelligent Systems at Alexandria National University/);
 assert.match(html,/بدرس النظم الذكية في جامعة الإسكندرية الأهلية/);
 assert.match(html,/Alexandria National University · Computer and Data Science Programs/);
 assert.match(html,/جامعة الإسكندرية الأهلية · برامج الحاسبات وعلوم البيانات/);
 assert.doesNotMatch(html,/Alexandria University|B\.Sc\. in Data Science/);
 assert.match(html,/شوف كل مشروع بيحل مشكلة إيه/);
 assert.match(html,/خلّينا نشتغل مع بعض/);
 assert.match(projectReleases.MediTrack.checks[1],/نجح 27 اختبار Flutter/);
 assert.match(projectReleases['Emergency Department Optimization in Egypt'].checks[1],/مش معتمد طبيًا/);
 assert.match(projects.find(p=>p.name[0]==='AI Puzzle Studio').result[1],/4 حالات مقابل 11/);
});
