export const RULE_VERSION = "2026.12.26.1";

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
  { pattern: /(?:加我(?:微信|qq|vx)|加群|私聊|代购|刷单|返利|免费领取|裸聊|约炮)/iu, message: "这段内容不适合公开展示，请修改后再提交。" },
  { pattern: /(?:傻逼|煞笔|操你|草泥马|去死|滚蛋|贱人|婊子|他妈|妈的|fuck(?:er|ing)?|shit|bitch|asshole|cunt)/iu, message: "请使用不带侮辱或攻击性的表达。" },
  { pattern: /(?:^|\D)1[3-9]\d{9}(?:\D|$)/u, message: "请去掉电话号码。" },
  { pattern: /(.)\1{9,}/u, message: "文字里有异常重复，请改得自然一些。" },
];
const RELEVANCE = /(?:唱片|专辑|音乐|歌|曲|风格|词典|档案|网站|页面|首页|推荐|留言|栏目|内容|资料|互动|封面|视觉|文字|字体|排版|体验|功能|建议|希望|增加|补充|收录|歌手|乐队|声音|旋律|乐评|评分|人声|编曲|制作|演奏|album|music|record|song|artist|website|page|dictionary|recommend|listen|pop|rock|jazz|hip.?hop|electronic|folk|metal|punk|soul|funk|blues|classical|ambient|indie|dream.?pop)/iu;
const SUSPICIOUS = /(?:互关|引流|低价|内部渠道|点击主页|联系客服|商务合作)/iu;

function codePointLength(value) {
  return Array.from(value).length;
}

function clean(value, maxLength) {
  if (typeof value !== "string") return "";
  const normalized = value.normalize("NFKC").replace(ZERO_WIDTH, "").replace(/\s+/gu, " ").trim();
  return Array.from(normalized).slice(0, maxLength).join("");
}

function compact(value) {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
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

function reasonRelatesToAlbum(reason, artist, album) {
  if (!reason) return true;
  if (RELEVANCE.test(reason)) return true;
  const compactReason = compact(reason);
  const compactArtist = compact(artist);
  const compactAlbum = compact(album);
  if (compactArtist.length >= 2 && compactReason.includes(compactArtist)) return true;
  if (compactAlbum.length >= 2 && compactReason.includes(compactAlbum)) return true;
  const latinTokens = `${artist} ${album}`.toLowerCase().match(/[a-z0-9]{4,}/g) || [];
  const lowerReason = reason.toLowerCase();
  return latinTokens.some((token) => lowerReason.includes(token));
}

function decideStatus(normalized) {
  const combined = Object.values(normalized).filter((value) => typeof value === "string").join(" ");
  if (SUSPICIOUS.test(combined)) return "pending";
  const symbols = Array.from(combined).filter((character) => /\p{S}/u.test(character)).length;
  if (combined.length >= 24 && symbols / combined.length > 0.28) return "pending";
  return "published";
}

function reviewContent(payload) {
  const kind = typeof payload?.kind === "string" ? payload.kind : "";
  if (!CONTENT_KINDS.includes(kind)) return fixedError("invalid_content_kind", "kind", "内容类型无效。");

  const displayName = clean(payload.displayName, 18) || "匿名听众";
  const displayError = inspectText("displayName", displayName);
  if (displayError) return displayError;

  if (kind === "album_note" || kind === "disagreement" || kind === "site_suggestion") {
    const limit = kind === "album_note" || kind === "site_suggestion" ? 160 : 140;
    const body = clean(payload.body, limit);
    const length = codePointLength(body);
    if (length < 2) return fixedError("too_short", "body", "内容太短，请至少写一句完整的话。");
    const textError = inspectText("body", body);
    if (textError) return textError;
    if (kind === "site_suggestion" && !RELEVANCE.test(body)) {
      return fixedError("off_topic", "body", "留言需要与唱片档案、音乐、专辑或网站建议有关。");
    }
    const normalized = { displayName, body };
    return { ok: true, decision: decideStatus(normalized), normalized, ruleVersion: RULE_VERSION };
  }

  if (kind === "memory") {
    const scene = clean(payload.scene ?? payload.body, 120);
    const year = Number(payload.year);
    const cityKey = clean(payload.cityKey, 80);
    if (codePointLength(scene) < 2) return fixedError("too_short", "scene", "请写下一段具体的共同记忆。");
    const textError = inspectText("scene", scene);
    if (textError) return textError;
    if (!Number.isInteger(year) || year < 1900 || year > 2100) {
      return fixedError("invalid_year", "year", "请选择有效的年份。");
    }
    if (!cityKey) return fixedError("city_required", "cityKey", "请选择城市。");
    const normalized = { displayName, body: scene, scene, year, cityKey };
    return { ok: true, decision: decideStatus(normalized), normalized, ruleVersion: RULE_VERSION };
  }

  const artist = clean(payload.artist, 60);
  const albumTitle = clean(payload.albumTitle ?? payload.album, 80);
  const reason = clean(payload.reason ?? payload.body, 80);
  if (!artist) return fixedError("artist_required", "artist", "请先写下歌手或乐队。");
  if (!albumTitle) return fixedError("album_required", "albumTitle", "请补上专辑名称。");
  if (artist.toLowerCase() === albumTitle.toLowerCase()) {
    return fixedError("artist_album_same", "albumTitle", "歌手和专辑看起来相同，请检查一下。");
  }
  for (const [field, value] of [["artist", artist], ["albumTitle", albumTitle], ["reason", reason]]) {
    const textError = inspectText(field, value);
    if (textError) return textError;
  }
  if (reason && codePointLength(reason) < 3) return fixedError("too_short", "reason", "推荐理由太短，可以多写一点具体感受。");
  if (reason && !reasonRelatesToAlbum(reason, artist, albumTitle)) {
    return fixedError("off_topic", "reason", "推荐理由与这张专辑的关联还不够清楚。");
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
    const reasons = ["spam", "abuse", "privacy", "copyright", "off_topic", "other"];
    if (!reasons.includes(payload.reason)) return fixedError("invalid_report_reason", "reason", "请选择举报原因。");
    const note = clean(payload.note, 300);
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

export const reviewInternals = { clean, compact, codePointLength };
