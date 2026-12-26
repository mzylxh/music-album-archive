(function (root) {
  "use strict";

  const config = root.MUSIC_ARCHIVE_SUPABASE_CONFIG || {};
  const CACHE_PREFIX = "maa:remote-cache:v1:";
  let client = null;
  let turnstileScriptPromise = null;
  let turnstileWidget = null;
  let sessionPromise = null;

  class CommunityError extends Error {
    constructor(code, message, details) {
      super(message || "服务暂时不可用。");
      this.name = "CommunityError";
      this.code = code || "community_error";
      this.field = details?.field || null;
      this.retryAfter = Number(details?.retryAfter) || null;
      this.status = Number(details?.status) || 0;
    }
  }

  function isConfigured() {
    return Boolean(config.enabled && config.url && config.publishableKey && root.supabase?.createClient);
  }

  function getClient() {
    if (!isConfigured()) throw new CommunityError("not_configured", "社区数据库尚未启用。");
    if (!client) {
      client = root.supabase.createClient(config.url, config.publishableKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storageKey: "maa-community-session-v1",
        },
        functions: config.functionRegion ? { region: config.functionRegion } : undefined,
      });
    }
    return client;
  }

  function isLocalHost() {
    return ["127.0.0.1", "localhost"].includes(root.location.hostname);
  }

  function loadTurnstileScript() {
    if (root.turnstile) return Promise.resolve(root.turnstile);
    if (turnstileScriptPromise) return turnstileScriptPromise;
    turnstileScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = () => root.turnstile ? resolve(root.turnstile) : reject(new Error("验证码组件加载失败。"));
      script.onerror = () => reject(new Error("验证码组件加载失败。"));
      document.head.appendChild(script);
    });
    return turnstileScriptPromise;
  }

  async function getCaptchaToken() {
    if (!config.turnstileSiteKey) {
      if (isLocalHost() || config.allowUncaptchaLocal) return null;
      throw new CommunityError("captcha_not_configured", "访客验证尚未配置。");
    }
    const turnstile = await loadTurnstileScript();
    if (turnstileWidget) {
      try { turnstile.remove(turnstileWidget); } catch (_) {}
      turnstileWidget = null;
    }
    let holder = document.getElementById("maa-turnstile-holder");
    if (!holder) {
      holder = document.createElement("div");
      holder.id = "maa-turnstile-holder";
      holder.setAttribute("aria-label", "访客安全验证");
      document.body.appendChild(holder);
    }
    Object.assign(holder.style, {
      position: "fixed", right: "12px", bottom: "12px", zIndex: "1000",
      width: "300px", maxWidth: "calc(100% - 24px)", background: "transparent",
    });
    return new Promise((resolve, reject) => {
      let settled = false;
      let timer = 0;
      let widget = null;
      const cleanup = () => {
        if (timer) root.clearTimeout(timer);
        if (widget !== null) {
          try { turnstile.remove(widget); } catch (_) {}
          if (turnstileWidget === widget) turnstileWidget = null;
        }
      };
      const succeed = (token) => {
        if (settled) return;
        settled = true;
        cleanup();
        if (token) resolve(token);
        else reject(new CommunityError("captcha_failed", "访客验证未完成，请重试。"));
      };
      const fail = (code, message) => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new CommunityError(code, message));
      };
      widget = turnstile.render(holder, {
        sitekey: config.turnstileSiteKey,
        appearance: "interaction-only",
        execution: "execute",
        callback: succeed,
        "error-callback": () => fail("captcha_failed", "访客验证失败，请重试。"),
        "expired-callback": () => fail("captcha_expired", "访客验证已过期，请重试。"),
        "timeout-callback": () => fail("captcha_timeout", "访客验证超时，请重试。"),
      });
      turnstileWidget = widget;
      timer = root.setTimeout(() => fail("captcha_timeout", "访客验证超时，请重试。"), 45000);
      try { turnstile.execute(widget); } catch (_) { fail("captcha_failed", "访客验证无法启动，请重试。"); }
    });
  }

  async function createAnonymousSession() {
    const supabase = getClient();
    const captchaToken = await getCaptchaToken();
    const options = captchaToken ? { captchaToken } : undefined;
    const { data: signInData, error } = await supabase.auth.signInAnonymously(options ? { options } : undefined);
    if (error || !signInData?.session) {
      throw new CommunityError(error?.code || "anonymous_signin_failed", error?.message || "无法建立访客身份，请稍后重试。", { status: 401 });
    }
    root.dispatchEvent(new CustomEvent("maa:session-ready", { detail: signInData.session }));
    return signInData.session;
  }

  async function ensureSession(forceNew = false) {
    if (sessionPromise && !forceNew) return sessionPromise;
    sessionPromise = (async () => {
      const supabase = getClient();
      if (forceNew) {
        try { await supabase.auth.signOut({ scope: "local" }); } catch (_) {}
      }
      const { data } = await supabase.auth.getSession();
      const session = data?.session;
      if (session?.access_token) {
        const expiresAt = Number(session.expires_at || 0) * 1000;
        if (!expiresAt || expiresAt > Date.now() + 15000) return session;
        const refreshed = await supabase.auth.refreshSession();
        if (!refreshed.error && refreshed.data?.session?.access_token) return refreshed.data.session;
      }
      if (session?.refresh_token) {
        const refreshed = await supabase.auth.refreshSession();
        if (!refreshed.error && refreshed.data?.session?.access_token) return refreshed.data.session;
      }
      if (session) {
        try { await supabase.auth.signOut({ scope: "local" }); } catch (_) {}
      }
      return createAnonymousSession();
    })();
    try { return await sessionPromise; }
    finally { sessionPromise = null; }
  }

  async function rpc(name, args = {}) {
    const supabase = getClient();
    const { data, error } = await supabase.rpc(name, args);
    if (error) throw new CommunityError(error.code || "read_failed", error.message || "读取失败。");
    return data;
  }

  function parseFunctionError(error, payload) {
    if (payload?.error) {
      return new CommunityError(payload.error.code, payload.error.message, payload.error);
    }
    return new CommunityError("function_failed", error?.message || "请求失败。");
  }

  async function invokeCommunity(action, payload = {}, options = {}) {
    const requestId = options.requestId || crypto.randomUUID();
    let forceNewSession = false;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      await ensureSession(forceNewSession);
      const supabase = getClient();
      const { data, error } = await supabase.functions.invoke("community", {
        body: { action, payload, requestId },
      });
      if (error) {
        let parsed = null;
        try { parsed = await error.context?.clone?.().json(); } catch (_) {}
        const status = Number(error.context?.status || 0);
        const code = parsed?.error?.code || "";
        if (attempt === 0 && (status === 401 || code === "authentication_required" || code === "unknown_actor")) {
          forceNewSession = true;
          continue;
        }
        throw parseFunctionError(error, parsed);
      }
      if (!data?.ok) throw parseFunctionError(null, data);
      return data;
    }
    throw new CommunityError("authentication_required", "访客身份无法恢复，请刷新页面后重试。", { status: 401 });
  }

  async function invokeAdmin(action, payload = {}) {
    const supabase = getClient();
    const { data, error } = await supabase.functions.invoke("admin", {
      body: { action, payload },
    });
    if (error) {
      let parsed = null;
      try { parsed = await error.context?.clone?.().json(); } catch (_) {}
      throw parseFunctionError(error, parsed);
    }
    if (!data?.ok) throw parseFunctionError(null, data);
    return data;
  }

  function readCache(key, fallback = null) {
    try {
      const raw = localStorage.getItem(CACHE_PREFIX + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) { return fallback; }
  }

  function writeCache(key, value) {
    try { localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(value)); } catch (_) {}
  }

  function stableRequestId(seed) {
    let output = "";
    for (let round = 0; round < 4; round += 1) {
      let hash = (2166136261 ^ Math.imul(round + 1, 0x9e3779b1)) >>> 0;
      for (const character of `${round}:${seed}`) {
        hash ^= character.codePointAt(0);
        hash = Math.imul(hash, 16777619) >>> 0;
      }
      output += hash.toString(16).padStart(8, "0");
    }
    return `${output.slice(0, 8)}-${output.slice(8, 12)}-4${output.slice(13, 16)}-8${output.slice(17, 20)}-${output.slice(20, 32)}`;
  }

  async function signInAdmin(redirectTo) {
    const supabase = getClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "github",
      options: { redirectTo: redirectTo || root.location.href.split("#")[0], scopes: "read:user" },
    });
    if (error) throw new CommunityError("oauth_failed", error.message || "GitHub 登录失败。");
  }

  async function signOut() {
    if (!client) return;
    await client.auth.signOut();
  }

  function openReportDialog(contentId, label) {
    return new Promise((resolve, reject) => {
      if (!isConfigured() || !contentId) return reject(new CommunityError("not_configured", "举报功能尚未启用。"));
      const existing = document.getElementById("maa-report-panel");
      if (existing) existing.remove();
      const panel = document.createElement("form");
      panel.id = "maa-report-panel";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      Object.assign(panel.style, {
        position: "fixed", left: "50%", top: "50%", transform: "translate(-50%, -50%)", zIndex: "100",
        width: "min(420px, calc(100% - 32px))", padding: "24px", background: "#f4ead7", color: "#211e18",
        border: "1px solid rgba(33,30,24,.32)", boxShadow: "0 30px 100px rgba(21,18,12,.42)",
        fontFamily: '"Noto Sans SC","Microsoft YaHei UI",sans-serif', fontSize: "14px", lineHeight: "1.6",
      });
      const heading = document.createElement("strong");
      heading.textContent = "举报这条内容";
      Object.assign(heading.style, { display: "block", marginBottom: "6px", font: '700 20px "Noto Serif SC",serif' });
      const context = document.createElement("p");
      context.textContent = label ? `内容：${label}` : "请选择原因并补充可选的说明。";
      context.style.cssText = "margin:0 0 14px;color:#665d51;white-space:pre-wrap;overflow-wrap:anywhere";
      const reason = document.createElement("select");
      Object.assign(reason.style, { width: "100%", padding: "9px", marginBottom: "10px" });
      for (const [value, text] of [["spam", "垃圾或广告"], ["abuse", "辱骂攻击"], ["privacy", "泄露隐私"], ["copyright", "版权问题"], ["off_topic", "偏离主题"], ["other", "其他"]]) {
        const option = document.createElement("option"); option.value = value; option.textContent = text; reason.appendChild(option);
      }
      const note = document.createElement("textarea");
      note.rows = 3; note.placeholder = "补充说明（选填）";
      Object.assign(note.style, { width: "100%", padding: "9px", marginBottom: "10px", resize: "vertical" });
      const status = document.createElement("p");
      status.setAttribute("role", "status"); status.style.cssText = "min-height:1.5em;margin:0 0 8px;color:#9e4f3d";
      const actions = document.createElement("div"); actions.style.cssText = "display:flex;justify-content:flex-end;gap:8px";
      const cancel = document.createElement("button"); cancel.type = "button"; cancel.textContent = "取消";
      const submit = document.createElement("button"); submit.type = "submit"; submit.textContent = "提交举报";
      for (const button of [cancel, submit]) Object.assign(button.style, { padding: "8px 13px", border: "1px solid rgba(33,30,24,.3)", cursor: "pointer", font: "inherit" });
      Object.assign(submit.style, { background: "#31513d", color: "#fff" });
      actions.append(cancel, submit); panel.append(heading, context, reason, note, status, actions); document.body.appendChild(panel);
      cancel.addEventListener("click", () => { panel.remove(); resolve(false); });
      panel.addEventListener("submit", async (event) => {
        event.preventDefault(); submit.disabled = true; status.textContent = "正在提交…";
        try {
          await invokeCommunity("report_content", { contentId, reason: reason.value, note: note.value });
          panel.remove(); resolve(true);
        } catch (error) {
          status.textContent = error?.message || "举报提交失败。"; submit.disabled = false;
        }
      });
    });
  }

  root.CommunityBackend = {
    config,
    isConfigured,
    getClient,
    ensureSession,
    rpc,
    invokeCommunity,
    invokeAdmin,
    readCache,
    writeCache,
    stableRequestId,
    signInAdmin,
    signOut,
    openReportDialog,
    CommunityError,
  };
})(window);
