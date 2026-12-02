window.HEIDEGGER = window.HEIDEGGER || { chapters: [], simulators: {}, glossary: [], theses: [], critiques: [], thinkers: [], quizzes: [], parts: [], sources: [] };

window.HEIDEGGER.chapters.push(
  // =========================================================================
  // CHAPTER 0: OVERVIEW, ESSENCE & HOW TO READ HEIDEGGER
  // =========================================================================
  {
    id: "ch0", num: "00", part: "p1", tagColor: "",
    sourceBadge: { hu: "Nagy Kép • Steiner I. fej. & 4 Forrásmű", en: "Big Picture • Steiner Ch. I & 4 Source Books", zh: "全局导览 • Steiner 第一章与四部原典", de: "Gesamtschau • Steiner Kap. I & 4 Quellenwerke" },
    shortTitle: { hu: "0. A Lényeg: Mi a Seinsfrage?", en: "0. Essence: What Is the Seinsfrage?", zh: "0. 核心本质：何为 Seinsfrage？", de: "0. Der Kern: Was ist die Seinsfrage?" },
    title: {
      hu: "0. fejezet — A Lényeg egy Pillantásra: Miért forradalmi Heidegger?",
      en: "Chapter 0 — The Essence at a Glance: Why Martin Heidegger Changed Philosophy",
      zh: "第 0 章 — 一览核心本质：为何马丁·海德格尔彻底改变了现代哲学？",
      de: "Kapitel 0 — Der Kern auf einen Blick: Warum Martin Heidegger die Philosophie umwälzte"
    },
    lead: {
      hu: "Ha csak egy dolgot értesz meg Heideggerből, ez legyen az: 2500 éve azt vizsgáljuk, milyen dolgok vannak (Seiendes), de elfelejtettük megkérdezni, mit jelent maga a „van” (Sein) — és hogyan nyílik ki számunkra egyáltalán egy értelmes világ.",
      en: "If you grasp just one thing about Heidegger, make it this: for 2,500 years philosophy catalogued particular entities (Seiendes), while forgetting to ask what 'to be' itself (Sein) means—and how a meaningful world opens up for us at all.",
      zh: "如果说理解海德格尔只需先抓住一根总纲，那就是：西方哲学两千五百年来一直在盘点“有哪些具体事物”（Seiendes），却遗忘了追问“存在本身”（Sein）意味着什么，以及一个有意义的世界究竟如何向我们敞开。",
      de: "Wenn man nur einen Grundgedanken Heideggers versteht, dann diesen: Seit 2500 Jahren fragt die Metaphysik nach einzelnen Dingen (Seiendes), vergisst dabei aber die Frage nach dem Sein selbst — und danach, wie sich uns überhaupt eine sinnvolle Welt erschließt."
    },
    sections: [
      {
        id: "ch0-s1", num: "0.1",
        title: {
          hu: "Az Egyetlen Nagy Kérdés: Seinsfrage & Ontologische Differenz",
          en: "The One Great Question: Seinsfrage & Ontologische Differenz",
          zh: "唯一贯穿终身的大问题：Seinsfrage 与 Ontologische Differenz",
          de: "Die eine große Frage: Seinsfrage & Ontologische Differenz"
        },
        blocks: [
          {
            type: "quote",
            text: {
              hu: "Warum ist überhaupt Seiendes und nicht vielmehr Nichts? (Miért van egyáltalán létező, és miért nem inkább a semmi?)",
              en: "Warum ist überhaupt Seiendes und nicht vielmehr Nichts? (Why are there beings at all instead of nothing?)",
              zh: "Warum ist überhaupt Seiendes und nicht vielmehr Nichts?（究竟为什么存在者存在，而无反倒不存在？）",
              de: "Warum ist überhaupt Seiendes und nicht vielmehr Nichts?"
            },
            author: {
              hu: "Martin Heidegger: Einführung in die Metaphysik (1935) / vö. George Steiner, I. fejezet",
              en: "Martin Heidegger, Einführung in die Metaphysik (1935) / cf. George Steiner, Ch. I",
              zh: "马丁·海德格尔《形而上学导论》(1935) / 参见 George Steiner 第一章",
              de: "Martin Heidegger: Einführung in die Metaphysik (1935) / vgl. George Steiner, Kap. I"
            }
          },
          {
            type: "callout", variant: "beginner",
            content: {
              hu: "Képzelj el egy színházi színpadot! A tudományok és a hétköznapi gondolkodás a színpadon lévő színészeket és kellékeket vizsgálják (<span class=\"de-term\">Seiendes</span>: atomok, sejtek, csillagok, gazdaság, székek). Heidegger viszont megkérdezi: <strong>mi maga a megvilágított színpad-tér (<span class=\"de-term\">Lichtung</span>), amelyben egyáltalán megjelenhet bármilyen színész?</strong> Ezt a nem-dologi feltárulást nevezi <span class=\"de-term\">Sein</span>-nek. A kettő megkülönböztetése az <span class=\"de-term\">ontologische Differenz</span>!",
              en: "Imagine a theater stage. Everyday life and empirical sciences study the actors and props on stage (<span class=\"de-term\">Seiendes</span>: atoms, cells, stars, markets, chairs). Heidegger asks instead: <strong>what is the open, cleared lighting-space (<span class=\"de-term\">Lichtung</span>) that lets any actor appear at all?</strong> That non-object disclosure is <span class=\"de-term\">Sein</span>. Distinguishing the two is the <span class=\"de-term\">ontologische Differenz</span>!",
              zh: "想象一座剧院舞台：日常生活与经验科学研究的是舞台上的演员与道具（<span class=\"de-term\">Seiendes</span>：原子、细胞、星辰、市场、椅子）。海德格尔却反问：<strong>那个让一切演员得以出场的敞开光亮空间（<span class=\"de-term\">Lichtung</span>）本身是什么？</strong>这种非对象性的敞开事件就是 <span class=\"de-term\">Sein</span>。区分二者，就是 <span class=\"de-term\">ontologische Differenz</span>！",
              de: "Stell dir eine Theaterbühne vor: Wissenschaften und Alltag untersuchen Schauspieler und Requisiten (<span class=\"de-term\">Seiendes</span>: Atome, Zellen, Sterne, Dinge). Heidegger fragt dagegen: <strong>Was ist die gelichtete Bühne selbst (<span class=\"de-term\">Lichtung</span>), auf der überhaupt etwas erscheinen kann?</strong> Diese Unterscheidung ist die <span class=\"de-term\">ontologische Differenz</span>!"
            }
          },
          {
            type: "html",
            content: {
              hu: "<p>George Steiner monográfiája ragyogóan foglalja össze, miért okozott Heidegger földrengést a 20. századi gondolkodásban. A nyugati filozófia Platón óta <span class=\"de-term\">Seinsvergessenheit</span>-ban (a lét feledésében) él: valahányszor a <span class=\"de-term\">Sein</span>-re kérdezett, válaszul mindig egy kiemelt <span class=\"de-term\">Seiendes</span>-t nevezett meg (Platónnál az örök <em>Idea</em>, a középkorban Isten mint <em>summum ens</em>, Descartes-nál a gondolkodó szubjektum, a 19. században az anyag vagy Nietzsche <span class=\"de-term\">Wille zur Macht</span>-ja). Mivel a <span class=\"de-term\">Sein</span>-t minden korszak „időtlen, kész jelenlétként” (<span class=\"de-term\">Anwesenheit</span> / <span class=\"de-term\">Vorhandenheit</span>) gondolta el, <strong>kimaradt belőle az idő, a végesség és a gyakorlati élet!</strong></p><p><strong>Heidegger egész életművének két nagy felvonása:</strong></p><ul><li><strong>1. Korai korszak — <span class=\"de-term\">Sein und Zeit</span> (1927):</strong> A <span class=\"de-term\">Seinsfrage</span> felgöngyölítése az ember (<span class=\"de-term\">Dasein</span>) mindennapi világban-létéből (<span class=\"de-term\">In-der-Welt-sein</span>), halandóságából (<span class=\"de-term\">Sein-zum-Tode</span>) és időbeliségéből (<span class=\"de-term\">Zeitlichkeit</span>) kiindulva.</li><li><strong>2. A <span class=\"de-term\">Kehre</span> (fordulat) utáni késői korszak — <span class=\"de-term\">Was heißt Denken?</span> (1951–52), művészet és technika:</strong> A perspektíva megfordul — már nem a <span class=\"de-term\">Dasein</span> tervezi meg a világot, hanem a <span class=\"de-term\">Sein</span> történeti történéséből (<span class=\"de-term\">Ereignis</span>), a nyelvből (<span class=\"de-term\">Haus des Seins</span>), a költészetből (Hölderlin) és a technika lényegéből (<span class=\"de-term\">Ge-stell</span>) kiindulva figyelünk (<span class=\"de-term\">Denken ist Danken</span>, <span class=\"de-term\">Gelassenheit</span>).</li></ul>",
              en: "<p>George Steiner's monograph illuminates why Heidegger shook 20th-century thought to its foundations. Since Plato, Western philosophy has lived in <span class=\"de-term\">Seinsvergessenheit</span>: whenever it asked about <span class=\"de-term\">Sein</span>, it answered by naming some privileged <span class=\"de-term\">Seiendes</span> (Plato's timeless <em>Idea</em>, medieval God as <em>summum ens</em>, Descartes' thinking subject, physical matter, or Nietzsche's <span class=\"de-term\">Wille zur Macht</span>). Because every epoch equated Being with timeless, static presence (<span class=\"de-term\">Anwesenheit</span> / <span class=\"de-term\">Vorhandenheit</span>), <strong>time, finitude, and lived practice were pushed aside.</strong></p><p><strong>The two great acts of Heidegger's life work:</strong></p><ul><li><strong>Act 1 — <span class=\"de-term\">Sein und Zeit</span> (1927):</strong> Reawakening the <span class=\"de-term\">Seinsfrage</span> through the human being (<span class=\"de-term\">Dasein</span>), practical <span class=\"de-term\">In-der-Welt-sein</span>, mortality (<span class=\"de-term\">Sein-zum-Tode</span>), and ecstatic <span class=\"de-term\">Zeitlichkeit</span>.</li><li><strong>Act 2 — After the <span class=\"de-term\">Kehre</span> (<span class=\"de-term\">Was heißt Denken?</span>, art &amp; technology):</strong> Reversing the angle—thinking from Being's historical unfolding (<span class=\"de-term\">Ereignis</span>), language (<span class=\"de-term\">Haus des Seins</span>), modern technology (<span class=\"de-term\">Ge-stell</span>), and receptive gratitude (<span class=\"de-term\">Denken ist Danken</span>, <span class=\"de-term\">Gelassenheit</span>).</li></ul>",
              zh: "<p>George Steiner 的导论精辟地揭示了海德格尔震撼20世纪思想界的原因：自柏拉图以来，西方哲学一直陷于 <span class=\"de-term\">Seinsvergessenheit</span>（存在遗忘）——每当追问 <span class=\"de-term\">Sein</span> 时，它总拿某个最高 <span class=\"de-term\">Seiendes</span> 来作答（柏拉图的永恒理念、中世纪的上帝、笛卡尔的思维主体、物质原子或尼采的 <span class=\"de-term\">Wille zur Macht</span>）。由于所有时代都将存在等同于无时间的恒常在场（<span class=\"de-term\">Anwesenheit</span> / <span class=\"de-term\">Vorhandenheit</span>），<strong>时间、有限性与日常实践生活都被排挤到了边缘。</strong></p><p><strong>海德格尔一生思想的两大篇章：</strong></p><ul><li><strong>第一幕 — <span class=\"de-term\">Sein und Zeit</span>（1927）：</strong>从人（<span class=\"de-term\">Dasein</span>）的实践在世（<span class=\"de-term\">In-der-Welt-sein</span>）、向死而在（<span class=\"de-term\">Sein-zum-Tode</span>）与出神时间性（<span class=\"de-term\">Zeitlichkeit</span>）出发重提 <span class=\"de-term\">Seinsfrage</span>。</li><li><strong>第二幕 — <span class=\"de-term\">Kehre</span> 之后（<span class=\"de-term\">Was heißt Denken?</span>、艺术与技术）：</strong>反转视角——从存在的历史发生（<span class=\"de-term\">Ereignis</span>）、语言（<span class=\"de-term\">Haus des Seins</span>）、现代技术本质（<span class=\"de-term\">Ge-stell</span>）出发，以感恩之思（<span class=\"de-term\">Denken ist Danken</span>）与泰然任之（<span class=\"de-term\">Gelassenheit</span>）倾听存在。</li></ul>",
              de: "<p>George Steiners Monographie zeigt eindringlich, warum Heidegger die Philosophie des 20. Jahrhunderts erschütterte: Seit Platon lebt die abendländische Metaphysik in der <span class=\"de-term\">Seinsvergessenheit</span>, indem sie das <span class=\"de-term\">Sein</span> stets mit einem ausgezeichneten <span class=\"de-term\">Seienden</span> verwechselt (Idee, <em>summum ens</em>, Subjekt, Materie, <span class=\"de-term\">Wille zur Macht</span>) und es als zeitlose <span class=\"de-term\">Anwesenheit</span> (<span class=\"de-term\">Vorhandenheit</span>) denkt.</p><p><strong>Die zwei großen Akte seines Denkwegs:</strong></p><ul><li><strong>1. Frühwerk — <span class=\"de-term\">Sein und Zeit</span> (1927):</strong> Wiedererweckung der <span class=\"de-term\">Seinsfrage</span> über das <span class=\"de-term\">Dasein</span>, <span class=\"de-term\">In-der-Welt-sein</span>, <span class=\"de-term\">Sein-zum-Tode</span> und ekstatische <span class=\"de-term\">Zeitlichkeit</span>.</li><li><strong>2. Nach der <span class=\"de-term\">Kehre</span> — <span class=\"de-term\">Was heißt Denken?</span>, Kunst &amp; Technik:</strong> Perspektivenwechsel vom <span class=\"de-term\">Ereignis</span> des Seins, der Sprache (<span class=\"de-term\">Haus des Seins</span>) und dem <span class=\"de-term\">Ge-stell</span> her hin zu <span class=\"de-term\">Denken ist Danken</span> und <span class=\"de-term\">Gelassenheit</span>.</li></ul>"
            }
          },
          { type: "simulator", simId: "ontologicalDiffLab" }
        ]
      },
      {
        id: "ch0-s2", num: "0.2",
        title: {
          hu: "Miért kell a szakkifejezéseket németül megtartani? (Steiner nyelvi kulcsa)",
          en: "Why Keep Heidegger's Technical Terms in German? (Steiner's Reading Key)",
          zh: "为何必须保留德语原版术语？（Steiner 的阅读密钥）",
          de: "Warum originale deutsche Fachterminologie? (Steiners Leseschlüssel)"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>George Steiner a könyve elején rámutat: Heidegger németje szándékosan <strong>„lassító és torlaszoló”</strong> nyelv. Ha a <span class=\"de-term\">Dasein</span>-t egyszerűen „létezésnek”, a <span class=\"de-term\">Sorge</span>-t „aggódásnak”, a <span class=\"de-term\">Vorhandenheit</span>-ot pedig „tárgyiságnak” fordítjuk, az agyunk azonnal visszacsúszik a régi hétköznapi vagy karteziánus jelentésekbe! Ezzel szemben a német szóelemek magukban hordozzák a filozófiai felfedezést:</p>",
              en: "<p>George Steiner observes that Heidegger's German is a deliberate <strong>'blockading/delaying'</strong> idiom. Translating <span class=\"de-term\">Dasein</span> as 'existence' or <span class=\"de-term\">Sorge</span> as 'worry' drags our minds right back into Cartesian habits. Keeping the German terms lets their inner word-architecture speak directly:</p>",
              zh: "<p>George Steiner 精辟指出：海德格尔的德语刻意构造了一种<strong>“阻滞与减速”</strong>的语言。如果把 <span class=\"de-term\">Dasein</span> 随便译作“存在”、把 <span class=\"de-term\">Sorge</span> 译作“发愁”，我们的大脑就会瞬间滑回日常或笛卡尔旧习。保留德语原词，词根本身就能直接说话：</p>",
              de: "<p>George Steiner betont, dass Heideggers Sprache bewusst <strong>verzögert und blockiert</strong>, um gewohnte Denkmuster aufzubrechen. Die deutsche Wortbildung trägt den philosophischen Gedanken unmittelbar in sich:</p>"
            }
          },
          {
            type: "table",
            headers: {
              hu: ["Német szakkifejezés", "Szó szerinti belső szerkezet", "Miért megtévesztő a hétköznapi fordítás?"],
              en: ["German Technical Term", "Literal Inner Architecture", "Why Casual Translation Misleads"],
              zh: ["德语核心术语", "字面构词结构", "为何随意意译会产生误导？"],
              de: ["Deutscher Fachbegriff", "Wortstruktur / Etymologie", "Wovor die Terminologie schützt"]
            },
            rows: {
              hu: [
                ["<span class=\"de-term\">Dasein</span>", "Da + Sein („Ott-lét” / a lét nyitott helye)", "Nem „biológiai ember” és nem „zárt tudat”."],
                ["<span class=\"de-term\">Zuhandenheit</span> vs. <span class=\"de-term\">Vorhandenheit</span>", "zu-Hand (kéznél) vs. vor-Hand (szem előtt)", "Két gyökeresen eltérő létmód: használat vs. elméleti bámulás."],
                ["<span class=\"de-term\">Ent-schlossenheit</span>", "ent-schlossen (fel-nyitott, nem lezárt)", "Nem makacs akaratosság, hanem tiszta nyitottság!"],
                ["<span class=\"de-term\">Ge-stell</span>", "be-stellen / her-stellen / ver-stellen összegyűjtése", "Nem „állvány/gép”, hanem a modern technika lényege!"],
                ["<span class=\"de-term\">Denken — Gedächtnis — Danken</span>", "Mindhárom az ófelnémet <em>Gedanc</em> gyökből ered", "Elvész a mély kapcsolat gondolkodás, emlékezés és hála között!"]
              ],
              en: [
                ["<span class=\"de-term\">Dasein</span>", "Da + Sein ('There-being' / open clearing)", "Neither 'biological human' nor 'encapsulated ego'."],
                ["<span class=\"de-term\">Zuhandenheit</span> vs. <span class=\"de-term\">Vorhandenheit</span>", "zu-Hand (ready-to-hand) vs. vor-Hand (before-hand)", "Contrasts active practical coping with detached staring."],
                ["<span class=\"de-term\">Ent-schlossenheit</span>", "un-closedness (highest Erschlossenheit)", "Not stubborn willpower, but lucid openness to the situation!"],
                ["<span class=\"de-term\">Ge-stell</span>", "gathering of stellen (order, challenge, set up)", "Not a physical rack, but the enframing essence of technology!"],
                ["<span class=\"de-term\">Denken — Gedächtnis — Danken</span>", "All stem from Old German <em>Gedanc</em> (thanc)", "Translation breaks the kinship of thought, memory, and thanks!"]
              ],
              zh: [
                ["<span class=\"de-term\">Dasein</span>", "Da + Sein（“此在”/存在敞开之“此”）", "既非生物学人类，也非封闭的笛卡尔意识。"],
                ["<span class=\"de-term\">Zuhandenheit</span> vs. <span class=\"de-term\">Vorhandenheit</span>", "zu-Hand（上手）vs. vor-Hand（现成在手）", "区分实践操持与抽离静观这两种根本不同的存在方式。"],
                ["<span class=\"de-term\">Ent-schlossenheit</span>", "ent-schlossen（解开封闭的澄明敞开）", "不是固执蛮干，而是对处境的清醒敞开！"],
                ["<span class=\"de-term\">Ge-stell</span>", "汇聚 stellen（订造、逼迫、摆置）", "不是物理架子，而是现代技术的强制解蔽本质！"],
                ["<span class=\"de-term\">Denken — Gedächtnis — Danken</span>", "三者同源于古高地德语 <em>Gedanc</em>", "翻译会斩断“思—忆—感恩”之间原本一体相连的词源血脉！"]
              ],
              de: [
                ["<span class=\"de-term\">Dasein</span>", "Da + Sein (das offene „Da“ der Lichtung)", "Weder bloßer Organismus noch weltloses Bewusstsein."],
                ["<span class=\"de-term\">Zuhandenheit</span> vs. <span class=\"de-term\">Vorhandenheit</span>", "zu-Hand (Gebrauch) vs. vor-Hand (bloßes Ding)", "Trennt praktisches Besorgen scharf von theoretischem Starren."],
                ["<span class=\"de-term\">Ent-schlossenheit</span>", "ent-schlossen (höchste Erschlossenheit)", "Kein starrer Eigensinn, sondern wache Situations-Offenheit."],
                ["<span class=\"de-term\">Ge-stell</span>", "Versammlung des Stellens (bestellen, herausfordern)", "Kein bloßes Gestell, sondern das Wesen der modernen Technik."],
                ["<span class=\"de-term\">Denken — Gedächtnis — Danken</span>", "Gemeinsame Wurzel im altdeutschen <em>Gedanc</em>", "Zeigt unmittelbar, dass Denken sammelnde Andacht und Dank ist."]
              ]
            }
          }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 1: SEIN UND ZEIT INTRODUCTION (§§ 1–8)
  // =========================================================================
  {
    id: "ch1", num: "I.", part: "p1", tagColor: "amber",
    sourceBadge: { hu: "Sein und Zeit §§ 1–8 • Jean Grondin (Rentsch 1. fej.) & Steiner I", en: "Sein und Zeit §§ 1–8 • Jean Grondin (Rentsch Ch. 1) & Steiner I", zh: "《Sein und Zeit》§§ 1–8 • Jean Grondin（Rentsch 第1章）与 Steiner", de: "Sein und Zeit §§ 1–8 • Jean Grondin (Rentsch Kap. 1) & Steiner I" },
    shortTitle: { hu: "I. Bevezetés (§§ 1–8): Destruktion", en: "I. Intro (§§ 1–8): Destruktion", zh: "I. 导论（§§ 1–8）：Destruktion", de: "I. Einleitung (§§ 1–8): Destruktion" },
    title: {
      hu: "I. fejezet — A Seinsfrage Újraélesztése, Fundamentalontologie és Destruktion (§§ 1–8)",
      en: "Chapter I — Reawakening the Seinsfrage, Fundamentalontologie & Destruktion (§§ 1–8)",
      zh: "第一章 — 重提 Seinsfrage、Fundamentalontologie 与 Destruktion（§§ 1–8）",
      de: "Kapitel I — Wiedererweckung der Seinsfrage, Fundamentalontologie & Destruktion (§§ 1–8)"
    },
    lead: {
      hu: "Miért állítja a Sein und Zeit első oldala, hogy a lét kérdése ma feledésbe merült? A 3 dogmatikus előítélet lebontása, a fenomenológiai-hermeneutikai módszer (§ 7) és a hatalmas, csupán „két hatodában” megvalósult terv (§ 8).",
      en: "Why does page 1 of Sein und Zeit declare the question of Being forgotten? Dismantling the 3 dogmatic prejudices, Heidegger's hermeneutic phenomenology (§ 7), and the ambitious plan of which only 'two sixths' appeared (§ 8).",
      zh: "为何《Sein und Zeit》开篇第一页就宣告存在之问已被遗忘？破除三大教条偏见、诠释学现象学方法（§ 7），以及最终只完成“六分之二”的宏伟蓝图（§ 8）。",
      de: "Warum erklärt Seite 1 von Sein und Zeit die Seinsfrage für vergessen? Abbau der drei Vorurteile, phänomenologisch-hermeneutische Methode (§ 7) und der Gesamtplan, von dem nur „zwei Sechstel“ erschienen (§ 8)."
    },
    sections: [
      {
        id: "ch1-s1", num: "§§ 1–4",
        title: {
          hu: "A 3 Előítélet a Sein-ről & A Dasein kitüntetettsége",
          en: "The 3 Prejudices About Sein & the Privilege of Dasein",
          zh: "关于 Sein 的三大偏见与 Dasein 的优先地位",
          de: "Die 3 Vorurteile über das Sein & der Vorrang des Daseins"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <span class=\"de-term\">Sein und Zeit</span> (1927) Platón <em>Szophistész</em>-éből vett mottóval indul („nyilvánvalóan régóta tudjátok, mit értetek azon, amikor azt mondjátok: <em>létező</em> — mi azt hittük, értjük, de most zavarba jöttünk”). Heidegger szerint három dogmatikus előítélet altatta el a <span class=\"de-term\">Seinsfrage</span>-t (§ 1):</p><ol><li><strong>„A <span class=\"de-term\">Sein</span> a legáltalánosabb fogalom”</strong> — de épp ezért nem a legvilágosabb, hanem a legrejtélyesebb!</li><li><strong>„A <span class=\"de-term\">Sein</span> definiálhatatlan”</strong> (mert nincs nála magasabb nemfogalom) — ebből nem az következik, hogy fölösleges kérdezni rá, hanem az, hogy a <span class=\"de-term\">Sein</span> nem egy <span class=\"de-term\">Seiendes</span>!</li><li><strong>„A <span class=\"de-term\">Sein</span> magától értetődő”</strong> („az ég kék”, „vidám vagyok”) — ez csak azt bizonyítja, hogy <em>már mindig élünk valamilyen homályos <span class=\"de-term\">Seinsverständnis</span>-ben</em>, anélkül hogy átlátnánk!</li></ol><p><strong>Hol kezdjük a vizsgálatot (§§ 3–4)?</strong> Egyetlen különleges létezőnél: a <span class=\"de-term\">Dasein</span>-nál! A <span class=\"de-term\">Dasein</span> ontikus (<span class=\"de-term\">ontisch</span>) sajátossága, hogy eleve ontológiailag (<span class=\"de-term\">ontologisch</span>) létezik: saját létében maga e lét a tétje, és eleve érti valahogyan a létet. Ezért minden más tudomány alapja a <span class=\"de-term\">Fundamentalontologie</span>, amelyet a <span class=\"de-term\">Dasein</span> egzisztenciális analitikájában kell megkeresni.</p>",
              en: "<p><span class=\"de-term\">Sein und Zeit</span> (1927) opens with Plato's <em>Sophist</em> ('For manifestly you have long been aware of what you mean when you use the expression <em>being</em>; we, however, who used to think we understood it, have now become perplexed'). Three dogmatic prejudices lulled the <span class=\"de-term\">Seinsfrage</span> to sleep (§ 1):</p><ol><li><strong>'<span class=\"de-term\">Sein</span> is the most universal concept'</strong>—yet universality makes it the darkest, not the clearest concept.</li><li><strong>'<span class=\"de-term\">Sein</span> is indefinable'</strong> (no higher genus)—which proves not that the question is pointless, but that <span class=\"de-term\">Sein</span> is not a <span class=\"de-term\">Seiendes</span>!</li><li><strong>'<span class=\"de-term\">Sein</span> is self-evident'</strong> ('the sky is blue')—proving only that we already dwell in an unexamined <span class=\"de-term\">Seinsverständnis</span>.</li></ol><p><strong>Where must inquiry begin (§§ 3–4)?</strong> With <span class=\"de-term\">Dasein</span>—the unique entity whose <span class=\"de-term\">ontisch</span> distinction is that it is <span class=\"de-term\">ontologisch</span>: in its Being, that very Being is an issue for it. Thus <span class=\"de-term\">Fundamentalontologie</span> begins with an existential analytic of <span class=\"de-term\">Dasein</span>.</p>",
              zh: "<p>《<span class=\"de-term\">Sein und Zeit</span>》（1927）开篇援引柏拉图《智者篇》：“当你们使用‘存在’一词时，显然早已熟悉它的含义；我们过去也自以为懂了，如今却陷入困惑。”海德格尔指出三大偏见催眠了 <span class=\"de-term\">Seinsfrage</span>（§ 1）：</p><ol><li><strong>“<span class=\"de-term\">Sein</span> 是最普遍的概念”</strong>——恰恰因此它最晦暗而非最清晰！</li><li><strong>“<span class=\"de-term\">Sein</span> 不可定义”</strong>（没有更高的属概念）——这恰恰证明 <span class=\"de-term\">Sein</span> 不是某个 <span class=\"de-term\">Seiendes</span>！</li><li><strong>“<span class=\"de-term\">Sein</span> 不言自明”</strong>（“天是蓝的”）——这只能说明我们早已身处未经省察的 <span class=\"de-term\">Seinsverständnis</span> 之中！</li></ol><p><strong>从何处着手（§§ 3–4）？</strong>从 <span class=\"de-term\">Dasein</span> 出发！它的存在者层面（<span class=\"de-term\">ontisch</span>）特权正在于它是存在论的（<span class=\"de-term\">ontologisch</span>）：在其存在中，存在本身就是它的问题。因此 <span class=\"de-term\">Fundamentalontologie</span> 必须从对 <span class=\"de-term\">Dasein</span> 的生存论分析启程。</p>",
              de: "<p><span class=\"de-term\">Sein und Zeit</span> (1927) beginnt mit Platons <em>Sophistes</em> und räumt in § 1 drei Vorurteile aus: (1) <span class=\"de-term\">Sein</span> sei der allgemeinste, (2) ein undefinierbarer und (3) ein selbstverständlicher Begriff. Gerade unsere alltägliche Selbstverständlichkeit beweist, dass wir je schon in einem unaufgeklärten <span class=\"de-term\">Seinsverständnis</span> leben.</p><p><strong>Ausgangspunkt (§§ 3–4):</strong> Das <span class=\"de-term\">Dasein</span> ist ontisch dadurch ausgezeichnet, dass es ontologisch ist — ihm geht es in seinem Sein um dieses Sein selbst. Deshalb muss die <span class=\"de-term\">Fundamentalontologie</span> in der existenzialen Analytik des Daseins gesucht werden.</p>"
            }
          }
        ]
      },
      {
        id: "ch1-s2", num: "§§ 6–8",
        title: {
          hu: "Destruktion, Hermeneutikai Fenomenológia & A „Két Hatod” Terve",
          en: "Destruktion, Hermeneutic Phenomenology & the 'Two Sixths' Blueprint",
          zh: "Destruktion、诠释学现象学与“六分之二”蓝图",
          de: "Destruktion, Hermeneutische Phänomenologie & die „zwei Sechstel“"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p><strong>1. <span class=\"de-term\">Destruktion</span> (§ 6):</strong> A hagyomány elrejti saját eredetét, és készen kapott szakkifejezéseket ad a kezünkbe. A <span class=\"de-term\">Destruktion</span> pozitív „lebontás”: visszakérdez Kant, Descartes és Arisztotelész mögé, hogy újra lássuk, hogyan függ össze a <span class=\"de-term\">Sein</span> az idővel!</p><p><strong>2. Fenomenológia (§ 7):</strong> Husserl jelszava — <em>„Zu den Sachen selbst!”</em> (Vissza magukhoz a dolgokhoz!) — új értelmet nyer. A görög <em>phainomenon</em> (ami önmagából megmutatkozik) és <em>logos</em> (láttatni hagyás) egysége azt jelenti: <em>„Das was sich zeigt, so wie es sich von ihm selbst her zeigt, von ihm selbst her sehen lassen.”</em> Mivel azonban a <span class=\"de-term\">Sein</span> többnyire elrejtve marad a mindennapiság alatt, a fenomenológiának szükségképpen <strong>hermeneutikának</strong> (értelmező kibontásnak) kell lennie!</p><p><strong>3. Jean Grondin kulcsmegjegyzése (Rentsch 1. fej., § 8):</strong> A tervezett mű 2 részből és 6 szakaszból állt volna (I. rész: 1. Dasein-analitika, 2. Dasein és Zeitlichkeit, 3. <em>Zeit und Sein</em>; II. rész: Kant, Descartes és Arisztotelész <span class=\"de-term\">Destruktion</span>-ja). Ebből 1927-ben csak az <strong>első két hatod</strong> (I.1 és I.2) jelent meg — mégis ez a „tanulságos töredék” átírta a világtörténelmet!</p>",
              en: "<p><strong>1. <span class=\"de-term\">Destruktion</span> (§ 6):</strong> Tradition covers over its own birth, handing down fossilized concepts. <span class=\"de-term\">Destruktion</span> is positive dismantling—digging back through Kant, Descartes, and Aristotle to uncover how <span class=\"de-term\">Sein</span> was silently interpreted through time.</p><p><strong>2. Phenomenology (§ 7):</strong> Husserl's slogan <em>'To the things themselves!'</em> is transformed via Greek <em>phainomenon</em> (that which shows itself) and <em>logos</em> (letting be seen): 'to let that which shows itself be seen from itself in the very way it shows itself from itself.' Because <span class=\"de-term\">Sein</span> is usually hidden beneath everyday habits, phenomenology must be <strong>hermeneutic</strong> (interpretive).</p><p><strong>3. Jean Grondin's key point (Rentsch Ch. 1, § 8):</strong> The planned treatise had 2 Parts and 6 Divisions—only <strong>two sixths</strong> (Part I, Div. 1 &amp; 2) were ever published, yet this 'instructive torso' reshaped all modern thought!</p>",
              zh: "<p><strong>1. <span class=\"de-term\">Destruktion</span>（§ 6）：</strong>传统会遮蔽自己的源头。Destruktion 是积极的批判性拆解——穿透康德、笛卡尔与亚里士多德的僵化概念，重新发现存在与时间的隐秘联系。</p><p><strong>2. 诠释学现象学（§ 7）：</strong>胡塞尔“回到实事本身”的口号借希腊词 <em>phainomenon</em>（自行显现者）与 <em>logos</em>（让人看见）获得新生：让显现者如其从自身显现的那样被看见。由于存在在日常中往往处于遮蔽状态，现象学必然是<strong>诠释学（Hermeneutik）</strong>！</p><p><strong>3. Jean Grondin 的敏锐提醒（Rentsch 第1章，§ 8）：</strong>全书原计划两部六篇，1927年只出版了前两篇——仅仅<strong>六分之二</strong>，却已成为震撼世界的哲学丰碑！</p>",
              de: "<p><strong>1. <span class=\"de-term\">Destruktion</span> (§ 6):</strong> Positiver Abbau verdeckender Traditionen (Kant, Descartes, Aristoteles), um den ursprünglichen Zeithorizont des Seins freizulegen.</p><p><strong>2. Phänomenologie als Hermeneutik (§ 7):</strong> „Das was sich zeigt, so wie es sich von ihm selbst her zeigt, von ihm selbst her sehen lassen.“ Da das Sein zunächst meist verdeckt bleibt, wird Phänomenologie notwendig zur Hermeneutik des Daseins.</p><p><strong>3. Jean Grondins Hinweis (Rentsch Kap. 1, § 8):</strong> Vom geplanten Gesamtwerk (2 Teile, 6 Abschnitte) liegen nur „zwei Sechstel“ vor — ein lehrreicher Torso von Weltrang.</p>"
            }
          }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: DASEIN, IN-DER-WELT-SEIN & ZUHANDENHEIT VS VORHANDENHEIT
  // =========================================================================
  {
    id: "ch2", num: "II.", part: "p2", tagColor: "emerald",
    sourceBadge: { hu: "Sein und Zeit §§ 9–24 • Volpi, Pocai & Hubert Dreyfus (Rentsch 2–4. fej.)", en: "Sein und Zeit §§ 9–24 • Volpi, Pocai & Hubert Dreyfus (Rentsch Ch. 2–4)", zh: "《Sein und Zeit》§§ 9–24 • Volpi、Pocai 与 Dreyfus（Rentsch 第2–4章）", de: "Sein und Zeit §§ 9–24 • Volpi, Pocai & Hubert Dreyfus (Rentsch Kap. 2–4)" },
    shortTitle: { hu: "II. Dasein, Welt & Zuhandenheit", en: "II. Dasein, World & Zuhandenheit", zh: "II. Dasein、世界与 Zuhandenheit", de: "II. Dasein, Welt & Zuhandenheit" },
    title: {
      hu: "II. fejezet — Dasein, In-der-Welt-sein és a Kalapács-forradalom: Zuhandenheit vs. Vorhandenheit (§§ 9–24)",
      en: "Chapter II — Dasein, In-der-Welt-sein & the Hammer Revolution: Zuhandenheit vs. Vorhandenheit (§§ 9–24)",
      zh: "第二章 — Dasein、In-der-Welt-sein 与锤子革命：Zuhandenheit vs. Vorhandenheit（§§ 9–24）",
      de: "Kapitel II — Dasein, In-der-Welt-sein & die Hammer-Analyse: Zuhandenheit vs. Vorhandenheit (§§ 9–24)"
    },
    lead: {
      hu: "Heidegger talán legzseniálisabb felismerése: nem gondolkodó fejek vagyunk, akik tárgyakra bámulnak (Descartes), hanem cselekvő-használó lények egy jelentéshálózatban. A kalapács eltörése tárja fel, mi a „világ”!",
      en: "Arguably Heidegger's most famous breakthrough: we are not detached minds staring at objects (Descartes), but skillful actors immersed in a web of significance. When a hammer breaks, the whole 'world' lights up!",
      zh: "海德格尔最具颠覆性的洞见之一：我们绝非端坐颅内静观客体的笛卡尔式大脑，而是投身于意义网络中的实践行动者——当锤子突然断裂时，“世界性”本身骤然亮起！",
      de: "Wohl Heideggers berühmtester Durchbruch: Wir sind keine isolierten Köpfe vor Objekten (Descartes), sondern handelnd in ein Bedeutsamkeitsnetz verstrickt. Erst beim Bruch des Hammers leuchtet die Weltlichkeit der Welt auf!"
    },
    sections: [
      {
        id: "ch2-s1", num: "§§ 9–13",
        title: {
          hu: "Existenzialien, Jemeinigkeit & Franco Volpi: a Dasein mint Praxis",
          en: "Existenzialien, Jemeinigkeit & Franco Volpi: Dasein as Praxis",
          zh: "Existenzialien、Jemeinigkeit 与 Volpi：作为 Praxis 的 Dasein",
          de: "Existenzialien, Jemeinigkeit & Franco Volpi: Dasein als Praxis"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A § 9 két híres tétellel indítja a <span class=\"de-term\">Dasein</span> elemzését: (1) <em>„Das ‚Wesen‘ des Daseins liegt in seiner Existenz”</em> — az embernek nincs előre legyártott, kész „lényege”, mint egy kőnek vagy asztalnak; az vagyunk, amivé lehetőségeink vállalásában válunk! (2) <span class=\"de-term\">Jemeinigkeit</span> — e lét mindenkor az enyém. Ezért a <span class=\"de-term\">Dasein</span>-t nem a dolgok kategóriái (<span class=\"de-term\">Kategorien</span>), hanem létstruktúrái (<span class=\"de-term\">Existenzialien</span>) írják le.</p><p><strong>Franco Volpi zseniális kulcsa (Rentsch 2. fej.):</strong> Heidegger itt Arisztotelész <em>Nikomakhoszi etikájának</em> gyakorlati fogalmait — a <em>praxis</em>-t és a <em>phronēsis</em>-t — ontologizálja! A klasszikus filozófia a passzív szemlélést (<em>theōria</em>) tette elsődlegessé; Heidegger megfordítja a rangsort: az elméleti megismerés csak az <span class=\"de-term\">In-der-Welt-sein</span> egyik <strong>származékos módusza</strong> (§ 13)!</p>",
              en: "<p>Section 9 launches the analytic of <span class=\"de-term\">Dasein</span> with two famous claims: (1) <em>'The essence of Dasein lies in its existence'</em>—unlike a stone or chair, we have no fixed pre-made blueprint; we are our possibilities. (2) <span class=\"de-term\">Jemeinigkeit</span>—this Being is in each case mine. Hence <span class=\"de-term\">Dasein</span> is analyzed via <span class=\"de-term\">Existenzialien</span>, never thing-<span class=\"de-term\">Kategorien</span>.</p><p><strong>Franco Volpi's breakthrough reading (Rentsch Ch. 2):</strong> Heidegger ontologizes Aristotle's <em>praxis</em> and <em>phronēsis</em> from the <em>Nicomachean Ethics</em>! Where tradition crowned detached <em>theōria</em>, Heidegger proves theoretical knowing is only a <strong>derivative mode</strong> of practical <span class=\"de-term\">In-der-Welt-sein</span> (§ 13).</p>",
              zh: "<p>第9节以两大命题开启对 <span class=\"de-term\">Dasein</span> 的分析：（1）<em>“此在的‘本质’在于它的生存”</em>——人不像石头或椅子拥有现成固定本质，我们就是自己不断筹划的可能性；（2）<span class=\"de-term\">Jemeinigkeit</span>（向来属我性）。因此必须用 <span class=\"de-term\">Existenzialien</span> 而非现成物的 <span class=\"de-term\">Kategorien</span> 刻画此在。</p><p><strong>Franco Volpi 的精妙洞见（Rentsch 第2章）：</strong>海德格尔实质上将亚里士多德《尼各马可伦理学》的实践（<em>praxis</em>）与明智（<em>phronēsis</em>）存在论化了！传统哲学推崇静观理论（<em>theōria</em>），海德格尔彻底倒转：理论认识只是实践性 <span class=\"de-term\">In-der-Welt-sein</span> 的<strong>派生样态</strong>（§ 13）！</p>",
              de: "<p>§ 9 eröffnet die Analytik mit zwei Leitsätzen: „Das ‚Wesen‘ des Daseins liegt in seiner Existenz“ und seiner <span class=\"de-term\">Jemeinigkeit</span> — erschlossen durch <span class=\"de-term\">Existenzialien</span> statt <span class=\"de-term\">Kategorien</span>. Wie <strong>Franco Volpi</strong> (Rentsch Kap. 2) zeigt, ontologisiert Heidegger hier die aristotelische <em>praxis</em>: Theoretisches Erkennen ist nur ein abgeleiteter Modus des <span class=\"de-term\">In-der-Welt-seins</span> (§ 13).</p>"
            }
          }
        ]
      },
      {
        id: "ch2-s2", num: "§§ 14–24",
        title: {
          hu: "Zeug, Zuhandenheit vs. Vorhandenheit & Dreyfus: Descartes és a Kognitivizmus Kritikája",
          en: "Zeug, Zuhandenheit vs. Vorhandenheit & Dreyfus on Anti-Cartesianism",
          zh: "Zeug、Zuhandenheit vs. Vorhandenheit 与 Dreyfus 反笛卡尔/反认知主义",
          de: "Zeug, Zuhandenheit vs. Vorhandenheit & Dreyfus' Kritik des Cartesianismus"
        },
        blocks: [
          {
            type: "callout", variant: "case",
            content: {
              hu: "<strong>A kalapács-példa (§§ 15–16):</strong> Amikor ügyesen szöget versz be, nem a kalapács tömegére vagy fa-fém összetételére gondolsz — a kalapács <em>eltűnik</em> a kezedben (<span class=\"de-term\">Zuhandenheit</span>, <span class=\"de-term\">Umsicht</span>), és magától kapcsolódik a szöghöz, deszkához, tetőhöz (<span class=\"de-term\">Bewandtnisganzheit</span>). Ám ha <strong>eltörik a nyele</strong> (<span class=\"de-term\">Auffälligkeit</span>), <strong>hiányzik a szög</strong> (<span class=\"de-term\">Aufdringlichkeit</span>) vagy <strong>útban áll valami</strong> (<span class=\"de-term\">Aufsässigkeit</span>), a folyamat megakad: hirtelen felvillan a teljes hálózat, és a kalapács puszta, nehéz, hibás tárggyá (<span class=\"de-term\">Vorhandenheit</span>) válik!",
              en: "<strong>The Hammer Example (§§ 15–16):</strong> While smoothly driving a nail, you never stare at the hammer's mass or wood grain—the hammer withdraws transparently into the task (<span class=\"de-term\">Zuhandenheit</span> guided by <span class=\"de-term\">Umsicht</span>) inside a whole equipment web (<span class=\"de-term\">Bewandtnisganzheit</span>). Only when it <strong>breaks</strong> (<span class=\"de-term\">Auffälligkeit</span>), a part is <strong>missing</strong> (<span class=\"de-term\">Aufdringlichkeit</span>), or an <strong>obstacle</strong> blocks work (<span class=\"de-term\">Aufsässigkeit</span>) does the smooth flow halt—suddenly lighting up the world-web and exposing the hammer as a bare, heavy object (<span class=\"de-term\">Vorhandenheit</span>)!",
              zh: "<strong>经典锤子实例（§§ 15–16）：</strong>当你熟练钉钉子时，根本不会盯着锤子的重量或木纹——锤子在 <span class=\"de-term\">Umsicht</span>（寻视）引导下透明地隐退于工作之中（<span class=\"de-term\">Zuhandenheit</span>），并自然连结钉子、木板与房屋（<span class=\"de-term\">Bewandtnisganzheit</span>）。唯当锤柄<strong>断裂</strong>（<span class=\"de-term\">Auffälligkeit</span>）、钉子<strong>缺失</strong>（<span class=\"de-term\">Aufdringlichkeit</span>）或遭遇<strong>阻碍</strong>（<span class=\"de-term\">Aufsässigkeit</span>）时，整个意义网络才骤然凸显，锤子也沦为一块沉重的现成物体（<span class=\"de-term\">Vorhandenheit</span>）！",
              de: "<strong>Das Hammer-Beispiel (§§ 15–16):</strong> Beim flüssigen Hämmern tritt der Hammer in der <span class=\"de-term\">Zuhandenheit</span> unauffällig zurück. Erst bei Störungen — Defekt (<span class=\"de-term\">Auffälligkeit</span>), Fehlen (<span class=\"de-term\">Aufdringlichkeit</span>) oder Hindernis (<span class=\"de-term\">Aufsässigkeit</span>) — leuchtet die <span class=\"de-term\">Bewandtnisganzheit</span> auf, und das Ding zeigt sich als bloße <span class=\"de-term\">Vorhandenheit</span>."
            }
          },
          {
            type: "html",
            content: {
              hu: "<p><strong>Descartes megdöntése (§§ 19–24) és Hubert Dreyfus kortárs aktualizálása (Rentsch 4. fej.):</strong> Descartes szerint a világ lényege a geometriai kiterjedés (<em>res extensa</em>), a szubjektumé pedig a belső tudat (<em>res cogitans</em>). Heidegger rámutat: ez a kép <em>feje tetejére állítja a valóságot</em> — a fizikai-matematikai természet (<span class=\"de-term\">Vorhandenheit</span>) egy nagyon is speciális, absztrahált nézőpont, amely a gyakorlati életvilágból (<span class=\"de-term\">Umwelt</span>) kiszakítva jön létre! Dreyfus pontosan erre alapozta híres kritikáját a klasszikus mesterséges intelligencia (szimbolikus kognitivizmus) ellen: az emberi megértést nem lehet kontextusmentes „tény- és szabálylistákból” összeépíteni, mert a gyakorlati háttér-tudásunk (<span class=\"de-term\">In-der-Welt-sein</span>) megelőz minden formális szabályt!</p>",
              en: "<p><strong>Overturning Descartes (§§ 19–24) &amp; Hubert Dreyfus's modern impact (Rentsch Ch. 4):</strong> Descartes defined world as geometrical extension (<em>res extensa</em>) facing an inner mind (<em>res cogitans</em>). Heidegger shows this turns reality upside down: mathematical physics (<span class=\"de-term\">Vorhandenheit</span>) is a specialized abstraction stripped out of lived <span class=\"de-term\">Umwelt</span>. Dreyfus famously wielded §§ 15–24 against symbolic AI and cognitivism: human intelligence cannot be built from context-free lists of facts and rules because embodied background coping (<span class=\"de-term\">In-der-Welt-sein</span>) precedes all explicit representation!</p>",
              zh: "<p><strong>颠覆笛卡尔（§§ 19–24）与 Hubert Dreyfus 的当代回响（Rentsch 第4章）：</strong>笛卡尔将世界定义为几何广延（<em>res extensa</em>）并使之与内在心灵（<em>res cogitans</em>）对立。海德格尔指出这彻底本末倒置：物理数学对象（<span class=\"de-term\">Vorhandenheit</span>）是从活生生的周围世界（<span class=\"de-term\">Umwelt</span>）中剥离出来的特殊抽象。Dreyfus 正是据此发起了对符号主义人工智能与认知主义的经典批判：人类智能无法用脱离语境的事实和规则清单拼凑而成！</p>",
              de: "<p><strong>Kritik des Cartesianismus (§§ 19–24) &amp; Hubert Dreyfus (Rentsch Kap. 4):</strong> Descartes verkehrt die Ordnung, indem er geometrische <span class=\"de-term\">Vorhandenheit</span> (<em>res extensa</em>) absolut setzt. Dreyfus nutzt genau diese Analyse gegen den Kognitivismus und die symbolische KI: Kontextfreies Regelrechnen verfehlt das leiblich-praktische <span class=\"de-term\">In-der-Welt-sein</span>.</p>"
            }
          },
          { type: "simulator", simId: "hammerToolLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: MITSEIN, DAS MAN, BEFINDLICHKEIT, VERSTEHEN, REDE & VERFALLEN
  // =========================================================================
  {
    id: "ch3", num: "III.", part: "p2", tagColor: "sky",
    sourceBadge: { hu: "Sein und Zeit §§ 25–38 • Thomas Rentsch (Rentsch 5. fej.)", en: "Sein und Zeit §§ 25–38 • Thomas Rentsch (Rentsch Ch. 5)", zh: "《Sein und Zeit》§§ 25–38 • Thomas Rentsch（第5章）", de: "Sein und Zeit §§ 25–38 • Thomas Rentsch (Kap. 5)" },
    shortTitle: { hu: "III. Mitsein, das Man & Verfallen", en: "III. Mitsein, das Man & Verfallen", zh: "III. Mitsein、das Man 与 Verfallen", de: "III. Mitsein, das Man & Verfallen" },
    title: {
      hu: "III. fejezet — A Mindennapiság Hermeneutikája: Mitsein, das Man, Befindlichkeit, Verstehen & Verfallen (§§ 25–38)",
      en: "Chapter III — Hermeneutics of Everydayness: Mitsein, das Man, Befindlichkeit, Verstehen & Verfallen (§§ 25–38)",
      zh: "第三章 — 日常性诠释学：Mitsein、das Man、Befindlichkeit、Verstehen 与 Verfallen（§§ 25–38）",
      de: "Kapitel III — Hermeneutik der Alltäglichkeit: Mitsein, das Man, Befindlichkeit, Verstehen & Verfallen (§§ 25–38)"
    },
    lead: {
      hu: "Ki vagyok én a hétköznapokban? Elsősorban nem „önmagam”, hanem a névtelen das Man! Hogyan nyitja meg a világot a hangoltság (Befindlichkeit), a megértés (Verstehen) és a beszéd (Rede), és hogyan csúszunk bele a Gerede, Neugier és Zweideutigkeit körébe?",
      en: "Who am I in everyday life? Primarily not 'myself', but the anonymous das Man! How Befindlichkeit (mood), Verstehen (projection), and Rede (discourse) disclose our world—and how we get absorbed in Gerede, Neugier, and Zweideutigkeit.",
      zh: "日常生活中“我”究竟是谁？首先不是“我自己”，而是匿名的 das Man！本章剖析情绪（Befindlichkeit）、领会（Verstehen）与言谈（Rede）如何敞开世界，以及我们如何滑入闲言、好奇与两可的沉沦结构。",
      de: "Wer bin ich im Alltag? Zunächst meist nicht „ich selbst“, sondern das anonyme Man! Wie Befindlichkeit, Verstehen und Rede das „Da“ erschließen — und wie Gerede, Neugier und Zweideutigkeit das Verfallen prägen."
    },
    sections: [
      {
        id: "ch3-s1", num: "§§ 25–27",
        title: {
          hu: "Ki a Dasein a hétköznapokban? Mitsein, Fürsorge & das Man",
          en: "Who Is Everyday Dasein? Mitsein, Fürsorge & das Man",
          zh: "日常此在是谁？Mitsein、Fürsorge 与 das Man",
          de: "Wer ist das alltägliche Dasein? Mitsein, Fürsorge & das Man"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <span class=\"de-term\">Dasein</span> világa eleve megosztott világ (<span class=\"de-term\">Mitwelt</span>): a másokkal való együttlét (<span class=\"de-term\">Mitsein</span>) nem utólagos empátia-kérdés, hanem alapszerkezet (§ 26). Míg a dolgokkal való bánásmód a <span class=\"de-term\">Besorgen</span> (ellátás/használat), a más emberekhez fűződő viszony a <span class=\"de-term\">Fürsorge</span> (gondoskodás), amelynek két pólusa van: a <em>beugró-uralkodó</em> (amely elveszi a másiktól saját gondját és függővé teszi) és az <em>előreugró-felszabadító</em> (amely segít a másiknak saját szabadságára találni).</p><p><strong>A mindennapiság diktatúrája — <span class=\"de-term\">das Man</span> (§ 27):</strong> Tömegközlekedünk, híreket olvasunk, divatot követünk, felháborodunk — úgy, <em>„ahogy szokás”</em> (<em>wie man es macht</em>). A <span class=\"de-term\">das Man</span> három törvénye: <em>Abständigkeit</em> (állandó összehasonlítgatás másokkal), <em>Durchschnittlichkeit</em> (átlagosság) és <em>Einebnung</em> (minden kivételes lesimítása). Thomas Rentsch kiemeli (5. fej.): a <span class=\"de-term\">das Man</span> kettős arcú — nélküle nem lenne közös nyelv és stabil kultúra, mégis elaltatja a személyes felelősséget!</p>",
              en: "<p><span class=\"de-term\">Dasein</span>'s world is always already a shared <span class=\"de-term\">Mitwelt</span> (<span class=\"de-term\">Mitsein</span>, § 26). While we deal with tools via <span class=\"de-term\">Besorgen</span>, we relate to other people via <span class=\"de-term\">Fürsorge</span> (solicitude)—either <em>leaping in</em> (taking over their care and dominating them) or <em>leaping ahead</em> (freeing them for their own authentic possibilities).</p><p><strong>The dictatorship of everydayness — <span class=\"de-term\">das Man</span> (§ 27):</strong> We read, judge, and recoil 'as one does'. <span class=\"de-term\">das Man</span> operates via <em>Abständigkeit</em> (status comparison), <em>Durchschnittlichkeit</em> (averageness), and <em>Einebnung</em> (leveling down). As Thomas Rentsch notes (Ch. 5), <span class=\"de-term\">das Man</span> is double-edged: indispensable for shared norms and language, yet constantly seducing us into conformist <span class=\"de-term\">Uneigentlichkeit</span>.</p>",
              zh: "<p><span class=\"de-term\">Dasein</span> 的世界天生是共享的共同世界（<span class=\"de-term\">Mitwelt</span> / <span class=\"de-term\">Mitsein</span>，§ 26）。对待器具叫 <span class=\"de-term\">Besorgen</span>（操劳），对待他人叫 <span class=\"de-term\">Fürsorge</span>（操持/关切），分两极：<em>代庖支配式</em>（替他人包办并使其依附）与<em>先行解放式</em>（助他人回到自身自由）。</p><p><strong>日常性的隐形专政 — <span class=\"de-term\">das Man</span>（§ 27）：</strong>我们“像大家一样”阅读、评判与娱乐。<span class=\"de-term\">das Man</span> 通过<em>保持间距</em>（攀比）、<em>平均化</em>与<em>平整化</em>运转。正如 Thomas Rentsch（第5章）指出，它具有双重面孔：既是共享规范与语言的根基，又时刻诱使我们滑向从众的 <span class=\"de-term\">Uneigentlichkeit</span>！</p>",
              de: "<p>Welt ist stets geteilte <span class=\"de-term\">Mitwelt</span> (<span class=\"de-term\">Mitsein</span>, § 26). Gegenüber Anderen gilt <span class=\"de-term\">Fürsorge</span> — entweder einspringend-beherrschend oder vorausspringend-befreiend. Im Alltag herrscht jedoch das <span class=\"de-term\">Man</span> (§ 27) durch Abständigkeit, Durchschnittlichkeit und Einebnung: einerseits unverzichtbare Basis gemeinsamer Verständlichkeit, andererseits Quelle der <span class=\"de-term\">Uneigentlichkeit</span> (Rentsch Kap. 5).</p>"
            }
          }
        ]
      },
      {
        id: "ch3-s2", num: "§§ 28–38",
        title: {
          hu: "Az „Ott” (Da) 3 Pillére: Befindlichkeit, Verstehen, Rede & a Verfallen hármasa",
          en: "The 3 Pillars of the 'There' (Da): Befindlichkeit, Verstehen, Rede & Verfallen",
          zh: "“此”（Da）的三大支柱：Befindlichkeit、Verstehen、Rede 与沉沦三态",
          de: "Die 3 Gleichursprünglichen des „Da“: Befindlichkeit, Verstehen, Rede & Verfallen"
        },
        blocks: [
          {
            type: "table",
            headers: {
              hu: ["Existenzial", "Mit tár fel a világból?", "Mindennapi elcsúszás (Verfallen)"],
              en: ["Existenzial", "What It Discloses", "Everyday Absorption (Verfallen)"],
              zh: ["生存论结构", "敞开世界的何种维度？", "日常沉沦形态（Verfallen）"],
              de: ["Existenzial", "Was es erschließt", "Alltäglicher Modus (Verfallen)"]
            },
            rows: {
              hu: [
                ["<span class=\"de-term\">Befindlichkeit</span> (<span class=\"de-term\">Stimmung</span>)", "A <span class=\"de-term\">Geworfenheit</span>-ot: hogyan találjuk magunkat egy adott világban, mi számít nekünk.", "Állandó elterelődés, unalom/pánik elől menekülés."],
                ["<span class=\"de-term\">Verstehen</span> (<span class=\"de-term\">Entwurf</span> / <span class=\"de-term\">Auslegung</span>)", "A jövőbeli lehetőségeinket (<span class=\"de-term\">Seinkönnen</span>) és a „valamiként” értelmezést (hermeneutikai kör).", "<span class=\"de-term\">Neugier</span> (felszínes újdonsághajhászás) & <span class=\"de-term\">Zweideutigkeit</span> (látszat-megértés)."],
                ["<span class=\"de-term\">Rede</span> (tagolt beszéd & hallgatás)", "A világ értelemszerkezetének tagolását — amelyre a beszélt nyelv épül (a csend is a <span class=\"de-term\">Rede</span> módusza!).", "<span class=\"de-term\">Gerede</span> (gyökértelen fecsegés, visszhang-továbbadás)."]
              ],
              en: [
                ["<span class=\"de-term\">Befindlichkeit</span> (<span class=\"de-term\">Stimmung</span>)", "Discloses <span class=\"de-term\">Geworfenheit</span>: how we find ourselves already attuned to what matters.", "Restless flight from mood into distraction."],
                ["<span class=\"de-term\">Verstehen</span> (<span class=\"de-term\">Entwurf</span> / <span class=\"de-term\">Auslegung</span>)", "Discloses future possibilities (<span class=\"de-term\">Seinkönnen</span>) and the 'as-structure' (hermeneutic circle).", "<span class=\"de-term\">Neugier</span> (restless novelty-chasing) &amp; <span class=\"de-term\">Zweideutigkeit</span> (ambiguity)."],
                ["<span class=\"de-term\">Rede</span> (articulated discourse &amp; silence)", "Articulates intelligibility, grounding spoken language (listening and silence belong to <span class=\"de-term\">Rede</span>!).", "<span class=\"de-term\">Gerede</span> (uprooted idle talk passed along without grounding)."]
              ],
              zh: [
                ["<span class=\"de-term\">Befindlichkeit</span>（<span class=\"de-term\">Stimmung</span>）", "敞开 <span class=\"de-term\">Geworfenheit</span>：我们如何早已身处调性之中，事物如何对我们关切。", "逃避沉重情绪、寻求麻痹消遣。"],
                ["<span class=\"de-term\">Verstehen</span>（<span class=\"de-term\">Entwurf</span> / <span class=\"de-term\">Auslegung</span>）", "敞开未来可能性（<span class=\"de-term\">Seinkönnen</span>）与“作为结构”（诠释学循环）。", "<span class=\"de-term\">Neugier</span>（追逐新奇的浮躁好奇）与 <span class=\"de-term\">Zweideutigkeit</span>（两可）。"],
                ["<span class=\"de-term\">Rede</span>（分节言谈与倾听/沉默）", "分节世界的可理解性，是语言的本体根基（倾听与沉默皆属 <span class=\"de-term\">Rede</span>！）。", "<span class=\"de-term\">Gerede</span>（人云亦云、脱离实事根基的闲言）。"]
              ],
              de: [
                ["<span class=\"de-term\">Befindlichkeit</span> (<span class=\"de-term\">Stimmung</span>)", "Erschließt <span class=\"de-term\">Geworfenheit</span> und dass uns Welt überhaupt angeht.", "Flucht vor Grundstimmungen in Zerstreuung."],
                ["<span class=\"de-term\">Verstehen</span> (<span class=\"de-term\">Entwurf</span> / <span class=\"de-term\">Auslegung</span>)", "Erschließt <span class=\"de-term\">Seinkönnen</span> und das hermeneutische „Als“ (Zirkel).", "<span class=\"de-term\">Neugier</span> (Unverweilen beim Neuen) &amp; <span class=\"de-term\">Zweideutigkeit</span>."],
                ["<span class=\"de-term\">Rede</span> (Gliederung, Hören &amp; Schweigen)", "Artikuliert Verständlichkeit als Fundament der Sprache.", "<span class=\"de-term\">Gerede</span> (bodenloses Weiter- und Nachreden)."]
              ]
            }
          }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: ANGST, SORGE & ALĒTHEIA (§§ 39–44)
  // =========================================================================
  {
    id: "ch4", num: "IV.", part: "p2", tagColor: "rose",
    sourceBadge: { hu: "Sein und Zeit §§ 39–44 • Rentsch 6. fejezet & Steiner II", en: "Sein und Zeit §§ 39–44 • Rentsch Ch. 6 & Steiner II", zh: "《Sein und Zeit》§§ 39–44 • Rentsch 第6章与 Steiner II", de: "Sein und Zeit §§ 39–44 • Rentsch Kap. 6 & Steiner II" },
    shortTitle: { hu: "IV. Angst, Sorge & Alētheia", en: "IV. Angst, Sorge & Alētheia", zh: "IV. Angst、Sorge 与 Alētheia", de: "IV. Angst, Sorge & Alētheia" },
    title: {
      hu: "IV. fejezet — Angst, a Sorge Hármas Egysége és az Igazság mint Alētheia (§§ 39–44)",
      en: "Chapter IV — Angst, the Unified Formula of Sorge & Truth as Alētheia (§§ 39–44)",
      zh: "第四章 — Angst、Sorge 的三重统一与作为 Alētheia 的真理（§§ 39–44）",
      de: "Kapitel IV — Angst, die Einheit der Sorge und Wahrheit als Alētheia (§§ 39–44)"
    },
    lead: {
      hu: "Az 1. szakasz csúcspontja: hogyan rántja ki az Angst a Dasein-t a das Man altató világából, hogyan foglalja egyetlen képletbe a Sorge az emberi létezést, és miért mélyebb az Alētheia a logikai igazságnál?",
      en: "Climax of Division I: how objectless Angst jolts Dasein out of das Man's slumber, how Sorge unifies all Existenzialien into one structure, and why truth as Alētheia precedes propositional correspondence.",
      zh: "第一篇的辉煌顶点：无对象的 Angst 如何将 Dasein 从 das Man 的酣睡中惊醒？Sorge 如何把全部生存论结构统一为一个整体？为何作为 Alētheia（去蔽）的真理先于符合论真理？",
      de: "Höhepunkt des 1. Abschnitts: Wie die Angst das Dasein aus dem Man reißt, wie die Sorge alle Strukturmomente vereint und warum Wahrheit ursprünglich Alētheia (Unverborgenheit) ist."
    },
    sections: [
      {
        id: "ch4-s1", num: "§§ 39–42",
        title: {
          hu: "Furcht vs. Angst, Unheimlichkeit & a Sorge Formulája",
          en: "Furcht vs. Angst, Unheimlichkeit & the Formula of Sorge",
          zh: "Furcht vs. Angst、Unheimlichkeit 与 Sorge 总公式",
          de: "Furcht vs. Angst, Unheimlichkeit & die Strukturformel der Sorge"
        },
        blocks: [
          {
            type: "callout", variant: "concept",
            content: {
              hu: "<strong>A <span class=\"de-term\">Sorge</span> (gond/törődés) klasszikus definíciója (§ 41):</strong><br/><em>„Sich-vorweg-schon-sein-in-(der-Welt-) als Sein-bei (innerweltlich begegnendem Seienden).”</em><br/>• <strong>Sich-vorweg-sein</strong> = <span class=\"de-term\">Existenz</span> / <span class=\"de-term\">Entwurf</span> (mindig magunk előtt járunk lehetőségeinkben → jövő)<br/>• <strong>Schon-sein-in-der-Welt</strong> = <span class=\"de-term\">Faktizität</span> / <span class=\"de-term\">Geworfenheit</span> (már adott helyzetbe vetve → múlt)<br/>• <strong>Sein-bei</strong> = <span class=\"de-term\">Verfallen</span> (a világ dolgaival való elfoglaltság → jelen)",
              en: "<strong>The classic formula of <span class=\"de-term\">Sorge</span> (§ 41):</strong><br/><em>'Ahead-of-itself-being-already-in-(the-world) as being-alongside (entities encountered within-the-world).'</em><br/>• <strong>Sich-vorweg-sein</strong> = <span class=\"de-term\">Existenz</span> / <span class=\"de-term\">Entwurf</span> (always ahead in possibilities → future)<br/>• <strong>Schon-sein-in-der-Welt</strong> = <span class=\"de-term\">Faktizität</span> / <span class=\"de-term\">Geworfenheit</span> (already thrown → having-been)<br/>• <strong>Sein-bei</strong> = <span class=\"de-term\">Verfallen</span> (absorbed alongside things → present)",
              zh: "<strong><span class=\"de-term\">Sorge</span>（操心）的经典三合一公式（§ 41）：</strong><br/><em>“先行于自身—已经在（世界中）—作为寓于（世内照面存在者）的存在。”</em><br/>• <strong>Sich-vorweg-sein</strong> = <span class=\"de-term\">Existenz</span> / <span class=\"de-term\">Entwurf</span>（面向可能性筹划 → 将来）<br/>• <strong>Schon-sein-in-der-Welt</strong> = <span class=\"de-term\">Faktizität</span> / <span class=\"de-term\">Geworfenheit</span>（已被抛入处境 → 曾在）<br/>• <strong>Sein-bei</strong> = <span class=\"de-term\">Verfallen</span>（沉浸于世内事务 → 当下）",
              de: "<strong>Die Strukturformel der <span class=\"de-term\">Sorge</span> (§ 41):</strong><br/><em>„Sich-vorweg-schon-sein-in-(der-Welt-) als Sein-bei (innerweltlich begegnendem Seienden).“</em><br/>Vereint <span class=\"de-term\">Existenz</span> (<span class=\"de-term\">Entwurf</span>), <span class=\"de-term\">Faktizität</span> (<span class=\"de-term\">Geworfenheit</span>) und <span class=\"de-term\">Verfallen</span> — und bereitet unmittelbar die <span class=\"de-term\">Zeitlichkeit</span> vor!"
            }
          },
          {
            type: "html",
            content: {
              hu: "<p>Miért éppen az <span class=\"de-term\">Angst</span> (§ 40) teszi láthatóvá a <span class=\"de-term\">Sorge</span> egészét? A <span class=\"de-term\">Furcht</span> (félelem) mindig konkrét dologtól tart (kutya, vizsga, betegség). Az <span class=\"de-term\">Angst</span>-nak viszont <strong>nincs konkrét tárgya</strong>: hirtelen minden megszokott cél, státusz és szerszám elveszíti magától értetődő súlyát. A világ nem tűnik el, hanem üres, meztelen jelenlétben áll előttünk — ez az <span class=\"de-term\">Unheimlichkeit</span> (<em>Un-zuhause</em>, nem-otthon-levés). Ebben a pillanatban a <span class=\"de-term\">Dasein</span> nem tud többé elbújni a <span class=\"de-term\">das Man</span> mögé: szembesül saját magányos szabadságával (<span class=\"de-term\">Eigentlichkeit</span>)!</p><p>A § 42-ben Heidegger a római <strong>Hyginus Cura-meséjével</strong> mutatja meg, hogy már az ókori ember önértelmezése is tudta: a <em>Cura</em> (<span class=\"de-term\">Sorge</span>) formálta az embert földből (<em>homo</em> ← <em>humus</em>), és amíg él, a <span class=\"de-term\">Sorge</span> birtokolja őt.</p>",
              en: "<p>Why does <span class=\"de-term\">Angst</span> (§ 40) uniquely lay bare the whole of <span class=\"de-term\">Sorge</span>? Unlike <span class=\"de-term\">Furcht</span> (fear of a concrete threat), <span class=\"de-term\">Angst</span> has <strong>no specific object</strong>: the entire web of daily goals and routines suddenly loses its taken-for-granted pull. The world remains, yet stands bare and uncanny (<span class=\"de-term\">Unheimlichkeit</span> / not-at-home). Stripped of <span class=\"de-term\">das Man</span>'s refuge, <span class=\"de-term\">Dasein</span> stands face-to-face with its freedom to choose itself.</p><p>In § 42, Heidegger cites Hyginus's ancient fable of <em>Cura</em> (<span class=\"de-term\">Sorge</span>), showing that pre-philosophical humanity always sensed that Care shapes and holds human existence for as long as it lives.</p>",
              zh: "<p>为何唯独 <span class=\"de-term\">Angst</span>（§ 40）能令 <span class=\"de-term\">Sorge</span> 整体显形？<span class=\"de-term\">Furcht</span>（畏惧）总有具体对象（恶犬、考试、疾病），而 <span class=\"de-term\">Angst</span> <strong>没有具体对象</strong>：日常目标与社会角色骤然失重滑落，世界呈现出赤裸的陌生与无家可归感（<span class=\"de-term\">Unheimlichkeit</span>）。此刻 <span class=\"de-term\">Dasein</span> 无法再躲进 <span class=\"de-term\">das Man</span> 的庇护所，被迫直面自己的自由！</p><p>第42节援引古罗马许癸努斯的 <em>Cura</em>（操心）寓言，印证人类早在前哲学时期就领悟到：只要活着，人就始终属于 <span class=\"de-term\">Sorge</span>。</p>",
              de: "<p>Während <span class=\"de-term\">Furcht</span> stets ein konkretes Bedrohliches fürchtet, versinkt in der <span class=\"de-term\">Angst</span> (§ 40) jede alltägliche Bewandtnis: Das <span class=\"de-term\">Dasein</span> erfährt <span class=\"de-term\">Unheimlichkeit</span> (Un-zuhause) und wird aus dem <span class=\"de-term\">Man</span> auf sein eigenstes Freisein zurückgeworfen. Die antike Cura-Fabel (§ 42) bestätigt diese Einsicht vorontologisch.</p>"
            }
          },
          { type: "simulator", simId: "dasManAngstLab" }
        ]
      },
      {
        id: "ch4-s2", num: "§§ 43–44",
        title: {
          hu: "A Külvilág-Botrány Cáfolata & az Igazság mint Alētheia (Unverborgenheit)",
          en: "Dissolving the External-World Problem & Truth as Alētheia (Unverborgenheit)",
          zh: "消解“外部世界证明”丑闻与作为 Alētheia（去蔽）的真理",
          de: "Realitätsproblem (§ 43) & Wahrheit als Alētheia / Unverborgenheit (§ 44)"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p><strong>1. Külvilág-probléma (§ 43):</strong> Kant azt írta, „a filozófia botránya”, hogy még nincs szigorú bizonyíték a külvilág létezésére. Heidegger válasza csattanós: <em>az a botrány, hogy még mindig ilyen bizonyítékokat keresnek!</em> Csak egy világtalan karteziánus elmének van szüksége „hídra” a külvilághoz — a <span class=\"de-term\">Dasein</span> eleve <span class=\"de-term\">In-der-Welt-sein</span>!</p><p><strong>2. Igazság = <span class=\"de-term\">Alētheia</span> (<span class=\"de-term\">Unverborgenheit</span>, § 44):</strong> A klasszikus logika szerint az igazság az állítás és a dolog megfelelése (<em>adaequatio intellectus et rei</em> — pl. „A kép ferdén lóg a falon”). Heidegger megkérdezi: <em>hogyan tud egyáltalán egy állítás megfelelni a falon lógó képnek?</em> Csak úgy, ha a kép és a szoba már korábban megmutatkozott számunkra egy feltárt világban (<span class=\"de-term\">Erschlossenheit</span> / <span class=\"de-term\">Entdecktheit</span>)! Ezért az igazság eredendőbb rétege a görög <span class=\"de-term\">Alētheia</span> (el-nem-rejtettség, feltárulás) — és mivel a <span class=\"de-term\">Dasein</span> egyszerre nyitott és <span class=\"de-term\">Verfallen</span>-ben élő lény, „egyenlő eredetűen van az igazságban és a nem-igazságban”!</p>",
              en: "<p><strong>1. The Real-World 'Scandal' (§ 43):</strong> Kant called it a 'scandal of philosophy' that no proof of the external world existed. Heidegger retorts: <em>the true scandal is that such proofs are still expected and attempted!</em> Only a worldless Cartesian ego needs a bridge—<span class=\"de-term\">Dasein</span> is primordially <span class=\"de-term\">In-der-Welt-sein</span>.</p><p><strong>2. Truth as <span class=\"de-term\">Alētheia</span> (<span class=\"de-term\">Unverborgenheit</span>, § 44):</strong> Traditional logic defines truth as correspondence (<em>adaequatio</em>: 'The picture on the wall hangs askew'). Heidegger asks: <em>what makes correspondence possible in the first place?</em> The picture must already show itself inside a disclosed world (<span class=\"de-term\">Erschlossenheit</span>)! Hence primordial truth is Greek <span class=\"de-term\">Alētheia</span> (unconcealment)—and because <span class=\"de-term\">Dasein</span> is both disclosed and fallen (<span class=\"de-term\">Verfallen</span>), it exists 'equiprimordially in truth and untruth'.</p>",
              zh: "<p><strong>1. 消解外部世界难题（§ 43）：</strong>康德曾称缺乏外部世界证明是“哲学的丑闻”。海德格尔锋芒直指：<em>真正的丑闻在于人们至今仍在要求这种证明！</em>只有无世界的笛卡尔主体才需要架桥——<span class=\"de-term\">Dasein</span> 天生就是 <span class=\"de-term\">In-der-Welt-sein</span>！</p><p><strong>2. 真理即 <span class=\"de-term\">Alētheia</span>（<span class=\"de-term\">Unverborgenheit</span>，§ 44）：</strong>传统符合论说真理是命题与事实相符（“墙上的画挂歪了”）。海德格尔追问：<em>符合本身凭什么可能？</em>前提是画与墙早已在被敞开的世界（<span class=\"de-term\">Erschlossenheit</span>）中显现！因此源初真理是去蔽（<span class=\"de-term\">Alētheia</span>），且由于沉沦，<span class=\"de-term\">Dasein</span> 始终“同样源初地处在真理与非真理之中”。</p>",
              de: "<p><strong>1. Realität (§ 43):</strong> Gegen Kant erklärt Heidegger, der eigentliche Skandal der Philosophie sei, dass Außenweltbeweise überhaupt noch gesucht werden — denn Dasein ist je schon <span class=\"de-term\">In-der-Welt-sein</span>.</p><p><strong>2. Wahrheit als <span class=\"de-term\">Alētheia</span> (§ 44):</strong> Aussagewahrheit (<em>adaequatio</em>) setzt voraus, dass Seiendes sich zuvor in der <span class=\"de-term\">Unverborgenheit</span> (<span class=\"de-term\">Erschlossenheit</span>) zeigt. Da Dasein zugleich im <span class=\"de-term\">Verfallen</span> steht, ist es gleichursprünglich in der Wahrheit und in der Unwahrheit.</p>"
            }
          }
        ]
      }
    ]
  }
);
