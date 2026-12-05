const TRACKS = [
  {
    "number": "01",
    "title": "drop dead",
    "music": "鼓机、合成器、钢琴和吉他共同搭出明亮的推进感，副歌扩大声场，桥段进入摇滚吉他，并由一段 power pop 风格的吉他 solo 把情绪推到最高点。",
    "meaning": "歌曲写关系刚开始时的眩晕和崇拜，也写到两个人共享同一套流行文化记忆。它先用轻快、发亮的语气打开 Girl So in Love，让后面的失衡拥有一个足够迷人的起点。",
    "transitionLabel": "01 → 02",
    "transition": "两首都停留在热恋初期相近的节奏区间。*stupid song* 把配器收向钢琴与舞曲鼓点，叙事从第一次心动转向反复想象对方的反应，兴奋感逐渐转成更难控制的重复思考。"
  },
  {
    "number": "02",
    "title": "stupid song",
    "music": "钢琴先承担旋律，随后加入鼓机、合成器与密集的人声层次。节拍清楚，副歌依靠重复句和齐唱建立黏性，整体比 *drop dead* 更紧、更贴近舞曲。",
    "meaning": "叙述者反复想着伴侣可能说的话，连普通对话都要在心里预演。迷恋在这里变成一种无法停止的 **循环**，旋律保持甜蜜，底下已经有失控的迹象。",
    "transitionLabel": "02 → 03",
    "transition": "到这里，电子节奏退到背景；*honeybee* 用钢琴、原声吉他和更薄的人声空间接住这份迷恋，把情绪从“想个不停”转到“害怕失去”。"
  },
  {
    "number": "03",
    "title": "honeybee",
    "music": "原声钢琴、吉他、弦乐与背景和声构成主体，结尾加入群体合唱。Conan Gray 与 Lily Elise 的和声让这首歌的亲密感不只停留在独唱里。",
    "meaning": "歌词围绕关系的不确定性：叙述者享受眼前的甜，却担心对方会像蜜蜂一样突然离开。这首歌把热恋中最柔软的一面放在专辑前段，也提前写出失去的**预感**。",
    "transitionLabel": "03 → 04",
    "transition": "*maggots for brains* 用合成器和紧张吉他替换 *honeybee* 的温暖原声，把担心失去推进成反复侵入的念头。音量保持克制，神经质先出现在音色里。"
  },
  {
    "number": "04",
    "title": "maggots for brains",
    "music": "歌曲把 jangle pop 的明亮吉他、new wave 合成器与 post-punk 的硬朗推进放在一起。鼓机与真鼓交替支撑，副歌保留旋律感，段落之间的音色切换更突然。",
    "meaning": "叙述者无法把注意力从伴侣身上移开，思念已经变成**执念**。这仍是情歌，听感却开始带有失控和侵入性，第一部分的“甜”开始出现裂纹。",
    "transitionLabel": "04 → 05",
    "transition": "*u + me = <3* 把视线从脑内的执念转向两个人的未来，用明亮吉他和稳定鼓点制造一次短暂的安全着陆。"
  },
  {
    "number": "05",
    "title": "u + me = <3",
    "music": "原声吉他、电吉他、贝斯、鼓、钢琴与合成器共同构成一首完整的独立摇滚歌曲。速度适中，副歌旋律直接，群奏保留了乐队排练般的自然感。",
    "meaning": "歌曲把亲密关系想象成晚餐、日常陪伴和长期未来。它提供专辑里最明确的 **安全感**，也让随后出现的嫉妒和控制欲更容易被听见。",
    "transitionLabel": "05 → 06",
    "transition": "*my way* 打断 *u + me = <3* 的共同生活画面。歌曲提速，叙述者把注意力转向另一个接近自己伴侣的女性，语气从依恋转为竞争。"
  },
  {
    "number": "06",
    "title": "my way",
    "music": "歌曲篇幅短、速度更快，鼓组和贝斯保持连续推进。Moog bass、吉他和紧凑的人声让整首更接近 *GUTS* 的爆发感，但制作上仍使用较干、较新的 1980 年代色彩。",
    "meaning": "歌里的叙述者把嫉妒直接指向另一个女性，争夺关系的所有权。它暴露出爱里的**占有欲**，也把前几首累积的不安全感推到关系中的人与人之间。",
    "transitionLabel": "06 → 07",
    "transition": "*my way* 的对抗性没有延续。*purple* 退回抒情曲速度，把注意力从外部竞争转回两个人逐渐变得相似的内部关系，第一部分的明亮色彩开始变暗。"
  },
  {
    "number": "07",
    "title": "purple",
    "music": "钢琴、吉他、电子鼓、合成器与长笛构成一首缓慢展开的抒情曲。音色保持雾状和亲密感，副歌依靠和声与音色变化持续累积，音量保持克制。",
    "meaning": "两个人的结合被比作颜色混合：开始浪漫，后来彼此变得过于相似，生活也失去变化。这首歌既是 Girl So in Love 的收尾，也是共依存（codependency）第一次被明确说出。",
    "transitionLabel": "07 → 08",
    "transition": "专辑在此完成结构上的翻转。*the cure* 撤掉前七首的亮度和速度，用更慢的鼓、更低的人声和更克制的弦乐开启 You Seem Pretty Sad；甜与苦在这里完成分组。"
  },
  {
    "number": "08",
    "title": "the cure",
    "music": "歌曲以中慢速推进，鼓点留出较大空间，原声吉他、合成器、钢琴与弦乐逐步加入。结尾的小提琴 outro 是流媒体版本的重要辨识点，在部分黑胶版本中未能保留。",
    "meaning": "歌词把爱情写成药物，也写清这种药无法真正治愈任何人。怀疑、信任赤字和失望都集中在这首歌里，它为专辑下半段建立**诊断**语气。",
    "transitionLabel": "08 → 09",
    "transition": "*the cure* 的冷色合成器退去后，*begged* 改用更直接的原声乐器。前者在判断关系是否有效，后者进入具体恳求，情绪从分析回到无法掩饰的脆弱。"
  },
  {
    "number": "09",
    "title": "begged",
    "music": "原声吉他、贝斯、风琴、鼓机与萨克斯构成主要声音，编制比前一首更空、更干。Nigro 的混音把人声留在前景，尾段也没有用大规模合奏掩盖情绪。",
    "meaning": "歌曲围绕请求、等待和没有把握的回应展开。关系里最难说出口的部分被放进安静的编曲，“求你再给一次回应”的**脆弱**成为下半段的核心。",
    "transitionLabel": "09 → 10",
    "transition": "恳求没有得到解决，*what's wrong with me* 转向责任判断。Robert Smith 的加入让钢琴、吉他和贝斯在两人之间分配；编曲保持克制，转折来自叙述者开始怀疑问题是否出在关系本身。"
  },
  {
    "number": "10",
    "title": "what's wrong with me",
    "music": "钢琴、吉他、贝斯与鼓机组成一首带 baroque pop 色彩的歌曲。Robert Smith 与 Rodrigo 分担演唱和演奏，两者的声线保持对话关系，没有把歌曲变成单纯的客座炫技。",
    "meaning": "叙述者意识到关系可能正是自己持续不快乐的来源。歌曲把主题从“对方会不会离开”推进到“这段关系究竟在怎样改变我”，这是下半段最清楚的**转折**。",
    "transitionLabel": "10 → 11",
    "transition": "*what's wrong with me* 的判断落到 *less* 时，编曲缩减到钢琴和极少量装饰。前一首仍在分析原因，下一首已经准备离开，音乐和情绪一起进入更小的空间。"
  },
  {
    "number": "11",
    "title": "less",
    "music": "歌曲以钢琴为核心，配合极薄的制作和克制的动态。Nigro 与 Noah Conrad 没有用鼓或弦乐持续加码，副歌的力量来自旋律与歌词落点。",
    "meaning": "关系结束已经确认，叙述者只能希望对方当初少爱自己一点，以免留下现在这些后果。分手在这里被写成一种**减法**：爱减少，痛苦才有机会变轻。",
    "transitionLabel": "11 → 12",
    "transition": "*less* 的低声告别之后，*expectations* 重新接入鼓机和合成器。节拍回到偏 new wave / electropop 的速度，情绪从自我缩减转成对约会规则的愤怒。"
  },
  {
    "number": "12",
    "title": "expectations",
    "music": "鼓机、真鼓、合成器、吉他、贝斯和编程共同构成明亮的舞曲化编曲，速度接近前半段，却没有回到 *drop dead* 的甜蜜音色。后段的人声层次与合成器持续推高。",
    "meaning": "歌曲把失望转成对伴侣和约会文化的要求，语气更硬，也更具行动感。它为专辑提供最后一次**反弹**，让愤怒从内耗中脱离出来。",
    "transitionLabel": "12 → 13",
    "transition": "*expectations* 的舞曲推进在最后一首全部退下。*cigarette smoke* 只剩吉他、钢琴、弦乐与 Nigro 的鼓机编程，速度和声部一起收窄，把专辑留在关系的余味里。"
  },
  {
    "number": "13",
    "title": "cigarette smoke",
    "music": "歌曲长达 5:40，是专辑最长的一首。原声吉他、电吉他、贝斯、钢琴、鼓机编程与 Paul Cartwright 的弦乐构成缓慢展开的伴奏，最后没有再用大合唱收束。",
    "meaning": "歌曲写关系结束后，记忆仍像烟味一样留在空气里。它是整张专辑最后写成的作品，也把余波放在结尾：事情已经结束，身体和记忆还没有同步离开。",
    "transitionLabel": "13 → 结束",
    "transition": "本曲是标准版曲序的终点。前十二首积累的爱情、怀疑、愤怒与疲惫，最终都留在缓慢消散的和弦里。"
  }
];

