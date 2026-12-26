// @ts-nocheck
import { createClient } from "npm:@supabase/supabase-js@2.121.0";
import { reviewCommunityRequest } from "../_shared/review.js";
import {
  corsHeaders,
  errorResponse,
  isAllowedOrigin,
  isUuid,
  jsonResponse,
  readJsonBody,
} from "../_shared/http.js";

const ACTIONS = new Set([
  "rate_album",
  "set_favorite_track",
  "set_tags",
  "clear_album_activity",
  "create_content",
  "update_content",
  "delete_content",
  "set_recommendation_vote",
  "report_content",
  "withdraw_report",
]);

const ERROR_MESSAGES = {
  album_not_found: "没有找到这张专辑。",
  track_not_found: "没有找到这首曲目。",
  content_not_found: "这条内容不存在或已删除。",
  recommendation_not_found: "这条推荐已下线或已合并。",
  invalid_rating: "请为每个评分维度选择 1 到 5 分。",
  invalid_tags: "情绪标签选择无效，请刷新后再试。",
  invalid_memory_year: "记忆年份需要位于专辑发行后至今年之间。",
  invalid_memory: "共同记忆内容无效。",
  invalid_recommendation: "请填写歌手和专辑名称。",
  invalid_report_reason: "请选择举报原因。",
  invalid_request: "请求内容无效。",
  unknown_actor: "匿名身份已失效，请刷新页面。",
};

function databaseError(error, headers) {
  const message = String(error?.message || "");
  if (message.includes("rate_limited")) {
    const retryAfter = Number(error?.details) || 60;
    return errorResponse(
      "rate_limited",
      "操作太频繁，请稍后再试。",
      headers,
      429,
      null,
      retryAfter,
    );
  }
  for (const [code, text] of Object.entries(ERROR_MESSAGES)) {
    if (message.includes(code)) return errorResponse(code, text, headers, 400);
  }
  console.error("community_apply_failed", { message, code: error?.code, details: error?.details });
  return errorResponse("server_error", "服务暂时不可用，请稍后再试。", headers, 500);
}

async function hashIp(request) {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  const ip = forwarded.split(",")[0].trim();
  if (!ip) return null;
  const pepper = Deno.env.get("IP_HASH_PEPPER") || "local-development-pepper";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${ip}:${pepper}`));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (request) => {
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
    return errorResponse("authentication_required", "请先建立访客身份。", headers, 401);
  }

  let body;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    return errorResponse(error.message, "请求格式无效。", headers, 400);
  }

  const action = body?.action;
  const payload = body?.payload;
  const requestId = body?.requestId;
  if (!ACTIONS.has(action)) return errorResponse("unknown_action", "未知操作。", headers, 400);
  if (!isUuid(requestId)) return errorResponse("invalid_request_id", "请求编号无效。", headers, 400);

  const review = reviewCommunityRequest(action, payload);
  if (!review.ok) return errorResponse(review.code, review.message, headers, 422, review.field);
  const effectivePayload = { ...payload, ...(review.normalized || {}) };
  const reviewPayload = action === "create_content" || action === "update_content"
    ? {
        status: review.status,
        ...review.normalized,
        ruleVersion: review.ruleVersion,
      }
    : { ruleVersion: review.ruleVersion };

  try {
    const userClient = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: authorization } },
    });
    const token = authorization.slice("Bearer ".length).trim();
    const { data: userData, error: authError } = await userClient.auth.getUser(token);
    if (authError || !userData?.user?.id) {
      return errorResponse("authentication_required", "访客身份已失效，请刷新页面。", headers, 401);
    }

    const serviceClient = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    let result;
    if (action === "delete_content" || action === "withdraw_report") {
      const contentId = effectivePayload?.contentId;
      if (!isUuid(contentId)) return errorResponse("invalid_request", "内容编号无效。", headers, 400);
      result = await serviceClient.rpc(
        action === "delete_content" ? "delete_own_content_apply" : "withdraw_report_apply",
        { p_actor: userData.user.id, p_content_id: contentId, p_request_id: requestId },
      );
    } else {
      result = await serviceClient.rpc("community_apply", {
        p_actor: userData.user.id,
        p_action: action,
        p_payload: effectivePayload,
        p_request_id: requestId,
        p_review: reviewPayload,
        p_ip_hash: await hashIp(request),
      });
    }
    const { data, error } = result;
    if (error) return databaseError(error, headers);
    return jsonResponse(data, 200, headers);
  } catch (error) {
    console.error("community_function_error", { message: String(error?.message || error) });
    return errorResponse("server_error", "服务暂时不可用，请稍后再试。", headers, 500);
  }
});
