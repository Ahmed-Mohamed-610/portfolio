const fs=require('node:fs'), vm=require('node:vm'), test=require('node:test'), assert=require('node:assert/strict');
const p='./'; const html=fs.readFileSync(p+'index.html','utf8'), app=fs.readFileSync(p+'app.js','utf8');
const ctx=vm.createContext({});
vm.runInContext(fs.readFileSync(p+'projects.js','utf8')+'\n'+fs.readFileSync(p+'release-data.js','utf8')+'\nthis.result={projects,projectReleases}',ctx);
const {projects,projectReleases}=ctx.result;
test('six curated projects, each with an actual screenshot and primary GitHub source',()=>{
 assert.equal(projects.length,6);assert.equal(new Set(projects.map(x=>x.name[0])).size,6);
 for(const project of projects){assert.ok(fs.existsSync(p+'assets/'+project.image));const r=projectReleases[project.name[0]];assert.ok(r);assert.match(r.github,/^https:\/\/github\.com\/Ahmed-Mohamed-610\/[^/]+$/); assert.equal(r.state.length,2);}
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
