const TRACKS = [
  {
    "number": "01",
    "title": "TOKYO DREAM",
    "music": "作曲、编曲、钢琴：JINBAO（据专辑简介与作者公开自述）\n制作人、录音、混音、母带：未公开署名",
    "meaning": "全曲为纯钢琴器乐，也是整张专辑的开场。开头由零散音型与停顿建立距离，中段让音符连成持续推进的织体，末段再收回疏落短句，并以约四秒多的静音结束，形成清晰的“疏—密—疏”弧线。曲名可译作“东京之梦”，声音从分散片段逐渐聚成完整梦境，像由城市零碎印象步入一场更深的梦。",
    "literature": "器乐曲，无歌词。",
    "transitionLabel": "01 → 结束",
    "transition": "作为全辑开篇，曲末长停顿之后的留白自然引向《東京タワー》的稀疏开头，并先立起“疏—密—疏”的专辑语汇。"
  },
  {
    "number": "02",
    "title": "東京タワー",
    "music": "作曲、编曲、钢琴：JINBAO（据专辑简介与作者公开自述）\n制作人、录音、混音、母带：未公开署名",
    "meaning": "全曲为纯钢琴器乐。开头二十余秒以多次停顿拉开距离，中段连续展开，尾段重新变疏，最终留下约四秒半静音。它是全辑综合响度最低的一首，峰值也保持克制，东京塔的地标形象因此显得沉静而有距离：由远及近，随后退回远景。",
    "literature": "器乐曲，无歌词。",
    "transitionLabel": "02 → 结束",
    "transition": "延续《TOKYO DREAM》的疏密结构，整体更轻、更静；随后短小明亮的《虹》在篇幅与听感上形成对比。"
  },
  {
    "number": "03",
    "title": "虹",
    "music": "作曲、编曲、钢琴：JINBAO（据专辑简介与作者公开自述）\n制作人、录音、混音、母带：未公开署名",
    "meaning": "全曲为纯钢琴器乐，是全辑最短的一首。开头约三十五秒由停顿分隔的短句组成，随后进入较连续的明亮中段，结尾迅速收束并留下约两秒多静音。“虹”可译作“彩虹”，短句聚成持续音响又快速消散，像彩虹从断续光点中汇拢后转瞬退去。",
    "literature": "器乐曲，无歌词。",
    "transitionLabel": "03 → 结束",
    "transition": "夹在地标曲与街景曲之间，是全辑最紧凑的一首；它压缩了前两首较长的稀疏起势，并把连续密度带向《東京の街》。"
  },
  {
    "number": "04",
    "title": "東京の街",
    "music": "作曲、编曲、钢琴：JINBAO（据专辑简介与作者公开自述）\n制作人、录音、混音、母带：未公开署名",
    "meaning": "全曲为纯钢琴器乐。开头较轻且短句相连，中前段持续铺陈成较饱满的峰值，后段逐步收窄，末尾留约三秒半静音，整体呈“起步—展开—渐隐”的连续曲线。“東京の街”意为“东京的街道”，这段曲线可听作穿过街区的长镜头：街面由繁密逐渐走向空旷，最后停在人群散去后的余韵里，呼应作者对繁华背后矛盾与孤寂的观察。",
    "literature": "器乐曲，无歌词。",
    "transitionLabel": "04 → 结束",
    "transition": "结束前四首偏概括的城市意象；随后《日暮里》《自由が丘》转入具体地名，成为“街景”通往“街区记忆”的节点。"
  },
  {
    "number": "05",
    "title": "日暮里",
    "music": "作曲、编曲、钢琴：JINBAO（据专辑简介与作者公开自述）\n制作人、录音、混音、母带：未公开署名",
    "meaning": "全曲为纯钢琴器乐。开头由多段短句与停顿交替，中段长时间连续展开，末段重新疏落并留约两秒多静音，整体像暮色中一段被拉长的归途。“日暮里”既是东京地名，也让人自然联想到日暮时分；标题的双重指向为旋律留下个人记忆的入口。平台听众常把它与放学或备考时的陪伴、暮色中的归属感相连，作品由此成为许多人日常经验的一部分。",
    "literature": "器乐曲，无歌词。",
    "transitionLabel": "05 → 结束",
    "transition": "它把专辑从城市全景带进可反复到访的街区，高密度中段成为情感中心；《自由が丘》继续地名系列，以更均匀的织体形成反差。"
  },
  {
    "number": "06",
    "title": "自由が丘",
    "music": "作曲、编曲、钢琴：JINBAO（据专辑简介与作者公开自述）\n制作人、录音、混音、母带：未公开署名",
    "meaning": "全曲为纯钢琴器乐，几乎连续到底，只有两处极短停顿，是全辑动态变化最平稳的一首。均匀而不断的推进带来步行与循环前行的感觉，使它成为街区记忆的稳定轴心；听众反馈常联想到童年回忆与青春怀念。“自由が丘”是东京地名，平稳织体让这个地名像被反复走过的街角，记忆在匀速中慢慢显影。",
    "literature": "器乐曲，无歌词。",
    "transitionLabel": "06 → 结束",
    "transition": "接过《日暮里》的起伏后，几乎不停顿的推进形成全辑最平稳的动态平面，也为《青木ヶ原樹海》的剧烈动态对比蓄势。"
  },
  {
    "number": "07",
    "title": "青木ヶ原樹海",
    "music": "作曲、编曲、钢琴：JINBAO（据专辑简介与作者公开自述）\n制作人、录音、混音、母带：未公开署名",
    "meaning": "全曲为纯钢琴器乐，也是全辑最长、动态跨度最宽的一首。开头与结尾都有大量长停顿，中间夹着长段连续推进，峰值克制，使紧张感主要聚在中部，无需借高响度释放。“青木ヶ原樹海”指富士山麓的青木原树海，它在《自由が丘》之后突然拉长篇幅、放大疏密反差，构成一次远离市区的幽暗悬置；听众评论中的“恐怖”“不对劲”和森林精灵联想，多由这种留白与压迫感触发。",
    "literature": "器乐曲，无歌词。",
    "transitionLabel": "07 → 结束",
    "transition": "以最长时长、最大动态与最克制峰值，和《自由が丘》的平稳形成全辑最大反差；它把城市漫游推到最阴郁的端点，随后交由《おやすみ,東京》收回夜间告别。"
  },
  {
    "number": "08",
    "title": "おやすみ,東京",
    "music": "作曲、编曲、钢琴：JINBAO（据专辑简介与作者公开自述）\n制作人、录音、混音、母带：未公开署名",
    "meaning": "全曲为纯钢琴器乐。短句成组出现，组间留白明显，后段逐渐稀疏，最终留下近四秒静音，把夜晚的空间感慢慢拉开。“おやすみ,東京”意为“晚安，东京”，它承接《青木ヶ原樹海》的紧张，把专辑收束到夜间告别与安抚；平台听众常提到安睡、温暖被窝与温柔相待，终曲因而兼具标题中的告别意味与许多人的夜间陪伴。",
    "literature": "器乐曲，无歌词。",
    "transitionLabel": "08 → 结束",
    "transition": "作为标准版终曲，它以分句和留白收束《青木ヶ原樹海》的紧张，也复现开篇《TOKYO DREAM》的稀疏短句，使专辑首尾在织体上呼应。"
  }
];
const AUTHOR_EVALUATION = {
  "configured": true,
  "scores": {
    "replayDesire": 3,
    "emotionalImpact": 3,
    "durability": 4,
    "albumCohesion": 2,
    "memorability": 2,
    "novelty": 2,
    "situationalCompanionship": 5,
    "afterglow": 2
  },
  "summary": ""
};
const TRACK_GROUPS = [{"label": "曲目 · 01—08", "start": 0, "end": 8}];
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
