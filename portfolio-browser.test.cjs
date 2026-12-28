const {test,after,before}=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {createHash}=require('node:crypto');
const http=require('node:http'),path=require('node:path'),fs=require('node:fs');
let server,browser,base;
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.pdf':'application/pdf','.woff2':'font/woff2','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.wasm':'application/wasm','.json':'application/json'};
before(async()=>{
 const root=path.resolve(process.env.PORTFOLIO_ROOT||(fs.existsSync(path.join(__dirname,'index.html'))?__dirname:path.resolve(__dirname,'..')));
 server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost'),rel=decodeURIComponent(u.pathname.replace(/^\/+/,''))||'index.html';
  let file=path.resolve(root,rel);
  if(file.startsWith(root+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return}
  res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');res.setHeader('Cache-Control','no-store');fs.createReadStream(file).pipe(res);
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
});
after(async()=>{await browser?.close();await new Promise(r=>server?.close(r)||r());});
const squeeze=s=>String(s).replace(/\s+/g,' ').trim();
for(const viewport of [{width:1366,height:900},{width:390,height:844}]){
 test(`Signature visitor flow ${viewport.width}px — English, Arabic, project evidence and ML labs`,{timeout:120000},async()=>{
  const page=await browser.newPage({viewport,reducedMotion:'reduce'});
  const errors=[],bad=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)bad.push(r.url())});
  const shot=async(name)=>{if(process.env.PORTFOLIO_SCREENSHOTS_DIR){let p=process.env.PORTFOLIO_SCREENSHOTS_DIR;fs.mkdirSync(p,{recursive:true});await page.screenshot({path:path.join(p,viewport.width+'-'+name+'.png'),animations:'disabled'});}};
  try{
   await page.goto(base+'/');await page.waitForFunction(()=>document.querySelectorAll('.showcase-tab').length===8);
   assert.equal(await page.title(),'Ahmed Khater | Intelligent Systems · Portfolio');
   assert.equal(squeeze(await page.locator('.hero-thesis').textContent()),'Intelligent Systems');
   assert.equal(await page.locator('#skill-grid .skill-card').count(),6);
   assert.equal(await page.locator('#history article').count(),7);
   assert.equal(await page.locator('#credentials .credential-card').count(),7);
   assert.equal(await page.locator('.contact-card').count(),4);
   assert.equal(await page.locator('.extra-links a').count(),3);
   assert.equal(await page.locator('#verification-grid a').count(),8);
   assert.match(await page.locator('.proof').innerText(),/138/);
   const pdf=await page.request.get(base+'/Ahmed_Khater_CV.pdf');assert.equal(pdf.status(),200);
   assert.equal(createHash('sha256').update(await pdf.body()).digest('hex'),'7b0f048d738e1d8a176bae780f16fc00eb3e94d97bafe38ace1703cfddf7482d');
   await shot('hero');
   await page.locator('#verification summary').click();
   assert.equal(await page.locator('#verification').evaluate(n=>n.open),true);
   assert.equal(await page.locator('.verified-project').count(),8);
   await page.locator('#verification summary').click();
   if(viewport.width<900){await page.locator('#menu').click();assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'true');await page.locator('nav a[href="#projects"]').click();assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'false');}
   else await page.locator('nav a[href="#projects"]').click();
   await page.locator('#grid-view').click();assert.equal(await page.locator('.project-card').count(),8);
   assert.equal(await page.locator('.project-card').filter({hasText:'QuizArena'}).count(),1);
   assert.equal(await page.locator('.project-card').filter({hasText:'AI Puzzle Studio'}).count(),1);
   await page.locator('#project-search').fill('Tesseract');assert.equal(await page.locator('.project-card').count(),1);
   await page.locator('#project-search').fill('not-present-xyz');assert.equal(await page.locator('.project-card').count(),0);assert.ok(await page.locator('.project-empty').isVisible());
   await page.locator('#project-clear').click();assert.equal(await page.locator('.project-card').count(),8);
   await page.locator('#filters button[data-group="2"]').click();assert.equal(await page.locator('.project-card').count(),4);
   await page.locator('#filters button[data-group="0"]').click();assert.equal(await page.locator('.project-card').count(),8);
   await page.locator('#project-search').fill('Emergency Department Optimization');assert.equal(await page.locator('.project-card').count(),1);
   await page.locator('.project-card .case').click();assert.equal(await page.locator('#case-dialog').evaluate(n=>n.open),true);
   assert.equal(await page.locator('#case-dialog').evaluate(n=>getComputedStyle(n).opacity),'1');
   assert.match(await page.locator('#case-content').innerText(),/Mohamed Attia/);
   assert.equal(await page.locator('.gallery-grid a').count(),5);
   assert.equal(await page.locator('#case-content a[href*="actions/runs/"]').count(),1);
   for(const img of await page.locator('.gallery-grid img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode())}
   await page.keyboard.press('Escape');await page.locator('#project-clear').click();
   await page.locator('#list-view').click();assert.equal(await page.locator('#grid').evaluate(n=>n.classList.contains('list-mode')),true);
   await page.locator('#show-view').click();assert.equal(await page.locator('#showcase-tabs button').count(),8);
   assert.ok(await page.locator('#showcase-verification a').isVisible());
   const previous=await page.locator('#showcase-project').innerText();await page.locator('#showcase-next').click();assert.notEqual(await page.locator('#showcase-project').innerText(),previous);await page.locator('#showcase-tabs button').filter({hasText:'QuizArena'}).click();assert.match(await page.locator('#showcase-project').innerText(),/QuizArena/);
   await page.locator('#knn-experiment').scrollIntoViewIfNeeded();
   const first=await page.locator('#prediction').innerText();await page.locator('#k').focus();await page.keyboard.press('ArrowLeft');assert.notEqual(await page.locator('#prediction').innerText(),first);
   await page.locator('#cluster-experiment').click();const before=Number((await page.locator('#cluster-loss').innerText()).replace(/\D/g,''));
   await page.locator('#cluster-step').click();assert.match(await page.locator('#cluster-status').innerText(),/Iteration 1/);
   const after=Number((await page.locator('#cluster-loss').innerText()).replace(/\D/g,''));assert.ok(after<before);
   await page.locator('#cluster-assignments').click();assert.equal(await page.locator('#cluster-lines path').count(),60);
   await page.locator('#cluster-k').focus();await page.keyboard.press('ArrowRight');assert.equal(await page.locator('#cluster-centers g').count(),4);
   await shot('kmeans');await page.locator('#lang').click();assert.equal(await page.locator('html').getAttribute('dir'),'rtl');assert.equal(squeeze(await page.locator('.hero-thesis').textContent()),'النظم الذكية');
   assert.match(await page.locator('#skills').innerText(),/علوم الحاسب والبرمجة/);
   assert.match(await page.locator('#cluster-status').innerText(),/التكرار/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await shot('arabic');
   await page.locator('#lang').click();assert.equal(await page.locator('html').getAttribute('dir'),'ltr');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   await page.locator('#grid-view').click();assert.equal(await page.locator('.project-card').count(),8);
   for(const img of await page.locator('.project-card img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode())}
   assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
   // Exercise actual demo entry points in the complete archive, not mocked project cards.
   await page.goto(base+'/demos/ai-puzzle-studio/');
   await page.locator('#compare').click();await page.locator('#puzzle-status').getByText('A* Search solved in 3 moves',{exact:false}).waitFor({timeout:20000});assert.equal(await page.locator('#comparison tr').count(),3);
   await page.locator('#tab-sudoku').click();await page.locator('#check-uniqueness').check();await page.locator('#run-sudoku').click();await page.locator('#sudoku-status').getByText('Valid solution found',{exact:false}).waitFor({timeout:20000});assert.equal(await page.locator('#sudoku-board .solved').count(),51);
   await page.goto(base+'/demos/depi-report/');assert.equal(await page.getByRole('tab').count(),5);
   await page.getByRole('tab',{name:'Crowding',exact:true}).click();assert.match(await page.locator('#metrics').innerText(),/47 min/);
   assert.equal(await page.locator('#image').evaluate(el=>el.decode().then(()=>el.naturalWidth)),1280);
   const med=await page.request.get(base+'/demos/meditrack/');assert.equal(med.status(),200);
   assert.match(await med.text(),/flutter_bootstrap\.js/);
   assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  }finally{await page.close()}
 });
}
