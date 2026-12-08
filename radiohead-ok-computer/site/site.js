const TRACKS = [
  {
    "number": "01",
    "title": "Airbag",
    "music": "循环感鼓点、冷色电吉他、低频贝斯和多轨人声组成稳定而机械的底盘；节奏持续保留驾驶与碰撞的空间感。",
    "meaning": "文本把车祸后的存活写成技术时代的重生幻觉。个体在大道、金属和速度中获得一种不可摧毁的自我想象，安全感与荒诞感同时存在。",
    "literature": "“I am born again.” 把宗教式重生放进交通事故语境，让庄严语汇与幸存者的错位感并置。[L01](https://genius.com/Radiohead-airbag-lyrics)",
    "transitionLabel": "01 → 02",
    "transition": "机械循环延续到 *Paranoid Android*，后者把单一驾驶空间撕成多段式叙事，焦虑从“幸存”升级为“无法休息”。"
  },
  {
    "number": "02",
    "title": "Paranoid Android",
    "music": "原声与失真吉他、钢琴和键盘、合唱式人声、速度与拍号变化共同构成 6 分 23 秒的组曲式结构。",
    "meaning": "歌曲从酒吧里的厌烦、媒体噪声和社交暴力滑向不可解释的愤怒。叙述者不断更换面具，始终无法在一种身份里安顿。",
    "literature": "“Please could you stop the noise?” 把外部世界写成侵入头骨的声音；问题句同时承担请求、质问与失控证据。[L02](https://genius.com/Radiohead-paranoid-android-lyrics)",
    "transitionLabel": "02 → 03",
    "transition": "城市噪声在这里达到第一次高点；下一首把同一份厌世移到更安静的郊区与公路空间，形成由集体躁动到私人漂移的落差。"
  },
  {
    "number": "03",
    "title": "Subterranean Homesick Alien",
    "music": "电钢琴、带空间感的电吉他、柔和鼓组和漂浮人声构成冷色夜景；编曲压低攻击性，保留悬浮感。",
    "meaning": "叙述者想被外星人带走，借“离开地球”的幻想表达对家乡、日常和人类社会的陌生感。科幻设定承担社会疏离的比喻。",
    "literature": "“I wish that they'd swoop down in a country lane.” 把乡间小路与外星飞行器并置，让最日常的空间突然出现逃生入口。[L03](https://genius.com/Radiohead-subterranean-homesick-alien-lyrics)",
    "transitionLabel": "03 → 04",
    "transition": "“离开”的愿望进入 *Exit Music (For a Film)* 的私奔式逃离；前者仍是幻想，后者变成带着时间压力的两人行动。"
  },
  {
    "number": "04",
    "title": "Exit Music (For a Film)",
    "music": "低音区原声吉他、克制人声、弦乐与后半段强动态爆发共同推进歌曲；Nicholas Ingman 的弦乐编配强化了电影式张力。",
    "meaning": "歌中人物准备一起逃走，亲密关系与外部权威形成对峙。前半的耳语感被后半的轰鸣替换，私人承诺变成共同拒绝。",
    "literature": "“Today we escape, we escape.” 重复的 “escape” 既像行动口令，也暴露逃跑愿望的脆弱与迫切。[L04](https://genius.com/Radiohead-exit-music-for-a-film-lyrics)",
    "transitionLabel": "04 → 05",
    "transition": "逃走后落在 *Let Down* 的日常循环里；专辑从戏剧性私奔转入“生活仍要继续”的失望。"
  },
  {
    "number": "05",
    "title": "Let Down",
    "music": "琶音吉他、层叠人声、游移的节奏与宽阔混响构成漂浮感；副歌抬高音量，却没有给出真正的解决。",
    "meaning": "歌曲写交通、工作和日常重复中的失重。叙述者期待进化或超越，又意识到它可能只是化学与心理反应。",
    "literature": "“One day, I am gonna grow wings.” 把成长愿望写成身体变形，既天真，也带着不可实现的忧伤。[L05](https://genius.com/Radiohead-let-down-lyrics)",
    "transitionLabel": "05 → 06",
    "transition": "私人失望转向 *Karma Police* 的公共惩罚幻想；情绪从自我怀疑转为对他人的审判，随后又反身指向叙述者。"
  },
  {
    "number": "06",
    "title": "Karma Police",
    "music": "钢琴固定音型、原声吉他、低频贝斯、克制鼓组与末尾的噪声失真共同构成简洁而失稳的结构。",
    "meaning": "歌曲以“因果警察”的冷笑话搭建审判机制，既嘲讽掌权者，也暴露叙述者想借惩罚恢复秩序的心理。",
    "literature": "“Karma police, arrest this man.” 祈使句把抽象因果变成执法机关，荒诞感来自一句像口号又像祷词的命令。[L06](https://genius.com/Radiohead-karma-police-lyrics)",
    "transitionLabel": "06 → 07",
    "transition": "审判机制被 *Fitter Happier* 接管，人的行为被改写成计算机朗读的条目，社会控制从警笛进入日常自我管理。"
  },
  {
    "number": "07",
    "title": "Fitter Happier",
    "music": "计算机语音、循环钢琴、环境噪声和短促电子脉冲把歌曲结构压缩成一段系统播报。",
    "meaning": "文本是一份健康、效率、情绪管理和消费生活的检查表。机械声音消除了人的语气，对应被标准化的人格。",
    "literature": "“Fitter, happier, more productive.” 三个比较级把幸福写成可量化的绩效指标，句式接近广告口号。[L07](https://genius.com/Radiohead-fitter-happier-lyrics)",
    "transitionLabel": "07 → 08",
    "transition": "播报结束，*Electioneering* 立刻用吉他与人声打破规训的平面；专辑从“被管理”转向动员与喊叫。"
  },
  {
    "number": "08",
    "title": "Electioneering",
    "music": "硬朗的失真吉他、推进型鼓组和直接的人声构成专辑中最接近传统乐队现场的摇滚冲击。",
    "meaning": "歌名把政治竞选与行动主义放进同一套噪声里。叙述者拒绝消极，同时对口号政治保持不信任。",
    "literature": "“I will stop, I will stop at nothing.” 重复的否定结构把决心推向偏执，行动语言因此带上失控的阴影。[L08](https://genius.com/Radiohead-electioneering-lyrics)",
    "transitionLabel": "08 → 09",
    "transition": "外部政治噪声转入 *Climbing Up the Walls* 的内部围困；公共语言退场，剩下的是一间上锁的房间和侵入性的念头。"
  },
  {
    "number": "09",
    "title": "Climbing Up the Walls",
    "music": "低频律动、噪声吉他、弦乐和压迫式演唱共同制造封闭空间；电子与工业质感把恐惧推向尖点。",
    "meaning": "歌名把爬墙写成侵入动作，文本直指恐惧、暴力念头和精神崩溃的边缘。恐怖来自“有人在里面”。",
    "literature": "“Open up your skull, I'll be there.” 把颅骨写成可被打开的容器，亲密与控制在同一句里合并。[L09](https://genius.com/Radiohead-climbing-up-the-walls-lyrics)",
    "transitionLabel": "09 → 10",
    "transition": "精神围困转入 *No Surprises* 的摇篮曲表面；专辑以最安静的声音呈现更深的顺从，压迫从尖叫变为麻木。"
  },
  {
    "number": "10",
    "title": "No Surprises",
    "music": "钟琴、原声吉他、柔声演唱与近乎稳定的循环结构组成甜美表面，并与文本中的疲惫形成张力。",
    "meaning": "歌曲描绘没有惊喜的成年生活：工作、消费、药物与情绪抑制构成平静表面，叙述者以自我安抚的语气接受它。",
    "literature": "“A heart that's full up like a landfill.” 把心脏比作填埋场，把情感饱和写成废弃物的堆积。[L10](https://genius.com/Radiohead-no-surprises-lyrics)",
    "transitionLabel": "10 → 11",
    "transition": "麻木之后，*Lucky* 以“幸运”的残余希望重新打开呼吸；两首歌共享安静底色，情绪从压迫转向幸存感。"
  },
  {
    "number": "11",
    "title": "Lucky",
    "music": "清亮吉他、键盘铺底、上升式副歌与群体和声感组成更明亮的编曲，保留不稳定但可承受的推进。",
    "meaning": "歌曲从灾难或危机中幸存下来，把“幸运”写成一种需要努力维持的状态；个人故事与公共广播并置。",
    "literature": "“It's gonna be a glorious day.” 未来时把希望押在尚未到来的时刻，明亮的句子同时保留不确定。[L11](https://genius.com/Radiohead-lucky-lyrics)",
    "transitionLabel": "11 → 12",
    "transition": "希望没有通向宏大胜利，*The Tourist* 把镜头拉回一个具体的人，用“慢下来”结束整张专辑的加速。"
  },
  {
    "number": "12",
    "title": "The Tourist",
    "music": "缓慢铺陈的吉他、键盘与克制鼓组构成疏朗音色；结尾停止继续堆叠，用一个短句戛然而止。",
    "meaning": "歌曲批评不停追赶的人，也提醒听者暂停。结尾把“游客”从观光者转为失去方向的现代主体，留下同理而非判决。",
    "literature": "“Hey man, slow down.” 口语化祈使句像路旁提醒，短、直接，成为全专辑最后一个伦理动作。[L12](https://genius.com/Radiohead-the-tourist-lyrics)",
    "transitionLabel": "12 → 结束",
    "transition": "结尾回到一个人对另一个人的提醒。技术噪声退去，*OK Computer* 以“慢下来”留下整张专辑最后的情感出口。"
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
const TRACK_GROUPS = [{"label": "曲目 · 01—12", "start": 0, "end": 12}];
const DIMENSIONS = [
  { key: "replayDesire", label: "重听意愿", hint: "现在还想不想再听一遍。" },
  { key: "emotionalImpact", label: "情绪冲击", hint: "第一次听时是否出现明显反应。" },
  { key: "durability", label: "耐听度", hint: "多听几遍后是否掉分。" },
  { key: "albumCohesion", label: "专辑整体感", hint: "整张作品是否形成完整结构。" },
  { key: "memorability", label: "记忆点", hint: "是否留下可记住的旋律、氛围、歌词或段落。" },
  { key: "novelty", label: "新鲜与独特", hint: "是否提供此前没有听过的内容或角度。" },
  { key: "situationalCompanionship", label: "场景陪伴", hint: "是否贴合这一年的某些真实时刻。" },
  { key: "afterglow", label: "后劲", hint: "听完后是否还会回想、搜索或想与人讨论。" }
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
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");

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
        <section class="track-literature"><p class="track-copy__label">文学</p><p>${inlineMarkup(track.literature)}</p></section>
        <section class="track-transition"><p class="track-copy__label">衔接 ${escapeHtml(track.transitionLabel)}</p><p>${inlineMarkup(track.transition)}</p></section>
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
      legend.innerHTML = escapeHtml(dimension.label) + '<span class="rating-hint">' + escapeHtml(dimension.hint) + '</span>';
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
