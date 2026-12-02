window.HEIDEGGER = window.HEIDEGGER || { chapters: [], simulators: {}, glossary: [], theses: [], critiques: [], thinkers: [], quizzes: [], parts: [], sources: [] };

window.HEIDEGGER.i18n = {
  hu: {
    brandTitle: "Heidegger Filozófiai Akadémia",
    brandSub: "Sein und Zeit • Was heißt Denken? • Rentsch & Steiner (HU / EN / 中文 / DE)",
    searchPlaceholder: "Keresés német fogalmak (Dasein, Sorge, Ge-stell...), fejezetek, szerzők között...",
    navOverview: "Áttekintés & Eszközök",
    navDashboard: "Kezdőlap & Tanulási Ív",
    navGlossary: "Német Fogalomtár (36)",
    navAllLabs: "Interaktív Laborok (8)",
    navTheses: "10 Alaptézis, Kritika & Hatás",
    navQuiz: "Önellenőrző Kvíz (24)",
    navChapters: "Kurzusfejezetek (0–IX)",
    beginnerHintsLabel: "Intuitív magyarázatok kiemelése",
    resetProgress: "Haladás nullázása",
    confirmReset: "Biztosan törlöd az összes elmentett haladást és kvízválaszt?",
    heroEyebrow: "4 Nyelvű Interaktív Tananyag • Német Szakkifejezésekkel",
    heroTitle: "Martin Heidegger: Sein und Zeit, Was heißt Denken? és az Életmű Jelentősége",
    heroLead: "Értsd meg tisztán a lényeget, az alapfogalmakat és a 20–21. századi filozófiára gyakorolt sorsfordító hatást — négy forrásmű (Sein und Zeit, Thomas Rentsch kommentárja, Was heißt Denken? és George Steiner monográfiája) alapján, minden szakkifejezést eredeti német alakjában megőrizve!",
    statChapters: "Fejezet (0–IX)",
    statGlossary: "Német szakkifejezés",
    statLabs: "Interaktív labor",
    statTheses: "Alaptézis",
    statQuizzes: "Kvízkérdés",
    statLangs: "Nyelv (4×)",
    startCourse: "Kezdés: 0. fejezet →",
    openGlossary: "Német Fogalomtár (36)",
    openLabs: "Interaktív Laborok (8)",
    openTheses: "10 Alaptézis & Kritika",
    sourcesTitle: "A 4 Feldolgozott Forrásmű",
    roadmapTitle: "Tanulási Útvonal — A Seinsfrage-tól a Kehre-n át a Hatástörténetig",
    interactiveLabTag: "Interaktív Labor",
    labsHubTitle: "8 Interaktív Heidegger-Laboratórium",
    labsHubLead: "Vizualizáld és próbáld ki élőben a legfontosabb fogalmakat: ontologische Differenz, kalapács-törés (Zuhandenheit ↔ Vorhandenheit), Sorge-szerkezet, Sein-zum-Tode, ekstatikus Zeitlichkeit, Was heißt Denken?, Ge-stell vs. Lichtung és szóbeli szintézis-tréner!",
    openInChapter: "Megnyitás a fejezetben",
    glossaryTag: "Eredeti Német Terminológia",
    glossaryViewTitle: "36 Kulcsfogalom — Eredeti Német Szakkifejezésekkel",
    glossaryViewLead: "Minden szakkifejezés eredeti német alakjában, szóelemzéssel (etimológia), 4 nyelvű tiszta magyarázattal és a leggyakoribb félreértés figyelmeztetésével.",
    searchGlossary: "Szűrés német kifejezés, jelentés vagy csapda alapján (pl. Dasein, Angst, Ge-stell)...",
    commonTrapLabel: "Tipikus félreértés",
    thesesTag: "Életmű-Szintézis & Kritikai Mérleg",
    thesesViewTitle: "10 Alaptézis, 6 Kritikai Ellenvetés & 24 Kulcsgondolkodó",
    thesesViewLead: "Az egész heideggeri filozófia lényege tíz kristálytiszta tézisben, kiegészítve a hat legfontosabb kritikával (Carnap, Adorno, 1933-as rektorátus, Kehre) és a hatástörténet 24 kulcsszereplőjével.",
    tenThesesHeading: "Heidegger Filozófiájának 10 Alaptézise",
    critiquesHeading: "6 Súlyos Kritika & Őszinte Filozófiai Válasz",
    thinkersHeading: "Elődök, Kommentátorok & Hatástörténeti Kulcsfigurák",
    searchThinkers: "Keresés gondolkodó, mű vagy iskola szerint (pl. Husserl, Dreyfus, Sartre, Derrida)...",
    colThinker: "Gondolkodó",
    colTradition: "Irányzat / Szerep",
    colWork: "Fő mű / Kapcsolódás",
    colRole: "Viszonya Heideggerhez",
    colChapter: "Fejezet",
    allCategories: "Összes",
    thesisEvidence: "Szöveghely & Részletes Indoklás",
    markComplete: "Fejezet elvégezve ✓",
    completed: "Elvégezve ✓",
    markSolved: "Megértve",
    prevChapter: "Előző",
    nextChapter: "Következő",
    beginnerBox: "Intuitív kulcs — Mi ennek a valódi lényege?",
    conceptBox: "Német fogalmi mag (Terminologie)",
    caseBox: "Konkrét példa & Szövegelemzés",
    defenseBox: "Jelentőség & Hatástörténet",
    warningBox: "Kritikai figyelmeztetés & Félreértések",
    quizTag: "Önellenőrzés",
    quizTitle: "24 Kérdéses Heidegger-Szintézis Kvíz",
    quizLead: "Teszteld, valóban megértetted-e a Sein und Zeit, a Was heißt Denken? és a kommentárok alapfogalmait — minden szakkifejezés eredeti német formájában szerepel.",
    quizScore: "Pontszám",
    quizReset: "Kvíz újrakezdése",
    noSearchResults: "Nincs találat a keresésre."
  },
  en: {
    brandTitle: "Heidegger Philosophy Academy",
    brandSub: "Sein und Zeit • Was heißt Denken? • Rentsch & Steiner (HU / EN / 中文 / DE)",
    searchPlaceholder: "Search German terms (Dasein, Sorge, Ge-stell...), chapters, thinkers...",
    navOverview: "Overview & Tools",
    navDashboard: "Dashboard & Learning Arc",
    navGlossary: "German Glossary (36)",
    navAllLabs: "Interactive Labs (8)",
    navTheses: "10 Core Theses, Critiques & Legacy",
    navQuiz: "Mastery Quiz (24)",
    navChapters: "Course Chapters (0–IX)",
    beginnerHintsLabel: "Highlight intuitive explanations",
    resetProgress: "Reset progress",
    confirmReset: "Clear all saved chapter progress and quiz answers?",
    heroEyebrow: "Quadrilingual Study Curriculum • Original German Terminology",
    heroTitle: "Martin Heidegger: Sein und Zeit, Was heißt Denken? & Overall Significance",
    heroLead: "Grasp the essence, core concepts, and transformative 20th–21st-century impact of Heidegger's work—synthesized from four foundational books (Sein und Zeit, Thomas Rentsch's commentary, Was heißt Denken?, and George Steiner's monograph), keeping every philosophical technical term in original German.",
    statChapters: "Chapters (0–IX)",
    statGlossary: "German Terms",
    statLabs: "Interactive Labs",
    statTheses: "Core Theses",
    statQuizzes: "Quiz Questions",
    statLangs: "Languages (4×)",
    startCourse: "Start: Chapter 0 →",
    openGlossary: "German Glossary (36)",
    openLabs: "Interactive Labs (8)",
    openTheses: "10 Core Theses & Critiques",
    sourcesTitle: "The 4 Synthesized Source Works",
    roadmapTitle: "Learning Roadmap — From the Seinsfrage through the Kehre to Global Legacy",
    interactiveLabTag: "Interactive Lab",
    labsHubTitle: "8 Interactive Heidegger Philosophy Labs",
    labsHubLead: "Explore Heidegger's breakthroughs hands-on: ontologische Differenz, Hammer breakdown (Zuhandenheit ↔ Vorhandenheit), Sorge structure, Sein-zum-Tode, ecstatic Zeitlichkeit, Was heißt Denken?, Ge-stell vs. Lichtung, and the synthesis trainer.",
    openInChapter: "Open in chapter",
    glossaryTag: "Original German Terminology",
    glossaryViewTitle: "36 Core Terms — Kept in Authentic German",
    glossaryViewLead: "Every technical term preserved in German with etymological breakdown, clear 4-language explanation, and the most common misreading to avoid.",
    searchGlossary: "Filter by German term, meaning, or misconception (e.g., Dasein, Angst, Ge-stell)...",
    commonTrapLabel: "Common misconception",
    thesesTag: "Synthesis & Critical Balance",
    thesesViewTitle: "10 Core Theses, 6 Major Critiques & 24 Key Thinkers",
    thesesViewLead: "Heidegger's entire philosophy distilled into ten rigorous theses, paired with six honest critical reckonings (Carnap, Adorno, the 1933 rectorship, the Kehre) and 24 key interlocutors.",
    tenThesesHeading: "10 Core Theses of Heidegger's Philosophy",
    critiquesHeading: "6 Serious Critiques & Honest Philosophical Answers",
    thinkersHeading: "Predecessors, Commentators & Legacy Thinkers",
    searchThinkers: "Search thinker, work, or tradition (e.g., Husserl, Dreyfus, Sartre, Derrida)...",
    colThinker: "Thinker",
    colTradition: "Tradition / Role",
    colWork: "Key Work / Link",
    colRole: "Relation to Heidegger",
    colChapter: "Chapter",
    allCategories: "All",
    thesisEvidence: "Textual Grounding & Explanation",
    markComplete: "Mark chapter complete ✓",
    completed: "Completed ✓",
    markSolved: "Understood",
    prevChapter: "Previous",
    nextChapter: "Next",
    beginnerBox: "Intuitive Key — What Is the Real Essence Here?",
    conceptBox: "German Conceptual Core (Terminologie)",
    caseBox: "Concrete Example & Text Analysis",
    defenseBox: "Significance & Historical Impact",
    warningBox: "Critical Warning & Misreadings",
    quizTag: "Self-Check",
    quizTitle: "24-Question Heidegger Mastery Quiz",
    quizLead: "Verify your grasp of Sein und Zeit, Was heißt Denken?, Rentsch's commentary, and Steiner's synthesis—all technical terms preserved in German.",
    quizScore: "Score",
    quizReset: "Reset quiz",
    noSearchResults: "No matching results."
  },
  zh: {
    brandTitle: "海德格尔哲学学院",
    brandSub: "Sein und Zeit • Was heißt Denken? • Rentsch 与 Steiner（HU / EN / 中文 / DE）",
    searchPlaceholder: "搜索德语核心术语（Dasein, Sorge, Ge-stell...）、章节、思想家...",
    navOverview: "总览与学习工具",
    navDashboard: "主页与学习路线",
    navGlossary: "德语术语辞典 (36)",
    navAllLabs: "交互式哲学实验室 (8)",
    navTheses: "十大核心论题、批判与影响",
    navQuiz: "自测巩固题库 (24)",
    navChapters: "课程章节 (0–IX)",
    beginnerHintsLabel: "高亮直觉化精解框",
    resetProgress: "重置学习进度",
    confirmReset: "确定清除所有已保存的章节进度与测验记录吗？",
    heroEyebrow: "四语交互式深度教材 • 保留原版德语术语",
    heroTitle: "马丁·海德格尔：《Sein und Zeit》、《Was heißt Denken?》与整体哲学意义",
    heroLead: "整合四部权威著作（《Sein und Zeit》、Thomas Rentsch 经典评注本、《Was heißt Denken?》与 George Steiner 导论），让你透彻把握海德格尔思想的核心本质、基本概念与深远影响——所有哲学术语均保留原版德语形式！",
    statChapters: "核心章节 (0–IX)",
    statGlossary: "德语核心术语",
    statLabs: "交互实验室",
    statTheses: "核心总论题",
    statQuizzes: "自测题目",
    statLangs: "四语切换",
    startCourse: "开始第 0 章 →",
    openGlossary: "德语术语辞典 (36)",
    openLabs: "交互实验室 (8)",
    openTheses: "十大论题与批判",
    sourcesTitle: "四部整合原典与权威评注",
    roadmapTitle: "学习路线图 — 从 Seinsfrage 经 Kehre 到当代影响",
    interactiveLabTag: "交互实验室",
    labsHubTitle: "8 大海德格尔交互式哲学实验室",
    labsHubLead: "通过可视化交互直观体验海德格尔思想：ontologische Differenz、锤子故障模型（Zuhandenheit ↔ Vorhandenheit）、Sorge 结构、Sein-zum-Tode、出神 Zeitlichkeit、《Was heißt Denken?》、Ge-stell vs. Lichtung 与综合口试训练器。",
    openInChapter: "在对应章节打开",
    glossaryTag: "原版德语核心术语",
    glossaryViewTitle: "36 个核心概念 — 全程保留原版德语术语",
    glossaryViewLead: "每个术语均保留德语原词，附词源结构拆解、四语清晰阐释以及最容易踩坑的常见误解提示。",
    searchGlossary: "按德语术语、释义或常见误解筛选（如 Dasein, Angst, Ge-stell）...",
    commonTrapLabel: "常见误解警示",
    thesesTag: "思想总览与批判衡平",
    thesesViewTitle: "十大核心论题、六大批判质询与 24 位关键思想家",
    thesesViewLead: "用十条清晰论题浓缩海德格尔全部哲学精髓，并直面六大尖锐批判（Carnap、Adorno、1933 纳粹校长事件、Kehre）及 24 位前后思想史坐标人物。",
    tenThesesHeading: "海德格尔哲学的十大核心论题",
    critiquesHeading: "六大严肃批判与诚实哲学回应",
    thinkersHeading: "先驱、评注者与思想史影响谱系",
    searchThinkers: "按思想家、著作或流派搜索（如 Husserl, Dreyfus, Sartre, Derrida）...",
    colThinker: "思想家",
    colTradition: "传统 / 定位",
    colWork: "代表作 / 关联",
    colRole: "与海德格尔的关系",
    colChapter: "章节",
    allCategories: "全部",
    thesisEvidence: "文本依据与深入阐释",
    markComplete: "标记本章已完成 ✓",
    completed: "已完成 ✓",
    markSolved: "已掌握",
    prevChapter: "上一章",
    nextChapter: "下一章",
    beginnerBox: "直觉钥匙 — 这里的真正本质是什么？",
    conceptBox: "德语概念内核 (Terminologie)",
    caseBox: "具体实例与文本细读",
    defenseBox: "整体意义与思想史影响",
    warningBox: "批判警示与常见误读",
    quizTag: "自测评估",
    quizTitle: "24 题海德格尔深度理解测验",
    quizLead: "检验你对《Sein und Zeit》、《Was heißt Denken?》及 Rentsch / Steiner 评注核心概念的掌握——专业术语均保留德语原文。",
    quizScore: "当前得分",
    quizReset: "重置测验",
    noSearchResults: "未找到匹配结果。"
  },
  de: {
    brandTitle: "Heidegger Philosophie-Akademie",
    brandSub: "Sein und Zeit • Was heißt Denken? • Rentsch & Steiner (HU / EN / 中文 / DE)",
    searchPlaceholder: "Suche nach Fachbegriffen (Dasein, Sorge, Ge-stell...), Kapiteln, Denkern...",
    navOverview: "Übersicht & Werkzeuge",
    navDashboard: "Startseite & Lernbogen",
    navGlossary: "Begriffsglossar (36)",
    navAllLabs: "Interaktive Labore (8)",
    navTheses: "10 Kernthesen, Kritik & Wirkung",
    navQuiz: "Verständnis-Quiz (24)",
    navChapters: "Kurskapitel (0–IX)",
    beginnerHintsLabel: "Intuitive Erklärungen hervorheben",
    resetProgress: "Fortschritt zurücksetzen",
    confirmReset: "Gespeicherten Fortschritt und alle Quiz-Antworten wirklich löschen?",
    heroEyebrow: "Viersprachiges Studienmaterial • Originale Fachterminologie",
    heroTitle: "Martin Heidegger: Sein und Zeit, Was heißt Denken? und die Bedeutung des Gesamtwerks",
    heroLead: "Verstehe den Kern, die Grundbegriffe und die weltweite Wirkungsgeschichte Heideggers — systematisch erschlossen aus vier maßgeblichen Werken (Sein und Zeit, Thomas Rentschs Klassiker-Auslegen-Kommentar, Was heißt Denken? und George Steiners Monographie), durchgehend mit originaler deutscher Terminologie.",
    statChapters: "Kapitel (0–IX)",
    statGlossary: "Fachbegriffe",
    statLabs: "Interaktive Labore",
    statTheses: "Kernthesen",
    statQuizzes: "Quizfragen",
    statLangs: "Sprachen (4×)",
    startCourse: "Start: Kapitel 0 →",
    openGlossary: "Begriffsglossar (36)",
    openLabs: "Interaktive Labore (8)",
    openTheses: "10 Kernthesen & Kritik",
    sourcesTitle: "Die 4 verarbeiteten Quellenwerke",
    roadmapTitle: "Lernpfad — Von der Seinsfrage über die Kehre zur Wirkungsgeschichte",
    interactiveLabTag: "Interaktives Labor",
    labsHubTitle: "8 Interaktive Heidegger-Labore",
    labsHubLead: "Erfahre Heideggers Grundgedanken interaktiv: ontologische Differenz, Hammer-Störung (Zuhandenheit ↔ Vorhandenheit), Sorge-Struktur, Sein-zum-Tode, ekstatische Zeitlichkeit, Was heißt Denken?, Ge-stell vs. Lichtung und Synthese-Trainer.",
    openInChapter: "Im Kapitel öffnen",
    glossaryTag: "Originale Terminologie",
    glossaryViewTitle: "36 Grundbegriffe — Originalgetreu erläutert",
    glossaryViewLead: "Jeder zentrale Fachbegriff mit Wortstruktur/Etymologie, präziser viersprachiger Erläuterung und Warnung vor den häufigsten Missverständnissen.",
    searchGlossary: "Nach Begriff, Bedeutung oder Missverständnis filtern (z. B. Dasein, Angst, Ge-stell)...",
    commonTrapLabel: "Typisches Missverständnis",
    thesesTag: "Gesamtschau & Kritische Bilanz",
    thesesViewTitle: "10 Kernthesen, 6 Kritische Einwände & 24 Schlüsseldenker",
    thesesViewLead: "Der Kern von Heideggers Denken in zehn Thesen, ergänzt durch sechs aufrichtige Auseinandersetzungen (Carnap, Adorno, Rektorat 1933, Kehre) und 24 zentrale Bezugsfiguren.",
    tenThesesHeading: "10 Kernthesen zu Heideggers Philosophie",
    critiquesHeading: "6 Gewichtige Einwände & Aufrichtige Antworten",
    thinkersHeading: "Vorläufer, Kommentatoren & Wirkungsgeschichte",
    searchThinkers: "Nach Denker, Werk oder Tradition suchen (z. B. Husserl, Dreyfus, Sartre, Derrida)...",
    colThinker: "Denker",
    colTradition: "Tradition / Rolle",
    colWork: "Hauptwerk / Bezug",
    colRole: "Verhältnis zu Heidegger",
    colChapter: "Kapitel",
    allCategories: "Alle",
    thesisEvidence: "Textbasis & Begründung",
    markComplete: "Kapitel abschließen ✓",
    completed: "Abgeschlossen ✓",
    markSolved: "Verstanden",
    prevChapter: "Zurück",
    nextChapter: "Weiter",
    beginnerBox: "Intuitiver Schlüssel — Was ist der eigentliche Kern?",
    conceptBox: "Terminologischer Kern",
    caseBox: "Konkretes Beispiel & Textanalyse",
    defenseBox: "Bedeutung & Wirkungsgeschichte",
    warningBox: "Kritischer Hinweis & Missverständnisse",
    quizTag: "Selbstkontrolle",
    quizTitle: "24-Fragen-Quiz zu Heidegger",
    quizLead: "Prüfe dein Verständnis von Sein und Zeit, Was heißt Denken?, Rentschs Kommentar und Steiners Monographie.",
    quizScore: "Punkte",
    quizReset: "Quiz zurücksetzen",
    noSearchResults: "Keine Treffer gefunden."
  }
};

