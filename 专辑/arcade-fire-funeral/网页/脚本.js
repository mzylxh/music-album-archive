const TRACKS = [
  {
    "number": "01",
    "title": "Neighborhood #1 (Tunnels)",
    "music": "词曲：Arcade Fire\n制作：Arcade Fire\n演奏：Arcade Fire",
    "meaning": "歌里的人想离开悲伤的家庭，和爱人在雪夜里寻找出口。它建立专辑的家庭、邻里与逃离主题。",
    "literature": "“I'll dig a tunnel from my window to yours.”\n“我会挖一条隧道，从我的窗通向你那里。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "02",
    "title": "Neighborhood #2 (Laika)",
    "music": "词曲：Arcade Fire\n制作：Arcade Fire\n演奏：Arcade Fire",
    "meaning": "歌曲借 Laika 的故事写家庭里的孤独、被遗弃感和向外逃离的冲动，也让 Neighborhood 的视角从一对恋人扩大到更大的群体。",
    "literature": "“Our mother should've just named you Laika.”\n“我们的母亲真该直接给你取名莱卡。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "03",
    "title": "Une année sans lumière",
    "music": "词曲：Arcade Fire\n制作：Arcade Fire\n演奏：Arcade Fire",
    "meaning": "歌名指向“没有光的一年”。它暂时离开 Neighborhood 的连续编号，让前半张专辑有一次速度和光线的变化。",
    "literature": "“If you see a shadow”\n“如果你看见一道影子”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "04",
    "title": "Neighborhood #3 (Power Out)",
    "music": "词曲：Arcade Fire\n制作：Arcade Fire\n演奏：Arcade Fire",
    "meaning": "停电既指现实中的断电，也指向情绪与公共秩序的失控。它是专辑第一次形成大规模的群体高潮。",
    "literature": "“The power's out in the heart of man.”\n“人心里的电也断了。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "05",
    "title": "Neighborhood #4 (7 Kettles)",
    "music": "词曲：Arcade Fire\n制作：Arcade Fire\n演奏：Arcade Fire",
    "meaning": "水壶的日常声音把视角拉回家庭。",
    "literature": "“They say a watched pot won't ever boil.”\n“人们说，盯着看的水壶永远烧不开。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "06",
    "title": "Crown of Love",
    "music": "词曲：Arcade Fire\n制作：Arcade Fire\n演奏：Arcade Fire",
    "meaning": "歌曲写爱、愧疚和依赖。它把情绪收到近景。",
    "literature": "“flowers growin' on the grave of our old love.”\n“花从我们旧爱的坟上长出来。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "07",
    "title": "Wake Up",
    "music": "词曲：Arcade Fire\n制作：Arcade Fire\n演奏：Arcade Fire",
    "meaning": "歌里的人带着错误和失落继续往前，个人情绪变成全场合唱。它是专辑的情绪中心，也是最适合现场齐唱的曲目。",
    "literature": "“Hold your mistake up.”\n“把你的错误举起来。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "08",
    "title": "Haïti",
    "music": "词曲：Arcade Fire\n制作：Arcade Fire\n演奏：Arcade Fire",
    "meaning": "歌曲写家族离开海地后的记忆与离散经验。它把专辑从蒙特利尔的邻里故事拉向另一个国家。",
    "literature": "“Wounded mother I'll never see.”\n“我再也见不到受伤的母亲。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "09",
    "title": "Rebellion (Lies)",
    "music": "词曲：Arcade Fire\n制作：Arcade Fire\n演奏：Arcade Fire",
    "meaning": "歌曲写死亡、谎言和继续生活的意志。",
    "literature": "“Sleeping is giving in.”\n“睡着就是投降。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "10",
    "title": "In the Backseat",
    "music": "词曲：Arcade Fire\n制作：Arcade Fire\n演奏：Arcade Fire",
    "meaning": "歌曲写成长、开车和无法挽回的离开。情绪停在还没有完全放下的状态里。",
    "literature": "“I don't have to drive, I don't have to speak.”\n“我不必开车，也不必开口。”",
    "transitionLabel": "",
    "transition": ""
  }
];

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

// 用户提供作者评分后，将 configured 改为 true，并填写八项分值与可选总评。
const INITIAL_EVALUATION = {
  configured: false,
  scores: {
    replayDesire: null,
    emotionalImpact: null,
    durability: null,
    albumCohesion: null,
    memorability: null,
    novelty: null,
    situationalCompanionship: null,
    afterglow: null
  },
  summary: ""
};

const userEvaluation = {
  scores: {
    replayDesire: null,
    emotionalImpact: null,
    durability: null,
    albumCohesion: null,
    memorability: null,
    novelty: null,
    situationalCompanionship: null,
    afterglow: null
  }
};

const trackList = document.getElementById("track-list");
const trackPanels = document.getElementById("track-panels");
let selectedTrackIndex = 6;


function formatTrackText(value) {
  return String(value)
    .replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character])
    .replace(/\n/g, "<br>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
}

