window.HEIDEGGER = window.HEIDEGGER || { chapters: [], simulators: {}, glossary: [], theses: [], critiques: [], thinkers: [], quizzes: [], parts: [], sources: [] };

// 36 Core German Technical Terms — ALWAYS preserved in original German across HU / EN / 中文 / DE!
window.HEIDEGGER.glossary = [
  // --- SEINSFRAGE & ONTOLOGIE (7) ---
  {
    term: "das Sein", cat: "seinsfrage", ref: "SZ §§ 1–8", ch: "ch0",
    etym: "Verb-Substantiv: „sein“ (Indoeur. es / bhu / wes-)",
    def: {
      hu: "Maga a lét — nem egy „dolog” vagy legfelső létező, hanem az a feltárulási horizont és történés, amelyben a dolgok egyáltalán megmutatkoznak és értelmet kapnak.",
      en: "Being itself—not an entity or supreme object, but the horizon and event of disclosure whereby anything can appear and be intelligible at all.",
      zh: "存在本身——绝非某个具体物体或最高存在者，而是使万物得以显现并具有可理解性的敞开视域与发生。",
      de: "Das Sein selbst — kein Ding und kein oberstes Seiendes, sondern das, was Seiendes als Seiendes bestimmt und überhaupt erst erscheinen lässt."
    },
    trap: {
      hu: "Ne keverd össze egy konkrét dologgal (Seiendes) vagy a klasszikus teológiai Isten-fogalommal!",
      en: "Never confuse Sein with any particular entity (Seiendes) or with a supreme metaphysical object.",
      zh: "切忌把 Sein 误认为某个具体事物（Seiendes）或传统神学中的最高实体！",
      de: "Nicht mit einem einzelnen Seienden oder einem höchsten metaphysischen Gegenstand verwechseln!"
    }
  },
  {
    term: "das Seiende", cat: "seinsfrage", ref: "SZ §§ 1–4", ch: "ch0",
    etym: "Partizip Präsens von „sein“ (das, was ist)",
    def: {
      hu: "A létező: minden konkrét dolog, tárgy, élőlény, szám, intézmény vagy személy, amiről azt mondjuk, hogy „van”.",
      en: "Beings / entities: every particular thing, object, organism, number, institution, or person that 'is'.",
      zh: "存在者：一切我们可以说它“存在”的具体事物、对象、生物、数字、制度或人。",
      de: "Jedes konkrete Ding, Objekt, Lebewesen, Ereignis oder jede Person, von der wir sagen, dass sie „ist“."
    },
    trap: {
      hu: "A tudományok a Seiendes területeit (ontisch) vizsgálják — a filozófia a Seiendes létmódjára (ontologisch) kérdez rá.",
      en: "Sciences study domains of Seiendes (ontisch); Heidegger asks about the Being of those beings (ontologisch).",
      zh: "各门科学研究 Seiendes 的具体领域（ontisch），海德格尔追问的则是存在者之存在（ontologisch）。",
      de: "Wissenschaften erforschen Bereiche des Seienden (ontisch), nicht das Sein selbst (ontologisch)."
    }
  },
  {
    term: "ontologische Differenz", cat: "seinsfrage", ref: "SZ / GA 24", ch: "ch0",
    etym: "Unterscheidung: Sein ≠ Seiendes",
    def: {
      hu: "A Sein és a Seiendes közötti alapvető, áthidalhatatlan különbség. Heidegger egész filozófiájának gerince.",
      en: "The foundational distinction between Sein (Being) and Seiendes (beings). The backbone of Heidegger's entire thought.",
      zh: "Sein（存在）与 Seiendes（存在者）之间的根本差异——海德格尔全部哲学的脊梁。",
      de: "Der grundlegende Unterschied zwischen dem Sein selbst und allem Seienden — das Rückgrat von Heideggers Denken."
    },
    trap: {
      hu: "Nem két különböző „tárgyosztály” különbsége: a Sein egyáltalán nem tárgy!",
      en: "Not a difference between two classes of objects: Sein is not an object at all.",
      zh: "这不是两类物体之间的区别，因为 Sein 根本就不是任何物体！",
      de: "Kein Unterschied zweier Dingklassen — das Sein selbst ist kein Ding."
    }
  },
  {
    term: "Seinsvergessenheit", cat: "seinsfrage", ref: "SZ § 1 / Kehre", ch: "ch0",
    etym: "Sein + Vergessenheit",
    def: {
      hu: "A lét feledése: a nyugati metafizika Platón óta újra és újra a Seiendes-re szűkítette a Sein-t, majd magát ezt a feledést is elfeledte.",
      en: "The forgetting of Being: since Plato, Western metaphysics repeatedly reduced Sein to Seiendes—and even forgot that it had forgotten.",
      zh: "存在的遗忘：自柏拉图以来，西方形而上学反复将 Sein 化约为 Seiendes，甚至遗忘了这种遗忘本身。",
      de: "Die seit Platon anhaltende Verdeckung der Seinsfrage, in der das Sein auf Seiendes reduziert und selbst diese Vergessenheit vergessen wird."
    },
    trap: {
      hu: "Nem puszta emlékezetkiesés vagy hanyagság, hanem a nyugati történelem (Seinsgeschichte) alapvető sorsa.",
      en: "Not a mere slip of memory, but the defining historical destiny (Seinsgeschichte) of Western metaphysics.",
      zh: "不是个人的健忘，而是整个西方形而上学史（Seinsgeschichte）的结构性命运。",
      de: "Keine bloße Nachlässigkeit von Philosophen, sondern das Grundgeschehen der abendländischen Seinsgeschichte."
    }
  },
  {
    term: "Fundamentalontologie", cat: "seinsfrage", ref: "SZ § 4", ch: "ch1",
    etym: "Fundament + Ontologie",
    def: {
      hu: "A Sein und Zeit programja: minden regionális ontológia (fizika, biológia, történelem) alapját a Dasein egzisztenciális analitikájában feltárni.",
      en: "The project of Sein und Zeit: grounding all regional ontologies (physics, biology, history) in an existential analytic of Dasein.",
      zh: "《Sein und Zeit》的基础存在论纲领：通过对 Dasein 的生存论分析，为一切部门存在论（物理、生物、历史）奠基。",
      de: "Das Programm von Sein und Zeit: Alle regionalen Ontologien durch die existenziale Analytik des Daseins neu zu fundieren."
    },
    trap: {
      hu: "Nem pusztán antropológia vagy lélektan: a Dasein vizsgálata eszköz a Sein értelmének (Zeit) feltárásához.",
      en: "Not mere philosophical anthropology or psychology: analyzing Dasein is the doorway to the meaning of Sein (Zeit).",
      zh: "它绝非人类学或心理学：分析 Dasein 是为了通达 Sein 的意义（Zeit）。",
      de: "Keine bloße Anthropologie: Die Daseinsanalytik dient als Zugang zur Frage nach dem Sinn von Sein überhaupt."
    }
  },
  {
    term: "Destruktion", cat: "seinsfrage", ref: "SZ § 6", ch: "ch1",
    etym: "lat. destructio = Abbau / Auflockerung",
    def: {
      hu: "A megkövesedett ontológiai hagyomány (Kant, Descartes, Arisztotelész) kritikai lebontása, hogy újra láthatóvá váljanak az eredeti léttapasztalatok.",
      en: "Critical dismantling/loosening of the hardened ontological tradition (Kant, Descartes, Aristotle) to recover its original experiential ground.",
      zh: "对僵化的存在论传统（康德、笛卡尔、亚里士多德）进行批判性拆解，以重新敞开源初的存在经验。",
      de: "Kritischer Abbau der erstarrten Ontologiegeschichte, um deren ursprüngliche Seinserfahrungen wieder zugänglich zu machen."
    },
    trap: {
      hu: "Nem rombolás vagy a hagyomány elutasítása, hanem pozitív felszabadítás (innen ered Derrida dekonstrukciója).",
      en: "Not nihilistic demolition, but positive retrieval (later inspiring Derrida's deconstruction).",
      zh: "绝非虚无主义毁灭，而是积极的源头回溯（后来直接启发德里达的解构）。",
      de: "Keine nihilistische Zerstörung, sondern positive Freilegung der Quellen."
    }
  },
  {
    term: "Alētheia (Unverborgenheit)", cat: "seinsfrage", ref: "SZ § 44 / Kehre", ch: "ch4",
    etym: "griech. a-lētheia = Un-verborgenheit",
    def: {
      hu: "Az igazság eredeti görög értelme: el-nem-rejtettség, feltárulás. Minden állítás-igazság (adaequatio) csak egy már feltárt világban (Lichtung) lehetséges.",
      en: "Primordial Greek sense of truth as unconcealment/disclosure. Propositional correctness (adaequatio) is only possible within a prior clearing (Lichtung).",
      zh: "真理的源初希腊含义：去蔽、无蔽。一切命题符合真理（adaequatio）都以事物先在敞开领域（Lichtung）中显现为前提。",
      de: "Der ursprüngliche Wahrheitsbegriff als Unverborgenheit/Erschlossenheit — Bedingung der Möglichkeit jeder Aussagewahrheit."
    },
    trap: {
      hu: "Minden feltárulás (Unverborgenheit) együtt jár valaminek az elrejtésével (Verborgenheit) — nincs „teljesen átlátszó” végső igazság.",
      en: "Every unconcealment simultaneously conceals (Verborgenheit); truth is never total transparent possession.",
      zh: "每一次去蔽（Unverborgenheit）同时伴随着遮蔽（Verborgenheit），真理永非彻底透明的占有。",
      de: "Jede Entbergung ist zugleich Verbergung — Wahrheit ist kein totaler, endgültiger Besitz."
    }
  },

  // --- DASEIN & IN-DER-WELT-SEIN (8) ---
  {
    term: "Dasein", cat: "dasein", ref: "SZ §§ 4, 9", ch: "ch2",
    etym: "Da + Sein („Da-sein“ = das Da / die Lichtung des Seins)",
    def: {
      hu: "Az emberi létező ontológiai neve: az a nyitott „Ott-lét”, amelynek saját létében maga a lét a tét, és amely eleve megérti a világot (Seinsverständnis).",
      en: "Heidegger's ontological name for the human being: the open 'There-being' for whom its own Being is an issue and which always understands a world.",
      zh: "海德格尔赋予人类存在者的存在论名称：“此在”——那个以自身存在为问题、并先天向世界敞开的“此”（Da）。",
      de: "Heideggers ontologischer Begriff für das menschliche Seiende: jenes offene „Da“, dem es in seinem Sein um dieses Sein selbst geht."
    },
    trap: {
      hu: "Ne fordítsd egyszerűen „létezésnek” (existentia) vagy karteziánus „tudatnak/énnek” — a Dasein mindig már világban van!",
      en: "Never reduce Dasein to a Cartesian 'mind/ego' or biological organism—Dasein is always already open to a world.",
      zh: "切勿将 Dasein 等同于封闭的笛卡尔“意识/自我”或生物学个体——它天生向世界敞开！",
      de: "Kein eingekapseltes Ich oder bloßes Bewusstsein: Dasein ist ursprünglich offen zur Welt."
    }
  },
  {
    term: "Existenzialien", cat: "dasein", ref: "SZ § 9", ch: "ch2",
    etym: "Abgeleitet von „Existenz“ (im Gegensatz zu Kategorien)",
    def: {
      hu: "A Dasein létmódjának alapstruktúrái (pl. In-der-Welt-sein, Befindlichkeit, Verstehen, Rede, Sorge) — szemben a tárgyakra vonatkozó Kategorien-ekkel.",
      en: "The fundamental structural characteristics of Dasein's mode of Being (In-der-Welt-sein, Sorge, Verstehen)—contrasted with thing-Kategorien.",
      zh: "刻画 Dasein 存在方式的基本生存论结构（如 In-der-Welt-sein、Sorge、Verstehen），区别于刻画现成物体的 Kategorien。",
      de: "Die Grundstrukturen des Daseins (In-der-Welt-sein, Befindlichkeit, Verstehen, Sorge) im Gegensatz zu dinglichen Kategorien."
    },
    trap: {
      hu: "Különböztesd meg: existenzial (ontológiai szerkezet) ≠ existenziell (egy konkrét ember személyes életdöntése)!",
      en: "Distinguish existenzial (universal ontological structure) from existenziell (a concrete individual's personal life choice).",
      zh: "注意区分 existenzial（普遍存在论结构）与 existenziell（具体个人的生存抉择）！",
      de: "Streng zu trennen: existenzial (ontologische Struktur) ≠ existenziell (konkrete persönliche Lebensentscheidung)."
    }
  },
  {
    term: "Jemeinigkeit", cat: "dasein", ref: "SZ § 9", ch: "ch2",
    etym: "je + mein + -igkeit („mindenkor az enyém”)",
    def: {
      hu: "A Dasein léte mindenkor az enyém: nem semleges példány egy fajból, hanem megismételhetetlen „ki”, aki saját lehetőségeiért felel.",
      en: "Mineness: Dasein's Being is in each case mine—not an interchangeable specimen of a species, but an irreplaceable 'who' answering for its own possibilities.",
      zh: "向来属我性：Dasein 的存在在每种情况下都是“我的”——不是物种的无差别样本，而是不可替代的“谁”。",
      de: "Das Sein des Daseins ist je meines: kein austauschbares Exemplar einer Gattung, sondern ein unvertretbares „Wer“."
    },
    trap: {
      hu: "Nem önző egoizmust jelent, hanem a felelősség és a halál helyettesíthetetlenségének (Unvertretbarkeit) alapját.",
      en: "Not selfish egoism—it grounds personal responsibility and the irreplaceability of death.",
      zh: "绝非自私利己主义，而是个人责任与死亡不可替代性（Unvertretbarkeit）的本体根基。",
      de: "Kein Egoismus, sondern der ontologische Grund von Verantwortung und Unvertretbarkeit."
    }
  },
  {
    term: "In-der-Welt-sein", cat: "dasein", ref: "SZ §§ 12–13", ch: "ch2",
    etym: "Kötőjeles egység: egységes alapjelenség (Grundverfassung)",
    def: {
      hu: "A Dasein oszthatatlan alapszerkezete: nem „benne vagyunk” a világban, mint víz a pohárban, hanem lakó, megértő, cselekvő kapcsolatban élünk benne.",
      en: "Dasein's indivisible basic constitution: we are not 'inside' the world like water in a glass, but dwell in it through practical engagement and meaning.",
      zh: "在世存在：Dasein 不可分割的基本建构——我们并非像水在杯子里那样“装在”世界中，而是以熟悉、操持和理解的方式栖居于世界。",
      de: "Die unteilbare Grundverfassung des Daseins: kein räumliches „Drinsein“ wie Wasser im Glas, sondern vertrautes Wohnen und Verstehen."
    },
    trap: {
      hu: "A kötőjelek jelzik: nincs előbb külön „én” és külön „világ”, amiket utólag a megismerés kapcsolna össze!",
      en: "The hyphens signify unity: there is no standalone 'subject' later bridged to an external 'world'.",
      zh: "连字符表示绝对统一：不存在先分离的“主体”和“世界”再靠认识论架桥连接！",
      de: "Die Bindestriche betonen die Einheit: Es gibt kein isoliertes Subjekt, das erst nachträglich eine Brücke zur Welt baut."
    }
  },
  {
    term: "Zeug & Bewandtnisganzheit", cat: "dasein", ref: "SZ §§ 15–18", ch: "ch2",
    etym: "Zeug = eszköz/szerszám; Bewandtnis = rendeltetési összefüggés",
    def: {
      hu: "Soha nincs egyetlen izolált eszköz: a kalapács a szögre, a deszkára, a házra és végső soron a Dasein életcéljára (Worum-willen) utal egy teljes hálózatban.",
      en: "There is never a solitary tool: a hammer refers to nails, timber, shelter, and ultimately Dasein's for-the-sake-of-which (Worum-willen) in a total web of significance.",
      zh: "从来没有孤立的用具（Zeug）：锤子指向钉子、木板、房屋，最终在整体因缘网络（Bewandtnisganzheit）中指向 Dasein 的“为何之故”（Worum-willen）。",
      de: "Es gibt nie „ein“ isoliertes Zeug: Hammer verweist auf Nagel, Brett, Haus und zuletzt auf das Worum-willen des Daseins."
    },
    trap: {
      hu: "A „világ” (Welt) nem a fizikai tárgyak összessége, hanem maga ez az értelmes utalási hálózat!",
      en: "'World' (Welt) is not the sum of physical atoms, but this meaningful web of practical references.",
      zh: "“世界”（Welt）不是物理原子的总和，而是这张由实践指引编织的意义网络！",
      de: "„Welt“ ist nicht die Summe physischer Dinge, sondern dieses sinnhafte Verweisungsganze selbst."
    }
  },
  {
    term: "Zuhandenheit", cat: "dasein", ref: "SZ § 15", ch: "ch2",
    etym: "zu + Hand (kéznél-levőség)",
    def: {
      hu: "A használatban lévő eszköz eredeti létmódja: amikor gördülékenyen kalapálunk vagy kilincset nyitunk, az eszköz „eltűnik” a feladatban az Umsicht (körültekintés) vezetésével.",
      en: "Readiness-to-hand: the primary mode of Being of equipment in smooth use, where the tool withdraws transparently into the task guided by Umsicht.",
      zh: "上手性：用具在顺畅使用中的源初存在方式——在 Umsicht（寻视）引导下，锤子在敲打中透明地隐退于工作任务本身。",
      de: "Die ursprüngliche Seinsart des gebrauchten Zeugs: Im flüssigen Hämmern tritt der Hammer unter Führung der Umsicht unauffällig zurück."
    },
    trap: {
      hu: "Nem „szubjektív érték”, amit utólag ráragasztunk egy semleges tárgyra — éppen ez az eredetibb tapasztalat!",
      en: "Not a subjective 'value-coating' pasted onto neutral matter—Zuhandenheit is ontologically prior to Vorhandenheit.",
      zh: "绝非事后贴在中性物体上的“主观价值”——恰恰相反，Zuhandenheit 在存在论上先于 Vorhandenheit！",
      de: "Kein bloß subjektiver Nutzwert über neutralen Dingen — Zuhandenheit ist ursprünglicher als Vorhandenheit."
    }
  },
  {
    term: "Vorhandenheit", cat: "dasein", ref: "SZ §§ 15–16, 21", ch: "ch2",
    etym: "vor + Hand (kézelőtt-levőség / puszta tárgyiság)",
    def: {
      hu: "A dolgok elméleti, kontextusukból kiszakított, „puszta tárgyként” való megjelenése (tömeg, kiterjedés, mért adatok) — jellemzően akkor lép elő, ha a használat megakad.",
      en: "Presence-at-hand: entities viewed as decontextualized, bare objects with measurable properties—emerging derivatively when practical coping breaks down.",
      zh: "现成在手性：事物脱离实践语境后作为孤立、可测量客体（质量、广延）的显现方式——通常在日常使用受阻故障时才凸显。",
      de: "Die abgeleitete Seinsart bloß vorkommender, isolierter Dinge mit messbaren Eigenschaften — zentral für Theorie und Naturwissenschaft."
    },
    trap: {
      hu: "A nyugati filozófia (Descartes-tól a kognitivizmusig) az egész létet Vorhandenheit-nak hitte — innen ered a szubjektum–objektum csapda!",
      en: "Western metaphysics (Descartes to cognitivism) mistook Vorhandenheit for all Being—creating the subject–object trap.",
      zh: "从笛卡尔到现代认知主义，西方哲学误把 Vorhandenheit 当成全部存在，由此落入主客二元陷阱！",
      de: "Die traditionelle Metaphysik verabsolutierte Vorhandenheit zur einzigen Seinsart — das erzeugt das Subjekt-Objekt-Problem."
    }
  },
  {
    term: "Geworfenheit & Entwurf", cat: "dasein", ref: "SZ §§ 29, 31", ch: "ch3",
    etym: "geworfen (belevetettség) ↔ ent-werfen (előre-tervezés)",
    def: {
      hu: "A Dasein kettős feszültsége: mindig már bele vagyunk vetve egy nem általunk választott korba, testbe, nyelvbe (Geworfenheit / Faktizität), mégis mindig lehetőségek felé tervezzük magunkat (Entwurf).",
      en: "Dasein's dual tension: always already thrown into an unchosen era, body, and language (Geworfenheit / Faktizität), yet always projecting itself onto future possibilities (Entwurf).",
      zh: "被抛性（Geworfenheit）与筹划（Entwurf）的双重张力：我们始终已被抛入非自己选择的时代、身体与语言，但又不断向未来可能性筹划自身。",
      de: "Die Doppelspannung des Daseins: immer schon in eine ungewählte Lage geworfen (Geworfenheit / Faktizität) und zugleich sich auf Möglichkeiten entwerfend (Entwurf)."
    },
    trap: {
      hu: "Az Entwurf nem tudatos „életterv-írás”, hanem a megértés alapvető nyitottsága a „lehetségesség” (Seinkönnen) felé.",
      en: "Entwurf is not writing a conscious life-plan, but Dasein's primordial openness toward its own possibilities (Seinkönnen).",
      zh: "Entwurf 并非有意识地写一份“人生规划表”，而是 Dasein 朝向自身可能性（Seinkönnen）的源初敞开。",
      de: "Entwurf meint keinen bewussten Lebensplan, sondern das ursprüngliche Sich-verstehen aus Möglichkeiten."
    }
  },

  // --- ALLTÄGLICHKEIT, ANGST & SORGE (8) ---
  {
    term: "Mitsein & Fürsorge", cat: "everyday", ref: "SZ § 26", ch: "ch3",
    etym: "Mit + Sein (együttlét); Für + Sorge (gondoskodás másról)",
    def: {
      hu: "A Dasein eredendően társas: a világ mindig megosztott Mitwelt. Más emberekkel nem eszközként (Besorgen), hanem Fürsorge révén állunk kapcsolatban — lehet „beugró-uralkodó” vagy „előreugró-felszabadító”.",
      en: "Dasein is primordially social (Mitwelt). We relate to others via Fürsorge (solicitude)—either 'leaping in' (dominating) or 'leaping ahead' (liberating).",
      zh: "共在（Mitsein）与操持/关切（Fürsorge）：世界天生是共享的 Mitwelt。我们对待他人不是操劳器具（Besorgen），而是“代庖支配式”或“先行解放式”的 Fürsorge。",
      de: "Dasein ist ursprünglich Mitsein in einer geteilten Mitwelt. Fürsorge gegenüber Anderen ist entweder einspringend-beherrschend oder vorausspringend-befreiend."
    },
    trap: {
      hu: "Még a magány is a Mitsein hiánymódusza! Heidegger tehát nem „magányos szolipszizmust” tanít.",
      en: "Even loneliness is a deficient mode of Mitsein—Heidegger is NOT a Cartesian solipsist!",
      zh: "就连孤独也是 Mitsein 的残缺样态——海德格尔绝非孤立的唯我论者！",
      de: "Selbst Einsamkeit ist ein defizienter Modus des Mitseins — Heidegger lehrt keinen Solipsismus."
    }
  },
  {
    term: "das Man", cat: "everyday", ref: "SZ § 27", ch: "ch3",
    etym: "Neutrale Pronomen „man“ („az ember / szokás”)",
    def: {
      hu: "A mindennapiság névtelen alanya: úgy olvasunk, ítélünk, szórakozunk, „ahogy szokás”. Biztonságot és közös normát ad, de eltompítja a saját döntést (Manselbst).",
      en: "The anonymous 'They' of everydayness: we read, judge, and recoil 'as one does'. It provides shared norms and comfort while dulling personal ownership.",
      zh: "常人：日常生活的匿名主体——我们“像人们那样”阅读、评判与生活。它提供共享规范与安逸，却消磨个体自主决断（Manselbst）。",
      de: "Das anonyme Subjekt der Alltäglichkeit: Wir urteilen und handeln, „wie man es tut“. Es stiftet Normalität, nimmt aber Eigenverantwortung ab."
    },
    trap: {
      hu: "A das Man nem „a többi ostoba ember” odakint — mindannyian magunk is benne élünk, mint konstitutív Existenzial-ban!",
      en: "das Man is not 'those stupid other people'—we ourselves are constituted by it as an Existenzial.",
      zh: "das Man 绝非指“外面那些愚蠢的大众”，我们每个人自身都结构性地活在其中！",
      de: "Das Man sind nicht bloß „die anderen da draußen“ — wir selbst leben existenzial immer schon in ihm."
    }
  },
  {
    term: "Befindlichkeit & Stimmung", cat: "everyday", ref: "SZ §§ 29–30", ch: "ch3",
    etym: "Wie man sich befindet (hangoltság / ráhangoltság)",
    def: {
      hu: "A hangoltság nem belső „érzelmi színezék”, hanem alapvető világfeltáró mód: a Stimmung nyitja meg, hogyan számítanak nekünk a dolgok, még minden elméleti ítélet előtt.",
      en: "Affectedness/attunement: Stimmung is not a private inner 'feeling-tint', but the fundamental way a world matters to us prior to all cognition.",
      zh: "现身情态（Befindlichkeit）与情绪/调性（Stimmung）：情绪并非私密内在的心理色彩，而是先于一切理论判断、使世界向我们呈现利害关联的源初方式。",
      de: "Stimmung ist kein bloß innerer Gefühlszustand, sondern die ursprüngliche Weise, wie uns Welt und Geworfenheit überhaupt angehen."
    },
    trap: {
      hu: "Nincs „hangulatmentes” tiszta elme: a hűvös tudományos tárgyilagosság maga is egy sajátos Stimmung!",
      en: "There is no mood-free pure intellect: cool scientific detachment is itself a specific Stimmung!",
      zh: "不存在“毫无情绪”的纯粹理性：冷静的科学客观态度本身就是一种特定的 Stimmung！",
      de: "Es gibt kein stimmungsloses reines Denken: Selbst kühle wissenschaftliche Neutralität ist eine Stimmung."
    }
  },
  {
    term: "Verstehen, Auslegung & Rede", cat: "everyday", ref: "SZ §§ 31–34", ch: "ch3",
    etym: "Sich-auf-etwas-verstehen (érteni valamihez) → Auslegung (kibontás)",
    def: {
      hu: "A Verstehen gyakorlati képesség (Seinkönnen / Entwurf); az Auslegung kibontja a megértettet „valamiként” (hermeneutisches Als); a Rede pedig tagolja a világ értelemszerkezetét (ennek alapja a nyelv).",
      en: "Verstehen is practical know-how (projection); Auslegung articulates something 'as' something (hermeneutic As); Rede structures intelligibility, grounding spoken language.",
      zh: "领会（Verstehen）是实践的能存在（筹划）；解释（Auslegung）将其展开为“作为结构”（hermeneutisches Als）；言谈（Rede）分节意义整体，是语言的本体根基。",
      de: "Verstehen ist praktisches Sich-entwerfen; Auslegung expliziert das Verstandene als etwas (hermeneutisches Als); Rede gliedert die Verständlichkeit."
    },
    trap: {
      hu: "A hermeneutikai kör nem logikai hiba (circulus vitiosus), hanem a megértés pozitív feltétele: a helyes belépés számít (§ 32)!",
      en: "The hermeneutic circle is not a logical fallacy—what matters is entering it in the right way (§ 32).",
      zh: "诠释学循环绝非逻辑谬误，而是理解得以发生的积极条件：关键在于以正确方式进入循环（§ 32）！",
      de: "Der hermeneutische Zirkel ist kein logischer Fehler, sondern positive Bedingung des Verstehens (§ 32)."
    }
  },
  {
    term: "Gerede, Neugier, Zweideutigkeit", cat: "everyday", ref: "SZ §§ 35–37", ch: "ch3",
    etym: "A Verfallen három mindennapi alakzata",
    def: {
      hu: "Gerede: gyökértelen továbbbeszélés a dolog valódi megértése nélkül; Neugier: felületes, nyugtalan újdonsághajhászás; Zweideutigkeit: már nem különíthető el, mi valódi megértés és mi puszta látszat.",
      en: "Gerede (uprooted idle talk), Neugier (restless distraction chasing novelty), Zweideutigkeit (ambiguity blurring genuine insight from superficial chatter).",
      zh: "Gerede（无根的闲言传话）、Neugier（流连浮光掠影的好奇）、Zweideutigkeit（真假理解难分的两可状态）。",
      de: "Gerede (bodenloses Weiterreden), Neugier (ruhelose Zerstreuung am Neuen) und Zweideutigkeit (Ununterscheidbarkeit von echtem Verstehen und Schein)."
    },
    trap: {
      hu: "A mai közösségi média / hírfolyam hátborzongató előképe — de Heidegger nem moralizál, hanem strukturális diagnózist ad!",
      en: "Eerily prophetic of modern social-media feeds—yet Heidegger offers structural ontology, not moral scolding.",
      zh: "惊人地预言了当代社交媒体信息流——但海德格尔提供的是存在论结构诊断，而非道德说教！",
      de: "Erstaunlich aktuell im Zeitalter sozialer Medien — aber als ontologische Diagnose gemeint, nicht als Moralpredigt."
    }
  },
  {
    term: "Verfallen", cat: "everyday", ref: "SZ § 38", ch: "ch3",
    etym: "ver-fallen (beleveszés / belemerülés a világba)",
    def: {
      hu: "A Dasein szerkezeti hajlama arra, hogy elmerüljön a mindennapi ügyekben és a das Man-ban, elfordulva saját legbelsőbb lehetőségeitől.",
      en: "Fallenness: Dasein's structural tendency to absorb itself into everyday concerns and das Man, fleeing from its ownmost possibilities.",
      zh: "沉沦：Dasein 沉溺于日常事务与 das Man、逃避自身最本己可能性的存在论倾向。",
      de: "Die strukturelle Tendenz des Daseins, in der besorgten Welt und im Man aufzugehen und vor dem eigentlichen Selbstseinkönnen zu fliehen."
    },
    trap: {
      hu: "NEM teológiai bűnbeesés (Sündenfall) és nem „alacsonyabb erkölcsi szint” — a Dasein alapszerkezetéhez tartozik.",
      en: "NOT theological 'Fall of Man' or moral corruption—it belongs structurally to everyday Dasein.",
      zh: "绝非神学“堕落”或道德败坏，而是日常 Dasein 固有的存在结构。",
      de: "Kein theologischer Sündenfall und keine moralische Wertung, sondern ein Existenzial."
    }
  },
  {
    term: "Angst & Unheimlichkeit", cat: "everyday", ref: "SZ § 40", ch: "ch4",
    etym: "Angst (tárgy nélküli szorongás) → Un-heimlichkeit (nem-otthon-levés)",
    def: {
      hu: "Alaphangulat (Grundbefindlichkeit), amelyben minden hétköznapi jelentés elsüllyed: a Dasein a „semmi” és a puszta In-der-Welt-sein előtt találja magát, kitépve a das Man hamis otthonosságából.",
      en: "A fundamental attunement where all everyday utility collapses: Dasein faces 'nothing' and bare In-der-Welt-sein, jolted out of das Man's cozy familiarity into Unheimlichkeit.",
      zh: "基本现身情态：一切日常意义骤然滑落，Dasein 在“无”与赤裸的 In-der-Welt-sein 面前惊醒，脱离 das Man 的虚假安逸而体验到 Unheimlichkeit（无家可归感）。",
      de: "Grundbefindlichkeit, in der jede alltägliche Bewandtnis versinkt: Das Dasein erfährt das Un-zuhause (Unheimlichkeit) und wird für die Eigentlichkeit frei."
    },
    trap: {
      hu: "Ne téveszd össze a konkrét tárgyú Furcht-tal (félelem) vagy klinikai pánikkal: az Angst itt felszabadító ontológiai tükör!",
      en: "Distinct from object-directed Furcht (fear) or clinical panic—Angst acts as a liberating ontological wake-up call.",
      zh: "不同于指向具体对象的 Furcht（恐惧）或临床焦虑症——Angst 在此是解放性的存在论警钟！",
      de: "Nicht mit objektgerichteter Furcht oder klinischer Panik verwechseln: Angst ist ontologisch aufschließend."
    }
  },
  {
    term: "Sorge", cat: "everyday", ref: "SZ §§ 41–42", ch: "ch4",
    etym: "lat. Cura (Hyginus-mese) — a Dasein lételemének egysége",
    def: {
      hu: "A Dasein létének összefoglaló neve: „Sich-vorweg-schon-sein-in-(der-Welt-) als Sein-bei (innerweltlich begegnendem Seienden)” — egyesíti az Entwurf, a Geworfenheit és a Verfallen pilléreit.",
      en: "Care—the unified ontological formula for Dasein's Being: 'ahead-of-itself-being-already-in-(the-world) as being-alongside (intraworldly entities)', uniting Entwurf, Geworfenheit, and Verfallen.",
      zh: "操心：Dasein 存在的总公式——“先行于自身—已经在（世界中）—作为寓于（世内照面存在者）的存在”，统一了 Entwurf、Geworfenheit 与 Verfallen。",
      de: "Das einheitliche Sein des Daseins: „Sich-vorweg-schon-sein-in-(der-Welt-) als Sein-bei“ — die Einheit von Entwurf, Geworfenheit und Verfallen."
    },
    trap: {
      hu: "Nem hétköznapi „gond/aggódás” — még a gondtalan vidámság is a Sorge egyik módusza, mert a Dasein-nek számít a saját léte!",
      en: "Not everyday worry—even carefree joy is a mode of Sorge because Dasein's Being always matters to it.",
      zh: "绝非日常的“发愁”——即便无忧无虑的快乐也是 Sorge 的一种方式，因为 Dasein 始终关切自身存在！",
      de: "Keine bloße Besorgnis: Selbst Sorglosigkeit und Heiterkeit sind Modi der ontologischen Sorge."
    }
  },

  // --- TOD, GEWISSEN & ZEITLICHKEIT (7) ---
  {
    term: "Sein-zum-Tode & Vorlaufen", cat: "temporality", ref: "SZ §§ 46–53", ch: "ch5",
    etym: "Sein zum Ende; Vorlaufen = előrefutás a lehetőségbe",
    def: {
      hu: "A halál nem távoli jövőbeli „esemény”, hanem a Dasein legbelsőbb, megosztani nem lehetett lehetősége. A Vorlaufen e végesség nyílt vállalása, amely szabaddá tesz a hiteles életre.",
      en: "Death is not a distant future event, but Dasein's ownmost, non-relational possibility. Vorlaufen (anticipation) openly faces finitude, freeing Dasein for authentic life.",
      zh: "向死而在与先行（Vorlaufen）：死亡不是遥远的生理终点事件，而是 Dasein 最本己、不可替代的可能性；Vorlaufen 坦然直面有限性，解放出本真生活。",
      de: "Der Tod ist kein bloß ausstehendes Ereignis, sondern die eigenste, unüberholbare Möglichkeit. Vorlaufen bedeutet, diese Endlichkeit frei zu übernehmen."
    },
    trap: {
      hu: "Semmi köze öngyilkossághoz vagy beteges halálkultuszhoz — éppen a halál elkendőzésének („az ember egyszer meghal”) ellenszere!",
      en: "Nothing to do with suicide or morbid obsession—it counters das Man's tranquilizing 'one dies eventually'.",
      zh: "与轻生或病态死亡崇拜毫无关系，它破除的是 das Man“人总有一死”的麻痹逃避！",
      de: "Weder Todessehnsucht noch Suizid — sondern Gegenmittel gegen die beruhigende Verdrängung des Man."
    }
  },
  {
    term: "Eigentlichkeit vs. Uneigentlichkeit", cat: "temporality", ref: "SZ §§ 9, 54–60", ch: "ch5",
    etym: "eigen (saját) → sajátjává tett vs. átvett/elidegenedett létezés",
    def: {
      hu: "Eigentlichkeit: amikor a Dasein nem a das Man sablonjait ismétli, hanem tudatosan, felelősen magára vállalja véges lehetőségeit. Uneigentlichkeit: a mindennapi beleveszés a „szokásba”.",
      en: "Authenticity vs. Inauthenticity: owning and choosing one's finite possibilities resolutely rather than drifting in das Man's borrowed templates.",
      zh: "本真性 vs 非本真性：决断性地承接并自主选择自身有限可能性，还是随波逐流于 das Man 的现成模板。",
      de: "Eigentlichkeit heißt, die eigenen endlichen Möglichkeiten selbst zu ergreifen statt sich im Man zu verlieren."
    },
    trap: {
      hu: "Az Eigentlichkeit nem végleges, szent állapot és nem kivonulás a társadalomból — mindig csak a mindennapi Uneigentlichkeit módosítása (§ 27)!",
      en: "Not a permanent saintly state or withdrawal from society—it is always an existentiell modification of everyday das Man.",
      zh: "本真性不是一劳永逸的圣人状态或隐居避世，而是对日常 das Man 状态的持续生存修正！",
      de: "Kein dauerhafter Heiligenzustand und keine Weltflucht, sondern eine existenzielle Modifikation des Man."
    }
  },
  {
    term: "Gewissen, Ruf & Schuld", cat: "temporality", ref: "SZ §§ 54–59", ch: "ch5",
    etym: "Ruf im Modus des Schweigens; Schuld = Grundsein einer Nichtigkeit",
    def: {
      hu: "A lelkiismeret (Gewissen) csendes hívása (Ruf) visszaszólítja a Dasein-t a das Man zajából, és szembesíti ontológiai adósságával/végességével (Schuld = nem mi teremtettük magunkat, és minden választás kizár más utakat).",
      en: "Conscience's silent call (Ruf) pulls Dasein out of das Man's noise, confronting it with ontological Schuld (finitude: not being one's own ground, and every choice excluding alternatives).",
      zh: "良知（Gewissen）在沉默中发出呼唤（Ruf），将 Dasein 从 das Man 喧嚣中召回，直面存在论罪责（Schuld：有限性、无法自造根基、选择即排除）。",
      de: "Der schweigende Ruf des Gewissens holt das Dasein aus dem Man zurück und konfrontiert es mit der ontologischen Schuld (Nichtigkeit endlicher Wahl)."
    },
    trap: {
      hu: "Az ontológiai Schuld minden konkrét erkölcsi vétséget megelőz — ez teszi egyáltalán lehetővé a felelősséget!",
      en: "Ontological Schuld precedes every concrete moral fault—it is the condition that makes responsibility possible.",
      zh: "存在论 Schuld 先于一切具体道德过失——正是它使道德责任成为可能！",
      de: "Ontologische Schuld liegt jeder konkreten moralischen Verfehlung voraus und ermöglicht erst Verantwortung."
    }
  },
  {
    term: "Entschlossenheit", cat: "temporality", ref: "SZ §§ 60, 62", ch: "ch5",
    etym: "ent-schlossen = meg-nyitott (Erschlossenheit legteljesebb alakja)",
    def: {
      hu: "A Dasein legteljesebb nyitottsága és elszántsága: a halállal és végességgel való szembenézésből születő, helyzetre érzékeny, felelős cselekvés (vorlaufende Entschlossenheit).",
      en: "Resoluteness: Dasein's highest disclosedness—lucid, situation-responsive self-ownership forged through facing death and finitude (vorlaufende Entschlossenheit).",
      zh: "决断：Dasein 最本真的敞开状态——直面死亡与有限性而生成的、对具体处境高度清醒且负责的自主行动（vorlaufende Entschlossenheit）。",
      de: "Die eigentliche Erschlossenheit des Daseins: klares, situationsbewusstes Ergreifen der eigenen Endlichkeit (vorlaufende Entschlossenheit)."
    },
    trap: {
      hu: "Nem vak, makacs akaratosság! Az Ent-schlossenheit szó szerint nyitottságot jelent: kész az újratervezésre is (§ 62).",
      en: "Not blind stubborn willpower! Ent-schlossenheit literally means 'un-closedness'—remaining open to retracting commitments (§ 62).",
      zh: "绝非盲目固执的蛮干！Ent-schlossenheit 字面意为“解开封闭”，意味着对处境保持开放并随时准备修正！",
      de: "Kein blinder Dezisionismus: Ent-schlossenheit bedeutet Offenheit, die sich auch zurücknehmen kann (§ 62)."
    }
  },
  {
    term: "Zeitlichkeit & Ekstasen", cat: "temporality", ref: "SZ §§ 65–71", ch: "ch6",
    etym: "griech. ekstasis = kilépés önmagából (Zukunft / Gewesenheit / Gegenwart)",
    def: {
      hu: "A Sorge ontológiai értelme: az idő nem pontszerű „most”-ok sora, hanem három egymásba fonódó „kilépés” (Ekstasen) egysége — a Zukunft (jövő) elsőbbségével, amely felébreszti a Gewesenheit-ot (múlt/volt-lét) és megnyitja az Augenblick-ot (hiteles jelen).",
      en: "The ontological meaning of Sorge: time is not a line of clock-nows, but three interwoven ecstases—led by Zukunft (future), which retrieves Gewesenheit (having-been) and opens the Augenblick (moment of vision).",
      zh: "时间性（Zeitlichkeit）与三大出神（Ekstasen）：Sorge 的存在论意义。时间不是点状“现在”的串联，而是由 Zukunft（将来）引领、领回 Gewesenheit（曾在）并敞开 Augenblick（瞬间）的三维统一。",
      de: "Der ontologische Sinn der Sorge: Zeit ist keine Jetzt-Reihe, sondern die Einheit dreier Ekstasen — mit Primat der Zukunft, die Gewesenheit holt und den Augenblick öffnet."
    },
    trap: {
      hu: "A múlt nem „halott múlás” (Vergangenheit), hanem élő Gewesenheit („volt-levőség”), amelyet a jövő felől újra és újra feldolgozunk!",
      en: "Dasein's past is not dead Vergangenheit, but living Gewesenheit continually retrieved from the future.",
      zh: "Dasein 的过去不是死去的 Vergangenheit，而是不断从将来重新激活的 Gewesenheit（曾在）！",
      de: "Die Vergangenheit des Daseins ist nicht totes Vorbei, sondern lebendige Gewesenheit aus der Zukunft."
    }
  },
  {
    term: "Innerzeitigkeit", cat: "temporality", ref: "SZ §§ 78–82", ch: "ch6",
    etym: "Inner-zeit-igkeit (időn-belüliség / vulgáris óraidő)",
    def: {
      hu: "A hétköznapi, mérhető, lineáris óraidő (Arisztotelész Fizika IV. óta: végtelen, egyforma „most”-ok sorozata) — Heidegger szerint ez az eredeti Zeitlichkeit-ból levezetett, elszegényített időfogalom.",
      en: "Vulgar, measurable linear clock-time (since Aristotle's Physics IV: an endless sequence of uniform 'nows')—shown by Heidegger to be derived from primordial Zeitlichkeit.",
      zh: "时间之内性（流俗钟表时间）：自亚里士多德《物理学》第四卷以来被视为均匀“现在”的线性序列——海德格尔揭示它只是从源初 Zeitlichkeit 派生出的扁平时间。",
      de: "Die messbare, lineare Uhrzeit als endlose Jetzt-Folge (seit Aristoteles) — ein abgeleiteter, nivellierter Modus der ursprünglichen Zeitlichkeit."
    },
    trap: {
      hu: "Heidegger nem tagadja az órák gyakorlati hasznát, csak azt, hogy a fizikai óraidő lenne a létezés legmélyebb ideje.",
      en: "Heidegger does not reject clocks for daily scheduling—he rejects reducing existential time to clock-ticks.",
      zh: "海德格尔并不否认钟表的实用价值，而是反对把物理钟表时间当成最源初的生存时间。",
      de: "Uhrzeit bleibt praktisch nützlich, darf aber nicht für die ursprünglichste Zeit gehalten werden."
    }
  },
  {
    term: "Geschichtlichkeit (Erbe, Schicksal, Geschick)", cat: "temporality", ref: "SZ §§ 72–77", ch: "ch6",
    etym: "Geschichte ← geschehen (történés)",
    def: {
      hu: "A Dasein születés és halál közötti történeti feszülése: az átvett örökség (Erbe) szabad, ismétlő (Wiederholung) vállalása egyéni sorsként (Schicksal) és közösségi küldetésként (Geschick).",
      en: "Historicity: Dasein's stretching between birth and death, creatively retrieving inherited possibilities (Erbe) as individual fate (Schicksal) and shared generational destiny (Geschick).",
      zh: "历史性（Geschichtlichkeit）：Dasein 在生与死之间伸展，通过创造性重演（Wiederholung）承接传统遗产（Erbe），构成个体命运（Schicksal）与共同体天命（Geschick）。",
      de: "Die Erstreckung des Daseins zwischen Geburt und Tod: wiederholende Übernahme des Erbes als eigenes Schicksal und gemeinschaftliches Geschick."
    },
    trap: {
      hu: "A § 74 „Volk” és „Geschick” passzusai később politikailag veszélyesen kisajátíthatónak bizonyultak 1933-ban (lásd 9. fejezet!).",
      en: "Watch carefully: § 74's language of Volk and Geschick later proved dangerously vulnerable to Heidegger's 1933 political turn (see Ch. 9).",
      zh: "需高度警惕：第74节关于 Volk（民族）与 Geschick 的论述后来在1933年沦为政治失足的危险通道（详见第9章）。",
      de: "Kritisch lesen: Die Rede von „Volk“ und „Geschick“ in § 74 erwies sich 1933 als politisch hochgradig anfällig (siehe Kap. 9)."
    }
  },

  // --- KEHRE, WAS HEISST DENKEN? & TECHNIK (6) ---
  {
    term: "Kehre & Ereignis", cat: "kehre", ref: "1930-as évektől / GA 65", ch: "ch6",
    etym: "Kehre = fordulat; Er-eignis = sajátjává történés / az ős-esemény",
    def: {
      hu: "A Sein und Zeit utáni nagy perspektívaváltás: már nem a Dasein felől kérdezünk a Sein-re, hanem maga a Sein történeti feltárulása (Ereignis / Seinsgeschichte) szólítja meg és „teszi magáévá” az embert.",
      en: "The post-Sein-und-Zeit turn: instead of approaching Sein from Dasein's projection, thinking listens to how Being's historical event of appropriation (Ereignis) addresses humans.",
      zh: "转向（Kehre）与本有/事件（Ereignis）：《Sein und Zeit》之后的重大视角转换——不再从 Dasein 筹划去问存在，而是倾听存在自身的历史性居有事件（Ereignis）如何召唤人类。",
      de: "Der Perspektivenwechsel nach Sein und Zeit: nicht mehr vom Dasein zum Sein, sondern vom geschichtlichen Ereignis des Seins her zum Menschen."
    },
    trap: {
      hu: "Nem „Heidegger I” megtagadása, hanem ugyanannak a Seinsfrage-nak a megfordított, mélyebb folytatása!",
      en: "Not a repudiation of 'Heidegger I', but a reversed, deeper continuation of the very same Seinsfrage.",
      zh: "绝非全盘推翻早期海德格尔，而是对同一 Seinsfrage 的反转与深化！",
      de: "Kein Bruch mit der Seinsfrage, sondern deren vertiefte Umkehrung."
    }
  },
  {
    term: "Lichtung", cat: "kehre", ref: "SZ § 28 / Kehre", ch: "ch8",
    etym: "Waldlichtung (erdei tisztás: „licht” = szabad/nyitott tér, nem csak fény)",
    def: {
      hu: "Az erdei tisztás: az a nyitott, szabad térköz, amelyben egyáltalán fény és árnyék, jelenlét és távollét, dolog és szó megjelenhet.",
      en: "The forest clearing: the open free space in which light and shadow, presence and absence, things and words can first appear.",
      zh: "林中空地/澄明（Lichtung）：森林中敞开的空隙，光与影、在场与缺席、事物与言辞唯有在此敞开之境中才得以显现。",
      de: "Die Waldlichtung: jener offene Freiraum, in dem Licht und Dunkel, Anwesenheit und Abwesenheit überhaupt erst spielen können."
    },
    trap: {
      hu: "A „licht” alapszó itt elsősorban „ritkított, nyitott szabad teret” jelent (mint a tisztás az erdőben), nem puszta reflektorfényt!",
      en: "Rooted in 'making open/free' (like clearing trees in a forest), not merely shining a bright spotlight!",
      zh: "词根原义是“疏通、敞开”（如伐木开辟林中空地），而不仅仅是“照亮”！",
      de: "„Licht“ meint hier primär „offen, gelichtet“ (wie eine Waldlichtung), nicht bloß helles Scheinwerferlicht."
    }
  },
  {
    term: "Entzug & Sprung", cat: "kehre", ref: "Was heißt Denken? I", ch: "ch7",
    etym: "Ent-zug (visszahúzódás → Zug = vonzás); Sprung (ugrás)",
    def: {
      hu: "A legmélyebb megfontolandó elvonul előlünk (Entzug), ám épp e visszahúzódással vonz bennünket a gondolkodásba (Zug). A tudomány és a gondolkodás között nincs híd — csak Sprung (ugrás).",
      en: "What is most thought-provoking withdraws (Entzug), yet in withdrawing draws us along (Zug). Between science and thinking there is no bridge—only a Sprung (leap).",
      zh: "退隐（Entzug）与跳跃（Sprung）：最值得思者向我们退隐，却正以退隐牵引（Zug）我们进入思；科学与思之间没有桥梁，唯有 Sprung（跳跃）。",
      de: "Das Zu-Denkende entzieht sich uns (Entzug) und zieht uns gerade dadurch an (Zug); von der Wissenschaft ins Denken führt kein Übergang, nur der Sprung."
    },
    trap: {
      hu: "A Sprung nem irracionális vakhit, hanem a megszokott reprezentatív sémák (Vorstellen) elengedése.",
      en: "Sprung is not irrational blind faith, but stepping out of rigid representational habits (Vorstellen).",
      zh: "Sprung 不是非理性盲信，而是跳出僵化的表象思维（Vorstellen）。",
      de: "Der Sprung ist kein irrationaler Akt, sondern das Verlassen bloß vorstellenden Rechnens."
    }
  },
  {
    term: "Denken ist Danken (Gedanc)", cat: "kehre", ref: "Was heißt Denken? II", ch: "ch8",
    etym: "Ahd. Gedanc / engl. thanc → Denken, Gedächtnis, Danken",
    def: {
      hu: "A gondolkodás eredendően nem kalkuláló birtoklás, hanem odaadó emlékezés (Gedächtnis / Andacht) és köszönet (Danken) azért, hogy egyáltalán megnyílik számunkra a világ.",
      en: "Thinking is originally not calculating control, but gathered devotion (Gedächtnis / Andacht) and thanksgiving (Danken) for the gift of our endowment.",
      zh: "思即感恩（Denken ist Danken）：思本源上不是算计掌控，而是虔敬聚集的追忆（Gedächtnis / Andacht）与对赐予的感恩（Danken）。",
      de: "Denken ist ursprünglich kein rechnendes Verfügen, sondern sammelnde Andacht (Gedächtnis) und Dank (Danken) für das uns Zugesprochene."
    },
    trap: {
      hu: "A Gedächtnis itt nem mechanikus magolás/memória, hanem a szív és figyelem összegyűjtött jelenléte (Andenken).",
      en: "Gedächtnis here is not rote data storage, but heartfelt, gathered recollection (Andenken).",
      zh: "此处的 Gedächtnis 不是机械背诵存储器，而是全心聚集的追念（Andenken）。",
      de: "Gedächtnis meint hier keinen Datenspeicher, sondern gesammelte Andacht des Herzens."
    }
  },
  {
    term: "Ge-stell & Bestand", cat: "kehre", ref: "Technik (1953)", ch: "ch8",
    etym: "stellen: bestellen (rendelni), her-stellen, ver-stellen → Ge-stell",
    def: {
      hu: "A modern technika lényege: az az egyetemes „beállító” keret (Ge-stell), amely minden természeti jelenséget — a Rajnától az emberi munkaerőig — lehívható energia- és nyersanyag-készletté (Bestand) alakít.",
      en: "Enframing (Ge-stell): the essence of modern technology that challenges forth everything—from the Rhine River to 'human resources'—as disposable standing-reserve (Bestand).",
      zh: "座架（Ge-stell）与持存物（Bestand）：现代技术的本质，强迫一切自然万物乃至“人力资源”都化作随时待命调度的能源与库存（Bestand）。",
      de: "Das Wesen der modernen Technik: jenes herausfordernde Versammeln (Ge-stell), das Natur und Mensch zum bloß abrufbaren Bestand degradiert."
    },
    trap: {
      hu: "Heidegger NEM gépellenes luddita: nem az okostelefont vagy az erőművet kell szétverni, hanem a Ge-stell kizárólagosságát megtörni (Gelassenheit)!",
      en: "Heidegger is NOT a Luddite demanding we smash machines—we must say 'yes' and 'no' to devices (Gelassenheit) while breaking Ge-stell's monopoly.",
      zh: "海德格尔绝非反机器的卢德分子：我们不是要砸毁机器，而是要以 Gelassenheit（泰然任之）打破 Ge-stell 对存在理解的垄断！",
      de: "Kein Maschinenstürmertum: Es geht nicht um Abschaffung der Technik, sondern um ein freies Verhältnis zu ihr (Gelassenheit)."
    }
  },
  {
    term: "Gelassenheit & Geviert", cat: "kehre", ref: "1951–1959", ch: "ch8",
    etym: "Sein-lassen (lenni-hagyás); Geviert = Erde, Himmel, Göttliche, Sterbliche",
    def: {
      hu: "Gelassenheit: az erőszakos kisajátítás elengedése („igen” és „nem” a technikai eszközökre) és nyitottság a titok felé. A Geviert a dolgok négyes összjátékában (föld, ég, isteniek, halandók) történő lakozás.",
      en: "Gelassenheit (releasement): saying 'yes' and 'no' to technical devices while letting things be (Sein-lassen). Geviert is poetic dwelling inside the fourfold of earth, sky, divinities, and mortals.",
      zh: "泰然任之（Gelassenheit）与四重整体（Geviert）：对技术器物既说“是”又说“不”，让物如其所是（Sein-lassen）；Geviert 则是天、地、神、人四重镜像中的诗意栖居。",
      de: "Gelassenheit verbindet den gelassenen Gebrauch der Technik mit der Offenheit für das Geheimnis; im Geviert (Erde, Himmel, Göttliche, Sterbliche) ereignet sich echtes Wohnen."
    },
    trap: {
      hu: "A Gelassenheit nem passzív közöny vagy tehetetlenség, hanem magasabb, nem-akaratlagos figyelem!",
      en: "Gelassenheit is not lazy passivity or apathy, but a disciplined, non-willful attentiveness.",
      zh: "Gelassenheit 绝非消极冷漠或听天由命，而是一种超越意志掌控的更高清醒！",
      de: "Gelassenheit ist keine träge Passivität, sondern höchste, nicht-wollende Wachheit."
    }
  }
];

