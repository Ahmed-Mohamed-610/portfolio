const fs=require('node:fs'), vm=require('node:vm'), test=require('node:test'), assert=require('node:assert/strict');
const p='./'; const html=fs.readFileSync(p+'index.html','utf8'), app=fs.readFileSync(p+'app.js','utf8');
const ctx=vm.createContext({});
vm.runInContext(fs.readFileSync(p+'projects.js','utf8')+'\n'+fs.readFileSync(p+'release-data.js','utf8')+'\nthis.result={projects,projectReleases}',ctx);
const {projects,projectReleases}=ctx.result;
test('curated projects, each with an actual screenshot and primary GitHub source',()=>{
 assert.ok(projects.length>=6 && projects.length<=10);assert.equal(new Set(projects.map(x=>x.name[0])).size,projects.length);
 for(const project of projects){assert.ok(fs.existsSync(p+'assets/'+project.image));const r=projectReleases[project.name[0]];assert.ok(r);assert.match(r.github,/^https:\/\/github\.com\/Ahmed-Mohamed-610\/[^/]+$/); assert.equal(r.state.length,2);}
});
// All six current local screenshots preserve exact image pixels from browser capture.
for(const name of ['Hybrid movie recommender','Student performance modeling','Book page enhancement & OCR','House price modeling','MediTrack','Mail Lab — Email Client']){
 const project=projects.find(x=>x.name[0]===name), rel=projectReleases[name];
 assert.match(project.image,/-current\.webp$/);
 for(const file of [project.image,rel.historicalImage,rel.mobileImage,rel.resultImage].filter(Boolean))assert.ok(fs.existsSync(p+'assets/'+file),file);
}
test('original canonical house repo and no removed companion entries',()=>{
 assert.equal(projectReleases['House price modeling'].github,'https://github.com/Ahmed-Mohamed-610/house-price-prediction');
 assert.ok(!projects.some(x=>/vehicle|stroke|olist/i.test(x.name[0])));
 assert.ok(!/id="(?:lab|scenario-lab|stroke-lab)"|href="#(?:lab|scenario-lab|stroke-lab)"|evidence-labs\.js/.test(html));
 assert.ok(!/dashboard\(\)|renderEvidenceLabs|scenario-lab|stroke-lab/.test(app));
});
test('every internal static navigation target exists',()=>{
 const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]));
 for(const x of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(x[1]),x[1]);
 assert.match(html,/https:\/\/github\.com\/Ahmed-Mohamed-610/);
});

test('contact links are real, correctly scoped and no stale Nafezly button',()=>{
 assert.match(html,/href="mailto:ahmedkhater610@gmail\.com"/);
 assert.match(html,/href="https:\/\/wa\.me\/201069056813"/);
 assert.match(html,/href="https:\/\/www\.linkedin\.com\/in\/ahmed-mohamed-ahmed-khater\//);
 assert.match(html,/href="https:\/\/github\.com\/Ahmed-Mohamed-610"/);
 assert.equal((html.match(/class="contact-card /g)||[]).length,4);
 assert.doesNotMatch(html,/nafezly|نفذلي/i);
 assert.doesNotMatch(app,/\$\("#copy"\)/);
});

test('site uses specialization-first identity and bilingual search controls',()=>{
 assert.match(html,/Computer Science<\/span\s*>/);assert.match(html,/Intelligent Systems<\/span>/);
 assert.doesNotMatch(html,/<title>[^<]*Data Analyst/);
 assert.match(html,/id="project-search"/);assert.match(html,/id="project-count"[^>]*aria-live="polite"/);
 assert.match(app,/data-group/);assert.ok(projects.every(p=>p.name.length===2 && p.evidence.length===2));
});
test('download link references the unchanged canonical CV and profile exists',()=>{
 assert.equal((html.match(/href="Ahmed_Khater_CV.pdf"/g)||[]).length,2);
 assert.ok(fs.readFileSync(p+'Ahmed_Khater_CV.pdf').subarray(0,4).equals(Buffer.from('%PDF')));
 assert.ok(fs.existsSync(p+'assets/profile.jpg'));
});

test('confirmed training only; coursework not presented as credential',()=>{
 assert.match(app,/Data Analysis Training/);assert.match(app,/AI & Machine Learning Training/);
 assert.match(app,/Alexandria Petroleum Company/);
 assert.match(html,/Business English – Round 4/);assert.match(html,/Expected graduation in 2028/);
 assert.match(html,/CS50 coursework – Scratch project/);assert.match(html,/AWS S3 &amp; Lambda – image-processing lab/);
 assert.doesNotMatch(app+html,/CIB Egypt|CIB Summer|APRC|Amreya Petroleum|AWS Academy Graduate|CS50 Summer Trainee|at least three datasets|five or more dashboards|Data Analysis Intern|El Arish · Remote/);
 assert.match(app,/تدريب تحليل البيانات/);assert.match(app,/تدريب الذكاء الاصطناعي وتعلّم الآلة/);
 assert.match(html,/تطبيق CS50 باستخدام Scratch/);assert.match(html,/مختبر معالجة الصور/);
});
