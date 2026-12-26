(function (root) {
  "use strict";

  const backend = root.CommunityBackend;
  let albumSlug = "";
  let minimumYear = 1900;
  let handlers = null;
  let observed = null;
  let refreshPromise = null;
  let queue = Promise.resolve();
  let demoTrackPick = null;
  let timer = 0;
  const knownRemoteIds = new Set();

  function legacyMarker(kind) {
    return `maa:legacy-import:${kind}:${albumSlug}:v1`;
  }

  function stableUuid(seed) {
    let output = "";
    for (let round = 0; round < 4; round += 1) {
      let hash = (2166136261 ^ Math.imul(round + 1, 0x9e3779b1)) >>> 0;
      for (const character of `${round}:${seed}`) {
        hash ^= character.codePointAt(0);
        hash = Math.imul(hash, 16777619) >>> 0;
      }
      output += hash.toString(16).padStart(8, "0");
    }
    output = `${output.slice(0, 8)}-${output.slice(8, 12)}-4${output.slice(13, 16)}-8${output.slice(17, 20)}-${output.slice(20, 32)}`;
    return output;
  }

  function legacyItems(state) {
    const notes = new Map();
    for (const item of [...(state?.pendingNotes || []), ...(state?.approvedNotes || [])]) {
      if (item?.id && item?.text && !String(item.id).startsWith("d-")) notes.set(item.id, item);
    }
    return {
      notes: [...notes.values()],
      disagreements: (state?.disagreements || []).filter((item) => item?.id && item?.text),
      memories: (state?.memories || []).filter((item) => item?.id && item?.scene && item?.city && item?.year),
    };
  }

  function legacySummary(state) {
    const items = legacyItems(state);
    const hasRating = Array.isArray(state?.rating) && state.rating.every((value) => value >= 1 && value <= 5);
    return {
      items,
      count: items.notes.length + items.disagreements.length + items.memories.length + (hasRating ? 1 : 0) + (state?.trackPick ? 1 : 0) + ((state?.tags || []).length ? 1 : 0),
      hasRating,
    };
  }

  async function offerLegacyImport(storageKey) {
    if (!storageKey) return;
    if (localStorage.getItem(legacyMarker("imported")) || localStorage.getItem(legacyMarker("skipped"))) return;
    let legacy = null;
    try { legacy = JSON.parse(localStorage.getItem(storageKey) || "null"); } catch (_) {}
    if (!legacy) return;
    const summary = legacySummary(legacy);
    if (!summary.count) return;

    const panel = document.createElement("aside");
    panel.id = "maa-legacy-import";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "导入本机旧互动");
    Object.assign(panel.style, {
      position: "fixed", right: "18px", bottom: "18px", zIndex: "80", width: "min(360px, calc(100% - 36px))",
      padding: "18px", background: "#f4ead7", color: "#211e18", border: "1px solid rgba(33,30,24,.3)",
      boxShadow: "0 18px 50px rgba(25,20,12,.3)", fontFamily: '"Noto Sans SC","Microsoft YaHei UI",sans-serif', fontSize: "14px", lineHeight: "1.65",
    });
    panel.innerHTML = `<strong style="display:block;font-family:serif;font-size:18px;margin-bottom:6px">发现这台设备上的旧记录</strong><p style="margin:0 0 12px">评分、曲目票、标签和 ${summary.items.notes.length + summary.items.disagreements.length + summary.items.memories.length} 条文字可在确认后上传，旧记录不会自动公开。</p><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" data-legacy="skip">暂不导入</button><button type="button" data-legacy="import" style="background:#31513d;color:#fff;border-color:#31513d">确认上传</button></div>`;
    panel.querySelectorAll("button").forEach((button) => Object.assign(button.style, { padding: "8px 12px", border: "1px solid rgba(33,30,24,.25)", cursor: "pointer", font: "inherit" }));
    document.body.appendChild(panel);
    panel.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-legacy]");
      if (!button) return;
      if (button.dataset.legacy === "skip") {
        localStorage.setItem(legacyMarker("skipped"), new Date().toISOString());
        panel.remove();
        return;
      }
      const buttons = [...panel.querySelectorAll("button")];
      buttons.forEach((node) => { node.disabled = true; });
      button.textContent = "正在确认并上传…";
      try {
        const result = await importLegacy(legacy, summary);
        localStorage.setItem(legacyMarker("imported"), JSON.stringify({ at: new Date().toISOString(), ...result }));
        panel.remove();
      } catch (error) {
        buttons.forEach((node) => { node.disabled = false; });
        button.textContent = "重试上传";
        const message = document.createElement("p");
        message.textContent = error?.message || "上传失败，请稍后重试。";
        message.style.color = "#9e4f3d";
        panel.appendChild(message);
      }
    });
  }

  async function importLegacy(legacy, summary) {
    let accepted = 0;
    let pending = 0;
    let rejected = 0;

    if (summary.hasRating) {
      const scores = Object.fromEntries((handlers.dimensions || []).map((dimension, index) => [dimension.key, legacy.rating[index]]));
      await backend.invokeCommunity("rate_album", { albumSlug, scores }, { requestId: stableUuid(`${albumSlug}:legacy-rating`) });
      accepted += 1;
    }
    if (legacy.trackPick) {
      try {
        await backend.invokeCommunity("set_favorite_track", { albumSlug, trackKey: legacy.trackPick }, { requestId: stableUuid(`${albumSlug}:legacy-track:${legacy.trackPick}`) });
        accepted += 1;
      } catch (_) { rejected += 1; }
    }
    const validTags = (legacy.tags || []).filter((key) => (handlers.DEMO.tags || []).some((tag) => tag.key === key));
    if (validTags.length) {
      await backend.invokeCommunity("set_tags", { albumSlug, tags: [...new Set(validTags)] }, { requestId: stableUuid(`${albumSlug}:legacy-tags:${validTags.sort().join("|")}`) });
      accepted += 1;
    }

    const posts = [
      ...summary.items.notes.map((item) => ({ kind: "album_note", item, payload: { body: item.text, displayName: item.author || "匿名听众" } })),
      ...summary.items.disagreements.map((item) => ({ kind: "disagreement", item, payload: { body: item.text, displayName: item.author || "匿名听众" } })),
      ...summary.items.memories.map((item) => ({ kind: "memory", item, payload: { scene: item.scene, year: item.year, cityKey: item.city, displayName: "匿名听众" } })),
    ];
    for (const post of posts) {
      try {
        const result = await backend.invokeCommunity("create_content", {
          kind: post.kind, albumSlug, migration: true, ...post.payload,
        }, { requestId: stableUuid(`${albumSlug}:legacy:${post.kind}:${post.item.id}:${post.item.text || post.item.scene}`) });
        if (result?.data?.status === "pending") pending += 1;
        else accepted += 1;
      } catch (_) { rejected += 1; }
    }
    await refresh();
    handlers.announce?.(`旧记录导入完成：${accepted} 项已公开，${pending} 项待复核，${rejected} 项未通过。`);
    return { accepted, pending, rejected };
  }

  function emptyState() {
    return { rating: null, trackPick: null, tags: [], pendingNotes: [], approvedNotes: [], disagreements: [], memories: [] };
  }

  function clone(value) {
    return value == null ? value : JSON.parse(JSON.stringify(value));
  }

  function cacheKey() {
    return `album:${albumSlug}`;
  }

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "近日";
    return new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" })
      .format(date).replace(/\//g, ".");
  }

  function mapNote(item) {
    return {
      id: item.id,
      author: item.source === "curated"
        ? `策展 · ${item.displayName || "唱片档案"}`
        : (item.displayName || "匿名听众"),
      text: item.body || "",
      date: formatDate(item.createdAt),
      remote: true,
      source: item.source,
      owned: Boolean(item.owned),
    };
  }

  function mapDisagreement(item) {
    return { ...mapNote(item), id: item.id };
  }

  function mapMemory(item) {
    const details = item.details || {};
    return {
      id: item.id,
      year: Number(details.year),
      city: details.cityName || details.cityKey || "",
      scene: item.body || "",
      date: formatDate(item.createdAt),
      local: false,
      remote: true,
      owned: Boolean(item.owned),
    };
  }

  function reportButton(contentId, kind) {
    const button = document.createElement("button");
    button.type = "button"; button.textContent = "举报";
    button.dataset.reportContent = contentId; button.dataset.reportKind = kind;
    Object.assign(button.style, { border: "0", background: "transparent", padding: "0", marginLeft: "8px", color: "inherit", textDecoration: "underline", cursor: "pointer", font: "inherit", fontSize: ".72rem" });
    return button;
  }

  function decorateReports() {
    if (!handlers) return;
    const state = handlers.getState();
    document.querySelectorAll(".note-card").forEach((card, index) => {
      const note = state.approvedNotes?.[index];
      if (!note?.remote || note.owned || card.querySelector("[data-report-content]")) return;
      const footer = card.querySelector("footer");
      if (footer) footer.appendChild(reportButton(note.id, "album_note"));
    });
    const activeMemory = document.querySelector(".memory-item.is-active")?.dataset.memoryId;
    const memory = state.memories?.find((item) => item.id === activeMemory);
    const reader = document.getElementById("memory-reader");
    if (reader && memory?.remote && !memory.owned && !reader.querySelector("[data-report-content]")) {
      reader.appendChild(reportButton(memory.id, "memory"));
    }
  }

  function mapRemote(data, activity) {
    const dimensions = handlers.dimensions || [];
    const my = data?.my || {};
    const rating = my.rating ? dimensions.map((dimension) => Number(my.rating[dimension.key])) : null;
    const feed = data?.feed || {};
    const publishedNotes = feed.notes?.items || [];
    const ownPending = (activity?.content || []).filter((item) => (
      item.kind === "album_note" && item.albumSlug === albumSlug && item.status === "pending"
    ));
    return {
      rating: rating && rating.every((value) => Number.isFinite(value)) ? rating : null,
      trackPick: my.trackPick || null,
      tags: Array.isArray(my.tags) ? [...my.tags] : [],
      pendingNotes: ownPending.map(mapNote),
      approvedNotes: publishedNotes.map(mapNote),
      disagreements: (feed.disagreements?.items || []).map(mapDisagreement),
      memories: (feed.memories?.items || []).map(mapMemory),
    };
  }

  function applyAggregate(data, state) {
    const DEMO = handlers.DEMO;
    DEMO.notes = [];
    DEMO.memories = [];
    DEMO.tags = (data?.tags || []).map((tag) => ({ key: tag.key, label: tag.label }));
    DEMO.tagCounts = Object.fromEntries((data?.tags || []).map((tag) => [tag.key, Number(tag.count) || 0]));
    DEMO.sharedTrackCounts = Object.fromEntries((data?.tracks || []).map((track) => [track.key, Number(track.votes) || 0]));
    demoTrackPick = state?.trackPick || null;
    const nextCounts = {};
    for (const dimension of handlers.dimensions || []) {
      const source = data?.ratings?.[dimension.key]?.distribution || [0, 0, 0, 0, 0];
      const counts = source.map((value) => Number(value) || 0);
      const ownScore = state?.rating?.[handlers.dimensions.indexOf(dimension)] || null;
      if (ownScore && counts[ownScore - 1] > 0) counts[ownScore - 1] -= 1;
      nextCounts[dimension.key] = counts;
    }
    DEMO.ratingCounts = nextCounts;
    DEMO.listenerTotal = Math.max(0, Number(data?.ratingCount) || 0);
  }

  function persist(state, data) {
    const aggregate = data ? {
      ratings: data.ratings,
      ratingCount: data.ratingCount,
      tracks: data.tracks,
      tags: data.tags,
    } : backend.readCache(cacheKey(), {})?.aggregate || null;
    backend.writeCache(cacheKey(), { state: clone(state), aggregate, savedAt: Date.now() });
  }

  function applyRemote(data, activity) {
    const state = mapRemote(data, activity);
    applyAggregate(data, state);
    knownRemoteIds.clear();
    for (const item of [...state.pendingNotes, ...state.approvedNotes, ...state.disagreements, ...state.memories]) {
      if (item.remote) knownRemoteIds.add(item.id);
    }
    handlers.setState(state);
    observed = clone(state);
    persist(state, data);
    handlers.renderAll();
    decorateReports();
  }

  async function refresh() {
    if (!handlers || refreshPromise) return refreshPromise;
    refreshPromise = (async () => {
      try {
        const data = await backend.rpc("get_album_community", { p_album_slug: albumSlug });
        let activity = null;
        const supabase = backend.getClient();
        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData?.session) {
          try { activity = await backend.rpc("get_my_activity", { p_limit: 100 }); } catch (_) {}
        }
        applyRemote(data, activity);
        return true;
      } catch (error) {
        handlers?.announce?.("暂时无法读取共享互动，当前显示上次缓存。 ");
        return false;
      } finally {
        refreshPromise = null;
      }
    })();
    return refreshPromise;
  }

  function enqueue(task) {
    queue = queue.then(task, task).catch((error) => {
      handlers?.announce?.(error?.message || "同步失败，请稍后再试。");
      return refresh();
    });
    return queue;
  }

  function itemIdSet(items) {
    return new Set((items || []).map((item) => item.id));
  }

  function contentTasks(previous, current) {
    const tasks = [];
    const collections = [
      { kind: "disagreement", before: previous.disagreements, after: current.disagreements, payload: (item) => ({ body: item.text, displayName: item.author }) },
      { kind: "memory", before: previous.memories, after: current.memories, payload: (item) => ({ scene: item.scene, year: item.year, cityKey: item.city, displayName: "匿名听众" }) },
    ];

    const beforeNotes = new Map([...(previous.pendingNotes || []), ...(previous.approvedNotes || [])].map((item) => [item.id, item]));
    const afterNotes = new Map([...(current.pendingNotes || []), ...(current.approvedNotes || [])].map((item) => [item.id, item]));
    for (const item of afterNotes.values()) {
      if (!beforeNotes.has(item.id)) tasks.push({ kind: "album_note", item, payload: { body: item.text, displayName: item.author } });
    }
    for (const id of beforeNotes.keys()) {
      if (!afterNotes.has(id) && knownRemoteIds.has(id)) tasks.push({ kind: "delete", contentId: id });
    }

    for (const group of collections) {
      const before = itemIdSet(group.before);
      const after = itemIdSet(group.after);
      for (const item of group.after || []) {
        if (!before.has(item.id)) tasks.push({ kind: group.kind, item, payload: group.payload(item) });
      }
      for (const id of before) {
        if (!after.has(id) && knownRemoteIds.has(id)) tasks.push({ kind: "delete", contentId: id });
      }
    }
    return tasks;
  }

  function currentContains(localId) {
    const state = handlers?.getState?.();
    if (!state) return false;
    return [
      ...(state.pendingNotes || []),
      ...(state.approvedNotes || []),
      ...(state.disagreements || []),
      ...(state.memories || []),
    ].some((item) => item.id === localId);
  }

  async function runTask(task) {
    if (task.kind === "delete") {
      await backend.invokeCommunity("delete_content", { contentId: task.contentId });
      knownRemoteIds.delete(task.contentId);
      return;
    }
    const result = await backend.invokeCommunity("create_content", {
      kind: task.kind,
      albumSlug,
      ...task.payload,
    });
    const createdId = result?.data?.contentId;
    if (createdId) knownRemoteIds.add(createdId);
    if (createdId && !currentContains(task.item.id)) {
      await backend.invokeCommunity("delete_content", { contentId: createdId });
      knownRemoteIds.delete(createdId);
    }
    const status = result?.data?.status;
    if (status === "pending") handlers.announce?.("内容已收到，正在自动复核。 ");
    else handlers.announce?.("内容已经发布到网站。 ");
  }

  function saveState(state) {
    if (!handlers || !observed) return;
    const current = clone(state);
    const previous = observed;
    observed = clone(state);
    const tasks = [];

    if (JSON.stringify(current.rating) !== JSON.stringify(previous.rating) && current.rating) {
      const scores = Object.fromEntries((handlers.dimensions || []).map((dimension, index) => [dimension.key, current.rating[index]]));
      tasks.push(() => backend.invokeCommunity("rate_album", { albumSlug, scores }));
    }
    if (current.trackPick !== previous.trackPick) {
      const counts = handlers.DEMO.sharedTrackCounts || (handlers.DEMO.sharedTrackCounts = {});
      if (demoTrackPick && counts[demoTrackPick] > 0) counts[demoTrackPick] -= 1;
      if (current.trackPick) counts[current.trackPick] = (Number(counts[current.trackPick]) || 0) + 1;
      demoTrackPick = current.trackPick;
      tasks.push(() => backend.invokeCommunity("set_favorite_track", { albumSlug, trackKey: current.trackPick }));
    }
    if (JSON.stringify([...current.tags].sort()) !== JSON.stringify([...previous.tags].sort())) {
      tasks.push(() => backend.invokeCommunity("set_tags", { albumSlug, tags: current.tags }));
    }

    const added = contentTasks(previous, current);
    const runnable = [...tasks, ...added.map((task) => () => runTask(task))];
    if (!runnable.length) return;
    enqueue(async () => {
      for (const run of runnable) await run();
      await refresh();
    });
  }

  function clearMine() {
    if (!handlers) return;
    enqueue(async () => {
      await backend.invokeCommunity("clear_album_activity", { albumSlug });
      handlers.announce?.("已经撤回你的评分、曲目票和标签。 ");
      await refresh();
    });
  }

  function attach(nextHandlers) {
    handlers = nextHandlers;
    const cached = backend.readCache(cacheKey(), null);
    const state = cached?.state || emptyState();
    if (cached?.aggregate) applyAggregate(cached.aggregate, state);
    else {
      handlers.DEMO.notes = [];
      handlers.DEMO.memories = [];
      handlers.DEMO.sharedTrackCounts = {};
    }
    handlers.setState(state);
    observed = clone(state);
    handlers.renderAll();
    decorateReports();
    refresh();
    offerLegacyImport(nextHandlers.legacyStorageKey);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
    document.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-report-content]");
      if (!button) return;
      const state = handlers.getState();
      const item = [...(state.approvedNotes || []), ...(state.memories || [])].find((entry) => entry.id === button.dataset.reportContent);
      const label = item ? (item.text || item.scene || "") : "";
      const reported = await backend.openReportDialog(button.dataset.reportContent, label);
      if (reported) handlers.announce?.("举报已经提交，管理员会进行复核。 ");
    });
    timer = root.setInterval(() => { if (!document.hidden) refresh(); }, 60000);
    root.addEventListener("pagehide", () => root.clearInterval(timer), { once: true });
  }

  const bridge = {
    enabled: false,
    configure(options) {
      albumSlug = String(options?.albumSlug || "");
      minimumYear = Number(options?.minimumYear) || 1900;
      bridge.enabled = Boolean(albumSlug && backend?.isConfigured());
      return bridge.enabled;
    },
    loadState() {
      return backend.readCache(cacheKey(), null)?.state || emptyState();
    },
    saveState,
    attach,
    refresh,
    clearMine,
    decorateReports,
    minimumYear: () => minimumYear,
  };
  root.AlbumCommunityBridge = bridge;
})(window);
