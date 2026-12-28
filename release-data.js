// Verification and source links for the eight showcased case studies.
const projectReleases = {
  "Hybrid movie recommender": {
    "state": [
      "Verified · 16 tests passed",
      "16 اختبار نجحوا"
    ],
    "changes": [
      "The validation tab now includes offline top-10 retrieval evaluation using Recall, NDCG and hit rate on observed positive ratings. Validation and cold-item inclusion rules are explicit, and CSV export and input handling are more robust. The public demo uses synthetic data.",
      "ضفنا في تبويب التقييم قياس أفضل 10 ترشيحات بدون اتصال خارجي باستخدام Recall وNDCG وHit Rate للتقييمات الإيجابية الموجودة. وضّحنا قواعد Validation والتعامل مع الأفلام الجديدة، وحسّنا المدخلات وتصدير CSV. الـDemo العام ببيانات تجريبية."
    ],
    "checks": [
      "16 tests passed, including Streamlit AppTest. A local browser test opened the retrieval panel successfully. The earlier evaluation of 20,417 chronological ratings is a separate historical real-data result and was not recalculated in this review. GitHub Actions passed.",
      "نجح 16 اختبار منهم Streamlit AppTest، وفتحنا لوحة التقييم في المتصفح المحلي بنجاح. تقييم الـ20,417 تقييم المرتّبين زمنيًا نتيجة سابقة ببيانات حقيقية منفصلة، ومش اتعاد حسابه في المراجعة دي. GitHub Actions نجح."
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
      "15 اختبار OCR نجحوا"
    ],
    "changes": [
      "The updated pipeline rejects corrupt, multi-frame, oversized and extreme-aspect-ratio images, normalizes size and orientation before comparing results, handles blank pages and corners more reliably, sets OCR time limits and prevents stale results after session edits or resets. Team attribution and original data exclusions are preserved.",
      "النسخة المحدثة بترفض الملفات التالفة ومتعددة الإطارات والكبيرة جدًا والصور ذات الأبعاد المتطرفة، وبتوحّد الحجم والاتجاه قبل المقارنة. حسّنا التعامل مع الزوايا والصفحات الفاضية، وحطينا حد لوقت OCR ومنعنا ظهور نتايج قديمة بعد تعديل أو مسح الجلسة. فضلنا محافظين على نسبة المشروع للتيم واستبعاد البيانات الأصلية."
    ],
    "checks": [
      "5 OCR HTTP integration tests and 10 targeted regression tests passed. Desktop and mobile Chromium tests covered OCR, uploads, downloads, changing the reference text and session reset. On the controlled synthetic page, CER remained 2.16% before and 0.24% after processing; this is not a general accuracy estimate. GitHub Actions passed.",
      "نجح 5 اختبارات تكامل HTTP للـOCR و10 اختبارات للتأكد إن المميزات القديمة لسه شغالة. جربنا على Chromium للكمبيوتر والموبايل استخراج النص ورفع الملفات وتنزيلها وتعديل النص المرجعي ومسح الجلسة. في الصفحة التجريبية المحددة، CER كان 2.16% قبل التحسين و0.24% بعده. ده مش تقدير لدقة OCR بشكل عام. GitHub Actions نجح."
    ],
    "original": "ocr.webp",
    "github": "https://github.com/Ahmed-Mohamed-610/documentlens-ocr",
    "historicalImage": "documentlens-running.jpg",
    "mobileImage": "documentlens-current-mobile.webp",
    "verification": "https://github.com/Ahmed-Mohamed-610/documentlens-ocr/actions/runs/52359986617"
  },
  "MediTrack": {
    "state": [
      "Verified · 28 Flutter tests",
      "نجح 28 اختبار Flutter"
    ],
    "changes": [
      "The updated fictional-data organizer includes confirmed session reset, appointment search, date filters, explicit 12/24-hour time parsing and responsive layouts. It labels sample data, makes no external requests in the showcase and does not send actual reminders, upload medical documents or provide care recommendations.",
      "النسخة التجريبية المحدثة فيها تأكيد قبل إعادة ضبط الجلسة والبحث عن المواعيد وفلاتر التاريخ ودعم تنسيق الساعة 12 و24 وتصميم متجاوب. بنوضّح إنها بيانات تجريبية، والـDemo مش بيعمل طلبات خارجية أو يبعت تذكيرات حقيقية أو يرفع ملفات طبية أو يقدّم توصيات علاجية."
    ],
    "checks": [
      "28 Flutter tests passed, including a regression check for parsing warnings in connected mode. The fictional web demo is unchanged. The analyzer completed successfully with existing informational notices, and the production web build compiled. Desktop/mobile Chromium tests covered the dashboard, reset confirmation, search and appointment filters with no uncaught errors, failed HTTP responses or external requests. Live Firebase and physical-device reminders have not been verified.",
      "نجح 28 اختبار Flutter بما فيها اختبار معالجة التحذيرات في وضع الاتصال. العرض ببيانات وهمية لم يتغير، والـAnalyzer خلص بنجاح بملاحظات معلوماتية قديمة بس، وبناء نسخة الويب نجح. جربنا الداشبورد وتأكيد إعادة الضبط والبحث وفلاتر المواعيد على Chromium للكمبيوتر والموبايل من غير أخطاء غير معالجة أو طلبات HTTP فاشلة أو طلبات خارجية. لسه مش متأكدين من Firebase الحي أو التذكيرات على جهاز فعلي."
    ],
    "demo": "demos/meditrack/",
    "resultImage": "meditrack-current-result.webp",
    "github": "https://github.com/Ahmed-Mohamed-610/meditrack-flutter",
    "historicalImage": "meditrack-dashboard.png",
    "mobileImage": "meditrack-current-mobile.webp",
    "verification": "https://github.com/Ahmed-Mohamed-610/meditrack-flutter/actions/runs/52397795469"
  },
  "House price modeling": {
    "state": [
      "Verified · 26 API tests",
      "26 اختبار API نجحوا"
    ],
    "changes": [
      "The model exposes numeric bounds and supported categories learned from development data. Identity checks reject outdated model metadata, and the React form uses the supported inputs and retains draft scenarios. The demo remains a synthetic-data regression exercise.",
      "الموديل بيعرض الحدود الرقمية والفئات اللي اتعلمها من بيانات التطوير. فيه تحقق من هوية ملفات الموديل عشان يرفض البيانات القديمة، وواجهة React بتستخدم المدخلات المدعومة وبتحفظ السيناريو اللي لسه بتجهّزه. الـDemo لسه تجربة Regression ببيانات تجريبية."
    ],
    "checks": [
      "26 backend regression tests passed, the production TypeScript/Vite build succeeded, and desktop/mobile Chromium tests verified API predictions, form retention and rejection of invalid or outdated model metadata. Re-evaluation of the 1,011-row synthetic holdout yielded MAE ₹4.37M versus ₹5.41M baseline, and R² 0.133. It does not establish real-market accuracy. GitHub Actions passed.",
      "نجح 26 اختبار للـBackend وبناء TypeScript/Vite. جربنا التوقعات من الـAPI وحفظ المدخلات ورفض بيانات الموديل التالفة أو القديمة على الكمبيوتر والموبايل. إعادة تقييم الـ1,011 صف التجريبي طلع MAE بقيمة 4.37 مليون روبية قدام 5.41 مليون للمرجع، وR² بقيمة 0.133. ده مش قياس لدقة أسعار السوق الحقيقي. GitHub Actions نجح."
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
      "Verified · 12 tests",
      "نجح 12 اختبارًا"
    ],
    "changes": [
      "The updated source normalizes group identities, rejects invalid targets, limits KNN parameter candidates and fixes four-tier macro-F1 reporting. Raw game data and private rows remain excluded; the full command-line workflow was tested with a clearly fictional 240-record dataset.",
      "الكود المحدث بيوحّد معرّفات المجموعات ويرفض الأهداف غير الصالحة ويحدد الخيارات لـKNN، وبيصلّح حساب macro-F1 للفئات الأربع. بيانات اللعبة الخام والصفوف الخاصة لسه مستبعدين. جربنا تشغيل الكود كامل من الـTerminal ببيانات تجريبية فيها 240 سجل."
    ],
    "checks": [
      "12 tests passed, including a check that prevents overwriting the input file and a command-line run on 240 fictional rows. The chart’s historical results on 19,667 game-metadata rows predate the update and were not independently reproduced in this review. They are not real-player scouting results. GitHub Actions passed.",
      "نجح 12 اختبار، منها حماية ملف الإدخال من الاستبدال وتشغيل الكود كامل من الـTerminal على 240 صف تجريبي. الأرقام القديمة المعروضة في الرسم من تقييم 19,667 صف من بيانات اللعبة قبل التحديث ومش أعِدنا إنتاجها في المراجعة دي. دي مش نتائج تقييم للاعبين حقيقيين. GitHub Actions نجح."
    ],
    "evaluation": "fifa-holdout-evaluation.svg",
    "github": "https://github.com/Ahmed-Mohamed-610/fifa-player-modeling",
    "verification": "https://github.com/Ahmed-Mohamed-610/fifa-player-modeling/actions/runs/52397725406"
  },
  "Emergency Department Optimization in Egypt": {
    "state": [
      "Verified · 5 dashboard views",
      "5 صفحات من الداشبورد متاحة"
    ],
    "changes": [
      "The bilingual, accessible report explorer displays the five original published team dashboard screenshots without changing them. It transcribes the displayed aggregate indicators, explains limitations and includes a reproducibility checklist. It does not include personal records, live Power BI filters, clinical decision features or new data.",
      "المستكشف الجديد بالعربي والإنجليزي بيعرض صور الداشبورد الـ5 المنشورة من التيم من غير تغيير، وبيسهّل قراءتها والتنقل بينها. نقلنا المؤشرات الإجمالية زي ما ظهرت، ووضحنا حدود البيانات وخطوات إعادة التقييم. مفيش سجلات شخصية أو فلاتر Power BI شغالة Live أو خصائص اتخاذ قرار طبي أو بيانات جديدة."
    ],
    "checks": [
      "The original team post confirms attribution and the five report screenshots. The original Power BI link showed content unavailable, so the explorer uses the original images and the displayed values only. Three report-scope and structure tests passed, along with desktop/mobile keyboard, language and image-flow checks. The underlying definitions, dataset and exact measures remain unavailable; the report is not clinically validated.",
      "بوست التيم الأصلي بيوثّق أسماء التيم وصور التقرير الـ5. رابط Power BI الأصلي كان بيعرض إن المحتوى مش متاح، فعشان كده المستكشف بيعرض الصور الأصلية والأرقام الموجودة فيها بس. نجح 3 اختبارات لنطاق التقرير وبنيته، وجربنا الكيبورد واللغة والصور على الكمبيوتر والموبايل. البيانات الأصلية وتعريف المؤشرات ومقاييسها الدقيقة مش متاحة، والتقرير مش معتمد طبيًا."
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
      "21 اختبار للـBackend نجحوا"
    ],
    "changes": [
      "Rooms now use persistent game identifiers. Atomic scoring protects the database, and synchronized player tabs, acknowledgement timeouts and state recovery improve reconnection. The source does not include the original local database or credentials.",
      "الـRooms بقى ليها معرّفات ثابتة للعبة. تسجيل النقط كعملية واحدة بيحمي قاعدة البيانات، ومزامنة تبويبات نفس اللاعب وتحديد وقت لتأكيد الطلب واسترجاع الحالة حسّنوا إعادة الاتصال. قاعدة البيانات المحلية الأصلية وبيانات الدخول مش موجودين في الكود المنشور."
    ],
    "checks": [
      "21 backend tests passed. A real host and two independent players completed timed rounds, synchronized duplicate tabs, reconnected and retained their scores. In a separate test, an intentionally triggered database failure displayed a clear recovery screen on all clients. GitHub Actions passed. The multiplayer backend runs locally, not as a publicly hosted service.",
      "نجح 21 اختبار للـBackend. المضيف ولاعبين مستقلين خلّصوا جولات مؤقتة، وجربنا مزامنة التبويبات المكررة وإعادة الاتصال وحفظ النقط. في اختبار منفصل تسببنا عمدًا في عطل بقاعدة البيانات وظهرت شاشة استعادة واضحة لكل الأجهزة. GitHub Actions نجح. الـBackend بتاع اللعب الجماعي محلي، مش خدمة مستضافة بشكل عام."
    ],
    "github": "https://github.com/Ahmed-Mohamed-610/quizarena",
    "mobileImage": "quizarena-player.jpg",
    "resultImage": "quizarena-lobby.jpg",
    "verification": "https://github.com/Ahmed-Mohamed-610/quizarena/actions/runs/52359686910"
  },
  "AI Puzzle Studio": {
    "state": [
      "Verified · 19 algorithm tests",
      "19 اختبار للخوارزميات نجحوا"
    ],
    "changes": [
      "The web solver now runs in cancellable workers, validates sparse arrays and uses less memory for the BFS queue. It adds a bounded Sudoku uniqueness check, branch diagnostics, selectable comparison playback, conflict highlighting and keyboard controls.",
      "النسخة الجديدة بتشغّل الـSolver في Workers ينفع توقفهم، وبتتحقق من المصفوفات الناقصة وبتقلّل استهلاك الذاكرة في طابور BFS. وضفنا فحص محدود لوحدانية حل Sudoku، وتشخيص حالات البحث، واختيار مسار المقارنة وإظهار التعارضات والتحكم بالكيبورد."
    ],
    "checks": [
      "13 JavaScript and 6 Python algorithm tests passed. Desktop and mobile browser tests covered both solvers, comparison, playback, parity checks, conflicting inputs and bounded uniqueness checks. GitHub Actions passed. The metrics apply to the supplied examples.",
      "نجح 13 اختبار JavaScript و6 اختبارات Python. جربنا على الكمبيوتر والموبايل المحركين والمقارنة وعرض الحلول وفحص قابلية الحل والتعارضات وفحص وحدانية حل Sudoku المحدود. GitHub Actions نجح، والأرقام تخص الأمثلة اللي اتجربت."
    ],
    "github": "https://github.com/Ahmed-Mohamed-610/ai-puzzle-studio",
    "demo": "demos/ai-puzzle-studio/",
    "mobileImage": "puzzle-studio-mobile.png",
    "resultImage": "puzzle-studio-sudoku.png",
    "verification": "https://github.com/Ahmed-Mohamed-610/ai-puzzle-studio/actions/runs/52359630018"
  }
};
