(function (root) {
  "use strict";

  const backend = root.CommunityBackend;
  if (!backend?.isConfigured()) return;

  const CACHE_KEY = "recommendation-pool";
  let handlers = null;
  let baseline = new Map();
  let refreshPromise = null;
  let queue = Promise.resolve();
  let timer = 0;
  const LEGACY_KEY = "albumArchive.recommendationPool.v1";
  const IMPORT_MARKER = "maa:legacy-import:pool:v1";

  function timestampOf(value, fallback = Date.now()) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function cleanCuratedName(value) {
    return String(value || "匿名听众").replace(/^(?:策展\s*·\s*)+/u, "").trim() || "匿名听众";
  }

  function decorateReports() {
    const list = document.getElementById("pool-list");
    if (!list) return;
    list.querySelectorAll(".pool-item[data-item-id]").forEach((row) => {
      const item = baseline.get(row.dataset.itemId);
      if (!item || item.owned || row.querySelector("[data-report-id]")) return;
      const meta = row.querySelector(".item-meta") || row.querySelector(".item-body");
      if (!meta) return;
      const button = document.createElement("button");
      button.type = "button"; button.dataset.reportId = item.id; button.textContent = "举报";
      Object.assign(button.style, { border: "0", background: "transparent", padding: "0", color: "inherit", textDecoration: "underline", cursor: "pointer", font: "inherit" });
      meta.appendChild(button);
    });
  }

  function offerLegacyImport() {
    if (localStorage.getItem(IMPORT_MARKER)) return;
    let legacy = [];
    try { legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "[]"); } catch (_) {}
    if (!Array.isArray(legacy)) return;
    legacy = legacy.filter((item) => item && !String(item.id || "").startsWith("seed-") && item.artist && item.album);
    if (!legacy.length) return;
    const panel = document.createElement("aside");
    Object.assign(panel.style, { position: "fixed", right: "18px", bottom: "18px", zIndex: "80", width: "min(350px, calc(100% - 36px))", padding: "18px", background: "#f4ead7", color: "#211e18", border: "1px solid rgba(33,30,24,.3)", boxShadow: "0 18px 50px rgba(25,20,12,.3)", fontFamily: '"Noto Sans SC","Microsoft YaHei UI",sans-serif', fontSize: "14px", lineHeight: "1.65" });
    panel.innerHTML = `<strong style="display:block;font:700 18px serif;margin-bottom:6px">发现 ${legacy.length} 条本机旧推荐</strong><p style="margin:0 0 12px">只有点击确认后才会上传到共享推荐池。</p><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" data-choice="skip">暂不导入</button><button type="button" data-choice="import" style="background:#31513d;color:#fff">确认上传</button></div>`;
    panel.querySelectorAll("button").forEach((button) => Object.assign(button.style, { padding: "8px 12px", border: "1px solid rgba(33,30,24,.25)", cursor: "pointer", font: "inherit" }));
    document.body.appendChild(panel);
    panel.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-choice]");
      if (!button) return;
      if (button.dataset.choice === "skip") {
        localStorage.setItem(IMPORT_MARKER, JSON.stringify({ skipped: true, at: Date.now() }));
        panel.remove();
        return;
      }
      panel.querySelectorAll("button").forEach((node) => { node.disabled = true; });
      button.textContent = "正在上传…";
      let accepted = 0;
      let rejected = 0;
      try {
        for (const item of legacy) {
          try {
            const created = await backend.invokeCommunity("create_content", {
              kind: "recommendation", artist: item.artist, albumTitle: item.album,
              reason: item.reason || "", displayName: item.recommender || "匿名听众", migration: true,
            }, { requestId: backend.stableRequestId(`pool:${item.id}:${item.artist}:${item.album}`) });
            if (created?.data?.status === "published") accepted += 1;
            else rejected += 1;
            if (item.voted && created?.data?.contentId) {
              await backend.invokeCommunity("set_recommendation_vote", { contentId: created.data.contentId, voted: true });
            }
          } catch (_) { rejected += 1; }
        }
        await refresh();
        localStorage.setItem(IMPORT_MARKER, JSON.stringify({ accepted, rejected, at: Date.now() }));
        panel.remove();
        handlers?.showToast?.(`旧推荐导入完成：${accepted} 条已公开，${rejected} 条未通过。`);
      } catch (error) {
        panel.querySelectorAll("button").forEach((node) => { node.disabled = false; });
        button.textContent = "重试上传";
        handlers?.showToast?.(error?.message || "导入失败。 ");
      }
    });
  }

  function mapItem(item) {
    const created = timestampOf(item.createdAt);
    const fresh = timestampOf(item.freshUntil ?? 0, 0);
    const source = item.source || "listener";
    const workflowStatus = item.workflowStatus || "open";
    const merged = Boolean(item.merged || item.mergedInto || item.mergedIntoContentId);
    const votable = item.votable === undefined ? (!merged && workflowStatus !== "not_planned") : Boolean(item.votable);
    return {
      id: item.id,
      artist: item.artist,
      album: item.album,
      reason: item.reason || "",
      recommender: source === "curated" ? cleanCuratedName(item.recommender) : (item.recommender || "匿名听众"),
      votes: Number(item.votes) || 0,
      voted: votable && Boolean(item.voted),
      owned: Boolean(item.owned),
      source,
      curated: source === "curated",
      sourceLabel: item.sourceLabel || null,
      workflowStatus,
      merged,
      mergedInto: item.mergedInto || item.mergedIntoContentId || null,
      mergedIntoLabel: item.mergedIntoLabel || null,
      votable,
      createdAt: created,
      freshUntil: fresh && fresh > Date.now() ? fresh : 0,
    };
  }

  function setItems(items) {
    const mapped = items.map(mapItem);
    baseline = new Map(mapped.map((item) => [item.id, { ...item }]));
    backend.writeCache(CACHE_KEY, mapped);
    handlers.setItems(mapped);
    handlers.render();
    decorateReports();
  }

  async function refresh() {
    if (refreshPromise) return refreshPromise;
    refreshPromise = (async () => {
      handlers?.setSyncLabel?.("正在获取最新推荐…", 1800);
      try {
        const data = await backend.rpc("get_recommendation_pool", { p_offset: 0, p_limit: 100 });
        setItems(data?.items || []);
        handlers?.setSyncLabel?.("已获取最新推荐", 1800);
        return true;
      } catch (error) {
        handlers?.setSyncLabel?.("读取共享推荐池失败", 2600);
        return false;
      } finally {
        refreshPromise = null;
      }
    })();
    return refreshPromise;
  }

  function enqueue(task) {
    queue = queue.then(task, task).catch((error) => {
      handlers?.showToast?.(error?.message || "同步失败，请稍后再试。");
      return refresh();
    });
    return queue;
  }

  async function createAndVote(item) {
    const created = await backend.invokeCommunity("create_content", {
      kind: "recommendation",
      artist: item.artist,
      albumTitle: item.album,
      reason: item.reason || "",
      displayName: item.recommender || "匿名听众",
    });
    if (item.voted && created?.data?.contentId && created?.data?.status === "published") {
      try {
        await backend.invokeCommunity("set_recommendation_vote", {
          contentId: created.data.contentId,
          voted: true,
        });
      } catch (error) {
        created.voteError = error?.message || "推荐已发布，但作者投票未成功。";
      }
    }
    return created;
  }

  async function submitItem(item) {
    const task = queue.then(async () => {
      const created = await createAndVote(item);
      await refresh();
      return created;
    });
    queue = task.catch((error) => {
      handlers?.showToast?.(error?.message || "同步失败，请稍后再试。");
      return refresh();
    });
    return task;
  }

  function saveItems(items) {
    if (!handlers) return;
    const snapshot = items.map((item) => ({ ...item }));
    enqueue(async () => {
      for (const item of snapshot) {
        const previous = baseline.get(item.id);
        if (!previous) {
          if (!String(item.id).startsWith("seed-")) await createAndVote(item);
          continue;
        }
        if (item.votable !== false && Boolean(previous.voted) !== Boolean(item.voted)) {
          await backend.invokeCommunity("set_recommendation_vote", {
            contentId: item.id,
            voted: Boolean(item.voted),
          });
        }
      }
      await refresh();
    });
  }

  function attach(nextHandlers) {
    handlers = nextHandlers;
    const cached = backend.readCache(CACHE_KEY, null);
    if (Array.isArray(cached) && cached.length) {
      setItems(cached);
    } else {
      handlers.render();
    }
    refresh();
    offerLegacyImport();
    document.getElementById("pool-list")?.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-report-id]");
      if (!button) return;
      const item = baseline.get(button.dataset.reportId);
      const reported = await backend.openReportDialog(button.dataset.reportId, item ? `${item.artist}《${item.album}》` : "");
      if (reported) handlers.showToast?.("举报已经提交，管理员会进行复核。");
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) refresh();
    });
    root.addEventListener("pageshow", refresh);
    root.addEventListener("focus", refresh);
    timer = root.setInterval(() => {
      if (!document.hidden) refresh();
    }, 15000);
    root.addEventListener("pagehide", () => root.clearInterval(timer), { once: true });
  }

  root.RecommendationPoolBridge = {
    loadItems: () => {
      const cached = backend.readCache(CACHE_KEY, []);
      return Array.isArray(cached) ? cached : [];
    },
    saveItems,
    submitItem,
    attach,
  };
})(window);