// 10 Core Theses synthesizing ALL 4 books
window.HEIDEGGER.theses = [
  {
    id: "ht1", code: "Tézis 1", pillar: "Seinsfrage", chRef: "0–I. fej. / SZ §§ 1–8", ch: "ch0",
    statement: {
      hu: "A nyugati filozófia 2500 éve elfeledte az alapvető kérdést (Seinsfrage), mert összetévesztette a Sein-t (maga a lét) a Seiendes-szel (az egyes létező dolgokkal) — ez az ontologische Differenz eltakarása és a Seinsvergessenheit.",
      en: "For 2,500 years Western philosophy forgot the Seinsfrage by collapsing Sein (Being) into Seiendes (beings)—concealing the ontologische Differenz in Seinsvergessenheit.",
      zh: "西方哲学两千五百年来遗忘了 Seinsfrage，因为它反复将 Sein 混同于 Seiendes，遮蔽了 ontologische Differenz，陷入 Seinsvergessenheit。",
      de: "Die abendländische Metaphysik hat seit 2500 Jahren die Seinsfrage vergessen, indem sie das Sein mit dem Seienden verwechselte (Verdeckung der ontologischen Differenz)."
    },
    evidence: {
      hu: "Sein und Zeit §§ 1–6 (a 3 előítélet: a lét „legáltalánosabb”, „definiálhatatlan”, „magától értetődő”); Steiner 1. fej.; Jean Grondin (Rentsch 1. fej.).",
      en: "Sein und Zeit §§ 1–6 (the 3 prejudices about Being); George Steiner Ch. I; Jean Grondin in Rentsch Ch. 1.",
      zh: "依据：《Sein und Zeit》§§ 1–6（关于存在的三大偏见）；Steiner 第一章；Jean Grondin（Rentsch 第1章）。",
      de: "Sein und Zeit §§ 1–6 (die drei Vorurteile über das Sein); George Steiner Kap. I; Jean Grondin im Rentsch-Band Kap. 1."
    }
  },
  {
    id: "ht2", code: "Tézis 2", pillar: "In-der-Welt-sein", chRef: "II. fej. / SZ §§ 9–24", ch: "ch2",
    statement: {
      hu: "Az ember (Dasein) nem elszigetelt karteziánus „tudatdoboz”, amely utólag bizonygatja a külvilágot, hanem eleve In-der-Welt-sein: a gyakorlati bánásmód (Zuhandenheit / Umsicht) mélyebb és eredetibb, mint az elméleti tárgy-szemlélés (Vorhandenheit).",
      en: "Human existence (Dasein) is never a Cartesian 'mind-box' proving an external world, but primordially In-der-Welt-sein: practical coping (Zuhandenheit / Umsicht) precedes detached theoretical staring (Vorhandenheit).",
      zh: "人（Dasein）绝非孤立的笛卡尔“意识黑箱”，而是源初的 In-der-Welt-sein：实践操持（Zuhandenheit / Umsicht）先于抽离的理论对象化（Vorhandenheit）。",
      de: "Das Dasein ist kein weltloses Bewusstsein (Descartes), sondern ursprünglich In-der-Welt-sein: Umsichtige Zuhandenheit geht der theoretischen Vorhandenheit voraus."
    },
    evidence: {
      hu: "Sein und Zeit §§ 12–24 (kalapács-elemzés, Zeug, Bewandtnisganzheit); Franco Volpi (praxis ontologizálása, Rentsch 2. fej.); Hubert Dreyfus (Descartes és kognitivizmus kritikája, Rentsch 4. fej.).",
      en: "Sein und Zeit §§ 12–24 (hammer analysis, Zeug, Bewandtnisganzheit); Franco Volpi (Rentsch Ch. 2); Hubert Dreyfus's anti-Cartesianism & AI critique (Rentsch Ch. 4).",
      zh: "依据：《Sein und Zeit》§§ 12–24（锤子分析、Zeug、Bewandtnisganzheit）；Franco Volpi（Rentsch 第2章）；Hubert Dreyfus 反笛卡尔与反认知主义（Rentsch 第4章）。",
      de: "Sein und Zeit §§ 12–24 (Hammer-Analyse, Zeug, Bewandtnisganzheit); Franco Volpi (Kap. 2) & Hubert Dreyfus (Kap. 4) im Rentsch-Band."
    }
  },
  {
    id: "ht3", code: "Tézis 3", pillar: "Alltäglichkeit", chRef: "III. fej. / SZ §§ 25–38", ch: "ch3",
    statement: {
      hu: "Mindennapi életünket (Alltäglichkeit) a névtelen das Man uralja a Gerede, Neugier és Zweideutigkeit (Verfallen) révén; ugyanakkor hangoltságunk (Befindlichkeit / Stimmung), megértésünk (Verstehen) és beszédünk (Rede) már mindig feltár egy megosztott világot (Mitsein).",
      en: "Everyday Alltäglichkeit is dominated by the anonymous das Man via Gerede, Neugier, and Zweideutigkeit (Verfallen); yet Befindlichkeit (Stimmung), Verstehen, and Rede always already disclose a shared Mitwelt.",
      zh: "日常 Alltäglichkeit 通过 Gerede、Neugier、Zweideutigkeit（Verfallen）受制于匿名 das Man，但 Befindlichkeit（Stimmung）、Verstehen 与 Rede 始终共同敞开着共享世界（Mitsein）。",
      de: "Die Alltäglichkeit steht unter der Herrschaft des Man (Gerede, Neugier, Zweideutigkeit / Verfallen), während Befindlichkeit, Verstehen und Rede immer schon eine geteilte Mitwelt erschließen."
    },
    evidence: {
      hu: "Sein und Zeit §§ 25–38; Thomas Rentsch: Hermeneutik der Alltäglichkeit (Rentsch 5. fej.); Steiner 2. fej.",
      en: "Sein und Zeit §§ 25–38; Thomas Rentsch on Hermeneutics of Everydayness (Rentsch Ch. 5); Steiner Ch. II.",
      zh: "依据：《Sein und Zeit》§§ 25–38；Thomas Rentsch（第5章，日常性诠释学）；Steiner 第二章。",
      de: "Sein und Zeit §§ 25–38; Thomas Rentsch: Hermeneutik der Alltäglichkeit (Kap. 5); Steiner Kap. II."
    }
  },
  {
    id: "ht4", code: "Tézis 4", pillar: "Angst, Sorge & Alētheia", chRef: "IV. fej. / SZ §§ 39–44", ch: "ch4",
    statement: {
      hu: "A tárgy nélküli Angst leleplezi az Unheimlichkeit-ot és láthatóvá teszi a Dasein teljes alapszerkezetét: a Sorge-t (Entwurf + Geworfenheit + Sein-bei). Az igazság pedig eredendően nem kijelentés-megfelelés, hanem Alētheia (Unverborgenheit / Erschlossenheit).",
      en: "Objectless Angst discloses Unheimlichkeit and lays bare Dasein's unified Being as Sorge (Entwurf + Geworfenheit + Sein-bei). Truth is primordially not correspondence, but Alētheia (Unverborgenheit / Erschlossenheit).",
      zh: "无对象的 Angst 揭示 Unheimlichkeit，令 Dasein 整体结构呈现为 Sorge（筹划+被抛+寓世）；真理源初上不是命题符合，而是 Alētheia（无蔽/去蔽）。",
      de: "Die objektlose Angst erschließt die Unheimlichkeit und legt das Sein des Daseins als Sorge frei; Wahrheit ist ursprünglich nicht adaequatio, sondern Alētheia (Unverborgenheit)."
    },
    evidence: {
      hu: "Sein und Zeit §§ 39–44 (Hyginus Cura-meséje, külvilág-botrány cáfolata, igazságelemzés); Rentsch 6. fej.",
      en: "Sein und Zeit §§ 39–44 (Hyginus's Cura fable, dismantling the external-world scandal, § 44 truth); Rentsch Ch. 6.",
      zh: "依据：《Sein und Zeit》§§ 39–44（许癸努斯 Cura 寓言、反驳外部世界丑闻、§ 44 真理分析）；Rentsch 第6章。",
      de: "Sein und Zeit §§ 39–44 (Cura-Fabel, Realitätsproblem, § 44 Wahrheit); Rentsch-Band Kap. 6."
    }
  },
  {
    id: "ht5", code: "Tézis 5", pillar: "Tod & Eigentlichkeit", chRef: "V. fej. / SZ §§ 45–60", ch: "ch5",
    statement: {
      hu: "A saját, helyettesíthetetlen végesség (Sein-zum-Tode) nyílt vállalása (Vorlaufen) és a lelkiismeret csendes hívása (Ruf des Gewissens / ontológiai Schuld) teszi lehetővé a das Man-ból való kiszakadást: a vorlaufende Entschlossenheit-ot (Eigentlichkeit).",
      en: "Openly anticipating one's own irreplaceable finitude (Sein-zum-Tode / Vorlaufen) and answering conscience's silent call (Ruf des Gewissens / ontological Schuld) enable authentic self-ownership (vorlaufende Entschlossenheit).",
      zh: "坦然先行面对不可替代的有限性（Sein-zum-Tode / Vorlaufen），并回应良知沉默的呼唤（Ruf des Gewissens / 存在论 Schuld），方能挣脱 das Man 而达致本真决断（vorlaufende Entschlossenheit）。",
      de: "Das Vorlaufen in die unvertretbare Endlichkeit (Sein-zum-Tode) und das Hören auf den schweigenden Ruf des Gewissens (Schuld) erschließen die vorlaufende Entschlossenheit (Eigentlichkeit)."
    },
    evidence: {
      hu: "Sein und Zeit §§ 45–60; Anton Hügli & Byung-Chul Han (a halál 5 jegye, Rentsch 7. fej.); Andreas Luckner (Eigentlichkeit és etika, Rentsch 8. fej.).",
      en: "Sein und Zeit §§ 45–60; Anton Hügli & Byung-Chul Han on the 5 marks of death (Rentsch Ch. 7); Andreas Luckner on Eigentlichkeit & ethics (Rentsch Ch. 8).",
      zh: "依据：《Sein und Zeit》§§ 45–60；Hügli 与韩炳哲（死亡五特征，Rentsch 第7章）；Luckner（本真性与伦理，Rentsch 第8章）。",
      de: "Sein und Zeit §§ 45–60; Hügli/Byung-Chul Han (Kap. 7) und Andreas Luckner (Kap. 8) im Rentsch-Band."
    }
  },
  {
    id: "ht6", code: "Tézis 6", pillar: "Zeitlichkeit & Fragment", chRef: "VI. fej. / SZ §§ 61–83", ch: "ch6",
    statement: {
      hu: "A Sorge végső ontológiai értelme az ekstatikus Zeitlichkeit (Zukunft–Gewesenheit–Gegenwart), amely megalapozza a Geschichtlichkeit-ot és leleplezi a lineáris óraidő (Innerzeitigkeit) másodlagosságát — ám a Sein und Zeit III. szakasza („Zeit und Sein”) a metafizika nyelvének korlátai miatt megszakadt.",
      en: "The ontological meaning of Sorge is ecstatic Zeitlichkeit (Zukunft–Gewesenheit–Gegenwart), grounding Geschichtlichkeit and showing clock-time (Innerzeitigkeit) to be derivative—yet Div. III ('Zeit und Sein') broke off against the limits of metaphysical language.",
      zh: "Sorge 的终极存在论意义是出神的 Zeitlichkeit（将来–曾在–当下），它奠基了 Geschichtlichkeit 并揭示钟表时间（Innerzeitigkeit）的派生性；但第三篇“Zeit und Sein”受限于形而上学语言而中断。",
      de: "Der Sinn der Sorge ist die ekstatische Zeitlichkeit (Zukunft–Gewesenheit–Gegenwart), aus der Geschichtlichkeit und abgeleitete Innerzeitigkeit entspringen — doch Abschnitt I.3 scheiterte an der Sprache der Metaphysik."
    },
    evidence: {
      hu: "Sein und Zeit §§ 61–83; Marion Heinz (9. fej.), Thomas Rentsch (10. fej.), Hans-Helmuth Gander (11. fej.), Theodore Kisiel (12. fej.) és Dieter Thomä (13. fej.).",
      en: "Sein und Zeit §§ 61–83; Marion Heinz (Ch. 9), Thomas Rentsch (Ch. 10), Hans-Helmuth Gander (Ch. 11), Theodore Kisiel (Ch. 12), and Dieter Thomä (Ch. 13) in Rentsch.",
      zh: "依据：《Sein und Zeit》§§ 61–83；Heinz（第9章）、Rentsch（第10章）、Gander（第11章）、Kisiel（第12章）与 Thomä（第13章）。",
      de: "Sein und Zeit §§ 61–83; Heinz (Kap. 9), Rentsch (Kap. 10), Gander (Kap. 11), Kisiel (Kap. 12) und Thomä (Kap. 13) im Rentsch-Band."
    }
  },
  {
    id: "ht7", code: "Tézis 7", pillar: "Was heißt Denken? I", chRef: "VII. fej. / WhD I", ch: "ch7",
    statement: {
      hu: "„Még nem gondolkodunk”, és „Die Wissenschaft denkt nicht”: a tudományos számítás (eingleisiges Denken / Vorstellen) nem azonos a gondolkodással, amelyhez Sprung (ugrás), kézműves alázat (Handwerk) és Nietzsche bosszú-metafizikájának (Rache az idő ellen) átlátása szükséges.",
      en: "'We are still not thinking' and 'Die Wissenschaft denkt nicht': scientific calculation (Vorstellen / eingleisiges Denken) is not thinking; crossing into thought requires a Sprung, artisan attentiveness (Handwerk), and seeing through Nietzsche's metaphysics of Rache against time.",
      zh: "“我们尚未思想”且“Die Wissenschaft denkt nicht”：科学计算（Vorstellen / 单轨思维）不等同于思；进入思需要 Sprung（跳跃）、手艺般谦卑（Handwerk）以及洞察尼采反抗时间的 Rache 形而上学。",
      de: "„Wir denken noch nicht“ und „Die Wissenschaft denkt nicht“: Rechnendes Vorstellen ist noch kein Denken; dieses verlangt den Sprung, Handwerk und die Auseinandersetzung mit Nietzsches Rache gegen die Zeit."
    },
    evidence: {
      hu: "Martin Heidegger: Was heißt Denken? (1951–52), I. rész (I–X. előadás): virágzó fa, asztalosinas, „Die Wüste wächst”, der letzte Mensch, Übermensch, ewige Wiederkehr.",
      en: "Martin Heidegger, What Is Called Thinking? (1951–52), Part I (Lectures I–X): blooming tree, cabinetmaker's apprentice, 'The wasteland grows', Last Man, Overman, Eternal Recurrence.",
      zh: "依据：海德格尔《Was heißt Denken?》（1951–52）第一部分（第1–10讲）：盛开之树、木匠学徒、“荒漠在增长”、末人、超人、永恒轮回。",
      de: "Martin Heidegger: Was heißt Denken? (1951/52), Teil I (Vorlesungen I–X): blühender Baum, Schreinerlehrling, „Die Wüste wächst“, letzter Mensch, Übermensch, ewige Wiederkehr."
    }
  },
  {
    id: "ht8", code: "Tézis 8", pillar: "Was heißt Denken? II", chRef: "VIII. fej. / WhD II", ch: "ch8",
    statement: {
      hu: "A Was heißt Denken? legmélyebb értelme az, ami gondolkodásra hív bennünket: Denken ist Danken (Gedanc → Gedächtnis / Andacht), amely Parmenidész 6. töredékében (legein, noein, eon emmenai) meghallja a Sein és Seiendes kettősségét (Zwiefalt).",
      en: "The highest sense of Was heißt Denken? asks what calls us to think: Denken ist Danken (Gedanc → Gedächtnis / Andacht), hearing in Parmenides Fr. 6 (legein, noein, eon emmenai) the primordial twofoldness (Zwiefalt) of Being and beings.",
      zh: "《Was heißt Denken?》最深层的含义是“究竟是什么召唤我们去思”：Denken ist Danken（Gedanc→追忆与感恩），在巴门尼德残篇第6条中倾听存在与存在者的二重性（Zwiefalt）。",
      de: "Im höchsten Sinne fragt „Was heißt Denken?“, was uns ins Denken ruft: Denken ist Danken (Gedanc / Andacht), das in Parmenides Fr. 6 die Zwiefalt von Sein und Seiendem vernimmt."
    },
    evidence: {
      hu: "Martin Heidegger: Was heißt Denken? II. rész (I–XI. előadás): a 4 jelentés, Logistik vs. logos, a gondolkodás 4 „gyengesége”, Parmenidész chrē to legein te noein t' eon emmenai.",
      en: "Martin Heidegger, What Is Called Thinking?, Part II (Lectures I–XI): the 4 meanings, Logistik vs. logos, 4 statements on thinking, Parmenides Fr. 6.",
      zh: "依据：海德格尔《Was heißt Denken?》第二部分（第1–11讲）：四重含义、符号逻辑 vs logos、思之四“弱点”、巴门尼德残篇第6条。",
      de: "Martin Heidegger: Was heißt Denken? Teil II (Vorlesungen I–XI): vier Bedeutungen, Logistik, vier Sätze über das Denken, Parmenides Fr. 6."
    }
  },
  {
    id: "ht9", code: "Tézis 9", pillar: "Sprache, Kunst & Ge-stell", chRef: "VIII. fej. / Steiner III", ch: "ch8",
    statement: {
      hu: "A Kehre után a nyelv „a lét háza” (Die Sprache ist das Haus des Seins), az ember pedig „a lét pásztora” (Hirt des Seins); a művészet a Welt és Erde küzdelmében alapít igazságot, míg a modern technika lényege (Ge-stell) mindent Bestand-dá fokoz le — amellyel szemben a Gelassenheit és a Geviert kínál kiutat.",
      en: "After the Kehre, language is 'the house of Being' and man is der Hirt des Seins; art founds truth in the strife of Welt and Erde, while modern technology's essence (Ge-stell) turns everything into Bestand—countered by Gelassenheit and poetic dwelling in the Geviert.",
      zh: "Kehre 之后，语言是“存在之家”，人是“存在之看护者”（Hirt des Seins）；艺术在 Welt 与 Erde 的争执中奠立真理，现代技术本质（Ge-stell）则将万物化为 Bestand——唯有 Gelassenheit 与 Geviert 指向救渡。",
      de: "Nach der Kehre ist die Sprache das Haus des Seins und der Mensch Hirt des Seins; Kunst stiftet Wahrheit im Streit von Welt und Erde, während das Ge-stell alles zum Bestand macht — Gegenkraft sind Gelassenheit und Geviert."
    },
    evidence: {
      hu: "Brief über den Humanismus (1946), Der Ursprung des Kunstwerkes (1935), Die Frage nach der Technik (1953), Bauen Wohnen Denken (1951); Steiner 3. fej.",
      en: "Letter on Humanism (1946), Origin of the Work of Art (1935), Question Concerning Technology (1953), Building Dwelling Thinking (1951); Steiner Ch. III.",
      zh: "依据：《关于人道主义的书信》（1946）、《艺术作品的本源》（1935）、《技术的追问》（1953）、《筑·居·思》（1951）；Steiner 第三章。",
      de: "Humanismusbrief (1946), Ursprung des Kunstwerkes (1935), Frage nach der Technik (1953), Bauen Wohnen Denken (1951); Steiner Kap. III."
    }
  },
  {
    id: "ht10", code: "Tézis 10", pillar: "Jelentőség & Mérleg", chRef: "IX. fej. / Steiner & Rentsch", ch: "ch9",
    statement: {
      hu: "Heidegger a 20. századi filozófia kikerülhetetlen vízválasztója (egzisztencializmus, hermeneutika, dekonstrukció, teológia, Daseinsanalyse, AI-kritika), ám 1933–34-es náci szerepvállalása és háború utáni hallgatása miatt munkásságát csak kritikus, éber olvasatban szabad elsajátítani.",
      en: "Heidegger is the inescapable watershed of 20th-century thought (existentialism, hermeneutics, deconstruction, theology, Daseinsanalyse, AI critique), yet his 1933–34 Nazi complicity and post-1945 silence demand a permanently vigilant, critical reading.",
      zh: "海德格尔是20世纪哲学无法绕过的分水岭（存在主义、诠释学、解构、神学、Daseinsanalyse、AI批判），但鉴于1933–34年纳粹污点与战后沉默，必须始终以清醒批判的态度研读其遗产。",
      de: "Heidegger ist der unumgängliche Wendepunkt der Philosophie des 20. Jahrhunderts (Existenzialismus, Hermeneutik, Dekonstruktion, KI-Kritik), verlangt aber angesichts von 1933/34 und seines Schweigens eine dauerhaft kritische Lektüre."
    },
    evidence: {
      hu: "George Steiner: Martin Heidegger (Előszó, 2. és 3. fej.); Rentsch Előszó; Hannah Arendt, Gadamer, Derrida, Sartre, Adorno, Celan, Dreyfus recepciója.",
      en: "George Steiner, Martin Heidegger (Foreword, Ch. II–III); Rentsch Foreword; reception by Arendt, Gadamer, Derrida, Sartre, Adorno, Celan, and Dreyfus.",
      zh: "依据：George Steiner《马丁·海德格尔》（序言、第二三章）；Rentsch 序言；阿伦特、伽达默尔、德里达、萨特、阿多诺、策兰与德雷福斯的接受史。",
      de: "George Steiner: Martin Heidegger (Vorwort, Kap. II–III); Rentsch Vorwort; Wirkungsgeschichte bei Arendt, Gadamer, Derrida, Sartre, Adorno, Celan und Dreyfus."
    }
  }
];

