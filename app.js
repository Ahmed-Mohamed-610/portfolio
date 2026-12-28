const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let ar = false,
  category = 0, query = "";
const L = (en, arabic) => (ar ? arabic : en);
const dialog = $("dialog");
const txt = (pair) => pair[Number(ar)];
const report = (p) => "assets/" + p.image;
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const normalize = value => String(value ?? "").normalize("NFKC").toLocaleLowerCase().replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآ]/g,"ا");
const groups = [
  [0,"All","الكل"],
  [2,"Machine learning","تعلم الآلة"],
  [3,"Coursework & software","مشاريع جامعية وبرمجة"],
  [4,"Data & BI","البيانات وذكاء الأعمال"],
  [5,"Cloud & infrastructure","الحوسبة السحابية والبنية التحتية"],
];
const projectSearch = $("#project-search"), projectClear = $("#project-clear");
let openedFrom = null;
const releaseFor = p => typeof projectReleases === "undefined" ? undefined : projectReleases[p.name[0]];
function cards() {
  const list = projects.filter(p => (!category || p.group === category || p.groups?.includes(category)) &&
    (!query || normalize([p.name,p.tool,p.question,p.approach,p.caption,p.metric,p.evidence].flat().join(" ")).includes(normalize(query))));
  $("#project-count").textContent = L(`${list.length} of ${projects.length} projects`, `${list.length} من ${projects.length} مشاريع`);
  projectClear.hidden = !query;
  if (!list.length) {
    $(".grid").innerHTML = `<div class="project-empty"><h3>${L("No matching projects","لا توجد مشاريع مطابقة")}</h3><p>${L("Try another search or select All.","جرّب عبارة بحث أخرى أو اختر الكل.")}</p></div>`;
    return;
  }
  $(".grid").innerHTML = list.map(p => {
    const release=releaseFor(p), featured=p.featured && category===0 && !query;
    return `<article class="project-shell ${featured?'featured-shell':''}">
      <button class="card ${featured?'featured-card':''}" data-key="${projects.indexOf(p)}" aria-haspopup="dialog">
        ${p.image ? `<span class="visual authentic"><img loading="lazy" decoding="async" alt="${esc(txt(p.name))}" src="${report(p)}"></span>` : `<span class="visual text-evidence"><strong dir="ltr">${p.metric}</strong><span>${L('Verified test / evaluation summary','ملخص اختبارات أو تقييم فعلي')}</span></span>`}
        <span class="desc"><small dir="ltr">${p.tool}</small><span class="evidence-mark">${txt(p.evidence)}</span>${release? `<span class="release-mark">${txt(release.state)}</span>`:""}<strong>${txt(p.name)}</strong><span>${txt(p.question)}</span><span class="card-metric"><bdi>${p.metric}</bdi> · ${txt(p.caption)}</span><span class="more">${L('Read case study','اقرأ دراسة الحالة')}</span></span>
      </button>
      <div class="project-repo-row">${release?.github ? `<a class="github-project" href="${release.github}" target="_blank" rel="noopener" aria-label="${L('View GitHub repository for','عرض مستودع GitHub لمشروع')} ${txt(p.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16"/></svg><span>${L('View source on GitHub','عرض الكود على GitHub')}</span></a>` : `<span class="repo-pending">${L('Source not yet published','المصدر لم يُنشر بعد')}</span>`}${release?.demo ? `<a class="github-project live-project" href="${esc(release.demo)}" target="_blank" rel="noopener noreferrer">${L('Live demo','عرض مباشر')} ↗</a>` : ''}</div>
    </article>`;
  }).join('');
  all('.card').forEach(b => b.onclick = () => { openedFrom = b; openCase(projects[b.dataset.key]); });
}
function filters() {
  const visibleGroups = groups.filter(([id]) => !id || projects.some(p => p.group===id || p.groups?.includes(id)));
  $(".filters").setAttribute("aria-label",L("Filter projects","تصفية المشاريع"));
  $(".filters").innerHTML = visibleGroups.map(([id,en,arabic]) =>
    `<button type="button" data-group="${id}" aria-pressed="${id===category}">${L(en,arabic)}</button>`).join("");
  all(".filters button").forEach(b => b.onclick = () => {
    category = Number(b.dataset.group);
    filters();
    $(".filters").querySelector(`[data-group="${category}"]`)?.focus({preventScroll:true});
    if (!reduce && window.gsap) gsap.from(".card",{opacity:0,y:12,stagger:.04,duration:.3});
  });
  cards();
}
projectSearch.addEventListener("input",()=>{query=projectSearch.value.trim();cards();});
projectClear.addEventListener("click",()=>{projectSearch.value="";query="";cards();projectSearch.focus();});
dialog.addEventListener("close",()=>{ if(openedFrom?.isConnected) openedFrom.focus(); });
function openCase(p) {
  $("#detail").innerHTML = `<small dir="ltr">${p.tool}</small><h2 id="title">${txt(p.name)}</h2><p class="evidence-detail">${txt(p.evidence)}</p><p>${txt(p.question)}</p><h3>${L('Approach','المنهجية')}</h3><p>${txt(p.approach)}</p><h3>${L('Result','النتيجة')}</h3><p>${txt(p.result)}</p>`;
  const release=releaseFor(p);
  if (release) {
    $("#detail").insertAdjacentHTML('beforeend',`<section class="release-panel"><small>${txt(release.state)}</small><h3>${L('Updated edition & verification','النسخة المحدثة والتحقق')}</h3><p>${txt(release.changes)}</p><h4>${L('What was checked','ما تم اختباره')}</h4><p>${txt(release.checks)}</p><div class="release-actions">${release.demo? `<a href="${release.demo}" class="release-demo">${L('Try interactive companion','جرّب التطبيق التفاعلي')}</a>`:''}${release.github? `<a href="${release.github}" target="_blank" rel="noopener">${L('View public GitHub edition, README & run commands','عرض نسخة GitHub العامة وREADME وأوامر التشغيل')}</a>`:''}${release.source? `<a href="${release.source}" target="_blank" rel="noopener">${L('Original archived source','أرشيف الكود الأصلي')}</a>`:''}${release.original? `<a href="assets/${release.original}" target="_blank" rel="noopener">${L('Original interface screenshot','لقطة الواجهة الأصلية')}</a>`:''}${release.evaluation? `<a href="assets/${release.evaluation}" target="_blank" rel="noopener">${L('Actual model evaluation chart','رسم تقييم النموذج الفعلي')}</a>`:''} ${release.testLog? `<a href="assets/${esc(release.testLog)}" target="_blank" rel="noopener">${L('Actual local test log','سجل الاختبارات المحلية الفعلي')}</a>`:''}${release.historicalImage? `<a href="assets/${esc(release.historicalImage)}" target="_blank" rel="noopener">${L('Earlier interface screenshot','لقطة سابقة للواجهة')}</a>`:''}${release.mobileImage? `<a href="assets/${esc(release.mobileImage)}" target="_blank" rel="noopener">${L('Current mobile screenshot','لقطة الهاتف الحالية')}</a>`:''}${release.resultImage? `<a href="assets/${release.resultImage}" target="_blank" rel="noopener">${L('Actual result screen','لقطة شاشة النتيجة الفعلية')}</a>`:''}</div></section>`);
    if ($('.release-demo')) $('.release-demo').onclick=()=>dialog.close();
  }
  if (p.image) $("#detail").insertAdjacentHTML('beforeend',`<figure><a rel="noopener" target="_blank" href="${report(p)}"><img src="${report(p)}" alt="${esc(txt(p.name))}">${L('Open screenshot / output / evaluation','افتح لقطة التشغيل أو الناتج أو التقييم')}</a><figcaption>${txt(p.evidence)}</figcaption></figure>`);
  dialog.showModal(); dialog.scrollTop = 0;
}
$("#close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (
    e.target === dialog &&
    (e.clientX < dialog.getBoundingClientRect().left ||
      e.clientX > dialog.getBoundingClientRect().right ||
      e.clientY < dialog.getBoundingClientRect().top ||
      e.clientY > dialog.getBoundingClientRect().bottom)
  )
    dialog.close();
};
function journey() {
  const training = [
    [
      L("Training","تدريب"),
      L("Data Analysis Training","تدريب تحليل البيانات"),
      L("Digital Egypt Pioneers Initiative (DEPI)","مبادرة رواد مصر الرقمية (DEPI)"),
      L("Data analytics","تحليل البيانات"),
      L("I practiced data preparation and modeling with Power Query and Power Pivot, and explored dashboard building in Excel and Power BI.","تدرّبت على تجهيز البيانات ونمذجتها باستخدام Power Query وPower Pivot، وتعرّفت على تصميم لوحات البيانات في Excel وPower BI.")
    ],
    [
      L("Training","تدريب"),
      L("AI & Machine Learning Training","تدريب الذكاء الاصطناعي وتعلّم الآلة"),
      L("Information Technology Institute (ITI)","معهد تكنولوجيا المعلومات (ITI)"),
      L("Applied AI","الذكاء الاصطناعي التطبيقي"),
      L("Training in artificial intelligence and machine learning.","تدريب في مجال الذكاء الاصطناعي وتعلّم الآلة.")
    ],
    [
      L("Summer training","تدريب صيفي"),
      L("Industrial Summer Training","تدريب صناعي صيفي"),
      L("Alexandria Petroleum Company","شركة الإسكندرية للبترول"),
      L("Alexandria, Egypt","الإسكندرية، مصر"),
      L("Explored industrial departments, safety practices and cybersecurity topics during summer training.","تعرّفت على الأقسام الصناعية وممارسات السلامة وموضوعات الأمن السيبراني خلال التدريب الصيفي.")
    ]
  ];
  $("#history").innerHTML = training
    .map(
      ([date, title, org, place, body]) => `
  <article><div class="when"><small>${date}</small><span>${place}</span></div>
  <h3>${title}</h3><div class="org">${org}</div><p>${body}</p></article>`,
    )
    .join("");
}
const nav = $("nav"),
  menu = $("#menu");
