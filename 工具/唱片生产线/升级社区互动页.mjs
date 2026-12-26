import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const toolDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(toolDir, "..", "..");
const albumsDir = path.join(root, "专辑");

function replaceRequired(text, pattern, replacement, label, file) {
  if (!pattern.test(text)) throw new Error(`${file}: 未找到 ${label}`);
  pattern.lastIndex = 0;
  return text.replace(pattern, replacement);
}

function upgrade(file) {
  let text = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  if (text.includes("community/album-bridge.js")) {
    let changed = false;
    if (text.includes("DEMO.trackVotes")) {
      text = text.replaceAll("DEMO.trackVotes", "DEMO.sharedTrackCounts");
      changed = true;
    }
    if (!text.includes("legacyStorageKey: STORAGE_KEY")) {
      const legacyPattern = /(          renderAll,\n          announce,)(\n        \}\);)/;
      if (!legacyPattern.test(text)) throw new Error(`${file}: 已接入社区桥但未找到旧数据入口位置`);
      text = text.replace(legacyPattern, "$1\n          legacyStorageKey: STORAGE_KEY,$2");
      changed = true;
    }
    if (!text.includes("window.AlbumCommunityBridge.decorateReports()")) {
      const selectPattern = /(      function selectMemory\(id\) \{\n        activeMemoryId = id;\n        renderMemoryMap\(\);)(\n      \})/;
      if (selectPattern.test(text)) {
        text = text.replace(selectPattern, "$1\n        if (window.AlbumCommunityBridge?.enabled) window.AlbumCommunityBridge.decorateReports();$2");
        changed = true;
      }
    }
    if (!changed) return false;
    fs.writeFileSync(file, text, "utf8");
    return true;
  }

  const relative = path.relative(root, file).replace(/\\/g, "/");
  const parts = relative.split("/");
  const albumSlug = parts[1];
  const minimumYear = Number(/memoryYear\.min = String\((\d+)\);/.exec(text)?.[1] || 1900);
  if (!albumSlug || !minimumYear) throw new Error(`${relative}: 无法识别专辑或年份`);

  const marker = "      const STORAGE_KEY =";
  const markerIndex = text.indexOf(marker);
  const scriptIndex = text.lastIndexOf("  <script>", markerIndex);
  if (markerIndex < 0 || scriptIndex < 0) throw new Error(`${relative}: 未找到主脚本`);
  const scripts = [
    "  <script src=\"../../../community/vendor/supabase.js\"></script>",
    "  <script src=\"../../../community/config.js\"></script>",
    "  <script src=\"../../../community/core.js\"></script>",
    "  <script src=\"../../../community/album-bridge.js\"></script>",
    "  <script>",
    `    window.AlbumCommunityBridge?.configure({ albumSlug: ${JSON.stringify(albumSlug)}, minimumYear: ${minimumYear} });`,
    "  </script>",
    "",
  ].join("\n");
  text = text.slice(0, scriptIndex) + scripts + text.slice(scriptIndex);

  text = replaceRequired(
    text,
    /(      function loadState\(\) \{\n)/,
    "$1        if (window.AlbumCommunityBridge?.enabled) return window.AlbumCommunityBridge.loadState();\n",
    "loadState",
    relative,
  );
  text = text.replace(
    /(      function selectMemory\(id\) \{\n        activeMemoryId = id;\n        renderMemoryMap\(\);)(\n      \})/,
    "$1\n        if (window.AlbumCommunityBridge?.enabled) window.AlbumCommunityBridge.decorateReports();$2",
  );
  text = replaceRequired(
    text,
    /      function saveState\(\) \{ try \{ localStorage\.setItem\(STORAGE_KEY, JSON\.stringify\(state\)\); \} catch \(_\) \{\} \}/,
    "      function saveState() {\n        if (window.AlbumCommunityBridge?.enabled) { window.AlbumCommunityBridge.saveState(state); return; }\n        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}\n      }",
    "saveState",
    relative,
  );
  text = replaceRequired(
    text,
    /        const rows = TRACKS\.map\(\(track\) => \(\{\n          \.\.\.track,\n          count: state\.trackPick === track\.id \? 1 : 0\n        \}\)\);/,
    "        const sharedCounts = DEMO.sharedTrackCounts && typeof DEMO.sharedTrackCounts === \"object\" ? DEMO.sharedTrackCounts : null;\n        const rows = TRACKS.map((track) => ({\n          ...track,\n          count: sharedCounts ? (Number(sharedCounts[track.id]) || 0) : (state.trackPick === track.id ? 1 : 0)\n        }));",
    "曲目票数",
    relative,
  );
  text = replaceRequired(
    text,
    /              <span class="pending-actions">\n                <button class="button button--small button--primary" type="button" data-action="approve-note" data-id="\$\{escapeHtml\(note\.id\)\}">通过<\/button>\n                <button class="button button--small" type="button" data-action="remove-note" data-id="\$\{escapeHtml\(note\.id\)\}">撤下<\/button>\n              <\/span>/,
    "              ${window.AlbumCommunityBridge?.enabled ? '<span class=\"pending-review\">正在自动复核</span>' : `<span class=\"pending-actions\">\n                <button class=\"button button--small button--primary\" type=\"button\" data-action=\"approve-note\" data-id=\"${escapeHtml(note.id)}\">通过</button>\n                <button class=\"button button--small\" type=\"button\" data-action=\"remove-note\" data-id=\"${escapeHtml(note.id)}\">撤下</button>\n              </span>`}",
    "待审短笺按钮",
    relative,
  );
  text = text.replace(
    'button.textContent = "再点一次清空";',
    'button.textContent = window.AlbumCommunityBridge?.enabled ? "再点一次撤回" : "再点一次清空";',
  );
  text = text.replace(
    'button.textContent = "清空记录";',
    'button.textContent = window.AlbumCommunityBridge?.enabled ? "撤回评分与投票" : "清空记录";',
  );
  text = replaceRequired(
    text,
    /(        clearTimeout\(resetTimer\);\n)(        try \{ localStorage\.removeItem\(STORAGE_KEY\); \} catch \(_\) \{\}\n        window\.location\.reload\(\);)/,
    "$1        if (window.AlbumCommunityBridge?.enabled) {\n          window.AlbumCommunityBridge.clearMine();\n          return;\n        }\n$2",
    "清空记录处理器",
    relative,
  );

  const start = text.lastIndexOf("      renderRatingForm();\n      renderRatingResults();");
  const endMarker = "      updateMemoryControls();\n    })();";
  const end = text.indexOf(endMarker, start);
  if (start < 0 || end < 0) throw new Error(`${relative}: 未找到初始化区`);
  const replacement = `      const renderAll = () => {\n        renderRatingForm();\n        renderRatingResults();\n        renderTrackOptions();\n        renderPickResults();\n        renderTagOptions();\n        renderNoteWall();\n        renderPendingNotes();\n        updateNoteControls();\n        updateDisagreementControls();\n        renderMemoryMap();\n        updateMemoryControls();\n      };\n\n      if (window.AlbumCommunityBridge?.enabled) {\n        document.getElementById(\"reset-demo\").textContent = \"撤回评分与投票\";\n        window.AlbumCommunityBridge.attach({\n          dimensions: DIMENSIONS,\n          DEMO,\n          getState: () => state,\n          setState: (next) => { state = next; },\n          renderAll,\n          announce,\n          legacyStorageKey: STORAGE_KEY,\n        });\n      } else {\n        renderAll();\n      }\n    })();`;
  text = text.slice(0, start) + replacement + text.slice(end + endMarker.length);
  fs.writeFileSync(file, text, "utf8");
  return true;
}

const files = fs.readdirSync(albumsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => path.join(albumsDir, entry.name, "网页", "听众互动.html"))
  .filter((file) => fs.existsSync(file));

let changed = 0;
for (const file of files) {
  if (upgrade(file)) changed += 1;
}
console.log(`社区互动桥升级完成：扫描 ${files.length}，更新 ${changed}。`);
