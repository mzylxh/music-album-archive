const TRACKS = [
  {
    "number": "01",
    "title": "Death with Dignity",
    "music": "词曲：Sufjan Stevens\n制作：Sufjan Stevens、Thomas Bartlett\n主唱、演奏：Sufjan Stevens",
    "meaning": "标题借用了临终自主议题的术语，歌词把丧亲后的失语写成一种需要侧耳倾听的沉默。说话者从不知从哪里开始，走到对母亲说出原谅；祝福与允许离开同时存在，因为每一条路都通向终点。",
    "literature": "“Spirit of my silence I can hear you, but I’m afraid to be near you.”\n“沉默之灵，我能听见你，却害怕靠近你。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "02",
    "title": "Should Have Known Better",
    "music": "词曲：Sufjan Stevens\n制作：Sufjan Stevens、Thomas Bartlett\n主唱、演奏：Sufjan Stevens\n钢琴：Thomas Bartlett\n和声：Laura Veirs",
    "meaning": "Stevens 回忆约三四岁时被母亲留在录像带店；母亲离去、父亲酗酒与自己的成瘾和麻木在歌中彼此缠绕。视角转向哥哥刚出生的女儿，他在下一代脸上再次看见母亲，悲痛第一次被真实的光亮点燃。",
    "literature": "“The beauty that she brings, illumination.”\n“她带来的美，就是光。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "03",
    "title": "All of Me Wants All of You",
    "music": "词曲：Sufjan Stevens\n制作：Sufjan Stevens、Thomas Bartlett\n主唱、演奏：Sufjan Stevens",
    "meaning": "歌中的亲密关系充满错位：对方查看手机，身体靠近而精神抽离；说话者在 Spencer's Butte 追逐一道空轮廓。绝对化的欲望宣言与“看轻你”的反转相邻，爱无法保证相互理解或尊重。",
    "literature": "“All of me wants all of you”\n“我的全部渴望你的全部。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "04",
    "title": "Drawn to the Blood",
    "music": "词曲：Sufjan Stevens\n制作：Sufjan Stevens、Thomas Bartlett\n主唱、演奏：Sufjan Stevens",
    "meaning": "血液在此同时指向疾病、亲缘、献祭与无法抗拒的吸引。歌里依次浮现独翼鸽子、以利亚与参孙故事中的大利拉，追问苦难究竟从哪里来；贯穿全曲的追问使哀伤成为一桩始终无法结案的质询。",
    "literature": "“How did this happen?”\n“这是怎么发生的？”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "05",
    "title": "Eugene",
    "music": "词曲：Sufjan Stevens\n制作：Sufjan Stevens、Thomas Bartlett\n主唱、演奏：Sufjan Stevens",
    "meaning": "童年舔过的柠檬酸奶、扯住母亲衣角、游泳教练把他叫作“Subaru”，这些细节与病房仪器、母亲病床并置。说话者承认最好的时光已经过去，如今借酒逃避，却仍说出只想靠近她。",
    "literature": "“Hysterical light from Eugene”\n“来自 Eugene 的狂乱之光。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "06",
    "title": "Fourth of July",
    "music": "词曲：Sufjan Stevens\n制作：Sufjan Stevens、Thomas Bartlett\n主唱、演奏：Sufjan Stevens",
    "meaning": "歌是一段与临终母亲的对话。他问能否把她从死亡中唤醒，也问自己怎样才能把她的生命真正活完；Tillamook 大火、医院询问是否火化遗体等现实细节，与 July Fourth 的烟火、飞鸟和光的比喻交错。爱意推到极盛，死亡事实也清晰在场。",
    "literature": "“We’re all gonna die.”\n“我们终将死去。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "07",
    "title": "The Only Thing",
    "music": "词曲：Sufjan Stevens\n制作：Sufjan Stevens、Thomas Bartlett\n主唱、演奏：Sufjan Stevens",
    "meaning": "开篇罗列车祸、自伤等侵入性的自毁想象，也写出“我是否在意自己活下来”的麻木。转折来自对逝者的责任：把母亲从悲伤中救出的愿望，成为他继续活下去的唯一理由；目之所及、心之所感，最后都回到她身上。",
    "literature": "“I wonder did you love me at all”\n“我想知道，你到底有没有爱过我。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "08",
    "title": "Carrie & Lowell",
    "music": "词曲：Sufjan Stevens\n制作：Sufjan Stevens、Thomas Bartlett\n主唱、演奏：Sufjan Stevens",
    "meaning": "歌名直呼母亲与继父。Pear 树下、木廊桥、Cottage Grove 与 Oregon 的光景，和“Dido's lament”“Erebus”“Thorazine”等古典、神话及病院词汇交错；约五年的婚姻被压成洪水之后短暂冒出的希望，温暖回忆同时带着药物、牢笼与“像死马”的疲惫。",
    "literature": "“Carrie, come home.”\n“Carrie，回家吧。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "09",
    "title": "John My Beloved",
    "music": "词曲：Sufjan Stevens\n制作：Sufjan Stevens、Thomas Bartlett\n主唱、演奏：Sufjan Stevens",
    "meaning": "说话者在酒吧、薯条、蓝眼睛与神圣呼告之间切换，把爱人的脸读成诗、化石与不可解的经文。他承认自己的心孤独而贪求，也承认这份爱大到世界与头脑都容纳不下；“Beloved of John”、Icarus 与耶稣让亲密关系同时带上门徒、飞向太阳与祈祷的影子。",
    "literature": "“I love you more than the world can contain / In its lonely and ramshackle head.”\n“我爱你，超过这孤独而破败的世界所能容纳。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "10",
    "title": "No Shade in the Shadow of the Cross",
    "music": "词曲：Sufjan Stevens\n制作：Sufjan Stevens、Thomas Bartlett\n主唱、演奏：Sufjan Stevens",
    "meaning": "首支单曲把丧亲后的复发、追逐麻醉般的沉溺与宗教幻灭放进同一具身体：在 The Dalles 的山谷迷失，自称吸血鬼与刺客，对十字架上的死亡发出呼求，却得不到安慰。不加修饰的自白因此成为专辑最诚实的瞬间。",
    "literature": "“It’s only the shadow of a cross”\n“那不过是十字架的阴影。”",
    "transitionLabel": "",
    "transition": ""
  },
  {
    "number": "11",
    "title": "Blue Bucket of Gold",
    "music": "词曲：Sufjan Stevens\n制作：Sufjan Stevens、Thomas Bartlett\n主唱、演奏：Sufjan Stevens",
    "meaning": "说话者向一个称作“Friend”的对象请求回应：举起右手，承诺需要我；或者举起红旗，拒绝我。他不断回到“My blue bucket of gold”，在神话、寓言与闪电般的启示里寻找值得赞美的事物。尾奏把控制权交给声音，让执念在重复中耗尽、升华。",
    "literature": "“Friend why don't you love me”\n“朋友，你为什么不爱我？”",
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