window.HEIDEGGER.sources = [
  {
    tag: { hu: "1. Főmű (1927)", en: "1. Magnum Opus (1927)", zh: "1. 核心原典 (1927)", de: "1. Hauptwerk (1927)" },
    title: "Martin Heidegger: Sein und Zeit (Being and Time)",
    desc: {
      hu: "A 20. század legbefolyásosabb filozófiai műve (§§ 1–83): a Seinsfrage újraélesztése a Dasein, In-der-Welt-sein, Sorge és Zeitlichkeit elemzésén keresztül.",
      en: "The landmark 1927 treatise (§§ 1–83) reviving the Seinsfrage via Dasein, In-der-Welt-sein, Sorge, Sein-zum-Tode, and Zeitlichkeit.",
      zh: "20世纪最具影响力的哲学巨著（§§ 1–83）：通过 Dasein、In-der-Welt-sein、Sorge 与 Zeitlichkeit 重提 Seinsfrage。",
      de: "Das epochale Werk von 1927 (§§ 1–83): Wiedererweckung der Seinsfrage über Dasein, In-der-Welt-sein, Sorge und Zeitlichkeit."
    }
  },
  {
    tag: { hu: "2. Kommentár (2015)", en: "2. Commentary (2015)", zh: "2. 权威评注 (2015)", de: "2. Kommentar (2015)" },
    title: "Thomas Rentsch (Hrsg.): Martin Heidegger – Sein und Zeit",
    desc: {
      hu: "Klassiker Auslegen (De Gruyter): 13 nemzetközi tanulmány (Grondin, Volpi, Pocai, Dreyfus, Rentsch, Hügli/Byung-Chul Han, Luckner, Heinz, Gander, Kisiel, Thomä).",
      en: "Klassiker Auslegen (De Gruyter): 13 scholarly essays covering §§ 1–83 plus Kisiel on why Sein und Zeit broke off and Thomä on Heidegger's self-critique.",
      zh: "De Gruyter 经典评注集：13位国际学者逐节精解 §§ 1–83，涵盖 Dreyfus、韩炳哲、Kisiel 与 Thomä 对未竟之作与自我批判的剖析。",
      de: "Klassiker Auslegen (De Gruyter): 13 Fachbeiträge (Grondin, Volpi, Dreyfus, Rentsch, Hügli/Han, Luckner, Kisiel, Thomä) zu allen §§ 1–83."
    }
  },
  {
    tag: { hu: "3. Késői előadások (1951–52)", en: "3. Late Lectures (1951–52)", zh: "3. 后期讲演 (1951–52)", de: "3. Späte Vorlesung (1951–52)" },
    title: "Martin Heidegger: Was heißt Denken? (What Is Called Thinking?)",
    desc: {
      hu: "Az 1951–52-es freiburgi előadások: Entzug, „Die Wissenschaft denkt nicht”, Nietzsche (Rache & ewige Wiederkehr), Denken ist Danken és Parmenidész 6. töredéke.",
      en: "1951–52 Freiburg lectures: Entzug, 'science does not think', Nietzsche's Rache & eternal recurrence, Denken ist Danken, and Parmenides Fr. 6.",
      zh: "1951–52年弗莱堡讲演录：Entzug、“科学不思”、尼采复仇与永恒轮回、Denken ist Danken 以及巴门尼德残篇第6条。",
      de: "Freiburger Vorlesung 1951/52: Entzug, „Die Wissenschaft denkt nicht“, Nietzsche (Rache & ewige Wiederkehr), Denken ist Danken und Parmenides Fr. 6."
    }
  },
  {
    tag: { hu: "4. Monográfia (1978/79)", en: "4. Monograph (1978/79)", zh: "4. 导论名著 (1978/79)", de: "4. Monographie (1978/79)" },
    title: "George Steiner: Martin Heidegger (Modern Masters)",
    desc: {
      hu: "Kristálytiszta bevezetés az alapfogalmakba, a Sein und Zeit-ba, a Kehre-be (művészet, Ge-stell, költészet), a 20. századi hatásba és az 1933-as politikai felelősségbe.",
      en: "Masterful synthesis of Heidegger's basic terms, Sein und Zeit, post-Kehre art/technology/poetry, 20th-century influence, and the 1933–34 rectorship.",
      zh: "清晰透彻的整体导论：涵盖核心术语、《Sein und Zeit》、Kehre 后的艺术/技术/诗思、思想史影响及1933年政治污点。",
      de: "Brillante Gesamtdarstellung der Grundbegriffe, von Sein und Zeit, der Kehre (Kunst, Ge-stell, Dichtung), der Wirkungsgeschichte und des Rektorats 1933."
    }
  }
];

