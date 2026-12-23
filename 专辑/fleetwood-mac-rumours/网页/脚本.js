const TRACKS = [
  {
    "number": "01",
    "title": "Second Hand News",
    "music": "词曲：Lindsey Buckingham\n主唱：Lindsey Buckingham\n打击乐：Lindsey Buckingham（椅座敲击）\n制作：Fleetwood Mac、Ken Caillat、Richard Dashut",
    "meaning": "开场用跳跃的原声扫弦、明亮和声和带弹性的椅座敲击先把气氛点亮，把失恋写成带自嘲意味的反弹。Lindsey Buckingham 的拟声唱腔与轻快旋律收住刺痛，让被取代的难堪在身体性的节奏里转为主动。它用最接近流行单曲的外表，为整张唱片立住“可以笑着谈崩裂”的基调。",
    "literature": "“Someone has taken my place”／“已经有人取代了我的位置。”",
    "transitionLabel": "01 → 结束",
    "transition": "它用最像流行单曲的轻快外表建立“可以笑着谈崩裂”的假象；紧接着的《Dreams》立刻把同一段关系转入缓慢、内省的女声视角，形成专辑最初的男女对话。"
  },
  {
    "number": "02",
    "title": "Dreams",
    "music": "词曲：Stevie Nicks\n主唱：Stevie Nicks\n制作：Fleetwood Mac、Ken Caillat、Richard Dashut",
    "meaning": "稳定的舞曲式鼓点、Fender Rhodes 电钢琴与层叠电吉他铺出一层朦胧的包裹感，Stevie Nicks 用克制而略带低哑的声线，把渴望自由的恋人、随之而来的孤独与雨水写得冷静。约十分钟写成的原型保留了催眠般的重复，Lindsey Buckingham 将同一套和弦切分成色彩不同的段落，让中慢板的流动始终保持细微变化。",
    "literature": "“Now here you go again, you say you want your freedom”／“你又来了，口口声声说想要自由。”",
    "transitionLabel": "02 → 结束",
    "transition": "从《Second Hand News》的喧闹骤然转入朦胧、留白的中慢板；它确立 Nicks 的梦境叙事与全专著名的“舞步式伤心情歌”气质，也为下一首近乎纯原声的独白降温。"
  },
  {
    "number": "03",
    "title": "Never Going Back Again",
    "music": "词曲：Lindsey Buckingham\n主唱：Lindsey Buckingham\n原声吉他：Lindsey Buckingham\n制作：Fleetwood Mac、Ken Caillat、Richard Dashut",
    "meaning": "精密的原声拨弦与近距离人声构成全曲，轻快的指法带出近乎炫技的亮度；由于录音要求极高，吉他每 20 分钟就要更换一次琴弦，完成多层录制后还因演唱调性不合在次日整体重录。曾被拒绝的人重新获得机会，却在几次失望后决定不再回头；轻快拨弦托着决绝的副歌，把教训说成给自己的提醒。",
    "literature": "“I'm never going back again”／“我再也不会回头了。”",
    "transitionLabel": "03 → 结束",
    "transition": "在《Dreams》的梦幻铺陈后，它把编制缩到近乎独奏，像一段短暂换气；精巧而短的两分钟为下一首全乐队鼓舞式合唱腾出空间。"
  },
  {
    "number": "04",
    "title": "Don't Stop",
    "music": "词曲：Christine McVie\n主唱：Lindsey Buckingham、Christine McVie\n制作：Fleetwood Mac、Ken Caillat、Richard Dashut",
    "meaning": "轻盈的“三拍式”律动由钢琴、tack／prepared piano、吉他与节奏组叠成，弹跳的触键把低落托起来。歌词把明天写成继续生活的理由， Lindsey Buckingham 与 Christine McVie 的共同主唱和多人合唱把个人的自我安慰变成集体鼓劲；明亮、直接的积极语气因此显得踏实，也为专辑保留了一扇向前的出口。",
    "literature": "“Don't stop thinking about tomorrow”／“别停止对明天的期盼。”",
    "transitionLabel": "04 → 结束",
    "transition": "它承接《Never Going Back Again》的孤身清醒，以完整乐队与合唱把 Side One 的温度推高；欢欣的公共面孔随即被《Go Your Own Way》的尖锐吉他击穿。"
  },
  {
    "number": "05",
    "title": "Go Your Own Way",
    "music": "词曲：Lindsey Buckingham\n主唱：Lindsey Buckingham\n合声：Stevie Nicks\n鼓：Mick Fleetwood\n制作：Fleetwood Mac、Ken Caillat、Richard Dashut",
    "meaning": "原声吉他贯穿全曲，与电吉他、贝斯、鼓和 Booth 式合声一起推动副歌。Mick Fleetwood 想借鉴《Street Fighting Man》的切分，却打出了前后倒置、开头难寻第一拍的重音，失衡感与歌词的冲撞相互支撑。Buckingham 把受伤、指责与放手的解放感放进同一段大副歌；Nicks 反感其中对她的描写，仍在合声里留下声音，让这场对峙成为两人无法切断的创作证明。",
    "literature": "“Go your own way”／“走你自己的路吧。”",
    "transitionLabel": "05 → 结束",
    "transition": "在《Don't Stop》的安慰后，它成为 Side One 的能量与冲突顶点；《Songbird》随后把音量骤降到独唱与钢琴，以近乎宽恕的祝福覆盖前一曲的敌意。"
  },
  {
    "number": "06",
    "title": "Songbird",
    "music": "词曲：Christine McVie\n主唱：Christine McVie\n钢琴：Christine McVie\n原声吉他：Lindsey Buckingham\n制作：Fleetwood Mac、Ken Caillat、Richard Dashut",
    "meaning": "九英尺 Steinway、15 支麦克风、玫瑰与彩色顶灯把 Zellerbach Auditorium 布置成独奏会现场，录音一直持续到次日早晨七点。Christine 自弹自唱，Buckingham 的原声吉他同步收入，编制近乎透明。歌曲像祝福辞或私人祷歌，不求占有，只愿对方不再哭泣、永远被光温暖；在婚姻瓦解与队友彼此伤害的背景下，这份无条件的善意显得格外沉重，也格外珍贵。",
    "literature": "“To you, I'll give the world”／“我愿把整个世界给你。”",
    "transitionLabel": "06 → 结束",
    "transition": "作为原始 Side One 的收尾，它用安静的钢琴与歌声压住前五首的躁动，让听众从公共冲突转回个人良心；翻面后的《The Chain》再以暗色鼓点与贝斯撕开宁静，黑胶翻面感极强。"
  },
  {
    "number": "07",
    "title": "The Chain",
    "music": "词曲：Lindsey Buckingham、Mick Fleetwood、Christine McVie、John McVie、Stevie Nicks\n主唱：Lindsey Buckingham\n合声：Stevie Nicks、Christine McVie\n贝斯：John McVie\n鼓：Mick Fleetwood\n制作：Fleetwood Mac、Ken Caillat、Richard Dashut",
    "meaning": "它由 Christine 未完成的《Keep Me There》、John McVie 的十音贝斯动机、Fleetwood 渐强的鼓组、Buckingham 新写的段落、旧作《Lola (My Love)》的民谣吉他动机与 Nicks 后补的歌词拼成。片段被硬朗的鼓点重新咬合成五人齐力，歌词从对爱与谎言的诅咒转向绝不打破锁链的誓言。控诉与相守同时成立，拼贴式制作本身就是五人间撕裂又无法分开的关系隐喻。",
    "literature": "“Damn your love, damn your lies”／“去你的爱，去你的谎言。”",
    "transitionLabel": "07 → 结束",
    "transition": "作为原始 Side Two 的开场，它是乐队合奏规模最大的戏剧性段落，与 Side One 结尾《Songbird》的室内乐般亲密形成翻面反差；分裂被重新聚成五人齐力，张力随后交给《You Make Loving Fun》的轻快舞步。"
  },
  {
    "number": "08",
    "title": "You Make Loving Fun",
    "music": "词曲：Christine McVie\n主唱：Christine McVie\n制作：Fleetwood Mac、Ken Caillat、Richard Dashut",
    "meaning": "Clavinet、Fender Rhodes、节奏吉他、贝斯、鼓与清亮点缀组成带 funk 弹性的律动，Christine 的歌声带着俏皮、欲望与感激，把爱人带来的即时快乐放在中心。它出现在一张充满指责与悲伤的唱片里，保留了世俗欢乐的位置，也让 Christine 既能在《Songbird》给出神圣祝福，又能在此刻写下轻盈的成人恋情。",
    "literature": "“I never did believe in miracles”／“我从前从不相信奇迹。”",
    "transitionLabel": "08 → 结束",
    "transition": "紧接《The Chain》的重型黑暗之后，它用键盘切分与轻快步态立刻释放压力，证明 Christine 能在同一张专辑里写出圣洁与世俗两种欢乐；随后《I Don't Want to Know》把速度与情绪重新拉回分手后的克制。"
  },
  {
    "number": "09",
    "title": "I Don't Want to Know",
    "music": "词曲：Stevie Nicks\n主唱：Stevie Nicks\n对唱、合声：Lindsey Buckingham\n制作：Fleetwood Mac、Ken Caillat、Richard Dashut",
    "meaning": "Stevie Nicks 入队前写好的这首旧作因《Silver Springs》让位而被重新录制：乐队先做伴奏，再由 Nicks 补唱，最终成为专辑的替代曲。原声吉他、Wurlitzer 电钢琴、贝斯、鼓与吉他独奏带来轻快的乡野流行感。歌者不追问离开的理由，也不挡在旧爱和新欢之间，只希望对方过得好；轻快外衣包住被排除的酸楚，Nicks 与 Buckingham 的对唱像最后一次礼貌告别。",
    "literature": "“I just want you to feel fine”／“我只希望你能过得舒心。”",
    "transitionLabel": "09 → 结束",
    "transition": "在《You Make Loving Fun》的欢快后回到男女对唱与略带草根感的编曲，使 Side Two 从狂喜转向告别；它也为末尾《Oh Daddy》与《Gold Dust Woman》两首更暗、更慢的收束曲铺路。"
  },
  {
    "number": "10",
    "title": "Oh Daddy",
    "music": "词曲：Christine McVie\n主唱：Christine McVie\n制作：Fleetwood Mac、Ken Caillat、Richard Dashut",
    "meaning": "Hammond 风琴与 Moog 合成器铺出缓慢、带雾感的蓝调慢板，Christine 的声线在依赖与疑惑中逐渐下沉。歌里的“Daddy”更像支撑全队的父权象征；当这位父亲／兄长式的人物自身也陷入婚姻崩塌，反复的哭泣与不解便显出成年人面对失去庇护时的退行。想在强者那里获得安慰，却发现强者同样脆弱。",
    "literature": "“You know you make me cry”／“你知道你让我落泪。”",
    "transitionLabel": "10 → 结束",
    "transition": "它把《I Don't Want to Know》的乡野跳跃降为缓慢蓝调，为专辑末段打开更阴郁的室内空间；Moog 与 Hammond 的冷暖混合直接接上《Gold Dust Woman》的迷幻余晖。"
  },
  {
    "number": "11",
    "title": "Gold Dust Woman",
    "music": "词曲：Stevie Nicks\n主唱：Stevie Nicks\n制作：Fleetwood Mac、Ken Caillat、Richard Dashut",
    "meaning": "dobro、Fender Rhodes 与 harpsichord 交织出飘忽的仪式感，Nicks 低哑的声线把金粉、银匙、黑色礼服与挖开坟墓的意象写成 1970 年代加州名利场的一场耗损仪式。它既可读作女性在摇滚产业中承受凝视的回应，也可读作成瘾与自我消耗的寓言；两种解读都指向华丽表面下的空洞与依赖，尾声让毒性留在空气里，拒绝给出轻松的和解。",
    "literature": "“Take your silver spoon, dig your grave”／“带着你的银匙，自掘坟墓吧。”",
    "transitionLabel": "11 → 结束",
    "transition": "作为压轴曲，它从《Oh Daddy》的蓝调哀诉转入更飘忽、更接近巫术的民谣摇滚，把全专的分手疲惫升华成一场带毒性的加冕礼；尾声以阴冷余味收束，让盛名与亲密关系都留下危险的回声。"
  }
];
const AUTHOR_EVALUATION = {
  "configured": false,
  "scores": {
    "replayDesire": null,
    "emotionalImpact": null,
    "durability": null,
    "albumCohesion": null,
    "memorability": null,
    "novelty": null,
    "situationalCompanionship": null,
    "afterglow": null
  },
  "summary": ""
};
const TRACK_GROUPS = [{"label": "曲目 · 01—11", "start": 0, "end": 11}];
const DIMENSIONS = [
  { key: "replayDesire", label: "重听意愿" },
  { key: "emotionalImpact", label: "情绪冲击" },
  { key: "durability", label: "耐听度" },
  { key: "albumCohesion", label: "专辑整体感" },
  { key: "memorability", label: "记忆点" },
  { key: "novelty", label: "新鲜与独特" },
  { key: "situationalCompanionship", label: "场景陪伴" },
  { key: "afterglow", label: "后劲" }
];

