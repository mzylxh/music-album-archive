export const RULE_VERSION = "2026.12.26.2";

export const CONTENT_KINDS = [
  "album_note",
  "disagreement",
  "memory",
  "site_suggestion",
  "recommendation",
];

const CONTROL_CHARS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u;
const ZERO_WIDTH = /[\u200b-\u200d\ufeff]/gu;
const HARD_BLOCK_RULES = [
  { pattern: /(?:https?:\/\/|www\.|[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/iu, message: "请去掉链接或邮箱。" },
  { pattern: /(?:加我(?:微信|qq|vx)|加群|私聊|代购|刷单|返利|免费领取|色情|裸聊|约炮)/iu, message: "这段内容不适合公开展示，请修改后再提交。" },
  { pattern: /(?:傻逼|煞笔|操你|草泥马|去死|滚蛋|贱人|婊子|他妈|妈的|fuck(?:er|ing)?|shit|bitch|asshole|cunt)/iu, message: "请使用不带侮辱或攻击性的表达。" },
  { pattern: /(?:^|\D)1[3-9]\d{9}(?:\D|$)/u, message: "请去掉电话号码。" },
];
const REPORT_REASONS = ["spam", "abuse", "privacy", "copyright", "off_topic", "other"];

function clean(value) {
  if (typeof value !== "string") return "";
  return value.normalize("NFKC").replace(ZERO_WIDTH, "").replace(/\s+/gu, " ").trim();
}

function fixedError(code, field, message) {
  return { ok: false, code, field, message, ruleVersion: RULE_VERSION };
}

function inspectText(field, value) {
  if (CONTROL_CHARS.test(value)) return fixedError("invalid_characters", field, "请输入正常的文字内容。");
  for (const rule of HARD_BLOCK_RULES) {
    if (rule.pattern.test(value)) return fixedError("content_blocked", field, rule.message);
  }
  return null;
}

function decideStatus() {
  return "published";
}

function reviewContent(payload) {
  const kind = typeof payload?.kind === "string" ? payload.kind : "";
  if (!CONTENT_KINDS.includes(kind)) return fixedError("invalid_content_kind", "kind", "内容类型无效。");

  const displayName = clean(payload.displayName) || "匿名听众";
  const displayError = inspectText("displayName", displayName);
  if (displayError) return displayError;

  if (kind === "album_note" || kind === "disagreement" || kind === "site_suggestion") {
    const body = clean(payload.body);
    if (!body) return fixedError("body_required", "body", "请填写内容。");
    const textError = inspectText("body", body);
    if (textError) return textError;
    const normalized = { displayName, body };
    return { ok: true, decision: decideStatus(normalized), normalized, ruleVersion: RULE_VERSION };
  }

  if (kind === "memory") {
    const scene = clean(payload.scene ?? payload.body);
    const year = Number(payload.year);
    const cityKey = clean(payload.cityKey);
    if (!scene) return fixedError("scene_required", "scene", "请填写当时的场景。");
    const sceneError = inspectText("scene", scene);
    if (sceneError) return sceneError;
    if (!Number.isInteger(year) || year < 1900 || year > 2100) {
      return fixedError("invalid_year", "year", "请选择有效的年份。");
    }
    if (!cityKey) return fixedError("city_required", "cityKey", "请填写城市。");
    const cityError = inspectText("cityKey", cityKey);
    if (cityError) return cityError;
    const normalized = { displayName, body: scene, scene, year, cityKey };
    return { ok: true, decision: decideStatus(normalized), normalized, ruleVersion: RULE_VERSION };
  }

  const artist = clean(payload.artist);
  const albumTitle = clean(payload.albumTitle ?? payload.album);
  const reason = clean(payload.reason ?? payload.body);
  if (!artist) return fixedError("artist_required", "artist", "请先写下歌手或乐队。");
  if (!albumTitle) return fixedError("album_required", "albumTitle", "请补上专辑名称。");
  for (const [field, value] of [["artist", artist], ["albumTitle", albumTitle], ["reason", reason]]) {
    const textError = inspectText(field, value);
    if (textError) return textError;
  }
  const normalized = { displayName, body: reason, artist, albumTitle, reason };
  return { ok: true, decision: decideStatus(normalized), normalized, ruleVersion: RULE_VERSION };
}

export function reviewCommunityRequest(action, payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return fixedError("invalid_payload", "payload", "请求内容无效。");
  }
  if (action === "create_content" || action === "update_content") {
    const result = reviewContent(payload);
    if (!result.ok) return result;
    result.status = result.decision === "pending" ? "pending" : "published";
    return result;
  }
  if (action === "report_content") {
    if (!REPORT_REASONS.includes(payload.reason)) return fixedError("invalid_report_reason", "reason", "请选择举报原因。");
    const note = clean(payload.note);
    if (note) {
      const noteError = inspectText("note", note);
      if (noteError) return noteError;
    }
    return { ok: true, normalized: { ...payload, note }, ruleVersion: RULE_VERSION };
  }
  if (action === "set_recommendation_vote" && typeof payload.voted !== "boolean") {
    return fixedError("invalid_vote", "voted", "投票状态无效。");
  }
  return { ok: true, normalized: payload, ruleVersion: RULE_VERSION };
}

export const reviewInternals = { clean };
