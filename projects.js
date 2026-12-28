// Curated eight distinct projects; bilingual text and authentic visual evidence.
const projects = [
  {
    "group": 3,
    "groups": [
      2
    ],
    "tool": "JavaScript · Python · A* · BFS · DFS · CSP",
    "image": "puzzle-studio-cover.png",
    "metric": "4 vs 11",
    "caption": [
      "States expanded by A* vs BFS · one puzzle",
      "الحالات اللي A* وBFS استكشفوها · في لغز واحد"
    ],
    "name": [
      "AI Puzzle Studio",
      "AI Puzzle Studio — مختبر خوارزميات الذكاء الاصطناعي"
    ],
    "question": [
      "How do search algorithms and constraint solving help solve puzzles?",
      "إزاي خوارزميات البحث وحل القيود بتساعدنا نحل الألغاز؟"
    ],
    "approach": [
      "An interactive web app based on original Python coursework. The 8-puzzle compares BFS, depth-limited DFS and A* with Manhattan distance, checks whether each puzzle is solvable and animates the solution path. Sudoku uses AC-3, MRV and backtracking. Everything runs in the browser.",
      "تطبيق ويب تفاعلي مبني على مشروع Python. في الـ8-puzzle بنقارن BFS وDFS محدود العمق وA* باستخدام Manhattan Distance، وبنتأكد إن اللغز قابل للحل ونعرض خطوات الحل. Sudoku بيستخدم AC-3 وMRV وBacktracking، وكل الحسابات بتحصل في المتصفح."
    ],
    "result": [
      "In the included three-move example, A* expanded 4 states, compared with 11 for BFS. Both found the shortest solution; depth-limited DFS may not. In the Sudoku example, AC-3 inferred 51 cells. These results describe the supplied examples, not overall algorithm performance.",
      "في المثال الموجود اللي بيتحل في 3 حركات، A* استكشف 4 حالات مقابل 11 لـBFS. الاتنين وصلوا لأقصر حل، لكن DFS محدود العمق مش دايمًا بيجيب الحل الأمثل. في مثال Sudoku، AC-3 قدر يملأ 51 خانة. دي نتائج الأمثلة دي، مش حكم عام على أداء الخوارزميات."
    ],
    "evidence": [
      "Real browser screenshot · working puzzle solver",
      "لقطة فعلية من المتصفح والـSolver شغال"
    ]
  },
  {
    "group": 3,
    "tool": "Python · Flask · Socket.IO · SQLite",
    "image": "quizarena-host.jpg",
    "metric": "Real-time",
    "caption": [
      "Verified browser test with two players",
      "تجربة فعلية في المتصفح بلاعبين"
    ],
    "name": [
      "QuizArena",
      "QuizArena — مسابقات متعددة اللاعبين"
    ],
    "question": [
      "How can players answer live quiz questions together across different devices?",
      "إزاي نخلّي كذا لاعب يلعبوا مسابقة مع بعض من أجهزة مختلفة في نفس الوقت؟"
    ],
    "approach": [
      "A full-stack multiplayer quiz platform that grew out of CS50 coursework. The host creates a room, players join from their phones using a code, Flask-SocketIO keeps rounds and scoring synchronized, and SQLite stores the questions and scores.",
      "منصة مسابقات جماعية Full-stack مبنية على مشروع CS50. المضيف بيعمل Room، واللاعبين بيدخلوا بكود من الموبايل. Flask-SocketIO بيزامن الجولات والنقط، وSQLite بيحفظ الأسئلة والنتائج."
    ],
    "result": [
      "A local test with real browser clients verified timed rounds, reconnection and saved scores. A separate test verified recovery from a simulated storage failure. The screenshot is from a local two-player test; the multiplayer server is not publicly hosted.",
      "جربنا اللعبة محليًا على متصفحات حقيقية واتأكدنا من الجولات الموقّتة وإعادة الاتصال وحفظ النقط. وجربنا كمان إن النظام يتعامل مع عطل متعمّد في التخزين ويرجع لحالة واضحة. الصورة من تجربة محلية بلاعبين، مش سيرفر مستضاف بشكل عام."
    ],
    "evidence": [
      "Real local multiplayer test · host interface",
      "لقطة من تجربة جماعية محلية · واجهة المضيف"
    ]
  },
  {
    "group": 2,
    "tool": "Python · Streamlit · SVD",
    "image": "cinemascope-current.webp",
    "metric": "48 films",
    "caption": [
      "Current demo using synthetic data",
      "الـDemo الحالي ببيانات تجريبية"
    ],
    "name": [
      "Hybrid movie recommender",
      "نظام ترشيح الأفلام الهجين"
    ],
    "question": [
      "How can movie similarity and viewer ratings improve recommendations?",
      "إزاي نجمع بين تشابه الأفلام وتقييمات المشاهدين عشان نطلع ترشيحات أحسن؟"
    ],
    "approach": [
      "The Streamlit app lets users choose content-based, collaborative or hybrid recommendations and adjust the weighting and number of suggested films.",
      "تطبيق Streamlit بيخلّيك تختار ترشيحات Content-based أو Collaborative أو Hybrid، وتغيّر الأوزان وعدد الأفلام المقترحة."
    ],
    "result": [
      "The current browser demo uses a synthetic dataset of 48 films, 288 ratings and 12 viewers. In a separate earlier evaluation on real data, the revised model achieved RMSE 0.9013 and MAE 0.6971 across 20,417 chronological held-out ratings, compared with RMSE 0.9076 for the bias-only baseline. These are rating-prediction errors, not ranking accuracy; the current demo does not reproduce the earlier results.",
      "الـDemo الحالي شغال على بيانات تجريبية فيها 48 فيلم و288 تقييم و12 مشاهد. في تقييم سابق على بيانات حقيقية، الموديل حقق RMSE بقيمة 0.9013 وMAE بقيمة 0.6971 على 20,417 تقييم اختبار منفصل زمنيًا، مقابل RMSE بقيمة 0.9076 للموديل المرجعي. دي أخطاء توقّع التقييمات، مش دقة ترتيب الترشيحات، والـDemo الحالي مش إعادة للتقييم السابق."
    ],
    "evidence": [
      "Real local screenshot · synthetic demo data",
      "لقطة تشغيل فعلية محليًا · بيانات تجريبية"
    ]
  },
  {
    "group": 3,
    "tool": "Python · OpenCV · Tesseract",
    "image": "documentlens-current.webp",
    "metric": "2.16% → 0.24%",
    "caption": [
      "Character error rate (CER) · one synthetic page",
      "معدل خطأ الحروف (CER) · صفحة تجريبية واحدة"
    ],
    "name": [
      "Book page enhancement & OCR",
      "تحسين صفحات الكتب واستخراج النص"
    ],
    "question": [
      "Can image enhancement improve OCR on hard-to-read book pages?",
      "هل تحسين الصور يقدر يقلّل أخطاء استخراج النص من صفحات الكتب اللي صعب تتقري؟"
    ],
    "approach": [
      "A university team project comparing original and enhanced book pages using OCR. The desktop interface applies preprocessing, deskewing and thresholding before extracting text and comparing results.",
      "مشروع جامعي مع التيم بنقارن فيه صفحات الكتب قبل وبعد التحسين باستخدام OCR. واجهة الكمبيوتر بتطبّق معالجة الصور وتصحيح الميل وThresholding قبل استخراج النص ومقارنة النتيجة."
    ],
    "result": [
      "On a single self-authored synthetic page, the current DocumentLens browser test in Upright Grayscale mode reduced CER from 2.16% to 0.24%. An earlier test with a different setup reported 37.26% to 0.24%. Neither result establishes general OCR accuracy.",
      "في تجربة المتصفح الحالية على صفحة تجريبية واحدة من إعدادنا، وضع Upright Grayscale قلّل معدل خطأ الحروف (CER) من 2.16% لـ0.24%. وتجربة أقدم بإعداد مختلف قلّلته من 37.26% لـ0.24%. النتايج دي خاصة بالصفحات والإعدادات اللي جربناها، مش دقة عامة للـOCR."
    ],
    "evidence": [
      "Real local screenshot · synthetic page · university team project",
      "لقطة تشغيل فعلية · صفحة تجريبية · مشروع جامعي مع التيم"
    ],
    "team": true
  },
  {
    "group": 3,
    "tool": "Flutter · Dart · Firebase",
    "metric": "27 tests",
    "caption": [
      "Flutter tests · fictional-data web demo",
      "اختبارات Flutter · نسخة ويب ببيانات تجريبية"
    ],
    "name": [
      "MediTrack",
      "MediTrack"
    ],
    "question": [
      "How can a mobile app help organize medication and appointments?",
      "إزاي تطبيق موبايل يساعد في تنظيم الأدوية والمواعيد؟"
    ],
    "approach": [
      "A course project with Firebase authentication, medication tracking and appointments. The source also includes a medication-label API and medical-record screens.",
      "تطبيق ضمن الدراسة بيستخدم Firebase لتسجيل الدخول ومتابعة الأدوية والمواعيد. الكود فيه كمان API لمعلومات الأدوية وشاشات للسجلات الطبية."
    ],
    "result": [
      "The rebuilt Flutter web demo uses fictional data and was tested on desktop and mobile browsers. It organizes sample medications and appointments, supports date filters and confirmation before resetting. It does not connect to Firebase, send real reminders or upload medical records.",
      "نسخة Flutter للويب اتبنت ببيانات تجريبية واتجربت على الكمبيوتر والموبايل. بتعرض أمثلة للأدوية والمواعيد، وفيها فلترة بالتاريخ وتأكيد قبل إعادة الضبط. مش بتتصل بـFirebase، ومش بتبعت تذكيرات حقيقية أو ترفع سجلات طبية."
    ],
    "evidence": [
      "Real browser screenshot · compiled fictional-data demo",
      "لقطة فعلية من المتصفح · نسخة تجريبية مبنية بـFlutter"
    ],
    "noImage": false,
    "image": "meditrack-current.webp"
  },
  {
    "group": 2,
    "tool": "Python · FastAPI · React",
    "metric": "1,011",
    "caption": [
      "Synthetic holdout records",
      "سجلات اختبار تجريبية"
    ],
    "name": [
      "House price modeling",
      "نمذجة أسعار المنازل"
    ],
    "question": [
      "How can regression estimate house prices from property features?",
      "إزاي موديل Regression يقدّر أسعار البيوت من مواصفات العقار؟"
    ],
    "approach": [
      "A web app with a prediction API. The included data generator creates synthetic property records rather than using actual real-estate transactions.",
      "تطبيق ويب ومعاه API للتوقعات. مولّد البيانات الموجود بيعمل سجلات عقارية تجريبية، مش بيانات بيع وشراء عقارات حقيقية."
    ],
    "result": [
      "A browser test verified API predictions using the model’s supported categories and numeric ranges. The synthetic holdout set of 1,011 rows was independently evaluated again: MAE ₹4.37M versus a ₹5.41M baseline, R² 0.133. Errors remain substantial, and the model has not been validated on real property transactions.",
      "جربنا التوقع من الـAPI في المتصفح باستخدام فئات ونطاقات الموديل المدعومة. وأعدنا تقييم 1,011 صف اختبار ببيانات تجريبية: MAE بقيمة 4.37 مليون روبية قدام 5.41 مليون للمرجع، وR² بقيمة 0.133. الخطأ لسه كبير، والموديل مش متراجع على معاملات عقارية حقيقية."
    ],
    "evidence": [
      "Real local browser screenshot · synthetic property data",
      "لقطة فعلية من المتصفح · بيانات عقارية تجريبية"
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
      "Historical holdout classification score",
      "نتيجة التصنيف في اختبار سابق"
    ],
    "name": [
      "FIFA player model evaluation",
      "تقييم نماذج لاعبي FIFA"
    ],
    "question": [
      "How can we evaluate classification and regression without tuning models on the final test set?",
      "إزاي نقيم موديلات Classification وRegression من غير ما نضبطها على بيانات الاختبار النهائي؟"
    ],
    "approach": [
      "An educational analysis of FIFA video-game metadata, not actual player scouting or transfer valuation. Validation tuning stays separate from final holdout evaluation. The dataset has 19,667 rows: 11,801 training, 3,931 validation and 3,935 holdout. Raw data is excluded because redistribution rights have not been verified; an authorized dataset is required to reproduce the analysis.",
      "مشروع تعليمي لتحليل بيانات لعبة FIFA، مش تقييم أداء لاعبين حقيقيين ولا أسعار انتقالات. ضبط الموديلات بيتم على Validation منفصلة عن الاختبار النهائي. البيانات فيها 19,667 صف: 11,801 تدريب و3,931 تحقق و3,935 اختبار. ملف البيانات الخام مش مرفوع لأن حقوق إعادة نشره مش متأكدة، وبيحتاج بيانات مصرح بيها لإعادة التشغيل."
    ],
    "result": [
      "In the earlier holdout evaluation, KNN (k=63, selected on validation) achieved accuracy 0.8254 and macro-F1 0.8266, compared with the majority-class baseline of 0.2745/0.1077. Ridge achieved RMSE 4.851M versus a median baseline of 7.348M, and R² 0.535; its MAE of 2.560M was worse than the baseline’s 2.178M. Regression errors are in dataset dollars.",
      "في تقييم سابق على بيانات الاختبار، KNN باستخدام k=63 اللي اختارناه على Validation حقق Accuracy بقيمة 0.8254 وmacro-F1 بقيمة 0.8266، قدام 0.2745 و0.1077 للمرجع. Ridge حقق RMSE بقيمة 4.851 مليون قدام 7.348 مليون للمرجع، وR² بقيمة 0.535، لكن MAE بقيمة 2.560 مليون كان أسوأ من المرجع 2.178 مليون. أخطاء Regression محسوبة بالدولار الخاص بالبيانات."
    ],
    "evidence": [
      "Historical evaluation chart · current code tested on fictional data",
      "رسم تقييم سابق لبيانات اللعبة · الكود الحالي متجرب ببيانات تجريبية"
    ],
    "noImage": false
  },
  {
    "group": 4,
    "tool": "Power BI · Data analytics · Business intelligence",
    "metric": "5 pages",
    "caption": [
      "Operational dashboard views",
      "صفحات الداشبورد التشغيلي"
    ],
    "name": [
      "Emergency Department Optimization in Egypt",
      "تحسين أداء أقسام الطوارئ في مصر"
    ],
    "question": [
      "How can operational data help us understand patient flow and overcrowding in emergency departments?",
      "إزاي البيانات التشغيلية تساعدنا نفهم سير العمل والزحمة في أقسام الطوارئ؟"
    ],
    "approach": [
      "A DEPI team project. We constructed a dataset reflecting the workflows and field visits described in the team’s public post, then used Power BI for descriptive analysis. The five views cover Overview, Non-Urgent Cases, Crowding, Critical Cases and Transfers.",
      "مشروع جماعي في DEPI. التيم عمل بيانات تعليمية بتعكس سير العمل والزيارات الميدانية اللي شرحناها في البوست العام، واستخدم Power BI للتحليل الوصفي. أعددنا 5 صفحات: نظرة عامة، حالات غير طارئة، الزحمة، الحالات الحرجة والتحويلات."
    ],
    "result": [
      "The report explores operational patterns and the team’s recommendations. Smart Triage was a historical team prototype; it is not presented here as a clinical decision tool. We do not claim improved patient outcomes, predictive accuracy or medical advice. Team: Mohamed Attia, Ahmed Khater, Seif El-Sabaa and Ahmed Shebl; mentor: Abdelrahman Elfarsy.",
      "التقرير بيوضح أنماط سير العمل وتوصيات التيم. Smart Triage كان نموذج أولي سابق للتيم، ومش بنقدمه هنا كأداة طبية لاتخاذ قرار. مش بندعي إن نتائج المرضى اتحسنت أو إن فيه دقة توقع مثبتة، ومش بنقدم نصايح طبية. التيم: Mohamed Attia وAhmed Khater وSeif El-Sabaa وAhmed Shebl، تحت إشراف Abdelrahman Elfarsy."
    ],
    "evidence": [
      "Original team dashboard screenshots · constructed dataset",
      "صور الداشبورد الأصلية من التيم · بيانات تعليمية مصممة"
    ],
    "image": "depi-overview.jpg",
    "noImage": false,
    "team": true
  }
];
