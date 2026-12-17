const TRACKS = [
  {
    "number": "01",
    "title": "Speak to Me",
    "music": "渐入的合成心跳、循环音效、Peter Watts 的笑声、讲话采样与 Clare Torry 的人声碎片叠成开场拼贴；[Billboard 的逐曲回顾](https://www.billboard.com/music/music-news/pink-floyd-the-dark-side-of-the-moon-at-40-classic-track-by-track-review-1552399/)记该曲单独署名 Nick Mason。",
    "meaning": "以碎片化声音模拟意识初醒与精神失衡，把“疯狂”设为全专的入口。",
    "literature": "开场采样可辨出“I've always been mad”一类自白；疯狂主题由说话碎片先行提出，随后才进入正式歌词。",
    "transitionLabel": "01 → 02",
    "transition": "心跳动机在终曲 Eclipse 末尾返回，形成首尾闭环；Breathe 从这片声音拼贴中绽放出来。"
  },
  {
    "number": "02",
    "title": "Breathe (In the Air)",
    "music": "Gilmour 主唱、Waters 旋律化贝斯、Mason 轻巧打击、回声吉他、电钢琴、双轨和声与踏板钢棒吉他铺开；[Pitchfork](https://pitchfork.com/reviews/albums/pink-floyd-the-dark-side-of-the-moon/)特别点出 Fender 1000 双颈踏板钢棒吉他、开放 G 定弦与 Stratocaster 上的 Uni-Vibe 颤音。",
    "meaning": "从出生、呼吸、劳作写到过早死亡；“Breathe”既像分娩时的指令，也像冥想或惊恐发作时的自我安抚，温柔音响与不安主题并置。",
    "literature": "短句“For long you live and high you fly”把人生写成飞行与坠落并存的短暂弧线。",
    "transitionLabel": "02 → 03",
    "transition": "接续 Speak to Me 的人声碎片；Breathe 的第三段歌词在 Time 结尾以约一分钟的再现段返回，把生与死、年轻与衰老接在一起。"
  },
  {
    "number": "03",
    "title": "On the Run",
    "music": "脉冲合成器、循环音效、失真效果、节拍器式鼓点、太空感电子音与磁带噪声层层推进，中段以飞机坠毁般声响达到顶点；Pitchfork 补充 EMS Synthi-A 八步音序器与机场航站楼广播。",
    "meaning": "模拟巡演途中的旅行恐慌、现代交通的眩晕与异化劳动循环。",
    "literature": "纯器乐，无歌词；“On the Run”题名与机场广播、引擎与坠机声响共同构成一则无字的逃亡叙事。",
    "transitionLabel": "03 → 04",
    "transition": "接在 Breathe 之后，把生命旅程推入失控速度；结尾的坠机声无缝切入 Time 的闹钟与钟声。"
  },
  {
    "number": "04",
    "title": "Time",
    "music": "闹钟与钟声开场（原为 Parsons 录制的四声道测试素材）、rototom、沉重和弦、Mason 鼓组、Gilmour 蓝调化吉他及灵魂乐式桥段；Billboard 称四位核心成员共同参与。",
    "meaning": "写时间流逝、青春浪费、成年后的焦虑与死亡迫近；Pitchfork 以“杀时间、省时间、花时间，直到突然用完”概括歌词的时间经济。",
    "literature": "“Hanging on in quiet desperation is the English way”把日常忍耐写成民族性格与存在困境。",
    "transitionLabel": "04 → 05",
    "transition": "由 On the Run 的坠机噪声接入；末尾转入 Breathe 再现段，为 Side A 后半的死亡主题预留回声。"
  },
  {
    "number": "05",
    "title": "The Great Gig in the Sky",
    "music": "Richard Wright 的钢琴和弦循环构成骨架，早期器乐版本有 Gilmour 的踏板钢棒吉他；Clare Torry 的无词即兴人声成为主旋律。",
    "meaning": "直面死亡与宗教情感。早期工作标题包括“The Mortality Sequence”与“Religious Theme”，Billboard 记早期现场版曾使用读经录音；Torry 以“出生与死亡”为想象完成演唱。",
    "literature": "全曲无正式歌词，文学性集中在“The Great Gig in the Sky”的死亡与来世隐喻、早期标题的宗教指向，以及无词人声承担的哀悼功能。",
    "transitionLabel": "05 → 06",
    "transition": "作为 Side A 终曲，Pitchfork 认为它兼具过渡点与向天空上升的叙事作用；翻面后接 Money 的收银机声，死亡哀歌与商业噪音形成尖锐反差，也成为 Pitchfork 所称全专少见的黑色幽默时刻。"
  },
  {
    "number": "06",
    "title": "Money",
    "music": "收银机与硬币循环拼贴、Waters 行进感布鲁斯贝斯、Gilmour 主唱与多段吉他独奏、Dick Parry 次中音萨克斯；开头为奇数拍，后转 4/4。Billboard 记 7/8，Pitchfork 与 [Rolling Stone](https://www.rollingstone.com/music/music-lists/best-albums-of-all-time-1062063/pink-floyd-the-dark-side-of-the-moon-3-1063178)记 7/4，母稿并列保留两种记谱。",
    "meaning": "讽刺贪婪、资本主义与金钱拜物教；Billboard 称其歌词以戏谑口吻评论贪婪与资本主义，Pitchfork 把它视为带讽刺歌词的布鲁斯。",
    "literature": "短句“Money, it's a crime”以第一人称反讽直接亮出歌曲的金钱伦理命题。",
    "transitionLabel": "06 → 07",
    "transition": "作为 Side B 开篇，它从 The Great Gig in the Sky 的死亡哀歌切到商业声景，完成全专最明显的翻面转折；“Money”也是专辑唯一进入 Billboard Hot 100 的歌曲，最高第13名。"
  },
  {
    "number": "07",
    "title": "Us and Them",
    "music": "全专最长曲（7:52）；Wright 的调式和声、舒缓长句与灵魂乐和声组构成主体，Pitchfork 确认伴唱组含 Doris Troy。原型是 Wright 为《Zabriskie Point》写的器乐，被 Antonioni 以“太悲伤”退回。",
    "meaning": "聚焦战争、民权、“我们／他们”的阵营抽象化与旁观者冷漠；Waters 父亲在 Anzio 阵亡的经历影响反战主题，第三段写路过流浪者却因“另有心事”而无动于衷。",
    "literature": "短句“I've got other things on my mind”把宏大道德问题压回一句日常托词，旁人受难被轻轻推开，冷漠因此更具体。",
    "transitionLabel": "07 → 08",
    "transition": "紧接 Money，把商业讽刺推向战争与群体隔阂；Pitchfork 称其为全专最佳歌曲，认为 Wright 的和声与和声组撑起后半段最宽阔的情感场。"
  },
  {
    "number": "08",
    "title": "Any Colour You Like",
    "music": "全专第三首纯器乐；田园感合成器铺底、轻打击与 Gilmour 带摩擦感的和声吉他独奏展开，末段发展为迷幻放克即兴；作曲署名为 Gilmour、Mason、Wright。",
    "meaning": "在密集歌词后提供无词释放；题名“Any Colour You Like”保持开放，让听者自行投射色彩与情绪。",
    "literature": "无歌词；题名像一句开放邀请，与封面棱镜展开的多色光谱形成视觉与听觉的呼应（编辑分析）。",
    "transitionLabel": "08 → 09",
    "transition": "位于 Us and Them 与 Brain Damage 之间，是后半段唯一的纯器乐曲，承担由社会议题转向个体精神崩溃的缓冲与过渡。"
  },
  {
    "number": "09",
    "title": "Brain Damage",
    "music": "下行吉他琶音、Gilmour 大调与小调和弦交替、Waters 主唱、低沉男声与狂笑，以及向福音摇滚抬升的合唱。",
    "meaning": "直接受 Syd Barrett 精神崩溃启发；Waters 在 Meddle 时期已开始构思，歌名先后为“Lunatic”“The Lunatic Song”“The Dark Side of the Moon”。“乐队开始演奏不同曲调”被认为影射 Barrett 后期演出失序，副歌则被 Waters 解释为捍卫“与众不同”。",
    "literature": "短句“The lunatic is on the grass”源自 Waters 童年在 Cambridge 目睹的围栏草坪；Pitchfork 还点出“lunatic”与月亮相连的古老词源，让一个日常场景带上疯狂的原始联想。",
    "transitionLabel": "09 → 10",
    "transition": "作为倒数第二曲，Billboard 称 Eclipse 几乎是“Brain Damage Part II”；福音式副歌把个人疯狂推向全专的宇宙性收束。"
  },
  {
    "number": "10",
    "title": "Eclipse",
    "music": "戏剧性鼓组过门、Waters 主唱、层层推进的器乐与合唱；结尾回到 Speak to Me 的合成心跳，并加入 Abbey Road 门房 Jerry Driscoll 的旁白。",
    "meaning": "以日食象征 totality（全食）与存在终点，也象征一切人类行为最终被吞没；歌词列举给予、交易、购买、偷窃、创造、毁灭等行为，全部归于日食。",
    "literature": "短句“the sun is eclipsed by the moon”把天体现象压缩成存在主义结论；结尾旁白提醒月球的“暗面”其实始终黑暗，回应专辑标题。",
    "transitionLabel": "10 → 结束",
    "transition": "与 Brain Damage 连续成篇；结尾心跳回收开场，Driscoll 的旁白完成从第一人称自白到宇宙视角的闭合，全专回到起点后结束。"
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