function toggle(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
function active() {
  let current = "#home";
  for (const link of nav.children)
    if ($(link.hash).getBoundingClientRect().top < 154) current = link.hash;
  if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 8)
    current = "";
  for (const link of nav.children) {
    link.classList.toggle("current", link.hash === current);
    if(link.hash===current) link.setAttribute("aria-current","location");
    else link.removeAttribute("aria-current");
  }
  $("header").classList.toggle("scrolled", scrollY > 12);
  const range = document.documentElement.scrollHeight - window.innerHeight;
  const progress = range > 0 ? Math.min(1,Math.max(0,scrollY/range)) : 0;
  $(".reading-progress span").style.transform = "scaleX(" + progress + ")";
}
addEventListener("scroll", active, { passive: true });
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
function tick() {
  $("time").textContent =
    clock.format(new Date()) + " " + L("local time", "بالتوقيت المحلي");
}
setInterval(tick, 1000);
all("[data-ar]").forEach((n) => (n.dataset.en = n.textContent));
function translate() {
  const root = document.documentElement;
  root.lang = ar ? "ar" : "en";
  root.dir = ar ? "rtl" : "ltr";
  all("[data-ar]").forEach(
    (n) => (n.textContent = ar ? n.dataset.ar : n.dataset.en),
  );
  document.title = L(
    "Ahmed Khater | Intelligent Systems · AI & Machine Learning",
    "أحمد خاطر | النظم الذكية · الذكاء الاصطناعي وتعلّم الآلة",
  );
  for (const [name, en, arabic] of [
    ["#reset", "Reset globe", "إعادة الكرة الأرضية لوضعها الأول"],
    [
      "canvas",
      "Use left and right keys to rotate. Home to reset.",
      "استخدم السهمين للتدوير وزر Home للعودة.",
    ],
    ["#menu", "Menu", "القائمة"],
    ["#close", "Close", "إغلاق"],
    [".portrait", "Ahmed Khater", "أحمد خاطر"],
  ])
    $(name).setAttribute("aria-label", L(en, arabic));
  $("#reset").title = $("#reset").getAttribute("aria-label");
  projectSearch.placeholder = L("Search projects or tools","ابحث باسم المشروع أو التقنية");
  filters();
  journey();
  tick();
  active();
}
try {
  ar = localStorage.getItem("ak-lang") === "ar";
} catch {}
translate();
$("#lang").onclick = () => {
  const section = all("main > .block, footer")
    .filter((n) => n.getBoundingClientRect().top <= 150)
    .pop();
  const old = section?.getBoundingClientRect().top;
  ar = !ar;
  translate();
  try {
    localStorage.setItem("ak-lang", ar ? "ar" : "en");
  } catch {}
  if (section)
    window.scrollBy({
      top: section.getBoundingClientRect().top - old,
      behavior: "instant",
    });
};
let seed = 98;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
for (let i = 0; i < 225; i++) {
  const star = document.createElement("span"),
    s = 0.4 + random() * 1.8;
  star.style.cssText =
    "width:" +
    s +
    "px;height:" +
    s +
    "px;top:" +
    random() * 100 +
    "%;left:" +
    random() * 100 +
    "%;opacity:" +
    (random() * 0.6 + 0.08);
  $("#stars").append(star);
}
if (!reduce && window.gsap) {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.from(".orb", { scale: 0.84, opacity: 0, duration: 1.35 })
    .from(".intro > *", { opacity: 0, y: 22, stagger: 0.085, duration: 0.8 }, 0)
    .from(".controls", { opacity: 0, y: 8, duration: 0.55 }, 0.55);
  gsap.to("#stars", {
    opacity: 0.62,
    y: -10,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
    duration: 6,
  });
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          gsap.from(entry.target, {
            opacity: 0.15,
            y: 18,
            duration: 0.58,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -30px 0px" },
  );
  all(".block h2,.project-shell,.stack article,#history article,.portrait,.contact-card").forEach(
    (el) => observer.observe(el),
  );
}
