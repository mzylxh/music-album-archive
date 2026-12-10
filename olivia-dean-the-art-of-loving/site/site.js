const TRACKS = [
  {
    "number": "01",
    "title": "The Art of Loving (Intro)",
    "music": "四十秒的短前奏，以钢琴、合成器效果和弦乐建立整张专辑的底色；没有完整副歌，更多是让空间先出现。",
    "meaning": "它把专辑标题先放在耳边，却不急着解释爱是什么。声音像一次开场白，提示后面的歌会从不同关系里拆解同一个主题。",
    "literature": "Pitchfork 引用其中的“Gotta throw some paint”，把爱写成主动留下痕迹的动作：不是等待感情完成，而是亲手参与。[Pitchfork](https://pitchfork.com/reviews/albums/olivia-dean-the-art-of-loving/)",
    "transitionLabel": "01 → 02",
    "transition": "短前奏留下的空白被《Nice To Each Other》的吉他律动填满，专辑从概念提示转入具体关系。"
  },
  {
    "number": "02",
    "title": "Nice To Each Other",
    "music": "Fleetwood Mac 式吉他、轻盈鼓组、贝斯和五音钢琴动机构成主骨架，副歌加入柔和和声；整体像一支带着笑意的现场乐队。",
    "meaning": "歌里处理现代关系中的独立与体面：可以互相吸引，也可以拒绝把恋爱当成必须完成的任务。“I don’t want a boyfriend”把选择权拿回自己手里。",
    "literature": "开场的“Here we are, back again”先承认反复，再把争执与欲望放进同一段对话。Dean 让拒绝不带敌意，而带一点玩笑感。[Apple Music](https://music.apple.com/us/song/nice-to-each-other/1817609406)",
    "transitionLabel": "02 → 03",
    "transition": "吉他的轻快推进转向《Lady Lady》的 clavinet 与铜管律动，私人关系随即扩大为对生活方向的讨论。"
  },
  {
    "number": "03",
    "title": "Lady Lady",
    "music": "clavinet、键盘、铜管、贝斯、鼓和背景人声围成紧密的复古灵魂乐律动，带有 Stevie Wonder 式的明亮颗粒，但制作保持克制。",
    "meaning": "Dean 把 Lady Lady 写成宇宙、自然或神性的化身，也把搬家、失控和生活必须改变的经验放进歌里。她不是在请求命运解释，而是在学习接受变化。",
    "literature": "“God, I’m gonna miss this house”把抽象的“放下”落在具体空间上。熟悉的房子要离开，人的内在秩序也随之重排。[Apple Music](https://music.apple.com/us/song/lady-lady/1817609407)",
    "transitionLabel": "03 → 04",
    "transition": "紧密的放克律动延伸到《Close Up》，但后者把节奏收紧，转向更阴郁、更戏剧化的复古流行。"
  },
  {
    "number": "04",
    "title": "Close Up",
    "music": "歌曲从较暗的段落推进到明亮副歌，鼓组、贝斯、键盘与 punchy brass 逐步增厚；评论把它与 Mark Ronson 时期的 Amy Winehouse 声响相比。[The Line of Best Fit](https://www.thelineofbestfit.com/albums/olivia-dean-the-art-of-loving-falls-in-love)",
    "meaning": "《Close Up》把“靠近”写成需要观察的距离。它既可以被听成亲密关系的近景，也可以被听成一个人审视自己时的放大镜；明亮副歌并没有消除不安，只让它更容易被唱出来。",
    "literature": "标题本身就是一个文学化的镜头指令：把距离缩短，细节就会被看见。Pitchfork 认为这首和《Baby Steps》最接近 retro pastiche，也说明它有意把旧流行语汇当成情绪滤镜。[Pitchfork](https://pitchfork.com/reviews/albums/olivia-dean-the-art-of-loving/)",
    "transitionLabel": "04 → 05",
    "transition": "情绪从戏剧化近景转向《So Easy (To Fall In Love)》的 bossa nova 轻盈，像从室内争吵走到有阳光的街头。"
  },
  {
    "number": "05",
    "title": "So Easy (To Fall In Love)",
    "music": "bossa nova 与 Motown 式节奏、拨弦吉他、轻打击乐、铜管和层叠和声组成明亮底色，旋律短促、上扬，重心落在轻盈的律动上。",
    "meaning": "这首歌写新关系的兴奋：一个人还没完全交出自己，但已开始享受对方带来的光。它也把叙述者的自信放在恋爱对象之前，让“我爱你”与“我喜欢这样的自己”同时成立。",
    "literature": "“I could be the twist, the one to make you stop”把吸引力写成叙事转折，而不是被动等待选择。Dean 用玩笑感避免情歌变成宣誓。[Apple Music](https://music.apple.com/us/song/so-easy-to-fall-in-love/1817609507)",
    "transitionLabel": "05 → 06",
    "transition": "轻快的 bossa nova 在下一首被钢琴、贝斯与铜管的更厚实推进接住，恋爱从新鲜感进入需要商量空间的阶段。"
  },
  {
    "number": "06",
    "title": "Let Alone The One You Love",
    "music": "钢琴、贝斯、鼓与吉他对位，副歌后以小段 double-time 铜管加速；编曲让乐队互动比主唱更靠前，再把人声放回中心。[Pitchfork](https://pitchfork.com/reviews/albums/olivia-dean-the-art-of-loving/)",
    "meaning": "标题把“爱一个人”与“让所爱的人保有空间”并置。歌里没有把依赖唱成唯一答案，而是在靠近与放手之间寻找能让双方都呼吸的距离。",
    "literature": "“Let alone”既可以理解为“更不用说”，也可以理解为“让……独自待着”。这个语义缝隙让情歌同时包含挽留和退后。[Apple Music](https://music.apple.com/us/album/the-art-of-loving/1817609404)",
    "transitionLabel": "06 → 07",
    "transition": "铜管的推进转入《Man I Need》的福音感和舞曲鼓组，关系里的自我边界变成更直接的欲望表达。"
  },
  {
    "number": "07",
    "title": "Man I Need",
    "music": "鼓组、合成器、贝斯、电吉他与多层背景人声形成弹跳的舞曲骨架，Tobias Jesso Jr. 参与写作；NME 把它形容成带有福音光泽的“糖分冲击”。[NME](https://www.nme.com/reviews/album/olivia-dean-the-art-of-loving-review-3895288)",
    "meaning": "它把对伴侣的渴望唱得直接、轻盈、带一点玩笑，不把需要对方视为失败。舞曲的推进让欲望变成身体经验，而不仅是歌词里的心事。",
    "literature": "“Talk to me, talk to me”用重复制造急切感，像把一句话递到对方面前。重复在这里不是歌词偷懒，而是表现出关系里需要被回应的节奏。[Apple Music](https://music.apple.com/us/song/man-i-need/1817609509)",
    "transitionLabel": "07 → 08",
    "transition": "高频舞曲能量在《Something Inbetween》里降下来，节拍变成不安的步行，情绪从追求转向犹豫。"
  },
  {
    "number": "08",
    "title": "Something Inbetween",
    "music": "较安静的节奏、贝斯、吉他、钢琴与合成器围出狭窄空间，鼓点像缓慢的步行；编曲没有大爆发，靠语气和留白维持张力。",
    "meaning": "歌里写不确定的关系：不要后悔、不要继续亲吻、试着保持干净，却又无法马上说清彼此到底是什么。它把“暧昧”写成行动上的犹豫，而不是一句标签。",
    "literature": "“Don’t say a lot of things we might regret”把克制写成一种照顾。真正困难的不是表达爱，而是知道什么时候该停。[Apple Music](https://music.apple.com/us/song/something-inbetween/1817609510)",
    "transitionLabel": "08 → 09",
    "transition": "轻缓律动在《Loud》前退去，拨弦吉他和弦乐把空间拉大，私人关系进入更明确的失落。"
  },
  {
    "number": "09",
    "title": "Loud",
    "music": "单把拨弦吉他先建立近距离，再加入钢琴、贝斯、鼓与大型弦乐；Wired Strings 的弦乐让后半段的空间迅速扩张，但人声仍保持近乎耳语。",
    "meaning": "歌里的人试图从一段结束的关系里把自己重新拼起来。它不靠争吵取胜，而是把无法挽回的感受交给弦乐和重复的旋律。",
    "literature": "“Even now / I don’t know when you let go”把分手的时刻写成一个没有明确边界的过去。等到关系结束，人才发现自己从未真正知道它何时开始消失。[Apple Music](https://music.apple.com/us/song/loud/1817609512)",
    "transitionLabel": "09 → 10",
    "transition": "弦乐留下的空间交给《Baby Steps》的 Wurlitzer、Rhodes 和鼓机，悲伤没有消失，只是变成更慢的日常。"
  },
  {
    "number": "10",
    "title": "Baby Steps",
    "music": "Wurlitzer、Rhodes、风琴、鼓机、贝斯、钢琴与电吉他叠成复古流行底色，节奏轻但密度不低；键盘音色让它听起来像旧磁带里的房间。",
    "meaning": "歌名像是在为“靠近”设定速度。关系结束后，人仍会以很小、很慢的动作继续想念，既没有彻底回头，也没有真正走远。",
    "literature": "“It’s funny in the rear view”把回望写成视角变化：距离拉开后，原本重要的事变得可笑，也变得更值得承认。[Apple Music](https://music.apple.com/us/song/baby-steps/1817609513)",
    "transitionLabel": "10 → 11",
    "transition": "鼓机退场后，《A Couple Minutes》用弦乐和和声把空间收窄，专辑从关系史转向一段短暂而具体的重逢。"
  },
  {
    "number": "11",
    "title": "A Couple Minutes",
    "music": "弦乐、和声、鼓组与节奏编程构成低矮而柔软的背景，作品采样 Hot Chocolate《We Had True Love》，但没有让采样盖过人声。[The Line of Best Fit](https://www.thelineofbestfit.com/albums/olivia-dean-the-art-of-loving-falls-in-love)",
    "meaning": "它像一次和旧爱的短暂碰面：知道彼此已经没有未来，仍愿意在现实生活回来之前，留下几分钟的温柔。",
    "literature": "“Although it’s over, I’ll always be there”把爱从关系状态改写成记忆能力。结束不等于抹除，承诺也不再要求对方回来。[The Line of Best Fit](https://www.thelineofbestfit.com/albums/olivia-dean-the-art-of-loving-falls-in-love)",
    "transitionLabel": "11 → 12",
    "transition": "和声的余光被两分钟的合成器尾声收走，专辑从具体对话回到对漫长关系的总体判断。"
  },
  {
    "number": "12",
    "title": "I've Seen It",
    "music": "合成器、吉他、极简鼓组和采样质感构成短促尾声，长度只有两分零六秒；配器比前一首更薄，像把舞台灯慢慢关掉。",
    "meaning": "它把“看见过”作为最后的姿态：爱情可能维持三十年，也可能在眼泪里结束。专辑没有给出解决方案，只留下经验本身。",
    "literature": "“I’ve seen it last for thirty years”让长期关系成为一个真实存在过的证据。紧接着的“Seen it bloom, then end in tears”把成长与结束放在同一句观察里。[Apple Music](https://music.apple.com/us/song/ive-seen-it/1817609516)",
    "transitionLabel": "12 → 结束",
    "transition": "合成器收束全辑，没有返场式的宏大结尾。最后留下的是经过爱与失去之后，仍然愿意观察和继续生活的人。"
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