window.HEIDEGGER.parts = [
  {
    id: "p1",
    short: { hu: "I. A Lényeg & Seinsfrage", en: "I. Essence & Seinsfrage", zh: "I. 本质与 Seinsfrage", de: "I. Kern & Seinsfrage" },
    title: { hu: "I. Rész — A Nagy Kép: Mi a Seinsfrage és miért forradalmi Heidegger?", en: "Part I — The Big Picture: The Seinsfrage & Fundamentalontologie", zh: "第一部分 — 全局导览：Seinsfrage 与 Fundamentalontologie", de: "Teil I — Das Gesamtbild: Die Seinsfrage & Fundamentalontologie" }
  },
  {
    id: "p2",
    short: { hu: "II. Sein und Zeit I (§§ 9–44)", en: "II. Sein und Zeit I (§§ 9–44)", zh: "II. Sein und Zeit 第一篇", de: "II. Sein und Zeit I (§§ 9–44)" },
    title: { hu: "II. Rész — Sein und Zeit, 1. szakasz: Dasein, In-der-Welt-sein, das Man & Sorge", en: "Part II — Sein und Zeit, Division I: Dasein, Worldhood, das Man & Sorge", zh: "第二部分 — 《Sein und Zeit》第一篇：Dasein、在世、das Man 与 Sorge", de: "Teil II — Sein und Zeit, 1. Abschnitt: Dasein, In-der-Welt-sein, das Man & Sorge" }
  },
  {
    id: "p3",
    short: { hu: "III. Sein und Zeit II (§§ 45–83)", en: "III. Sein und Zeit II (§§ 45–83)", zh: "III. Sein und Zeit 第二篇", de: "III. Sein und Zeit II (§§ 45–83)" },
    title: { hu: "III. Rész — Sein und Zeit, 2. szakasz: Sein-zum-Tode, Entschlossenheit & Zeitlichkeit", en: "Part III — Sein und Zeit, Division II: Death, Resoluteness, Zeitlichkeit & Fragment", zh: "第三部分 — 《Sein und Zeit》第二篇：向死而在、决断、Zeitlichkeit 与未竟之谜", de: "Teil III — Sein und Zeit, 2. Abschnitt: Sein-zum-Tode, Entschlossenheit & Zeitlichkeit" }
  },
  {
    id: "p4",
    short: { hu: "IV. Kehre, Denken & Jelentőség", en: "IV. Kehre, Denken & Legacy", zh: "IV. Kehre、思与整体意义", de: "IV. Kehre, Denken & Wirkung" },
    title: { hu: "IV. Rész — A Kehre, Was heißt Denken?, Ge-stell és az Életmű Jelentősége", en: "Part IV — The Kehre, Was heißt Denken?, Ge-stell & Global Significance", zh: "第四部分 — Kehre、《Was heißt Denken?》、Ge-stell 与整体历史意义", de: "Teil IV — Die Kehre, Was heißt Denken?, Ge-stell & Weltwirkung" }
  }
];

