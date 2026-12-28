const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let ar = false,
  category = 0;
const L = (en, arabic) => (ar ? arabic : en);
const dialog = $("dialog");
const txt = (pair) => pair[Number(ar)];
const report = (p) => "assets/" + p.image;
const releaseFor = p => typeof projectReleases === "undefined" ? undefined : projectReleases[p.name[0]];
function cards() {
  const list = projects.filter((p) => !category || p.group === category);
  $(".grid").innerHTML = list.map(p => {
    const release=releaseFor(p), featured=p.featured && category===0;
    return `<article class="project-shell ${featured?'featured-shell':''}">
      <button class="card ${featured?'featured-card':''}" data-key="${projects.indexOf(p)}">
        ${p.image ? `<span class="visual authentic"><img loading="lazy" decoding="async" alt="${txt(p.name)}" src="${report(p)}"></span>` : `<span class="visual text-evidence"><strong dir="ltr">${p.metric}</strong><span>${L('No screenshot available','بدون لقطة متاحة')}</span></span>`}
        <span class="desc"><small dir="ltr">${p.tool}</small><span class="evidence-mark">${txt(p.evidence)}</span>${release? `<span class="release-mark">${txt(release.state)}</span>`:""}<strong>${txt(p.name)}</strong><span>${txt(p.question)}</span><span class="card-metric"><bdi>${p.metric}</bdi> · ${txt(p.caption)}</span><span class="more">${L('Read case study','اقرأ دراسة الحالة')}</span></span>
      </button>
      <div class="project-repo-row">${release?.github ? `<a class="github-project" href="${release.github}" target="_blank" rel="noopener" aria-label="${L('View GitHub repository for','عرض مستودع GitHub لمشروع')} ${txt(p.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-14-4 16"/></svg><span>${L('View source on GitHub','عرض الكود على GitHub')}</span></a>` : `<span class="repo-pending">${L('Source repository not available yet','مستودع الكود غير متاح حاليًا')}</span>`}</div>
    </article>`;
  }).join('');
  all('.card').forEach(b => b.onclick = () => openCase(projects[b.dataset.key]));
}
function filters() {
  $(".filters").innerHTML = [
    L("All", "الكل"),
    L("Machine learning", "تعلم الآلة"),
    L("Coursework & software", "مشاريع جامعية وبرمجة"),
  ]
    .map(
      (n, i) =>
        '<button aria-pressed="' + ((i===0?0:i+1) === category) + '">' + n + "</button>",
    )
    .join("");
  all(".filters button").forEach(
    (b, i) =>
      (b.onclick = () => {
        category = i===0?0:i+1;

        filters();
        $(".filters").children[i].focus({ preventScroll: true });
        if (!reduce && window.gsap)
          gsap.from(".card", {
            opacity: 0,
            y: 12,
            stagger: 0.04,
            duration: 0.3,
          });
      }),
  );
  cards();
}
function openCase(p) {
  $("#detail").innerHTML = `<small dir="ltr">${p.tool}</small><h2 id="title">${txt(p.name)}</h2><p class="evidence-detail">${txt(p.evidence)}</p><p>${txt(p.question)}</p><h3>${L('Approach','المنهجية')}</h3><p>${txt(p.approach)}</p><h3>${L('Result','النتيجة')}</h3><p>${txt(p.result)}</p>`;
  const release=releaseFor(p);
  if (release) {
    $("#detail").insertAdjacentHTML('beforeend',`<section class="release-panel"><small>${txt(release.state)}</small><h3>${L('Updated edition & verification','النسخة المحدثة والتحقق')}</h3><p>${txt(release.changes)}</p><h4>${L('What was checked','ما تم اختباره')}</h4><p>${txt(release.checks)}</p><div class="release-actions">${release.demo? `<a href="${release.demo}" class="release-demo">${L('Try interactive companion','جرّب التطبيق التفاعلي')}</a>`:''}${release.github? `<a href="${release.github}" target="_blank" rel="noopener">${L('View public GitHub edition, README & run commands','عرض نسخة GitHub العامة وREADME وأوامر التشغيل')}</a>`:''}${release.source? `<a href="${release.source}" target="_blank" rel="noopener">${L('Original archived source','أرشيف الكود الأصلي')}</a>`:''}${release.original? `<a href="assets/${release.original}" target="_blank" rel="noopener">${L('Original interface screenshot','لقطة الواجهة الأصلية')}</a>`:''}${release.evaluation? `<a href="assets/${release.evaluation}" target="_blank" rel="noopener">${L('Actual model evaluation chart','رسم تقييم النموذج الفعلي')}</a>`:''}${release.resultImage? `<a href="assets/${release.resultImage}" target="_blank" rel="noopener">${L('Actual result screen','لقطة شاشة النتيجة الفعلية')}</a>`:''}</div></section>`);
    if ($('.release-demo')) $('.release-demo').onclick=()=>dialog.close();
  }
  if (p.image) $("#detail").insertAdjacentHTML('beforeend',`<figure><a rel="noopener" target="_blank" href="${report(p)}"><img src="${report(p)}" alt="${txt(p.name)}">${L('Open screenshot / output','افتح لقطة التشغيل أو الناتج')}</a><figcaption>${txt(p.evidence)}</figcaption></figure>`);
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
      L("Nov 2025 – Jul 2026", "نوفمبر ٢٠٢٥ – يوليو ٢٠٢٦"),
      L("Data Analysis Intern", "متدرب تحليل بيانات"),
      L(
        "Digital Egypt Pioneers Initiative (DEPI)",
        "مبادرة رواد مصر الرقمية (DEPI)",
      ),
      L("Alexandria · Hybrid", "الإسكندرية · تدريب هجين"),
      L(
        "I cleaned and combined data from at least three datasets using Python, SQL and Power Query. I built five or more dashboards in Power BI and Excel to help project teams track performance and identify trends.",
        "نظّفت بيانات من ثلاث مجموعات على الأقل ودمجتها باستخدام Python وSQL وPower Query. صممت خمس لوحات بيانات على الأقل في Power BI وExcel لمساعدة فرق العمل على متابعة الأداء وتحديد الاتجاهات.",
      ),
    ],
    [
      L("Jul 2026", "يوليو ٢٠٢٦"),
      L("AI & Machine Learning Trainee", "متدرب ذكاء اصطناعي وتعلّم آلة"),
      L(
        "Information Technology Institute (ITI)",
        "معهد تكنولوجيا المعلومات (ITI)",
      ),
      L("El Arish · Remote", "فرع العريش · عن بُعد"),
      L(
        "I prepared datasets with Pandas and NumPy, trained classification and regression models in Python and compared their performance in practical labs.",
        "جهزت البيانات باستخدام Pandas وNumPy، ودربت نماذج للتصنيف والانحدار بلغة Python وقارنت أداءها في تطبيقات عملية.",
      ),
    ],
    [
      L("Jul 2026", "يوليو ٢٠٢٦"),
      L("Generative AI Intern", "متدرب ذكاء اصطناعي توليدي"),
      L("CIB Egypt", "البنك التجاري الدولي (CIB)"),
      L("Alexandria · Remote", "الإسكندرية · عن بُعد"),
      L(
        "I explored how banks use generative AI and analytics in customer service and risk management. The program also covered cybersecurity and financial inclusion.",
        "درست استخدامات الذكاء الاصطناعي التوليدي وتحليل البيانات في خدمة العملاء وإدارة المخاطر المصرفية. تناول التدريب أيضًا الأمن السيبراني والشمول المالي.",
      ),
    ],
    [
      L("Aug – Sep 2026", "أغسطس – سبتمبر ٢٠٢٦"),
      L("CS50 Summer Trainee", "متدرب صيفي في برنامج CS50"),
      L(
        "Information Technology Institute (ITI)",
        "معهد تكنولوجيا المعلومات (ITI)",
      ),
      L("New Valley · Remote", "فرع الوادي الجديد · عن بُعد"),
      L(
        "I studied programming, algorithms and computer science fundamentals through Harvard’s CS50 curriculum in the ITI summer program.",
        "درست أساسيات البرمجة والخوارزميات وعلوم الحاسب ضمن التدريب الصيفي للمعهد باستخدام منهج CS50 من جامعة هارفارد.",
      ),
    ],
    [
      L("Aug 2026", "أغسطس ٢٠٢٦"),
      L("Intelligent Systems Trainee", "متدرب نظم ذكية"),
      L("Alexandria Petroleum Company", "شركة الإسكندرية للبترول"),
      L("El Dekheila, Alexandria · On-site", "الدخيلة، الإسكندرية · حضوري"),
      L(
        "I learned how production departments work together in petroleum operations and studied health, safety and environmental practices on site.",
        "تعرّفت على دور أقسام الإنتاج في العمليات البترولية ودرست ممارسات الصحة والسلامة والبيئة في موقع العمل.",
      ),
    ],
    [
      L("Jul – Aug 2026", "يوليو – أغسطس ٢٠٢٦"),
      L(
        "Industrial Automation & Control Systems Trainee",
        "متدرب أتمتة صناعية ونظم تحكم",
      ),
      L(
        "Amreya Petroleum Refining Company (APRC)",
        "شركة العامرية لتكرير البترول (APRC)",
      ),
      L("Amreya, Alexandria · On-site", "العامرية، الإسكندرية · حضوري"),
      L(
        "I studied the role of distributed control systems (DCS) in refinery operations as part of hands-on training in industrial automation.",
        "درست دور أنظمة التحكم الموزّع (DCS) في تشغيل وحدات التكرير خلال التدريب العملي على الأتمتة الصناعية.",
      ),
    ],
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
  for (const link of nav.children)
    link.classList.toggle("current", link.hash === current);
  $("header").classList.toggle("scrolled", scrollY > 12);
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
    "Ahmed Khater | Data Analyst · Alexandria, Egypt",
    "أحمد خاطر | محلل بيانات · الإسكندرية، مصر",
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
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($(".mail").textContent);
    $("#copy").textContent = L("Copied!", "تم النسخ");
  } catch {
    const r = document.createRange();
    r.selectNodeContents($(".mail"));
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    $("#copy").textContent = L("Email selected", "تم تحديد العنوان");
  }
  setTimeout(
    () => ($("#copy").textContent = L("Copy email", "نسخ البريد")),
    2200,
  );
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
            y: 26,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -30px 0px" },
  );
  all(".block h2,.dash,.stack article,#history article,.portrait").forEach(
    (el) => observer.observe(el),
  );
}
