"use strict";

const fs = require("node:fs");
const path = require("node:path");
const browserSync = require("browser-sync");

const PREVIEW_DIR = __dirname;
const ROOT = path.resolve(PREVIEW_DIR, "..", "..");
const SHELL_DIR = path.join(PREVIEW_DIR, "shell");
const PREVIEW_ROUTE = "/__preview__";
const HOST = "127.0.0.1";
const PORT = 4173;
const DEFAULT_PAGE = "index.html";

function toPosix(value) {
  return value.split(path.sep).join("/");
}

function resolveStartPage(input) {
  let value = String(input || "").trim();
  if (!value) return `/${DEFAULT_PAGE}`;

  value = value.replace(/\\/g, "/").replace(/^\.\/+/, "").replace(/^\/+/, "");
  try {
    value = decodeURIComponent(value);
  } catch (_) {
    // Keep the raw value; path validation below will report an invalid target.
  }

  const absolute = path.resolve(ROOT, value);
  const relative = path.relative(ROOT, absolute);
  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error("页面路径必须位于工作区内。");
  }

  let stat;
  try {
    stat = fs.statSync(absolute);
  } catch (_) {
    throw new Error(`找不到要预览的页面：${relative}`);
  }
  if (!stat.isFile()) {
    throw new Error(`预览目标不是文件：${relative}`);
  }

  return "/" + relative.split(path.sep).map(encodeURIComponent).join("/");
}

let startPage;
try {
  startPage = resolveStartPage(process.argv[2] || process.env.PREVIEW_PAGE);
} catch (error) {
  console.error(`[dual-preview] ${error.message}`);
  process.exit(1);
}

const watchPatterns = [
  path.join(ROOT, "index.html"),
  path.join(SHELL_DIR, "*.{html,css,js}"),
  path.join(ROOT, "专辑", "**", "*.{html,css,js}"),
  path.join(ROOT, "音乐风格词典", "**", "*.{html,css,js}")
].map(toPosix);

const dashboardQuery = new URLSearchParams({ page: startPage }).toString();
const previewUrl = `http://${HOST}:${PORT}${PREVIEW_ROUTE}/index.html?${dashboardQuery}`;
const instance = browserSync.create("album-archive-dual-preview");

const config = {
  server: {
    baseDir: ROOT,
    index: "index.html",
    routes: {
      [PREVIEW_ROUTE]: SHELL_DIR
    }
  },
  host: HOST,
  listen: HOST,
  port: PORT,
  online: false,
  open: process.env.PREVIEW_NO_OPEN === "1" ? false : "local",
  startPath: `${PREVIEW_ROUTE}/index.html?${dashboardQuery}`,
  ui: false,
  notify: false,
  injectChanges: true,
  ghostMode: {
    clicks: true,
    forms: true,
    scroll: true,
    location: true
  },
  scrollProportionally: true,
  files: watchPatterns,
  ignore: [
    toPosix(path.join(PREVIEW_DIR, "node_modules")),
    toPosix(path.join(PREVIEW_DIR, ".npm-cache"))
  ],
  logPrefix: "Album Archive Preview"
};

try {
  instance.init(config, (error) => {
    if (error) {
      console.error(`[dual-preview] 启动失败：${error.message || error}`);
      process.exit(1);
    }
    console.log(`[dual-preview] 双端同步预览已启动：${previewUrl}`);
    console.log("[dual-preview] 正在监听首页、专辑网页与音乐风格词典的变化。");
  });
} catch (error) {
  console.error(`[dual-preview] 启动失败：${error.message || error}`);
  process.exit(1);
}
