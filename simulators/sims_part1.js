window.HEIDEGGER = window.HEIDEGGER || { chapters: [], simulators: {}, glossary: [], theses: [], critiques: [], thinkers: [], quizzes: [], parts: [], sources: [] };

(function () {
  function L(obj, lang) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.hu || obj.en || obj.de || "";
  }
  function setupCanvas(canvas, w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.aspectRatio = `${w} / ${h}`;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }
  function bgColor() { return document.documentElement.getAttribute("data-theme") === "light" ? "#faf8f4" : "#0b110f"; }
  function inkColor() { return document.documentElement.getAttribute("data-theme") === "light" ? "#1a1f1c" : "#f4f3ee"; }
  function mutedColor() { return document.documentElement.getAttribute("data-theme") === "light" ? "#626e67" : "#909b94"; }
  function gridColor() { return document.documentElement.getAttribute("data-theme") === "light" ? "rgba(180,116,18,0.16)" : "rgba(217,155,56,0.18)"; }

  window.HEIDEGGER._u = { L, setupCanvas, bgColor, inkColor, mutedColor, gridColor };

  // =========================================================================
  // LAB 1: Ontologische Differenz & Seinsvergessenheit Timeline (Ch. 0)
  // =========================================================================
  window.HEIDEGGER.simulators.ontologicalDiffLab = {
    category: "sz1", chapter: "ch0",
    title: {
      hu: "1. Ontologische Differenz & a Seinsvergessenheit 5 Korszaka",
      en: "1. Ontologische Differenz & the 5 Epochs of Seinsvergessenheit",
      zh: "1. Ontologische Differenz 与 Seinsvergessenheit 五大历史时期",
      de: "1. Ontologische Differenz & die 5 Epochen der Seinsvergessenheit"
    },
    desc: {
      hu: "Kattints a nyugati gondolkodás 5 korszakára, és nézd meg, hogyan halványult el a Sein (a lét megnyílása) a puszta Seiendes (dolgok / objektumok / Bestand) mögött — majd hogyan nyitja meg újra Heidegger!",
      en: "Click through the 5 epochs of Western thought to see how Sein (disclosure) got eclipsed behind Seiendes (Ideas, subjects, standing-reserve)—and how Heidegger reopens the Seinsfrage.",
      zh: "点击西方思想五大历史阶段，直观观察 Sein（存在之敞开）如何一步步被 Seiendes（理念、主体、资源）遮蔽，以及海德格尔如何重开 Seinsfrage。",
      de: "Klicke durch 5 Epochen der Seinsgeschichte und beobachte, wie das Sein hinter dem Seienden verdeckt wurde — bis Heidegger die Seinsfrage neu aufbricht."
    },
    mount(el, lang) {
      const epochs = [
        {
          id: 0, label: "1. Pre-Socratics", openness: 94, col: "#34d399", tag: "Alētheia / Physis / Eon",
          txt: {
            hu: "<strong>Parmenidész &amp; Hérakleitosz (Kr. e. 6–5. sz.):</strong> A lét még nem „tárgy”, hanem <em>Physis</em> (önmagából felbukkanó kibontakozás) és <span class=\"de-term\">Alētheia</span> (<span class=\"de-term\">Unverborgenheit</span>). A <span class=\"de-term\">Zwiefalt</span> (Sein és Seiendes kettőssége) még elevenen megmutatkozik!",
            en: "<strong>Parmenides &amp; Heraclitus (6th–5th c. BCE):</strong> Being is not yet a static object, but <em>Physis</em> (self-emerging upsurge) and <span class=\"de-term\">Alētheia</span> (<span class=\"de-term\">Unverborgenheit</span>). The <span class=\"de-term\">Zwiefalt</span> of Being and beings still shines openly.",
            zh: "<strong>巴门尼德与赫拉克利特（公元前6–5世纪）：</strong>存在尚未固化为静态物体，而是自行涌现的 <em>Physis</em> 与去蔽的 <span class=\"de-term\">Alētheia</span>。<span class=\"de-term\">Zwiefalt</span>（二重性）尚处于鲜活敞开之中。",
            de: "<strong>Parmenides &amp; Heraklit:</strong> Sein zeigt sich noch als <em>Physis</em> und <span class=\"de-term\">Alētheia</span> (<span class=\"de-term\">Unverborgenheit</span>); die <span class=\"de-term\">Zwiefalt</span> von Sein und Seiendem klingt noch unmittelbar an."
          }
        },
        {
          id: 1, label: "2. Plato / Metaphysics", openness: 54, col: "#38bdf8", tag: "Idea / Anwesenheit",
          txt: {
            hu: "<strong>Platón &amp; a klasszikus metafizika:</strong> A lét az örök, változatlan „Idea” (<span class=\"de-term\">Anwesenheit</span> = állandó jelenlét) lesz, az igazság pedig helyes „ránézés” (<em>orthotēs / adaequatio</em>). Itt kezdődik a <span class=\"de-term\">Seinsvergessenheit</span>: a <span class=\"de-term\">Sein</span>-t egy legfelső <span class=\"de-term\">Seiendes</span>-szel helyettesítik.",
            en: "<strong>Plato &amp; Classical Metaphysics:</strong> Being becomes timeless <em>Idea</em> (constant <span class=\"de-term\">Anwesenheit</span>), and truth narrows to correctness (<em>adaequatio</em>). <span class=\"de-term\">Seinsvergessenheit</span> begins as <span class=\"de-term\">Sein</span> is replaced by a supreme <span class=\"de-term\">Seiendes</span>.",
            zh: "<strong>柏拉图与古典形而上学：</strong>存在被等同于永恒不变的理念（恒常 <span class=\"de-term\">Anwesenheit</span>），真理缩窄为“符合”（<em>adaequatio</em>）。<span class=\"de-term\">Seinsvergessenheit</span> 由此发端！",
            de: "<strong>Platon &amp; klassische Metaphysik:</strong> Sein wird zur zeitlosen <em>Idea</em> (ständige <span class=\"de-term\">Anwesenheit</span>), Wahrheit zur Richtigkeit (<em>adaequatio</em>). Hier beginnt die <span class=\"de-term\">Seinsvergessenheit</span>."
          }
        },
        {
          id: 2, label: "3. Descartes / Modernity", openness: 30, col: "#a78bfa", tag: "Cogito vs. Vorhandenheit",
          txt: {
            hu: "<strong>René Descartes (17. sz.):</strong> A világ két részre szakad: a zárt szubjektumra (<em>res cogitans</em>) és a kiszámítható, kiterjedt tárgyakra (<span class=\"de-term\">Vorhandenheit</span>). A megismerés <span class=\"de-term\">Vorstellen</span> (maga elé állító birtoklás) lesz — eltűnik az eredeti <span class=\"de-term\">In-der-Welt-sein</span>!",
            en: "<strong>René Descartes (17th c.):</strong> Reality splits into an inner subject (<em>res cogitans</em>) confronting measurable objects (<span class=\"de-term\">Vorhandenheit</span>). Knowing narrows to representational mastery (<span class=\"de-term\">Vorstellen</span>), burying primordial <span class=\"de-term\">In-der-Welt-sein</span>.",
            zh: "<strong>笛卡尔与现代主体性（17世纪）：</strong>世界分裂为封闭主体（<em>res cogitans</em>）与可测量客体（<span class=\"de-term\">Vorhandenheit</span>），认识沦为表象掌控（<span class=\"de-term\">Vorstellen</span>），遮蔽了原初 <span class=\"de-term\">In-der-Welt-sein</span>。",
            de: "<strong>René Descartes:</strong> Die Welt zerfällt in weltloses Subjekt (<em>res cogitans</em>) und messbare <span class=\"de-term\">Vorhandenheit</span>; Denken verengt sich zum sichernden <span class=\"de-term\">Vorstellen</span>."
          }
        },
        {
          id: 3, label: "4. Nietzsche / Ge-stell", openness: 12, col: "#fb7185", tag: "Wille zur Macht & Bestand",
          txt: {
            hu: "<strong>Nietzsche &amp; a modern technika kora:</strong> A metafizika beteljesedése: a lét puszta <em>Wille zur Macht</em> (hatalom-akarat), a természet és az ember pedig a <span class=\"de-term\">Ge-stell</span> rendszerében lehívható energia- és adat-készletté (<span class=\"de-term\">Bestand</span>) válik. A <span class=\"de-term\">Seinsvergessenheit</span> mélypontja — még azt is elfelejtettük, hogy elfelejtettük!",
            en: "<strong>Nietzsche &amp; the Technological Age:</strong> Consummation of metaphysics: Being reduces to <em>Wille zur Macht</em>, and inside <span class=\"de-term\">Ge-stell</span> nature and humans become disposable <span class=\"de-term\">Bestand</span>. Maximum <span class=\"de-term\">Seinsvergessenheit</span>—we even forget that we forgot!",
            zh: "<strong>尼采与现代技术时代：</strong>形而上学的完成——存在沦为权力意志，自然与人类在 <span class=\"de-term\">Ge-stell</span> 中彻底化为待调度的资源库存（<span class=\"de-term\">Bestand</span>）。<span class=\"de-term\">Seinsvergessenheit</span> 跌至谷底！",
            de: "<strong>Nietzsche &amp; Zeitalter des Ge-stells:</strong> Vollendung der Metaphysik: Sein wird zu <em>Wille zur Macht</em>, Natur und Mensch im <span class=\"de-term\">Ge-stell</span> zum abrufbaren <span class=\"de-term\">Bestand</span> — Tiefpunkt der <span class=\"de-term\">Seinsvergessenheit</span>."
          }
        },
        {
          id: 4, label: "5. Heidegger (SZ → Kehre)", openness: 88, col: "#f0b857", tag: "Seinsfrage / Lichtung / Gelassenheit",
          txt: {
            hu: "<strong>Heidegger áttörése (1927–1976):</strong> A <span class=\"de-term\">Sein und Zeit</span> feltárja a <span class=\"de-term\">Dasein</span>-t, az <span class=\"de-term\">In-der-Welt-sein</span>-t és az ekstatikus <span class=\"de-term\">Zeitlichkeit</span>-ot; a <span class=\"de-term\">Kehre</span> és a <span class=\"de-term\">Was heißt Denken?</span> pedig újra megnyitja a <span class=\"de-term\">Lichtung</span>-ot, a <span class=\"de-term\">Denken ist Danken</span>-t és a <span class=\"de-term\">Gelassenheit</span>-ot!",
            en: "<strong>Heidegger's Breakthrough (1927–1976):</strong> <span class=\"de-term\">Sein und Zeit</span> recovers <span class=\"de-term\">Dasein</span>, <span class=\"de-term\">In-der-Welt-sein</span>, and ecstatic <span class=\"de-term\">Zeitlichkeit</span>; the <span class=\"de-term\">Kehre</span> and <span class=\"de-term\">Was heißt Denken?</span> reopen <span class=\"de-term\">Lichtung</span>, <span class=\"de-term\">Denken ist Danken</span>, and <span class=\"de-term\">Gelassenheit</span>!",
            zh: "<strong>海德格尔的思想突破（1927–1976）：</strong>《<span class=\"de-term\">Sein und Zeit</span>》揭示 <span class=\"de-term\">Dasein</span>、<span class=\"de-term\">In-der-Welt-sein</span> 与出神 <span class=\"de-term\">Zeitlichkeit</span>；<span class=\"de-term\">Kehre</span> 与《<span class=\"de-term\">Was heißt Denken?</span>》重新敞开 <span class=\"de-term\">Lichtung</span>、感恩之思与 <span class=\"de-term\">Gelassenheit</span>！",
            de: "<strong>Heideggers Aufbruch (1927–1976):</strong> <span class=\"de-term\">Sein und Zeit</span> erschließt <span class=\"de-term\">Dasein</span> und <span class=\"de-term\">Zeitlichkeit</span>; <span class=\"de-term\">Kehre</span> und <span class=\"de-term\">Was heißt Denken?</span> öffnen wieder <span class=\"de-term\">Lichtung</span>, <span class=\"de-term\">Denken ist Danken</span> und <span class=\"de-term\">Gelassenheit</span>."
          }
        }
      ];
      let idx = 4;
      el.innerHTML = `<div class="sim-tabs" id="odTabs"></div><div class="sim-canvas-wrap"><canvas id="odCan"></canvas></div><div class="sim-log" id="odLog"></div>`;
      const tabs = el.querySelector("#odTabs"), canvas = el.querySelector("#odCan"), log = el.querySelector("#odLog");

      function draw() {
        tabs.innerHTML = epochs.map((e, i) => `<button class="sim-tab ${i === idx ? "active" : ""}" data-i="${i}">${e.label}</button>`).join("");
        tabs.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { idx = +b.dataset.i; draw(); }));
        const ctx = setupCanvas(canvas, 740, 200);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 740, 200);

        // Grid + Labels
        ctx.strokeStyle = gridColor(); ctx.lineWidth = 1;
        for (let g = 0; g <= 4; g++) { const y = 28 + g * 34; ctx.beginPath(); ctx.moveTo(52, y); ctx.lineTo(710, y); ctx.stroke(); }
        ctx.fillStyle = mutedColor(); ctx.font = "10.5px monospace";
        ctx.fillText("SEIN (Lichtung)", 8, 32);
        ctx.fillText("SEIENDES ONLY", 8, 166);

        // Curve
        ctx.strokeStyle = "#d99b38"; ctx.lineWidth = 2.6; ctx.beginPath();
        epochs.forEach((e, i) => {
          const x = 110 + i * 145, y = 164 - e.openness * 1.32;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();

        epochs.forEach((e, i) => {
          const x = 110 + i * 145, y = 164 - e.openness * 1.32;
          const act = i === idx;
          ctx.fillStyle = act ? e.col : bgColor(); ctx.strokeStyle = e.col; ctx.lineWidth = act ? 3.5 : 2;
          ctx.beginPath(); ctx.arc(x, y, act ? 11 : 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = act ? e.col : mutedColor(); ctx.font = act ? "bold 11px monospace" : "10.5px sans-serif";
          ctx.textAlign = "center"; ctx.fillText(`#${i + 1}`, x, 186);
        });
        ctx.textAlign = "left";
        ctx.fillStyle = epochs[idx].col; ctx.font = "bold 12px monospace";
        ctx.fillText(`EPOCH ${idx + 1}: ${epochs[idx].tag}`, 110, 18);
        log.innerHTML = L(epochs[idx].txt, lang);
      }
      draw();
    }
  };

  // =========================================================================
  // LAB 2: The Hammer Breakdown Simulator (Zuhandenheit <-> Vorhandenheit)
  // =========================================================================
  window.HEIDEGGER.simulators.hammerToolLab = {
    category: "sz1", chapter: "ch2",
    title: {
      hu: "2. A Kalapács-Törés Szimulátor (Zuhandenheit ↔ Vorhandenheit, §§ 15–16)",
      en: "2. The Hammer Breakdown Simulator (Zuhandenheit ↔ Vorhandenheit, §§ 15–16)",
      zh: "2. 锤子故障模拟器（Zuhandenheit ↔ Vorhandenheit，§§ 15–16）",
      de: "2. Hammer-Störungs-Simulator (Zuhandenheit ↔ Vorhandenheit, §§ 15–16)"
    },
    desc: {
      hu: "Válts a műhely 5 állapota között, és figyeld meg, hogyan válik láthatóvá a teljes Bewandtnisganzheit és a Vorhandenheit csak akkor, amikor a gördülékeny munka megakad!",
      en: "Switch across 5 workshop states to watch how smooth Zuhandenheit hides the tool inside the task—and how breakdowns light up Bewandtnisganzheit and shift into Vorhandenheit!",
      zh: "在工坊的5种状态间切换，直观观察顺畅操作时 Zuhandenheit 如何隐退于任务，以及故障如何点亮整体因缘网络（Bewandtnisganzheit）并转向 Vorhandenheit！",
      de: "Wechsle zwischen 5 Werkstatt-Modi und beobachte, wie erst bei Störungen die Bewandtnisganzheit aufleuchtet und das Zeug zur Vorhandenheit kippt!"
    },
    mount(el, lang) {
      const modes = [
        {
          id: "smooth", label: "1. Zuhandenheit (Smooth Use)", modeBadge: "ZUHANDENHEIT (Umsicht)", col: "#34d399",
          transp: 95, worldVis: 18, objVis: 5,
          txt: {
            hu: "<strong>Gördülékeny kalapálás (§ 15):</strong> A kalapács <em>áttetsző</em> (<span class=\"de-term\">Zuhandenheit</span>)! Nem méregeted a súlyát — a kezed és a figyelmed (<span class=\"de-term\">Umsicht</span>) egyenesen a szögön, a deszkán és a készülő házon (<span class=\"de-term\">Worum-willen</span>) van. A jó eszköz éppen azzal működik, hogy visszahúzódik!",
            en: "<strong>Smooth Hammering (§ 15):</strong> The hammer is <em>transparent</em> (<span class=\"de-term\">Zuhandenheit</span>)! You never notice its mass—your <span class=\"de-term\">Umsicht</span> aims straight through it toward nail, timber, and shelter (<span class=\"de-term\">Worum-willen</span>). Equipment works best by withdrawing!",
            zh: "<strong>顺畅敲打（§ 15）：</strong>锤子呈<em>透明隐退</em>状态（<span class=\"de-term\">Zuhandenheit</span>）！你根本不留意它的重量——你的 <span class=\"de-term\">Umsicht</span> 直接穿透锤子指向钉子、木板与遮蔽之屋（<span class=\"de-term\">Worum-willen</span>）。",
            de: "<strong>Flüssiges Hämmern (§ 15):</strong> Der Hammer tritt in der <span class=\"de-term\">Zuhandenheit</span> völlig zurück; die <span class=\"de-term\">Umsicht</span> gilt ganz dem Werk und dem <span class=\"de-term\">Worum-willen</span>."
          }
        },
        {
          id: "broken", label: "2. Auffälligkeit (Broken)", modeBadge: "AUFFÄLLIGKEIT (Conspicuous)", col: "#f59e0b",
          transp: 30, worldVis: 82, objVis: 65,
          txt: {
            hu: "<strong>Eltört a kalapács nyele (<span class=\"de-term\">Auffälligkeit</span>, § 16):</strong> A használhatatlanság hirtelen <em>feltűnővé</em> teszi a szerszámot! Megáll a munka, és előtérbe ugrik a puszta, elromlott anyag (<span class=\"de-term\">Vorhandenheit</span> felvillanása), miközben megérzed, mire kellett volna!",
            en: "<strong>Broken Handle (<span class=\"de-term\">Auffälligkeit</span>, § 16):</strong> Unusability makes the tool suddenly <em>conspicuous</em>! Flow halts; bare broken wood/iron flashes into view (<span class=\"de-term\">Vorhandenheit</span>) precisely against the disrupted reference web.",
            zh: "<strong>锤柄断裂（<span class=\"de-term\">Auffälligkeit</span>，§ 16）：</strong>损坏令工具骤然<em>触目</em>！工作中断，断裂的木铁材质以 <span class=\"de-term\">Vorhandenheit</span> 刺眼显现，同时照亮它原本承担的功用。",
            de: "<strong>Gebrochener Stiel (<span class=\"de-term\">Auffälligkeit</span>, § 16):</strong> Das unbrauchbare Zeug fällt plötzlich auf — die bloße <span class=\"de-term\">Vorhandenheit</span> meldet sich im Riss der Praxis."
          }
        },
        {
          id: "missing", label: "3. Aufdringlichkeit (Missing)", modeBadge: "AUFDRINGLICHKEIT (Obtrusive)", col: "#38bdf8",
          transp: 20, worldVis: 95, objVis: 70,
          txt: {
            hu: "<strong>Hiányzik a szög (<span class=\"de-term\">Aufdringlichkeit</span>, § 16):</strong> A hiány <em>tolakodóvá</em> teszi mindazt, ami ott maradt a munkapadon: a kalapács és a deszka most tehetetlenül „ott hever” (<span class=\"de-term\">Vorhandenheit</span>), miközben a teljes <span class=\"de-term\">Bewandtnisganzheit</span> (műhely-világ) ragyogóan láthatóvá válik!",
            en: "<strong>Missing Nail (<span class=\"de-term\">Aufdringlichkeit</span>, § 16):</strong> What is missing makes everything left on the bench <em>obtrusive</em>: hammer and plank lie helplessly present-at-hand while the entire <span class=\"de-term\">Bewandtnisganzheit</span> lights up!",
            zh: "<strong>缺少钉子（<span class=\"de-term\">Aufdringlichkeit</span>，§ 16）：</strong>缺失令桌上剩余的锤子与木板变得<em>碍眼</em>，同时也让整个 <span class=\"de-term\">Bewandtnisganzheit</span>（工坊意义网）瞬间清晰浮现！",
            de: "<strong>Fehlender Nagel (<span class=\"de-term\">Aufdringlichkeit</span>, § 16):</strong> Durch das Fehlen drängt sich das übrige Zeug als bloß Vorhandenes auf — und die ganze <span class=\"de-term\">Bewandtnisganzheit</span> leuchtet auf!"
          }
        },
        {
          id: "obstacle", label: "4. Aufsässigkeit (Obstacle)", modeBadge: "AUFSÄSSIGKEIT (Obstinate)", col: "#a78bfa",
          transp: 15, worldVis: 90, objVis: 75,
          txt: {
            hu: "<strong>Útban áll egy nehéz gerenda (<span class=\"de-term\">Aufsässigkeit</span>, § 16):</strong> Ami nem hiányzik és nem is törött, hanem <em>makacsul az utunkban áll</em>, az megtöri az automatikus ritmust és kényszerít, hogy tudatosan átlássuk a munkaterület összefüggéseit.",
            en: "<strong>Heavy Beam Blocking Work (<span class=\"de-term\">Aufsässigkeit</span>, § 16):</strong> Neither broken nor missing, yet <em>obstinately in the way</em>—forcing deliberate reflection on the entire surrounding <span class=\"de-term\">Umwelt</span>.",
            zh: "<strong>障碍挡路（<span class=\"de-term\">Aufsässigkeit</span>，§ 16）：</strong>既未损坏也未缺失，却<em>顽固挡在路中</em>，打断流畅节奏并迫使我们反思整个周围世界。",
            de: "<strong>Hindernis im Weg (<span class=\"de-term\">Aufsässigkeit</span>, § 16):</strong> Was ungebärdig „im Wege liegt“, reißt aus der selbstverständlichen Routine und zwingt zur Besinnung auf die <span class=\"de-term\">Umwelt</span>."
          }
        },
        {
          id: "science", label: "5. Vorhandenheit (Physics)", modeBadge: "VORHANDENHEIT (Theory / Descartes)", col: "#fb7185",
          transp: 0, worldVis: 10, objVis: 100,
          txt: {
            hu: "<strong>Elméleti szemlélés (<span class=\"de-term\">Vorhandenheit</span>, §§ 13, 21, 69b):</strong> Kiszakítjuk a kalapácsot a műhelyből: most már „0,82 kg vas-fa test, 32 cm hosszú”. Hasznos a fizikának — de ha Descartes-tal ezt hisszük az egyetlen „valódi” valóságnak, elveszítjük a <span class=\"de-term\">Weltlichkeit der Welt</span>-et!",
            en: "<strong>Detached Physics (<span class=\"de-term\">Vorhandenheit</span>, §§ 13, 21, 69b):</strong> Stripped out of the workshop, the hammer becomes 'a 0.82 kg iron-wood body, 32 cm long'. Valid for physics—fatal when Descartes mistakes it for all reality!",
            zh: "<strong>抽离的物理静观（<span class=\"de-term\">Vorhandenheit</span>，§§ 13, 21）：</strong>脱离工坊语境，锤子变成“0.82公斤、长32厘米的铁木物体”。对物理学有效，但笛卡尔误将其当成唯一实在，导致世界性丧失！",
            de: "<strong>Theoretische Messung (<span class=\"de-term\">Vorhandenheit</span>, §§ 13, 21):</strong> Herausgelöst aus der Werkstatt wird der Hammer zum „0,82 kg schweren Körper“. Legitim für Physik — fatal als Grundontologie!"
          }
        }
      ];
      let cur = 0;
      el.innerHTML = `<div class="sim-tabs" id="hmTabs"></div><div class="sim-canvas-wrap"><canvas id="hmCan"></canvas></div><div class="sim-metrics" id="hmMet"></div><div class="sim-log" id="hmLog"></div>`;
      const tabs = el.querySelector("#hmTabs"), canvas = el.querySelector("#hmCan"), met = el.querySelector("#hmMet"), log = el.querySelector("#hmLog");

      function draw() {
        const m = modes[cur];
        tabs.innerHTML = modes.map((x, i) => `<button class="sim-tab ${i === cur ? "active" : ""}" data-i="${i}">${x.label}</button>`).join("");
        tabs.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { cur = +b.dataset.i; draw(); }));

        const ctx = setupCanvas(canvas, 740, 195);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 740, 195);

        const nodes = [
          { x: 95, y: 105, lbl: "HAMMER (Zeug)" },
          { x: 255, y: 105, lbl: "NAIL (Um-zu)" },
          { x: 425, y: 105, lbl: "ROOF (Wozu)" },
          { x: 615, y: 105, lbl: "DASEIN (Worum-willen)" }
        ];
        // Draw Bewandtnisganzheit referral arrows
        for (let i = 0; i < nodes.length - 1; i++) {
          const brokenLink = (cur === 1 && i === 0) || (cur === 2 && i === 1) || (cur === 3 && i === 2) || cur === 4;
          ctx.strokeStyle = brokenLink ? "#fb7185" : (m.worldVis > 50 ? "#f0b857" : "rgba(52,211,153,0.45)");
          ctx.lineWidth = m.worldVis > 50 ? 3 : 2;
          if (brokenLink) ctx.setLineDash([6, 5]); else ctx.setLineDash([]);
          ctx.beginPath(); ctx.moveTo(nodes[i].x + 56, nodes[i].y); ctx.lineTo(nodes[i + 1].x - 56, nodes[i + 1].y); ctx.stroke();
          ctx.setLineDash([]);
        }
        nodes.forEach((n, i) => {
          const highlight = (cur === 4 && i === 0) || (cur === 1 && i === 0) || (cur === 2 && i === 1) || (cur === 3 && i === 2);
          ctx.fillStyle = highlight ? "rgba(251,113,133,0.22)" : (cur === 0 ? "rgba(52,211,153,0.12)" : "rgba(217,155,56,0.14)");
          ctx.strokeStyle = highlight ? "#fb7185" : m.col;
          ctx.lineWidth = highlight ? 2.8 : 1.8;
          ctx.beginPath(); ctx.roundRect(n.x - 58, n.y - 24, 116, 48, 10); ctx.fill(); ctx.stroke();
          ctx.fillStyle = inkColor(); ctx.font = "bold 10.5px monospace"; ctx.textAlign = "center";
          ctx.fillText(n.lbl, n.x, n.y + 4);
        });
        ctx.textAlign = "left";
        ctx.fillStyle = m.col; ctx.font = "bold 12px monospace";
        ctx.fillText(`MODE: ${m.modeBadge}`, 24, 24);
        ctx.fillStyle = mutedColor(); ctx.font = "11px monospace";
        ctx.fillText(cur === 4 ? "DECONTEXTUALIZED: 0.82 kg, 32 cm, Fe + Wood (No World Web!)" : "VERWEISUNGSGANZHEIT: Zeug → Um-zu → Wozu → Worum-willen", 24, 178);

        met.innerHTML = `
          <div class="metric-card"><div class="metric-label">Tool Transparency (Zuhandenheit)</div><div class="metric-val ${m.transp > 50 ? "good" : "warn"}">${m.transp}%</div></div>
          <div class="metric-card"><div class="metric-label">World-Web Visibility (Weltlichkeit)</div><div class="metric-val info">${m.worldVis}%</div></div>
          <div class="metric-card"><div class="metric-label">Bare Objectness (Vorhandenheit)</div><div class="metric-val ${m.objVis > 75 ? "bad" : "good"}">${m.objVis}%</div></div>
        `;
        log.innerHTML = L(m.txt, lang);
      }
      draw();
    }
  };

  // =========================================================================
  // LAB 3: das Man vs. Angst & Sorge Structural Console (Ch. 4)
  // =========================================================================
  window.HEIDEGGER.simulators.dasManAngstLab = {
    category: "sz1", chapter: "ch4",
    title: {
      hu: "3. das Man vs. Angst & a Sorge Hármas Konzolja (§§ 27–41)",
      en: "3. das Man vs. Angst & the Tripartite Sorge Console (§§ 27–41)",
      zh: "3. das Man vs. Angst 与 Sorge 三元结构控制台（§§ 27–41）",
      de: "3. Das Man vs. Angst & die Sorge-Strukturkonsole (§§ 27–41)"
    },
    desc: {
      hu: "Állítsd a das Man konformitását (Gerede / Neugier / Zweideutigkeit) és az Angst (Unheimlichkeit) erejét, és figyeld, hogyan billen át az egzisztencia az Uneigentlichkeit-ból az Eigentlichkeit lehetősége felé!",
      en: "Adjust das Man absorption (Gerede / Neugier / Zweideutigkeit) versus Angst (Unheimlichkeit) to watch Dasein shift from everyday Uneigentlichkeit toward the opening of Eigentlichkeit!",
      zh: "调节 das Man 沉沦度（闲言/好奇/两可）与 Angst（无家可归感）强度，动态观察此在如何从非本真沉沦转向本真性敞开！",
      de: "Reguliere Verfallen im Man (Gerede / Neugier) gegen Angst (Unheimlichkeit) und beobachte die Dynamik der dreigliedrigen Sorge-Struktur!"
    },
    mount(el, lang) {
      let manLevel = 75, angstLevel = 20;
      el.innerHTML = `
        <div class="sim-controls">
          <div class="ctrl"><label>das Man / Verfallen <span id="vMan">75%</span></label><input type="range" id="rMan" min="0" max="100" value="75" /></div>
          <div class="ctrl"><label>Angst / Unheimlichkeit <span id="vAng">20%</span></label><input type="range" id="rAng" min="0" max="100" value="20" /></div>
        </div>
        <div class="sim-canvas-wrap"><canvas id="srCan"></canvas></div>
        <div class="sim-metrics" id="srMet"></div>
        <div class="sim-log" id="srLog"></div>
      `;
      const rMan = el.querySelector("#rMan"), rAng = el.querySelector("#rAng"), vMan = el.querySelector("#vMan"), vAng = el.querySelector("#vAng");
      const canvas = el.querySelector("#srCan"), met = el.querySelector("#srMet"), log = el.querySelector("#srLog");

      function draw() {
        manLevel = +rMan.value; angstLevel = +rAng.value;
        vMan.textContent = `${manLevel}%`; vAng.textContent = `${angstLevel}%`;
        const authScore = Math.max(0, Math.min(100, Math.round(angstLevel * 0.75 + (100 - manLevel) * 0.45 - 10)));

        const ctx = setupCanvas(canvas, 740, 215);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 740, 215);

        // Draw Sorge Triangle (Entwurf / Geworfenheit / Sein-bei)
        const cx = 370, top = { x: cx, y: 34 }, left = { x: 175, y: 180 }, right = { x: 565, y: 180 };
        ctx.strokeStyle = "#d99b38"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(left.x, left.y); ctx.lineTo(right.x, right.y); ctx.closePath(); ctx.stroke();

        // Fill tint shifting with Angst/Authenticity
        ctx.fillStyle = authScore >= 55 ? "rgba(52,211,153,0.14)" : "rgba(251,113,133,0.14)";
        ctx.fill();

        // Indicator dot inside triangle pulled by Sein-bei (das Man) vs Entwurf+Geworfenheit (Angst)
        const wRight = manLevel / 100, wTop = (angstLevel / 100) + 0.35, wLeft = 0.55;
        const wSum = wRight + wTop + wLeft;
        const px = (top.x * wTop + left.x * wLeft + right.x * wRight) / wSum;
        const py = (top.y * wTop + left.y * wLeft + right.y * wRight) / wSum;
        ctx.fillStyle = authScore >= 55 ? "#34d399" : "#fb7185";
        ctx.beginPath(); ctx.arc(px, py, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = inkColor(); ctx.font = "bold 11px monospace"; ctx.textAlign = "center";
        ctx.fillText("DASEIN", px, py - 16);

        // Vertices labels
        ctx.fillStyle = "#34d399"; ctx.font = "bold 11.5px monospace";
        ctx.fillText("ENTWURF / Sich-vorweg (Zukunft)", top.x, top.y - 10);
        ctx.fillStyle = "#38bdf8"; ctx.textAlign = "left";
        ctx.fillText("GEWORFENHEIT / Faktizität", 26, 198);
        ctx.fillStyle = "#fb7185"; ctx.textAlign = "right";
        ctx.fillText("SEIN-BEI / Verfallen (das Man)", 714, 198);

        const stateLbl = authScore >= 60 ? "EIGENTLICHKEIT OPEN" : (authScore >= 35 ? "TENSION / UNHEIMLICHKEIT" : "UNEIGENTLICHKEIT (das Man)");
        met.innerHTML = `
          <div class="metric-card"><div class="metric-label">Existential Mode</div><div class="metric-val ${authScore >= 60 ? "good" : (authScore >= 35 ? "warn" : "bad")}">${stateLbl}</div></div>
          <div class="metric-card"><div class="metric-label">Gerede / Neugier Pull</div><div class="metric-val warn">${manLevel}%</div></div>
          <div class="metric-card"><div class="metric-label">Freedom for Self-Choice</div><div class="metric-val info">${authScore}%</div></div>
        `;
        const msg = authScore >= 60
          ? {
              hu: "<strong>Az <span class=\"de-term\">Angst</span> áttörte a <span class=\"de-term\">das Man</span> pajzsát:</strong> A mindennapi fecsegés (<span class=\"de-term\">Gerede</span>) elnémult, láthatóvá vált az <span class=\"de-term\">Unheimlichkeit</span> és a teljes <span class=\"de-term\">Sorge</span>-szerkezet — nyitva áll az út a felelős <span class=\"de-term\">Eigentlichkeit</span> felé!",
              en: "<strong><span class=\"de-term\">Angst</span> broke through <span class=\"de-term\">das Man</span>'s cushion:</strong> Idle chatter (<span class=\"de-term\">Gerede</span>) falls silent; <span class=\"de-term\">Unheimlichkeit</span> exposes the whole <span class=\"de-term\">Sorge</span> structure, opening the door to <span class=\"de-term\">Eigentlichkeit</span>!",
              zh: "<strong><span class=\"de-term\">Angst</span> 刺穿了 <span class=\"de-term\">das Man</span> 的麻醉保护层：</strong>闲言（<span class=\"de-term\">Gerede</span>）静默，<span class=\"de-term\">Unheimlichkeit</span> 令 <span class=\"de-term\">Sorge</span> 整体显形，通往本真性（<span class=\"de-term\">Eigentlichkeit</span>）之门大开！",
              de: "<strong>Die <span class=\"de-term\">Angst</span> durchbricht das <span class=\"de-term\">Man</span>:</strong> Das <span class=\"de-term\">Gerede</span> verstummt, <span class=\"de-term\">Unheimlichkeit</span> legt die ganze <span class=\"de-term\">Sorge</span> frei — der Weg zur <span class=\"de-term\">Eigentlichkeit</span> öffnet sich!"
            }
          : {
              hu: "<strong>A <span class=\"de-term\">das Man</span> megnyugtató uralma (<span class=\"de-term\">Uneigentlichkeit</span>):</strong> A <span class=\"de-term\">Dasein</span> beleveszik a <span class=\"de-term\">Sein-bei</span> elfoglaltságaiba, a <span class=\"de-term\">Gerede</span>-be és a <span class=\"de-term\">Neugier</span>-be — kényelmes, de elrejti saját végességét és döntési felelősségét.",
              en: "<strong>Tranquilizing reign of <span class=\"de-term\">das Man</span> (<span class=\"de-term\">Uneigentlichkeit</span>):</strong> <span class=\"de-term\">Dasein</span> stays absorbed in <span class=\"de-term\">Sein-bei</span>, <span class=\"de-term\">Gerede</span>, and <span class=\"de-term\">Neugier</span>—comfortable, yet fleeing its own finite freedom.",
              zh: "<strong><span class=\"de-term\">das Man</span> 的安抚统治（<span class=\"de-term\">Uneigentlichkeit</span>）：</strong>此在沉溺于事务、<span class=\"de-term\">Gerede</span> 与 <span class=\"de-term\">Neugier</span> 之中——安逸舒适，却逃避自身有限性与自主责任。",
              de: "<strong>Beruhigende Herrschaft des <span class=\"de-term\">Man</span> (<span class=\"de-term\">Uneigentlichkeit</span>):</strong> Das Dasein geht im <span class=\"de-term\">Sein-bei</span>, <span class=\"de-term\">Gerede</span> und in der <span class=\"de-term\">Neugier</span> auf — bequem, aber entfremdet vom eigenen Seinkönnen."
            };
        log.innerHTML = L(msg, lang);
      }
      rMan.addEventListener("input", draw); rAng.addEventListener("input", draw);
      draw();
    }
  };

  // =========================================================================
  // LAB 4: Sein-zum-Tode & Vorlaufende Entschlossenheit Diagnostic (Ch. 5)
  // =========================================================================
  window.HEIDEGGER.simulators.deathResolveLab = {
    category: "sz2", chapter: "ch5",
    title: {
      hu: "4. Sein-zum-Tode: A Halál 5 Jegye & das Man vs. Vorlaufen (§§ 46–60)",
      en: "4. Sein-zum-Tode: The 5 Marks of Death & das Man vs. Vorlaufen (§§ 46–60)",
      zh: "4. Sein-zum-Tode：死亡五大特征与 das Man vs. Vorlaufen 对照器（§§ 46–60）",
      de: "4. Sein-zum-Tode: Die 5 Charaktere des Todes & das Man vs. Vorlaufen (§§ 46–60)"
    },
    desc: {
      hu: "Válassz egyet a halál 5 egzisztenciális jegye közül (Hügli & Byung-Chul Han, Rentsch 7. fej.), és vesd össze, hogyan takarja el a das Man és hogyan szabadít fel belőle a Vorlaufen!",
      en: "Inspect each of the 5 existential characters of death (Hügli & Byung-Chul Han, Rentsch Ch. 7) to contrast how das Man conceals it versus how Vorlaufen liberates Eigentlichkeit.",
      zh: "逐一检视死亡的五大生存论特征（Hügli/韩炳哲，Rentsch 第7章），对比 das Man 如何遮蔽逃避，而 Vorlaufen 又如何借此赢得自由！",
      de: "Prüfe jeden der 5 existenzialen Charaktere des Todes (Hügli & Byung-Chul Han, Rentsch Kap. 7) im Kontrast von Verdrängung im Man und freiem Vorlaufen."
    },
    mount(el, lang) {
      const marks = [
        {
          term: "1. Eigenste", col: "#f0b857",
          man: { hu: "„Az ember egyszer meghal” — általános, névtelen biológiai tényként kezeli, mintha másokkal történne.", en: "'One dies eventually'—treats death as an anonymous statistical event happening to 'people in general'.", zh: "“人总有一死”——将其稀释为发生在“一般人”身上的匿名统计事件。", de: "„Man stirbt eben irgendwann“ — anonymisiert den Tod zu einem allgemeinen Vorfall." },
          vor: { hu: "Senki nem halhat meg helyettem (<span class=\"de-term\">Unvertretbarkeit</span>): a saját halandóságom visszadobja a kezembe az egyetlen, megismételhetetlen életemet!", en: "No one can die in my place (<span class=\"de-term\">Unvertretbarkeit</span>): facing mortality hands my one irreplaceable life directly back to me!", zh: "无人能代我一死（<span class=\"de-term\">Unvertretbarkeit</span>）：直面死亡将我独一无二的人生交还我手中！", de: "Niemand kann mir mein Sterben abnehmen (<span class=\"de-term\">Unvertretbarkeit</span>): Es wirft mich auf mein eigenstes Seinkönnen zurück!" }
        },
        {
          term: "2. Unbezügliche", col: "#38bdf8",
          man: { hu: "Közösségi zajjal, státusszal, folyamatos elfoglaltsággal próbálja elfedni a magányos felelősséget.", en: "Drowns out existential solitude with social noise, status games, and busyness.", zh: "用社交喧嚣、地位头衔与不停忙碌掩盖终极的个别化责任。", de: "Übertönt die Vereinzelung durch Betriebsamkeit, Status und soziales Gerede." },
          vor: { hu: "A halál felold minden hamis függőséget a <span class=\"de-term\">das Man</span>-tól — nem tesz embergyűlölővé, hanem képessé tesz az őszinte, szabad <span class=\"de-term\">Mitsein</span>-re!", en: "Severs false dependence on <span class=\"de-term\">das Man</span>—not turning us antisocial, but enabling genuine, uncoerced <span class=\"de-term\">Mitsein</span>!", zh: "斩断对 <span class=\"de-term\">das Man</span> 的虚假依附——并非反社会，而是使真诚自由的 <span class=\"de-term\">Mitsein</span> 成为可能！", de: "Löst aus falscher Abhängigkeit vom Man — und befähigt gerade erst zu freiem, aufrichtigem <span class=\"de-term\">Mitsein</span>!" }
        },
        {
          term: "3. Unüberholbare", col: "#a78bfa",
          man: { hu: "Úgy él, mintha végtelen tartalékidő állna rendelkezésre és minden döntés örökké halogatható lenne.", en: "Lives as if spare time were infinite and every vital decision could be postponed forever.", zh: "仿佛时间取之不尽，一切关键人生抉择都可以无限期拖延。", de: "Lebt, als stünde unendliche Zeit zur Verfügung und jede Entscheidung ließe sich endlos vertagen." },
          vor: { hu: "Mivel a végesség megelőzhetetlen, megóv a merevedéstől és a hamis bálványoktól — megtanít különbséget tenni lényeges és lényegtelen között!", en: "Recognizing this ultimate horizon prevents fixation on petty idols and teaches what truly matters!", zh: "承认不可逾越的终极边界，使我们不被琐碎偶像绑架，分清轻重缓急！", de: "Die Unüberholbarkeit bricht falsche Versteifungen auf und scheidet Wesentliches von Belanglosem!" }
        },
        {
          term: "4. Gewisse", col: "#34d399",
          man: { hu: "Empirikus-statisztikai „igen, egyszer biztosan” — amely pontosan azért nem érint meg, mert elvont marad.", en: "Abstract empirical certainty ('yes, statistically everyone dies') that stays emotionally distant.", zh: "停留在抽象经验常识（“统计上人都会死”），因而在生存上毫无触动。", de: "Bloß empirisch-statistische Gewissheit, die innerlich unverbindlich bleibt." },
          vor: { hu: "Egzisztenciális bizonyosság: a <span class=\"de-term\">Ruf des Gewissens</span>-szel egyesülve megszüli a <span class=\"de-term\">vorlaufende Entschlossenheit</span>-ot.", en: "Existential certainty: united with the <span class=\"de-term\">Ruf des Gewissens</span>, it forges <span class=\"de-term\">vorlaufende Entschlossenheit</span>.", zh: "生存论确知：与良知的沉默呼唤（<span class=\"de-term\">Ruf</span>）汇合，锻造出 <span class=\"de-term\">vorlaufende Entschlossenheit</span>。", de: "Existenziale Gewissheit: vereint mit dem <span class=\"de-term\">Ruf des Gewissens</span> entspringt <span class=\"de-term\">vorlaufende Entschlossenheit</span>." }
        },
        {
          term: "5. Unbestimmte", col: "#fb7185",
          man: { hu: "„De még nem ma!” — a meghatározatlanságot halogatássá és önáltató nyugalomba ringatássá fordítja.", en: "'Surely not today!'—turns indefiniteness into procrastination and tranquilizing self-deception.", zh: "“但肯定不是今天！”——将何时到来的不确定性曲解为拖延与自我麻痹。", de: "„Aber vorläufig noch nicht!“ — verkehrt die Unbestimmtheit in beruhigenden Aufschub." },
          vor: { hu: "Mivel bármelyik pillanatban eljöhet, éber jelenlétet (<span class=\"de-term\">Augenblick</span>) és bátor, nyitott elszántságot ad a mában!", en: "Because it is possible at any moment, it awakens lucid presence (<span class=\"de-term\">Augenblick</span>) and courageous clarity today!", zh: "正因每一刻皆有可能，它唤醒当下清醒的瞬间（<span class=\"de-term\">Augenblick</span>）与果敢担当！", de: "Da es jeden Augenblick möglich ist, weckt es wache Gegenwärtigkeit (<span class=\"de-term\">Augenblick</span>) im Hier und Jetzt!" }
        }
      ];
      let cur = 0;
      el.innerHTML = `<div class="sim-tabs" id="dtTabs"></div><div id="dtGrid" class="card-grid" style="margin-bottom:0;"></div>`;
      const tabs = el.querySelector("#dtTabs"), grid = el.querySelector("#dtGrid");

      function draw() {
        const m = marks[cur];
        tabs.innerHTML = marks.map((x, i) => `<button class="sim-tab ${i === cur ? "active" : ""}" data-i="${i}">${x.term}</button>`).join("");
        tabs.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { cur = +b.dataset.i; draw(); }));
        grid.innerHTML = `
          <div class="card" style="border-color:rgba(251,113,133,0.4);">
            <span class="card-tag rose">UNEIGENTLICHKEIT • das Man</span>
            <h3>${m.term} — Evasion</h3>
            <p>${L(m.man, lang)}</p>
          </div>
          <div class="card" style="border-color:rgba(52,211,153,0.45);">
            <span class="card-tag emerald">EIGENTLICHKEIT • Vorlaufen</span>
            <h3>${m.term} — Freedom toward Death</h3>
            <p>${L(m.vor, lang)}</p>
          </div>
        `;
      }
      draw();
    }
  };
})();
