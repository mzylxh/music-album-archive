(function (root) {
  "use strict";

  const backend = root.CommunityBackend;
  if (!backend?.isConfigured()) return;

  const CACHE_KEY = "site-suggestions";
  let handlers = null;
  let baseline = new Map();
  let refreshPromise = null;
  let queue = Promise.resolve();
  let timer = 0;
  const LEGACY_KEY = "albumArchive.homeSuggestions.v1";
  const IMPORT_MARKER = "maa:legacy-import:suggestions:v1";

  function timestampOf(value, fallback = Date.now()) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function decorateReports() {
    const feed = document.getElementById("suggestion-feed");
    if (!feed) return;
    feed.querySelectorAll(".suggestion-item[data-item-id]").forEach((row) => {
      const item = baseline.get(row.dataset.itemId);
      if (!item || item.owned || row.querySelector("[data-report-id]")) return;
      const meta = row.querySelector(".suggestion-item__meta");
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
    legacy = legacy.filter((item) => item && item.text);
    if (!legacy.length) return;
    const panel = document.createElement("aside");
    Object.assign(panel.style, { position: "fixed", right: "18px", bottom: "18px", zIndex: "80", width: "min(350px, calc(100% - 36px))", padding: "18px", background: "#f4ead7", color: "#211e18", border: "1px solid rgba(33,30,24,.3)", boxShadow: "0 18px 50px rgba(25,20,12,.3)", fontFamily: '"Noto Sans SC","Microsoft YaHei UI",sans-serif', fontSize: "14px", lineHeight: "1.65" });
    panel.innerHTML = `<strong style="display:block;font:700 18px serif;margin-bottom:6px">发现 ${legacy.length} 条本机旧建议</strong><p style="margin:0 0 12px">确认后才会提交到共享留言板，并经过合法性检查。</p><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" data-choice="skip">暂不导入</button><button type="button" data-choice="import" style="background:#31513d;color:#fff">确认上传</button></div>`;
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
            const result = await backend.invokeCommunity("create_content", {
              kind: "site_suggestion", body: item.text, displayName: item.author || "匿名听众", migration: true,
            }, { requestId: backend.stableRequestId(`suggestion:${item.id}:${item.text}`) });
            if (result?.data?.status === "published") accepted += 1;
            else rejected += 1;
          } catch (_) { rejected += 1; }
        }
        await refresh();
        localStorage.setItem(IMPORT_MARKER, JSON.stringify({ accepted, rejected, at: Date.now() }));
        panel.remove();
        handlers?.setStatus?.("success", `旧留言导入完成：${accepted} 条已公开，${rejected} 条未通过。`);
      } catch (error) {
        panel.querySelectorAll("button").forEach((node) => { node.disabled = false; });
        button.textContent = "重试上传";
        handlers?.setStatus?.("error", error?.message || "导入失败。 ");
      }
    });
  }

  function mapItem(item) {
    return {
      id: item.id,
      text: item.body,
      author: item.displayName || "匿名听众",
      owned: Boolean(item.owned),
      source: item.source || "listener",
      sourceLabel: item.sourceLabel || null,
      createdAt: timestampOf(item.createdAt),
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
      try {
        const data = await backend.rpc("get_site_feed", {
          p_cursor_at: null,
          p_cursor_id: null,
          p_limit: 40,
        });
        setItems(data?.items || []);
        return true;
      } catch (error) {
        handlers?.setStatus?.("info", "暂时无法读取共享留言，稍后会重试。");
        return false;
      } finally {
        refreshPromise = null;
      }
    })();
    return refreshPromise;
  }

  function saveItems(items) {
    if (!handlers) return;
    const snapshot = items.map((item) => ({ ...item }));
    queue = queue.then(async () => {
      for (const item of snapshot) {
        if (baseline.has(item.id)) continue;
        const result = await backend.invokeCommunity("create_content", {
          kind: "site_suggestion",
          body: item.text,
          displayName: item.author || "匿名听众",
        });
        handlers.setStatus?.("success", "已发布到网站。 ");
      }
      await refresh();
    }).catch((error) => {
      handlers.setStatus?.("error", error?.message || "提交失败，请稍后再试。");
      return refresh();
    });
  }

  async function submitItem(item) {
    const task = queue.then(async () => {
      const result = await backend.invokeCommunity("create_content", {
        kind: "site_suggestion",
        body: item.text,
        displayName: item.author || "匿名听众",
      });
      await refresh();
      return result;
    });
    queue = task.catch((error) => {
      handlers?.setStatus?.("error", error?.message || "提交失败，请稍后再试。");
      return refresh();
    });
    return task;
  }

  function attach(nextHandlers) {
    handlers = nextHandlers;
    const cached = backend.readCache(CACHE_KEY, null);
    if (Array.isArray(cached) && cached.length) setItems(cached);
    else handlers.render();
    refresh();
    document.getElementById("suggestion-feed")?.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-report-id]");
      if (!button) return;
      const item = baseline.get(button.dataset.reportId);
      const reported = await backend.openReportDialog(button.dataset.reportId, item?.text || "");
      if (reported) handlers.setStatus?.("success", "举报已经提交，管理员会进行复核。");
    });
    offerLegacyImport();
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

  root.SiteSuggestionsBridge = {
    loadItems: () => {
      const cached = backend.readCache(CACHE_KEY, []);
      return Array.isArray(cached) ? cached : [];
    },
    saveItems,
    submitItem,
    attach,
  };
})(window);
