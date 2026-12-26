(function () {
  "use strict";

  const backend = window.CommunityBackend;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const KIND_LABELS = {
    album_note: "留声短笺",
    disagreement: "意见席",
    memory: "共同记忆",
    site_suggestion: "站点建议",
    recommendation: "推荐池",
  };
  const STATUS_LABELS = { pending: "待审", published: "已公开", hidden: "已下架", deleted: "已删除" };
  const REPORT_LABELS = { spam: "垃圾内容", abuse: "辱骂攻击", privacy: "隐私信息", copyright: "版权问题", off_topic: "偏离主题", other: "其他" };
  const WORKFLOW_LABELS = { open: "待考虑", shortlisted: "已入选", planned: "计划制作", producing: "制作中", published: "已发布", not_planned: "不采用" };
  let me = null;
  let dashboard = null;
  let contentItems = [];
  let reports = [];
  let recommendations = [];
  let settings = [];
  let toastTimer = 0;

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[character]));
  }

  function first(value) {
    return Array.isArray(value) ? value[0] : value;
  }

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
  }

  function toast(message) {
    const node = $("#toast");
    node.textContent = message;
    node.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove("is-visible"), 3400);
  }

  function setGate(gate) {
    $("#setup-gate").hidden = gate !== "setup";
    $("#login-gate").hidden = gate !== "login";
    $("#dashboard").hidden = gate !== "dashboard";
    $("#refresh-button").hidden = gate !== "dashboard";
    $("#logout-button").hidden = gate !== "dashboard";
    $("#role-chip").hidden = gate !== "dashboard";
  }

  async function admin(action, payload = {}) {
    return backend.invokeAdmin(action, payload);
  }

  async function withBusy(button, task) {
    if (button) button.disabled = true;
    try { return await task(); }
    catch (error) { toast(error?.message || "操作失败，请稍后再试。"); return null; }
    finally { if (button) button.disabled = false; }
  }

  function askReason(title, eyebrow = "Moderation note", confirmText = "确认") {
    const dialog = $("#reason-dialog");
    $("#reason-title").textContent = title;
    $("#reason-eyebrow").textContent = eyebrow;
    $("#reason-input").value = "";
    $("#reason-confirm").textContent = confirmText;
    dialog.returnValue = "cancel";
    return new Promise((resolve) => {
      dialog.addEventListener("close", () => {
        resolve(dialog.returnValue === "confirm" ? $("#reason-input").value.trim() : null);
      }, { once: true });
      dialog.showModal();
    });
  }

  function renderMetrics(summary) {
    const counts = summary.counts || {};
    const metrics = [
      ["待审内容", counts.pending || 0],
      ["开放举报", counts.openReports || 0],
      ["已公开内容", counts.published || 0],
      ["已下架内容", counts.hidden || 0],
    ];
    $("#metric-grid").innerHTML = metrics.map(([label, value]) => `<article class="metric"><span>${esc(label)}</span><strong>${esc(value)}</strong></article>`).join("");
    $("#report-tab-count").textContent = String(counts.openReports || 0);
  }

  function renderRecentActions(summary) {
    const rows = summary.recentActions || [];
    $("#recent-actions").innerHTML = rows.length ? rows.map((row) => `
      <div class="action-row">
        <time>${esc(formatDate(row.created_at))}</time>
        <span><code>${esc(row.action)}</code>${row.before_status || row.after_status ? ` · ${esc(row.before_status || "—")} → ${esc(row.after_status || "—")}` : ""}</span>
        <span>${esc(row.reason || "")}</span>
      </div>`).join("") : '<div class="empty-state">还没有审核操作。</div>';
  }

  function contentExtra(item) {
    const memory = first(item.memory_details);
    const rec = first(item.recommendation_details);
    if (memory) return `共同记忆：${memory.year || ""} · ${memory.city_key || ""}`;
    if (rec) return `推荐：${rec.artist || ""}《${rec.album_title || ""}》 · ${WORKFLOW_LABELS[rec.workflow_status] || rec.workflow_status || ""}`;
    return "";
  }

  function contentActions(item) {
    const buttons = [];
    if (item.status === "pending" || item.status === "hidden") buttons.push(`<button class="button button--primary" data-content-action="publish" data-id="${esc(item.id)}" type="button">发布</button>`);
    if (item.status === "published") buttons.push(`<button class="button button--danger" data-content-action="hide" data-id="${esc(item.id)}" type="button">下架</button>`);
    if (item.status === "hidden" || item.status === "deleted") buttons.push(`<button class="button button--danger" data-content-action="purge" data-id="${esc(item.id)}" type="button">彻底删除</button>`);
    return buttons.join("");
  }

  function renderContent() {
    const list = $("#content-list");
    list.innerHTML = contentItems.length ? contentItems.map((item) => `
      <article class="content-card">
        <div>
          <div class="content-meta">
            <span class="badge badge--${esc(item.status)}">${esc(STATUS_LABELS[item.status] || item.status)}</span>
            <span class="badge">${esc(KIND_LABELS[item.kind] || item.kind)}</span>
            <span>${esc(item.display_name || "匿名听众")}</span>
            <time>${esc(formatDate(item.created_at))}</time>
            ${item.album_slug ? `<span>${esc(item.album_slug)}</span>` : ""}
            ${item.source === "curated" ? '<span class="badge">策展</span>' : ""}
          </div>
          <h3>${esc(item.album_slug || contentExtra(item) || KIND_LABELS[item.kind] || "社区内容")}</h3>
          <p>${esc(item.body || "（无正文）")}</p>
          ${contentExtra(item) ? `<div class="content-note">${esc(contentExtra(item))}</div>` : ""}
          ${item.source_label ? `<div class="content-note">来源标注：${esc(item.source_label)}</div>` : ""}
        </div>
        <div class="card-actions">${contentActions(item)}</div>
      </article>`).join("") : '<div class="empty-state">当前筛选条件下没有内容。</div>';
  }

  function renderReports() {
    const list = $("#report-list");
    list.innerHTML = reports.length ? reports.map((report) => {
      const content = first(report.content_items) || {};
      return `<article class="content-card">
        <div>
          <div class="content-meta">
            <span class="badge ${report.status === "open" ? "badge--pending" : ""}">${esc(report.status === "open" ? "待处理" : report.status === "resolved" ? "已处理" : "已忽略")}</span>
            <span class="badge">${esc(REPORT_LABELS[report.reason] || report.reason)}</span>
            <span>${esc(content.kind ? KIND_LABELS[content.kind] || content.kind : "原内容已删除")}</span>
            <time>${esc(formatDate(report.created_at))}</time>
          </div>
          <h3>${esc(content.display_name || "匿名听众")} · ${esc(content.album_slug || "")}</h3>
          <p>${esc(content.body || "原内容已不存在。")}</p>
          ${report.note ? `<div class="content-note">举报说明：${esc(report.note)}</div>` : ""}
        </div>
        ${report.status === "open" ? `<div class="card-actions">
          <button class="button button--danger" data-report-action="hide" data-id="${esc(report.id)}" data-content-id="${esc(report.content_id)}" type="button">下架并处理</button>
          <button class="button" data-report-action="resolve" data-id="${esc(report.id)}" type="button">仅标已处理</button>
          <button class="button button--ghost" data-report-action="dismiss" data-id="${esc(report.id)}" type="button">忽略</button>
        </div>` : ""}
      </article>`;
    }).join("") : '<div class="empty-state">目前没有举报。</div>';
  }

  function renderRecommendations() {
    const list = $("#recommendation-list");
    const mergeTargets = recommendations.filter((item) => !item.merged_into_content_id);
    list.innerHTML = recommendations.length ? recommendations.map((item) => {
      const content = first(item.content_items) || {};
      const merged = Boolean(item.merged_into_content_id);
      const options = Object.entries(WORKFLOW_LABELS).map(([value, label]) => `<option value="${value}" ${item.workflow_status === value ? "selected" : ""}>${label}</option>`).join("");
      const targets = mergeTargets.filter((target) => target.content_id !== item.content_id).map((target) => `<option value="${esc(target.content_id)}">${esc(target.artist)}《${esc(target.album_title)}》</option>`).join("");
      return `<article class="content-card" data-recommendation-id="${esc(item.content_id)}">
        <div>
          <div class="content-meta">
            <span class="badge">${esc(content.status || "pending")}</span>
            ${merged ? `<span class="badge badge--pending">已合并到 ${esc(item.merged_into_label || "另一推荐")}</span>` : ""}
            <span>${esc(content.display_name || "匿名听众")}</span>
            <span>${Number(item.votes) || 0} 票</span>
            <time>${esc(formatDate(content.created_at || item.created_at))}</time>
          </div>
          <h3>${esc(item.artist)}《${esc(item.album_title)}》</h3>
          <p>${esc(content.body || "未填写推荐理由。")}</p>
        </div>
        <div class="card-actions">
          ${merged
            ? '<span class="content-note">已合并的推荐继续保留展示，不再参与重复投票。</span>'
            : `<select data-workflow-select="${esc(item.content_id)}" aria-label="制作状态">${options}</select>
          <button class="button" data-recommendation-action="workflow" data-id="${esc(item.content_id)}" type="button">更新状态</button>
          ${targets ? `<select data-merge-target="${esc(item.content_id)}" aria-label="合并目标"><option value="">合并到…</option>${targets}</select><button class="button button--danger" data-recommendation-action="merge" data-id="${esc(item.content_id)}" type="button">合并重复项</button>` : ""}`}
        </div>
      </article>`;
    }).join("") : '<div class="empty-state">推荐池为空。</div>';
  }

  function renderSettings() {
    const row = settings.find((item) => item.setting_key === "rate_limits");
    const value = row?.value || {};
    $("#limit-write").value = value.writePerMinute ?? 30;
    $("#limit-ip").value = value.writePerMinutePerIp ?? 90;
    $("#limit-ten").value = value.textPerTenMinutes ?? 3;
    $("#limit-day").value = value.textPerDay ?? 20;
    $("#limit-report").value = value.reportsPerDay ?? 10;
    const owner = me?.role === "owner";
    $$("#limits-form input, #limits-form button").forEach((node) => { node.disabled = !owner; });
    $("#limits-note").textContent = owner ? "只有所有者可以修改运行限额。" : "当前账号是审核员，可查看但不能修改限额。";
  }

  function renderAll() {
    renderMetrics(dashboard.summary);
    renderRecentActions(dashboard.summary);
    renderContent();
    renderReports();
    renderRecommendations();
    renderSettings();
    $("#last-refreshed").textContent = `最近刷新 ${formatDate(new Date())}`;
  }

  async function loadAll() {
    const contentQuery = {
      status: $("#content-status-filter").value || undefined,
      kind: $("#content-kind-filter").value || undefined,
      limit: 120,
    };
    const [summary, content, reportData, recommendationData, settingData] = await Promise.all([
      admin("summary"),
      admin("list_content", contentQuery),
      admin("list_reports"),
      admin("recommendation_board"),
      admin("get_settings"),
    ]);
    dashboard = { summary: summary.data };
    contentItems = content.data.items || [];
    reports = reportData.data.items || [];
    recommendations = recommendationData.data.items || [];
    settings = settingData.data.items || [];
    renderAll();
  }

  async function enterDashboard() {
    const result = await admin("me");
    me = result.data;
    $("#role-chip").textContent = me.role === "owner" ? "Owner" : "Moderator";
    setGate("dashboard");
    await loadAll();
  }

  async function boot() {
    if (!backend?.isConfigured()) {
      setGate("setup");
      return;
    }
    const supabase = backend.getClient();
    const { data } = await supabase.auth.getSession();
    if (!data?.session) {
      setGate("login");
      return;
    }
    try {
      await enterDashboard();
    } catch (error) {
      if (error?.code === "admin_required" || error?.code === "github_required") {
        setGate("login");
        $("#login-status").textContent = "当前登录账号不在管理员白名单中，请退出后换用获准的 GitHub 账号。";
      } else {
        setGate("login");
        $("#login-status").textContent = error?.message || "无法进入管理台。";
      }
    }
  }

  $("#login-button").addEventListener("click", async (event) => {
    const button = event.currentTarget;
    await withBusy(button, () => backend.signInAdmin(location.href.split("#")[0]));
  });
  $("#logout-button").addEventListener("click", async () => { await backend.signOut(); location.reload(); });
  $("#refresh-button").addEventListener("click", (event) => withBusy(event.currentTarget, loadAll));
  $$(".tab").forEach((tab) => tab.addEventListener("click", () => {
    $$(".tab").forEach((node) => node.classList.toggle("is-active", node === tab));
    $$(".panel").forEach((panel) => panel.classList.toggle("is-active", panel.dataset.panel === tab.dataset.tab));
  }));
  $("#apply-content-filter").addEventListener("click", (event) => withBusy(event.currentTarget, loadAll));

  $("#content-list").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-content-action]");
    if (!button) return;
    const action = button.dataset.contentAction;
    const id = button.dataset.id;
    await withBusy(button, async () => {
      if (action === "publish") {
        await admin("moderate_content", { contentId: id, status: "published", reason: "管理台恢复发布" });
      } else if (action === "hide") {
        const reason = await askReason("下架这条内容", "Hide content", "确认下架");
        if (reason === null) return;
        await admin("moderate_content", { contentId: id, status: "hidden", reason });
      } else if (action === "purge") {
        const reason = await askReason("彻底删除后无法恢复", "Permanent deletion", "确认彻底删除");
        if (reason === null) return;
        await admin("purge_content", { contentId: id, reason });
      }
      toast("内容状态已更新。");
      await loadAll();
    });
  });

  $("#report-list").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-report-action]");
    if (!button) return;
    const action = button.dataset.reportAction;
    await withBusy(button, async () => {
      if (action === "hide") {
        const reason = await askReason("下架被举报内容并结束举报", "Report resolution", "确认处理");
        if (reason === null) return;
        await admin("moderate_content", { contentId: button.dataset.contentId, status: "hidden", reason });
        await admin("resolve_report", { reportId: button.dataset.id, status: "resolved" });
      } else {
        await admin("resolve_report", { reportId: button.dataset.id, status: action === "dismiss" ? "dismissed" : "resolved" });
      }
      toast("举报已处理。");
      await loadAll();
    });
  });

  $("#recommendation-list").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-recommendation-action]");
    if (!button) return;
    const id = button.dataset.id;
    await withBusy(button, async () => {
      if (button.dataset.recommendationAction === "workflow") {
        const select = $(`[data-workflow-select="${CSS.escape(id)}"]`);
        await admin("set_recommendation_workflow", { contentId: id, status: select.value });
      } else {
        const select = $(`[data-merge-target="${CSS.escape(id)}"]`);
        if (!select.value) return toast("先选择要合并到的推荐项。 ");
        const reason = await askReason("合并重复推荐并转移去重后的票", "Merge recommendations", "确认合并");
        if (reason === null) return;
        await admin("merge_recommendation", { sourceId: id, targetId: select.value });
      }
      toast("推荐池已更新。");
      await loadAll();
    });
  });

  $("#limits-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = $("button[type=submit]", event.currentTarget);
    await withBusy(button, async () => {
      const value = {
        writePerMinute: Number($("#limit-write").value),
        writePerMinutePerIp: Number($("#limit-ip").value),
        textPerTenMinutes: Number($("#limit-ten").value),
        textPerDay: Number($("#limit-day").value),
        reportsPerDay: Number($("#limit-report").value),
      };
      await admin("update_settings", { key: "rate_limits", value });
      $("#limits-note").textContent = "运行限额已保存。";
      toast("运行限额已保存。");
    });
  });

  $("#export-button").addEventListener("click", async (event) => {
    await withBusy(event.currentTarget, async () => {
      const result = await admin("export_content");
      const blob = new Blob([JSON.stringify(result.data, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `music-archive-community-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      $("#export-note").textContent = `已导出 ${result.data.content?.length || 0} 条内容。`;
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && me && !$("#dashboard").hidden) loadAll().catch(() => {});
  });

  boot();
})();
