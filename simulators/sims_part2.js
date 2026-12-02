window.HEIDEGGER = window.HEIDEGGER || { chapters: [], simulators: {}, glossary: [], theses: [], critiques: [], thinkers: [], quizzes: [], parts: [], sources: [] };

(function () {
  const { L, setupCanvas, bgColor, inkColor, mutedColor, gridColor } = window.HEIDEGGER._u;

  // =========================================================================
  // LAB 5: Ecstatic Zeitlichkeit vs. Vulgar Innerzeitigkeit Visualizer (Ch. 6)
  // =========================================================================
  window.HEIDEGGER.simulators.temporalityLab = {
    category: "sz2", chapter: "ch6",
    title: {
      hu: "5. Ekstatikus Zeitlichkeit vs. Vulgáris Óraidő (Innerzeitigkeit, §§ 65–82)",
      en: "5. Ecstatic Zeitlichkeit vs. Vulgar Clock-Time (Innerzeitigkeit, §§ 65–82)",
      zh: "5. 出神 Zeitlichkeit vs. 流俗钟表时间（Innerzeitigkeit，§§ 65–82）",
      de: "5. Ekstatische Zeitlichkeit vs. Vulgäre Uhrzeit (Innerzeitigkeit, §§ 65–82)"
    },
    desc: {
      hu: "Válts a két időmodell között, és lásd meg, miért állítja Heidegger, hogy a jövő (Zukunft) felől születik meg az élő múlt (Gewesenheit) és a hiteles jelen (Augenblick)!",
      en: "Toggle between vulgar linear clock-time and Heidegger's ecstatic Zeitlichkeit to see how Zukunft retrieves Gewesenheit and opens the authentic Augenblick!",
      zh: "在流俗线性钟表时间与海德格尔出神 Zeitlichkeit 间切换，直观理解为何是由 Zukunft（将来）领回 Gewesenheit（曾在）并敞开 Augenblick！",
      de: "Schalte zwischen linearer Uhrzeit und ekstatischer Zeitlichkeit um — und sieh, wie aus der Zukunft die Gewesenheit im Augenblick aufleuchtet!"
    },
    mount(el, lang) {
      let mode = "ecstatic";
      let focus = 65; // future projection strength
      el.innerHTML = `
        <div class="sim-tabs" id="tmTabs">
          <button class="sim-tab active" data-m="ecstatic">A. Ekstatische Zeitlichkeit (§ 65)</button>
          <button class="sim-tab" data-m="vulgar">B. Vulgäre Innerzeitigkeit (§ 81)</button>
        </div>
        <div class="sim-controls" id="tmCtrl">
          <div class="ctrl"><label>Zukunft / Entwurf Horizon <span id="vFoc">65%</span></label><input type="range" id="rFoc" min="20" max="100" value="65" /></div>
        </div>
        <div class="sim-canvas-wrap"><canvas id="tmCan"></canvas></div>
        <div class="sim-log" id="tmLog"></div>
      `;
      const tabs = el.querySelectorAll("#tmTabs .sim-tab"), rFoc = el.querySelector("#rFoc"), vFoc = el.querySelector("#vFoc");
      const canvas = el.querySelector("#tmCan"), log = el.querySelector("#tmLog");

      function draw() {
        focus = +rFoc.value; vFoc.textContent = `${focus}%`;
        tabs.forEach((b) => b.classList.toggle("active", b.dataset.m === mode));
        const ctx = setupCanvas(canvas, 740, 210);
        ctx.fillStyle = bgColor(); ctx.fillRect(0, 0, 740, 210);

        if (mode === "vulgar") {
          ctx.strokeStyle = "#fb7185"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(45, 110); ctx.lineTo(695, 110); ctx.stroke();
          for (let i = 0; i < 8; i++) {
            const x = 85 + i * 80;
            const isNow = i === 4;
            ctx.fillStyle = isNow ? "#fb7185" : mutedColor();
            ctx.beginPath(); ctx.arc(x, 110, isNow ? 10 : 5, 0, Math.PI * 2); ctx.fill();
            ctx.font = isNow ? "bold 11.5px monospace" : "10.5px monospace"; ctx.textAlign = "center";
            ctx.fillText(isNow ? "NOW (t0)" : (i < 4 ? `t-${4 - i} (dead)` : `t+${i - 4} (not yet)`), x, isNow ? 86 : 138);
          }
          ctx.textAlign = "left"; ctx.fillStyle = "#fb7185"; ctx.font = "bold 12px monospace";
          ctx.fillText("INNERZEITIGKEIT (Aristotle Physics IV → Clocks): Uniform Sequence of Isolated 'Nows'", 30, 26);
          log.innerHTML = L({
            hu: "<strong>Vulgáris időfogalom (<span class=\"de-term\">Innerzeitigkeit</span>, § 81):</strong> Végtelen, egynemű „most”-pontok sora, amelyben a múlt halott (<em>nicht mehr</em>), a jövő még nincs (<em>noch nicht</em>), és a <span class=\"de-term\">das Man</span> úgy tesz, mintha „mindig lenne még idő”.",
            en: "<strong>Vulgar clock-time (<span class=\"de-term\">Innerzeitigkeit</span>, § 81):</strong> An infinite string of uniform 'now'-points where the past is dead and the future is not-yet—allowing <span class=\"de-term\">das Man</span> to imagine time never runs out.",
            zh: "<strong>流俗钟表时间（<span class=\"de-term\">Innerzeitigkeit</span>，§ 81）：</strong>均匀无限的“现在”点序列，过去已死，未来未至——让 <span class=\"de-term\">das Man</span> 产生“时间用不完”的幻觉。",
            de: "<strong>Vulgäre Uhrzeit (<span class=\"de-term\">Innerzeitigkeit</span>, § 81):</strong> Nivellierte Folge isolierter Jetzt-Punkte (Vergangenheit tot, Zukunft noch nicht) — das Man verdeckt damit die Endlichkeit."
          }, lang);
        } else {
          // Ecstatic interlocking arcs: Zukunft -> retrieves Gewesenheit -> opens Augenblick
          const spread = 120 + focus * 1.4;
          const gx = 370 - spread * 0.72, ax = 370, zx = 370 + spread * 0.72, cy = 116;

          // Future -> Past arc (Wiederholung)
          ctx.strokeStyle = "#34d399"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(zx, cy - 18); ctx.quadraticCurveTo(370, 24, gx, cy - 18); ctx.stroke();
          // Past -> Present arc
          ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(gx, cy + 18); ctx.quadraticCurveTo((gx + ax) / 2, 185, ax, cy + 18); ctx.stroke();
          // Future -> Present arc
          ctx.strokeStyle = "#f0b857"; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(zx, cy + 18); ctx.quadraticCurveTo((zx + ax) / 2, 185, ax, cy + 18); ctx.stroke();

          const pts = [
            { x: gx, c: "#38bdf8", t: "GEWESENHEIT", sub: "Erbe / Geworfenheit" },
            { x: ax, c: "#f0b857", t: "AUGENBLICK", sub: "Eigentliche Gegenwart" },
            { x: zx, c: "#34d399", t: "ZUKUNFT ★", sub: "Vorlaufen / Entwurf" }
          ];
          pts.forEach((p) => {
            ctx.fillStyle = bgColor(); ctx.strokeStyle = p.c; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.roundRect(p.x - 74, cy - 22, 148, 44, 10); ctx.fill(); ctx.stroke();
            ctx.fillStyle = p.c; ctx.font = "bold 11.5px monospace"; ctx.textAlign = "center";
            ctx.fillText(p.t, p.x, cy - 2);
            ctx.fillStyle = mutedColor(); ctx.font = "10px sans-serif";
            ctx.fillText(p.sub, p.x, cy + 13);
          });
          ctx.textAlign = "center"; ctx.fillStyle = "#34d399"; ctx.font = "bold 11px monospace";
          ctx.fillText("WIEDERHOLUNG (Zukunft retrieves living Gewesenheit)", 370, 44);
          log.innerHTML = L({
            hu: "<strong>Eredeti ekstatikus <span class=\"de-term\">Zeitlichkeit</span> (§ 65):</strong> A három <span class=\"de-term\">Ekstase</span> nem egymás után sorakozik, hanem egyszerre feszíti ki az életünket! A <span class=\"de-term\">Zukunft</span> (elsőbbség!) felől választjuk meg, hogyan keltjük életre örökségünket (<span class=\"de-term\">Gewesenheit</span> / <span class=\"de-term\">Erbe</span>), és így nyílik ki a cselekvő <span class=\"de-term\">Augenblick</span>!",
            en: "<strong>Primordial ecstatic <span class=\"de-term\">Zeitlichkeit</span> (§ 65):</strong> The three <span class=\"de-term\">Ekstasen</span> do not line up single-file—they open simultaneously! Led by <span class=\"de-term\">Zukunft</span>, we retrieve our heritage (<span class=\"de-term\">Gewesenheit</span> / <span class=\"de-term\">Erbe</span>) and act lucidly in the <span class=\"de-term\">Augenblick</span>.",
            zh: "<strong>源初出神 <span class=\"de-term\">Zeitlichkeit</span>（§ 65）：</strong>三大 <span class=\"de-term\">Ekstasen</span> 并非前后排队，而是同时撑开生存视域！由 <span class=\"de-term\">Zukunft</span>（将来）引领，我们重新激活传统遗产（<span class=\"de-term\">Gewesenheit</span>），并敞开清醒行动的瞬间（<span class=\"de-term\">Augenblick</span>）！",
            de: "<strong>Ursprüngliche ekstatische <span class=\"de-term\">Zeitlichkeit</span> (§ 65):</strong> Die drei <span class=\"de-term\">Ekstasen</span> spannen gemeinsam den Horizont des Daseins auf — aus der <span class=\"de-term\">Zukunft</span> entspringen <span class=\"de-term\">Wiederholung</span> und <span class=\"de-term\">Augenblick</span>!"
          }, lang);
        }
      }
      tabs.forEach((b) => b.addEventListener("click", () => { mode = b.dataset.m; draw(); }));
      rFoc.addEventListener("input", draw);
      draw();
    }
  };

  // =========================================================================
  // LAB 6: Was heißt Denken? — Blooming Tree, 4 Senses & Nietzsche's Rache (Ch. 7)
  // =========================================================================
  window.HEIDEGGER.simulators.thinkingWithdrawalLab = {
    category: "late", chapter: "ch7",
    title: {
      hu: "6. Was heißt Denken? Labor: Virágzó Fa, 4 Kérdés & Nietzsche Rache-ja",
      en: "6. Was heißt Denken? Lab: Blooming Tree, 4 Senses & Nietzsche's Rache",
      zh: "6.《Was heißt Denken?》实验室：盛开之树、四重发问与尼采 Rache",
      de: "6. Was heißt Denken? Labor: Blühender Baum, 4 Bedeutungen & Nietzsches Rache"
    },
    desc: {
      hu: "Vizsgáld meg a Was heißt Denken? 3 kulcsjelenetét: a virágzó fa kétféle látásmódját (Vorstellen vs. lenni-hagyás), a cím 4 jelentését, és Nietzsche idő elleni bosszúját (Rache)!",
      en: "Explore 3 signature breakthroughs of Was heißt Denken?: the blooming tree (scientific Vorstellen vs. letting-stand), the 4 senses of the title question, and Nietzsche's Rache against time.",
      zh: "深入体验《Was heißt Denken?》三大核心场景：盛开之树的两种视角（科学表象 vs 任其站立）、书名四重含义与尼采反抗时间的 Rache！",
      de: "Erkunde 3 Schlüsselstellen aus Was heißt Denken?: den blühenden Baum (Vorstellen vs. Stehenlassen), die 4 Bedeutungen der Titelfrage und Nietzsches Rache gegen die Zeit."
    },
    mount(el, lang) {
      const panels = [
        {
          id: "tree", lbl: "1. Blooming Tree (Vorstellen vs. Sprung)",
          html: {
            hu: "<div class=\"card-grid\" style=\"margin:0;\"><div class=\"card\" style=\"border-color:rgba(251,113,133,0.4);\"><span class=\"card-tag rose\">VORSTELLEN / EINGLEISIGES DENKEN</span><h3>Neuro-fizikai redukció</h3><p>A fát „fotonok, retinális impulzusok és agyi elektromos töltések” halmazává bontja, mintha a fa valójában <em>a fejünk belsejében</em> lévő képzet lenne. Heidegger ironikus kérdése: <em>„Akkor hát dobjuk el végre a fát? Nem — hagyjuk ott állni, ahol áll!”</em></p></div><div class=\"card\" style=\"border-color:rgba(52,211,153,0.45);\"><span class=\"card-tag emerald\">SPRUNG / DENKEN</span><h3>Találkozás a virágzó fával</h3><p>Először álljunk meg a mezőn a fa előtt! Nem a fejünkben „reprezentálódik”, hanem <strong>mi és a fa szemtől szemben állunk egymással</strong> a megnyílt világban. A tudomány nem hibás, de a gondolkodáshoz <span class=\"de-term\">Sprung</span> (ugrás) kell!</p></div></div>",
            en: "<div class=\"card-grid\" style=\"margin:0;\"><div class=\"card\" style=\"border-color:rgba(251,113,133,0.4);\"><span class=\"card-tag rose\">VORSTELLEN / ONE-TRACK THINKING</span><h3>Neuro-Physical Reduction</h3><p>Reduces the blooming tree to photons, retinal impulses, and brain currents—as if the tree were merely a mental projection <em>inside our skull</em>. Heidegger protests: <em>'Let us finally leave the tree where it stands!'</em></p></div><div class=\"card\" style=\"border-color:rgba(52,211,153,0.45);\"><span class=\"card-tag emerald\">SPRUNG / THINKING</span><h3>Standing Face-to-Face</h3><p>Before neurophysics, we stand in the meadow face-to-face with the blooming tree in an open world. Science excels in its domain, yet entering thinking requires a <span class=\"de-term\">Sprung</span> (leap) beyond <span class=\"de-term\">Vorstellen</span>!</p></div></div>",
            zh: "<div class=\"card-grid\" style=\"margin:0;\"><div class=\"card\" style=\"border-color:rgba(251,113,133,0.4);\"><span class=\"card-tag rose\">VORSTELLEN / 单轨思维</span><h3>神经物理还原论</h3><p>将草地上的花树化约为光子、视网膜脉冲与大脑电荷，仿佛树只是<em>颅骨里的表象投影</em>。海德格尔疾呼：<em>“请终于让这棵树站在它原本站立的地方吧！”</em></p></div><div class=\"card\" style=\"border-color:rgba(52,211,153,0.45);\"><span class=\"card-tag emerald\">SPRUNG / 真正之思</span><h3>面对面照面</h3><p>在一切神经测量之前，我们与盛开之树在敞开世界里彼此照面。科学在其领域卓有成效，但跨入思想必须完成超越 <span class=\"de-term\">Vorstellen</span> 的 <span class=\"de-term\">Sprung</span>！</p></div></div>",
            de: "<div class=\"card-grid\" style=\"margin:0;\"><div class=\"card\" style=\"border-color:rgba(251,113,133,0.4);\"><span class=\"card-tag rose\">VORSTELLEN / EINGLEISIGES DENKEN</span><h3>Neuro-physikalische Reduktion</h3><p>Zerlegt den blühenden Baum in Photonen und Hirnströme, als wäre er bloß ein Bild im Kopf. Heideggers Einspruch: <em>„Lassen wir den Baum endlich dort stehen, wo er steht!“</em></p></div><div class=\"card\" style=\"border-color:rgba(52,211,153,0.45);\"><span class=\"card-tag emerald\">SPRUNG / DENKEN</span><h3>Gegenüber-Stehen</h3><p>Wir stehen dem Baum auf der Wiese unmittelbar gegenüber. Zwischen Wissenschaft und Denken liegt keine Brücke, sondern der <span class=\"de-term\">Sprung</span> aus dem bloßen <span class=\"de-term\">Vorstellen</span>!</p></div></div>"
          }
        },
        {
          id: "senses", lbl: "2. The 4 Senses of 'Was heißt Denken?'",
          html: {
            hu: "<ol style=\"margin:0;padding-left:20px;\"><li><strong>1. Szemantikai:</strong> Mit jelöl a „gondolkodás” (<span class=\"de-term\">Denken</span>) szó? (<em>Gedanc → Gedächtnis → Danken</em>).</li><li><strong>2. Történeti-logikai:</strong> Mit tanított róla a nyugati <span class=\"de-term\">Logik</span> és a modern <span class=\"de-term\">Logistik</span> / <span class=\"de-term\">Elektronengehirn</span>?</li><li><strong>3. Előfeltételi:</strong> Milyen belső felkészültség és kézműves figyelem (<span class=\"de-term\">Handwerk</span>) kell ahhoz, hogy valóban gondolkodjunk?</li><li><strong>4. ★ A LEGDÖNTŐBB (rangban első):</strong> <em>Was heißt uns denken?</em> — <strong>Mi az, ami gondolkodásra hív, szólít és kötelez bennünket?</strong> Maga a <span class=\"de-term\">Sein</span> (és a <span class=\"de-term\">Zwiefalt</span>) szólít meg minket!</li></ol>",
            en: "<ol style=\"margin:0;padding-left:20px;\"><li><strong>1. Lexical:</strong> What does the word <span class=\"de-term\">Denken</span> signify? (<em>Gedanc → Gedächtnis → Danken</em>).</li><li><strong>2. Traditional:</strong> What has Western <span class=\"de-term\">Logik</span>—ending in <span class=\"de-term\">Logistik</span> &amp; the <span class=\"de-term\">Elektronengehirn</span>—understood by thinking?</li><li><strong>3. Requisite:</strong> What discipline and artisan craft (<span class=\"de-term\">Handwerk</span>) do we need to think rightly?</li><li><strong>4. ★ DECISIVE (First in rank):</strong> <em>Was heißt uns denken?</em> — <strong>What calls upon, invites, and directs us into thinking?</strong> <span class=\"de-term\">Sein</span> itself (in the <span class=\"de-term\">Zwiefalt</span>) calls us!</li></ol>",
            zh: "<ol style=\"margin:0;padding-left:20px;\"><li><strong>1. 词义层：</strong><span class=\"de-term\">Denken</span> 一词指称什么？（<em>Gedanc → Gedächtnis → Danken</em>）。</li><li><strong>2. 逻辑传统层：</strong>传统 <span class=\"de-term\">Logik</span> 直至现代 <span class=\"de-term\">Logistik</span> 与电子大脑如何界定思维？</li><li><strong>3. 前提条件层：</strong>真正去思需要何种内在准备与手艺（<span class=\"de-term\">Handwerk</span>）？</li><li><strong>4. ★ 最具决定性（位居第一）：</strong><em>Was heißt uns denken?</em> ——<strong>究竟是什么在召唤、委派我们进入思想？</strong>正是 <span class=\"de-term\">Sein</span> 本身（在 <span class=\"de-term\">Zwiefalt</span> 中）在呼唤我们！</li></ol>",
            de: "<ol style=\"margin:0;padding-left:20px;\"><li><strong>1. Wortbedeutung:</strong> Was nennt das Wort <span class=\"de-term\">Denken</span>? (<em>Gedanc → Gedächtnis → Danken</em>).</li><li><strong>2. Überlieferung:</strong> Was lehrt die traditionelle <span class=\"de-term\">Logik</span> bis zur <span class=\"de-term\">Logistik</span>?</li><li><strong>3. Voraussetzung:</strong> Was gehört an <span class=\"de-term\">Handwerk</span> dazu, recht zu denken?</li><li><strong>4. ★ ERSTEN RANGES:</strong> <em>Was heißt uns denken?</em> — Was ruft, weist und birgt uns überhaupt ins Denken? Die <span class=\"de-term\">Zwiefalt</span> von Sein und Seiendem!</li></ol>"
          }
        },
        {
          id: "nietzsche", lbl: "3. Nietzsche: Will vs. Time (Rache)",
          html: {
            hu: "<p style=\"margin:0;\"><strong>Nietzsche metafizikai diagnózisa (WhD I.6–10):</strong> A modernitás az <em>Akarat</em> korszaka — ám az akarat beleütközik egyetlen falba: <em>nem tud hátrafelé akarni</em>, nem tudja meg nem történtté tenni a múltat (<em>„Es war”</em>). Ebből születik a <span class=\"de-term\">Rache</span> (bosszú): az akarat gyűlölete az idő és a mulandóság ellen! Nietzsche gyógyszere az <span class=\"de-term\">ewige Wiederkehr des Gleichen</span> (az elmúlás állandóvá tétele) — Heidegger azonban rámutat: ez még mindig az arisztotelészi idő-kép foglya, és kiáltva mutat rá a meg nem gondolt alapkérdésre: <strong><span class=\"de-term\">Sein und Zeit</span></strong>!</p>",
            en: "<p style=\"margin:0;\"><strong>Nietzsche's Metaphysical Core (WhD I.6–10):</strong> Modernity crowns the <em>Will</em>—yet the Will hits one immovable stone: <em>it cannot will backward</em> against the past (<em>'It was'</em>). Hence <span class=\"de-term\">Rache</span> (revenge): the will's revulsion against time! Nietzsche's cure is <span class=\"de-term\">ewige Wiederkehr des Gleichen</span>—yet Heidegger reveals this remains trapped inside Aristotle's presence-ontology, pointing straight back to <strong><span class=\"de-term\">Sein und Zeit</span></strong>!</p>",
            zh: "<p style=\"margin:0;\"><strong>尼采形而上学核心（WhD I.6–10）：</strong>现代哲学将存在等同于<em>意志</em>，但意志撞上一块搬不动的巨石：<em>它无法向后意欲</em>，无法改变“曾是”（<em>Es war</em>）——由此生发反抗时间的 <span class=\"de-term\">Rache</span>（复仇）！尼采以 <span class=\"de-term\">ewige Wiederkehr des Gleichen</span>（永恒轮回）寻求救赎，海德格尔却揭示其仍困于亚里士多德在场时间观内，直指未思之核：<strong><span class=\"de-term\">Sein und Zeit</span></strong>！</p>",
            de: "<p style=\"margin:0;\"><strong>Nietzsches metaphysischer Kern (WhD I.6–10):</strong> Der moderne Wille stößt an das „Es war“ — daraus entspringt <span class=\"de-term\">Rache</span> als Widerwille gegen die Zeit. Selbst Nietzsches <span class=\"de-term\">ewige Wiederkehr des Gleichen</span> bleibt im Bann der ständigen <span class=\"de-term\">Anwesenheit</span> und weist auf das Ungedachte: <strong><span class=\"de-term\">Sein und Zeit</span></strong>!</p>"
          }
        }
      ];
      let cur = 0;
      el.innerHTML = `<div class="sim-tabs" id="whTabs"></div><div class="sim-log" id="whBody" style="margin-top:0;"></div>`;
      const tabs = el.querySelector("#whTabs"), body = el.querySelector("#whBody");

      function draw() {
        tabs.innerHTML = panels.map((p, i) => `<button class="sim-tab ${i === cur ? "active" : ""}" data-i="${i}">${p.lbl}</button>`).join("");
        tabs.querySelectorAll(".sim-tab").forEach((b) => b.addEventListener("click", () => { cur = +b.dataset.i; draw(); }));
        body.innerHTML = L(panels[cur].html, lang);
      }
      draw();
    }
  };

  // =========================================================================
  // LAB 7: Ge-stell vs. Lichtung & Parmenides Fr. 6 Decoder (Ch. 8)
  // =========================================================================
  window.HEIDEGGER.simulators.gestellClearingLab = {
    category: "late", chapter: "ch8",
    title: {
      hu: "7. A Rajna-Kísérlet (Ge-stell vs. Geviert) & Parmenidész Fr. 6 Dekóder",
      en: "7. The Rhine Experiment (Ge-stell vs. Geviert) & Parmenides Fr. 6 Decoder",
      zh: "7. 莱茵河对照实验（Ge-stell vs. Geviert）与巴门尼德残篇第6条解码器",
      de: "7. Das Rhein-Experiment (Ge-stell vs. Geviert) & Parmenides Fr. 6 Dekoder"
    },
    desc: {
      hu: "Vesd össze ugyanazt a folyót (a Rajnát) a modern technika Ge-stell keretében és Hölderlin költészetében — majd kattints Parmenidész görög szavaira a Zwiefalt megfejtéséhez!",
      en: "Compare the very same river—the Rhine—under modern technology's Ge-stell versus Hölderlin's poetic dwelling (Geviert), then decode Parmenides Fr. 6 word by word!",
      zh: "对比同一条莱茵河在现代技术 Ge-stell 与荷尔德林诗意栖居（Geviert）中的截然不同显现，并逐词解码巴门尼德残篇第6条的 Zwiefalt！",
      de: "Vergleiche denselben Rhein im Ge-stell des Kraftwerks versus Hölderlins Dichtung (Geviert) — und entschlüssle anschließend Parmenides Fr. 6 Wort für Wort!"
    },
    mount(el, lang) {
      let view = "rhine";
      let parmIdx = 3;
      const parmWords = [
        { gr: "chrē", hi: "Es brauchet (Hasznos / Megőrzésre hív)", desc: { hu: "Nem külső kényszer („kell”), hanem a kézbe-adás és megőrző lényegbe-bocsátás: maga a lét hív és bíz ránk valamit!", en: "Not external compulsion ('must'), but 'it is useful' in the ancient sense of handing over into safe-keeping and essence!", zh: "并非外在强迫（“必须”），而是古义的“需要/托付守护”——让事物进入自身本质并加以珍藏！", de: "Kein äußerer Zwang („man muss“), sondern „es brauchet“: etwas in sein Wesen einlassen und darin wahren." } },
        { gr: "to legein", hi: "Vorliegenlassen (Elénk-fektető összegyűjtés)", desc: { hu: "Mielőtt a logos „logikai állítás” lett, a <em>legein</em> azt jelentette: betakarítani, egybegyűjteni, nyugodtan magunk elé fektetni azt, ami jelen van!", en: "Before logos narrowed to 'assertion', <em>legein</em> meant laying-down and gathering what lies present before us.", zh: "在 logos 缩窄为“逻辑陈述”之前，<em>legein</em> 原指收获、聚集并让在场者安然呈现于眼前。", de: "Bevor logos zur bloßen Aussage wurde, bedeutete <em>legein</em>: sammeln, lesen, vorliegenlassen." } },
        { gr: "te noein t'", hi: "In-die-Acht-nehmen (Szívre-vevő megőrzés)", desc: { hu: "A <em>nous</em> eredetileg nem elvont számító értelem, hanem a szív éber figyelme, amely megőrzi azt, amit a <em>legein</em> összegyűjtött!", en: "<em>Nous</em> originally meant not cold calculation, but taking-to-heart and safeguarding what <em>legein</em> lays before us.", zh: "<em>nous</em> 原非冷冰冰的计算理性，而是用心领纳并守护 <em>legein</em> 所聚集呈现的一切！", de: "<em>Nous</em> meint ursprünglich kein kaltes Rechnen, sondern das aufmerksame In-die-Acht-nehmen." } },
        { gr: "eon emmenai", hi: "Anwesend: Anwesen — DIE ZWIEFALT ★", desc: { hu: "A „participiumok participiuma”: egyszerre nevezi meg a létezőt (<em>das Seiende</em>) ÉS magát a létet (<em>das Sein</em>) — ez az <span class=\"de-term\">ontologische Differenz</span> (<span class=\"de-term\">Zwiefalt</span>), amely az egész nyugati történelmet hordozza!", en: "The 'participle of participles': naming both beings (<em>Seiendes</em>) AND Being (<em>Sein</em>) in one twofoldness (<span class=\"de-term\">Zwiefalt</span> = <span class=\"de-term\">ontologische Differenz</span>)!", zh: "“分词中之分词”：一词同时道出存在者（<em>Seiendes</em>）与存在（<em>Sein</em>）的二重性（<span class=\"de-term\">Zwiefalt</span> = <span class=\"de-term\">ontologische Differenz</span>）！", de: "Das „Partizip der Partizipien“: nennt zugleich Seiendes und Sein in der einen <span class=\"de-term\">Zwiefalt</span> (<span class=\"de-term\">ontologische Differenz</span>)!" } }
      ];

      el.innerHTML = `<div class="sim-tabs" id="gsMode"><button class="sim-tab active" data-v="rhine">A. Rhine: Ge-stell vs. Geviert (1953)</button><button class="sim-tab" data-v="parm">B. Parmenides Fr. 6 (Zwiefalt Decoder)</button></div><div id="gsBody"></div>`;
      const modeBtns = el.querySelectorAll("#gsMode .sim-tab"), body = el.querySelector("#gsBody");

      function draw() {
        modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.v === view));
        if (view === "rhine") {
          body.innerHTML = `
            <div class="card-grid" style="margin-bottom:0;">
              <div class="card" style="border-color:rgba(251,113,133,0.45);">
                <span class="card-tag rose">GE-STELL • HERAUSFORDERN • BESTAND</span>
                <h3>Hydroelectric Power Plant on the Rhine</h3>
                <p>${L({
                  hu: "A vízerőmű <em>beleépül</em> a folyóba: a Rajna immár nem táj és folyó, hanem <strong>víznyomás-szállító energia-készlet (<span class=\"de-term\">Bestand</span>)</strong> — és még a festői látkép is a turisztikai ipar „megrendelhető élmény-készlete” lesz! Veszély: minden más feltárulás eltűnik.",
                  en: "The hydroelectric plant is built <em>into</em> the river: the Rhine is challenged forth into a <strong>water-pressure supplier (<span class=\"de-term\">Bestand</span>)</strong>—and even its scenic beauty becomes an on-demand tourist commodity! Danger: every other mode of revealing gets crowded out.",
                  zh: "水电站被<em>嵌入</em>莱茵河中：莱茵河不再是自然河流，而被逼迫为<strong>水压能源库存（<span class=\"de-term\">Bestand</span>）</strong>，连风景本身也沦为旅游业的可调度商品！最高危险在于排挤一切其他解蔽。",
                  de: "Das Wasserkraftwerk ist in den Rhein verbaut: Der Strom wird als <strong>Wasserdrucklieferant (<span class=\"de-term\">Bestand</span>)</strong> bestellt — sogar als Urlaubslandschaft der Reiseindustrie!"
                }, lang)}</p>
              </div>
              <div class="card" style="border-color:rgba(52,211,153,0.45);">
                <span class="card-tag emerald">LICHTUNG • GELASSENHEIT • GEVIERT</span>
                <h3>Old Wooden Bridge &amp; Hölderlin's 'The Rhine'</h3>
                <p>${L({
                  hu: "A régi fahíd a folyóba illeszkedik, nem erőszakolja meg; Hölderlin himnusza pedig <strong>lenni hagyja (<span class=\"de-term\">Sein-lassen</span>)</strong> a folyót a <span class=\"de-term\">Geviert</span> (<span class=\"de-term\">Erde</span>, <span class=\"de-term\">Himmel</span>, <span class=\"de-term\">Göttliche</span>, <span class=\"de-term\">Sterbliche</span>) összjátékában. A technika eszközeire mondhatunk egyszerre „igent” és „nemet” (<span class=\"de-term\">Gelassenheit</span>)!",
                  en: "The old wooden bridge joins bank to bank without challenging the river; Hölderlin's hymn lets the Rhine be (<span class=\"de-term\">Sein-lassen</span>) inside the fourfold (<span class=\"de-term\">Geviert</span>: earth, sky, divinities, mortals). Through <span class=\"de-term\">Gelassenheit</span> we say both 'yes' and 'no' to technical devices.",
                  zh: "古老木桥顺应河势连接两岸；荷尔德林的颂诗则在天、地、神、人四重整体（<span class=\"de-term\">Geviert</span>）中让莱茵河如其所是（<span class=\"de-term\">Sein-lassen</span>）。借由 <span class=\"de-term\">Gelassenheit</span>，我们对技术器物既说“是”又说“不”！",
                  de: "Die alte Holzbrücke fügt sich dem Strom, und Hölderlins Hymne lässt den Rhein im <span class=\"de-term\">Geviert</span> (Erde, Himmel, Göttliche, Sterbliche) wesen — Gegenkraft der <span class=\"de-term\">Gelassenheit</span>!"
                }, lang)}</p>
              </div>
            </div>
          `;
        } else {
          const w = parmWords[parmIdx];
          body.innerHTML = `
            <div style="font-family:var(--font-serif);font-size:18px;font-style:italic;color:var(--accent-bright);margin-bottom:10px;text-align:center;">
              „chrē &nbsp; to legein &nbsp; te noein t' &nbsp; eon emmenai” — Parmenides, Fr. 6
            </div>
            <div class="sim-tabs" id="pmBtns">${parmWords.map((x, i) => `<button class="sim-tab ${i === parmIdx ? "active" : ""}" data-i="${i}">${x.gr}</button>`).join("")}</div>
            <div class="sim-log" style="margin-top:0;">
              <div style="font-family:var(--font-mono);font-size:12.5px;color:var(--emerald);margin-bottom:6px;">${w.gr} → ${w.hi}</div>
              <div>${L(w.desc, lang)}</div>
            </div>
          `;
          body.querySelectorAll("#pmBtns .sim-tab").forEach((b) => b.addEventListener("click", () => { parmIdx = +b.dataset.i; draw(); }));
        }
      }
      modeBtns.forEach((b) => b.addEventListener("click", () => { view = b.dataset.v; draw(); }));
      draw();
    }
  };

  // =========================================================================
  // LAB 8: Heidegger Synthesis & Oral Exam Flashcard Trainer (Ch. 9 / Theses)
  // =========================================================================
  window.HEIDEGGER.simulators.heideggerSynthesisLab = {
    category: "late", chapter: "ch9",
    title: {
      hu: "8. Heidegger Lényeg- & Vizsgatréner (Interaktív Kártyák + 90 mp Időzítő)",
      en: "8. Heidegger Essence & Oral Synthesis Trainer (Flashcards + 90s Timer)",
      zh: "8. 海德格尔核心精髓与口试综合训练器（抽卡 + 90秒计时）",
      de: "8. Heidegger Kern- & Prüfungs-Trainer (Lernkarten + 90s Timer)"
    },
    desc: {
      hu: "Húzz egy központi kérdést, próbáld 90 másodpercben német szakkifejezésekkel összefoglalni a lényeget, majd fedd fel a mintaválaszt!",
      en: "Draw a core synthesis prompt, explain the essence aloud in 90 seconds using authentic German terminology, then reveal the model answer!",
      zh: "随机抽取核心综合问题，尝试在90秒内结合德语原词清晰作答，然后揭晓标准解析！",
      de: "Ziehe eine Kernfrage, formuliere in 90 Sekunden eine prägnante Antwort mit deutscher Terminologie und decke danach die Musterlösung auf!"
    },
    mount(el, lang) {
      const cards = [
        {
          q: { hu: "Magyarázd el 1 percben, mi az ontologische Differenz és a Seinsvergessenheit!", en: "Explain ontologische Differenz and Seinsvergessenheit in 1 minute!", zh: "用1分钟解释什么是 ontologische Differenz 与 Seinsvergessenheit！", de: "Erkläre in 1 Minute die ontologische Differenz und die Seinsvergessenheit!" },
          a: { hu: "A <span class=\"de-term\">Sein</span> nem egy dolog (<span class=\"de-term\">Seiendes</span>), hanem az a nyitott horizont (<span class=\"de-term\">Lichtung</span>), amelyben a dolgok egyáltalán megmutatkoznak. A nyugati metafizika Platón óta egy legfelső <span class=\"de-term\">Seiendes</span>-szel (Idea, Isten, szubjektum, <span class=\"de-term\">Bestand</span>) tévesztette össze a <span class=\"de-term\">Sein</span>-t.", en: "<span class=\"de-term\">Sein</span> is not an entity (<span class=\"de-term\">Seiendes</span>), but the open clearing (<span class=\"de-term\">Lichtung</span>) letting entities appear. Western metaphysics since Plato collapsed <span class=\"de-term\">Sein</span> into a supreme <span class=\"de-term\">Seiendes</span>.", zh: "<span class=\"de-term\">Sein</span> 不是某个具体事物（<span class=\"de-term\">Seiendes</span>），而是让万物显现的敞开视域（<span class=\"de-term\">Lichtung</span>）。柏拉图以来形而上学反复将存在混同于最高存在者。", de: "<span class=\"de-term\">Sein</span> ist kein Ding (<span class=\"de-term\">Seiendes</span>), sondern die <span class=\"de-term\">Lichtung</span>, in der Seiendes erscheint. Seit Platon verdeckt die Metaphysik diesen Unterschied." }
        },
        {
          q: { hu: "Hogyan cáfolja a kalapács-elemzés (Zuhandenheit vs. Vorhandenheit) Descartes dualizmusát?", en: "How does the hammer analysis (Zuhandenheit vs. Vorhandenheit) overturn Cartesian dualism?", zh: "锤子分析（Zuhandenheit vs. Vorhandenheit）如何颠覆笛卡尔二元论？", de: "Wie widerlegt die Hammer-Analyse (Zuhandenheit vs. Vorhandenheit) den Cartesianismus?" },
          a: { hu: "A <span class=\"de-term\">Dasein</span> nem világtalan elme, amely tárgyakat bámul: elsődlegesen gyakorlati bánásmódban (<span class=\"de-term\">Zuhandenheit</span>, <span class=\"de-term\">Umsicht</span>, <span class=\"de-term\">Bewandtnisganzheit</span>) él. A puszta tárgyiság (<span class=\"de-term\">Vorhandenheit</span>) csak a használat megakadásából és elméleti absztrakcióból származik!", en: "<span class=\"de-term\">Dasein</span> is never a worldless ego staring at objects: smooth coping (<span class=\"de-term\">Zuhandenheit</span> / <span class=\"de-term\">Bewandtnisganzheit</span>) comes first; bare <span class=\"de-term\">Vorhandenheit</span> emerges derivatively from breakdown and abstraction!", zh: "<span class=\"de-term\">Dasein</span> 绝非无世界主体：上手操持（<span class=\"de-term\">Zuhandenheit</span>）与整体因缘网络最源初，现成客体（<span class=\"de-term\">Vorhandenheit</span>）只在故障与理论抽离中派生！", de: "<span class=\"de-term\">Dasein</span> ist immer schon praktisches <span class=\"de-term\">In-der-Welt-sein</span> (<span class=\"de-term\">Zuhandenheit</span>); bloße <span class=\"de-term\">Vorhandenheit</span> entsteht erst abgeleitet bei Störung und Theorie." }
        },
        {
          q: { hu: "Hogyan kapcsolódik össze das Man, Angst, Sorge, Sein-zum-Tode és Zeitlichkeit?", en: "Connect das Man, Angst, Sorge, Sein-zum-Tode, and Zeitlichkeit into one arc!", zh: "将 das Man、Angst、Sorge、Sein-zum-Tode 与 Zeitlichkeit 串成一条清晰主线！", de: "Verbinde das Man, Angst, Sorge, Sein-zum-Tode und Zeitlichkeit zu einem Bogen!" },
          a: { hu: "A mindennapi <span class=\"de-term\">das Man</span>-ból az <span class=\"de-term\">Angst</span> ránt ki, feltárva a <span class=\"de-term\">Sorge</span> hármasát (Entwurf + Geworfenheit + Sein-bei). A <span class=\"de-term\">Sein-zum-Tode</span> (<span class=\"de-term\">Vorlaufen</span>) és a <span class=\"de-term\">Gewissen</span> hívása elvezet a <span class=\"de-term\">vorlaufende Entschlossenheit</span>-hoz, amelynek végső értelme az ekstatikus <span class=\"de-term\">Zeitlichkeit</span> (Zukunft → Gewesenheit → Augenblick)!", en: "<span class=\"de-term\">Angst</span> jolts <span class=\"de-term\">Dasein</span> out of <span class=\"de-term\">das Man</span>, exposing <span class=\"de-term\">Sorge</span>. Anticipating mortality (<span class=\"de-term\">Vorlaufen</span>) and conscience's call forge <span class=\"de-term\">vorlaufende Entschlossenheit</span>, whose ultimate ground is ecstatic <span class=\"de-term\">Zeitlichkeit</span>!", zh: "<span class=\"de-term\">Angst</span> 将此在从 <span class=\"de-term\">das Man</span> 惊醒并揭示 <span class=\"de-term\">Sorge</span>；向死先行（<span class=\"de-term\">Vorlaufen</span>）与良知呼唤开启本真决断，其终极意义正是出神的 <span class=\"de-term\">Zeitlichkeit</span>！", de: "Die <span class=\"de-term\">Angst</span> löst aus dem <span class=\"de-term\">Man</span> und zeigt die <span class=\"de-term\">Sorge</span>; <span class=\"de-term\">Vorlaufen</span> zum Tod und <span class=\"de-term\">Gewissen</span> führen zur <span class=\"de-term\">Entschlossenheit</span>, deren Sinn ekstatische <span class=\"de-term\">Zeitlichkeit</span> ist!" }
        },
        {
          q: { hu: "Miért következett be a Kehre, és mi a Was heißt Denken? + Ge-stell üzenete?", en: "Why did the Kehre happen, and what is the core message of Was heißt Denken? and Ge-stell?", zh: "为何发生 Kehre？《Was heißt Denken?》与 Ge-stell 的核心讯息是什么？", de: "Warum geschah die Kehre, und was ist die Kernbotschaft von Was heißt Denken? & Ge-stell?" },
          a: { hu: "A <span class=\"de-term\">Sein und Zeit</span> még túl szubjektumközpontú maradt a <em>Zeit und Sein</em>-hez. A <span class=\"de-term\">Kehre</span> után a gondolkodás nem akaratlagos uralom, hanem hála és figyelem (<span class=\"de-term\">Denken ist Danken</span>, <span class=\"de-term\">Hirt des Seins</span>) a <span class=\"de-term\">Ge-stell</span> (mindent <span class=\"de-term\">Bestand</span>-dá fokozó technika) korában — kiút: <span class=\"de-term\">Gelassenheit</span>!", en: "<span class=\"de-term\">Sein und Zeit</span> remained too subject-anchored for <em>Zeit und Sein</em>. After the <span class=\"de-term\">Kehre</span>, thinking shifts from willful mastery to receptive gratitude (<span class=\"de-term\">Denken ist Danken</span>, <span class=\"de-term\">Hirt des Seins</span>), countering technological <span class=\"de-term\">Ge-stell</span> with <span class=\"de-term\">Gelassenheit</span>.", zh: "《<span class=\"de-term\">Sein und Zeit</span>》仍残留主体视角；<span class=\"de-term\">Kehre</span> 之后，思转为倾听与感恩（<span class=\"de-term\">Denken ist Danken</span>），在万物沦为 <span class=\"de-term\">Bestand</span> 的 <span class=\"de-term\">Ge-stell</span> 时代以 <span class=\"de-term\">Gelassenheit</span> 守护敞开！", de: "<span class=\"de-term\">Sein und Zeit</span> blieb zu subjektzentriert; nach der <span class=\"de-term\">Kehre</span> wird Denken zu hörendem Dank (<span class=\"de-term\">Denken ist Danken</span>) und <span class=\"de-term\">Gelassenheit</span> gegen die Alleinherrschaft des <span class=\"de-term\">Ge-stells</span>." }
        }
      ];
      let idx = 0, revealed = false, secLeft = 90, timer = null;
      el.innerHTML = `
        <div class="sim-controls" style="justify-content:space-between;">
          <div class="btn-row">
            <button class="secondary-btn small" id="synPrev">←</button>
            <span id="synCnt" style="font-family:var(--font-mono);font-size:12.5px;color:var(--accent-bright);">1 / 4</span>
            <button class="secondary-btn small" id="synNext">→</button>
            <button class="primary-btn small" id="synReveal">Reveal / Hide</button>
          </div>
          <div class="btn-row">
            <span id="synTime" style="font-family:var(--font-mono);font-weight:700;font-size:15px;color:var(--emerald);">01:30</span>
            <button class="ghost-btn small" id="synStart">▶ 90s</button>
            <button class="ghost-btn small" id="synReset">↺</button>
          </div>
        </div>
        <div class="card" style="margin-bottom:0;">
          <div id="synQ" style="font-family:var(--font-serif);font-size:17.5px;font-weight:700;margin-bottom:10px;"></div>
          <div id="synA" class="sim-log hidden" style="margin-top:8px;"></div>
        </div>
      `;
      const qEl = el.querySelector("#synQ"), aEl = el.querySelector("#synA"), cntEl = el.querySelector("#synCnt"), tEl = el.querySelector("#synTime");
      function fmt(s) { return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }
      function renderCard() {
        cntEl.textContent = `${idx + 1} / ${cards.length}`;
        qEl.textContent = L(cards[idx].q, lang);
        aEl.innerHTML = L(cards[idx].a, lang);
        aEl.classList.toggle("hidden", !revealed);
      }
      el.querySelector("#synPrev").addEventListener("click", () => { idx = (idx - 1 + cards.length) % cards.length; revealed = false; renderCard(); });
      el.querySelector("#synNext").addEventListener("click", () => { idx = (idx + 1) % cards.length; revealed = false; renderCard(); });
      el.querySelector("#synReveal").addEventListener("click", () => { revealed = !revealed; renderCard(); });
      el.querySelector("#synStart").addEventListener("click", () => {
        if (timer) { clearInterval(timer); timer = null; return; }
        timer = setInterval(() => {
          secLeft = Math.max(0, secLeft - 1);
          tEl.textContent = fmt(secLeft);
          tEl.style.color = secLeft <= 15 ? "var(--rose)" : "var(--emerald)";
          if (secLeft === 0) { clearInterval(timer); timer = null; }
        }, 1000);
      });
      el.querySelector("#synReset").addEventListener("click", () => {
        if (timer) { clearInterval(timer); timer = null; }
        secLeft = 90; tEl.textContent = fmt(secLeft); tEl.style.color = "var(--emerald)";
      });
      renderCard();
      return () => { if (timer) clearInterval(timer); };
    }
  };
})();
