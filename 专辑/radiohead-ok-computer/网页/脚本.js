const TRACKS = [
  {
    "number": "01",
    "title": "Airbag",
    "music": "词曲：Radiohead\n演奏：Radiohead",
    "meaning": "文本把车祸后的存活写成技术时代的重生幻觉。个体在大道、金属和速度中获得一种不可摧毁的自我想象，安全感与荒诞感同时存在。",
    "literature": "“I am born again.”\n“我重获新生。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "02",
    "title": "Paranoid Android",
    "music": "词曲：Radiohead\n演奏：Radiohead",
    "meaning": "歌曲从酒吧里的厌烦、媒体噪声和社交暴力滑向不可解释的愤怒。叙述者不断更换面具，始终无法在一种身份里安顿。",
    "literature": "“Please could you stop the noise?”\n“请你停下这噪音，好吗？”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "03",
    "title": "Subterranean Homesick Alien",
    "music": "词曲：Radiohead\n演奏：Radiohead",
    "meaning": "叙述者想被外星人带走，借“离开地球”的幻想表达对家乡、日常和人类社会的陌生感。科幻设定承担社会疏离的比喻。",
    "literature": "“I wish that they'd swoop down in a country lane.”\n“我希望他们俯冲进一条乡间小路。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "04",
    "title": "Exit Music (For a Film)",
    "music": "词曲：Radiohead\n演奏：Radiohead\n弦乐编配：Nicholas Ingman",
    "meaning": "歌中人物准备一起逃走，亲密关系与外部权威形成对峙。前半的耳语感被后半的轰鸣替换，私人承诺变成共同拒绝。",
    "literature": "“Today we escape, we escape.”\n“今天我们要逃走，我们要逃走。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "05",
    "title": "Let Down",
    "music": "词曲：Radiohead\n演奏：Radiohead",
    "meaning": "歌曲写交通、工作和日常重复中的失重。叙述者期待进化或超越，又意识到它可能只是化学与心理反应。",
    "literature": "“One day, I am gonna grow wings.”\n“总有一天，我会长出翅膀。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "06",
    "title": "Karma Police",
    "music": "词曲：Radiohead\n演奏：Radiohead",
    "meaning": "歌曲以“因果警察”的冷笑话搭建审判机制，既嘲讽掌权者，也暴露叙述者想借惩罚恢复秩序的心理。",
    "literature": "“Karma police, arrest this man.”\n“因果警察，逮捕这个人。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "07",
    "title": "Fitter Happier",
    "music": "词曲：Radiohead\n演奏：Radiohead",
    "meaning": "文本是一份健康、效率、情绪管理和消费生活的检查表。机械声音消除了人的语气，对应被标准化的人格。",
    "literature": "“Fitter, happier, more productive.”\n“更健康，更快乐，更高效。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "08",
    "title": "Electioneering",
    "music": "词曲：Radiohead\n演奏：Radiohead",
    "meaning": "歌名把政治竞选与行动主义放进同一套噪声里。叙述者拒绝消极，同时对口号政治保持不信任。",
    "literature": "“I will stop, I will stop at nothing.”\n“我会停下，我会不择手段。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "09",
    "title": "Climbing Up the Walls",
    "music": "词曲：Radiohead\n演奏：Radiohead",
    "meaning": "歌名把爬墙写成侵入动作，文本直指恐惧、暴力念头和精神崩溃的边缘。恐怖来自“有人在里面”。",
    "literature": "“Open up your skull, I'll be there.”\n“打开你的颅骨，我会在那里。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "10",
    "title": "No Surprises",
    "music": "词曲：Radiohead\n演奏：Radiohead",
    "meaning": "歌曲描绘没有惊喜的成年生活：工作、消费、药物与情绪抑制构成平静表面，叙述者以自我安抚的语气接受它。",
    "literature": "“A heart that's full up like a landfill.”\n“一颗像垃圾填埋场一样塞满的心。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "11",
    "title": "Lucky",
    "music": "词曲：Radiohead\n演奏：Radiohead",
    "meaning": "歌曲从灾难或危机中幸存下来，把“幸运”写成一种需要努力维持的状态；个人故事与公共广播并置。",
    "literature": "“It's gonna be a glorious day.”\n“这将是个辉煌的日子。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "12",
    "title": "The Tourist",
    "music": "词曲：Radiohead\n演奏：Radiohead",
    "meaning": "歌曲批评不停追赶的人，也提醒听者暂停。结尾把“游客”从观光者转为失去方向的现代主体，留下同理而非判决。",
    "literature": "“Hey man, slow down.”\n“嘿，朋友，慢一点。”",
    "transitionLabel": "",
    "transition": ""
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
