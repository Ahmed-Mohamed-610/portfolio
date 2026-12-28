// Verification and source links for the eight showcased case studies.
const projectReleases = {
  "Hybrid movie recommender": {
    "state": [
      "Local audit · 12 tests passed",
      "مراجعة محلية · نجح ١٢ اختبارًا"
    ],
    "changes": [
      "Modern Streamlit edition with sparse content similarity, sparse SVD-style collaborative ranking, movie IDs, hybrid weighting, user/genre filters, unseen-item filtering, new-viewer fallback and result export. Original 9,742 films and 100,836 ratings retained.",
      "نسخة Streamlit حديثة مع تشابه محتوى مقتصد في الذاكرة وترتيب تعاوني بنمط SVD ومعرّفات الأفلام ووزن هجين وفلاتر المستخدم والنوع واستبعاد الأفلام المشاهدة ومعالجة المستخدم الجديد وتصدير النتائج. حُفظت بيانات ٩٬٧٤٢ فيلمًا و١٠٠٬٨٣٦ تقييمًا الأصلية."
    ],
    "checks": [
      "Current local verification passed 12/12 tests including Streamlit AppTest. The earlier chronological 20,417-rating evaluation and the original interface screenshot document a separate historical real-data run; the current tests do not constitute a new real-data evaluation.",
      "نجح ١٢ من ١٢ اختبارًا في المراجعة المحلية الحالية بما فيها Streamlit AppTest. يظل التقييم الزمني السابق على ٢٠٬٤١٧ تقييمًا ولقطة الواجهة الأصلية توثيقًا لتجربة بيانات حقيقية سابقة منفصلة؛ الاختبارات الحالية ليست تقييمًا جديدًا على البيانات الحقيقية."
    ],
    "original": "movie.jpg",
    "evaluation": "movie-validation.png",
    "github": "https://github.com/Ahmed-Mohamed-610/cinemascope",
    "historicalImage": "cinemascope-running.jpg",
    "mobileImage": "cinemascope-current-mobile.webp"
  },
  "Book page enhancement & OCR": {
    "state": [
      "Local audit · 5 integration tests",
      "مراجعة محلية · ٥ اختبارات تكامل"
    ],
    "changes": [
      "Polished local responsive workbench running the original OpenCV/Tesseract pipeline. Added drag/drop, orientation and thresholding modes, side-by-side visual and OCR comparison, reference-based error reporting, export and validation; retained the original Tkinter launcher and team credit.",
      "واجهة محلية متجاوبة جديدة تستخدم مسار OpenCV/Tesseract الأصلي، مع السحب والإفلات، ووضع الاتجاه والعتبة، ومقارنة الصورة والنص، وحساب الخطأ بالمرجع والتصدير والتحقق، مع حفظ تشغيل Tkinter ونسبة العمل للفريق."
    ],
    "checks": [
      "Current verification passed five integration tests after input-handling hardening. A separate current local one-sample Upright Grayscale run yielded CER 2.16% before enhancement and 0.24% afterward. The historical screenshot and its 37.26% to 0.24% figure represent an earlier configuration. Neither is a general OCR accuracy claim.",
      "نجحت خمسة اختبارات تكامل محلية بعد تحسين التحقق من المدخلات. وفي تشغيل محلي منفصل لعينة واحدة باستخدام Upright Grayscale بلغ CER قبل التحسين ٢٫١٦٪ وبعده ٠٫٢٤٪. أما لقطة التشغيل السابقة ورقم ٣٧٫٢٦٪ إلى ٠٫٢٤٪ فيخصان إعدادًا سابقًا. لا يمثل أي منهما دقة OCR عامة."
    ],
    "original": "ocr.webp",
    "github": "https://github.com/Ahmed-Mohamed-610/documentlens-ocr",
    "historicalImage": "documentlens-running.jpg",
    "mobileImage": "documentlens-current-mobile.webp"
  },
  "MediTrack": {
    "state": [
      "Historical · 20 Flutter tests",
      "سابقًا · ٢٠ اختبار Flutter"
    ],
    "changes": [
      "Redesigned responsive dashboard, clarified personal medicines vs US FDA labels, improved search handling and error states, fixed inherited form-controller and responsive stream lifecycle issues, and added an isolated fictional demo mode with no real Firebase initialization or patient data.",
      "تم تصميم لوحة متجاوبة، وفصل الأدوية الشخصية عن البحث في معلومات FDA الأمريكية، وتحسين معالجة البحث والأخطاء، وإصلاح أعطال دورة حياة النموذج وتدفقات البيانات عند تغيّر حجم الشاشة، وإضافة وضع تجريبي معزول ببيانات وهمية دون Firebase فعلي أو بيانات صحية شخصية."
    ],
    "checks": [
      "The earlier edition recorded 20 passing Flutter tests and a compiled fictional-data web demo. A new Flutter suite run was not possible because the required SDK was unavailable. Live Firebase storage and physical device reminders remain unverified.",
      "سجلت النسخة السابقة نجاح ٢٠ اختبار Flutter ونسخة ويب مبنية ببيانات وهمية. تعذرت إعادة اختبارات Flutter لعدم توفر SDK اللازم؛ لم يُتحقق من تخزين Firebase الفعلي وتنبيهات الأجهزة الحقيقية."
    ],
    "demo": "https://ahmed-mohamed-610.github.io/portfolio/demos/meditrack/",
    "resultImage": "meditrack-current-result.webp",
    "github": "https://github.com/Ahmed-Mohamed-610/meditrack-flutter",
    "historicalImage": "meditrack-dashboard.png",
    "mobileImage": "meditrack-current-mobile.webp"
  },
  "House price modeling": {
    "state": [
      "Local audit · 13 API tests",
      "مراجعة محلية · ١٣ اختبار API"
    ],
    "changes": [
      "Retained original synthetic generator; split train/validation/test before preprocessing, selected among median, regression and random forest using validation MAE, and rebuilt a validated FastAPI endpoint and responsive React/TypeScript estimator with model limitations.",
      "تم الاحتفاظ بمولد البيانات الاصطناعية الأصلي وتقسيم التدريب والتحقق والاختبار قبل المعالجة واختيار النموذج بـMAE على بيانات التحقق، وتطوير FastAPI وواجهة React/TypeScript متجاوبة توضح حدود النموذج."
    ],
    "checks": [
      "Current local verification reran and passed 13 API tests, the production frontend build and actual HTTP checks. The published 1,011-row historical synthetic hold-out statistics remain unchanged; these results are not market validation.",
      "أُعيد تشغيل ١٣ اختبار API وبناء الواجهة للإنتاج واختبارات HTTP الفعلية بنجاح. إحصاءات عينة الـ١٬٠١١ صفًا اصطناعيًا السابقة بقيت كما هي؛ لا يمثل ذلك تحققًا من سوق حقيقي."
    ],
    "evaluation": "house-price-eval.png",
    "resultImage": "ghar-current-result.webp",
    "github": "https://github.com/Ahmed-Mohamed-610/house-price-prediction",
    "historicalImage": "ghar-form.jpg",
    "mobileImage": "ghar-current-mobile.webp"
  },
  "FIFA player model evaluation": {
    "state": [
      "Published source · 4 local tests passed",
      "المصدر منشور · نجح ٤ اختبارات محلية"
    ],
    "changes": [
      "The corrected split separates validation tuning from final hold-out evaluation. The public code excludes the original game dataset, row-level predictions and coursework report; an authorized dataset is required. This is game-metadata modeling, not real-player scouting or transfer valuation.",
      "يفصل التقسيم المصحح ضبط النماذج على مجموعة التحقق عن التقييم النهائي. لا يتضمن المصدر العام بيانات اللعبة الأصلية أو التنبؤات الفردية أو تقرير المقرر؛ يلزم مصدر بيانات مصرح به. هذه نمذجة لبيانات اللعبة وليست تحليل كشافة أو تقييم انتقالات حقيقية."
    ],
    "checks": [
      "19,667 total rows; 11,801/3,931/3,935 train/validation/test. The validation-selected k=63 KNN achieved hold-out accuracy 0.8254 and macro-F1 0.8266, versus majority baseline 0.2745/0.1077. Ridge RMSE 4.851M (baseline 7.348M), R² 0.535; MAE 2.560M (baseline 2.178M).",
      "١٩٬٦٦٧ صفًا؛ ١١٬٨٠١ تدريب و٣٬٩٣١ تحقق و٣٬٩٣٥ اختبار. بلغ KNN ‏(k=63) دقة ٠٫٨٢٥٤ وmacro-F1 ‏٠٫٨٢٦٦ مقابل ٠٫٢٧٤٥ و٠٫١٠٧٧ للمرجع. RMSE لنموذج Ridge ‏٤٫٨٥١ مليون مقابل ٧٫٣٤٨ مليون، وR² ‏٠٫٥٣٥؛ MAE ‏٢٫٥٦٠ مليون مقابل ٢٫١٧٨ مليون للمرجع."
    ],
    "evaluation": "fifa-holdout-evaluation.svg",
    "github": "https://github.com/Ahmed-Mohamed-610/fifa-player-modeling"
  },
  "Emergency Department Optimization in Egypt": {
    "state": [
      "DEPI team dashboard · public source post",
      "لوحة DEPI جماعية · منشور المصدر العام"
    ],
    "changes": [
      "The original team post documents field visits, a constructed workflow dataset and five Power BI report views: Overview, Non-Urgent, Crowding, Critical Cases and Transfers. Smart Triage was a historical prototype alongside the analytics work. This case study is descriptive operational analytics, not patient-facing medical guidance.",
      "يوثق منشور الفريق الأصلي الزيارات الميدانية ومجموعة بيانات صُممت وفق سير العمل وخمس صفحات Power BI: Overview وNon-Urgent وCrowding وCritical Cases وTransfers. كان Smart Triage نموذجًا أوليًا سابقًا بجانب التحليل. تعرض دراسة الحالة تحليلًا تشغيليًا وصفيًا وليس إرشادًا طبيًا للمرضى."
    ],
    "checks": [
      "Original team post reviewed for project title, five report pages and attribution. The team’s original Power BI share link showed content unavailable at verification, so the five published team screenshots are provided instead. No clinical validation or live diagnostic demo is offered.",
      "تمت مراجعة منشور الفريق الأصلي للتحقق من عنوان المشروع وصفحات التقرير الخمس ونسبة العمل. أظهر رابط مشاركة Power BI الأصلي أن المحتوى غير متاح عند التحقق، لذا تعرض دراسة الحالة اللقطات الخمس التي نشرها الفريق. لا يوجد تحقق سريري أو عرض تشخيصي حي."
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
    ]
  },
  "QuizArena": {
    "state": [
      "Local verification · 15 backend tests",
      "تحقق محلي · ١٥ اختبارًا للخادم"
    ],
    "changes": [
      "The updated project strengthens room and player authorization, validation, multiplayer state synchronization and responsive interfaces. The public source excludes the original local database and uses fictional data.",
      "تحسّن النسخة المحدثة صلاحيات الغرف واللاعبين والتحقق من المدخلات ومزامنة حالة اللعبة والواجهات المتجاوبة. لا يتضمن المصدر العام قاعدة البيانات المحلية الأصلية ويستخدم بيانات تجريبية."
    ],
    "checks": [
      "15 backend tests passed. Actual browser smoke verified two players and two rounds, answer retention after refresh, a persisted Hall of Fame and mobile interaction. The backend must be started locally; no hosted multiplayer demo is linked.",
      "نجح ١٥ اختبارًا للخادم. تحقق تشغيل فعلي في المتصفح من لاعبين وجولتين وبقاء الإجابة بعد تحديث الصفحة وحفظ النتائج والتفاعل على الهاتف. يجب تشغيل الخادم محليًا؛ لا يوجد رابط لخادم مسابقات مستضاف."
    ],
    "github": "https://github.com/Ahmed-Mohamed-610/quizarena",
    "mobileImage": "quizarena-player.jpg",
    "resultImage": "quizarena-lobby.jpg"
  },
  "AI Puzzle Studio": {
    "state": [
      "Verified · interactive browser demo",
      "تم التحقق · عرض تفاعلي في المتصفح"
    ],
    "changes": [
      "Original Python search and constraint-solving coursework is preserved in its source repository. The browser version adds a Web Worker, editable boards, path playback, comparison metrics and responsive controls, with no external data service.",
      "حُفظت مشاريع البحث وحل القيود الأصلية بلغة Python في المستودع. تضيف نسخة المتصفح Web Worker ولوحات قابلة للتعديل وعرض خطوات الحل ومقاييس مقارنة وواجهة متجاوبة دون خدمة بيانات خارجية."
    ],
    "checks": [
      "10 algorithm tests passed; desktop and mobile browser flows passed for comparison, solution playback, unsolvable state detection, Sudoku and conflict validation. No horizontal overflow or browser errors were observed.",
      "نجح ١٠ اختبارات للخوارزميات؛ ونجح اختبار المتصفح على الكمبيوتر والهاتف للمقارنة وعرض الحل والكشف عن الحالات غير القابلة للحل وSudoku والتحقق من التعارضات. لم تظهر أخطاء بالمتصفح أو تجاوز أفقي."
    ],
    "github": "https://github.com/Ahmed-Mohamed-610/ai-puzzle-studio",
    "demo": "demos/ai-puzzle-studio/",
    "mobileImage": "puzzle-studio-mobile.png",
    "resultImage": "puzzle-studio-sudoku.png"
  }
};