const DIMENSIONS = [
  {
    "key": "replayDesire",
    "label": "重听意愿",
    "hint": "现在还想不想再听一遍。"
  },
  {
    "key": "emotionalImpact",
    "label": "情绪冲击",
    "hint": "第一次听时是否出现明显反应。"
  },
  {
    "key": "durability",
    "label": "耐听度",
    "hint": "多听几遍后是否掉分。"
  },
  {
    "key": "albumCohesion",
    "label": "专辑整体感",
    "hint": "整张作品是否形成完整结构。"
  },
  {
    "key": "memorability",
    "label": "记忆点",
    "hint": "是否留下可记住的旋律、氛围、歌词或段落。"
  },
  {
    "key": "novelty",
    "label": "新鲜与独特",
    "hint": "是否提供此前没有听过的内容或角度。"
  },
  {
    "key": "situationalCompanionship",
    "label": "场景陪伴",
    "hint": "是否贴合这一年的某些真实时刻。"
  },
  {
    "key": "afterglow",
    "label": "后劲",
    "hint": "听完后是否还会回想、搜索或想与人讨论。"
  }
];

const AUTHOR_EVALUATION = { configured: false, scores: {}, summary: "" };

(() => {
  "use strict";

  const TRACK_ACT_ONE = "Act I · Girl So in Love";
  const TRACK_ACT_TWO = "Act II · You Seem Pretty Sad";

  const trackList = document.querySelector("#track-list");
  const trackPanel = document.querySelector("#track-panel");
  let activeTrackIndex = 6;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function inlineMarkup(value) {
    return escapeHtml(value)
      .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
  }

  function actLabel(track) {
    return Number(track.number) <= 7 ? TRACK_ACT_ONE : TRACK_ACT_TWO;
  }

  function renderTrackPanel(index) {
    const track = TRACKS[index];
    if (!track || !trackPanel) return;

    trackPanel.innerHTML = `
      <div class="track-panel__top">
        <span class="track-panel__act">${actLabel(track)}</span>
        <span class="track-panel__index">${track.number} / 13</span>
      </div>
      <h3 id="track-panel-title">${escapeHtml(track.title)}</h3>
      <div class="track-copy">
        <section aria-labelledby="track-music-label">
          <p class="track-copy__label" id="track-music-label">元素</p>
          <p>${inlineMarkup(track.music)}</p>
        </section>
        <section aria-labelledby="track-meaning-label">
          <p class="track-copy__label" id="track-meaning-label">表达</p>
          <p>${inlineMarkup(track.meaning)}</p>
        </section>
        <section class="track-transition" aria-labelledby="track-transition-label">
          <p class="track-copy__label" id="track-transition-label">衔接 ${escapeHtml(track.transitionLabel)}</p>
          <p>${inlineMarkup(track.transition)}</p>
        </section>
      </div>
    `;
    trackPanel.setAttribute("aria-labelledby", "track-panel-title");
  }

  function selectTrack(index, options = {}) {
    if (!TRACKS.length) return;
    const nextIndex = (index + TRACKS.length) % TRACKS.length;
    activeTrackIndex = nextIndex;

    trackList.querySelectorAll(".track-tab").forEach((tab, tabIndex) => {
      const selected = tabIndex === activeTrackIndex;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.classList.toggle("is-selected", selected);
    });

    renderTrackPanel(activeTrackIndex);
    if (options.focus) {
      trackList.querySelectorAll(".track-tab")[activeTrackIndex]?.focus({ preventScroll: true });
    }
    if (options.scrollPanel && window.matchMedia("(max-width: 900px)").matches) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      trackPanel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }

  function buildTrackButtons() {
    if (!trackList) return;
    trackList.replaceChildren();

    [
      { label: "Girl So in Love · 01—07", start: 0, end: 7 },
      { label: "You Seem Pretty Sad · 08—13", start: 7, end: 13 }
    ].forEach((group) => {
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
        button.id = `track-tab-${track.number}`;
        button.setAttribute("role", "tab");
        button.setAttribute("aria-controls", "track-panel");
        button.setAttribute("aria-selected", String(index === activeTrackIndex));
        button.tabIndex = index === activeTrackIndex ? 0 : -1;
        button.dataset.trackIndex = String(index);

        const number = document.createElement("span");
        number.className = "track-tab__number";
        number.textContent = track.number;

        const title = document.createElement("span");
        title.className = "track-tab__title";
        title.textContent = track.title;

        button.append(number, title);
        button.addEventListener("click", () => selectTrack(index, { scrollPanel: false }));
        block.append(button);
      });

      trackList.append(block);
    });
  }

  function initializeTracks() {
    if (!trackList || !trackPanel) return;
    buildTrackButtons();
    selectTrack(activeTrackIndex);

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
  }

  const ratingForm = document.querySelector("#rating-form");
  const ratingFields = document.querySelector("#rating-fields");
  const ratingStatus = document.querySelector("#rating-status");
  const ratingConfigNote = document.querySelector("#rating-config-note");
  const revealButton = document.querySelector("#reveal-button");
  const resetButton = document.querySelector("#reset-button");
  const comparison = document.querySelector("#comparison");
  const comparisonTitle = document.querySelector("#comparison-title");
  const comparisonSummary = document.querySelector("#comparison-summary");
  const comparisonTable = document.querySelector("#comparison-table");
  const comparisonNote = document.querySelector("#comparison-note");
  const sealedCard = document.querySelector("#sealed-card");
  const sealedCopy = document.querySelector("#sealed-copy");

  const userEvaluation = {
    scores: Object.fromEntries(DIMENSIONS.map((dimension) => [dimension.key, null]))
  };

  function buildRatingFields() {
    if (!ratingFields) return;
    ratingFields.replaceChildren();

    DIMENSIONS.forEach((dimension) => {
      const row = document.createElement("div");
      row.className = "rating-row";
      row.dataset.dimension = dimension.key;

      const label = document.createElement("div");
      label.className = "rating-label";
      label.innerHTML = `${escapeHtml(dimension.label)}<span class="rating-hint">${escapeHtml(dimension.hint)}</span>`;

      const control = document.createElement("div");
      control.className = "rating-control";
      control.setAttribute("role", "group");
      control.setAttribute("aria-label", `${dimension.label}评分`);

      for (let score = 1; score <= 5; score += 1) {
        const star = document.createElement("button");
        star.type = "button";
        star.className = "star-button";
        star.dataset.score = String(score);
        star.setAttribute("aria-label", `${dimension.label} ${score} 星`);
        star.setAttribute("aria-pressed", "false");
        star.innerHTML = '<span aria-hidden="true">★</span>';
        star.addEventListener("click", () => setRating(dimension.key, score));
        control.append(star);
      }

      const value = document.createElement("span");
      value.className = "rating-value";
      value.setAttribute("aria-live", "polite");
      value.textContent = "未评分";
      control.append(value);

      row.append(label, control);
      ratingFields.append(row);
    });
  }

  function completedCount() {
    return DIMENSIONS.filter((dimension) => Number(userEvaluation.scores[dimension.key]) > 0).length;
  }

  function isComplete() {
    return completedCount() === DIMENSIONS.length;
  }

  function setRating(key, score) {
    userEvaluation.scores[key] = score;
    const row = ratingFields.querySelector(`[data-dimension="${key}"]`);
    if (!row) return;

    row.querySelectorAll(".star-button").forEach((button) => {
      const buttonScore = Number(button.dataset.score);
      const filled = buttonScore <= score;
      button.classList.toggle("is-filled", filled);
      button.setAttribute("aria-pressed", String(buttonScore === score));
    });
    row.querySelector(".rating-value").textContent = `${score} / 5`;
    updateCompletion();
  }

  function updateCompletion() {
    if (!ratingStatus || !ratingConfigNote || !revealButton) return;
    const count = completedCount();
    ratingStatus.textContent = `已填写 ${count} / 8 项`;

    if (!isComplete()) {
      ratingConfigNote.textContent = `还需完成 ${8 - count} 项。`;
      revealButton.disabled = true;
      return;
    }

    if (!AUTHOR_EVALUATION.configured) {
      ratingConfigNote.textContent = "本次评分已完成；作者评分待录入。";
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
    if (!isComplete() || !AUTHOR_EVALUATION.configured || AUTHOR_EVALUATION.configured === false) return;

    const userAverage = average(userEvaluation.scores);
    const authorAverage = average(AUTHOR_EVALUATION.scores);
    const averageDelta = userAverage - authorAverage;

    comparisonSummary.innerHTML = `
      <div><span>本次评分</span><strong>${userAverage.toFixed(1)}<small> / 5</small></strong></div>
      <div><span>作者评分</span><strong>${authorAverage.toFixed(1)}<small> / 5</small></strong></div>
      <div><span>平均分差</span><strong>${deltaLabel(Number(averageDelta.toFixed(1)))}</strong></div>
    `;

    const rows = DIMENSIONS.map((dimension) => {
      const current = Number(userEvaluation.scores[dimension.key]);
      const author = Number(AUTHOR_EVALUATION.scores[dimension.key]);
      return `
        <tr>
          <th scope="row">${escapeHtml(dimension.label)}</th>
          <td>${current} / 5</td>
          <td>${author} / 5</td>
          <td>${deltaLabel(current - author)}</td>
        </tr>
      `;
    }).join("");

    comparisonTable.innerHTML = `
      <div class="comparison-table-wrap">
        <table class="comparison-table">
          <caption class="sr-only">本次评分与作者评分对比</caption>
          <thead><tr><th scope="col">维度</th><th scope="col">本次评分</th><th scope="col">作者评分</th><th scope="col">差值</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    comparisonNote.textContent = AUTHOR_EVALUATION.summary || "作者评分已揭示。";
    sealedCard?.classList.add("is-open");
    if (sealedCopy) sealedCopy.textContent = "作者评分已揭示。";
    comparison.hidden = false;
    comparisonTitle.tabIndex = -1;
    comparisonTitle.focus({ preventScroll: true });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    comparison.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  function resetRating(announce = false) {
    if (!ratingForm || !ratingFields) return;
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

    if (comparison) comparison.hidden = true;
    comparisonSummary?.replaceChildren();
    comparisonTable?.replaceChildren();
    if (comparisonNote) comparisonNote.textContent = "";
    sealedCard?.classList.remove("is-open");
    if (sealedCopy) sealedCopy.textContent = "完成本次评分后查看作者评分。";
    updateCompletion();
    if (announce && ratingStatus) ratingStatus.textContent = "评分已重置，已填写 0 / 8 项";
  }

  function initializeRatings() {
    if (!ratingForm) return;
    buildRatingFields();
    resetRating(false);
    ratingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      revealEvaluation();
    });
    resetButton?.addEventListener("click", () => resetRating(true));
    window.addEventListener("pageshow", () => resetRating(false));
  }

  function initializeNavigation() {
    if (!("IntersectionObserver" in window)) return;
    const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
    const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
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

  initializeTracks();
  initializeRatings();
  initializeNavigation();
})();