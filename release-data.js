// Verification and source links for the eight showcased case studies.
const projectReleases = {
  "Hybrid movie recommender": {
    "state": [
      "Verified · 16 tests passed",
      "تم التحقق · نجح ١٦ اختبارًا"
    ],
    "changes": [
      "The updated validation tab adds an offline top-10 retrieval evaluation with observed-positive Recall, NDCG and hit rate. Validation and cold-item inclusion rules are explicit; CSV exports and input handling are hardened. The public demo uses a synthetic fixture.",
      "أضيف لتبويب التحقق تقييم استرجاع أفضل ١٠ عناصر باستخدام Recall وNDCG ومعدل الإصابة للإيجابيات المرصودة، مع توضيح حدود التحقق والعناصر غير المرئية، وتحسين المدخلات وتصدير CSV. العرض العام يستخدم عينة اصطناعية."
    ],
    "checks": [
      "16 tests passed, including Streamlit AppTest. Actual local browser successfully opened the new retrieval panel. Historical chronological 20,417-rating evaluation remains a separate past real-data result; it was not recomputed in this pass. GitHub Actions passed.",
      "نجح ١٦ اختبارًا منها Streamlit AppTest. فتح المتصفح المحلي لوحة الاسترجاع الجديدة بنجاح. يبقى التقييم الزمني السابق على ٢٠٬٤١٧ تقييمًا نتيجة منفصلة ببيانات حقيقية سابقة؛ لم يُعد حسابها في هذه الجولة. نجحت GitHub Actions."
    ],
    "original": "movie.jpg",
    "evaluation": "movie-validation.png",
    "github": "https://github.com/Ahmed-Mohamed-610/cinemascope",
    "historicalImage": "cinemascope-running.jpg",
    "mobileImage": "cinemascope-current-mobile.webp",
    "verification": "https://github.com/Ahmed-Mohamed-610/cinemascope/actions/runs/52359825995",
    "resultImage": "cinemascope-retrieval.webp"
  },
  "Book page enhancement & OCR": {
    "state": [
      "Verified · 15 OCR tests",
      "تم التحقق · ١٥ اختبارًا لـOCR"
    ],
    "changes": [
      "The updated pipeline rejects corrupt, multi-frame, oversized and extreme-aspect inputs, normalizes size/orientation before comparison, improves corner/blank-page handling, bounds OCR execution and prevents stale results after editing or clearing a session. Team attribution and original data exclusions are intact.",
      "ترفض المعالجة المحدثة الملفات التالفة ومتعددة الإطارات والكبيرة ونسب الأبعاد المتطرفة، وتوحد الحجم والاتجاه قبل المقارنة وتحسن معالجة الزوايا والصفحات الفارغة وتحدد مدة OCR وتمنع النتائج القديمة بعد تعديل أو مسح الجلسة. حُفظت نسبة العمل للفريق واستبعادات البيانات الأصلية."
    ],
    "checks": [
      "5 genuine OCR HTTP integration checks plus 10 targeted regressions passed. Real Chromium desktop/mobile checked OCR, upload, downloads, changing the reference and clearing the session. The controlled self-authored synthetic page retained CER 2.16% → 0.24%; neither value estimates general accuracy. GitHub Actions passed.",
      "نجحت ٥ اختبارات تكامل HTTP حقيقية و١٠ اختبارات انحدار برمجية مركّزة. تحقق Chromium على الكمبيوتر والهاتف من OCR والرفع والتنزيل وتعديل المرجع ومسح الجلسة. حافظت الصفحة الاصطناعية المعدة للاختبار على CER ‏٢٫١٦٪ ← ٠٫٢٤٪؛ لا يمثل ذلك دقة عامة. نجحت GitHub Actions."
    ],
    "original": "ocr.webp",
    "github": "https://github.com/Ahmed-Mohamed-610/documentlens-ocr",
    "historicalImage": "documentlens-running.jpg",
    "mobileImage": "documentlens-current-mobile.webp",
    "verification": "https://github.com/Ahmed-Mohamed-610/documentlens-ocr/actions/runs/52359986617"
  },
  "MediTrack": {
    "state": [
      "Verified · 27 Flutter tests",
      "تم التحقق · ٢٧ اختبار Flutter"
    ],
    "changes": [
      "The updated fictional web organizer adds confirmed session reset, appointment search and date filters, explicit 12/24-hour time parsing and responsive layouts. It marks all demo data as fictional, does not use external requests in the showcase and does not provide actual reminders, medical uploads or care recommendations.",
      "يضيف المنظم التجريبي المحدث إعادة ضبط الجلسة بعد التأكيد وبحث المواعيد وفلاتر التاريخ ودعم تنسيقي ١٢ و٢٤ ساعة وتصميمًا متجاوبًا. يميز البيانات الوهمية ولا يستخدم طلبات خارجية في العرض ولا يرسل تنبيهات حقيقية أو يرفع ملفات طبية أو يقدم توصيات للرعاية."
    ],
    "checks": [
      "27 Flutter tests passed, analyzer exited successfully (legacy informational notices only), and the release web build compiled. Real Chromium desktop and mobile checked the dashboard, reset confirmation, search and appointment filters, with no uncaught errors, failed HTTP responses or external requests. Live Firebase and physical-device reminders are not verified.",
      "نجح ٢٧ اختبار Flutter وانتهى المحلل بنجاح (ملاحظات معلوماتية قديمة فقط) واكتمل بناء الويب. تحقق Chromium على الكمبيوتر والهاتف من لوحة التحكم وتأكيد إعادة الضبط وبحث المواعيد وفلاترها دون أخطاء غير معالجة أو طلبات HTTP فاشلة أو طلبات خارجية. لم يُتحقق من Firebase أو التنبيهات على أجهزة فعلية."
    ],
    "demo": "https://ahmed-mohamed-610.github.io/portfolio/demos/meditrack/",
    "resultImage": "meditrack-current-result.webp",
    "github": "https://github.com/Ahmed-Mohamed-610/meditrack-flutter",
    "historicalImage": "meditrack-dashboard.png",
    "mobileImage": "meditrack-current-mobile.webp",
    "verification": "https://github.com/Ahmed-Mohamed-610/meditrack-flutter/actions/runs/52360481752"
  },
  "House price modeling": {
    "state": [
      "Verified · 26 API tests",
      "تم التحقق · ٢٦ اختبار API"
    ],
    "changes": [
      "The model publishes bounds and fitted category catalogs from development data. Artifact identity verification rejects stale model metadata; the React form uses actual supported inputs and preserves a draft scenario. The demonstration remains a synthetic-data regression exercise.",
      "ينشر النموذج الحدود والفئات الملائمة من بيانات التطوير، ويرفض التحقق من هوية الأثر بيانات النموذج القديمة. يستخدم نموذج React نطاقات المدخلات الفعلية ويحفظ السيناريو. يظل العرض تجربة انحدار ببيانات اصطناعية."
    ],
    "checks": [
      "26 backend regression tests passed, production TypeScript/Vite build succeeded, and desktop/mobile Chromium verified actual API estimation, form retention and malformed/stale metadata rejection. The 1,011-row synthetic holdout reproduced MAE ₹4.37M versus ₹5.41M baseline and R² 0.133. It is not real-market validation.",
      "نجح ٢٦ اختبارًا للخادم وبناء TypeScript/Vite للإنتاج وتحقق Chromium على الكمبيوتر والهاتف من تقدير API وحفظ المدخلات ورفض بيانات النموذج التالفة أو القديمة. أعادت عينة الاختبار الاصطناعية البالغة ١٬٠١١ صفًا إنتاج MAE ‏٤٫٣٧ مليون روبية مقابل ٥٫٤١ مليون للمرجع وR² ‏٠٫١٣٣. ليس تحققًا من سوق فعلي."
    ],
    "evaluation": "house-price-eval.png",
    "resultImage": "ghar-current-result.webp",
    "github": "https://github.com/Ahmed-Mohamed-610/house-price-prediction",
    "historicalImage": "ghar-form.jpg",
    "mobileImage": "ghar-current-mobile.webp",
    "verification": "https://github.com/Ahmed-Mohamed-610/house-price-prediction/actions/runs/52360289492"
  },
  "FIFA player model evaluation": {
    "state": [
      "Verified · 11 tests",
      "تم التحقق · ١١ اختبارًا"
    ],
    "changes": [
      "The source now normalizes group identities, rejects invalid targets, bounds KNN candidates and fixes four-tier macro-F1 reporting. The raw game dataset and private rows remain excluded; the full CLI was verified with an explicitly fictional 240-record fixture.",
      "يوحد المصدر الجديد معرفات المجموعات ويرفض الأهداف غير الصالحة ويحدد خيارات KNN ويثبت حساب macro-F1 للفئات الأربع. تبقى بيانات اللعبة الخام والصفوف الخاصة مستبعدة؛ اختبر CLI الكامل بعينة وهمية واضحة من ٢٤٠ سجلًا."
    ],
    "checks": [
      "11 tests passed, including full 240-row fictional CLI execution. The 19,667-row historical evaluation figures displayed in the chart are pre-update, not independently reproduced in this pass; they describe game metadata, not real-player scouting. GitHub Actions passed.",
      "نجح ١١ اختبارًا منها تشغيل CLI الكامل على عينة وهمية من ٢٤٠ صفًا. أرقام التقييم التاريخي على ١٩٬٦٦٧ صفًا المعروضة في الرسم تسبق التحديث ولم يُعد إنتاجها هنا؛ تخص بيانات اللعبة وليست كشفًا على لاعبين حقيقيين. نجحت GitHub Actions."
    ],
    "evaluation": "fifa-holdout-evaluation.svg",
    "github": "https://github.com/Ahmed-Mohamed-610/fifa-player-modeling",
    "verification": "https://github.com/Ahmed-Mohamed-610/fifa-player-modeling/actions/runs/52359814829"
  },
  "Emergency Department Optimization in Egypt": {
    "state": [
      "Verified · 5-view report explorer",
      "تم التحقق · مستكشف تقرير من خمس صفحات"
    ],
    "changes": [
      "A new bilingual, accessible static companion explores all five untouched published team report screenshots. Displayed aggregate indicators are transcribed as shown with explicit limitations and a reproducibility checklist. No personal records, live dashboard filters, clinical decision features or new dataset are included.",
      "مستكشف ثابت جديد ثنائي اللغة وقابل للوصول يعرض صور التقرير الخمس المنشورة دون تعديلها. نُقلت المؤشرات الإجمالية كما تظهر مع توضيح الحدود وقائمة تحقق لإعادة الإنتاج. لا توجد سجلات شخصية أو فلاتر Power BI حية أو وظائف قرار طبي أو بيانات جديدة."
    ],
    "checks": [
      "Original team post verifies attribution and five report screenshots. The original Power BI link showed content unavailable; the explorer uses only the original images and transcribed display values. Three screenshot-scope/structure tests and desktop/mobile keyboard, language and image flows passed. Underlying source definitions, data and exact measures remain unavailable; no clinical validation.",
      "يوثق منشور الفريق نسبة العمل وصور التقرير الخمس. أظهر رابط Power BI الأصلي أن المحتوى غير متاح؛ يستخدم المستكشف الصور الأصلية والقيم المعروضة فقط. نجحت ثلاثة اختبارات للنطاق والبنية واختبارات لوحة المفاتيح واللغة والصور على الكمبيوتر والهاتف. لا تتوفر التعريفات والبيانات والمقاييس الأصلية؛ لا يوجد تحقق طبي."
    ],
    "publication": "https://lnkd.in/p/e2RbPT2v",
    "dashboardUnavailable": true,
    "caseStudy": "https://github.com/Ahmed-Mohamed-610/Smart-Triage-Egypt/tree/main/docs/depi-dashboard",
    "gallery": [
      {
        "image": "depi-overview.jpg",
        "label": [
          "Overview",
          "نظرة عامة"
        ]
      },
      {
        "image": "depi-non-urgent.jpg",
        "label": [
          "Non-Urgent",
          "الحالات غير الطارئة"
        ]
      },
      {
        "image": "depi-crowding.jpg",
        "label": [
          "Crowding",
          "الازدحام"
        ]
      },
      {
        "image": "depi-critical.jpg",
        "label": [
          "Critical Cases",
          "الحالات الحرجة"
        ]
      },
      {
        "image": "depi-transfers.jpg",
        "label": [
          "Transfers",
          "التحويلات"
        ]
      }
    ],
    "verification": "https://github.com/Ahmed-Mohamed-610/Smart-Triage-Egypt/actions/runs/52360072072",
    "reportViewer": "demos/depi-report/"
  },
  "QuizArena": {
    "state": [
      "Verified · 21 backend tests",
      "تم التحقق · ٢١ اختبارًا للخادم"
    ],
    "changes": [
      "Room channels now use persistent game identities. Atomic scoring protects the database, while synchronized same-player tabs, bounded acknowledgements and state recovery improve reconnect behavior. Source excludes the original local database and credentials.",
      "تستخدم قنوات الغرف معرفات دائمة للعبة، ويحمي تسجيل النقاط الذري قاعدة البيانات، مع مزامنة تبويبات اللاعب وإقرارات محددة المدة واستعادة حالة اللعبة عند إعادة الاتصال. لا يتضمن المصدر قاعدة البيانات المحلية الأصلية أو بيانات الدخول."
    ],
    "checks": [
      "21 backend tests passed. Real host and two independent players completed timed rounds, duplicate-tab synchronization, reconnect and persisted scores. A separate injected database failure reached an explicit recovery screen on all clients. GitHub Actions passed. The multiplayer backend is local-only, not hosted publicly.",
      "نجح ٢١ اختبارًا للخادم. أكمل المضيف ولاعبان مستقلان جولات مؤقتة ومزامنة التبويبات وإعادة الاتصال وحفظ النتائج. وفي اختبار منفصل لفشل قاعدة بيانات محقون ظهرت شاشة استعادة واضحة لكل العملاء. نجحت GitHub Actions. يعمل الخادم محليًا دون استضافة عامة."
    ],
    "github": "https://github.com/Ahmed-Mohamed-610/quizarena",
    "mobileImage": "quizarena-player.jpg",
    "resultImage": "quizarena-lobby.jpg",
    "verification": "https://github.com/Ahmed-Mohamed-610/quizarena/actions/runs/52359686910"
  },
  "AI Puzzle Studio": {
    "state": [
      "Verified · 19 algorithm tests",
      "تم التحقق · ١٩ اختبارًا للخوارزميات"
    ],
    "changes": [
      "The browser solver now separates cancellable workers, repairs sparse-array validation and retains less BFS queue memory. It adds an optional bounded Sudoku uniqueness check, branch diagnostics, selectable comparison playback, conflict highlighting and keyboard controls.",
      "تفصل النسخة الجديدة محركات الحل القابلة للإلغاء وتصلح تحقق المصفوفات المتفرقة وتقلل احتفاظ طابور BFS بالذاكرة. أضيف فحص اختياري محدود لوحدانية حل Sudoku وتشخيص الفروع واختيار عرض المسارات وإظهار التعارضات والتنقل بلوحة المفاتيح."
    ],
    "checks": [
      "13 JavaScript and 6 Python algorithm tests passed. Desktop and mobile browser checks verified both solvers, comparison, playback, parity checks, conflicting inputs and bounded uniqueness features. GitHub Actions passed. The example metrics are run-specific.",
      "نجح ١٣ اختبار JavaScript و٦ اختبارات Python. تحققت اختبارات المتصفح على الكمبيوتر والهاتف من المحركين والمقارنة وعرض المسارات والتكافؤ والتعارضات وفحص الوحدانية المحدود. نجحت GitHub Actions. المقاييس تخص الأمثلة المشغلة."
    ],
    "github": "https://github.com/Ahmed-Mohamed-610/ai-puzzle-studio",
    "demo": "demos/ai-puzzle-studio/",
    "mobileImage": "puzzle-studio-mobile.png",
    "resultImage": "puzzle-studio-sudoku.png",
    "verification": "https://github.com/Ahmed-Mohamed-610/ai-puzzle-studio/actions/runs/52359630018"
  }
};
