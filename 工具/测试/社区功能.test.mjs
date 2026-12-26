import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { reviewCommunityRequest, RULE_VERSION } from "../../supabase/functions/_shared/review.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..", "..");

test("普通站点建议通过并立即公开", () => {
  const result = reviewCommunityRequest("create_content", {
    kind: "site_suggestion",
    displayName: "听众甲",
    body: "希望以后增加音乐风格筛选，并补充更多专辑资料。",
  });
  assert.equal(result.ok, true);
  assert.equal(result.status, "published");
  assert.equal(result.ruleVersion, RULE_VERSION);
});

test("链接、邮箱和辱骂在写入前拒绝", () => {
  for (const body of ["请访问 https://example.com/listen", "联系 listener@example.com", "这张专辑真是傻逼内容"]) {
    const result = reviewCommunityRequest("create_content", { kind: "album_note", body });
    assert.equal(result.ok, false);
    assert.equal(result.code, "content_blocked");
    assert.equal(result.ruleVersion, RULE_VERSION);
  }
});

test("边界推广词进入待审而不是直接公开", () => {
  const result = reviewCommunityRequest("create_content", {
    kind: "album_note",
    body: "这张专辑适合商务合作时循环播放，音乐层次很清楚。",
  });
  assert.equal(result.ok, true);
  assert.equal(result.status, "pending");
});

test("推荐理由必须与艺人、专辑或音乐语义相关", () => {
  const accepted = reviewCommunityRequest("create_content", {
    kind: "recommendation", artist: "王菲", albumTitle: "浮躁", reason: "想听 Dream Pop 和飘浮人声的分析。",
  });
  assert.equal(accepted.ok, true);
  const rejected = reviewCommunityRequest("create_content", {
    kind: "recommendation", artist: "王菲", albumTitle: "浮躁", reason: "今天的天气适合去公园散步和买菜。",
  });
  assert.equal(rejected.ok, false);
  assert.equal(rejected.code, "off_topic");
});

test("共同记忆校验年份、城市和场景", () => {
  const accepted = reviewCommunityRequest("create_content", {
    kind: "memory", displayName: "夜行者", year: 2020, cityKey: "上海", scene: "雨夜戴着耳机从头听完。",
  });
  assert.equal(accepted.ok, true);
  const rejected = reviewCommunityRequest("create_content", {
    kind: "memory", year: 1800, cityKey: "上海", scene: "雨夜戴着耳机从头听完。",
  });
  assert.equal(rejected.ok, false);
  assert.equal(rejected.code, "invalid_year");
});

test("举报与投票参数由同一规则入口校验", () => {
  assert.equal(reviewCommunityRequest("report_content", { reason: "spam", note: "重复广告" }).ok, true);
  assert.equal(reviewCommunityRequest("report_content", { reason: "unknown" }).code, "invalid_report_reason");
  assert.equal(reviewCommunityRequest("set_recommendation_vote", { voted: "yes" }).code, "invalid_vote");
  assert.equal(reviewCommunityRequest("withdraw_report", { contentId: "test" }).ok, true);
});

test("全部专辑互动页已接入共享桥和旧数据确认入口", () => {
  const albumsDir = path.join(root, "专辑");
  const pages = fs.readdirSync(albumsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(albumsDir, entry.name, "网页", "听众互动.html"))
    .filter((file) => fs.existsSync(file));
  assert.equal(pages.length, 20);
  for (const file of pages) {
    const text = fs.readFileSync(file, "utf8");
    assert.match(text, /community\/album-bridge\.js/u, file);
    assert.match(text, /AlbumCommunityBridge\.attach/u, file);
    assert.match(text, /legacyStorageKey: STORAGE_KEY/u, file);
    assert.match(text, /window\.AlbumCommunityBridge\?\.enabled/u, file);
  }
});

test("内联脚本均可被 JavaScript 引擎解析", () => {
  const files = [
    path.join(root, "index.html"),
    path.join(root, "听众推荐池", "index.html"),
    ...fs.readdirSync(path.join(root, "专辑"), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => path.join(root, "专辑", entry.name, "网页", "听众互动.html"))
      .filter((file) => fs.existsSync(file)),
  ];
  for (const file of files) {
    const html = fs.readFileSync(file, "utf8");
    for (const match of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/giu)) {
      assert.doesNotThrow(() => new Function(match[1]), `${path.relative(root, file)} 的脚本语法有误`);
    }
  }
});

test("参考种子不导入模拟评分、人数和默认共同记忆", () => {
  const seed = fs.readFileSync(path.join(root, "supabase", "seed.sql"), "utf8");
  assert.match(seed, /insert into public\.albums/u);
  assert.equal((seed.match(/, true\),/gu) || []).length >= 20, true);
  assert.match(seed, /insert into public\.album_tracks/u);
  assert.match(seed, /豆瓣公开短评摘录/u);
  assert.doesNotMatch(seed, /listenerTotal|ratingCounts|default_memories|d-memory-/u);
  assert.match(seed, /站内策展种子/u);
});

test("数据库默认拒绝浏览器直接写表并只给 service_role 写函数权限", () => {
  const dir = path.join(root, "supabase", "migrations");
  const sql = fs.readdirSync(dir).filter((name) => name.endsWith(".sql")).map((name) => fs.readFileSync(path.join(dir, name), "utf8")).join("\n");
  assert.match(sql, /revoke all on all tables in schema public from anon, authenticated/u);
  assert.match(sql, /revoke all on function public\.community_apply[\s\S]+grant execute on function public\.community_apply[\s\S]+to service_role/u);
  assert.match(sql, /revoke all on function public\.admin_apply[\s\S]+to service_role/u);
  assert.match(sql, /grant execute on function public\.delete_own_content_apply[\s\S]+to service_role/u);
  assert.match(sql, /get_recommendation_pool[\s\S]+to anon, authenticated/u);
  assert.match(sql, /alter table public\.content_items enable row level security/u);
});

test("公开配置不包含后端密钥", () => {
  const config = fs.readFileSync(path.join(root, "community", "config.js"), "utf8");
  assert.doesNotMatch(config, /service_role|sb_secret_|eyJ/u);
  assert.match(config, /enabled: true/u);
});
