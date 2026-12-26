// @ts-nocheck
import { createClient } from "npm:@supabase/supabase-js@2.121.0";
import {
  corsHeaders,
  errorResponse,
  isAllowedOrigin,
  jsonResponse,
  readJsonBody,
} from "../_shared/http.js";

const WRITE_ACTIONS = new Set([
  "moderate_content",
  "purge_content",
  "resolve_report",
  "set_recommendation_workflow",
  "merge_recommendation",
  "edit_recommendation",
  "update_settings",
]);

function githubNumericId(user) {
  const identity = (user.identities || []).find((item) => item.provider === "github");
  if (!identity) return null;
  return String(
    identity.identity_data?.provider_id
      ?? identity.identity_data?.sub
      ?? identity.id
      ?? "",
  );
}

async function fetchAll(service, table, select, orderColumn = "created_at", maxRows = 10000) {
  const rows = [];
  for (let from = 0; from < maxRows; from += 1000) {
    const { data, error } = await service
      .from(table)
      .select(select)
      .order(orderColumn, { ascending: true })
      .range(from, Math.min(from + 999, maxRows - 1));
    if (error) throw error;
    rows.push(...(data || []));
    if (!data || data.length < 1000) break;
  }
  return rows;
}

async function countRows(service, table, apply = (query) => query) {
  const { count, error } = await apply(
    service.from(table).select("*", { count: "exact", head: true }),
  );
  if (error) throw error;
  return count || 0;
}

async function readAdminData(service, action, payload) {
  if (action === "summary") {
    const checkedCount = async (label, table, apply = (query) => query) => {
      try { return await countRows(service, table, apply); }
      catch (error) { throw new Error(`${label}:${String(error?.code || error?.name || "")}:${String(error?.message || "")}`); }
    };
    const pending = await checkedCount("pending", "content_items", (query) => query.eq("status", "pending"));
    const hidden = await checkedCount("hidden", "content_items", (query) => query.eq("status", "hidden"));
    const published = await checkedCount("published", "content_items", (query) => query.eq("status", "published"));
    const reports = await checkedCount("openReports", "content_reports", (query) => query.eq("status", "open"));
    const admins = await checkedCount("admins", "admin_users");
    const actions = await service.from("moderation_actions").select("id, content_id, admin_id, action, reason, before_status, after_status, created_at").order("created_at", { ascending: false }).limit(12);
    if (actions.error) throw new Error(`recentActions:${String(actions.error.code || actions.error.name || "")}:${String(actions.error.message || "")}`);
    return { counts: { pending, hidden, published, openReports: reports, admins }, recentActions: actions.data || [] };
  }

  if (action === "list_content") {
    const limit = Math.min(Math.max(Number(payload?.limit) || 80, 1), 200);
    let query = service
      .from("content_items")
      .select("id,kind,album_slug,display_name,body,status,source,source_label,created_at,updated_at")
      .order("created_at", { ascending: false })
      .limit(limit);
    if (payload?.status) query = query.eq("status", payload.status);
    if (payload?.kind) query = query.eq("kind", payload.kind);
    const { data, error } = await query;
    if (error) throw error;
    const items = data || [];
    const ids = items.map((item) => item.id);
    let memories = [];
    let recommendations = [];
    if (ids.length) {
      const [memoryResult, recommendationResult] = await Promise.all([
        service.from("memory_details").select("content_id,memory_year,city_key,scene").in("content_id", ids),
        service.from("recommendation_details").select("content_id,artist,album_title,workflow_status,merged_into_content_id").in("content_id", ids),
      ]);
      if (memoryResult.error) throw memoryResult.error;
      if (recommendationResult.error) throw recommendationResult.error;
      memories = memoryResult.data || [];
      recommendations = recommendationResult.data || [];
    }
    const memoryByContent = new Map(memories.map((item) => [item.content_id, item]));
    const recommendationByContent = new Map(recommendations.map((item) => [item.content_id, item]));
    return {
      items: items.map((item) => {
        const memory = memoryByContent.get(item.id);
        return {
          ...item,
          memory_details: memory
            ? { year: memory.memory_year, city_key: memory.city_key, scene: memory.scene }
            : null,
          recommendation_details: recommendationByContent.get(item.id) || null,
        };
      }),
    };
  }

  if (action === "list_reports") {
    const { data: rawReports, error } = await service
      .from("content_reports")
      .select("id,reason,note,status,created_at,content_id")
      .order("created_at", { ascending: false })
      .limit(120);
    if (error) throw error;
    const reports = rawReports || [];
    const ids = [...new Set(reports.map((item) => item.content_id).filter(Boolean))];
    let contentRows = [];
    if (ids.length) {
      const contentResult = await service
        .from("content_items")
        .select("id,kind,album_slug,display_name,body,status,source")
        .in("id", ids);
      if (contentResult.error) throw contentResult.error;
      contentRows = contentResult.data || [];
    }
    const contentById = new Map(contentRows.map((item) => [item.id, item]));
    return { items: reports.map((report) => ({ ...report, content_items: contentById.get(report.content_id) || null })) };
  }

  if (action === "recommendation_board") {
    const { data: details, error } = await service
      .from("recommendation_details")
      .select("content_id,artist,album_title,normalized_key,workflow_status,merged_into_content_id,created_at")
      .order("created_at", { ascending: false })
      .limit(250);
    if (error) throw error;
    const ids = (details || []).map((item) => item.content_id);
    let votes = [];
    let contentRows = [];
    if (ids.length) {
      const [voteResult, contentResult] = await Promise.all([
        service.from("recommendation_votes").select("content_id,user_id").in("content_id", ids),
        service.from("content_items").select("id,display_name,body,status,source,created_at").in("id", ids),
      ]);
      if (voteResult.error) throw voteResult.error;
      if (contentResult.error) throw contentResult.error;
      votes = voteResult.data || [];
      contentRows = contentResult.data || [];
    }
    const voteCounts = new Map();
    for (const vote of votes) voteCounts.set(vote.content_id, (voteCounts.get(vote.content_id) || 0) + 1);
    const contentById = new Map(contentRows.map((item) => [item.id, item]));
    const detailsById = new Map((details || []).map((item) => [item.content_id, item]));
    return {
      items: (details || [])
        .map((item) => {
          const content = contentById.get(item.content_id) || null;
          if (!content || content.status !== "published") return null;
          const target = detailsById.get(item.merged_into_content_id);
          return {
            ...item,
            content_items: content,
            merged_into_label: target ? `${target.artist}《${target.album_title}》` : null,
            votes: voteCounts.get(item.content_id) || 0,
          };
        })
        .filter(Boolean),
    };
  }

  if (action === "export_content") {
    const [content, reports, recommendations, votes, moderation, settings] = await Promise.all([
      fetchAll(service, "content_items", "*"),
      fetchAll(service, "content_reports", "*"),
      fetchAll(service, "recommendation_details", "*", "created_at"),
      fetchAll(service, "recommendation_votes", "*", "created_at"),
      fetchAll(service, "moderation_actions", "*", "created_at"),
      fetchAll(service, "community_settings", "*", "updated_at"),
    ]);
    return {
      exportedAt: new Date().toISOString(),
      content,
      reports,
      recommendations,
      votes,
      moderation,
      settings,
    };
  }

  if (action === "get_settings") {
    const { data, error } = await service.from("community_settings").select("setting_key,value,updated_at").order("setting_key");
    if (error) throw error;
    return { items: data || [] };
  }

  throw new Error("unknown_admin_read");
}

