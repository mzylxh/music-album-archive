const TRACKS = [
  {
    number: "01",
    title: "Neighborhood #1 (Tunnels)",
    music: "风琴、钢琴与弦乐先呈示一个简洁动机，鼓和贝斯逐步加入，配器随段落推进不断加厚，最终形成多人齐唱。",
    meaning: "歌里的人想离开悲伤的家庭，和爱人在雪夜里寻找出口。它建立专辑的家庭、邻里与逃离主题。",
    transitionLabel: "01 → 02 / Tunnels → Laika",
    transition: "两首同属 Neighborhood，叙事从一对恋人的逃离扩展到家庭与外人的孤独。Tunnels 以钢琴、弦乐和逐步加厚的合奏收束，Laika 加入手风琴和更明亮的副歌；整体仍保持推进感，配器重心和叙事视角已经改变。"
  },
  {
    number: "02",
    title: "Neighborhood #2 (Laika)",
    music: "手风琴为编曲增加明亮色彩；主歌人声被压缩、贴近前景，副歌则打开动态与音域。",
    meaning: "歌曲借 Laika 的故事写家庭里的孤独、被遗弃感和向外逃离的冲动，也让 Neighborhood 的视角从一对恋人扩大到更大的群体。",
    transitionLabel: "02 → 03 / Laika → Une année sans lumière",
    transition: "Laika 的副歌把乐队推到齐唱，Une année sans lumière 随即撤掉大部分配器，只保留吉他、钢琴和较窄的人声空间。这个落差让 Neighborhood 编号暂时中断，也把专辑从室外群像带回昏暗的室内。"
  },
  {
    number: "03",
    title: "Une année sans lumière",
    music: "吉他、钢琴与人声保持窄动态，进行到中段时鼓点切入，节拍转为更快的舞曲化律动。",
    meaning: "歌名指向“没有光的一年”。它暂时离开 Neighborhood 的连续编号，让前半张专辑有一次速度和光线的变化。",
    transitionLabel: "03 → 04 / Une année sans lumière → Power Out",
    transition: "Une année sans lumière 中段之后的舞曲化律动，为 Power Out 的速度和节奏密度做了准备。下一首把鼓点、吉他和钟琴推到前景，主唱咬字变得密集，能量从克制的紧张转为公开的群体爆发。"
  },
  {
    number: "04",
    title: "Neighborhood #3 (Power Out)",
    music: "鼓点、吉他、钟琴与密集人声共同提高节奏密度，主唱咬字接近说唱式推进，副歌形成多人齐唱。",
    meaning: "停电既指现实中的断电，也指向情绪与公共秩序的失控。它是专辑第一次形成大规模的群体高潮。",
    transitionLabel: "04 → 05 / Power Out → 7 Kettles",
    transition: "Power Out 的齐唱和高密度节奏突然让位给 7 Kettles 的慢速、薄织体和前置人声。组曲在最大声处之后回到家庭尺度，前一首的紧张感被收束为室内式的安静。"
  },
  {
    number: "05",
    title: "Neighborhood #4 (7 Kettles)",
    music: "速度与动态同时回落，器乐退到背景，人声前置，整体织体明显变薄。",
    meaning: "水壶的日常声音把视角拉回家庭。",
    transitionLabel: "05 → 06 / 7 Kettles → Crown of Love",
    transition: "两者都从私人空间出发。7 Kettles 保持低调和稀疏，Crown of Love 用钢琴、弦乐和更完整的乐队编制逐步扩张；后者的舞曲段落再把安静的组曲尾声带向下一轮上升。"
  },
  {
    number: "06",
    title: "Crown of Love",
    music: "钢琴与弦乐构成渐进式编曲，Butler 的主唱在弱声与强声之间移动，后段切入舞曲化节拍和更明亮的配器。",
    meaning: "歌曲写爱、愧疚和依赖。它把情绪收到近景。",
    transitionLabel: "06 → 07 / Crown of Love → Wake Up",
    transition: "Crown of Love 后段的舞曲节拍与明亮配器形成一条上升通道，Wake Up 接住这股动势，用钢琴、鼓点和多层群体人声把私人情绪扩大到全场合唱。两首之间是音量、声部和叙事范围的同步放大。"
  },
  {
    number: "07",
    title: "Wake Up",
    music: "钢琴、鼓点与多层群体人声逐层进入，形成专辑中动态幅度最大、参与声部最多的副歌之一。",
    meaning: "歌里的人带着错误和失落继续往前，个人情绪变成全场合唱。它是专辑的情绪中心，也是最适合现场齐唱的曲目。",
    transitionLabel: "07 → 08 / Wake Up → Haïti",
    transition: "Wake Up 以多人齐唱和开阔副歌抵达全辑高点，Haïti 把主唱交给 Chassagne，改用气声、手风琴和细碎的合成器纹理。集体呼喊在这里转为家族记忆，音量下降，叙事空间从现场移向远方。"
  },
  {
    number: "08",
    title: "Haïti",
    music: "Chassagne 使用气声比例较高的主唱，编曲由手风琴、合成器音垫、细碎音效与装饰性旋律线构成。",
    meaning: "歌曲写家族离开海地后的记忆与离散经验。它把专辑从蒙特利尔的邻里故事拉向另一个国家。",
    transitionLabel: "08 → 09 / Haïti → Rebellion (Lies)",
    transition: "Haïti 末尾的紧张音垫和细碎旋律需要一个更直接的出口，Rebellion (Lies) 用吉他、贝斯、鼓和齐唱式副歌接住它，形成接近无缝的过渡。乡愁因此转成向前的行动感，两首的连接点在节拍的方向性和主唱位置的切换。"
  },
  {
    number: "09",
    title: "Rebellion (Lies)",
    music: "吉他、贝斯与鼓构成主干，主唱位于前景，弦乐与铜管在后段加入，副歌具有齐唱式的号召感。",
    meaning: "歌曲写死亡、谎言和继续生活的意志。",
    transitionLabel: "09 → 10 / Rebellion (Lies) → In the Backseat",
    transition: "Rebellion (Lies) 的强拍推进和集体号召在 In the Backseat 处全部退下，只剩原声吉他、钢琴和靠前的人声。最后一首把外部的集体能量收回车内与后座，以动态收束结束专辑，留下未完全消散的情绪。"
  },
  {
    number: "10",
    title: "In the Backseat",
    music: "原声吉他、钢琴与簧风琴构成主要伴奏，动态收束，Chassagne 的主唱保持在前景。",
    meaning: "歌曲写成长、开车和无法挽回的离开。情绪停在还没有完全放下的状态里。",
    transitionLabel: null,
    transition: null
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
           <p class="track-transition__label">衔接 ${track.transitionLabel}</p>
           <p>${track.transition}</p>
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
          <p>${track.music}</p>
        </div>
        <div>
          <p class="track-copy__label">表达</p>
          <p>${track.meaning}</p>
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

buildRatingFields();
renderTracks();
resetRating(false);
initializeNavigationHighlight();
