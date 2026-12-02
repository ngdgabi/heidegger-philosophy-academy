window.HEIDEGGER = window.HEIDEGGER || { chapters: [], simulators: {}, glossary: [], theses: [], critiques: [], thinkers: [], quizzes: [], parts: [], sources: [] };

window.HEIDEGGER.chapters.push(
  // =========================================================================
  // CHAPTER 5: SEIN-ZUM-TODE, GEWISSEN, SCHULD & ENTSCHLOSSENHEIT (§§ 45–60)
  // =========================================================================
  {
    id: "ch5", num: "V.", part: "p3", tagColor: "violet",
    sourceBadge: { hu: "Sein und Zeit §§ 45–60 • Hügli / Byung-Chul Han & Luckner (Rentsch 7–8. fej.)", en: "Sein und Zeit §§ 45–60 • Hügli / Byung-Chul Han & Luckner (Rentsch Ch. 7–8)", zh: "《Sein und Zeit》§§ 45–60 • Hügli / 韩炳哲与 Luckner（Rentsch 第7–8章）", de: "Sein und Zeit §§ 45–60 • Hügli / Byung-Chul Han & Luckner (Rentsch Kap. 7–8)" },
    shortTitle: { hu: "V. Sein-zum-Tode & Entschlossenheit", en: "V. Sein-zum-Tode & Resoluteness", zh: "V. 向死而在与 Entschlossenheit", de: "V. Sein-zum-Tode & Entschlossenheit" },
    title: {
      hu: "V. fejezet — Halál, Lelkiismeret és Hiteles Önválasztás: Sein-zum-Tode, Gewissen & Entschlossenheit (§§ 45–60)",
      en: "Chapter V — Death, Conscience & Authentic Selfhood: Sein-zum-Tode, Gewissen & Entschlossenheit (§§ 45–60)",
      zh: "第五章 — 死亡、良知与本真自我：Sein-zum-Tode、Gewissen 与 Entschlossenheit（§§ 45–60）",
      de: "Kapitel V — Tod, Gewissen und Eigentlichkeit: Sein-zum-Tode, Gewissen & Entschlossenheit (§§ 45–60)"
    },
    lead: {
      hu: "Hogyan válhat egésszé és hitelessé (Eigentlichkeit) egy olyan lény, aki haláláig mindig „befejezetlen”? A halál 5 egzisztenciális jegye (Hügli & Byung-Chul Han), a lelkiismeret csendes hívása (Ruf), az ontológiai Schuld és az Entschlossenheit.",
      en: "How can an entity that remains 'unfinished' until death grasp its wholeness and Eigentlichkeit? The 5 existential characters of death (Hügli & Byung-Chul Han), conscience's silent Ruf, ontological Schuld, and Entschlossenheit.",
      zh: "一个直到死亡才终结的“未完成”存在者，如何把握自身整体性与本真性（Eigentlichkeit）？深度剖析死亡的五大生存特征（Hügli/韩炳哲）、良知的沉默呼唤（Ruf）、存在论 Schuld 与 Entschlossenheit。",
      de: "Wie kann ein bis zum Tod „unabgeschlossenes“ Wesen Ganzheit und Eigentlichkeit gewinnen? Die 5 Charaktere des Todes (Hügli/Byung-Chul Han), der schweigende Ruf des Gewissens, ontologische Schuld und Entschlossenheit."
    },
    sections: [
      {
        id: "ch5-s1", num: "§§ 45–53",
        title: {
          hu: "Sein-zum-Tode: A Halál 5 Egzisztenciális Jegye & a Vorlaufen Felszabadítása",
          en: "Sein-zum-Tode: The 5 Existential Marks of Death & Liberating Vorlaufen",
          zh: "Sein-zum-Tode：死亡五大生存特征与解放性的 Vorlaufen",
          de: "Sein-zum-Tode: Die 5 Existenzial-Charaktere des Todes & das Vorlaufen"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A 2. szakasz kérdése: az 1. szakasz csak a mindennapi, „nem-hiteles” (<span class=\"de-term\">Uneigentlichkeit</span>) és „nem-egész” <span class=\"de-term\">Dasein</span>-t vizsgálta. De amikor a <span class=\"de-term\">Dasein</span> eléri a végét (meghal), már nincs többé! Másvalaki halálát sem élhetjük át belülről, mert a halál abszolút <strong>helyettesíthetetlen</strong> (<span class=\"de-term\">Unvertretbarkeit</span>: senki sem tudja levenni rólam a saját halálomat).</p><p><strong>Anton Hügli és Byung-Chul Han precíz összefoglalása (Rentsch 7. fej.) — a <span class=\"de-term\">Tod</span> 5 egzisztenciális jegye:</strong></p><ol><li><span class=\"de-term\">Eigenste Möglichkeit</span> (legbelsőbb, legsajátabb lehetőségem: minden más társadalmi szerep leválik rólam).</li><li><span class=\"de-term\">Unbezügliche Möglichkeit</span> (viszony-nélküli: egyedül, a <span class=\"de-term\">das Man</span> kötelékeiből kiemelve állok előtte).</li><li><span class=\"de-term\">Unüberholbare Möglichkeit</span> (megelőzhetetlen: a végesség minden további lehetőség határa).</li><li><span class=\"de-term\">Gewisse Möglichkeit</span> (bizonyos: nem statisztikai esély, hanem létbizonyosság).</li><li><span class=\"de-term\">Unbestimmte Möglichkeit</span> (meghatározatlan a „mikor”: bármelyik pillanatban lehetséges).</li></ol><p>A <span class=\"de-term\">das Man</span> elaltatja ezt a tényt („az ember egyszer meghal, de most még nem”). A hiteles válasz a <span class=\"de-term\">Vorlaufen</span> (előrefutás a végesség tudatába): aki nyíltan szembesül halandóságával, annak hirtelen <strong>tétje és súlya lesz minden egyes napja</strong> — felszabadul a <span class=\"de-term\">das Man</span> olcsó konformizmusából (<em>Freiheit zum Tode</em>)!</p>",
              en: "<p>Division II asks: how can <span class=\"de-term\">Dasein</span> be grasped as a whole when reaching its end (death) means no longer being there? Nor can we experience another's dying from within, because death is strictly <strong>irreplaceable</strong> (<span class=\"de-term\">Unvertretbarkeit</span>: no one can take my dying away from me).</p><p><strong>Anton Hügli &amp; Byung-Chul Han's sharp analysis (Rentsch Ch. 7) — the 5 existential marks of <span class=\"de-term\">Tod</span>:</strong></p><ol><li><span class=\"de-term\">Eigenste Möglichkeit</span> (ownmost: strips away borrowed social masks).</li><li><span class=\"de-term\">Unbezügliche Möglichkeit</span> (non-relational: isolates me from <span class=\"de-term\">das Man</span>'s crowd).</li><li><span class=\"de-term\">Unüberholbare Möglichkeit</span> (not-to-be-outstripped: the horizon bounding all other possibilities).</li><li><span class=\"de-term\">Gewisse Möglichkeit</span> (certain: not mere statistical probability).</li><li><span class=\"de-term\">Unbestimmte Möglichkeit</span> (indefinite as to 'when': possible at any moment).</li></ol><p>Whereas <span class=\"de-term\">das Man</span> tranquilizes death ('one dies eventually, just not yet'), authentic <span class=\"de-term\">Vorlaufen</span> (anticipation) embraces finitude—giving urgent weight to every single choice and winning <em>freedom toward death</em> (<em>Freiheit zum Tode</em>).</p>",
              zh: "<p>第二篇的核心难题：当 <span class=\"de-term\">Dasein</span> 到达终点（死亡）时它便不再存在，我们也无法代替他人体验死亡——死亡绝对<strong>不可替代</strong>（<span class=\"de-term\">Unvertretbarkeit</span>）。</p><p><strong>Anton Hügli 与韩炳哲的精辟梳理（Rentsch 第7章）——死亡（<span class=\"de-term\">Tod</span>）的五大生存论特征：</strong></p><ol><li><span class=\"de-term\">Eigenste Möglichkeit</span>（最本己的可能性：剥离一切外在社会面具）。</li><li><span class=\"de-term\">Unbezügliche Möglichkeit</span>（无所关联的：将我从 <span class=\"de-term\">das Man</span> 的依附中彻底个别化）。</li><li><span class=\"de-term\">Unüberholbare Möglichkeit</span>（不可逾越的：界定一切其他可能性的终极边界）。</li><li><span class=\"de-term\">Gewisse Möglichkeit</span>（确知的：不是统计概率，而是存在确知）。</li><li><span class=\"de-term\">Unbestimmte Möglichkeit</span>（何时到来不确定的：每一刻皆有可能）。</li></ol><p><span class=\"de-term\">das Man</span> 用“人总有一死，但不是现在”来麻痹自己；而本真的 <span class=\"de-term\">Vorlaufen</span>（先行）坦然直面有限性，使每一天的抉择重新获得沉甸甸的分量，赢得<em>向死自由</em>！</p>",
              de: "<p>Der Tod ist schlechthin unvertretbar (<span class=\"de-term\">Unvertretbarkeit</span>). <strong>Hügli &amp; Byung-Chul Han</strong> (Rentsch Kap. 7) arbeiten seine fünf Existenzial-Charaktere heraus: <span class=\"de-term\">eigenste</span>, <span class=\"de-term\">unbezügliche</span>, <span class=\"de-term\">unüberholbare</span>, <span class=\"de-term\">gewisse</span> und <span class=\"de-term\">unbestimmte Möglichkeit</span>. Das <span class=\"de-term\">Vorlaufen</span> durchbricht die Beruhigung des Man und schenkt <em>Freiheit zum Tode</em>.</p>"
            }
          },
          { type: "simulator", simId: "deathResolveLab" }
        ]
      },
      {
        id: "ch5-s2", num: "§§ 54–60",
        title: {
          hu: "Ruf des Gewissens, Ontológiai Schuld & Entschlossenheit (Luckner: Heidegger és az Etika)",
          en: "Ruf des Gewissens, Ontological Schuld & Entschlossenheit (Luckner on Ethics)",
          zh: "良知的呼唤（Ruf）、存在论 Schuld 与 Entschlossenheit（Luckner 论伦理）",
          de: "Ruf des Gewissens, Ontologische Schuld & Entschlossenheit (Luckner)"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>Honnan tudjuk, hogy az <span class=\"de-term\">Eigentlichkeit</span> nem csupán elméleti konstrukció? A <strong>lelkiismeret</strong> (<span class=\"de-term\">Gewissen</span>) jelensége tanúsítja (§§ 54–60)! De Heidegger itt is lebontja a hétköznapi erkölcsprédikációt:</p><ul><li><strong>Ki hív és mit mond?</strong> A <span class=\"de-term\">Ruf</span> magából a <span class=\"de-term\">Dasein</span>-ból szól önmagához — az <span class=\"de-term\">Unheimlichkeit</span> mélyéről, a <strong>csend</strong> (<span class=\"de-term\">Schweigen</span>) móduszában! Nem ad kész recepteket; egyetlen szava van: <em>„Schuldig!”</em></li><li><strong>Mit jelent az ontológiai <span class=\"de-term\">Schuld</span>?</strong> Kettős végességet (<em>Grundsein einer Nichtigkeit</em>): (1) Nem mi választottuk saját kezdetünket (<span class=\"de-term\">Geworfenheit</span>), mégis nekünk kell felelnünk érte; (2) minden konkrét döntéssel (<span class=\"de-term\">Entwurf</span>) kizárunk más, meg nem valósított lehetőségeket!</li><li><strong>A válasz: <span class=\"de-term\">Entschlossenheit</span> (§ 60):</strong> Nem vak, merev makacsság, hanem a „lelkiismeret-akarni-birtoklás” (<em>Gewissen-haben-wollen</em>): tiszta, helyzetre nyitott, felelős önválasztás. Andreas Luckner (Rentsch 8. fej.) megmutatja: noha Heidegger nem ír normatív szabályrendszert, a „hogyan lehetsz önálló személy?” kérdéséhez páratlan gyakorlati-etikai keretet ad.</li></ul>",
              en: "<p>How do we know <span class=\"de-term\">Eigentlichkeit</span> is real and not a philosopher's daydream? Through the phenomenon of <strong>conscience</strong> (<span class=\"de-term\">Gewissen</span>, §§ 54–60):</p><ul><li><strong>Who calls and what is said?</strong> The <span class=\"de-term\">Ruf</span> comes from <span class=\"de-term\">Dasein</span> itself—out of <span class=\"de-term\">Unheimlichkeit</span>, in the mode of <strong>silence</strong> (<span class=\"de-term\">Schweigen</span>)! It offers no rulebook; it calls <span class=\"de-term\">Dasein</span> back from <span class=\"de-term\">das Man</span> to its ontological <span class=\"de-term\">Schuld</span>.</li><li><strong>What is ontological <span class=\"de-term\">Schuld</span>?</strong> Twofold structural finitude (<em>being the ground of a nullity</em>): (1) we never created our own <span class=\"de-term\">Geworfenheit</span> yet must take responsibility for it; (2) choosing one possibility inevitably excludes all others.</li><li><strong>The answer: <span class=\"de-term\">Entschlossenheit</span> (§ 60):</strong> Lucid, situation-responsive self-ownership (<em>wanting to have a conscience</em>). As Andreas Luckner argues (Rentsch Ch. 8), even without prescriptive moral laws, Heidegger offers a profound phenomenology of moral personhood.</li></ul>",
              zh: "<p>我们如何确证 <span class=\"de-term\">Eigentlichkeit</span> 并非哲学家的空想？答案藏在<strong>良知</strong>（<span class=\"de-term\">Gewissen</span>，§§ 54–60）现象中：</p><ul><li><strong>谁在呼唤？说了什么？</strong><span class=\"de-term\">Ruf</span> 来自处在 <span class=\"de-term\">Unheimlichkeit</span> 深处的 <span class=\"de-term\">Dasein</span> 自身，以<strong>沉默</strong>（<span class=\"de-term\">Schweigen</span>）的方式发声！它不给道德清单，只将人从 <span class=\"de-term\">das Man</span> 召回自身的存在论 <span class=\"de-term\">Schuld</span>。</li><li><strong>何为存在论 <span class=\"de-term\">Schuld</span>？</strong>有限性的双重否定性（<em>成为某种无的根据</em>）：（1）我们无法自造自己的 <span class=\"de-term\">Geworfenheit</span>，却必须承接它；（2）选择一种可能必然排斥其他可能。</li><li><strong>回应即 <span class=\"de-term\">Entschlossenheit</span>（§ 60）：</strong>清醒、向具体处境敞开的自主承担。Andreas Luckner（Rentsch 第8章）指出，这虽非规范伦理学手册，却为“成为自主负责的人格”奠定了深刻现象学基础。</li></ul>",
              de: "<p>Das <span class=\"de-term\">Gewissen</span> (§§ 54–60) bezeugt die Eigentlichkeit: Im Modus des Schweigens ruft das unheimliche Dasein sich selbst aus dem Man zurück in seine ontologische <span class=\"de-term\">Schuld</span> (Grundsein einer Nichtigkeit). Die Antwort darauf ist <span class=\"de-term\">Entschlossenheit</span> — laut <strong>Andreas Luckner</strong> (Rentsch Kap. 8) ein bedeutender Beitrag zur Frage personaler Selbstverantwortung.</p>"
            }
          }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 6: ZEITLICHKEIT, GESCHICHTLICHKEIT & WHY SEIN UND ZEIT BROKE OFF
  // =========================================================================
  {
    id: "ch6", num: "VI.", part: "p3", tagColor: "amber",
    sourceBadge: { hu: "Sein und Zeit §§ 61–83 • Heinz, Rentsch, Gander, Kisiel & Thomä (Rentsch 9–13. fej.)", en: "Sein und Zeit §§ 61–83 • Heinz, Rentsch, Gander, Kisiel & Thomä (Rentsch Ch. 9–13)", zh: "《Sein und Zeit》§§ 61–83 • Heinz、Rentsch、Gander、Kisiel 与 Thomä（第9–13章）", de: "Sein und Zeit §§ 61–83 • Heinz, Rentsch, Gander, Kisiel & Thomä (Kap. 9–13)" },
    shortTitle: { hu: "VI. Zeitlichkeit & a Töredék Titka", en: "VI. Zeitlichkeit & the Unfinished Torso", zh: "VI. Zeitlichkeit 与未竟之谜", de: "VI. Zeitlichkeit & das Fragment" },
    title: {
      hu: "VI. fejezet — Ekstatikus Zeitlichkeit, Geschichtlichkeit és Miért Szakadt Meg a Sein und Zeit? (§§ 61–83)",
      en: "Chapter VI — Ecstatic Zeitlichkeit, Geschichtlichkeit & Why Sein und Zeit Broke Off (§§ 61–83)",
      zh: "第六章 — 出神的 Zeitlichkeit、Geschichtlichkeit 与《Sein und Zeit》为何中断？（§§ 61–83）",
      de: "Kapitel VI — Ekstatische Zeitlichkeit, Geschichtlichkeit & das Scheitern von Sein und Zeit (§§ 61–83)"
    },
    lead: {
      hu: "A könyv címének végső feloldása: a Sorge értelme az ekstatikus Zeitlichkeit (Zukunft–Gewesenheit–Gegenwart), amely megalapozza a történelmet (Geschichtlichkeit) — és Kisiel + Thomä feltárják, miért vezetett a III. szakasz kudarca a Kehre-hez!",
      en: "Unlocking the book's title: the meaning of Sorge is ecstatic Zeitlichkeit (Zukunft–Gewesenheit–Gegenwart), grounding Geschichtlichkeit—plus Kisiel & Thomä explaining how the breakdown of Div. III triggered the Kehre.",
      zh: "揭晓书名终极密码：Sorge 的意义正是出神的 Zeitlichkeit（将来–曾在–当下），由此奠基历史性（Geschichtlichkeit）——并结合 Kisiel 与 Thomä 揭示第三篇中断如何催生 Kehre！",
      de: "Die Auflösung des Buchtitels: Der Sinn der Sorge ist ekstatische Zeitlichkeit (Zukunft–Gewesenheit–Gegenwart) als Grund der Geschichtlichkeit — und warum das Scheitern von Abschnitt I.3 (Kisiel & Thomä) zur Kehre führte."
    },
    sections: [
      {
        id: "ch6-s1", num: "§§ 61–83",
        title: {
          hu: "A 3 Ekstase (Zukunft, Gewesenheit, Gegenwart), Augenblick & Geschichtlichkeit",
          en: "The 3 Ekstasen (Zukunft, Gewesenheit, Gegenwart), Augenblick & Geschichtlichkeit",
          zh: "三大出神维度（Zukunft、Gewesenheit、Gegenwart）、Augenblick 与历史性",
          de: "Die 3 Ekstasen, Augenblick, Geschichtlichkeit & Innerzeitigkeit"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <strong><span class=\"de-term\">vorlaufende Entschlossenheit</span></strong> (§ 62) megmutatja a teljes idő-struktúrát (§ 65, Marion Heinz &amp; Thomas Rentsch, 9–10. fej.). Az idő nem külső „tartály”, hanem három egymást átható kilépés (<span class=\"de-term\">Ekstasen</span>):</p><ul><li><strong><span class=\"de-term\">Zukunft</span> (jövő — elsőbbséggel!):</strong> A <span class=\"de-term\">Dasein</span> magához érkezik saját lehetőségei (<span class=\"de-term\">Entwurf</span> / <span class=\"de-term\">Vorlaufen</span>) felől.</li><li><strong><span class=\"de-term\">Gewesenheit</span> (volt-lét, nem holt múlt!):</strong> Csak azért van élő múltunk (<span class=\"de-term\">Geworfenheit</span>), mert jövőnk felől újra és újra vállaljuk és ismételjük (<span class=\"de-term\">Wiederholung</span>)!</li><li><strong><span class=\"de-term\">Gegenwart</span> / <span class=\"de-term\">Augenblick</span> (jelen / pillanat):</strong> A hiteles jelen nem puszta elmerülés a tárgyakban, hanem a tiszta cselekvő helyzetfelismerés (<span class=\"de-term\">Augenblick</span>).</li></ul><p>Ebből két monumentális következmény adódik: (1) <strong><span class=\"de-term\">Geschichtlichkeit</span> (§§ 72–77, Gander 11. fej.):</strong> A történelem nem poros múzeumi tények halmaza, hanem az örökség (<span class=\"de-term\">Erbe</span>) alkotó megismétlése egyéni sorsként (<span class=\"de-term\">Schicksal</span>) és nemzedéki küldetésként (<span class=\"de-term\">Geschick</span>). (2) <strong><span class=\"de-term\">Innerzeitigkeit</span> (§§ 78–82):</strong> A fizikai, mérhető óraidő csak e mélyebb <span class=\"de-term\">Zeitlichkeit</span> kisimított, elszegényített árnyéka!</p>",
              en: "<p><strong><span class=\"de-term\">Vorlaufende Entschlossenheit</span></strong> (§ 62) reveals the full temporal engine (§ 65; Marion Heinz &amp; Thomas Rentsch, Ch. 9–10). Primordial time is not an external container, but three interwoven <span class=\"de-term\">Ekstasen</span>:</p><ul><li><strong><span class=\"de-term\">Zukunft</span> (future — primary!):</strong> <span class=\"de-term\">Dasein</span> coming toward itself through <span class=\"de-term\">Entwurf</span> and <span class=\"de-term\">Vorlaufen</span>.</li><li><strong><span class=\"de-term\">Gewesenheit</span> (having-been, not dead past!):</strong> We retrieve our thrown heritage (<span class=\"de-term\">Geworfenheit</span>) from the future via creative <span class=\"de-term\">Wiederholung</span>.</li><li><strong><span class=\"de-term\">Gegenwart</span> / <span class=\"de-term\">Augenblick</span> (moment of vision):</strong> Authentic present is lucid situational action, not passive absorption.</li></ul><p>Two vast consequences follow: (1) <strong><span class=\"de-term\">Geschichtlichkeit</span> (§§ 72–77, Gander Ch. 11)</strong>—history as active retrieval of <span class=\"de-term\">Erbe</span> into <span class=\"de-term\">Schicksal</span> and shared <span class=\"de-term\">Geschick</span>; (2) <strong><span class=\"de-term\">Innerzeitigkeit</span> (§§ 78–82)</strong>—linear clock-time is merely a leveled-down derivative of ecstatic <span class=\"de-term\">Zeitlichkeit</span>!</p>",
              zh: "<p><strong><span class=\"de-term\">vorlaufende Entschlossenheit</span></strong>（§ 62）揭示了时间性的完整引擎（§ 65；Marion Heinz 与 Thomas Rentsch 第9–10章）。源初时间不是外在容器，而是三维交织的出神（<span class=\"de-term\">Ekstasen</span>）：</p><ul><li><strong><span class=\"de-term\">Zukunft</span>（将来——居于首位！）：</strong><span class=\"de-term\">Dasein</span> 从自身可能性走向自身。</li><li><strong><span class=\"de-term\">Gewesenheit</span>（曾在，非死去之过去！）：</strong>唯有从将来出发，我们才不断以创造性重演（<span class=\"de-term\">Wiederholung</span>）激活自己的 <span class=\"de-term\">Geworfenheit</span>！</li><li><strong><span class=\"de-term\">Gegenwart</span> / <span class=\"de-term\">Augenblick</span>（当下/瞬间）：</strong>本真当下是洞悉处境的决断瞬间，而非被动沉溺。</li></ul><p>由此引出两大推论：（1）<strong><span class=\"de-term\">Geschichtlichkeit</span>（§§ 72–77，Gander 第11章）：</strong>历史是将遗产（<span class=\"de-term\">Erbe</span>）重演为个体命运（<span class=\"de-term\">Schicksal</span>）与共同体天命（<span class=\"de-term\">Geschick</span>）；（2）<strong><span class=\"de-term\">Innerzeitigkeit</span>（§§ 78–82）：</strong>线性钟表时间只是被拉平的派生影子！</p>",
              de: "<p>Die <span class=\"de-term\">vorlaufende Entschlossenheit</span> erschließt die <span class=\"de-term\">Zeitlichkeit</span> (§ 65; Heinz &amp; Rentsch Kap. 9–10) als Einheit dreier <span class=\"de-term\">Ekstasen</span>: Primat der <span class=\"de-term\">Zukunft</span>, Rückholung der <span class=\"de-term\">Gewesenheit</span> (<span class=\"de-term\">Wiederholung</span>) und eigentlicher <span class=\"de-term\">Augenblick</span>. Daraus entspringen <span class=\"de-term\">Geschichtlichkeit</span> (§§ 72–77; Gander Kap. 11) und die abgeleitete Uhrzeit (<span class=\"de-term\">Innerzeitigkeit</span>, §§ 78–82).</p>"
            }
          },
          { type: "simulator", simId: "temporalityLab" }
        ]
      },
      {
        id: "ch6-s2", num: "1927–1930",
        title: {
          hu: "Miért bukott el a „Zeit und Sein” szakasz? (Kisiel & Thomä, Rentsch 12–13. fej.)",
          en: "Why Did 'Zeit und Sein' Fail? (Kisiel & Thomä, Rentsch Ch. 12–13)",
          zh: "“Zeit und Sein”为何受挫？（Kisiel 与 Thomä，Rentsch 第12–13章）",
          de: "Das Versagen von „Zeit und Sein“ & Heideggers Selbstkritik (Kisiel & Thomä, Kap. 12–13)"
        },
        blocks: [
          {
            type: "callout", variant: "defense",
            content: {
              hu: "<strong>Theodore Kisiel (12. fej.) és Dieter Thomä (13. fej.) kulcsfeltárása:</strong> A <span class=\"de-term\">Sein und Zeit</span> 1926-ban akadémiai nyomásra, rohamban készült el, és a 3. szakaszban (<em>Zeit und Sein</em>) Heidegger elakadt. 1941-ben ő maga egy ismeretlen hegy megmászásához hasonlította a művet, ahol a vándor néha „megcsúszik”. Mi volt a belső akadály? A <span class=\"de-term\">Sein und Zeit</span> még mindig a <span class=\"de-term\">Dasein</span> felől (kanti-husserli transzcendentális mintára) próbálta elgondolni a <span class=\"de-term\">Sein</span>-t — így könnyen „antropológiai szubjektivizmusnak” tűnhetett! Ezért fordult meg Heidegger gondolkodása a 30-as évektől (<span class=\"de-term\">Kehre</span>): a nyelv, a művészet, a történelem (<span class=\"de-term\">Seinsgeschichte</span>) és a gondolkodás megszólítottsága (<span class=\"de-term\">Was heißt Denken?</span>) felé!",
              en: "<strong>Theodore Kisiel (Ch. 12) &amp; Dieter Thomä (Ch. 13):</strong> Rushed to press in 1926 under academic pressure, <span class=\"de-term\">Sein und Zeit</span> stalled at Div. III (<em>Zeit und Sein</em>). In 1941 Heidegger compared it to climbing an uncharted peak where the hiker sometimes slips. Why? Approaching <span class=\"de-term\">Sein</span> from <span class=\"de-term\">Dasein</span> still echoed Kantian-Husserlian transcendental subjectivity, risking misreading as mere anthropology! That productive impasse sparked the <span class=\"de-term\">Kehre</span> toward language, art, <span class=\"de-term\">Seinsgeschichte</span>, and <span class=\"de-term\">Was heißt Denken?</span>.",
              zh: "<strong>Theodore Kisiel（第12章）与 Dieter Thomä（第13章）的精深考证：</strong>1926年在教职压力下仓促付梓后，第三篇《Zeit und Sein》陷入僵局。海德格尔晚年将其比作攀登无人登顶的险峰，途中难免失足。根本症结在于：从 <span class=\"de-term\">Dasein</span> 出发逼近 <span class=\"de-term\">Sein</span> 仍残留康德-胡塞尔先验主体论痕迹！正是这一“富有教益的挫败”催生了 <span class=\"de-term\">Kehre</span>——转向语言、艺术、<span class=\"de-term\">Seinsgeschichte</span> 与《<span class=\"de-term\">Was heißt Denken?</span>》！",
              de: "<strong>Theodore Kisiel (Kap. 12) &amp; Dieter Thomä (Kap. 13):</strong> 1926 unter Publikationsdruck abgeschlossen, geriet Abschnitt I.3 ins Stocken — 1941 verglich Heidegger das Buch mit einer Erstbesteigung samt Abstürzen. Der transzendentale Ansatz beim Dasein blieb der Subjektmetaphysik zu nahe; dieses produktive Scheitern öffnete die <span class=\"de-term\">Kehre</span>!"
            }
          }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 7: WAS HEISST DENKEN? PART I (1951–52)
  // =========================================================================
  {
    id: "ch7", num: "VII.", part: "p4", tagColor: "sky",
    sourceBadge: { hu: "Was heißt Denken? I. rész (1951–52, I–X. előadás)", en: "What Is Called Thinking? Part I (1951–52, Lectures I–X)", zh: "《Was heißt Denken?》第一部分（1951–52，第1–10讲）", de: "Was heißt Denken? Teil I (1951/52, Vorlesungen I–X)" },
    shortTitle: { hu: "VII. Was heißt Denken? I (Nietzsche)", en: "VII. Was heißt Denken? I (Nietzsche)", zh: "VII.《Was heißt Denken?》上（尼采）", de: "VII. Was heißt Denken? I (Nietzsche)" },
    title: {
      hu: "VII. fejezet — Was heißt Denken? I. rész: Entzug, „A tudomány nem gondolkodik”, Handwerk & Nietzsche",
      en: "Chapter VII — Was heißt Denken? Part I: Entzug, 'Science Does Not Think', Handwerk & Nietzsche",
      zh: "第七章 —《Was heißt Denken?》第一部分：退隐、“科学不思”、手艺与尼采",
      de: "Kapitel VII — Was heißt Denken? Teil I: Entzug, „Die Wissenschaft denkt nicht“, Handwerk & Nietzsche"
    },
    lead: {
      hu: "Heidegger 1951–52-es freiburgi visszatérő előadássorozata — híd a 30–40-es évek Nietzsche-korszakából a késői nyelv- és technika-filozófiába. Miért állítja, hogy még nem gondolkodunk, és mi Nietzsche „bosszúja” (Rache) az idő ellen?",
      en: "Heidegger's landmark 1951–52 return lectures at Freiburg—bridging his Nietzsche confrontation and his late philosophy of language and technology. Why are we 'still not thinking', and what is Nietzsche's metaphysical Rache against time?",
      zh: "海德格尔 1951–52 年重返弗莱堡讲坛的里程碑讲演，连接尼采研究与后期语言技术哲学的桥梁：为何说我们“尚未思想”？尼采反抗时间的 Rache（复仇）究竟隐藏着什么？",
      de: "Heideggers Freiburger Rückkehr-Vorlesung 1951/52 — Brücke von der Nietzsche-Auseinandersetzung zum späten Sprach- und Technikdenken: Entzug, Handwerk, blühender Baum und Nietzsches Rache gegen die Zeit."
    },
    sections: [
      {
        id: "ch7-s1", num: "WhD I.1–4",
        title: {
          hu: "Entzug, „Die Wissenschaft denkt nicht”, az Asztalosinas & a Virágzó Fa",
          en: "Entzug, 'Die Wissenschaft denkt nicht', the Cabinetmaker & the Blooming Tree",
          zh: "Entzug、“科学不思”、木匠学徒与盛开之树",
          de: "Entzug, „Die Wissenschaft denkt nicht“, Schreinerlehrling & blühender Baum"
        },
        blocks: [
          {
            type: "quote",
            text: {
              hu: "Das Bedenklichste in unserer bedenklichen Zeit ist, daß wir noch nicht denken.",
              en: "Most thought-provoking in our thought-provoking time is that we are still not thinking.",
              zh: "在我们这个发人深思的时代里，最发人深思的莫过于我们尚未思想。",
              de: "Das Bedenklichste in unserer bedenklichen Zeit ist, daß wir noch nicht denken."
            },
            author: {
              hu: "Martin Heidegger: Was heißt Denken? I. rész, I. előadás (1951)",
              en: "Martin Heidegger, What Is Called Thinking?, Part I, Lecture I (1951)",
              zh: "马丁·海德格尔《Was heißt Denken?》第一部分第一讲 (1951)",
              de: "Martin Heidegger: Was heißt Denken? Teil I, 1. Vorlesung (1951)"
            }
          },
          {
            type: "html",
            content: {
              hu: "<p>A <span class=\"de-term\">Was heißt Denken?</span> I. részének négy felejthetetlen motívuma azonnal megvilágítja a késői Heidegger lényegét:</p><ol><li><strong>Visszahúzódás és vonzás (<span class=\"de-term\">Entzug</span> &amp; <span class=\"de-term\">Zug</span>):</strong> Azért nem gondolkodunk még, mert a legmélyebb megfontolandó elvonul előlünk — ám épp visszahúzódása vonz bennünket magával, így lesz az ember „mutató jellé” (Hölderlin <em>Mnemosyne</em>: <em>„Ein Zeichen sind wir, deutungslos…”</em>).</li><li><strong>„<span class=\"de-term\">Die Wissenschaft denkt nicht</span>” és a <span class=\"de-term\">Sprung</span>:</strong> A tudományok nagyszerűen kutatnak saját területükön (történelem, fizika, matematika), de <em>fizikai kísérlettel nem válaszolható meg, mi a fizika lényege</em>. A tudomány és a gondolkodás között nincs sima híd, csak <strong>ugrás</strong> (<span class=\"de-term\">Sprung</span>)!</li><li><strong><span class=\"de-term\">Handwerk</span> &amp; <span class=\"de-term\">lernen lassen</span>:</strong> A gondolkodás nem egyetemi rutin, hanem kézművesség (<span class=\"de-term\">Handwerk</span>) — mint az asztalosinasé, akinek a fa rejtett alakjaira kell válaszolnia (a kéz nem puszta fogószerv: a majomnak nincs „keze”, mert a kéz a nyelvben és gondolkodásban gyökerezik!). Az igazi tanítás pedig nehezebb a tanulásnál, mert <strong>„tanulni hagyni”</strong> (<span class=\"de-term\">lernen lassen</span>) kell.</li><li><strong>A virágzó fa &amp; a <span class=\"de-term\">Vorstellen</span> kritikája:</strong> A modern természettudomány és „egysínes gondolkodás” (<span class=\"de-term\">eingleisiges Denken</span>) hajlamos a mezőn álló virágzó fát agyi áramokra és elektromos töltésekre redukálni. Heidegger kérése kristálytiszta: <em>„Hagyjuk végre a fát ott állni, ahol áll!”</em></li></ol>",
              en: "<p>Four unforgettable images in Part I of <span class=\"de-term\">Was heißt Denken?</span> illuminate later Heidegger at a glance:</p><ol><li><strong>Withdrawal &amp; Draft (<span class=\"de-term\">Entzug</span> &amp; <span class=\"de-term\">Zug</span>):</strong> We are not yet thinking because what must be thought withdraws—and in withdrawing draws us along, turning man into a pointer (Hölderlin's <em>Mnemosyne</em>: <em>'We are a sign that is not read…'</em>).</li><li><strong>'<span class=\"de-term\">Die Wissenschaft denkt nicht</span>' &amp; the <span class=\"de-term\">Sprung</span>:</strong> Not anti-science! Physics cannot use physics to think what the essence of physics is. Between science and thinking there is no bridge—only a leap (<span class=\"de-term\">Sprung</span>).</li><li><strong><span class=\"de-term\">Handwerk</span> &amp; <span class=\"de-term\">lernen lassen</span>:</strong> Thinking is handicraft—like a cabinetmaker's apprentice responding to the hidden shapes slumbering inside wood. True teaching is harder than learning because it means 'letting learn' (<span class=\"de-term\">lernen lassen</span>).</li><li><strong>The Blooming Tree vs. <span class=\"de-term\">Vorstellen</span>:</strong> One-track thinking (<span class=\"de-term\">eingleisiges Denken</span>) reduces a blooming tree in a meadow to brain currents and ion charges. Heidegger pleads: <em>'Let us finally leave the tree where it stands!'</em></li></ol>",
              zh: "<p>《<span class=\"de-term\">Was heißt Denken?</span>》第一部分以四个难忘意象点亮后期海德格尔精髓：</p><ol><li><strong>退隐与牵引（<span class=\"de-term\">Entzug</span> 与 <span class=\"de-term\">Zug</span>）：</strong>最值得思者向我们退隐，却正是在退隐中牵引我们进入思（荷尔德林：“我们是一个无解的标志”）。</li><li><strong>“<span class=\"de-term\">Die Wissenschaft denkt nicht</span>”与 <span class=\"de-term\">Sprung</span>：</strong>绝非贬低科学，而是指出物理学无法用物理实验去思考“物理学之本质为何”——从科学进入思只能依靠跳跃（<span class=\"de-term\">Sprung</span>）。</li><li><strong><span class=\"de-term\">Handwerk</span>（手艺）与 <span class=\"de-term\">lernen lassen</span>（让学）：</strong>思如木匠学徒回应木纹中沉睡的形态；真正的教比学更难，因为教就是“让人学会学”。</li><li><strong>盛开之树 vs. <span class=\"de-term\">Vorstellen</span>（表象）：</strong>单轨思维（<span class=\"de-term\">eingleisiges Denken</span>）把草地上的花树化约为脑电流与电荷——海德格尔呼吁：<em>“让我们终于让那棵树站在它原本站立的地方吧！”</em></li></ol>",
              de: "<p>Vier prägende Motive von <span class=\"de-term\">Was heißt Denken?</span> Teil I: (1) <span class=\"de-term\">Entzug</span> und <span class=\"de-term\">Zug</span> (Hölderlin: „Ein Zeichen sind wir…“); (2) „<span class=\"de-term\">Die Wissenschaft denkt nicht</span>“ — ins Denken führt nur der <span class=\"de-term\">Sprung</span>; (3) Denken als <span class=\"de-term\">Handwerk</span> (Schreinerlehrling) und Lehren als <span class=\"de-term\">lernen lassen</span>; (4) Kritik des <span class=\"de-term\">eingleisigen Denkens</span> und <span class=\"de-term\">Vorstellens</span> am Beispiel des blühenden Baumes.</p>"
            }
          }
        ]
      },
      {
        id: "ch7-s2", num: "WhD I.5–10",
        title: {
          hu: "Szembenézés Nietzschével: „Die Wüste wächst”, Rache az Idő Ellen & Ewige Wiederkehr",
          en: "Confronting Nietzsche: 'Die Wüste wächst', Rache Against Time & Eternal Recurrence",
          zh: "直面尼采：“荒漠在增长”、反抗时间的 Rache 与永恒轮回",
          de: "Auseinandersetzung mit Nietzsche: „Die Wüste wächst“, Rache & Ewige Wiederkehr"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>Heidegger először óva int („először találd meg, aztán veszítsd el Nietzschét — inkább tanulj előtte 10–15 évig Arisztotelészt!”), majd három kulcsmotívumon át leleplezi a teljes modern metafizika beteljesedését:</p><ul><li><strong>„<span class=\"de-term\">Die Wüste wächst</span>” (A sivatag nő):</strong> A pusztulás (<em>Verwüstung</em>) több mint rombolás — a jövőbeli növekedés elfojtása, <em>Mnemosyne</em> (a megőrző emlékezés) elűzése. Ebben él <strong><span class=\"de-term\">der letzte Mensch</span></strong> (az „utolsó ember”, aki kényelmesen „pislog” / <em>blinzeln</em>), szemben az <strong><span class=\"de-term\">Übermensch</span></strong>-sel (aki Heidegger olvasatában nem szuperhős-zsarnok, hanem <em>híd és átmenet</em> a régi ember túllépése felé).</li><li><strong>A <span class=\"de-term\">Rache</span> (bosszú) metafizikája:</strong> Schellingtől („<em>Wollen ist Ursein</em>”) Schopenhaueren át Nietzschéig az újkori lét lényege az <em>Akarat</em>. Zarathusztra definíciója villámcsapás: a bosszú <strong>„az akarat ellenszenve az idővel és annak ’Volt’-jával szemben”</strong> (<em>des Willens Widerwille gegen die Zeit und ihr ’Es war’</em>). Mivel az akarat nem tud hátrafelé akarni, megveti a mulandóságot!</li><li><strong>Az <span class=\"de-term\">ewige Wiederkehr des Gleichen</span> (örök visszatérés):</strong> Nietzsche ezzel akarja megváltani az akaratot a bosszútól — ám Heidegger feltárja, hogy az idő Arisztotelész <em>Fizika IV.</em> óta tartó „elmúló most-ok” képe mögött még mindig a kimondatlan alaprejtély lappang: <strong><span class=\"de-term\">Sein und Zeit</span></strong>!</li></ul>",
              en: "<p>After advising students to study Aristotle for 10–15 years before tackling Nietzsche ('first find him, then lose him'), Heidegger uncovers the hidden climax of Western metaphysics in three steps:</p><ul><li><strong>'<span class=\"de-term\">Die Wüste wächst</span>' (The wasteland grows):</strong> Devastation (<em>Verwüstung</em>) blocks future growth and expels <em>Mnemosyne</em>. Here dwells <strong><span class=\"de-term\">der letzte Mensch</span></strong> (the 'last man' who complacently 'blinks'), contrasted with the <strong><span class=\"de-term\">Übermensch</span></strong> (a bridge/passage beyond modern man, NOT a biological tyrant).</li><li><strong>Metaphysics of <span class=\"de-term\">Rache</span> (revenge):</strong> From Schelling ('<em>Willing is primal Being</em>') through Schopenhauer to Nietzsche, modern Being is conceived as Will. Zarathustra defines revenge as <strong>'the will's revulsion against time and its It-was'</strong> (<em>des Willens Widerwille gegen die Zeit und ihr 'Es war'</em>).</li><li><strong><span class=\"de-term\">Ewige Wiederkehr des Gleichen</span>:</strong> Nietzsche's cure for revenge—yet Heidegger traces this view of transience back to Aristotle's <em>Physics IV</em>, exposing what remains unthought across all metaphysics: <strong><span class=\"de-term\">Sein und Zeit</span></strong>!</li></ul>",
              zh: "<p>海德格尔告诫学生先读十至十五年亚里士多德再去碰尼采（“先找到他，再失去他”），继而从三重脉络剖析西方形而上学的完成：</p><ul><li><strong>“<span class=\"de-term\">Die Wüste wächst</span>”（荒漠在增长）：</strong>荒漠化（<em>Verwüstung</em>）比摧毁更深，它驱逐 <em>Mnemosyne</em> 并扼杀未来生机；安逸“眨眼”的<strong><span class=\"de-term\">der letzte Mensch</span></strong>（末人）与作为过渡桥梁（而非暴君）的<strong><span class=\"de-term\">Übermensch</span></strong>（超人）形成尖锐对照。</li><li><strong><span class=\"de-term\">Rache</span>（复仇）的形而上学：</strong>从谢林（“意欲即原初存在”）到叔本华再到尼采，存在被等同于意志。查拉图斯特拉定义复仇为<strong>“意志对时间及其‘曾是’的反感”</strong>（<em>des Willens Widerwille gegen die Zeit und ihr 'Es war'</em>）！</li><li><strong><span class=\"de-term\">ewige Wiederkehr des Gleichen</span>（相同者的永恒轮回）：</strong>尼采借此求得摆脱复仇的解脱，但海德格尔追根溯源至亚里士多德《物理学》第四卷，指明全部形而上学背后未思的真正核心仍是：<strong><span class=\"de-term\">Sein und Zeit</span></strong>！</li></ul>",
              de: "<p>Nach der Warnung, erst Aristoteles zu studieren, analysiert Heidegger Nietzsches „<span class=\"de-term\">Die Wüste wächst</span>“ (Verwüstung als Vertreibung der Mnemosyne), den blinzelnden <span class=\"de-term\">letzten Menschen</span> vs. <span class=\"de-term\">Übermensch</span> sowie das Wesen der <span class=\"de-term\">Rache</span> als „des Willens Widerwille gegen die Zeit und ihr ‚Es war‘“. Selbst die <span class=\"de-term\">ewige Wiederkehr des Gleichen</span> verweist noch auf das Ungedachte seit Aristoteles' Physik IV: <span class=\"de-term\">Sein und Zeit</span>!</p>"
            }
          },
          { type: "simulator", simId: "thinkingWithdrawalLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 8: WAS HEISST DENKEN? PART II & LATER THINKING (SPRACHE, KUNST, GE-STELL)
  // =========================================================================
  {
    id: "ch8", num: "VIII.", part: "p4", tagColor: "emerald",
    sourceBadge: { hu: "Was heißt Denken? II. rész (I–XI) • Steiner III. fejezet (Sprache, Kunst, Ge-stell)", en: "What Is Called Thinking? Part II (I–XI) • Steiner Ch. III (Language, Art, Ge-stell)", zh: "《Was heißt Denken?》第二部分 • Steiner 第三章（语言、艺术、Ge-stell）", de: "Was heißt Denken? Teil II (I–XI) • Steiner Kap. III (Sprache, Kunst, Ge-stell)" },
    shortTitle: { hu: "VIII. Denken ist Danken & Ge-stell", en: "VIII. Denken ist Danken & Ge-stell", zh: "VIII. 思即感恩与 Ge-stell", de: "VIII. Denken ist Danken & Ge-stell" },
    title: {
      hu: "VIII. fejezet — Was heißt Denken? II. rész & a Késői Filozófia: Denken ist Danken, Parmenidész, Művészet & Ge-stell",
      en: "Chapter VIII — Was heißt Denken? Part II & Later Thinking: Denken ist Danken, Parmenides, Art & Ge-stell",
      zh: "第八章 —《Was heißt Denken?》第二部分与后期哲学：思即感恩、巴门尼德、艺术与 Ge-stell",
      de: "Kapitel VIII — Was heißt Denken? Teil II & Spätphilosophie: Denken ist Danken, Parmenides, Kunst & Ge-stell"
    },
    lead: {
      hu: "A gondolkodás mint hála (Gedanc → Denken, Gedächtnis, Danken), Parmenidész 6. töredékének megfejtése (Zwiefalt), a nyelv mint Haus des Seins, a műalkotás (Welt vs. Erde) és korunk nagy diagnózisa: a modern technika lényege mint Ge-stell.",
      en: "Thinking as gratitude (Gedanc → Denken, Gedächtnis, Danken), unlocking Parmenides Fr. 6 (Zwiefalt), language as Haus des Seins, art as strife of Welt and Erde, and Heidegger's signature modern diagnosis: technology as Ge-stell.",
      zh: "作为感恩之思（Gedanc → 思、忆、谢）、解读巴门尼德残篇第6条（Zwiefalt）、作为存在之家的语言、世界与大地的艺术争执，以及当代技术本质诊断：Ge-stell 与 Gelassenheit。",
      de: "Denken als Danken (Gedanc), Parmenides Fr. 6 (Zwiefalt), Sprache als Haus des Seins, Kunstwerk (Streit von Welt und Erde) und die Gegenwartsdiagnose des Ge-stells samt Gelassenheit und Geviert."
    },
    sections: [
      {
        id: "ch8-s1", num: "WhD II.1–11",
        title: {
          hu: "A 4 Kérdés, Denken ist Danken & Parmenidész 6. Töredéke (Zwiefalt)",
          en: "The 4 Senses, Denken ist Danken & Parmenides Fragment 6 (Zwiefalt)",
          zh: "四重发问、Denken ist Danken 与巴门尼德残篇第6条（Zwiefalt）",
          de: "Die 4 Bedeutungen, Denken ist Danken & Parmenides Fr. 6 (Zwiefalt)"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>A <span class=\"de-term\">Was heißt Denken?</span> II. része négy rétegre bontja a cím kérdését: (1) mit jelöl a „gondolkodás” szó; (2) mit ért rajta a hagyományos <span class=\"de-term\">Logik</span> (amely a modern <span class=\"de-term\">Logistik</span>-ban és az „elektronikus agyban” / <span class=\"de-term\">Elektronengehirn</span> csúcsosodik ki); (3) milyen feltételek kellenek hozzá; és <strong>(4) a legdöntőbb: mi az, ami gondolkodásra hív / szólít bennünket?</strong></p><p><strong>1. A gondolkodás 4 „gyengesége” (II.4):</strong> A gondolkodás (a) nem hoz tudományos ismeretet, (b) nem ad használható életbölcsességet, (c) nem old meg világrejtélyeket, (d) nem ruház fel közvetlen cselekvőerővel — mégis ez a legelengedhetetlenebb előkészítő tett! <strong>2. <span class=\"de-term\">Gedanc</span> → <span class=\"de-term\">Denken ist Danken</span>:</strong> A szavak nem „vödrök” (készen megtöltött fogalmak), hanem <em>források</em>. A régi <em>Gedanc</em> (a szív összegyűjtött közepe) összeköti a gondolkodást (<span class=\"de-term\">Denken</span>), az odaadó emlékezést (<span class=\"de-term\">Gedächtnis</span> / <span class=\"de-term\">Andacht</span>) és a hálát (<span class=\"de-term\">Danken</span>).</p><p><strong>3. A csúcspont — Parmenidész 6. töredéke:</strong> <em>chrē to legein te noein t' eon emmenai</em>. A tankönyvi fordítás („Mondani és gondolni kell, hogy a létező van”) lapos. Heidegger parataktikus, szógyökig hatoló olvasata megnyitja az egész nyugati metafizika rejtett forrását: <em>„Szükséges/hasznos (megőrzésre rábízott): a magunk elé fektető összegyűjtés (<span class=\"de-term\">legein</span>) és a szívre-vevő megőrzés (<span class=\"de-term\">noein</span>) : a létező a létben (<span class=\"de-term\">eon emmenai</span>).”</em> A görög <em>eon</em> a „participiumok participiuma”: egyszerre jelenti a létezőt és a létet — ez a <span class=\"de-term\">Zwiefalt</span> (kettősség / <span class=\"de-term\">ontologische Differenz</span>), amelyből az egész nyugati filozófia (és a modern technika) kinőtt!</p>",
              en: "<p>Part II of <span class=\"de-term\">Was heißt Denken?</span> unfolds four senses of the title—moving from dictionary usage and traditional <span class=\"de-term\">Logik</span> (culminating in symbolic <span class=\"de-term\">Logistik</span> and the <span class=\"de-term\">Elektronengehirn</span>) to the <strong>4th, supreme sense: what calls upon / directs us into thinking?</strong></p><p><strong>1. Four sober theses (II.4):</strong> Thinking (a) brings no scientific knowledge, (b) yields no usable practical wisdom, (c) solves no cosmic riddles, (d) grants no direct power to act—yet remains the most indispensable preparatory work. <strong>2. <span class=\"de-term\">Gedanc</span> → <span class=\"de-term\">Denken ist Danken</span>:</strong> Words are wellsprings, not buckets. Ancient <em>Gedanc</em> (Old English <em>thanc</em>) unites thinking (<span class=\"de-term\">Denken</span>), devoted memory (<span class=\"de-term\">Gedächtnis</span> / <span class=\"de-term\">Andacht</span>), and thanksgiving (<span class=\"de-term\">Danken</span>).</p><p><strong>3. The climax — Parmenides Fragment 6:</strong> <em>chrē to legein te noein t' eon emmenai</em>. Rejecting flat textbook translations, Heidegger renders it paratactically: <em>'It is useful [entrusted into keeping]: the letting-lie-before-us (<span class=\"de-term\">legein</span>) and taking-to-heart (<span class=\"de-term\">noein</span>) : beings in Being (<span class=\"de-term\">eon emmenai</span>).'</em> As the 'participle of participles', <em>eon</em> names the primordial twofoldness (<span class=\"de-term\">Zwiefalt</span> = <span class=\"de-term\">ontologische Differenz</span>) sustaining all Western metaphysics!</p>",
              zh: "<p>《<span class=\"de-term\">Was heißt Denken?</span>》第二部分将书名拆解为四层追问——超越词典语义与演变为符号逻辑（<span class=\"de-term\">Logistik</span>）和电子大脑（<span class=\"de-term\">Elektronengehirn</span>）的传统逻辑，直抵<strong>第四层最高追问：究竟是什么召唤我们进入思想？</strong></p><p><strong>1. 思的四个清醒定位（II.4）：</strong>思不带来科学知识、不产出实用生活智慧、不破解宇宙之谜、不赋予直接行动力——却依然是最不可或缺的先行之举。<strong>2. <span class=\"de-term\">Gedanc</span> → <span class=\"de-term\">Denken ist Danken</span>：</strong>语词不是装概念的水桶，而是源泉；古词 <em>Gedanc</em> 将思（<span class=\"de-term\">Denken</span>）、虔诚追忆（<span class=\"de-term\">Gedächtnis</span> / <span class=\"de-term\">Andacht</span>）与感恩（<span class=\"de-term\">Danken</span>）熔于一炉。</p><p><strong>3. 压轴高潮——巴门尼德残篇第6条：</strong><em>chrē to legein te noein t' eon emmenai</em>。海德格尔摒弃平庸教科书译文，直指原初二重性（<span class=\"de-term\">Zwiefalt</span> = <span class=\"de-term\">ontologische Differenz</span>）：<em>eon</em>（在者之在）作为“分词中之分词”，托举着从柏拉图到现代技术的全部西方形而上学史！</p>",
              de: "<p>Teil II entfaltet die vier Bedeutungen bis zur höchsten vierten Frage: Was ruft uns ins Denken? Nach den vier nüchternen Sätzen über das Denken (II.4) zeigt <span class=\"de-term\">Gedanc</span> die Einheit von <span class=\"de-term\">Denken</span>, <span class=\"de-term\">Gedächtnis</span> (<span class=\"de-term\">Andacht</span>) und <span class=\"de-term\">Danken</span>. Den Gipfel bildet die Auslegung von Parmenides Fr. 6 (<em>chrē to legein te noein t' eon emmenai</em>), in dem das Partizip <em>eon</em> die <span class=\"de-term\">Zwiefalt</span> von Sein und Seiendem ans Licht bringt.</p>"
            }
          }
        ]
      },
      {
        id: "ch8-s2", num: "Kehre • Steiner III",
        title: {
          hu: "Haus des Seins, Műalkotás (Welt vs. Erde), Ge-stell & Gelassenheit",
          en: "Haus des Seins, Work of Art (Welt vs. Erde), Ge-stell & Gelassenheit",
          zh: "存在之家、艺术作品（Welt vs. Erde）、Ge-stell 与 Gelassenheit",
          de: "Haus des Seins, Kunstwerk (Welt vs. Erde), Ge-stell & Gelassenheit"
        },
        blocks: [
          {
            type: "html",
            content: {
              hu: "<p>George Steiner III. fejezete kristálytisztán összefogja a <span class=\"de-term\">Kehre</span> utáni három legfontosabb írást:</p><ul><li><strong>Nyelv &amp; Humanizmus (<span class=\"de-term\">Brief über den Humanismus</span>, 1946):</strong> <em>„<span class=\"de-term\">Die Sprache ist das Haus des Seins</span>.”</em> Nem az ember a létező ura (<em>Herr des Seienden</em>), hanem <strong><span class=\"de-term\">der Hirt des Seins</span></strong> (a lét pásztora) — a költészet (Hölderlin, Trakl, George) tartja nyitva a nyelvet a sablonosodással szemben (<em>„Dichterisch wohnet der Mensch”</em>).</li><li><strong>A Műalkotás (<span class=\"de-term\">Der Ursprung des Kunstwerkes</span>, 1935):</strong> Van Gogh parasztcipő-festménye és a görög templom nem puszta „szép tárgy” és nem másolat, hanem az igazság munkába állítása (<em>Ins-Werk-Setzen der Wahrheit</em>): a nyitó <strong><span class=\"de-term\">Welt</span></strong> (történeti jelentéshorizont) és az önmagába zárkózó, hordozó <strong><span class=\"de-term\">Erde</span></strong> (kő, szín, hang, föld) termékeny küzdelme (<span class=\"de-term\">Streit</span>)!</li><li><strong>A Technika Kérdése (<span class=\"de-term\">Die Frage nach der Technik</span>, 1953):</strong> Míg az ókori <em>technē / poiēsis</em> előhívta a dolgokat (<span class=\"de-term\">Entbergen</span>), a modern technika lényege — a <strong><span class=\"de-term\">Ge-stell</span></strong> — agresszív felkérdezés (<span class=\"de-term\">Herausfordern</span>), amely a Rajna folyót villamosenergia-szállítóvá, az erdőt fakitermelési mennyiséggé, az embert pedig „emberi erőforrássá” (<span class=\"de-term\">Bestand</span>) alakítja! A kiút nem géprombolás, hanem a <strong><span class=\"de-term\">Gelassenheit</span></strong> (lenni-hagyás) és a <strong><span class=\"de-term\">Geviert</span></strong> (<span class=\"de-term\">Erde</span>, <span class=\"de-term\">Himmel</span>, <span class=\"de-term\">Göttliche</span>, <span class=\"de-term\">Sterbliche</span>) megőrzése — Hölderlin szavaival: <em>„Wo aber Gefahr ist, wächst das Rettende auch.”</em></li></ul>",
              en: "<p>George Steiner's Chapter III synthesizes the three great pillars of later Heidegger:</p><ul><li><strong>Language &amp; Humanism (<span class=\"de-term\">Brief über den Humanismus</span>, 1946):</strong> <em>'<span class=\"de-term\">Die Sprache ist das Haus des Seins</span>.'</em> Man is not lord of beings, but <strong><span class=\"de-term\">der Hirt des Seins</span></strong> (shepherd of Being), while poetry (Hölderlin) keeps language alive.</li><li><strong>The Work of Art (<span class=\"de-term\">Der Ursprung des Kunstwerkes</span>, 1935):</strong> Van Gogh's peasant shoes and the Greek temple are not pretty commodities, but truth setting itself to work through the creative strife (<span class=\"de-term\">Streit</span>) between opening <strong><span class=\"de-term\">Welt</span></strong> (historical meaning) and self-sheltering <strong><span class=\"de-term\">Erde</span></strong> (stone, pigment, earth).</li><li><strong>Technology (<span class=\"de-term\">Die Frage nach der Technik</span>, 1953):</strong> Unlike ancient <em>poiēsis</em>, modern technology's essence—<strong><span class=\"de-term\">Ge-stell</span></strong>—challenges forth (<span class=\"de-term\">Herausfordern</span>) the Rhine into a hydroelectric power supplier and humans into 'human resources' (<strong><span class=\"de-term\">Bestand</span></strong>). The saving counterweight is not smashing machines, but <strong><span class=\"de-term\">Gelassenheit</span></strong> and poetic dwelling inside the <strong><span class=\"de-term\">Geviert</span></strong> (<span class=\"de-term\">Erde</span>, <span class=\"de-term\">Himmel</span>, <span class=\"de-term\">Göttliche</span>, <span class=\"de-term\">Sterbliche</span>): <em>'Where danger is, grows the saving power also.'</em></li></ul>",
              zh: "<p>George Steiner 第三章清晰勾勒出后期海德格尔三大支柱：</p><ul><li><strong>语言与人道主义（<span class=\"de-term\">Brief über den Humanismus</span>，1946）：</strong><em>“<span class=\"de-term\">Die Sprache ist das Haus des Seins</span>”</em>——人不是存在者的主宰，而是<strong><span class=\"de-term\">der Hirt des Seins</span></strong>（存在的看护者）。</li><li><strong>艺术作品（<span class=\"de-term\">Der Ursprung des Kunstwerkes</span>，1935）：</strong>梵高农鞋与希腊神庙绝非审美装饰，而是真理在敞开的<strong><span class=\"de-term\">Welt</span></strong>与自行庇护的<strong><span class=\"de-term\">Erde</span></strong>之争执（<span class=\"de-term\">Streit</span>）中的自行置入！</li><li><strong>技术追问（<span class=\"de-term\">Die Frage nach der Technik</span>，1953）：</strong>现代技术本质<strong><span class=\"de-term\">Ge-stell</span></strong>以逼迫（<span class=\"de-term\">Herausfordern</span>）方式将莱茵河变成水电能源、将人变成“人力资源”（<strong><span class=\"de-term\">Bestand</span></strong>）。救渡之道在于<strong><span class=\"de-term\">Gelassenheit</span></strong>（泰然任之）与<strong><span class=\"de-term\">Geviert</span></strong>（天、地、神、人四重整体）——“哪里有危险，哪里也生救渡”。</li></ul>",
              de: "<p>Steiners drittes Kapitel bündelt die späten Hauptschriften: (1) <span class=\"de-term\">Brief über den Humanismus</span> (1946): „<span class=\"de-term\">Die Sprache ist das Haus des Seins</span>“, der Mensch als <span class=\"de-term\">Hirt des Seins</span>; (2) <span class=\"de-term\">Der Ursprung des Kunstwerkes</span> (1935): Kunst als Streit von <span class=\"de-term\">Welt</span> und <span class=\"de-term\">Erde</span>; (3) <span class=\"de-term\">Die Frage nach der Technik</span> (1953): <span class=\"de-term\">Ge-stell</span> und <span class=\"de-term\">Bestand</span> vs. <span class=\"de-term\">Gelassenheit</span> und <span class=\"de-term\">Geviert</span> („Wo aber Gefahr ist, wächst das Rettende auch“).</p>"
            }
          },
          { type: "simulator", simId: "gestellClearingLab" }
        ]
      }
    ]
  },

  // =========================================================================
  // CHAPTER 9: OVERALL SIGNIFICANCE, LEGACY & CRITICAL RECKONING
  // =========================================================================
  {
    id: "ch9", num: "IX.", part: "p4", tagColor: "rose",
    sourceBadge: { hu: "Összegzés • Steiner Előszó, II–III. fej. & Rentsch Előszó / 13. fej.", en: "Synthesis • Steiner Foreword, Ch. II–III & Rentsch Foreword / Ch. 13", zh: "整体意义总结 • Steiner 序言/第二三章与 Rentsch 评注", de: "Gesamtwürdigung • Steiner Vorwort, Kap. II–III & Rentsch Vorwort / Kap. 13" },
    shortTitle: { hu: "IX. Az Egész Mű Jelentősége", en: "IX. Overall Significance & Legacy", zh: "IX. 整体哲学意义与批判衡平", de: "IX. Bedeutung & Kritische Bilanz" },
    title: {
      hu: "IX. fejezet — Az Egész Mű Jelentősége: 20–21. Századi Hatástörténet & Őszinte Kritikai Mérleg",
      en: "Chapter IX — Overall Significance: 20th–21st-Century Global Legacy & Honest Critical Reckoning",
      zh: "第九章 — 整体历史意义：横跨20–21世纪的思想巨震与诚实批判衡平",
      de: "Kapitel IX — Die Gesamtbedeutung des Werks: Weltwirkung & Aufrichtige Kritische Bilanz"
    },
    lead: {
      hu: "Miért nem lehet megérteni a modern filozófiát, teológiát, irodalomelméletet, pszichoterápiát és a mesterséges intelligencia vitáit Heidegger nélkül — és milyen komoly morális és filozófiai kritikákat kell mindig szem előtt tartani?",
      en: "Why modern philosophy, theology, literary theory, psychotherapy, and AI debates cannot be understood without Heidegger—paired with an honest reckoning of his 1933–34 Nazi complicity and philosophical critics.",
      zh: "为什么不读海德格尔就无法真正理解现代哲学、神学、文论、心理治疗乃至当代人工智能争论——同时直面1933–34年政治污点与各大哲学流派的严肃批评。",
      de: "Warum weder moderne Philosophie, Theologie, Literaturtheorie noch KI-Kritik ohne Heidegger verstehbar sind — verbunden mit einer ungeschönten kritischen Bilanz zu 1933/34 und philosophischen Einwänden."
    },
    sections: [
      {
        id: "ch9-s1", num: "IX.1",
        title: {
          hu: "Miért a 20. század egyik legfontosabb életműve? A 7 Nagy Hatásvonal",
          en: "Why One of the Most Influential Oeuvres of the 20th Century? 7 Global Ripples",
          zh: "为何是20世纪最具震撼力的思想体系之一？七大全球影响脉络",
          de: "Warum eines der wirkmächtigsten Werke des 20. Jahrhunderts? 7 Wirkungsstränge"
        },
        blocks: [
          {
            type: "table",
            headers: {
              hu: ["Terület / Irányzat", "Kulcsnevek", "Mit vettek át Heideggertől?"],
              en: ["Field / Movement", "Key Figures", "What They Built on Heidegger"],
              zh: ["领域 / 流派", "代表人物", "承接并转化了海德格尔的何种洞见？"],
              de: ["Feld / Strömung", "Schlüsselpersonen", "Worauf sie aufbauten"]
            },
            rows: {
              hu: [
                ["<strong>Egzisztencializmus</strong>", "Jean-Paul Sartre, Albert Camus, Simone de Beauvoir", "<span class=\"de-term\">Existenz</span> elsőbbsége, <span class=\"de-term\">Angst</span>, <span class=\"de-term\">Geworfenheit</span>, <span class=\"de-term\">Eigentlichkeit</span> és radikális szabadság."],
                ["<strong>Filozófiai hermeneutika</strong>", "Hans-Georg Gadamer, Paul Ricœur", "A megértés ontológiája, hermeneutikai kör (§ 32), <span class=\"de-term\">Geschichtlichkeit</span> és a nyelv elsőbbsége."],
                ["<strong>Dekonstrukció & posztstrukturalizmus</strong>", "Jacques Derrida, Michel Foucault", "A <span class=\"de-term\">Destruktion</span> (§ 6), az <span class=\"de-term\">Anwesenheit</span> (jelenlét-metafizika) és a szubjektum-központúság kritikája."],
                ["<strong>Politikai & kritikai elmélet</strong>", "Hannah Arendt, Herbert Marcuse, Hans Jonas, Karl Löwith", "Marburgi tanítványok: nyilvánosság, technika-kritika (<span class=\"de-term\">Ge-stell</span>), ökológiai felelősség."],
                ["<strong>20. századi teológia</strong>", "Rudolf Bultmann, Paul Tillich, Karl Rahner", "Az egzisztenciális <span class=\"de-term\">Dasein</span>-analitika új nyelvet adott a hit, a bűn és a történelem értelmezéséhez."],
                ["<strong>Pszichoterápia & <span class=\"de-term\">Daseinsanalyse</span></strong>", "Ludwig Binswanger, Medard Boss, Jacques Lacan", "A lelki zavarok nem puszta „agyi mechanizmusok”, hanem az <span class=\"de-term\">In-der-Welt-sein</span> és a nyelv sérülései."],
                ["<strong>Kognitív tudomány & AI-filozófia</strong>", "Hubert Dreyfus, Charles Taylor, Richard Rorty", "A <span class=\"de-term\">Zuhandenheit</span> alapján a szimbolikus kognitivizmus cáfolata; <em>embodied &amp; situated cognition</em>!"]
              ],
              en: [
                ["<strong>Existentialism</strong>", "Jean-Paul Sartre, Albert Camus, Simone de Beauvoir", "Primacy of <span class=\"de-term\">Existenz</span>, <span class=\"de-term\">Angst</span>, <span class=\"de-term\">Geworfenheit</span>, <span class=\"de-term\">Eigentlichkeit</span>, and finite freedom."],
                ["<strong>Hermeneutics</strong>", "Hans-Georg Gadamer, Paul Ricœur", "Ontology of understanding, hermeneutic circle (§ 32), <span class=\"de-term\">Geschichtlichkeit</span>, and primacy of language."],
                ["<strong>Deconstruction &amp; Post-structuralism</strong>", "Jacques Derrida, Michel Foucault", "<span class=\"de-term\">Destruktion</span> (§ 6) and dismantling the metaphysics of presence (<span class=\"de-term\">Anwesenheit</span>) and the sovereign subject."],
                ["<strong>Political &amp; Critical Theory</strong>", "Hannah Arendt, Herbert Marcuse, Hans Jonas, Karl Löwith", "Marburg students: critique of modern <span class=\"de-term\">Ge-stell</span>, technological civilization, and ecological ethics."],
                ["<strong>20th-Century Theology</strong>", "Rudolf Bultmann, Paul Tillich, Karl Rahner", "Existential analytic of <span class=\"de-term\">Dasein</span> reshaped Protestant and Catholic theology alike."],
                ["<strong>Psychotherapy (<span class=\"de-term\">Daseinsanalyse</span>)</strong>", "Ludwig Binswanger, Medard Boss, Jacques Lacan", "Treating mental suffering as disrupted <span class=\"de-term\">In-der-Welt-sein</span> rather than broken Cartesian clockwork."],
                ["<strong>Cognitive Science &amp; AI Critique</strong>", "Hubert Dreyfus, Charles Taylor, Richard Rorty", "Using <span class=\"de-term\">Zuhandenheit</span> to refute symbolic GOFAI and pioneer embodied, situated cognition."]
              ],
              zh: [
                ["<strong>存在主义</strong>", "萨特、加缪、波伏娃", "生存先于本质、<span class=\"de-term\">Angst</span>、<span class=\"de-term\">Geworfenheit</span>、<span class=\"de-term\">Eigentlichkeit</span> 与有限自由。"],
                ["<strong>哲学诠释学</strong>", "伽达默尔、保罗·利科", "理解的存在论、诠释学循环（§ 32）、<span class=\"de-term\">Geschichtlichkeit</span> 与语言本体论。"],
                ["<strong>解构与后结构主义</strong>", "德里达、福柯", "<span class=\"de-term\">Destruktion</span>（§ 6）、批判在场形而上学（<span class=\"de-term\">Anwesenheit</span>）与主体中心主义。"],
                ["<strong>政治哲学与批判理论</strong>", "阿伦特、马尔库塞、汉斯·约纳斯、洛维特", "马堡弟子：反思现代技术座架（<span class=\"de-term\">Ge-stell</span>）、公共领域与生态责任。"],
                ["<strong>20世纪神学</strong>", "布尔特曼、蒂利希、卡尔·拉纳", "以 <span class=\"de-term\">Dasein</span> 分析革新基督教新教与天主教神学。"],
                ["<strong>心理治疗（<span class=\"de-term\">Daseinsanalyse</span>）</strong>", "宾斯旺格、梅达德·博斯、拉康", "将精神痛苦理解为 <span class=\"de-term\">In-der-Welt-sein</span> 的受阻而非机械大脑故障。"],
                ["<strong>认知科学与 AI 哲学</strong>", "Hubert Dreyfus、查尔斯·泰勒、罗蒂", "以 <span class=\"de-term\">Zuhandenheit</span> 挑战符号主义 AI，奠基具身与情境认知科学！"]
              ],
              de: [
                ["<strong>Existenzialismus</strong>", "Jean-Paul Sartre, Albert Camus, Simone de Beauvoir", "Vorrang der <span class=\"de-term\">Existenz</span>, <span class=\"de-term\">Angst</span>, <span class=\"de-term\">Geworfenheit</span> und <span class=\"de-term\">Eigentlichkeit</span>."],
                ["<strong>Philosophische Hermeneutik</strong>", "Hans-Georg Gadamer, Paul Ricœur", "Ontologie des Verstehens, hermeneutischer Zirkel (§ 32) und <span class=\"de-term\">Geschichtlichkeit</span>."],
                ["<strong>Dekonstruktion</strong>", "Jacques Derrida, Michel Foucault", "<span class=\"de-term\">Destruktion</span> (§ 6) und Kritik der Präsenzmetaphysik (<span class=\"de-term\">Anwesenheit</span>)."],
                ["<strong>Politische &amp; Kritische Theorie</strong>", "Hannah Arendt, Herbert Marcuse, Hans Jonas, Karl Löwith", "Technikkritik (<span class=\"de-term\">Ge-stell</span>), Verantwortung und Gesellschaftsdiagnose."],
                ["<strong>Theologie des 20. Jh.</strong>", "Rudolf Bultmann, Paul Tillich, Karl Rahner", "Existenziale Interpretation von Glaube, Endlichkeit und Geschichte."],
                ["<strong>Psychotherapie (<span class=\"de-term\">Daseinsanalyse</span>)</strong>", "Ludwig Binswanger, Medard Boss, Jacques Lacan", "Seelisches Leiden als Störung des <span class=\"de-term\">In-der-Welt-seins</span>."],
                ["<strong>Kognitionswissenschaft &amp; KI</strong>", "Hubert Dreyfus, Charles Taylor, Richard Rorty", "Kritik am Kognitivismus/GOFAI durch <span class=\"de-term\">Zuhandenheit</span> und Embodied Cognition."]
              ]
            }
          }
        ]
      },
      {
        id: "ch9-s2", num: "IX.2",
        title: {
          hu: "Árnyoldalak & Kritikai Mérleg: 1933–34, Celan, Carnap, Adorno és Lévinas",
          en: "Shadows & Critical Reckoning: 1933–34, Celan, Carnap, Adorno & Levinas",
          zh: "阴影与诚实衡平：1933–34、策兰、卡尔纳普、阿多诺与列维纳斯",
          de: "Schattenseiten & Kritische Bilanz: 1933/34, Celan, Carnap, Adorno & Lévinas"
        },
        blocks: [
          {
            type: "callout", variant: "warning",
            content: {
              hu: "<strong>Steiner őszinte figyelmeztetése:</strong> Heidegger nagyságát nem szabad elválasztani legsúlyosabb árnyékától. 1933–34-ben nemzetiszocialista rektorként elmondta hírhedt <em>Rektoratsrede</em>-jét, 1945 után pedig makacsul hallgatott a holokausztról — ezért maradt megrendítően néma az 1967-es találkozása Paul Celannal Todtnaubergben. Ehhez társul három éles filozófiai kritika: <strong>Carnap</strong> (nyelvi ellenőrizhetetlenség), <strong>Adorno</strong> (<em>Jargon der Eigentlichkeit</em>) és <strong>Emmanuel Lévinas</strong> (az etika — a Másik arca — megelőzi az ontológiát!). A valóban érett olvasó egyszerre ismeri el Heidegger zseniális lényeglátását (<span class=\"de-term\">In-der-Welt-sein</span>, <span class=\"de-term\">Zuhandenheit</span>, <span class=\"de-term\">Zeitlichkeit</span>, <span class=\"de-term\">Ge-stell</span>) ÉS őrzi meg kritikai szabadságát vele szemben.",
              en: "<strong>Steiner's candid warning:</strong> Heidegger's stature cannot be sanitized of its darkest shadow. In 1933–34 he served as Nazi rector of Freiburg, and after 1945 he remained stubbornly silent on the Holocaust—making Paul Celan's 1967 visit to Todtnauberg hauntingly tragic. Pair this with three sharp philosophical critiques: <strong>Carnap</strong> (obscure idioms), <strong>Adorno</strong> (<em>Jargon der Eigentlichkeit</em>), and <strong>Emmanuel Levinas</strong> (ethics—the face of the Other—must precede ontology!). Mature engagement honors Heidegger's immense breakthroughs while staying critically awake.",
              zh: "<strong>Steiner 的诚实警示：</strong>海德格尔的哲学高度不能掩盖其最深沉的阴影——1933–34年就任纳粹校长以及战后对大屠杀的顽固沉默，令1967年策兰造访托特瑙山成为思想史上的悲剧瞬间。加上三大哲学批评：<strong>卡尔纳普</strong>（语言晦涩）、<strong>阿多诺</strong>（本真性行话）与<strong>列维纳斯</strong>（伦理学必须先于存在论）。成熟的研读者既吸收海氏无可替代的洞见，又始终保持清醒的批判自由。",
              de: "<strong>Steiners ungeschönte Mahnung:</strong> Heideggers Rang darf nicht von seinem dunkelsten Schatten getrennt werden — dem NS-Rektorat 1933/34 und dem Schweigen über die Shoah (Paul Celans Besuch in Todtnauberg 1967). Zusammen mit den Einwänden von <strong>Carnap</strong>, <strong>Adorno</strong> und <strong>Emmanuel Lévinas</strong> (Ethik vor Ontologie) gilt: Heidegger produktiv zu denken heißt, ihn zugleich kritisch zu lesen."
            }
          },
          { type: "simulator", simId: "heideggerSynthesisLab" }
        ]
      }
    ]
  }
);
