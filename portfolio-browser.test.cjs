const {test,after,before}=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const http=require('node:http'),path=require('node:path'),fs=require('node:fs');
let server,browser,base;
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.pdf':'application/pdf','.woff2':'font/woff2','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
before(async()=>{
 const root=path.resolve(process.env.PORTFOLIO_ROOT||__dirname);
 server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost'); const rel=decodeURIComponent(u.pathname.replace(/^\/+/,''))||'index.html';
  let file=path.resolve(root,rel);
  if(file.startsWith(root+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return;}
  res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
});
after(async()=>{await browser?.close();await new Promise(r=>server?.close(r)||r());});
for(const viewport of [{width:1366,height:900},{width:390,height:844}]){
 test(`visitor flow ${viewport.width}px (English + Arabic)`,async()=>{
  const page=await browser.newPage({viewport,reducedMotion:'reduce'});
  const shotDir=process.env.PORTFOLIO_SCREENSHOTS_DIR;
  const shot=async (name)=>{if(shotDir){fs.mkdirSync(shotDir,{recursive:true});await page.screenshot({path:path.join(shotDir,viewport.width+'-'+name+'.png'),animations:'disabled'});}};
  const errors=[],bad=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)bad.push(r.url())});
  try{
   await page.goto(base+'/');await page.locator('.card').first().waitFor();
   const count=await page.locator('.card').count();assert.equal(count,8);assert.equal(await page.locator('.more-repositories a').count(),3);assert.equal(await page.locator('.live-project').count(),2);assert.equal(await page.locator('.report-explorer').count(),1);assert.equal(await page.locator('.card').filter({hasText:'QuizArena'}).count(),1);assert.equal(await page.locator('.card').filter({hasText:'AI Puzzle Studio'}).count(),1);assert.equal(await page.locator('.card').filter({hasText:'Mail Lab'}).count(),0);assert.equal(await page.locator('.card').filter({hasText:'Student performance modeling'}).count(),0);
   assert.equal(await page.title(),'Ahmed Khater | Intelligent Systems · AI & Machine Learning');
   assert.equal(await page.locator('.contact-card').count(),4);assert.equal(await page.locator('.project-repo-row a[href^="https://github.com/"]').count(),8);assert.equal(await page.locator('.case-study-project').count(),1);assert.equal(await page.locator('.publication-project').count(),1);assert.equal(await page.locator('.dashboard-project').count(),1);assert.equal(await page.locator('#history article').count(),7);assert.equal(await page.locator('#credentials > div').count(),7);
   const pdf=await page.request.get(base+'/Ahmed_Khater_CV.pdf');assert.equal(pdf.status(),200);assert.ok((await pdf.body()).subarray(0,4).equals(Buffer.from('%PDF')));assert.equal(require('node:crypto').createHash('sha256').update(await pdf.body()).digest('hex'),'7b0f048d738e1d8a176bae780f16fc00eb3e94d97bafe38ace1703cfddf7482d');
   assert.ok(await page.locator('canvas').isVisible());await shot('english-hero');assert.equal(await page.locator('#skills .stack article').count(),6);assert.equal(await page.locator('.tools b').count(),6);await page.locator('#skills').scrollIntoViewIfNeeded();await shot('english-skills');await page.locator('#about').scrollIntoViewIfNeeded();await shot('english-about');
   await page.locator('#reset').click();
   if(viewport.width<500){await page.locator('#menu').click();assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'true');await page.locator('nav a[href="#projects"]').click();assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'false');}
   else await page.locator('nav a[href="#projects"]').click();await page.locator('#projects').scrollIntoViewIfNeeded();await shot('english-projects');
   await page.locator('#project-search').fill('Emergency Department Optimization');assert.equal(await page.locator('.card').count(),1);await page.locator('.dashboard-project').click();assert.match(await page.locator('#detail').innerText(),/Mohamed Attia/);assert.equal(await page.locator('.dashboard-gallery-grid a').count(),5);for(const img of await page.locator('.dashboard-gallery-grid img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());}await shot('depi-gallery');await page.keyboard.press('Escape');await page.locator('#project-search').fill('Tesseract');assert.equal(await page.locator('.card').count(),1);
   await page.locator('#project-search').fill('not-present-xyz');assert.equal(await page.locator('.card').count(),0);assert.ok(await page.locator('.project-empty').isVisible());
   await page.locator('#project-clear').click();assert.equal(await page.locator('.card').count(),count);
   await page.locator('.filters button[data-group="2"]').click();const filtered=await page.locator('.card').count();assert.ok(filtered>=1&&filtered<count);
   await page.locator('.filters button[data-group="0"]').click();assert.equal(await page.locator('.card').count(),count);
   await page.locator('.card').first().click();assert.ok(await page.locator('dialog').isVisible());assert.ok(await page.locator('#detail h2').textContent());await page.keyboard.press('Escape');assert.equal(await page.locator('dialog').isVisible(),false);
   await page.locator('#lang').click();assert.equal(await page.locator('html').getAttribute('dir'),'rtl');assert.equal(await page.locator('#skills .stack article').count(),6);assert.match(await page.locator('#skills').innerText(),/علوم الحاسب والبرمجة/);await page.locator('#skills').scrollIntoViewIfNeeded();await shot('arabic-skills');assert.equal(await page.locator('#history article').count(),7);assert.equal(await page.locator('#credentials > div').count(),7);
   await page.locator('#project-search').fill('الأفلام');assert.ok(await page.locator('.card').count()>=1);
   await page.locator('#project-clear').click();await page.locator('#projects').scrollIntoViewIfNeeded();await shot('arabic-projects');await page.locator('#lang').click();assert.equal(await page.locator('html').getAttribute('dir'),'ltr');
   for(const dir of ['ltr','rtl']){
    if(dir==='rtl')await page.locator('#lang').click();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'no horizontal overflow in '+dir);
   }
   let loaded=0;for(const img of await page.locator('.card img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());loaded++;}
   assert.equal(loaded,count);assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
   await page.goto(base+'/demos/ai-puzzle-studio/');await page.locator('#compare').click();await page.locator('#puzzle-status').getByText('A* Search solved in 3 moves',{exact:false}).waitFor({timeout:20000});assert.equal(await page.locator('#comparison tr').count(),3);await page.locator('#tab-sudoku').click();await page.locator('#check-uniqueness').check();await page.locator('#run-sudoku').click();await page.locator('#sudoku-status').getByText('Valid solution found',{exact:false}).waitFor({timeout:20000});assert.equal(await page.locator('#sudoku-board .solved').count(),51);assert.match(await page.locator('#uniqueness').innerText(),/unique|Exactly one/i);await page.goto(base+'/demos/depi-report/');assert.equal(await page.getByRole('tab').count(),5);await page.getByRole('tab',{name:'Crowding',exact:true}).click();assert.match(await page.locator('#metrics').innerText(),/47 min/);assert.equal(await page.locator('#image').evaluate(el=>el.decode().then(()=>el.naturalWidth)),1280);await page.locator('#lang').click();assert.equal(await page.locator('html').getAttribute('dir'),'rtl');await page.getByRole('tab',{name:'التحويلات'}).click();assert.match(await page.locator('#metrics').innerText(),/2K/);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.deepEqual(errors,[]);assert.deepEqual(bad,[]);
  }finally{await page.close();}
 });
}