(() => {
  "use strict";

  const trackList = document.querySelector("#track-list");
  const trackPanel = document.querySelector("#track-panel");
  let activeTrackIndex = 0;

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);

  const inlineMarkup = (value) => escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>")
    .replace(/\n/g, "<br>");

  const renderTrackPanel = (index) => {
    const track = TRACKS[index];
    if (!track || !trackPanel) return;
    const group = TRACK_GROUPS.find((item) => index >= item.start && index < item.end) || { label: "" };
    trackPanel.innerHTML = `
      <div class="track-panel__top">
        <span class="track-panel__act">${escapeHtml(group.label)}</span>
        <span class="track-panel__index">${escapeHtml(track.number)} / ${TRACKS.length}</span>
      </div>
      <h3 id="track-panel-title">${escapeHtml(track.title)}</h3>
      <div class="track-copy">
        <section><p class="track-copy__label">元素</p><p>${inlineMarkup(track.music)}</p></section>
        <section><p class="track-copy__label">表达</p><p>${inlineMarkup(track.meaning)}</p></section>
        <section><p class="track-copy__label">文学</p><p>${inlineMarkup(track.literature)}</p></section>
        ${track.transition ? `<section class="track-transition"><p class="track-copy__label">衔接 ${escapeHtml(track.transitionLabel)}</p><p>${inlineMarkup(track.transition)}</p></section>` : ""}
      </div>`;
    trackPanel.setAttribute("aria-labelledby", "track-panel-title");
  };

  const selectTrack = (index, options = {}) => {
    if (!TRACKS.length) return;
    activeTrackIndex = (index + TRACKS.length) % TRACKS.length;
    trackList.querySelectorAll(".track-tab").forEach((tab, tabIndex) => {
      const selected = tabIndex === activeTrackIndex;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.classList.toggle("is-selected", selected);
    });
    renderTrackPanel(activeTrackIndex);
    if (options.focus) trackList.querySelectorAll(".track-tab")[activeTrackIndex]?.focus({ preventScroll: true });
    if (options.scrollPanel && window.matchMedia("(max-width: 900px)").matches) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      trackPanel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  };

  const buildTrackButtons = () => {
    if (!trackList) return;
    trackList.replaceChildren();
    TRACK_GROUPS.forEach((group) => {
      const block = document.createElement("div");
      block.className = "track-act-block";
      const heading = document.createElement("p");
      heading.className = "track-act-label";
      heading.textContent = group.label;
      block.append(heading);
      TRACKS.slice(group.start, group.end).forEach((track, offset) => {
        const index = group.start + offset;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "track-tab";
        button.id = "track-tab-" + track.number;
        button.setAttribute("role", "tab");
        button.setAttribute("aria-controls", "track-panel");
        button.setAttribute("aria-selected", String(index === activeTrackIndex));
        button.tabIndex = index === activeTrackIndex ? 0 : -1;
        button.innerHTML = '<span class="track-tab__number">' + escapeHtml(track.number) + '</span><span class="track-tab__title">' + escapeHtml(track.title) + '</span>';
        button.addEventListener("click", () => selectTrack(index, { scrollPanel: true }));
        block.append(button);
      });
      trackList.append(block);
    });
  };

  const initializeTracks = () => {
    if (!trackList || !trackPanel) return;
    buildTrackButtons();
    selectTrack(0);
    trackList.addEventListener("keydown", (event) => {
      if (!event.target.matches(".track-tab")) return;
      let nextIndex = activeTrackIndex;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex += 1;
      else if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex -= 1;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = TRACKS.length - 1;
      else return;
      event.preventDefault();
      selectTrack(nextIndex, { focus: true });
    });
  };

  const ratingFields = document.querySelector("#rating-fields");
  const ratingStatus = document.querySelector("#rating-status");
  const ratingNote = document.querySelector("#rating-config-note");
  const ratingForm = document.querySelector("#rating-form");
  const revealButton = document.querySelector("#reveal-button");
  const resetButton = document.querySelector("#reset-button");
  const sealedCard = document.querySelector("#sealed-card");
  const sealedCopy = document.querySelector("#sealed-copy");
  const comparison = document.querySelector("#comparison");
  const comparisonSummary = document.querySelector("#comparison-summary");
  const comparisonTable = document.querySelector("#comparison-table");
  const comparisonNote = document.querySelector("#comparison-note");
  const userScores = Object.fromEntries(DIMENSIONS.map((dimension) => [dimension.key, null]));

  const buildRatingFields = () => {
    if (!ratingFields) return;
    ratingFields.replaceChildren();
    DIMENSIONS.forEach((dimension) => {
      const row = document.createElement("fieldset");
      row.className = "rating-row";
      row.dataset.dimension = dimension.key;
      const legend = document.createElement("legend");
      legend.className = "rating-label";
      legend.textContent = dimension.label;
      const control = document.createElement("div");
      control.className = "rating-control";
      for (let score = 1; score <= 5; score += 1) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "star-button";
        button.dataset.score = String(score);
        button.setAttribute("aria-label", dimension.label + " " + score + " 星");
        button.setAttribute("aria-pressed", "false");
        button.textContent = "★";
        button.addEventListener("click", () => setRating(dimension.key, score));
        control.append(button);
      }
      const value = document.createElement("span");
      value.className = "rating-value";
      value.textContent = "未评分";
      row.append(legend, control, value);
      ratingFields.append(row);
    });
  };

  const setRating = (key, score) => {
    userScores[key] = score;
    const row = ratingFields.querySelector('[data-dimension="' + key + '"]');
    row.querySelectorAll(".star-button").forEach((button) => {
      const active = Number(button.dataset.score) <= score;
      button.classList.toggle("is-filled", active);
      button.setAttribute("aria-pressed", String(Number(button.dataset.score) === score));
    });
    row.querySelector(".rating-value").textContent = score + " / 5";
    updateRatingStatus();
  };

  const updateRatingStatus = () => {
    const completed = DIMENSIONS.filter((dimension) => Number.isFinite(userScores[dimension.key])).length;
    const complete = completed === DIMENSIONS.length;
    if (ratingStatus) ratingStatus.textContent = "已填写 " + completed + " / " + DIMENSIONS.length + " 项";
    if (ratingNote) ratingNote.textContent = complete ? (AUTHOR_EVALUATION.configured ? "评分完整，可以揭示作者评分。" : "评分完整；作者评分待录入。") : "还需完成 " + (DIMENSIONS.length - completed) + " 项。";
    if (revealButton) revealButton.disabled = !complete || !AUTHOR_EVALUATION.configured;
  };

  const resetRating = (announce = false) => {
    if (!ratingFields) return;
    DIMENSIONS.forEach((dimension) => { userScores[dimension.key] = null; });
    ratingFields.querySelectorAll(".rating-row").forEach((row) => {
      row.querySelectorAll(".star-button").forEach((button) => {
        button.classList.remove("is-filled");
        button.setAttribute("aria-pressed", "false");
      });
      row.querySelector(".rating-value").textContent = "未评分";
    });
    if (comparison) comparison.hidden = true;
    comparisonSummary?.replaceChildren();
    comparisonTable?.replaceChildren();
    if (comparisonNote) comparisonNote.textContent = "";
    sealedCard?.classList.remove("is-open");
    if (sealedCopy) sealedCopy.textContent = "完成本次评分后查看作者评分。";
    updateRatingStatus();
    if (announce && ratingStatus) ratingStatus.textContent = "评分已重置，已填写 0 / " + DIMENSIONS.length + " 项";
  };

  const deltaLabel = (value) => value > 0 ? "+" + value.toFixed(1) : value.toFixed(1);
  const average = (scores) => DIMENSIONS.reduce((sum, dimension) => sum + Number(scores[dimension.key]), 0) / DIMENSIONS.length;

  const revealEvaluation = () => {
    if (!ratingFields || !AUTHOR_EVALUATION.configured || DIMENSIONS.some((dimension) => !Number.isFinite(userScores[dimension.key]))) return;
    const userAverage = average(userScores);
    const authorAverage = average(AUTHOR_EVALUATION.scores);
    comparisonSummary.innerHTML = '<div><span>本次评分</span><strong>' + userAverage.toFixed(1) + '<small> / 5</small></strong></div><div><span>作者评分</span><strong>' + authorAverage.toFixed(1) + '<small> / 5</small></strong></div><div><span>平均分差</span><strong>' + deltaLabel(userAverage - authorAverage) + '</strong></div>';
    comparisonTable.innerHTML = '<div class="comparison-table-wrap"><table class="comparison-table"><caption class="sr-only">本次评分与作者评分对比</caption><thead><tr><th>维度</th><th>本次评分</th><th>作者评分</th><th>差值</th></tr></thead><tbody>' + DIMENSIONS.map((dimension) => '<tr><th scope="row">' + escapeHtml(dimension.label) + '</th><td>' + userScores[dimension.key] + ' / 5</td><td>' + AUTHOR_EVALUATION.scores[dimension.key] + ' / 5</td><td>' + deltaLabel(userScores[dimension.key] - AUTHOR_EVALUATION.scores[dimension.key]) + '</td></tr>').join("") + '</tbody></table></div>';
    comparisonNote.textContent = AUTHOR_EVALUATION.summary || "作者评分已揭示。";
    sealedCard?.classList.add("is-open");
    if (sealedCopy) sealedCopy.textContent = "作者评分已揭示。";
    if (comparison) comparison.hidden = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    comparison?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  const initializeRatings = () => {
    if (!ratingForm) return;
    buildRatingFields();
    resetRating(false);
    ratingForm.addEventListener("submit", (event) => { event.preventDefault(); revealEvaluation(); });
    resetButton?.addEventListener("click", () => resetRating(true));
    window.addEventListener("pageshow", () => resetRating(false));
  };

  const initializeNavigation = () => {
    if (!("IntersectionObserver" in window)) return;
    const links = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
    const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.removeAttribute("aria-current"));
        const current = links.find((link) => link.getAttribute("href") === "#" + entry.target.id);
        if (current) current.setAttribute("aria-current", "location");
      });
    }, { rootMargin: "-25% 0px -62% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  };

  initializeTracks();
  initializeRatings();
  initializeNavigation();
})();

