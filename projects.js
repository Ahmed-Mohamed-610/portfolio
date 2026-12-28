// Curated eight distinct projects; bilingual text and authentic visual evidence.
const projects = [
  {
    "group": 3,
    "tool": "Python · Flask · Socket.IO · SQLite",
    "image": "quizarena-host.jpg",
    "metric": "Real-time",
    "caption": [
      "Two-player browser verification",
      "تحقق مباشر في المتصفح بلاعبين"
    ],
    "name": [
      "QuizArena",
      "QuizArena — مسابقات متعددة اللاعبين"
    ],
    "question": [
      "How can a host and multiple devices play a synchronized trivia game?",
      "كيف يتزامن المضيف واللاعبون في مسابقة عبر أجهزة متعددة؟"
    ],
    "approach": [
      "A CS50 coursework-derived full-stack multiplayer trivia platform. A host opens a room, players join on their phones with a room code, and Flask-SocketIO synchronizes rounds and scoring. SQLite persists questions and scores.",
      "منصة مسابقات جماعية متكاملة مبنية على مشروع CS50. ينشئ المضيف غرفة، وينضم اللاعبون من هواتفهم برمز الغرفة، ويزامن Flask-SocketIO الجولات والنقاط. يحفظ SQLite الأسئلة والنتائج."
    ],
    "result": [
      "A local browser verification completed two rounds with two fictional players, retained an answer after refresh and checked the persisted Hall of Fame. The current screenshot shows the actual host interface; the multiplayer server runs locally, not as a hosted public service.",
      "أكمل تحقق محلي في المتصفح جولتين بلاعبين تجريبيين، وحافظ على الإجابة بعد تحديث الصفحة وتحقق من النتائج المحفوظة. تعرض الصورة واجهة المضيف الفعلية؛ يعمل الخادم محليًا وليس كخدمة عامة مستضافة."
    ],
    "evidence": [
      "Actual local multiplayer game · host view",
      "لعبة جماعية محلية فعلية · واجهة المضيف"
    ]
  },
  {
    "group": 3,
    "groups": [
      2
    ],
    "tool": "JavaScript · Python · A* · BFS · DFS · CSP",
    "image": "puzzle-studio-cover.png",
    "metric": "4 vs 11",
    "caption": [
      "A* vs BFS expanded states · one puzzle",
      "حالات التوسع لـA* مقابل BFS · عينة واحدة"
    ],
    "name": [
      "AI Puzzle Studio",
      "AI Puzzle Studio — مختبر خوارزميات الذكاء الاصطناعي"
    ],
    "question": [
      "How do graph search and constraint propagation solve puzzles?",
      "كيف تحل خوارزميات البحث ونشر القيود الألغاز؟"
    ],
    "approach": [
      "An interactive browser edition of original Python coursework. The 8-puzzle compares breadth-first, bounded depth-first and A* search with Manhattan distance, solvability checks and path playback. Sudoku uses AC-3, MRV and backtracking. All computation stays in the browser.",
      "نسخة تفاعلية على المتصفح من مشاريع Python الأصلية. يقارن لغز الثمانية بين BFS وDFS محدود العمق وA* باستخدام مسافة Manhattan وفحص قابلية الحل وعرض خطوات المسار. يستخدم Sudoku خوارزميات AC-3 وMRV والتراجع. تُنفّذ الحسابات داخل المتصفح."
    ],
    "result": [
      "In the bundled three-move example, A* expanded 4 states versus 11 for BFS. Both found a shortest path; bounded DFS may not find an optimal solution. The Sudoku example infers 51 cells with AC-3. These are example-run results, not universal performance claims.",
      "في المثال المرفق ذي الثلاث حركات، وسّع A* أربع حالات مقابل ١١ حالة لـBFS. وجد كلاهما أقصر مسار؛ قد لا يجد DFS محدود العمق الحل الأمثل. يستنتج مثال Sudoku ‏٥١ خلية باستخدام AC-3. هذه نتائج أمثلة محددة وليست ادعاء أداء عامًا."
    ],
    "evidence": [
      "Actual browser interface · working local search engine",
      "واجهة متصفح فعلية · محرك بحث محلي يعمل"
    ]
  },
  {
    "group": 2,
    "tool": "Python · Streamlit · SVD",
    "image": "cinemascope-current.webp",
    "metric": "48 films",
    "caption": [
      "Current synthetic demonstration",
      "العرض التجريبي الاصطناعي الحالي"
    ],
    "name": [
      "Hybrid movie recommender",
      "نظام ترشيح الأفلام الهجين"
    ],
    "question": [
      "How can content similarity and user ratings be combined?",
      "كيف يمكن الجمع بين تشابه المحتوى وتقييمات المستخدمين؟"
    ],
    "approach": [
      "The original Streamlit interface provides content-based, collaborative and hybrid modes, with an adjustable weighting and recommendation count.",
      "تتيح واجهة Streamlit الأصلية الاختيار بين التشابه والتصفية التعاونية والنظام الهجين، مع تعديل الوزن وعدد الترشيحات."
    ],
    "result": [
      "The current browser run shows recommendations on the public synthetic fixture (48 films, 288 ratings, 12 viewers). In a separate earlier real-data evaluation, the revised model achieved RMSE 0.9013 and MAE 0.6971 on 20,417 chronological held-out ratings versus bias-only baseline RMSE 0.9076. These are rating-prediction errors, not ranking accuracy; the current screenshot does not reproduce those historical real-data results.",
      "يعرض التشغيل الحالي للمتصفح ترشيحات على العينة الاصطناعية العامة (٤٨ فيلمًا و٢٨٨ تقييمًا و١٢ مشاهدًا). في تقييم سابق منفصل على بيانات حقيقية، حقق النموذج RMSE ‏٠٫٩٠١٣ وMAE ‏٠٫٦٩٧١ على ٢٠٬٤١٧ تقييمًا زمنيًا للاختبار مقابل RMSE ‏٠٫٩٠٧٦ للمرجع. هذه أخطاء توقع التقييم لا دقة الترتيب؛ ولا تعيد الصورة الحالية إنتاج تلك النتائج التاريخية."
    ],
    "evidence": [
      "Actual current local UI · fictional demo data",
      "لقطة التشغيل المحلية الحالية · بيانات تجريبية وهمية"
    ]
  },
  {
    "group": 3,
    "tool": "Python · OpenCV · Tesseract",
    "image": "documentlens-current.webp",
    "metric": "2.16% → 0.24%",
    "caption": [
      "Current CER · one synthetic page",
      "خطأ الحروف الحالي · صفحة اصطناعية واحدة"
    ],
    "name": [
      "Book page enhancement & OCR",
      "تحسين صفحات الكتب واستخراج النص"
    ],
    "question": [
      "Can image enhancement improve text extraction from degraded pages?",
      "هل تحسين الصورة يساعد في استخراج النص من الصفحات المشوشة؟"
    ],
    "approach": [
      "University team project: compares original and enhanced book pages with OCR using image preprocessing, deskewing and thresholding in a desktop GUI.",
      "مشروع جامعي جماعي: مقارنة صفحات الكتب الأصلية والمحسّنة واستخراج النص باستخدام معالجة الصور وتصحيح الميل والعتبة في واجهة سطح مكتب."
    ],
    "result": [
      "The current DocumentLens browser run on one bundled self-authored synthetic page with Upright Grayscale mode yielded CER 2.16% before and 0.24% after processing. Earlier browser evidence on a different configuration showed 37.26% to 0.24%. Neither result measures general OCR accuracy.",
      "حقق التشغيل الحالي لـDocumentLens على المتصفح لصفحة اصطناعية من إعدادنا باستخدام Upright Grayscale انخفاض CER من ٢٫١٦٪ إلى ٠٫٢٤٪. أظهر تشغيل سابق بإعداد مختلف انخفاضًا من ٣٧٫٢٦٪ إلى ٠٫٢٤٪. ولا تمثل أي منهما دقة OCR عامة."
    ],
    "evidence": [
      "Actual current local UI · synthetic page · team coursework",
      "لقطة التشغيل الحالية · صفحة اصطناعية · مشروع جامعي جماعي"
    ],
    "team": true
  },
  {
    "group": 3,
    "tool": "Flutter · Dart · Firebase",
    "metric": "Demo mode",
    "caption": [
      "Current browser recheck · compiled edition",
      "إعادة تحقق بالمتصفح · النسخة المبنية"
    ],
    "name": [
      "MediTrack",
      "MediTrack"
    ],
    "question": [
      "How can a mobile app organize medicines and appointments?",
      "كيف ينظم تطبيق للموبايل الأدوية والمواعيد؟"
    ],
    "approach": [
      "Course application with Firebase authentication, medicine tracking and appointments. The source also includes a medication-label API and medical-record screens.",
      "تطبيق ضمن المقرر يستخدم Firebase لتسجيل الدخول ومتابعة الأدوية والمواعيد، ويحتوي الكود أيضًا على خدمة البحث عن معلومات الأدوية وشاشات السجلات الطبية."
    ],
    "result": [
      "The previously compiled fictional-data demo was opened in the current local browser; the dashboard and fictional drug-label finder were rechecked. The earlier Flutter suite recorded 20 passing tests and the historical Dart public-reference smoke returned 16 labels. Flutter compilation/tests were not rerun due to an unavailable SDK; live Firebase, actual reminders and clinical use are not verified.",
      "فُتحت نسخة العرض المبنية سابقًا ببيانات وهمية على المتصفح المحلي الحالي؛ أُعيد التحقق من لوحة التحكم والبحث عن الملصقات الوهمية. سجلت اختبارات Flutter السابقة نجاح ٢٠ اختبارًا وأعاد اختبار Dart المرجعي العام السابق ١٦ نتيجة. لم تُعد عملية البناء أو الاختبارات لعدم توفر SDK، ولم يُتحقق من Firebase والتنبيهات الفعلية أو الاستخدام الطبي."
    ],
    "evidence": [
      "Actual current browser · compiled fictional-data demo",
      "لقطة المتصفح الحالية · نسخة مبنية ببيانات وهمية"
    ],
    "noImage": false,
    "image": "meditrack-current.webp"
  },
  {
    "group": 2,
    "tool": "Python · FastAPI · React",
    "metric": "1,011",
    "caption": [
      "Synthetic hold-out rows",
      "صف اختبار اصطناعي"
    ],
    "name": [
      "House price modeling",
      "نمذجة أسعار المنازل"
    ],
    "question": [
      "How does a regression model estimate prices from property features?",
      "كيف يقدّر نموذج الانحدار السعر من خصائص العقار؟"
    ],
    "approach": [
      "Original application with an API and a web interface. The available data generator is synthetic, not transaction data.",
      "التطبيق الأصلي يحتوي على API وواجهة ويب. مولّد البيانات المتاح اصطناعي وليس بيانات معاملات عقارية حقيقية."
    ],
    "result": [
      "The current local browser received an actual backend scenario estimate; the model card shows the historical synthetic evaluation with 1,011 held-out rows, MAE ₹4.37M versus ₹5.41M median baseline and R² 0.133. These synthetic results remain substantial errors and establish no real-market validation.",
      "استقبل المتصفح المحلي الحالي تقديرًا حقيقيًا من الخادم؛ تعرض بطاقة النموذج التقييم الاصطناعي السابق على ١٬٠١١ صف اختبار، MAE ‏٤٫٣٧ مليون روبية مقابل ٥٫٤١ مليون للمرجع، وR² ‏٠٫١٣٣. تظل الأخطاء كبيرة ولا يوجد تحقق من سوق حقيقي."
    ],
    "evidence": [
      "Actual current local browser · synthetic property model",
      "لقطة المتصفح المحلية الحالية · نموذج عقاري اصطناعي"
    ],
    "image": "ghar-current.webp"
  },
  {
    "group": 2,
    "groups": [
      4
    ],
    "tool": "Python · Machine learning · Model evaluation",
    "image": "fifa-holdout-evaluation.svg",
    "metric": "0.8266 macro-F1",
    "caption": [
      "Hold-out classification evaluation",
      "تقييم تصنيف على عينة اختبار"
    ],
    "name": [
      "FIFA player model evaluation",
      "تقييم نماذج لاعبي FIFA"
    ],
    "question": [
      "How can classification and regression models be evaluated without tuning on the hold-out set?",
      "كيف يمكن تقييم نماذج التصنيف والانحدار دون ضبطها على عينة الاختبار؟"
    ],
    "approach": [
      "An educational analysis of FIFA video-game metadata, not actual player scouting, transfer valuation or real-world performance. The revised evaluation keeps validation tuning separate from final hold-out evaluation. The dataset has 19,667 rows: 11,801 train, 3,931 validation, and 3,935 held out. Raw data is excluded because redistribution rights are not yet verified; supply an authorized dataset to rerun.",
      "مشروع تعليمي لتحليل بيانات لعبة FIFA، وليس تقييمًا لأداء اللاعبين الحقيقي أو الكشافة أو أسعار الانتقالات. يفصل التقييم المحدث ضبط النماذج على التحقق عن تقييم عينة الاختبار النهائية. تحتوي البيانات على ١٩٬٦٦٧ صفًا: ١١٬٨٠١ للتدريب و٣٬٩٣١ للتحقق و٣٬٩٣٥ للاختبار. لم يُدرج ملف البيانات الخام بسبب عدم التحقق من حقوق إعادة النشر؛ يلزم توفير بيانات من مصدر مصرح به لإعادة التشغيل."
    ],
    "result": [
      "KNN (k=63, chosen on validation) achieved hold-out accuracy 0.8254 and macro-F1 0.8266 against majority-baseline values 0.2745/0.1077. Ridge RMSE was 4.851M versus median-baseline 7.348M, R² 0.535; MAE 2.560M was worse than the baseline 2.178M. All regression errors are in dataset dollars.",
      "حقق KNN ‏(k=63) المختار على التحقق دقة ٠٫٨٢٥٤ وmacro-F1 قدره ٠٫٨٢٦٦ مقابل ٠٫٢٧٤٥ و٠٫١٠٧٧ للنموذج المرجعي. بلغ RMSE لنموذج Ridge ‏٤٫٨٥١ مليون مقابل ٧٫٣٤٨ مليون للمرجع، وR² ‏٠٫٥٣٥؛ كان MAE ‏٢٫٥٦٠ مليون أسوأ من المرجع ٢٫١٧٨ مليون. الأخطاء بوحدة الدولار في البيانات."
    ],
    "evidence": [
      "Actual aggregate evaluation chart · dataset redistribution unverified · published source",
      "رسم تقييم إجمالي فعلي · ترخيص البيانات غير متحقق · المصدر منشور"
    ],
    "noImage": false
  },
  {
    "group": 4,
    "tool": "Power BI · Data analytics · Business intelligence",
    "metric": "5 pages",
    "caption": [
      "Operational dashboard views",
      "صفحات لوحة التحليل التشغيلي"
    ],
    "name": [
      "Emergency Department Optimization in Egypt",
      "تحسين أداء أقسام الطوارئ في مصر"
    ],
    "question": [
      "How can emergency-department workflows and crowding be understood with operational data?",
      "كيف يمكن فهم سير العمل والازدحام في أقسام الطوارئ باستخدام البيانات التشغيلية؟"
    ],
    "approach": [
      "DEPI team project. The team constructed a dataset reflecting the workflow and field visits described in its public post, then used Power BI for descriptive analysis. Views: Overview, Non-Urgent, Crowding, Critical Cases, and Transfers.",
      "مشروع جماعي ضمن مبادرة رواد مصر الرقمية. صمّم الفريق مجموعة بيانات تعكس سير العمل والزيارات الميدانية الموضحة في منشوره العام، واستخدم Power BI للتحليل الوصفي. الصفحات: النظرة العامة والحالات غير الطارئة والازدحام والحالات الحرجة والتحويلات."
    ],
    "result": [
      "The report explores operational patterns and team recommendations. Smart Triage was a historical team prototype; it is not presented here as a clinical decision tool. No patient outcome improvement, prediction accuracy, or medical advice is claimed. Team: Mohamed Attia, Ahmed Khater, Seif El-Sabaa and Ahmed Shebl; mentor: Abdelrahman Elfarsy.",
      "يستعرض التقرير الأنماط التشغيلية وتوصيات الفريق. كان Smart Triage نموذجًا أوليًا سابقًا للفريق؛ لا يُقدَّم هنا كأداة اتخاذ قرار طبي. لا ندّعي تحسن نتائج المرضى أو دقة تنبؤ أو نصيحة طبية. الفريق: Mohamed Attia وAhmed Khater وSeif El-Sabaa وAhmed Shebl؛ الإشراف: Abdelrahman Elfarsy."
    ],
    "evidence": [
      "Published team dashboard screenshots · constructed dataset",
      "لقطات منشورة للوحة الفريق · مجموعة بيانات مصممة"
    ],
    "image": "depi-overview.jpg",
    "noImage": false,
    "team": true
  }
];
