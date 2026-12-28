const fs=require('node:fs'), vm=require('node:vm'), test=require('node:test'), assert=require('node:assert/strict');
const p='./'; const html=fs.readFileSync(p+'index.html','utf8'), app=fs.readFileSync(p+'app.js','utf8');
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
 assert.equal(projectReleases['AWS face detection workflow'],undefined);
 assert.ok(!projects.some(p=>/AWS face detection|vehicle cost/i.test(p.name[0])));
 const fifa=projectReleases['FIFA player model evaluation'];
 assert.equal(fifa.github,'https://github.com/Ahmed-Mohamed-610/fifa-player-modeling');
 assert.equal(fifa.demo,undefined);assert.match(fifa.changes[0],/raw game dataset and private rows remain excluded/);
 assert.match(fifa.checks[0],/not real-player scouting/);
});
// The retained current local screenshots and authentic new browser captures must exist.
for(const name of ['Hybrid movie recommender','Book page enhancement & OCR','House price modeling','MediTrack']){
 const project=projects.find(x=>x.name[0]===name), rel=projectReleases[name];
 assert.match(project.image,/-current\.webp$/);
 for(const file of [project.image,rel.historicalImage,rel.mobileImage,rel.resultImage].filter(Boolean))assert.ok(fs.existsSync(p+'assets/'+file),file);
}
test('new featured projects, independent links, and working portable puzzle demo',()=>{
 const quiz=projectReleases.QuizArena,puzzle=projectReleases['AI Puzzle Studio'];
 assert.equal(quiz.github,'https://github.com/Ahmed-Mohamed-610/quizarena');
 assert.equal(quiz.demo,undefined);assert.match(quiz.checks[0],/21 backend tests/);
 assert.equal(puzzle.github,'https://github.com/Ahmed-Mohamed-610/ai-puzzle-studio');
 assert.equal(puzzle.demo,'demos/ai-puzzle-studio/');
 for(const f of ['index.html','style.css','algorithms.mjs','app.mjs','worker.mjs']) assert.ok(fs.existsSync(p+'demos/ai-puzzle-studio/'+f),f);
 for(const release of [quiz,puzzle])for(const f of [release.mobileImage,release.resultImage])assert.ok(fs.existsSync(p+'assets/'+f),f);
 assert.ok(!projects.some(x=>['Student performance modeling','Mail Lab — Email Client'].includes(x.name[0])));
 for(const slug of ['mlflow-model-selection','explainable-ai-shap','smart-habit-tracker'])assert.ok(html.includes('https://github.com/Ahmed-Mohamed-610/'+slug),slug);
});
test('second engineering pass links verified test records and the accessible DEPI explorer',()=>{
 const rows=Object.values(projectReleases);assert.equal(rows.length,8);
 for(const r of rows)assert.match(r.verification,/^https:\/\/github\.com\/Ahmed-Mohamed-610\/[^/]+\/actions\/runs\/[1-9]\d*$/);
 const d=projectReleases['Emergency Department Optimization in Egypt'];assert.equal(d.reportViewer,'demos/depi-report/');assert.equal(d.demo,undefined);
 for(const f of ['index.html','style.css','app.js','report-data.js'])assert.ok(fs.existsSync(p+d.reportViewer+f),f);
 for(const view of d.gallery)assert.ok(fs.readFileSync(p+d.reportViewer+view.image).equals(fs.readFileSync(p+'assets/'+view.image)),view.image);
 const viewer=fs.readFileSync(p+d.reportViewer+'index.html','utf8');assert.match(viewer,/not a live Power BI report/);assert.doesNotMatch(viewer,/<(?:input|form)\b/);
 assert.match(projectReleases.MediTrack.checks[0],/27 Flutter tests/);assert.match(projectReleases['House price modeling'].checks[0],/26 backend regression/);
});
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
test('both download links serve the approved canonical CV and unchanged original portrait',()=>{
 assert.equal((html.match(/href="Ahmed_Khater_CV.pdf"/g)||[]).length,2);
 assert.ok(fs.readFileSync(p+'Ahmed_Khater_CV.pdf').subarray(0,4).equals(Buffer.from('%PDF')));
 assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(p+'Ahmed_Khater_CV.pdf')).digest('hex'),'7b0f048d738e1d8a176bae780f16fc00eb3e94d97bafe38ace1703cfddf7482d');
 assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(p+'assets/profile.jpg')).digest('hex'),'56f4f54189b368e214b2f47069981c45bde28c6c956a510b38559eceb7c65a9a');
});

test('original experience, credentials and additional coursework restored in both languages',()=>{
 for(const claim of ['Data Analysis Intern','AI & Machine Learning Trainee','CIB Egypt','CS50 Summer Trainee','Alexandria Petroleum Company','Amreya Petroleum Refining Company','Huawei ICT Academy-Egypt'])assert.ok(app.includes(claim),claim);
 for(const claim of ['AWS Academy Graduate – Cloud Foundations','Data Analytics – Data Analyst Specialist','Business English – Round 4','Generative AI Program','Summer Training Certificate','Summer Training Completion Certificate','HCIA-AI V4.0 – Certificate of Completion','Web Development Foundations','Introduction to Artificial Intelligence','Database Management & SQL','Expected graduation in 2028'])assert.ok(html.includes(claim),claim);
 assert.doesNotMatch(app+html,/at least three datasets|five or more dashboards/);
 for(const claim of ['متدرب تحليل بيانات','متدرب ذكاء اصطناعي وتعلّم آلة','شركة الإسكندرية للبترول','شركة العامرية لتكرير البترول'])assert.ok(app.includes(claim),claim);
 assert.match(html,/الإنجليزية للأعمال – الدفعة الرابعة/);
});

test('specialization-first skills and authentic academic topics are visible in both languages',()=>{
 assert.match(html,/Computer science & programming/);
 for(const text of ['Artificial intelligence & machine learning','Software development','Data analytics & business intelligence','Mathematics & optimization','Applied technologies & coursework','data structures','algorithms','neural networks','linear algebra','probability','statistics','discrete structures','Current coursework and practical exposure','OpenCV','Tesseract OCR','AWS Cloud Foundations','Flutter','Dart','FastAPI','React','scikit-learn','Power BI','Tableau','Generative AI','Deep learning','Cybersecurity fundamentals'])assert.ok(html.toLowerCase().includes(text.toLowerCase()),text);
 assert.match(html,/المهارات التقنية والمسار الأكاديمي/);
 assert.match(html,/دراسة وتطبيقات في الرؤية الحاسوبية/);
 assert.doesNotMatch(html,/GPA|transcript|student ID/i);
 assert.match(html,/Computer Science<\/span/);assert.match(html,/Intelligent Systems<\/span/);
});