Deno.serve(async (request) => {
  let stage = "bootstrap";
  const headers = corsHeaders(request);
  if (request.method === "OPTIONS") return new Response("ok", { headers });
  if (!isAllowedOrigin(request)) return errorResponse("origin_forbidden", "当前来源不允许访问。", headers, 403);
  if (request.method !== "POST") return errorResponse("method_not_allowed", "只支持 POST。", headers, 405);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || Deno.env.get("SUPABASE_SECRET_KEY");
  if (!supabaseUrl || !anonKey || !serviceKey) {
    return errorResponse("server_not_configured", "Supabase 函数环境尚未配置。", headers, 500);
  }

  const authorization = request.headers.get("Authorization") || "";
  if (!authorization.startsWith("Bearer ")) {
    return errorResponse("authentication_required", "请先使用管理员 GitHub 账号登录。", headers, 401);
  }

  let body;
  try {
    body = await readJsonBody(request, 65536);
  } catch (error) {
    return errorResponse(error.message, "请求格式无效。", headers, 400);
  }
  const action = body?.action;
  const payload = body?.payload || {};
  if (typeof action !== "string" || !action) return errorResponse("unknown_action", "未知管理操作。", headers, 400);

  try {
    stage = "auth-client";
    const authClient = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: authorization } },
    });
    const token = authorization.slice("Bearer ".length).trim();
    stage = "auth-verify";
    const { data: userData, error: authError } = await authClient.auth.getUser(token);
    if (authError || !userData?.user?.id) {
      return errorResponse("authentication_required", "管理员登录已失效，请重新登录。", headers, 401);
    }
    const user = userData.user;
    stage = "github-identity";
    const githubId = githubNumericId(user);
    if (!githubId) return errorResponse("github_required", "管理后台只接受 GitHub 登录。", headers, 403);

    stage = "service-client";
    const service = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    stage = "admin-lookup";
    const { data: admin, error: adminError } = await service
      .from("admin_users")
      .select("role,github_user_id")
      .eq("user_id", user.id)
      .maybeSingle();
    if (adminError) throw adminError;
    if (!admin || String(admin.github_user_id) !== githubId) {
      return errorResponse("admin_required", "此 GitHub 账号不在管理员白名单中。", headers, 403);
    }

    if (action === "me") {
      stage = "me";
      return jsonResponse({ ok: true, data: { role: admin.role, githubUserId: githubId } }, 200, headers);
    }

    if (WRITE_ACTIONS.has(action)) {
      stage = "admin-write";
      const { data, error } = await service.rpc("admin_apply", {
        p_actor: user.id,
        p_action: action,
        p_payload: payload,
      });
      if (error) {
        const code = String(error.message || "");
        const status = code.includes("admin_required") || code.includes("owner_required") ? 403 : 400;
        return errorResponse(code || "admin_action_failed", "管理操作未完成。", headers, status);
      }
      return jsonResponse(data, 200, headers);
    }

    stage = `admin-read-${action}`;
    const data = await readAdminData(service, action, payload);
    return jsonResponse({ ok: true, data }, 200, headers);
  } catch (error) {
    console.error("admin_function_error", { stage, message: String(error?.message || error), code: error?.code });
    const localOrigin = (request.headers.get("origin") || "").startsWith("http://127.0.0.1");
    const safeDetail = String(error?.message || "")
      .replace(/[A-Za-z0-9_-]{32,}/g, "[redacted]")
      .slice(0, 140);
    const message = localOrigin
      ? `管理服务错误（${stage} / ${String(error?.code || error?.name || "unknown")}）：${safeDetail}`
      : "管理服务暂时不可用，请稍后再试。";
    return errorResponse("server_error", message, headers, 500);
  }
});