// 6 Major Critiques & Honest Answers
window.HEIDEGGER.critiques = [
  {
    tag: "Kritika #1 • Carnap & Logikai Pozitivizmus",
    q: { hu: "Rudolf Carnap (1932) szerint Heidegger „Das Nichts selbst nichtet” mondata értelmetlen nyelvi bűvészkedés — igaza van?", en: "Rudolf Carnap (1932) dismissed Heidegger's 'Das Nichts selbst nichtet' as meaningless pseudo-statements—is he right?", zh: "卡尔纳普（1932）斥责海德格尔“Das Nichts selbst nichtet”（无自身无化）是毫无意义的伪命题——他说得对吗？", de: "Rudolf Carnap (1932) nannte „Das Nichts selbst nichtet“ sinnlose Scheinsätze — hat er recht?" },
    a: {
      hu: "<strong>Mérleg (Steiner I. fej. & Was heißt Denken? II):</strong> Formális predikátumlogikai mércével Carnap rámutat egy valódi kockázatra: Heidegger stílusa valóban könnyen átcsúszhat ködösítésbe. Ám Carnap elvéti a kérdés szintjét: Heidegger nem egy „Nichts” nevű fizikai tárgyról állít valamit, hanem az Angst azon tapasztalatát írja le, amikor az összes tárgyi jelentés elsüllyed — és épp azt vitatja, hogy a formális Logistik lenne az egyetlen értelmes beszédmód!",
      en: "<strong>Assessment (Steiner Ch. I & WhD II):</strong> By formal predicate-logic standards, Carnap flags a real stylistic hazard. Yet he misses Heidegger's level: Heidegger is not positing a physical entity called 'Nothing', but describing the phenomenological experience in Angst when all entity-meanings slip away—explicitly contesting Logistik's monopoly on meaning.",
      zh: "<strong>衡平（Steiner 第一章与 WhD II）：</strong>按形式谓词逻辑标准，卡尔纳普确实指出了海氏语言易滑向晦涩的风险；但他错失了现象学层面——海德格尔并非设定一个叫“无”的物体，而是描述 Angst 中万有意义滑落的体验，并公开质疑形式逻辑对意义的垄断。",
      de: "<strong>Bilanz (Steiner Kap. I & WhD II):</strong> Carnap benennt ein reales sprachliches Risiko, verfehlt aber die phänomenologische Ebene: Heidegger hypostasiert kein Ding „Nichts“, sondern beschreibt das Entgleiten des Seienden in der Angst und hinterfragt das Monopol formaler Logistik."
    }
  },
  {
    tag: "Kritika #2 • Adorno: Jargon der Eigentlichkeit",
    q: { hu: "Theodor W. Adorno szerint Heidegger nyelve (Eigentlichkeit, Ruf, Schicksal) elitista, álmély „zsargon”, amely elrejti a társadalmi viszonyokat — jogos ez?", en: "Theodor W. Adorno attacked Heidegger's vocabulary (Eigentlichkeit, Ruf, Schicksal) as an elitist 'Jargon of Authenticity' hiding social reality—is this fair?", zh: "阿多诺猛烈抨击海德格尔术语（Eigentlichkeit、Ruf、Schicksal）是掩盖社会现实的精英主义“本真性行话”——这公平吗？", de: "Theodor W. Adorno kritisierte Heideggers Vokabular als elitären „Jargon der Eigentlichkeit“, der Gesellschaft ausblendet — zu Recht?" },
    a: {
      hu: "<strong>Mérleg (Rentsch 5. & 8. fej., Steiner III):</strong> Adorno találóan figyelmeztet arra, hogy a tömegtársadalom megvetése (das Man) és a patetikus „sors/önmagunkká válás” retorika könnyen válik üres pózzá vagy antidemokratikus elitizmussá. Ugyanakkor a Sein und Zeit elemzései (pl. Mitsein, Alltäglichkeit, technika-kritika) magára a Frankfurti Iskolára is (pl. Herbert Marcuse) mélyen hatottak!",
      en: "<strong>Assessment (Rentsch Ch. 5 & 8):</strong> Adorno rightly warns that despising das Man and glorifying 'destiny/authenticity' can easily degenerate into pompous elitism or anti-democratic posture. Yet Sein und Zeit's diagnoses of alienation and technology also deeply shaped critical theorists like Herbert Marcuse.",
      zh: "<strong>衡平（Rentsch 第5、8章）：</strong>阿多诺敏锐地警示了轻视 das Man 与高歌“命运/本真”极易滑向反民主精英主义与空洞腔调；但与此同时，《Sein und Zeit》对异化与技术的剖析也深刻影响了马尔库塞等法兰克福学派思想家。",
      de: "<strong>Bilanz (Rentsch Kap. 5 & 8):</strong> Adorno warnt treffend vor elitärer Verachtung der Alltäglichkeit und hohlem Schicksalspathos; zugleich wirkten Heideggers Entfremdungs- und Technikanalysen tief in die Kritische Theorie (z. B. Marcuse) hinein."
    }
  },
  {
    tag: "Kritika #3 • 1933–34-es Náci Rektorátus & Hallgatás",
    q: { hu: "Hogyan viszonyul Heidegger filozófiája 1933–34-es nemzetiszocialista rektorátusához és a holokausztról való háború utáni hallgatásához?", en: "How does Heidegger's philosophy relate to his 1933–34 Nazi rectorship and his post-1945 silence on the Holocaust?", zh: "海德格尔的哲学与其1933–34年纳粹校长任职及战后对大屠杀的沉默究竟有何关联？", de: "Wie verhält sich Heideggers Philosophie zu seinem NS-Rektorat 1933/34 und seinem Schweigen nach 1945?" },
    a: {
      hu: "<strong>Mérleg (Steiner II. fej. vége & Thomä, Rentsch 13. fej.):</strong> 1933 májusában Heidegger belépett az NSDAP-ba és a freiburgi egyetem rektoraként elmondta hírhedt Rektoratsrede-jét, a mozgalomban tévesen „szellemi megújulást” remélve. Bár 1934-ben lemondott és később szembefordult a náci biológiai rasszizmussal, a háború után sem mondott ki nyílt bűnbánatot az ipari népirtásról (egy 1949-es előadásában megbotránkoztatóan egy sorban említette a gázkamrákat a gépesített mezőgazdasággal). Ez nem teszi érvénytelenné a Zuhandenheit vagy a Zeitlichkeit elemzését, de figyelmeztet a § 74 (Volk/Geschick) és az „értékmentes Entschlossenheit” veszélyeire!",
      en: "<strong>Assessment (Steiner Ch. II & Thomä, Rentsch Ch. 13):</strong> In May 1933 Heidegger joined the NSDAP and delivered his infamous Rectoral Address, delusionally seeing 'spiritual renewal' in Nazism. Though he resigned in 1934 and opposed Nazi biological racism, he never issued a clear postwar apology—and shockingly equated mechanized agriculture and gas chambers in a 1949 lecture. This does not erase his philosophical breakthroughs, but exposes real dangers in § 74 (Volk/Geschick) and contentless Entschlossenheit.",
      zh: "<strong>衡平（Steiner 第二章末与 Thomä 第13章）：</strong>1933年5月海德格尔加入纳粹党并发表臭名昭著的校长就职演说，错把纳粹当成“精神复兴”；虽于1934年辞职并批判生物种族主义，但战后始终未就大屠杀公开忏悔（甚至在1949年将毒气室与机械化农业并列）。这不能抹杀其存在论洞见，却深刻警示了 § 74（Volk/Geschick）与无伦理内容的 Entschlossenheit 的危险。",
      de: "<strong>Bilanz (Steiner Kap. II & Thomä, Rentsch Kap. 13):</strong> 1933 trat Heidegger der NSDAP bei und hielt seine berüchtigte Rektoratsrede. Trotz Rücktritts 1934 und Distanz zum biologischen Rassismus blieb sein Schweigen über die Shoah (und der skandalöse Vergleich von 1949) ein schwerer moralischer Makel, der gerade zur kritischen Prüfung von § 74 (Volk/Geschick) mahnt."
    }
  },
  {
    tag: "Kritika #4 • Hol az Etika a Sein und Zeit-ban?",
    q: { hu: "Van-e etikája Heideggernek, vagy az Eigentlichkeit üres döntésizmus (Dezisionismus), amely bármilyen célt igazolhat?", en: "Does Heidegger have an ethics, or is Eigentlichkeit an empty decisionism that could endorse any cause?", zh: "海德格尔究竟有没有伦理学？抑或 Eigentlichkeit 只是可以为任何目标背书的空洞决断论？", de: "Gibt es bei Heidegger eine Ethik — oder bleibt Eigentlichkeit ein inhaltsleerer Dezisionismus?" },
    a: {
      hu: "<strong>Mérleg (Andreas Luckner, Rentsch 8. fej.; Lévinas kritikája):</strong> Heidegger tudatosan nem ír normatív szabály-etikát — de a „felszabadító Fürsorge” (§ 26), a felelős önválasztás (§§ 54–60) és a késői Gelassenheit tartalmaz egy mély, „eredeti ethoszt” (Brief über den Humanismus). Mégis jogos Emmanuel Lévinas híres kritikája: Heideggernél a Sein megelőzi a Másik arcának (etika) feltétlen parancsát.",
      en: "<strong>Assessment (Luckner, Rentsch Ch. 8; Levinas):</strong> Heidegger refuses rule-book ethics, yet 'liberating Fürsorge' (§ 26), responsible self-ownership (§§ 54–60), and Gelassenheit sketch an 'originary ethos'. Still, Emmanuel Levinas's famous objection hits deep: Heidegger subordinates ethics (the face of the Other) to ontology (Sein).",
      zh: "<strong>衡平（Luckner 第8章；列维纳斯批判）：</strong>海德格尔拒绝条文式伦理学，但“先行解放式 Fürsorge”（§ 26）、自主负责与 Gelassenheit 蕴含一种“源初伦常”；然而列维纳斯的批判切中要害：海德格尔将伦理学（他者之面容）从属于存在论（Sein）。",
      de: "<strong>Bilanz (Luckner, Rentsch Kap. 8; Lévinas):</strong> Befreiende Fürsorge (§ 26), Selbstverantwortung und Gelassenheit bilden ein „ursprüngliches Ethos“. Dennoch trifft Emmanuel Lévinas' Einwand ins Mark: Bei Heidegger steht das Sein über dem unbedingten Anspruch des Anderen."
    }
  },
  {
    tag: "Kritika #5 • Két Heidegger van? (Sein und Zeit vs. Kehre)",
    q: { hu: "Ellentmond-e a késői Heidegger (Was heißt Denken?, Ge-stell, költészet) a Sein und Zeit-nak?", en: "Does the later Heidegger (Was heißt Denken?, Ge-stell, poetry) contradict Sein und Zeit?", zh: "后期海德格尔（《Was heißt Denken?》、Ge-stell、诗思）是否与《Sein und Zeit》自相矛盾？", de: "Widerspricht der späte Heidegger (Was heißt Denken?, Ge-stell, Dichtung) dem frühen Werk Sein und Zeit?" },
    a: {
      hu: "<strong>Mérleg (Kisiel & Thomä, Rentsch 12–13. fej.; Steiner III):</strong> Van egyértelmű önkritika: Heidegger elismeri, hogy a Sein und Zeit még túl közel maradt a kanti/husserli transzcendentális szubjektivitáshoz. Ám a kérdés (Seinsfrage) mindvégig ugyanaz marad: az I. korszak az emberi nyitottság (Dasein) felől kérdez a Sein-re, a II. korszak a Sein történeti megszólítása (Ereignis, Sprache, Lichtung) felől tekint az emberre.",
      en: "<strong>Assessment (Kisiel & Thomä, Rentsch Ch. 12–13):</strong> Genuine self-critique occurs—Heidegger admits Sein und Zeit remained too tied to Kantian/Husserlian subjectivity. Yet the Seinsfrage never changes: early Heidegger moves from Dasein toward Sein; later Heidegger thinks from Sein's historical address (Ereignis, Sprache) toward mortals.",
      zh: "<strong>衡平（Kisiel 与 Thomä 第12–13章）：</strong>确实存在深刻自我批判——海德格尔承认《Sein und Zeit》仍残留先验主体论痕迹；但 Seinsfrage 一以贯之：早期从 Dasein 问向 Sein，后期从 Sein 的历史性发生（Ereignis、语言）望向人类。",
      de: "<strong>Bilanz (Kisiel & Thomä, Kap. 12–13):</strong> Echte Selbstkritik liegt vor (zu starke Nähe zur transzendentalen Subjektivität), doch die Seinsfrage bleibt dieselbe — nur die Blickrichtung kehrt sich um."
    }
  },
  {
    tag: "Kritika #6 • Miért ilyen nehéz és furcsa Heidegger németje?",
    q: { hu: "Szükséges-e Heidegger rendkívül nehéz, kötőjeles, etimologizáló német nyelve, vagy csak fölösleges homály?", en: "Is Heidegger's famously dense, hyphenated, etymologizing German philosophically necessary—or unnecessary obscurity?", zh: "海德格尔晦涩、满篇连字符与词源拆解的德语究竟是哲学必需，还是故弄玄虚？", de: "Ist Heideggers schwierige, etymologisierende Kunstsprache philosophisch nötig oder bloße Verdunkelung?" },
    a: {
      hu: "<strong>Mérleg (Steiner Előszó & I. fej.):</strong> Steiner briliáns meglátása: Heidegger szándékosan „torlaszoló” és lassító nyelvet használ! Ha a megszokott filozófiai szavakat (szubjektum, objektum, tudat, létezés) használná, az agyunk automatikusan visszaesne a karteziánus-platóni sémákba. A kötőjelek (In-der-Welt-sein, Ge-stell) és az ősgyökök kizökkentenek a megszokásból — de ez valóban megnehezíti az ellenőrizhetőséget, ezért is értékes a német terminológia világos, 4 nyelvű kibontása.",
      en: "<strong>Assessment (Steiner Foreword & Ch. I):</strong> Steiner's brilliant insight: Heidegger writes a deliberate 'blockading/delaying' idiom. Using standard words like 'subject/object/mind' would immediately drag readers back into Cartesian grooves. Hyphens (In-der-Welt-sein, Ge-stell) jolt us awake—though occasionally at the cost of clarity.",
      zh: "<strong>衡平（Steiner 序言与第一章）：</strong>Steiner 的精辟洞见：海德格尔刻意创造一种“减速/阻断式”语言！若沿用“主体、客体、意识”等熟词，读者大脑会瞬间滑回笛卡尔旧辙；连字符与词源拆解强迫我们停下来重新看世界——只是有时确会牺牲清晰度。",
      de: "<strong>Bilanz (Steiner Vorwort & Kap. I):</strong> Nach Steiner baut Heidegger bewusst „Sprachbarrikaden“, um automatisches Zurückfallen in cartesianische Denkmuster zu verhindern — ein fruchtbares, aber gelegentlich auch riskantes Verfahren."
    }
  }
];