function renderTracks() {
  const fragmentRail = document.createDocumentFragment();
  const fragmentPanels = document.createDocumentFragment();

  TRACKS.forEach((track, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "track-tab";
    button.id = `track-tab-${track.number}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", "false");
    button.setAttribute("aria-controls", `track-panel-${track.number}`);
    button.tabIndex = -1;
    button.innerHTML = `<span class="track-tab__number">${track.number}</span><span class="track-tab__title">${track.title}</span>`;
    button.addEventListener("click", () => selectTrack(index, true));
    fragmentRail.appendChild(button);

    const panel = document.createElement("article");
    panel.className = "track-panel";
    panel.id = `track-panel-${track.number}`;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", `track-tab-${track.number}`);
    panel.tabIndex = 0;
    panel.hidden = true;

    const transitionHTML = track.transition
      ? `<div class="track-transition">
           <p class="track-copy__label track-transition__label">衔接 ${track.transitionLabel}</p>
           <p>${formatTrackText(track.transition)}</p>
         </div>`
      : "";

    panel.innerHTML = `
      <header class="track-panel__header">
        <p class="track-panel__number">${track.number}</p>
        <h3>${track.title}</h3>
      </header>
      <div class="track-copy">
        <div>
          <p class="track-copy__label">元素</p>
          <p>${formatTrackText(track.music)}</p>
        </div>
        <div>
          <p class="track-copy__label">表达</p>
          <p>${formatTrackText(track.meaning)}</p>
        </div>
        <div>
          <p class="track-copy__label">文学</p>
          <p>${formatTrackText(track.literature)}</p>
        </div>
      </div>
      ${transitionHTML}
    `;

    fragmentPanels.appendChild(panel);
  });

  trackList.replaceChildren(fragmentRail);
  trackPanels.replaceChildren(fragmentPanels);
  selectTrack(selectedTrackIndex, false);
}

function selectTrack(index, moveFocus) {
  const tabs = Array.from(trackList.querySelectorAll('[role="tab"]'));
  const panels = Array.from(trackPanels.querySelectorAll('[role="tabpanel"]'));
  selectedTrackIndex = Math.max(0, Math.min(index, tabs.length - 1));

  tabs.forEach((tab, tabIndex) => {
    const selected = tabIndex === selectedTrackIndex;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });

  panels.forEach((panel, panelIndex) => {
    panel.hidden = panelIndex !== selectedTrackIndex;
  });

  if (moveFocus) {
    tabs[selectedTrackIndex].focus();
  }
}

trackList.addEventListener("keydown", (event) => {
  const tabs = Array.from(trackList.querySelectorAll('[role="tab"]'));
  const currentIndex = tabs.indexOf(document.activeElement);
  if (currentIndex < 0) return;

  let nextIndex = currentIndex;
  if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
  if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
  if (event.key === "Home") nextIndex = 0;
  if (event.key === "End") nextIndex = tabs.length - 1;

  if (nextIndex !== currentIndex || event.key === "Home" || event.key === "End") {
    event.preventDefault();
    selectTrack(nextIndex, true);
  }
});

const ratingForm = document.getElementById("rating-form");
const ratingFields = document.getElementById("rating-fields");
const ratingStatus = document.getElementById("rating-status");
const ratingConfigNote = document.getElementById("rating-config-note");
const revealButton = document.getElementById("reveal-button");
const resetButton = document.getElementById("reset-button");
const sealedCard = document.getElementById("sealed-card");
const sealedCopy = document.getElementById("sealed-copy");
const comparison = document.getElementById("comparison");
const comparisonSummary = document.getElementById("comparison-summary");
const comparisonTable = document.getElementById("comparison-table");
const comparisonNote = document.getElementById("comparison-note");
const comparisonTitle = document.getElementById("comparison-title");

function buildRatingFields() {
  const fragment = document.createDocumentFragment();

  DIMENSIONS.forEach((dimension) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "rating-row";
    fieldset.dataset.dimension = dimension.key;

    const legend = document.createElement("legend");
    legend.className = "sr-only";
    legend.textContent = dimension.label;

    const visibleLabel = document.createElement("span");
    visibleLabel.className = "rating-row__label";
    visibleLabel.textContent = dimension.label;

    const stars = document.createElement("div");
    stars.className = "star-rating";
    stars.setAttribute("role", "group");
    stars.setAttribute("aria-label", `${dimension.label}评分`);

    for (let value = 1; value <= 5; value += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "star-button";
      button.dataset.value = String(value);
      button.setAttribute("aria-label", `${dimension.label} ${value} 星`);
      button.setAttribute("aria-pressed", "false");
      button.textContent = "★";
      button.addEventListener("click", () => setRating(dimension.key, value));
      stars.appendChild(button);
    }

    const output = document.createElement("output");
    output.className = "rating-value";
    output.dataset.outputFor = dimension.key;
    output.textContent = "未评分";

    fieldset.append(legend, visibleLabel, stars, output);
    fragment.appendChild(fieldset);
  });

  ratingFields.replaceChildren(fragment);
}

function setRating(key, value) {
  userEvaluation.scores[key] = value;
  const row = ratingFields.querySelector(`[data-dimension="${key}"]`);
  const output = row.querySelector(".rating-value");

  row.querySelectorAll(".star-button").forEach((button) => {
    const buttonValue = Number(button.dataset.value);
    button.classList.toggle("is-filled", buttonValue <= value);
    button.setAttribute("aria-pressed", String(buttonValue === value));
  });

  output.textContent = `${value} / 5`;
  updateCompletion();
}

function completedCount() {
  return DIMENSIONS.filter((dimension) => userEvaluation.scores[dimension.key] !== null).length;
}

function isComplete() {
  return completedCount() === 8;
}

function updateCompletion() {
  const count = completedCount();
  ratingStatus.textContent = `已填写 ${count} / 8 项`;

  if (!isComplete()) {
    const remaining = 8 - count;
    ratingConfigNote.textContent = `还需完成 ${remaining} 项。`;
    revealButton.disabled = true;
    return;
  }

  if (!INITIAL_EVALUATION.configured) {
    ratingConfigNote.textContent = "本次评分已完成；作者评分数据待录入，揭示按钮暂不可用。";
    revealButton.disabled = true;
    return;
  }

  ratingConfigNote.textContent = "评分完整，可以揭示作者评分。";
  revealButton.disabled = false;
}

function average(scores) {
  const values = DIMENSIONS.map((dimension) => Number(scores[dimension.key]));
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function deltaLabel(delta) {
  if (delta === 0) return "0";
  return delta > 0 ? `+${delta}` : String(delta);
}

function revealEvaluation() {
  if (!isComplete() || !INITIAL_EVALUATION.configured) return;

  const userAverage = average(userEvaluation.scores);
  const initialAverage = average(INITIAL_EVALUATION.scores);
  const averageDelta = userAverage - initialAverage;
  comparisonSummary.innerHTML = `
    <div class="score-summary">
      <div><span>本次评分</span><strong>${userAverage.toFixed(1)}<small> / 5</small></strong></div>
      <div><span>作者评分</span><strong>${initialAverage.toFixed(1)}<small> / 5</small></strong></div>
      <div><span>平均分差</span><strong>${deltaLabel(Number(averageDelta.toFixed(1)))}</strong></div>
    </div>
  `;

  const rows = DIMENSIONS.map((dimension) => {
    const current = Number(userEvaluation.scores[dimension.key]);
    const initial = Number(INITIAL_EVALUATION.scores[dimension.key]);
    return `
      <tr>
        <th scope="row">${dimension.label}</th>
        <td>${current} / 5</td>
        <td>${initial} / 5</td>
        <td>${deltaLabel(current - initial)}</td>
      </tr>
    `;
  }).join("");

  comparisonTable.innerHTML = `
    <div class="comparison-table-wrap">
      <table class="comparison-table">
        <caption class="sr-only">本次评分与作者评分对比</caption>
        <thead>
          <tr><th scope="col">维度</th><th scope="col">本次评分</th><th scope="col">作者评分</th><th scope="col">差值</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;

  comparisonNote.textContent = INITIAL_EVALUATION.summary || "作者评分已解封。";
  sealedCard.classList.add("is-open");
  sealedCopy.textContent = "作者评分已解封。";
  comparison.hidden = false;
  comparisonTitle.tabIndex = -1;
  comparisonTitle.focus({ preventScroll: true });
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  comparison.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

function resetRating(announce) {
  ratingForm.reset();
  DIMENSIONS.forEach((dimension) => {
    userEvaluation.scores[dimension.key] = null;
    const row = ratingFields.querySelector(`[data-dimension="${dimension.key}"]`);
    if (!row) return;
    row.querySelectorAll(".star-button").forEach((button) => {
      button.classList.remove("is-filled");
      button.setAttribute("aria-pressed", "false");
    });
    row.querySelector(".rating-value").textContent = "未评分";
  });

  comparison.hidden = true;
  comparisonSummary.replaceChildren();
  comparisonTable.replaceChildren();
  comparisonNote.textContent = "";
  sealedCard.classList.remove("is-open");
  sealedCopy.textContent = "完成本次评分后解封。";
  updateCompletion();
  if (announce) {
    ratingStatus.textContent = "评分已重置，已填写 0 / 8 项";
  }
}

ratingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  revealEvaluation();
});

resetButton.addEventListener("click", () => resetRating(true));

window.addEventListener("pageshow", () => {
  resetRating(false);
});

function initializeNavigationHighlight() {
  if (!("IntersectionObserver" in window)) return;

  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.removeAttribute("aria-current"));
      const current = navLinks.find((link) => link.getAttribute("href") === `#${entry.target.id}`);
      if (current) current.setAttribute("aria-current", "location");
    });
  }, { rootMargin: "-25% 0px -62% 0px", threshold: 0 });

  sections.forEach((section) => observer.observe(section));
}

function initializeListenerInteractionFrame() {
  const frame = document.getElementById("listener-interaction-frame");
  if (!frame) return;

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

  frame.addEventListener("load", () => {
    frame.contentWindow?.postMessage({ type: "listener-interaction-height-request" }, "*");
  });
}

buildRatingFields();
renderTracks();
resetRating(false);
initializeNavigationHighlight();
initializeListenerInteractionFrame();