(() => {
  "use strict";
  const frame = document.getElementById("listener-interaction-frame");
  if (!frame) return;

  const requestHeight = () => {
    if (frame.contentWindow) frame.contentWindow.postMessage({ type: "listener-interaction-height-request" }, "*");
  };

  const setHeight = (height) => {
    const nextHeight = Math.ceil(Number(height));
    if (!Number.isFinite(nextHeight) || nextHeight < 400) return;
    if (Math.abs(frame.getBoundingClientRect().height - nextHeight) < 1) return;
    frame.style.height = `${nextHeight + 1}px`;
  };

  window.addEventListener("message", (event) => {
    if (event.source !== frame.contentWindow || !event.data) return;
    if (event.data.type === "listener-interaction-height") {
      setHeight(event.data.height);
      return;
    }
    if (event.data.type === "listener-interaction-scroll") {
      const offset = Number(event.data.top);
      if (!Number.isFinite(offset)) return;
      const header = document.querySelector(".site-header");
      const headerHeight = header ? header.getBoundingClientRect().height : 0;
      const frameTop = frame.getBoundingClientRect().top + window.scrollY;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: Math.max(0, frameTop + offset - headerHeight - 18),
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }
  });

  frame.addEventListener("load", requestHeight);
  requestHeight();
  window.setTimeout(requestHeight, 300);
  window.setTimeout(requestHeight, 1200);
})();