// 24 Key Thinkers, Predecessors, Commentators & Legacy Figures
window.HEIDEGGER.thinkers = [
  { name: "Parmenides & Heraklit", tradition: "Pre-Socratics", work: "Fragment 6 (eon emmenai) / Alētheia, Physis, Logos", ch: "ch8", role: { hu: "A gondolkodás őseredete a Seinsvergessenheit előtt; a Was heißt Denken? II. részének csúcspontja.", en: "Dawn of thinking before Seinsvergessenheit; climax of Was heißt Denken? Part II.", zh: "存在遗忘前的思想源头；《Was heißt Denken?》第二部分高潮。", de: "Anfang des Denkens vor der Seinsvergessenheit; Höhepunkt von Was heißt Denken? Teil II." } },
  { name: "Platon", tradition: "Ancient Metaphysics", work: "Sophistes (SZ mottó); Idea & Chōrismos", ch: "ch1", role: { hu: "A Sein und Zeit mottóját adja, ugyanakkor az Idea-tan indítja el a Seinsvergessenheit-ot és az igazság átalakulását helyességgé.", en: "Supplies the epigraph of Sein und Zeit, yet Plato's Ideas initiate Seinsvergessenheit.", zh: "提供《Sein und Zeit》卷首题词，但其理念论开启了 Seinsvergessenheit。", de: "Liefert das Motto von Sein und Zeit, leitet aber mit der Ideenlehre die Seinsvergessenheit ein." } },
  { name: "Aristoteles", tradition: "Ancient Metaphysics", work: "Nikomachische Ethik VI (praxis/phronesis); Physik IV (Zeit)", ch: "ch2", role: { hu: "Heidegger fő beszélgetőpartnere: Volpi szerint a Dasein a praxis ontologizálása; Physik IV adja a nyugati óraidő-fogalmat (WhD I).", en: "Heidegger's deepest Greek interlocutor: praxis ontologized into Dasein (Volpi); Physics IV anchors Western time (WhD I).", zh: "海德格尔最深厚的希腊对话者：Volpi 揭示 Dasein 是 praxis 的存在论化；《物理学》第四卷奠定西方时间观。", de: "Zentraler Gesprächspartner: Ontologisierung der praxis (Volpi) und Ursprung des Zeitbegriffs in Physik IV." } },
  { name: "Augustinus, Luther & Pascal", tradition: "Christian Existence", work: "Confessiones; theologia crucis; Pensées", ch: "ch3", role: { hu: "A faktikus élet, a belső idő, az Angst, a Verfallen és a Sorge egzisztenciális előképei.", en: "Key sources for factical life, inner temporality, Angst, Verfallen, and Sorge.", zh: "事实性生活、内在时间、Angst、Verfallen 与 Sorge 的重要思想源泉。", de: "Prägende Quellen für faktisches Leben, innere Zeit, Angst, Verfallen und Sorge." } },
  { name: "René Descartes", tradition: "Modern Rationalism", work: "Meditationes (res cogitans vs. res extensa)", ch: "ch2", role: { hu: "A Sein und Zeit fő kritikai célpontja (§§ 19–21): a világtalan szubjektum és a Vorhandenheit uralmának megalapozója.", en: "Main critical target of Sein und Zeit §§ 19–21: founder of the worldless subject and supremacy of Vorhandenheit.", zh: "《Sein und Zeit》§§ 19–21 的核心批判靶标：无世界主体与 Vorhandenheit 霸权的奠基人。", de: "Hauptgegner in Sein und Zeit §§ 19–21: Begründer des weltlosen Subjekts und der Vorhandenheits-Ontologie." } },
  { name: "Immanuel Kant", tradition: "Transcendental Philosophy", work: "Kritik der reinen Vernunft (Schematismus / Zeit)", ch: "ch6", role: { hu: "Heidegger szerint Kant a transzcendentális képzelőerőnél megsejtette a Zeit és Sein kapcsolatát, majd visszariadt tőle (1929 Davos).", en: "Heidegger argues Kant glimpsed the tie between time and Being in the Schematism, then recoiled (1929 Davos debate).", zh: "海德格尔认为康德在图型论中曾瞥见时间与存在之关联，随后却退缩了（1929达沃斯论战）。", de: "Kant ahnte laut Heidegger im Schematismus die Einheit von Sein und Zeit, wich aber davor zurück (Davos 1929)." } },
  { name: "Søren Kierkegaard", tradition: "Existential Precursor", work: "Der Begriff Angst; Krankheit zum Tode", ch: "ch4", role: { hu: "Az Angst, az Augenblick, a Wiederholung és az egyes egzisztencia fogalmának döntő ihletője (bár Heidegger „ontológiaibbá” teszi).", en: "Crucial inspiration for Angst, Augenblick, repetition, and singular existence (ontologized by Heidegger).", zh: "Angst、Augenblick、重复与个体生存的决定性灵感来源（海德格尔将其存在论化）。", de: "Wesentlicher Impulsgeber für Angst, Augenblick und Wiederholung — von Heidegger ontologisiert." } },
  { name: "Friedrich Nietzsche", tradition: "End of Metaphysics", work: "Also sprach Zarathustra; Wille zur Macht; ewige Wiederkehr", ch: "ch7", role: { hu: "A nyugati metafizika beteljesítője: a Was heißt Denken? I. részének központi vitapartnere (Wüste wächst, Rache az idő ellen).", en: "Consummation of Western metaphysics; central interlocutor of Was heißt Denken? Part I (Rache against time).", zh: "西方形而上学的完成者：《Was heißt Denken?》第一部分核心对话对象（荒漠、反抗时间的 Rache）。", de: "Vollender der Metaphysik; Hauptgesprächspartner in Was heißt Denken? Teil I (Rache gegen die Zeit)." } },
  { name: "Friedrich Hölderlin", tradition: "Poetic Thinking", work: "Mnemosyne; Patmos; „Dichterisch wohnet der Mensch”", ch: "ch8", role: { hu: "A késői Heidegger legfőbb költő-vezércsillaga: „Ein Zeichen sind wir…”, „Wo aber Gefahr ist, wächst das Rettende auch.”", en: "Guiding poet of later Heidegger: 'We are a sign…', 'Where danger is, grows the saving power also.'", zh: "后期海德格尔最核心的诗人向导：“我们是一个无解的标志”、“哪里有危险，哪里也生救渡”。", de: "Leitdichter des späten Heidegger: „Ein Zeichen sind wir…“, „Wo aber Gefahr ist, wächst das Rettende auch.“" } },
  { name: "Wilhelm Dilthey & Graf Yorck", tradition: "Hermeneutics / History", work: "Lebensphilosophie & Geschichtlichkeit (§ 77)", ch: "ch6", role: { hu: "A történelmi megértés és az élet hermeneutikájának közvetlen előkészítői a Sein und Zeit-ban.", en: "Direct predecessors of historical understanding and Geschichtlichkeit in Sein und Zeit (§ 77).", zh: "《Sein und Zeit》历史性（§ 77）与生命诠释学的直接先驱。", de: "Unmittelbare Wegbereiter der Geschichtlichkeit und Lebenshermeneutik (§ 77)." } },
  { name: "Edmund Husserl", tradition: "Phenomenology", work: "Logische Untersuchungen; Ideen I (SZ ajánlás)", ch: "ch1", role: { hu: "Heidegger mestere, akinek a Sein und Zeit-ot ajánlotta — ám Heidegger a transzcendentális tudat helyébe a faktikus In-der-Welt-sein-t állította.", en: "Heidegger's mentor and dedicatee of Sein und Zeit—yet Heidegger replaced Husserl's transcendental ego with factical In-der-Welt-sein.", zh: "海德格尔之师及《Sein und Zeit》献词对象，但海氏以事实性 In-der-Welt-sein 取代了胡塞尔的先验自我。", de: "Lehrer und Widmungsträger von Sein und Zeit — Heidegger ersetzt das transzendentale Ich durch faktisches In-der-Welt-sein." } },
  { name: "Hannah Arendt", tradition: "Political Philosophy", work: "The Human Condition; „Heidegger at Eighty”", ch: "ch9", role: { hu: "Marburgi tanítványa („a gondolkodás titkos királya”); a Sein-zum-Tode helyett a natalitást és a politikai pluralitást állítja középpontba.", en: "Marburg student ('the secret king of thought'); counters Sein-zum-Tode with natality and political plurality.", zh: "马堡弟子（称其为“思想的隐秘国王”）；以诞育性与政治复数性回应向死而在。", de: "Marburger Schülerin („heimlicher König im Reich des Denkens“); setzt Natalität und Pluralität gegen das Sein-zum-Tode." } },
  { name: "Hans-Georg Gadamer", tradition: "Philosophical Hermeneutics", work: "Wahrheit und Methode (1960)", ch: "ch9", role: { hu: "A Sein und Zeit hermeneutikai körét és nyelvfilozófiáját a 20. század legnagyobb hermeneutikai rendszerévé fejlesztette.", en: "Transformed Heidegger's hermeneutic circle and language-thinking into 20th-century philosophical hermeneutics.", zh: "将海德格尔诠释学循环与语言观发展为20世纪哲学诠释学丰碑。", de: "Entwickelte Heideggers hermeneutischen Zirkel zur philosophischen Hermeneutik (Wahrheit und Methode)." } },
  { name: "Jean-Paul Sartre", tradition: "Existentialism", work: "L'Être et le Néant (1943)", ch: "ch9", role: { hu: "Világhírűvé tette a Dasein, Angst és szabadság motívumait — bár Heidegger a Humanizmus-levélben elhatárolódott Sartre „szubjektív humanizmusától”.", en: "Popularized Heideggerian freedom and Angst worldwide—though Heidegger distanced himself from Sartre's subjectivist 'humanism' in 1946.", zh: "将自由与焦虑推向世界，但海德格尔在1946年《人道主义书信》中与萨特的主体人道主义划清界限。", de: "Machte Motive aus Sein und Zeit weltberühmt — Heidegger grenzte sich 1946 jedoch von Sartres Subjektivismus ab." } },
  { name: "Jacques Derrida", tradition: "Deconstruction", work: "De la grammatologie (1967); Différance", ch: "ch9", role: { hu: "Heidegger Destruktion programjából és az Anwesenheit (jelenlét-metafizika) kritikájából alkotta meg a dekonstrukciót.", en: "Forged deconstruction directly from Heidegger's Destruktion and critique of the metaphysics of presence (Anwesenheit).", zh: "直接承接海德格尔的 Destruktion 与在场形而上学批判，创立解构哲学。", de: "Entwickelte die Dekonstruktion unmittelbar aus Heideggers Destruktion und Präsenzkritik." } },
  { name: "Emmanuel Lévinas", tradition: "Ethics of the Other", work: "Totalité et Infini (1961)", ch: "ch9", role: { hu: "Mélyen merített a Sein und Zeit-ból, de radikálisan szembefordult vele: az etika (a Másik arca) megelőzi az ontológiát (Sein)!", en: "Deeply shaped by Sein und Zeit yet radically broke with it: ethics (the face of the Other) precedes ontology (Sein).", zh: "深受《Sein und Zeit》滋养却彻底反叛：伦理学（他者之面容）作为第一哲学先于存在论！", de: "Tief geprägt von Sein und Zeit, bricht er radikal damit: Ethik (das Antlitz des Anderen) geht der Ontologie voraus." } },
  { name: "Rudolf Bultmann & Karl Rahner", tradition: "20th-C. Theology", work: "Entmythologisierung / Transzendentale Theologie", ch: "ch9", role: { hu: "Protestáns és katolikus oldalon is a Dasein-analitika kategóriáival újították meg a 20. századi teológiát (Steiner III).", en: "Renewed both Protestant and Catholic 20th-century theology via Dasein-analytic concepts (Steiner Ch. III).", zh: "分别在新教与天主教神学界借 Dasein 分析革新了20世纪神学（Steiner 第三章）。", de: "Erneuerten protestantische wie katholische Theologie des 20. Jahrhunderts mithilfe der Daseinsanalytik." } },
  { name: "Ludwig Binswanger, Medard Boss & Lacan", tradition: "Psychotherapy / Daseinsanalyse", work: "Zollikoner Seminare; Daseinsanalyse", ch: "ch9", role: { hu: "Az In-der-Welt-sein és a nyelv ontológiájára épülő egzisztenciális pszichiátria és pszichoanalitikus újraolvasás.", en: "Built existential psychiatry (Daseinsanalyse) and linguistic psychoanalysis upon In-der-Welt-sein and language.", zh: "基于 In-der-Welt-sein 与语言本体论开创存在分析精神病学（Daseinsanalyse）及拉康派重读。", de: "Begründeten Daseinsanalyse und sprachorientierte Psychoanalyse im direkten Austausch mit Heidegger." } },
  { name: "Paul Celan", tradition: "Poetry & Memory", work: "Todtnauberg (1967)", ch: "ch9", role: { hu: "A holokauszt túlélő nagy német költője, aki 1967-ben felkereste Heideggert — hiába várva egyetlen kimondott szóra a múlt felelősségéről (Steiner).", en: "Great Holocaust-survivor poet who visited Heidegger at Todtnauberg in 1967—waiting in vain for one spoken word of reckoning.", zh: "大屠杀幸存的伟大德语诗人，1967年造访托特瑙山却苦等不到一句悔罪之言（Steiner）。", de: "Der große Dichter der Shoah besuchte Heidegger 1967 in Todtnauberg — vergebens hoffend auf ein kommendes Wort." } },
  { name: "Hubert L. Dreyfus", tradition: "Analytic / AI Critique", work: "Being-in-the-World; Rentsch 4. fejezet", ch: "ch2", role: { hu: "A Zuhandenheit alapján megrendítette a szimbolikus AI (GOFAI) és a kognitivizmus alapfeltevéseit; híd az analitikus filozófia felé.", en: "Used Zuhandenheit to shatter symbolic AI (GOFAI) assumptions and bridge Heidegger with analytic philosophy (Rentsch Ch. 4).", zh: "借 Zuhandenheit 动摇符号主义 AI 与认知主义基石，架起通向分析哲学的桥梁（Rentsch 第4章）。", de: "Erschütterte mit der Zuhandenheit die symbolische KI (GOFAI) und baute Brücken zur analytischen Philosophie." } },
  { name: "Thomas Rentsch", tradition: "Contemporary Commentary", work: "Martin Heidegger – Sein und Zeit (Klassiker Auslegen, 2015)", ch: "ch3", role: { hu: "A feltöltött német kommentárkötet szerkesztője és az 5., 10. fejezet szerzője (Alltäglichkeit & Zeitlichkeit).", en: "Editor of the uploaded Klassiker Auslegen commentary and author of Ch. 5 (Alltäglichkeit) & Ch. 10 (Zeitlichkeit).", zh: "所上传经典评注集主编，并亲自撰写第5章（日常性）与第10章（时间性）。", de: "Herausgeber des vorliegenden Klassiker-Auslegen-Bandes und Autor von Kap. 5 & 10." } },
  { name: "George Steiner", tradition: "Literary & Cultural Criticism", work: "Martin Heidegger (Modern Masters, 1978/79)", ch: "ch0", role: { hu: "A feltöltött klasszikus monográfia szerzője: az egyik legtisztább bevezetés Heidegger nyelvébe, életművébe és drámai ellentmondásaiba.", en: "Author of the uploaded Modern Masters monograph—one of the clearest guides to Heidegger's language, oeuvre, and moral paradoxes.", zh: "所上传导论名著作者，最清晰透彻地剖析了海氏语言、整体脉络与道德悖论。", de: "Autor der vorliegenden Modern-Masters-Monographie — eine der luzidesten Gesamteinführungen." } },
  { name: "Byung-Chul Han & Anton Hügli", tradition: "Contemporary Commentary", work: "Heideggers Todesanalyse (Rentsch 7. fejezet)", ch: "ch5", role: { hu: "A Sein-zum-Tode és a halál 5 egzisztenciális jegyének precíz kortárs elemzése a Rentsch-kötetben.", en: "Authors of the incisive contemporary analysis of Sein-zum-Tode and the 5 characters of death in Rentsch Ch. 7.", zh: "合著 Rentsch 第7章，精微剖析向死而在与死亡的五大生存论特征。", de: "Verfasser der präzisen zeitgenössischen Todesanalyse in Rentsch Kap. 7." } },
  { name: "Theodore Kisiel & Dieter Thomä", tradition: "Genesis & Self-Critique", work: "Das Versagen von SZ / Selbstkritik (Rentsch 12–13. fej.)", ch: "ch6", role: { hu: "Feltárják a Sein und Zeit keletkezéstörténetét (1919–26), a III. szakasz kudarcát és Heidegger 1930–40-es évekbeli önkritikáját.", en: "Trace Sein und Zeit's genesis (1919–26), the breakdown of Div. III, and Heidegger's retrospective self-critique (Rentsch Ch. 12–13).", zh: "深入追踪《Sein und Zeit》成书史（1919–26）、第三篇中断原因及海德格尔后期自我批判（Rentsch 第12–13章）。", de: "Rekonstruieren Entstehung (1919–26), Scheitern von Abschnitt I.3 und Heideggers spätere Selbstkritik (Kap. 12–13)." } }
];