window.HEIDEGGER.quizzes = [
  {
    id: "q1", chapter: "ch0",
    q: { hu: "Mit jelent Heideggernél az ontologische Differenz?", en: "What does ontologische Differenz mean in Heidegger?", zh: "海德格尔所说的 ontologische Differenz（存在论差异）指什么？", de: "Was bedeutet die ontologische Differenz bei Heidegger?" },
    options: {
      hu: ["Az elme és a test közötti karteziánus különbséget.", "A Sein (maga a lét) és a Seiendes (az egyes létező dolgok) közötti alapvető különbséget.", "Az empirikus és a matematikai tudományok elhatárolását.", "Az individuum és az állam politikai különbségét."],
      en: ["The Cartesian split between mind and body.", "The fundamental distinction between Sein (Being itself) and Seiendes (particular beings/entities).", "The boundary between empirical and mathematical sciences.", "The political divide between individual and state."],
      zh: ["笛卡尔的心物二元分裂。", "Sein（存在本身）与 Seiendes（具体存在者）之间的根本差异。", "经验科学与数学科学之间的界限。", "个体与国家之间的政治差异。"],
      de: ["Die cartesianische Trennung von Geist und Körper.", "Den grundlegenden Unterschied zwischen dem Sein selbst und dem Seienden.", "Die Abgrenzung zwischen Natur- und Geisteswissenschaften.", "Den politischen Gegensatz von Individuum und Staat."]
    },
    correct: 1,
    exp: {
      hu: "A teljes nyugati metafizika hibája (Seinsvergessenheit), hogy a Sein-t újra és újra valamely kiemelt Seiendes-szel (pl. idea, Isten, szubjektum, anyag) azonosította.",
      en: "Seinsvergessenheit occurs because Western metaphysics repeatedly mistook Sein for some supreme Seiendes (Form, God, subject, matter).",
      zh: "整个西方形而上学陷入 Seinsvergessenheit（存在遗忘），正是因为反复把 Sein 混同于某种最高 Seiendes（理念、上帝、主体、物质）。",
      de: "Die Seinsvergessenheit besteht genau darin, dass die Metaphysik das Sein immer wieder mit einem ausgezeichneten Seienden verwechselt hat."
    }
  },
  {
    id: "q2", chapter: "ch1",
    q: { hu: "Mit jelent a Destruktion programja a Sein und Zeit Bevezetésében (§ 6)?", en: "What is the aim of Destruktion in the Introduction to Sein und Zeit (§ 6)?", zh: "《Sein und Zeit》导论（§ 6）中 Destruktion 的真正目标是？", de: "Worauf zielt die Destruktion der Ontologiegeschichte in Sein und Zeit (§ 6)?" },
    options: {
      hu: ["A klasszikus filozófia teljes elvetése és megsemmisítése.", "A megkövesedett ontológiai hagyomány fellazítása, hogy újra hozzáférjünk az eredeti léttapasztalatokhoz.", "A logika és a nyelvtan felszámolása.", "A természettudományok cáfolata."],
      en: ["Total annihilation and rejection of all classical philosophy.", "Loosening up the hardened ontological tradition to recover its original experiential roots.", "Abolishing grammar and formal logic.", "Refuting modern physics."],
      zh: ["彻底摧毁并抛弃全部古典哲学。", "松动僵化的存在论传统，重新敞开其源初的存在经验。", "废除逻辑与语法。", "推翻现代自然科学。"],
      de: ["Die völlige Vernichtung der klassischen Philosophie.", "Die Auflockerung der verhärteten Tradition, um ihre ursprünglichen Seinserfahrungen wieder freizulegen.", "Die Abschaffung der formalen Logik.", "Die Widerlegung der Naturwissenschaften."]
    },
    correct: 1,
    exp: {
      hu: "A Destruktion (Abbau = lebontás) pozitív célú: a hagyomány kérgét bontja le, nem magát a múltat semmisíti meg (innen ered később Derrida dekonstrukciója).",
      en: "Destruktion is positive recovery—loosening encrusted categories rather than nihilistic destruction (later inspiring Derrida's deconstruction).",
      zh: "Destruktion 具有积极的“解构/拆解”意义，旨在剥离僵化外壳而非虚无主义毁灭（后来启发了德里达的解构）。",
      de: "Destruktion meint positiven Abbau verkrusteter Begriffe, keine nihilistische Zerstörung (und inspirierte später Derridas Dekonstruktion)."
    }
  },
  {
    id: "q3", chapter: "ch1",
    q: { hu: "Miért a Dasein a Fundamentalontologie kitüntetett kiindulópontja?", en: "Why is Dasein the privileged starting point of Fundamentalontologie?", zh: "为什么 Dasein 是 Fundamentalontologie 的特权出发点？", de: "Warum ist das Dasein der ausgezeichnete Ausgangspunkt der Fundamentalontologie?" },
    options: {
      hu: ["Mert az ember biológiailag a legfejlettebb emlős.", "Mert a Dasein az egyetlen olyan Seiendes, amelynek saját létében maga e lét a tét, és amely eleve rendelkezik Seinsverständnis-szel.", "Mert Descartes cogito-ja biztos alapot nyújt hozzá.", "Mert Heidegger antropológiát akar írni ontológia helyett."],
      en: ["Because humans are biologically the most complex mammals.", "Because Dasein is the unique Seiendes for whom its own Being is an issue and which already possesses a pre-ontological Seinsverständnis.", "Because Descartes' cogito gives it mathematical certainty.", "Because Heidegger prefers anthropology over ontology."],
      zh: ["因为人类是生物学上最复杂的物种。", "因为 Dasein 是唯一“在其存在中以此存在本身为问题”且先天拥有 Seinsverständnis 的 Seiendes。", "因为笛卡尔的 cogito 提供了数学确定性。", "因为海德格尔想用人类学取代存在论。"],
      de: ["Weil der Mensch biologisch am weitesten entwickelt ist.", "Weil das Dasein jenes Seiende ist, dem es in seinem Sein um dieses Sein selbst geht und das immer schon über ein Seinsverständnis verfügt.", "Weil das cartesianische cogito eine sichere Basis bildet.", "Weil Heidegger Anthropologie statt Ontologie betreiben will."]
    },
    correct: 1,
    exp: {
      hu: "A Dasein ontikus kitüntetettsége abban áll, hogy ontológiailag létezik: csak ő tud kérdezni a Sein értelméről (§ 4).",
      en: "Dasein's ontic distinction is that it is ontological: it always already relates understandingly to its own Being (§ 4).",
      zh: "Dasein 在存在者层面（ontisch）的独特之处就在于它是存在论的（ontologisch）：唯独它能追问存在（§ 4）。",
      de: "Die ontische Auszeichnung des Daseins liegt darin, dass es ontologisch ist (§ 4)."
    }
  },
  {
    id: "q4", chapter: "ch2",
    q: { hu: "Mi a különbség az Existenzialien és a Kategorien között?", en: "What distinguishes Existenzialien from Kategorien?", zh: "Existenzialien 与 Kategorien 的根本区别是什么？", de: "Worin besteht der Unterschied zwischen Existenzialien und Kategorien?" },
    options: {
      hu: ["Az Existenzialien a Dasein létkarakterei, míg a Kategorien a nem-Dasein-szerű (Vorhandenheit) dolgok meghatározásai.", "Az Existenzialien erkölcsi parancsok, a Kategorien logikai szabályok.", "Nincs köztük különbség, csupán szinonimák.", "A Kategorien az érzelmekre, az Existenzialien az észre vonatkoznak."],
      en: ["Existenzialien characterize Dasein's mode of Being, whereas Kategorien apply to non-Dasein entities (Vorhandenheit).", "Existenzialien are moral commands; Kategorien are rules of grammar.", "They are synonyms.", "Kategorien describe emotions; Existenzialien describe logic."],
      zh: ["Existenzialien 刻画 Dasein 的存在方式，而 Kategorien 适用于非 Dasein 式的现成物（Vorhandenheit）。", "前者是道德律令，后者是语法规则。", "二者完全同义。", "后者描述情感，前者描述逻辑。"],
      de: ["Existenzialien bestimmen die Seinscharaktere des Daseins, Kategorien hingegen das nicht-daseinsmäßige (vorhandene) Seiende.", "Existenzialien sind Moralgebote, Kategorien Logikregeln.", "Sie sind bloße Synonyme.", "Kategorien betreffen Gefühle, Existenzialien den Verstand."]
    },
    correct: 0,
    exp: {
      hu: "A Dasein nem „dolog” (nem mi-ség, hanem ki-ség), ezért nem arisztotelészi vagy kanti Kategorien-ekkel, hanem Existenzialien-ekkel (In-der-Welt-sein, Befindlichkeit, Verstehen, Sorge) kell leírni (§ 9).",
      en: "Because Dasein is a 'who' rather than a 'what', it requires Existenzialien (In-der-Welt-sein, Sorge, Verstehen) instead of thing-categories (§ 9).",
      zh: "Dasein 是“谁”而非“什么”现成物体，因此不能套用传统 Kategorien，必须用 Existenzialien 来刻画（§ 9）。",
      de: "Da das Dasein ein „Wer“ und kein vorhandenes „Was“ ist, erschließen es Existenzialien statt Ding-Kategorien (§ 9)."
    }
  },
  {
    id: "q5", chapter: "ch2",
    q: { hu: "Hogyan találkozunk elsődlegesen a kalapáccsal a Sein und Zeit (§ 15) szerint?", en: "How do we primarily encounter a hammer according to Sein und Zeit (§ 15)?", zh: "根据《Sein und Zeit》（§ 15），我们最初是如何与锤子照面的？", de: "Wie begegnet uns der Hammer ursprünglich nach Sein und Zeit (§ 15)?" },
    options: {
      hu: ["Először megmérjük a tömegét és alakját (Vorhandenheit), majd kitaláljuk a használatát.", "Használat közben, átlátszó eszközként (Zeug) a Zuhandenheit móduszában, egy teljes Bewandtnisganzheit részeként.", "Tiszta belső mentális reprezentációként a tudatban.", "Esztétikai műtárgyként."],
      en: ["First by measuring its mass and shape (Vorhandenheit), then deducing its function.", "In active hammering as transparent Zeug in the mode of Zuhandenheit, embedded in a whole Bewandtnisganzheit.", "As a purely internal mental representation inside the skull.", "As an aesthetic art object."],
      zh: ["先测量它的重量与几何形状（Vorhandenheit），再推演出用途。", "在敲打使用中作为透明的 Zeug（用具）以 Zuhandenheit（上手性）方式照面，并嵌入整体 Bewandtnisganzheit。", "作为大脑内部的纯心理表象。", "作为纯粹审美艺术品。"],
      de: ["Indem wir erst Masse und Form messen (Vorhandenheit) und dann den Zweck ableiten.", "Im gebrauchenden Hämmern als unauffälliges Zeug im Modus der Zuhandenheit innerhalb einer Bewandtnisganzheit.", "Als rein mentale Repräsentation im Bewusstsein.", "Als ästhetisches Kunstobjekt."]
    },
    correct: 1,
    exp: {
      hu: "Ahogy Hubert Dreyfus kiemeli Rentsch kötetében: a gyakorlati bánásmód (Umsicht / Zuhandenheit) megelőzi a puszta elméleti bámulást (Vorhandenheit), amely csak a használat megakadása (törés) nyomán lép előtérbe!",
      en: "As Hubert Dreyfus emphasizes in Rentsch's commentary, skillful coping (Umsicht / Zuhandenheit) is primordial; detached theoretical staring (Vorhandenheit) emerges derivatively upon breakdown.",
      zh: "正如 Dreyfus 在 Rentsch 评注中所强调：实践操持（Umsicht / Zuhandenheit）是最源初的，抽离的理论静观（Vorhandenheit）只在工具故障时派生显现。",
      de: "Wie Hubert Dreyfus im Rentsch-Band zeigt, geht die umsichtige Zuhandenheit dem theoretischen Betrachten (Vorhandenheit) voraus; letzteres drängt sich erst bei Störungen auf."
    }
  },
  {
    id: "q6", chapter: "ch2",
    q: { hu: "Miért támadja Heidegger Descartes „res cogitans vs. res extensa” dualizmusát (§§ 19–21)?", en: "Why does Heidegger critique Descartes' 'res cogitans vs. res extensa' dualism (§§ 19–21)?", zh: "海德格尔为何批判笛卡尔的“res cogitans vs. res extensa”二元论（§§ 19–21）？", de: "Warum kritisiert Heidegger Descartes' Dualismus von res cogitans und res extensa (§§ 19–21)?" },
    options: {
      hu: ["Mert Descartes nem tudott eléggé matematikául.", "Mert Descartes egy „világtalan szubjektumot” állít szembe a puszta Vorhandenheit-ként felfogott tárgyakkal, átugorva az eredeti In-der-Welt-sein jelenségét.", "Mert Heidegger szerint a külvilág nem is létezik.", "Mert Descartes túl sok figyelmet fordított a költészetre."],
      en: ["Because Descartes lacked mathematical rigor.", "Because Descartes posits a 'worldless subject' staring at bare Vorhandenheit objects, skipping over primordial In-der-Welt-sein.", "Because Heidegger denies that an external world exists.", "Because Descartes relied too heavily on poetry."],
      zh: ["因为笛卡尔缺乏数学严谨性。", "因为笛卡尔假定了一个“无世界的主体”去面对纯 Vorhandenheit 客体，跳过了最源初的 In-der-Welt-sein。", "因为海德格尔否认外部世界存在。", "因为笛卡尔过度依赖诗歌。"],
      de: ["Weil Descartes mathematisch ungenau war.", "Weil Descartes ein „weltloses Subjekt“ bloß vorhandenen Objekten gegenüberstellt und das ursprüngliche In-der-Welt-sein überspringt.", "Weil Heidegger die Außenwelt leugnet.", "Weil Descartes sich zu sehr auf Dichtung stützte."]
    },
    correct: 1,
    exp: {
      hu: "Heidegger híres válasza Kant „a filozófia botránya” megjegyzésére (§ 43): nem az a botrány, hogy még nincs bizonyíték a külvilágra, hanem hogy egyáltalán még mindig keresnek ilyet, holott a Dasein eleve In-der-Welt-sein!",
      en: "In § 43 Heidegger reverses Kant: the 'scandal of philosophy' is not that proofs of the external world fail, but that such proofs are still demanded—for Dasein is always already In-der-Welt-sein.",
      zh: "第43节中海德格尔反驳康德：“哲学的丑闻”不是至今未能证明外部世界存在，而是人们居然还在寻求这种证明——因为 Dasein 本身始终就是 In-der-Welt-sein！",
      de: "In § 43 kehrt Heidegger Kant um: Der „Skandal der Philosophie“ ist nicht das Fehlen eines Außenweltbeweises, sondern dass ein solcher immer noch gesucht wird, obwohl Dasein je schon In-der-Welt-sein ist."
    }
  },
  {
    id: "q7", chapter: "ch3",
    q: { hu: "Mi az a das Man a Sein und Zeit (§ 27) elemzésében?", en: "What is das Man in Sein und Zeit (§ 27)?", zh: "《Sein und Zeit》（§ 27）中的 das Man（常人）是什么？", de: "Was ist das Man in Sein und Zeit (§ 27)?" },
    options: {
      hu: ["A gonosz politikai diktátorok csoportja.", "A mindennapi Alltäglichkeit névtelen, átlagos nyilvánossága („ahogy szokás”), amely leveszi a Dasein válláról a saját döntés terhét.", "A biológiai evolúció ösztöne.", "Egy ritka pszichiátriai betegség."],
      en: ["A group of evil political dictators.", "The anonymous, averaged publicness of everyday Alltäglichkeit ('what one does') that relieves Dasein of personal responsibility.", "A biological survival instinct.", "A rare psychiatric disorder."],
      zh: ["一群邪恶的政治独裁者。", "日常 Alltäglichkeit 中匿名、平均化的公共主体（“人们总是那样做”），卸除了 Dasein 自主决断的负担。", "一种生物学本能。", "一种罕见的精神疾病。"],
      de: ["Eine Gruppe politischer Diktatoren.", "Das anonyme, durchschnittliche Subjekt der Alltäglichkeit („wie man es eben macht“), das dem Dasein die eigene Entscheidung abnimmt.", "Ein biologischer Überlebensinstinkt.", "Eine seltene psychiatrische Störung."]
    },
    correct: 1,
    exp: {
      hu: "A das Man pozitív Existenzial (nélküle nem lenne közös nyelv, szokás, megértés), de egyben a konformista Uneigentlichkeit forrása is: „Mindenki a másik, és senki sem önmaga.”",
      en: "das Man is a constitutive Existenzial enabling shared norms and language, yet it also breeds conformist Uneigentlichkeit: 'Everyone is the other, and no one is himself.'",
      zh: "das Man 既是使共享规范与语言成为可能的结构性 Existenzial，也是滑向从众式 Uneigentlichkeit（非本真性）的温床。",
      de: "Das Man ist ein konstitutives Existenzial (Basis geteilter Normen), zugleich aber der Boden konformistischer Uneigentlichkeit."
    }
  },
  {
    id: "q8", chapter: "ch3",
    q: { hu: "Melyik hármas jellemzi a Verfallen (leereszkedés/beleveszés) mindennapi móduszát (§§ 35–37)?", en: "Which triad characterizes the everyday mode of Verfallen (§§ 35–37)?", zh: "哪一组三元结构刻画了日常 Verfallen（沉沦）的运作方式（§§ 35–37）？", de: "Welche Trias charakterisiert das alltägliche Verfallen (§§ 35–37)?" },
    options: {
      hu: ["Gerede, Neugier, Zweideutigkeit", "Zukunft, Gewesenheit, Gegenwart", "Erde, Himmel, Sterbliche", "Auffälligkeit, Aufdringlichkeit, Aufsässigkeit"],
      en: ["Gerede, Neugier, Zweideutigkeit", "Zukunft, Gewesenheit, Gegenwart", "Erde, Himmel, Sterbliche", "Auffälligkeit, Aufdringlichkeit, Aufsässigkeit"],
      zh: ["Gerede（闲言）、Neugier（好奇）、Zweideutigkeit（两可）", "Zukunft、Gewesenheit、Gegenwart", "Erde、Himmel、Sterbliche", "Auffälligkeit、Aufdringlichkeit、Aufsässigkeit"],
      de: ["Gerede, Neugier, Zweideutigkeit", "Zukunft, Gewesenheit, Gegenwart", "Erde, Himmel, Sterbliche", "Auffälligkeit, Aufdringlichkeit, Aufsässigkeit"]
    },
    correct: 0,
    exp: {
      hu: "A Gerede (fecsegés/továbbadás), a Neugier (nyughatatlan újdonsághajhászás) és a Zweideutigkeit (kétértelműség) jellemzi a világban való elmerülést — ontológiai szerkezetként, NEM morális bűnbeesésként!",
      en: "Gerede (idle talk), Neugier (restless novelty-seeking), and Zweideutigkeit (ambiguity) structure everyday absorption—as an ontological structure, NOT moral sin!",
      zh: "Gerede（闲言）、Neugier（猎奇）与 Zweideutigkeit（两可）构成日常沉沦结构——这是存在论结构，而非道德堕落！",
      de: "Gerede, Neugier und Zweideutigkeit prägen das Verfallen an die besorgte Welt — rein ontologisch, nicht als moralischer Sündenfall."
    }
  },
  {
    id: "q9", chapter: "ch4",
    q: { hu: "Mi a döntő különbség a Furcht és az Angst között (§ 40)?", en: "What is the decisive difference between Furcht and Angst (§ 40)?", zh: "Furcht（畏惧）与 Angst（焦虑/畏）的根本区别在于（§ 40）？", de: "Was unterscheidet Furcht grundlegend von Angst (§ 40)?" },
    options: {
      hu: ["A Furcht mindig egy meghatározott világon belüli dologra irányul; az Angst tárgya maga a puszta In-der-Welt-sein és a jelentésösszefüggések elsüllyedése (Unheimlichkeit).", "Az Angst gyengébb, a Furcht erősebb érzelem.", "A Furcht filozófiai, az Angst orvosi kategória.", "Nincs különbség, mindkettő halálfélelmet jelent."],
      en: ["Furcht always fears a specific intraworldly threat; Angst has no specific object—it confronts In-der-Welt-sein itself as all everyday meanings slip away (Unheimlichkeit).", "Angst is weaker than Furcht.", "Furcht is philosophical; Angst is purely medical.", "Both simply mean fear of dying."],
      zh: ["Furcht 总是指向某个具体的世内威胁；Angst 没有具体对象，它令日常意义整体滑落，使 Dasein 直面自身的 In-der-Welt-sein（Unheimlichkeit）。", "Angst 比 Furcht 程度更轻。", "前者是哲学概念，后者是医学概念。", "二者都只是怕死。"],
      de: ["Furcht bezieht sich stets auf ein bestimmtes innerweltliches Bedrohliches; das Wovor der Angst ist das In-der-Welt-sein selbst im Entgleiten aller Bewandtnis (Unheimlichkeit).", "Angst ist bloß schwächere Furcht.", "Furcht ist philosophisch, Angst rein medizinisch.", "Beide bedeuten einfach Todesfurcht."]
    },
    correct: 0,
    exp: {
      hu: "Az Angst kitépi a Dasein-t a das Man otthonosságából, feltárja az Unheimlichkeit-ot (nem-otthon-levést), és így megnyitja a szabadságot az Eigentlichkeit felé!",
      en: "Angst tears Dasein out of das Man's cozy familiarity, disclosing Unheimlichkeit (uncanniness/not-at-home) and freeing Dasein for Eigentlichkeit.",
      zh: "Angst 将 Dasein 从 das Man 的熟悉安逸中抽离，揭示 Unheimlichkeit（无家可归感），从而敞开通向 Eigentlichkeit（本真性）的自由。",
      de: "Die Angst holt das Dasein aus der Vertrautheit des Man zurück in die Unheimlichkeit und erschließt so die Möglichkeit der Eigentlichkeit."
    }
  },
  {
    id: "q10", chapter: "ch4",
    q: { hu: "Mit foglal össze a Sorge hármas szerkezete (§ 41)?", en: "What three structural moments are united in Sorge (§ 41)?", zh: "Sorge（操心）的三重结构统一了哪三个环节（§ 41）？", de: "Welche drei Strukturmomente vereint die Sorge (§ 41)?" },
    options: {
      hu: ["Ész, akarat, érzelem.", "Sich-vorweg-sein (Entwurf / Existenz), Schon-sein-in-der-Welt (Geworfenheit / Faktizität) és Sein-bei (Verfallen).", "Művészet, vallás, filozófia.", "Tézis, antitézis, szintézis."],
      en: ["Reason, will, and emotion.", "Sich-vorweg-sein (Entwurf / Existenz), Schon-sein-in-der-Welt (Geworfenheit / Faktizität), and Sein-bei (Verfallen).", "Art, religion, and philosophy.", "Thesis, antithesis, and synthesis."],
      zh: ["理性、意志与情感。", "先行于自身（Entwurf/Existenz）、已经在世（Geworfenheit/Faktizität）以及寓于世内存在者（Sein-bei/Verfallen）。", "艺术、宗教与哲学。", "正题、反题与合题。"],
      de: ["Verstand, Wille und Gefühl.", "Sich-vorweg-sein (Entwurf / Existenz), Schon-sein-in-der-Welt (Geworfenheit / Faktizität) und Sein-bei (Verfallen).", "Kunst, Religion und Philosophie.", "These, Antithese und Synthese."]
    },
    correct: 1,
    exp: {
      hu: "A Sorge nem „aggodalmaskodást” jelent, hanem a Dasein teljes ontológiai alapstruktúráját — amely már előrevetíti a Zeitlichkeit három ekstázisát (Zukunft, Gewesenheit, Gegenwart)!",
      en: "Sorge is not psychological worry, but the unified ontological structure of Dasein—already foreshadowing the three ecstases of Zeitlichkeit!",
      zh: "Sorge 并非日常“担忧”，而是 Dasein 整体的存在论结构——并已预先对应 Zeitlichkeit 的三大出神维度！",
      de: "Sorge meint keine psychische Bekümmernis, sondern das einheitliche Strukturganze des Daseins — als Vorstufe zur Zeitlichkeit."
    }
  },
  {
    id: "q11", chapter: "ch4",
    q: { hu: "Hogyan értelmezi újra Heidegger az igazságot a § 44-ben?", en: "How does Heidegger reinterpret truth in § 44?", zh: "海德格尔在第44节中如何重新诠释真理？", de: "Wie deutet Heidegger die Wahrheit in § 44 neu?" },
    options: {
      hu: ["Kizárólag logikai ellentmondásmentességként.", "Eredendően nem a kijelentés és tény megfelelése (adaequatio), hanem Alētheia = Unverborgenheit (felnyitottság / Erschlossenheit), amely a megfelelést egyáltalán lehetővé teszi.", "Társadalmi többségi konszenzusként.", "Matematikai bizonyíthatóságként."],
      en: ["Purely as formal logical consistency.", "Primordially not correspondence (adaequatio), but Alētheia = Unverborgenheit (unconcealment / Erschlossenheit), which makes propositional correspondence possible.", "As social majority consensus.", "As mathematical provability."],
      zh: ["仅仅是形式逻辑的无矛盾性。", "源初并非命题与事实的符合（adaequatio），而是 Alētheia = Unverborgenheit（去蔽/敞开，Erschlossenheit），正是它使符合真理成为可能。", "社会多数共识。", "数学可证性。"],
      de: ["Rein als logische Widerspruchsfreiheit.", "Ursprünglich nicht als Übereinstimmung (adaequatio), sondern als Alētheia = Unverborgenheit (Erschlossenheit), die jede Aussagewahrheit erst ermöglicht.", "Als gesellschaftlicher Mehrheitskonsens.", "Als mathematische Beweisbarkeit."]
    },
    correct: 1,
    exp: {
      hu: "Ahhoz, hogy egy állítás „megfeleljen” egy ténynek, magának a dolognak már meg kell mutatkoznia egy feltárt világban (Erschlossenheit / Lichtung) — ezért az Alētheia mélyebb, mint az adaequatio.",
      en: "Before any statement can 'correspond' to a fact, the entity must first show itself in an opened world (Erschlossenheit / Lichtung).",
      zh: "命题能够与事实“符合”之前，存在者必须先在被敞开的世界（Erschlossenheit / Lichtung）中显现出来。",
      de: "Damit eine Aussage mit einer Sache übereinstimmen kann, muss diese Sache zuvor im Modus der Unverborgenheit (Alētheia) entdeckt sein."
    }
  },
  {
    id: "q12", chapter: "ch5",
    q: { hu: "Melyik az az 5 egzisztenciális jegy, amellyel Heidegger a halált (Tod) jellemzi (§§ 50–53, vö. Hügli & Byung-Chul Han)?", en: "Which 5 existential characters define death (Tod) in §§ 50–53 (cf. Hügli & Byung-Chul Han)?", zh: "§§ 50–53（参见 Hügli 与韩炳哲评注）用哪五个生存论特征刻画死亡（Tod）？", de: "Welche 5 existenzialen Charaktere bestimmen den Tod in §§ 50–53 (vgl. Hügli & Byung-Chul Han)?" },
    options: {
      hu: ["Eigenste, unbezügliche, unüberholbare, gewisse és unbestimmte Möglichkeit.", "Kellemes, elkerülhető, kollektív, kiszámítható és biológiai esemény.", "Elméleti, empirikus, logikai, etikai és esztétikai fogalom.", "Múltbeli, jelenbeli, örök, végtelen és isteni állapot."],
      en: ["Eigenste (ownmost), unbezügliche (non-relational), unüberholbare (not-to-be-outstripped), gewisse (certain), and unbestimmte (indefinite) Möglichkeit.", "Pleasant, avoidable, collective, predictable, biological event.", "Theoretical, empirical, logical, ethical, aesthetic concept.", "Past, present, eternal, infinite, divine state."],
      zh: ["Eigenste（最本己的）、unbezügliche（无所关联的）、unüberholbare（不可逾越的）、gewisse（确知的）与 unbestimmte（不确定的）Möglichkeit。", "愉快、可避免、集体性、可预测的生理事件。", "理论、经验、逻辑、伦理、审美概念。", "过去、现在、永恒、无限、神圣的状态。"],
      de: ["Eigenste, unbezügliche, unüberholbare, gewisse und unbestimmte Möglichkeit.", "Angenehmes, vermeidbares, kollektives, berechenbares Ereignis.", "Theoretischer, empirischer, logischer, ethischer, ästhetischer Begriff.", "Vergangener, gegenwärtiger, ewiger, unendlicher Zustand."]
    },
    correct: 0,
    exp: {
      hu: "A halálban senki nem helyettesíthet (Unvertretbarkeit): a Vorlaufen (előrefutás a saját végességbe) nem morbid öngyilkossági vágy, hanem a saját, megismételhetetlen életkomolyság (Eigentlichkeit) felszabadítása.",
      en: "No one can die in my place (Unvertretbarkeit): Vorlaufen (anticipation) is not morbid fixation on dying, but the liberation of finite, irreplaceable Eigentlichkeit.",
      zh: "无人能替我死亡（Unvertretbarkeit）：Vorlaufen（先行向死）绝非病态轻生，而是从有限性中解放出不可替代的本真生活（Eigentlichkeit）。",
      de: "Niemand kann einem das eigene Sterben abnehmen (Unvertretbarkeit): Das Vorlaufen befreit aus der Zerstreuung des Man zur eigentlichen Existenz."
    }
  },
  {
    id: "q13", chapter: "ch5",
    q: { hu: "Mit mond a Ruf des Gewissens (§§ 54–58), és mit jelent az ontológiai Schuld?", en: "What does the Ruf des Gewissens say (§§ 54–58), and what is ontological Schuld?", zh: "Ruf des Gewissens（良知的呼唤，§§ 54–58）说了什么？存在论意义上的 Schuld（罪责）指什么？", de: "Was sagt der Ruf des Gewissens (§§ 54–58), und was meint ontologische Schuld?" },
    options: {
      hu: ["Konkrét törvényparagrafusokat sorol fel és erkölcsi bűnöket büntet.", "Csendben (Schweigen) visszahívja a Dasein-t a das Man-ból önmagához; a Schuld pedig a véges választás szükségszerű Nichtigkeit-e (minden választás más lehetőségek elvetése, és nem mi alapoztuk saját Geworfenheit-unkat).", "Külső isteni parancsot közvetít.", "A társadalmi elvárások betartására szólít fel."],
      en: ["It lists legal rules and punishes moral transgressions.", "In silence (Schweigen) it recalls Dasein from das Man to itself; Schuld is the structural Nichtigkeit of finitude (not being the ground of one's Geworfenheit, and every choice excluding other possibilities).", "It dictates external theological dogma.", "It commands conformity to public conventions."],
      zh: ["它列举具体法律条文并惩罚道德过失。", "它在沉默（Schweigen）中把 Dasein 从 das Man 召回自身；Schuld 是有限性的结构性 Nichtigkeit（我们并非自己 Geworfenheit 的根据，且每次选择必然排除其他可能）。", "它传达外在神学教条。", "它要求服从社会习俗。"],
      de: ["Er zählt konkrete Moralgesetze auf und straft Verfehlungen.", "Im Modus des Schweigens ruft er das Dasein aus dem Man zu sich selbst; Schuld meint die strukturelle Nichtigkeit endlicher Existenz (Grundsein einer Nichtigkeit).", "Er vermittelt äußere theologische Gebote.", "Er mahnt zur Anpassung an die Gesellschaft."]
    },
    correct: 1,
    exp: {
      hu: "Ahogy Andreas Luckner rámutat (Rentsch 8. fej.): a Ruf nem kész morális receptet ad, hanem az Entschlossenheit-ra (nyitott, felelős önválasztásra) hív.",
      en: "As Andreas Luckner explains (Rentsch Ch. 8), the silent Ruf gives no ready-made moral recipe—it summons Dasein to Entschlossenheit (resolute, responsible self-ownership).",
      zh: "正如 Andreas Luckner（Rentsch 第8章）所指出，沉默的 Ruf 不提供现成道德配方，而是呼唤 Dasein 进入 Entschlossenheit（决断）。",
      de: "Wie Andreas Luckner (Rentsch Kap. 8) zeigt, liefert der schweigende Ruf keine fertigen Moralrezepte, sondern ruft zur Entschlossenheit."
    }
  },
  {
    id: "q14", chapter: "ch6",
    q: { hu: "Melyik idő-ekstázis (Ekstase) élvez elsőbbséget az eredeti Zeitlichkeit-ban (§ 65)?", en: "Which temporal Ekstase has primacy in primordial Zeitlichkeit (§ 65)?", zh: "在源初的 Zeitlichkeit（时间性，§ 65）中，哪一个时间出神维度（Ekstase）居于优先地位？", de: "Welcher zeitlichen Ekstase kommt in der ursprünglichen Zeitlichkeit der Vorrang zu (§ 65)?" },
    options: {
      hu: ["A lezárt múlt (Vergangenheit).", "A jövő (Zukunft — a magához-érkező Entwurf), amely visszahozza a Gewesenheit-ot és megnyitja a hiteles jelent (Augenblick).", "Az egymás után pörgő órajelenek sora (Innerzeitigkeit).", "Az időtlen örökkévalóság (nunc stans)."],
      en: ["The closed past (Vergangenheit).", "The future (Zukunft — coming-toward-oneself in Entwurf), which retrieves Gewesenheit and discloses the authentic present (Augenblick).", "The uniform tick-tock of clock-nows (Innerzeitigkeit).", "Timeless eternity (nunc stans)."],
      zh: ["已完结的过去（Vergangenheit）。", "将来（Zukunft——在 Entwurf 中走向自身），它由此领回 Gewesenheit（曾在）并敞开本真当下（Augenblick）。", "均匀流逝的钟表现在序列（Innerzeitigkeit）。", "无时间的永恒（nunc stans）。"],
      de: ["Der abgeschlossenen Vergangenheit.", "Der Zukunft (dem Auf-sich-zukommen im Entwurf), aus der sich Gewesenheit erschließt und der eigentliche Augenblick entspringt.", "Der gleichförmigen Jetzt-Folge der Uhrzeit (Innerzeitigkeit).", "Der zeitlosen Ewigkeit (nunc stans)."]
    },
    correct: 1,
    exp: {
      hu: "A Zeitlichkeit nem „folyó”, amelyben úszunk, hanem a Dasein saját kinyíló horizontja: a Zukunft felől értelmezzük a Gewesenheit-ot és cselekszünk az Augenblick-ban!",
      en: "Zeitlichkeit is not a river we float inside, but Dasein's own ecstatic opening: from Zukunft we take up Gewesenheit and act in the Augenblick.",
      zh: "Zeitlichkeit 不是我们漂浮其中的河流，而是 Dasein 自身敞开的出神视域：从 Zukunft 领回 Gewesenheit 并在 Augenblick 中行动。",
      de: "Zeitlichkeit ist kein Behälter, sondern der ekstatische Horizont des Daseins: Aus der Zukunft erholt es die Gewesenheit im Augenblick."
    }
  },
  {
    id: "q15", chapter: "ch6",
    q: { hu: "Miért maradt a Sein und Zeit töredék (miért nem jelent meg az I. rész 3. szakasza, „Zeit und Sein”)?", en: "Why did Sein und Zeit remain a fragment (why was Part I Division 3, 'Zeit und Sein', withheld)?", zh: "为什么《Sein und Zeit》成为未竟残篇（第一部第三篇“Zeit und Sein”为何未能出版）？", de: "Warum blieb Sein und Zeit ein Fragment (warum unterblieb Abschnitt I.3 „Zeit und Sein“)? " },
    options: {
      hu: ["Mert Heidegger 1928-ban felhagyott a filozófiával.", "Mert a hagyományos metafizika és szubjektivitás nyelve csődöt mondott: a Dasein felőli transzcendentális út még túl szubjektumközpontúnak bizonyult a Sein megfordított gondolásához → ez vezetett a Kehre-hez.", "Mert a kiadó elvesztette a kéziratot.", "Mert Heidegger belátta, hogy a logikai pozitivizmusnak van igaza."],
      en: ["Because Heidegger retired from philosophy in 1928.", "Because the language of traditional metaphysics failed: the transcendental path starting from Dasein remained too subject-centered to think Being from Being itself → prompting the Kehre.", "Because the publisher lost the manuscript.", "Because Heidegger converted to logical positivism."],
      zh: ["因为海德格尔在1928年放弃了哲学。", "因为传统形而上学与主体性语言力所不逮：从 Dasein 出发的先验路径仍过于主体中心，无法反向从存在本身去思存在→由此引发了 Kehre（转向）。", "因为出版社弄丢了手稿。", "因为海德格尔改信了逻辑实证主义。"],
      de: ["Weil Heidegger 1928 die Philosophie aufgab.", "Weil die Sprache der Metaphysik versagte: Der transzendentale Ansatz beim Dasein blieb zu subjektzentriert, um das Sein selbst zu denken — was zur Kehre führte.", "Weil der Verlag das Manuskript verlor.", "Weil Heidegger zum logischen Positivismus übertrat."]
    },
    correct: 1,
    exp: {
      hu: "Ahogy Theodore Kisiel (Rentsch 12. fej.), Dieter Thomä (13. fej.) és a Humanizmus-levél (1946) mutatja: a Sein und Zeit „tanulságos kudarca” nyitotta meg a késői filozófia (Kehre, Ereignis, Sprache) útját.",
      en: "As Theodore Kisiel (Rentsch Ch. 12), Dieter Thomä (Ch. 13), and the 1946 Letter on Humanism confirm, this productive breakdown opened the path of the Kehre.",
      zh: "正如 Kisiel（Rentsch 第12章）、Thomä（第13章）与《关于人道主义的书信》（1946）所证实，这一“富有教益的失败”开启了 Kehre 之路。",
      de: "Wie Kisiel (Rentsch Kap. 12), Thomä (Kap. 13) und der Humanismusbrief (1946) zeigen, eröffnete dieses produktive Scheitern den Weg der Kehre."
    }
  },
  {
    id: "q16", chapter: "ch7",
    q: { hu: "Mi a Was heißt Denken? (1951–52) nyitó, provokatív alapmondata?", en: "What is the provocative opening thesis of Was heißt Denken? (1951–52)?", zh: "《Was heißt Denken?》（1951–52）开篇那句振聋发聩的核心命题是什么？", de: "Wie lautet der provokante Eröffnungssatz von Was heißt Denken? (1951/52)?" },
    options: {
      hu: ["„Gondolkodom, tehát vagyok.”", "„A legelgondolkodtatóbb elgondolkodtató korunkban az, hogy még nem gondolkodunk” (Das Bedenklichste in unserer bedenklichen Zeit ist, daß wir noch nicht denken).", "„A filozófia a tudományok szolgálóleánya.”", "„Minden gondolkodás puszta idegi számítás.”"],
      en: ["'I think, therefore I am.'", "'Most thought-provoking in our thought-provoking time is that we are still not thinking' (Das Bedenklichste in unserer bedenklichen Zeit ist, daß wir noch nicht denken).", "'Philosophy is the handmaid of empirical science.'", "'All thinking is neural computation.'"],
      zh: ["“我思故我在。”", "“在我们这个发人深思的时代里，最发人深思的莫过于我们尚未思想”（Das Bedenklichste in unserer bedenklichen Zeit ist, daß wir noch nicht denken）。", "“哲学是经验科学的婢女。”", "“一切思维都是神经计算。”"],
      de: ["„Ich denke, also bin ich.“", "„Das Bedenklichste in unserer bedenklichen Zeit ist, daß wir noch nicht denken.“", "„Die Philosophie ist Magd der Wissenschaft.“", "„Alles Denken ist neuronale Berechnung.“"]
    },
    correct: 1,
    exp: {
      hu: "Heidegger hozzáteszi: ennek oka nem puszta emberi lustaság, hanem az, hogy maga a megfontolandó visszahúzódik tőlünk (Entzug), és visszahúzódásával vonz (Zug) bennünket.",
      en: "Crucially, Heidegger adds this is not mere human neglect: what must be thought withdraws (Entzug), and in withdrawing draws us along (Zug).",
      zh: "海德格尔强调，这并非出于人类疏懒，而是最值得思的东西自身在退隐（Entzug），并在退隐中牵引（Zug）着我们。",
      de: "Dies liegt nicht an menschlicher Nachlässigkeit, sondern daran, dass das Zu-Denkende sich uns entzieht (Entzug) und uns im Entzug in seinen Zug zieht."
    }
  },
  {
    id: "q17", chapter: "ch7",
    q: { hu: "Hogyan értendő Heidegger híres mondata: „Die Wissenschaft denkt nicht” (A tudomány nem gondolkodik)?", en: "How should we understand Heidegger's famous claim 'Die Wissenschaft denkt nicht' (Science does not think)?", zh: "应如何准确理解海德格尔的名言“Die Wissenschaft denkt nicht”（科学不思）？", de: "Wie ist Heideggers berühmter Satz „Die Wissenschaft denkt nicht“ zu verstehen?" },
    options: {
      hu: ["A tudósok ostobák, a tudományt be kell tiltani.", "Nem lebecsülés: a tudományok ontikus területeken kutatnak (történelem, fizika, matematika), de saját területük lényegét (mi a fizika, mi a történelem?) tudományos módszerekkel nem tudják elgondolni — ehhez ugrás (Sprung) kell a gondolkodásba.", "A tudománynak nincs szüksége logikára.", "Csak a művészet képes tények megismerésére."],
      en: ["Scientists are foolish and science should be banned.", "Not disparagement: each science operates within a domain (history, physics, math) whose essence it cannot think by its own scientific methods—crossing into thinking requires a leap (Sprung).", "Science does not use logic.", "Only poetry can measure physical facts."],
      zh: ["科学家很愚蠢，应当废除科学。", "绝非贬低科学：各门科学在各自存在者领域（物理、历史、数学）卓有成效，但无法用科学方法本身去思其领域的本质——进入思想需要一次跳跃（Sprung）。", "科学不使用逻辑。", "只有诗歌能测量物理事实。"],
      de: ["Wissenschaftler seien dumm und Wissenschaft müsse abgeschafft werden.", "Keine Abwertung: Wissenschaften forschen ontisch in Bereichen, deren Wesen sie mit wissenschaftlichen Mitteln nicht denken können — ins Denken führt nur ein Sprung.", "Wissenschaft brauche keine Logik.", "Nur Dichtung könne Tatsachen erfassen."]
    },
    correct: 1,
    exp: {
      hu: "A tudományok „egyoldalúsága” éppen az erejük és biztonságuk alapja; a gondolkodás és a tudomány között azonban nincs fokozatos híd, csak Sprung (ugrás).",
      en: "The sciences' 'one-sidedness' is their strength and security; yet between science and thinking there is no smooth bridge, only a Sprung (leap).",
      zh: "科学的“单面性”恰恰是其强大与可靠之处；但在科学与思之间没有平滑桥梁，只有 Sprung（跳跃）。",
      de: "Die „Einseitigkeit“ der Wissenschaften sichert gerade ihre Stärke; zwischen Wissenschaft und Denken gibt es jedoch keine Brücke, nur den Sprung."
    }
  },
  {
    id: "q18", chapter: "ch7",
    q: { hu: "Mit tár fel Heidegger Nietzsche Rache (bosszú) fogalmának elemzésével a Was heißt Denken? I. részében?", en: "What does Heidegger uncover in Nietzsche's concept of Rache (revenge) in Was heißt Denken? Part I?", zh: "在《Was heißt Denken?》第一部分中，海德格尔借尼采的 Rache（复仇）概念揭示了什么？", de: "Was deckt Heidegger an Nietzsches Begriff der Rache in Was heißt Denken? Teil I auf?" },
    options: {
      hu: ["Csupán lélektani haragot a személyes ellenségek iránt.", "A Rache metafizikai lényege „az akarat ellenszenve az idővel és annak ’Volt’-jával szemben” (des Willens Widerwille gegen die Zeit und ihr ’Es war’) — ami a nyugati metafizika rejtett Sein und Zeit problémájára mutat!", "A gazdasági osztályharc törvényét.", "Az ókori görög jogrendszer eredetét."],
      en: ["Merely personal resentment toward enemies.", "Metaphysically, Rache is 'the will's revulsion against time and its It-was' (des Willens Widerwille gegen die Zeit und ihr 'Es war')—pointing to the unthought core of Western metaphysics: Sein und Zeit!", "A law of economic class struggle.", "The origin of Greek criminal courts."],
      zh: ["仅仅是对个人仇敌的心理怨恨。", "Rache 的形而上学本质是“意志对时间及其‘曾是’的反感”（des Willens Widerwille gegen die Zeit und ihr 'Es war'）——直指西方形而上学未思之核心：Sein und Zeit！", "经济阶级斗争规律。", "古希腊刑法起源。"],
      de: ["Bloßen psychologischen Groll gegen Feinde.", "Rache ist metaphysisch „des Willens Widerwille gegen die Zeit und ihr ‚Es war‘“ — und verweist damit auf das Ungedachte aller Metaphysik: Sein und Zeit!", "Ein Gesetz des Klassenkampfes.", "Den Ursprung griechischer Gerichte."]
    },
    correct: 1,
    exp: {
      hu: "Az akarat nem tud hátrafelé akarni, ezért gyűlöli az elmúlást; Nietzsche gyógyszere az ewige Wiederkehr des Gleichen (az azonos örök visszatérése), de Heidegger szerint ez is az Anwesenheit metafizikáján belül marad.",
      en: "The will cannot will backward and therefore resents transience; Nietzsche's remedy is ewige Wiederkehr des Gleichen, yet Heidegger shows this still stays inside the metaphysics of enduring presence (Anwesenheit).",
      zh: "意志无法向后意欲，因而憎恨流逝；尼采以 ewige Wiederkehr des Gleichen（相同者的永恒轮回）求解脱，但海德格尔指出其仍停留在恒常在场（Anwesenheit）形而上学内。",
      de: "Da der Wille nicht zurück wollen kann, hasst er das Vergehen; Nietzsches Heilmittel der ewigen Wiederkehr bleibt jedoch noch im Horizont der Anwesenheit."
    }
  },
  {
    id: "q19", chapter: "ch8",
    q: { hu: "A Was heißt Denken? II. részében melyik a kérdés 4 jelentése közül a legdöntőbb (rangban első)?", en: "In Was heißt Denken? Part II, which of the 4 meanings of the question is decisive (first in rank)?", zh: "在《Was heißt Denken?》第二部分中，这一问题的四种含义里哪一种是最具决定性的？", de: "Welche der vier Bedeutungen von „Was heißt Denken?“ steht in Teil II an erster Stelle?" },
    options: {
      hu: ["Mit jelent a „gondolkodás” szó a szótárban?", "Mit tanít a hagyományos Logik?", "Mi az, ami gondolkodásra hív / szólít / utasít bennünket (was uns in das Denken heißt / ruft)?", "Hogyan működik az Elektronengehirn?"],
      en: ["What does the word 'thinking' mean in a dictionary?", "What has traditional Logik taught about thinking?", "What is it that calls upon / invites / directs us into thinking (was uns in das Denken heißt)?", "How does an Elektronengehirn (computer) compute?"],
      zh: ["词典里“思想”一词是什么意思？", "传统 Logik 如何定义思维？", "究竟是什么召唤、委派我们进入思想（was uns in das Denken heißt）？", "电子大脑（Elektronengehirn）如何运算？"],
      de: ["Was das Wort „Denken“ im Lexikon bedeutet.", "Was die überlieferte Logik über das Denken lehrt.", "Was es ist, das uns in das Denken heißt (ruft, weist, anvertraut).", "Wie ein Elektronengehirn rechnet."]
    },
    correct: 2,
    exp: {
      hu: "A heißen ősi jelentése: hívni, útba igazítani, megőrzésre rábízni. A 4. kérdés fordítja meg a perspektívát: nem mi birtokoljuk a gondolkodást, hanem maga a Sein (és a Zwiefalt) szólít bennünket!",
      en: "Old heißen means 'to call, invite, entrust into safekeeping'. The 4th sense reverses perspective: we do not master thinking—Sein itself calls us into thought!",
      zh: "heißen 的古义是“召唤、指引、托付守护”。第四问彻底反转视角：不是我们主宰思想，而是 Sein 本身召唤我们进入思想！",
      de: "Das alte „heißen“ bedeutet rufen, weisen, in die Hut bergen: Nicht wir verfügen über das Denken, sondern das Sein selbst heißt uns denken."
    }
  },
  {
    id: "q20", chapter: "ch8",
    q: { hu: "Mely három német szó mély rokonságát tárja fel Heidegger a Gedanc (óangol thanc) elemzésében?", en: "Which three German words does Heidegger link through the ancient root Gedanc (Old English thanc)?", zh: "海德格尔通过古词根 Gedanc（古英语 thanc）揭示了哪三个德语词的深层血缘？", de: "Welche drei deutschen Wörter verbindet Heidegger über das altdeutsche Wort Gedanc?" },
    options: {
      hu: ["Macht, Technik, Kapital", "Denken, Gedächtnis (Andacht / Andenken), Danken", "Subjekt, Objekt, Prädikat", "Raum, Zeit, Kausalität"],
      en: ["Macht, Technik, Kapital", "Denken, Gedächtnis (Andacht / Andenken), Danken", "Subjekt, Objekt, Prädikat", "Raum, Zeit, Kausalität"],
      zh: ["Macht、Technik、Kapital", "Denken（思）、Gedächtnis（忆/虔诚聚集）、Danken（谢）", "Subjekt、Objekt、Prädikat", "Raum、Zeit、Kausalität"],
      de: ["Macht, Technik, Kapital", "Denken, Gedächtnis (Andacht / Andenken), Danken", "Subjekt, Objekt, Prädikat", "Raum, Zeit, Kausalität"]
    },
    correct: 1,
    exp: {
      hu: "„Denken ist Danken” (a gondolkodás köszönetmondás): a Gedächtnis nem puszta adattároló, hanem az összegyűjtött, odaadó megőrzés (Andacht) azért, ami nekünk megadatott.",
      en: "'Denken ist Danken': Gedächtnis is not a mechanical memory-bank, but heart-felt gathering and devotion (Andacht) giving thanks for what has been bestowed on us.",
      zh: "“Denken ist Danken”（思即感恩）：Gedächtnis 不是机械硬盘，而是全心聚集与虔敬守护（Andacht），感恩赐予我们的一切。",
      de: "„Denken ist Danken“: Gedächtnis ist kein bloßer Speicher, sondern gesammelte Andacht und Dank für die uns verliehene Mitgift."
    }
  },
  {
    id: "q21", chapter: "ch8",
    q: { hu: "Mit nevez a késői Heidegger Ge-stell-nek a Die Frage nach der Technik (1953) című művében?", en: "What does the later Heidegger call Ge-stell in Die Frage nach der Technik (1953)?", zh: "后期海德格尔在《Die Frage nach der Technik》（1953）中把什么称为 Ge-stell（座架）？", de: "Was nennt der späte Heidegger in „Die Frage nach der Technik“ (1953) das Ge-stell?" },
    options: {
      hu: ["Az egyes gyári gépeket és számítógépeket.", "A modern technika nem-technikai lényegét: azt a felkérdező (Herausfordern) létfeltárási módot, amely a természetet és végül az embert is puszta nyersanyag-készletté (Bestand) fokozza le.", "A középkori kézműves szerszámokat.", "A könyvespolcok szerkezetét."],
      en: ["Individual factory machines and computers.", "The non-technological essence of modern technology: a challenging-forth (Herausfordern) mode of revealing that reduces nature—and ultimately humans—to mere standing-reserve (Bestand).", "Medieval artisan hand-tools.", "The frame of a bookshelf."],
      zh: ["具体的工厂机器与计算机硬件。", "现代技术的非技术本质：一种逼迫式的（Herausfordern）解蔽方式，把自然乃至人类自身都降格为待调度的持存物/资源（Bestand）。", "中世纪手工业工具。", "书架的物理框架。"],
      de: ["Einzelne Maschinen und Computer.", "Das selbst nicht technische Wesen der modernen Technik: jenes herausfordernde Entbergen, das Natur und schließlich den Menschen zum bloßen Bestand reduziert.", "Mittelalterliches Handwerkszeug.", "Ein bloßes Bücherregal."]
    },
    correct: 1,
    exp: {
      hu: "A technika lényege semmi technikai! A Ge-stell veszélye, hogy kiszorít minden más feltárási módot (pl. művészet, Gelassenheit) — ám Hölderlinnel: „Wo aber Gefahr ist, wächst das Rettende auch.”",
      en: "The essence of technology is nothing technological! Ge-stell threatens to crowd out every other mode of revealing—yet with Hölderlin: 'Where danger is, grows the saving power also.'",
      zh: "技术的本质绝非技术性的！Ge-stell 的最高危险在于排挤一切其他解蔽方式，但如荷尔德林所言：“哪里有危险，哪里也生救渡。”",
      de: "Das Wesen der Technik ist nichts Technisches! Das Ge-stell droht jedes andere Entbergen zu verdrängen — doch mit Hölderlin: „Wo aber Gefahr ist, wächst das Rettende auch.“"
    }
  },
  {
    id: "q22", chapter: "ch8",
    q: { hu: "Mit jelent a híres mondat a Brief über den Humanismus-ból (1946): „Die Sprache ist das Haus des Seins”?", en: "What does the famous line from Brief über den Humanismus (1946)—'Die Sprache ist das Haus des Seins'—mean?", zh: "《Brief über den Humanismus》（1946）中名言“Die Sprache ist das Haus des Seins”（语言是存在之家）意味着什么？", de: "Was bedeutet der berühmte Satz aus dem Humanismusbrief (1946): „Die Sprache ist das Haus des Seins“?" },
    options: {
      hu: ["A nyelv csupán az ember által kitalált kommunikációs eszköz (információcsere).", "Nem az ember birtokolja a nyelvet eszközként, hanem a nyelvben tárul fel egyáltalán a világ (Lichtung); az ember nem a létező ura, hanem der Hirt des Seins (a lét pásztora).", "Csak a német és görög nyelv létezik.", "A költőknek építészetet kell tanulniuk."],
      en: ["Language is merely a humanly invented tool for transmitting data.", "Humans do not merely wield language as an instrument; language is the clearing (Lichtung) wherein world opens up—man is not lord of beings, but der Hirt des Seins (shepherd of Being).", "Only German and Greek are real languages.", "Poets should study architecture."],
      zh: ["语言只是人类发明的信息传递工具。", "并非人把语言当工具掌控，而是语言敞开世界（Lichtung）；人不是存在者的主人，而是存在的看护者（der Hirt des Seins）。", "只有德语和希腊语算语言。", "诗人应该去学建筑学。"],
      de: ["Sprache sei bloß ein vom Menschen erfundenes Kommunikationsmittel.", "Der Mensch verfügt nicht bloß über Sprache; in ihr lichtet sich Welt überhaupt — der Mensch ist nicht Herr des Seienden, sondern der Hirt des Seins.", "Nur Deutsch und Griechisch seien echte Sprachen.", "Dichter sollten Architektur studieren."]
    },
    correct: 1,
    exp: {
      hu: "A Kehre lényege: a Sein und Zeit-beli „akaratlagosabb” Dasein-perspektíva átadja helyét a figyelő, befogadó odafigyelésnek (Hören, Gelassenheit, Hirt des Seins).",
      en: "This captures the heart of the Kehre: moving from Dasein's projection toward receptive listening (Hören, Gelassenheit, Hirt des Seins).",
      zh: "这正浓缩了 Kehre 的精髓：从《Sein und Zeit》偏向 Dasein 筹划的视角，转向倾听与泰然任之（Hören, Gelassenheit, Hirt des Seins）。",
      de: "Darin zeigt sich der Kern der Kehre: weg vom subjekthaften Entwurf hin zum hörenden Vernehmen (Gelassenheit, Hirt des Seins)."
    }
  },
  {
    id: "q23", chapter: "ch9",
    q: { hu: "Hogyan hatott Heidegger a 20. század végének mesterséges intelligencia (AI) vitáira Hubert Dreyfus révén?", en: "How did Heidegger influence late-20th/21st-century AI debates via Hubert Dreyfus?", zh: "海德格尔如何通过 Hubert Dreyfus 深刻影响了当代人工智能（AI）哲学争论？", de: "Wie wirkte Heidegger über Hubert Dreyfus auf die KI-Debatte?" },
    options: {
      hu: ["Heidegger találta fel a neurális hálózatokat.", "Dreyfus a Zuhandenheit és In-der-Welt-sein elemzésére építve bírálta a szimbolikus („GOFAI”) kognitivizmust: az emberi intelligencia nem kontextusmentes szabály-listák (Vorhandenheit) futtatása, hanem testi-gyakorlati világban-levés.", "Dreyfus szerint Heidegger támogatta a teljes gépesítést.", "Semmilyen hatása nem volt a kognitív tudományra."],
      en: ["Heidegger invented artificial neural networks.", "Drawing on Zuhandenheit and In-der-Welt-sein, Dreyfus critiqued symbolic GOFAI cognitivism: human intelligence is embodied, context-rich coping—not executing context-free Vorhandenheit rules.", "Dreyfus argued Heidegger endorsed total automation.", "Heidegger had zero impact on cognitive science."],
      zh: ["海德格尔发明了神经网络。", "Dreyfus 依据 Zuhandenheit 与 In-der-Welt-sein 批判符号主义 AI（GOFAI）的认知主义前提：人类智能是具身、情境化的实践操持，而非脱离语境的 Vorhandenheit 规则计算。", "Dreyfus 认为海德格尔支持彻底机器化。", "海德格尔对认知科学毫无影响。"],
      de: ["Heidegger erfand neuronale Netze.", "Auf Basis von Zuhandenheit und In-der-Welt-sein kritisierte Dreyfus den symbolischen Kognitivismus (GOFAI): Menschliche Intelligenz ist leiblich-situierte Praxis, keine kontextfreie Regelberechnung.", "Dreyfus sah Heidegger als Befürworter totaler Automatisierung.", "Er hatte keinerlei Einfluss auf die Kognitionswissenschaft."]
    },
    correct: 1,
    exp: {
      hu: "Lásd Hubert Dreyfus 4. fejezetét Rentsch kötetében (Heideggers Kritik des Kognitivismus): ez a mai napig az embodied cognition és az AI-filozófia egyik alappillére!",
      en: "See Hubert Dreyfus's Chapter 4 in Rentsch's volume ('Heideggers Kritik des Kognitivismus')—a foundational pillar of embodied cognition and philosophy of AI today.",
      zh: "参见 Rentsch 评注第4章 Dreyfus 专文（《海德格尔对认知主义的批判》），至今仍是具身认知与 AI 哲学的基石。",
      de: "Siehe Hubert Dreyfus' Kapitel 4 im Rentsch-Band („Heideggers Kritik des Kognitivismus“) — bis heute ein Grundpfeiler der Embodied-Cognition- und KI-Debatte."
    }
  },
  {
    id: "q24", chapter: "ch9",
    q: { hu: "Mi George Steiner (és a modern kutatás) őszinte mérlege Heidegger 1933–34-es náci rektorátusáról és háború utáni hallgatásáról?", en: "What is George Steiner's (and modern scholarship's) honest assessment of Heidegger's 1933–34 Nazi rectorship and post-1945 silence?", zh: "George Steiner 与当代学界对海德格尔 1933–34 年纳粹校长任职及战后沉默作何诚实评估？", de: "Wie fällt George Steiners (und die moderne) Bilanz zu Heideggers Rektorat 1933/34 und seinem Schweigen nach 1945 aus?" },
    options: {
      hu: ["Soha nem volt köze a nemzetiszocializmushoz.", "Sem tisztára mosni, sem a teljes filozófiáját egyszerűen „náci propagandaként” eldobni nem lehet: 1933–34-es szerepvállalása és a holokausztról való makacs hallgatása súlyos morális és gondolkodói folt, amely kritikus olvasásra kötelez, miközben a Sein und Zeit és a késői ontológia filozófiai mélysége megkerülhetetlen marad.", "A Sein und Zeit-ot 1935-ben írta náci megrendelésre.", "Steiner szerint a politika egyáltalán nem számít a filozófusoknál."],
      en: ["He never had any connection to National Socialism.", "Neither whitewashing nor dismissing his entire oeuvre as mere Nazi propaganda works: his 1933–34 complicity and stubborn post-1945 silence on the Holocaust remain a grave moral and intellectual stain demanding critical vigilance alongside full engagement with his philosophy.", "He wrote Sein und Zeit in 1935 on Nazi orders.", "Steiner argues politics never matters for philosophers."],
      zh: ["他与纳粹毫无瓜葛。", "既不能为其洗白，也不能将全部哲学简单斥为纳粹宣传：1933–34年的政治共谋及战后对大屠杀的顽固沉默是沉重的道德与思想污点，要求我们以清醒批判的眼光研读其不可绕过的哲学遗产。", "《Sein und Zeit》是1935年奉纳粹之命写成的。", "Steiner 认为政治立场对哲学家无关紧要。"],
      de: ["Er hatte keinerlei Verbindung zum Nationalsozialismus.", "Weder Beschönigung noch pauschale Verwerfung taugt: Das Engagement 1933/34 und das beharrliche Schweigen über die Shoah bleiben ein schwerer moralischer und denkerischer Makel, der kritische Wachsamkeit verlangt, ohne die philosophische Tiefe seines Werks zu tilgen.", "Sein und Zeit wurde 1935 im Auftrag der NSDAP verfasst.", "Politik sei laut Steiner für Philosophen völlig irrelevant."]
    },
    correct: 1,
    exp: {
      hu: "Steiner hangsúlyozza: éppen Paul Celan, Hannah Arendt és Emmanuel Lévinas példája mutatja, milyen megrendítő feszültségben áll Heidegger nagysága és politikai vaksága.",
      en: "Steiner highlights Paul Celan, Hannah Arendt, and Emmanuel Levinas to show the tragic tension between Heidegger's philosophical stature and his political blindness.",
      zh: "Steiner 借保罗·策兰、汉娜·阿伦特与列维纳斯的遭遇指出海德格尔哲学深度与政治盲目之间令人痛心的张力。",
      de: "Steiner zeigt an Paul Celan, Hannah Arendt und Emmanuel Lévinas die erschütternde Spannung zwischen Heideggers denkerischem Rang und politischer Verblendung."
    }
  }
];
