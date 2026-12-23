const TRACKS = [
  {
    "number": "01",
    "title": "MOON MUSiC",
    "music": "联合署名：Coldplay、Jon Hopkins\n制作：Bill Rahko、Dan Green、Jon Hopkins、Max Martin\n采样：Jon Hopkins《Forever Held》片段",
    "meaning": "同名开场把专辑放在一个低而私密的起点：管弦、合成器与弦乐逐渐铺开，随后收束为带有寻索感的钢琴。歌声从自我怀疑与对世界的失望出发，仍然试着相信爱，也寻找万物之间的平衡。它让听者先听见脆弱与求援，再看见一线向外走的可能。",
    "literature": "“I just need a friend”／“我只需要一个朋友。”",
    "transitionLabel": "01 → 结束",
    "transition": "开场由宏大、渐次扩张的声响转入轻亮电子流行单曲《feelslikeimfallinginlove》，把私密而冷色的求援推进到更明亮、外向的旋律。"
  },
  {
    "number": "02",
    "title": "feelslikeimfallinginlove",
    "music": "制作：Bill Rahko、Dan Green、Max Martin、Michael Ilbert、Oscar Holter\n主唱：Chris Martin\n键盘：Rik Simpson\n和声：Apple Martin\n采样：Sylvan Esso《Funeral Singers》",
    "meaning": "歌曲以合成器流行的推进和不断抬升的副歌写新恋情带来的获救感。Chris Martin 的花腔假声越唱越高，把明知关系可能带来伤害、仍愿放下防备并伸手靠近的欣快推到前台。“救生索”的意象让爱情同时带有危险感和支撑感，听感明亮、轻盈，内里保留着脆弱。",
    "literature": "“You’re throwin’ me a lifeline”／“你向我抛来一条救生索。”",
    "transitionLabel": "02 → 结束",
    "transition": "清亮的电子节拍接住开场同名曲的管弦余韵，速度、亮度与人声高度一起抬升；接下来的《WE PRAY》再把独唱情歌扩展成多人合唱的公共祈祷。"
  },
  {
    "number": "03",
    "title": "WE PRAY",
    "music": "制作：Bill Rahko、Dan Green、Ilya Salmanzadeh、Max Martin、Michael Ilbert\n合作歌手：Little Simz、Burna Boy、Elyanna、TINI\n合唱：Love Choir",
    "meaning": "《WE PRAY》把私人情爱转向公共祈祷。繁忙鼓点、合成器脉冲、弦乐与 Love Choir 的合唱层层推进，为不放弃、为他人祈福、为诚实与和平祈求；Little Simz、Burna Boy、Elyanna 与 TINI 各自带入不同语言与文化位置，让祝愿成为跨文化的共同承担。Elyanna 的加入及歌中对伊朗抗议歌曲《Baraye》的致意，给和平主题增添现实重量。编配在拥挤处略显用力，合唱收束则最能托住这支阵容。",
    "literature": "“Pray that I can lift up”／“愿我能扶起他人。”",
    "transitionLabel": "03 → 结束",
    "transition": "它接住上一首的个人欣快，把能量扩展为专辑前半段第一处多人合唱高点；随后的《JUPiTER》骤然收回到原声吉他的私密空间，形成“集体—个体”的鲜明对照。"
  },
  {
    "number": "04",
    "title": "JUPiTER",
    "music": "制作：Bill Rahko、Dan Green、Ilya Salmanzadeh、Max Martin、Michael Ilbert\n额外制作：Stargate",
    "meaning": "原声吉他、弦乐、双簧管、低音提琴与合唱围出温暖而亲密的室内空间，旋律舒展，带着喜悦与坚定。歌曲以与行星同名的女性 Jupiter 为主角，写她走出压抑与羞耻，逐渐承认并表达对女性的爱慕。“爱你所爱”在这里落在一个具体的人身上，温柔的语气支撑起她在窒息环境中坚持下去的勇气。",
    "literature": "“Love who you love”／“爱你所爱之人。”",
    "transitionLabel": "04 → 结束",
    "transition": "它把《WE PRAY》的群体声浪收回到单一人物与木吉他的私密空间。歌曲在接近结束时先淡出、又重新返回，这份“耗尽力气后再站起来”的编曲安排，呼应了全专的韧性主题。"
  },
  {
    "number": "05",
    "title": "GOOD FEELiNGS",
    "music": "制作：Bill Rahko、Dan Green、Max Martin、Michael Ilbert、Oscar Holter\n词曲、制作：The Chainsmokers\n额外制作：Jon Hopkins、Tate McDowell\n对唱：Ayra Starr、Chris Martin\n吉他：Nile Rodgers",
    "meaning": "歌曲以迪斯科与放克流行节奏打开舞池，Nile Rodgers 的吉他和 Ayra Starr 的对唱让歌曲显得流畅、明亮。歌词的灵感来自电影《Mediterranea》：一对被海洋隔开的伴侣在焦虑中通电话，反复确认彼此共有的美好记忆。“夏日相爱”的回忆既甜蜜，也承载着分离的牵挂；轻快律动底下，是对远方之人的确认与守候。",
    "literature": "“We fell in love in the summer”／“那年夏天，我们坠入爱河。”",
    "transitionLabel": "05 → 结束",
    "transition": "从《JUPiTER》的私密吉他切换到舞池节拍，它成为前半张最外放的合唱高点。歌曲同样以淡出又返回的假收尾延续韧性主题，随后音乐进入六分钟的实验组曲《🌈》。"
  },
  {
    "number": "06",
    "title": "🌈",
    "music": "制作：Bill Rahko、Dan Green、Jon Hopkins、Max Martin、Michael Ilbert\n古典吉他：Kaori Muraji\n采样：Devin Powers／Sinerider《Drone in C》\n朗诵：Maya Angelou",
    "meaning": "六分钟的《🌈》处在专辑的转折位置，把氛围铺底、钢琴抒情、古典吉他与语音采样叠成一段向内探索的组曲。风暴、云层与彩虹的意象讲的是穿过阴郁才能看见光的忍耐；Maya Angelou 的朗诵把私人安慰提升为带有历史重量的见证，让彩虹同时承载天气现象与历经黑暗后仍相信希望的双重意味。熟悉的钢琴抒情逐渐化为梦幻而欣悦的声响，整张专辑的自愈主题也在这里转入更深的层次。",
    "literature": "“God put a rainbow in the clouds”／“上帝把彩虹放进了乌云。”",
    "transitionLabel": "06 → 结束",
    "transition": "它位于专辑中段，也构成风格分水岭：前面是迪斯科式对唱，后面转入更内省、以韧性为主题的后半场。经历这段实验组曲后，自我修复的表达在后半张占据更明显的位置。"
  },
  {
    "number": "07",
    "title": "iAAM",
    "music": "制作：Bill Rahko、Dan Green、Michael Ilbert\n创作、制作：Max Martin、Oscar Holter\n额外制作：Jon Hopkins",
    "meaning": "三分钟里，推进式鼓组、合成器与层叠人声把歌曲推向温暖而宏大的体育场式爆发。歌词以“山”和重新站起回应痛苦、攻击与自责，也写出对曾伤害之人的道歉，以及爱意不会熄灭的承诺。iAAM 即“I Am a Mountain”的缩写，以山自况，把韧性凝成一个清晰而稳定的形象。",
    "literature": "“I am a mountain”／“我是一座山。”",
    "transitionLabel": "07 → 结束",
    "transition": "六分钟的实验组曲之后，它用三分钟直接有力的摇滚推进重新聚焦情绪；接下来的《AETERNA》把这份上扬改写成低音突出、带有俱乐部感的舞曲律动。"
  },
  {
    "number": "08",
    "title": "AETERNA",
    "music": "制作：Bill Rahko、Dan Green、Jon Hopkins、Max Martin、Michael Ilbert\n贝斯：Guy Berryman\n主唱：Chris Martin\n键盘、额外制作：BabeTruth\n节拍采样：Louis Cole《Weird Part of the Night》",
    "meaning": "《AETERNA》把上扬的情绪改写成一段带俱乐部感的舞曲绕行。Guy Berryman 的低音走到前景，Chris Martin 的数字化假声、取材自 Louis Cole 的节拍与即兴爵士式的切分相互嵌合。歌词围绕极乐、非凡体验和召唤所有人一起感受展开，低音与节奏主导了这场集体狂喜；这种少见的风格转向在专辑里显得松弛而有效。",
    "literature": "“This must be bliss”／“这一定就是极乐。”",
    "transitionLabel": "08 → 结束",
    "transition": "它承接《iAAM》的直接昂扬，把体育场式的上扬转成更流动的俱乐部舞曲高潮；《ALL MY LOVE》随后用钢琴抒情把情绪收回内省。"
  },
  {
    "number": "09",
    "title": "ALL MY LOVE",
    "music": "制作：Bill Rahko、Dan Green、Ilya Salmanzadeh、Max Martin、Michael Ilbert、Oscar Holter\n和声：H.E.R.",
    "meaning": "钢琴主导的旋律带着披头士式的触感，弦乐、大提琴与 H.E.R. 的和声把熟悉的钢琴摇滚合唱框架撑得更厚。无词“la-la”合唱将情绪推得直白而饱满，也显出制作上的加法。歌词跨过晴天、雨雪与时间，写下始终如一的承诺；全专反复出现的天气意象在这里落到“无论大雨倾盆”的笃定上，成为开场求援之后一次安定的回应。",
    "literature": "“Whether it rains or pours, I’m all yours”／“无论大雨倾盆，我都属于你。”",
    "transitionLabel": "09 → 结束",
    "transition": "作为倒数第二首，它先用钢琴抒情完成个人层面的和解；终曲《ONE WORLD》再把这个承诺扩展成歌迷大合唱与近七分钟的收束。"
  },
  {
    "number": "10",
    "title": "ONE WORLD",
    "music": "制作：Bill Rahko、Dan Green、Max Martin、Michael Ilbert\n合唱：Love Choir\n人声、键盘、编程：Brian Eno\n采样：John Metcalfe《Root to Leaf》（含 Brian Eno《An Ending (Ascent)》）\n歌迷录音编排：Peter Chilvers",
    "meaning": "《ONE WORLD》以近七分钟的史诗抒情为专辑收束，Love Choir、Brian Eno 的人声、键盘、编程与合成织体，以及来自 John Metcalfe 的采样汇成开阔声场。最特别的是，207个国家和地区的137,204段歌迷录音经 Peter Chilvers 编排进入合唱。歌词把“一个世界、最终只剩爱”的愿景放在终曲，把此前各种私人关系扩展为乌托邦式的共同生活想象。浩瀚声响托起这个理想，也让“人类终究如何共同生活”这个问题留在歌声之后。",
    "literature": "“In the end it’s just love”／“到最后，只剩爱。”",
    "transitionLabel": "10 → 结束",
    "transition": "终曲把从《MOON MUSiC》孤身求援开始的旅程收拢为万人同声。歌曲主体约在5:07结束，5:25进入由 Apple Martin 参与创作的无名旋律尾奏，平台总长6:47。"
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
const TRACK_GROUPS = [{"label": "曲目 · 01—10", "start": 0, "end": 10}];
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
