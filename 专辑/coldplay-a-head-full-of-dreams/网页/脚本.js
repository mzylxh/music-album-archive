const TRACKS = [
  {
    "number": "01",
    "title": "A Head Full of Dreams",
    "music": "词曲：Chris Martin、Guy Berryman、Jonny Buckland、Mikkel S. Eriksen、Tor Erik Hermansen、Will Champion\n制作：Stargate（Tor Erik Hermansen、Mikkel Storleer Eriksen）、Rik Simpson",
    "meaning": "从日常的迟钝与失焦写起，把奇迹、鸟群、打开破窗与透入的光铺成一次觉醒，让个人重新振作呈现为可以共同庆祝的场面。明快的电子律动先把振奋的结论交给听众，后续曲目再回望这份乐观背后的代价，全辑的基本张力由此建立。",
    "literature": "“Leave your broken windows open / And in the light just streams”／“敞开破碎的窗，让光倾泻而入。”",
    "transitionLabel": "01 → 结束",
    "transition": "开场曲以彩虹般的电子流行底色和无词欢呼建立合唱规模，随后交给《Birds》更紧绷的吉他律动；它的振奋语调成为后文反复回应、也被现实阴影修正的起点。"
  },
  {
    "number": "02",
    "title": "Birds",
    "music": "词曲：Chris Martin、Guy Berryman、Jonny Buckland、Mikkel S. Eriksen、Tor Erik Hermansen、Will Champion",
    "meaning": "歌词让一个从角落观察灯光、夜里难眠的人接受共同面对恐惧的邀请，把飞鸟意象从远方自由转成同伴之间无畏相依的勇气。清亮吉他、厚实贝斯与持续向前的律动让这份勇气带上冲刺感，也成为全辑少见的乐队强度时刻。",
    "literature": "“We don’t need words / And we’ll be birds flying free”／“无需言语，我们也能像鸟儿般自由飞翔。”",
    "transitionLabel": "02 → 结束",
    "transition": "紧接标题曲，以更扎实的吉他、贝斯冲刺感推高开场；随后《Hymn for the Weekend》转向油亮的 R&B 与俱乐部光泽，形成第一组鲜明的摇滚—流行反差。"
  },
  {
    "number": "03",
    "title": "Hymn for the Weekend",
    "music": "词曲：Chris Martin、Guy Berryman、Jonny Buckland、Will Champion\n和声：Beyoncé\n编程：Avicii",
    "meaning": "以酒、药与干涸河床叠出一场感官迷醉，写一个被视作天使的人如何把雨灌入生命，也让沉重者获得翅膀。宗教式守护、夜店节拍与近乎上瘾的爱意共享同一种狂热语气，使情歌与赞美诗彼此难分。",
    "literature": "“Life is a drink and love’s a drug”／“生活是一杯酒，爱是一种令人沉醉的药。”",
    "transitionLabel": "03 → 结束",
    "transition": "在《Birds》的乐队冲力后，首次密集展示客座阵容和跨界口味，把私人疗愈推向可即唱的夜店高点；接着《Everglow》骤降速度，为狂喜之后留出回望空间。"
  },
  {
    "number": "04",
    "title": "Everglow",
    "music": "词曲：Chris Martin、Guy Berryman、Jonny Buckland、Mikkel S. Eriksen、Tor Erik Hermansen、Will Champion\n和声：Gwyneth Paltrow",
    "meaning": "写重要之人离开后留下的余辉：仍把对方看作钻石、雄狮与雄鹰，承认世界继续运转，也无法立刻松手。克制的钢琴与柔和合成器把断裂的痛保存在温柔里，又让记忆化成祝福，成为全辑最私人、贴近真实告别的一刻。",
    "literature": "“So if you love someone, you should let them know”／“所以，若你爱一个人，就该让对方知道。”",
    "transitionLabel": "04 → 结束",
    "transition": "连续三首高能曲目之后，全辑第一次明显减速，让分手与感恩拥有重量；随后的《Adventure of a Lifetime》把这段记忆的余温转成舞池动能，让感恩与继续生活并存。"
  },
  {
    "number": "05",
    "title": "Adventure of a Lifetime",
    "music": "词曲：Chris Martin、Guy Berryman、Jonny Buckland、Mikkel S. Eriksen、Tor Erik Hermansen、Will Champion\n主唱：Chris Martin\n吉他：Jonny Buckland",
    "meaning": "写人在压力与重量中仍能像钻石般成形，把重新活过来的感觉落到心跳与皮肤之下。爱让有限一生里的冒险因分享而值得，自然意象与迪斯科律动合成一种重新相信生命的幸福。",
    "literature": "“You make me feel like I’m alive again”／“你让我觉得自己重新活了过来。”",
    "transitionLabel": "05 → 结束",
    "transition": "承接《Everglow》的回忆，用 disco 节奏把情绪由内省拉回身体；它与紧邻的《Fun》连读，可听成一段关系由兴奋开始、以友好结束的迷你叙事。"
  },
  {
    "number": "06",
    "title": "Fun",
    "music": "词曲：Chris Martin、Guy Berryman、Jonny Buckland、Mikkel S. Eriksen、Tor Erik Hermansen、Will Champion\n演唱：Chris Martin、Tove Lo",
    "meaning": "开头承认关系已经结束，却保留共同经历的价值；两股力量相撞、伊卡洛斯与太阳等意象，把爱情写得壮丽又必然坠落。两位歌者以当事人的视角清点曾经真实的快乐，不评判谁对谁错，祝福因此留在告别里。",
    "literature": "“Nothing’s too broken to find a way back”／“没有什么破碎到无法找回归途。”",
    "transitionLabel": "06 → 结束",
    "transition": "承接《Adventure of a Lifetime》的复苏感，随后承认结束：前者是心跳重新启动，后者是关系收束；曲末留下也许能够重来的余地，接着转入《Kaleidoscope》的客居与接纳。"
  },
  {
    "number": "07",
    "title": "Kaleidoscope",
    "music": "词曲：Chris Martin、Guy Berryman、Jonny Buckland、Mikkel S. Eriksen、Tor Erik Hermansen、Will Champion\n朗读：Coleman Barks（鲁米诗）\n采样：Barack Obama（《Amazing Grace》）",
    "meaning": "鲁米的诗把生而为人比作每天迎接新来客的旅馆，喜悦、沮丧、恶意与瞬间觉知都要被迎进门；随后接入的奥巴马领唱片段取自 Clementa C. Pinckney 牧师的悼词，把个人情绪修养推向历史、苦难与恩典。它让分手后的自我修复与疗愈世界的抱负接在一起，也显出把复杂世界纳入自愈叙事的野心。",
    "literature": "“This being human is a guest house”／“生而为人，如同一间迎客的客栈。”",
    "transitionLabel": "07 → 结束",
    "transition": "位于全辑正中央，是从前半张私人关系叙事转向后半张共同体与灵性语言的铰链；它抽走常规主歌—副歌结构，让紧接的《Army of One》以誓言式爱情重新落地。"
  },
  {
    "number": "08",
    "title": "Army of One",
    "music": "词曲：Chris Martin、Guy Berryman、Jonny Buckland、Mikkel S. Eriksen、Tor Erik Hermansen、Will Champion",
    "meaning": "用走遍世界、金字塔、巴比伦、最深的海蓝、在月亮旁与风暴前相守等夸张旅行意象，写一个人愿为所爱承担一切。把心称作唯一的枪，让温柔与武装并置，全情效忠的誓言因此带上战争语气；这种过度用力的隐喻也触及崇高表达的临界点。",
    "literature": "“My heart is my gun, army of one”／“我的心就是我的枪，一人成军。”",
    "transitionLabel": "08 → 结束",
    "transition": "紧接《Kaleidoscope》的抽离口白，重新进入长篇幅歌曲，并以未列曲《X Marks the Spot》的慢板尾奏延长；超长结构使中后段明显减速，也为《Amazing Day》的温柔回归留出落差。"
  },
  {
    "number": "09",
    "title": "Amazing Day",
    "music": "词曲：Chris Martin、Guy Berryman、Jonny Buckland、Mikkel S. Eriksen、Tor Erik Hermansen、Will Champion",
    "meaning": "两个人坐在屋顶给每颗星取名字、分享淤青与伤疤，却不急着治疗或升华，只愿留在此刻。温暖原声吉他、柔和钢琴与舒展鼓点把场景收回到私密尺度，让平凡安稳在破裂经验之后显得珍贵。",
    "literature": "“Life has a beautiful crazy design”／“生活有着美丽而疯狂的设计。”",
    "transitionLabel": "09 → 结束",
    "transition": "承接超长的《Army of One》及其隐藏尾奏，用更小的屋顶场景把能量收静；接下来的《Colour Spectrum》继续卸掉语言，再把听感推向终曲的集体高潮。"
  },
  {
    "number": "10",
    "title": "Colour Spectrum",
    "music": "词曲：Chris Martin、Guy Berryman、Jonny Buckland、Mikkel S. Eriksen、Tor Erik Hermansen、Will Champion",
    "meaning": "无文字叙事，曲名直接点出全辑的色彩主题。从星光下的私人幸福走向终曲的集体合唱之前，这一分钟留出无词空间，让听觉从个人安稳过渡到公共希望，也像万花筒短暂转过一面。",
    "literature": "器乐曲，无歌词。",
    "transitionLabel": "10 → 结束",
    "transition": "全辑倒数第二轨，是终曲前唯一的独立短间奏；紧接长达六分四十五秒、以福音式合唱撑开的《Up&Up》，形成短而留白、长而满溢的最终对照。"
  },
  {
    "number": "11",
    "title": "Up&Up",
    "music": "词曲：Chris Martin、Guy Berryman、Jonny Buckland、Mikkel S. Eriksen、Tor Erik Hermansen、Will Champion\n和声：Beyoncé\n吉他：Noel Gallagher",
    "meaning": "把修好一辆车继续上路、在画布上勉力劳作、用汤匙舀干海水等渺小行动，与珍珠、钻石、飞鸟和种子里的森林并置。歌词先追问人为何受苦、分离、挣扎与心碎，再把注意力交给共同行动；密集的励志意象可能显得过满，却让脆弱、疼痛与不放弃进入同一场大合唱，成为全辑情感的公共出口。",
    "literature": "“When you’re in pain / When you think you’ve had enough / Don’t ever give up”／“当你身处痛苦、觉得自己受够了，也永远不要放弃。”",
    "transitionLabel": "11 → 结束",
    "transition": "紧接一分钟的《Colour Spectrum》，从无词色彩空间展开为全辑最长、客座最密集的终曲；它回收开场以来向上、飞高与集体的动机，以 Noel Gallagher 的吉他尾声收束专辑。"
  }
];
const AUTHOR_EVALUATION = {
  "configured": true,
  "scores": {
    "replayDesire": 2,
    "emotionalImpact": 2,
    "durability": 3,
    "albumCohesion": 4,
    "memorability": 4,
    "novelty": 2,
    "situationalCompanionship": 2,
    "afterglow": 2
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
