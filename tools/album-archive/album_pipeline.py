#!/usr/bin/env python3
from __future__ import annotations

import argparse
import glob
import hashlib
import html
import json
import os
import re
import shutil
import subprocess
import sys
import time
import unicodedata
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Iterable

ROOT = Path(__file__).resolve().parents[2]
TOOL = Path(__file__).resolve().parent
TEMPLATES = TOOL / "templates"
PROMPTS = TOOL / "prompts"
MANIFEST_PATH = ROOT / "albums" / "manifest.json"
DIMENSIONS = [
    {"key": "replayDesire", "label": "重听意愿", "hint": "现在还想不想再听一遍。"},
    {"key": "emotionalImpact", "label": "情绪冲击", "hint": "第一次听时是否出现明显反应。"},
    {"key": "durability", "label": "耐听度", "hint": "多听几遍后是否掉分。"},
    {"key": "albumCohesion", "label": "专辑整体感", "hint": "整张作品是否形成完整结构。"},
    {"key": "memorability", "label": "记忆点", "hint": "是否留下可记住的旋律、氛围、歌词或段落。"},
    {"key": "novelty", "label": "新鲜与独特", "hint": "是否提供此前没有听过的内容或角度。"},
    {"key": "situationalCompanionship", "label": "场景陪伴", "hint": "是否贴合这一年的某些真实时刻。"},
    {"key": "afterglow", "label": "后劲", "hint": "听完后是否还会回想、搜索或想与人讨论。"}
]
DIMENSION_BY_LABEL = {item["label"]: item["key"] for item in DIMENSIONS}
DEFAULT_THEME = {
    "active": "editorial",
    "palette": {"paper": "#F8F4ED", "ink": "#27201E", "inkSoft": "#655E59", "accent": "#A45F53", "accentSoft": "#E2A68C", "highlight": "#F9BAA5", "mist": "#DFE9EC", "wash": "#EEF4F5"},
    "fonts": {"display": "Bodoni Moda", "editorial": "Instrument Serif", "serifCn": "Noto Serif SC", "body": "Noto Sans SC", "mono": "IBM Plex Mono"}
}
PLACEHOLDERS = ("资料不足", "待补", "待填写", "待生成", "暂不展示")
SECTION_RE = re.compile(r"(?m)^##\s+(\d{2})\s+(.+?)\s*$")
SUBHEAD_RE = re.compile(r"(?m)^###\s+(.+?)\s*$")
FIELD_RE = re.compile(r"(?m)^\s*-\s+([^：:\n\[\]]+?)[：:]\s*(.*?)\s*$")
LINK_RE = re.compile(r"\[([^\]]+)\]\((https?://[^)]+)\)")


class PipelineError(RuntimeError):
    pass


def now_iso() -> str:
    return datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds")


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8-sig")


def write_text(path: Path, value: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(value, encoding="utf-8")


def load_json(path: Path, default: Any = None) -> Any:
    return json.loads(read_text(path)) if path.exists() else default


def save_json(path: Path, value: Any) -> None:
    write_text(path, json.dumps(value, ensure_ascii=False, indent=2) + "\n")


def is_placeholder(value: str) -> bool:
    return any(marker in value for marker in PLACEHOLDERS)


def clean(value: str) -> str:
    value = (value or "").strip()
    return "" if not value or is_placeholder(value) else value


def md_inline(value: str) -> str:
    value = value or ""
    links: list[str] = []
    def hide(match: re.Match[str]) -> str:
        label = html.escape(match.group(1), quote=False)
        url = html.escape(match.group(2), quote=False)
        links.append(f'<a href="{url}" target="_blank" rel="noreferrer">{label}</a>')
        return f"\x00L{len(links)-1}\x00"
    value = LINK_RE.sub(hide, value)
    value = html.escape(value, quote=False)
    value = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", value)
    value = re.sub(r"(^|[^*])\*([^*]+)\*", r"\1<em>\2</em>", value)
    for index, link in enumerate(links):
        value = value.replace(f"\x00L{index}\x00", link)
    return value


def split_sections(text: str) -> dict[str, dict[str, str]]:
    matches = list(SECTION_RE.finditer(text))
    result: dict[str, dict[str, str]] = {}
    for index, match in enumerate(matches):
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        result[match.group(1)] = {"title": match.group(2).strip(), "body": text[match.end():end].strip()}
    return result


def split_subheads(body: str) -> list[tuple[str, str]]:
    matches = list(SUBHEAD_RE.finditer(body))
    result: list[tuple[str, str]] = []
    for index, match in enumerate(matches):
        end = matches[index + 1].start() if index + 1 < len(matches) else len(body)
        result.append((match.group(1).strip(), body[match.end():end].strip()))
    return result


def fields(body: str) -> dict[str, str]:
    result: dict[str, str] = {}
    for line in body.splitlines():
        match = FIELD_RE.match(line)
        if match:
            result[match.group(1).strip()] = match.group(2).strip()
    return result


def paragraphs(body: str) -> list[str]:
    lines = []
    for line in body.splitlines():
        stripped = line.strip()
        if not stripped:
            lines.append("")
        elif not stripped.startswith("#") and not stripped.startswith("- "):
            lines.append(stripped)
    chunks = re.split(r"\n\s*\n", "\n".join(lines))
    return [clean(" ".join(chunk.split())) for chunk in chunks if clean(" ".join(chunk.split()))]


def track_from_block(number: str, title: str, body: str) -> dict[str, Any]:
    found: dict[str, list[str]] = {}
    transition = ""
    current = ""
    for line in body.splitlines():
        match = re.match(r"^\*\*(元素|表达|文学|衔接)\*\*\s*(.*)$", line)
        if match:
            current = match.group(1)
            found[current] = []
            if current == "衔接":
                transition = match.group(2).strip()
        elif current:
            found[current].append(line)
    values = {key: clean("\n".join(lines)) for key, lines in found.items()}
    return {"number": number, "title": clean(title), "music": values.get("元素", ""), "meaning": values.get("表达", ""), "literature": values.get("文学", ""), "transitionLabel": transition or f"{number} → 结束", "transition": values.get("衔接", "")}

def parse_copy(path: Path) -> dict[str, Any]:
    text = read_text(path)
    sec = split_sections(text)
    if not sec:
        raise PipelineError(f"没有识别到八段式章节：{path}")
    meta = fields(sec.get("00", {}).get("body", ""))
    art_body = sec.get("01", {}).get("body", "")
    art_fields = fields(art_body)
    artist_body = sec.get("02", {}).get("body", "")
    artist_sub = {name: chunk for name, chunk in split_subheads(artist_body)}
    artist_fields = fields(artist_sub.get("艺人档案", ""))
    make_body = sec.get("03", {}).get("body", "")
    make_sub = {name: chunk for name, chunk in split_subheads(make_body)}
    metrics_body = make_sub.get("制作档案", "")
    make_fields = fields(metrics_body or make_body)
    timeline = []
    if "创作时间线" in make_sub:
        timeline = paragraphs(make_sub["创作时间线"]) or [line[2:].strip() for line in make_sub["创作时间线"].splitlines() if line.strip().startswith("- ")]
    style_body = sec.get("04", {}).get("body", "")
    style_sub = {name: chunk for name, chunk in split_subheads(style_body)}
    style_fields = fields(style_body)
    terms = [item.strip() for item in re.split(r"[｜|,，]", style_fields.get("风格词条", "")) if item.strip() and not is_placeholder(item)]
    tracks = []
    for heading, block in split_subheads(sec.get("05", {}).get("body", "")):
        match = re.match(r"(\d{1,2})\s*[/｜]\s*(.+)", heading)
        if match:
            tracks.append(track_from_block(match.group(1).zfill(2), match.group(2).strip(), block))
    reviews = []
    overall = ""
    for heading, block in split_subheads(sec.get("06", {}).get("body", "")):
        if heading == "综合判断":
            overall = " ".join(paragraphs(block))
            continue
        parts = re.split(r"\s*[｜|]\s*", heading, maxsplit=1)
        review_fields = fields(block)
        url_match = LINK_RE.search(review_fields.get("链接", "")) or LINK_RE.search(block)
        reviews.append({"source": parts[0].strip(), "score": parts[1].strip() if len(parts) > 1 else "", "tag": review_fields.get("标签", ""), "quote": review_fields.get("英文评语", ""), "translation": review_fields.get("中文翻译", ""), "summary": review_fields.get("评语", "") or " ".join(paragraphs(block)), "credit": review_fields.get("作者、年份", review_fields.get("作者", "")), "url": url_match.group(2) if url_match else ""})
    if not reviews:
        overall = overall or " ".join(paragraphs(sec.get("06", {}).get("body", "")))
    personal_body = sec.get("07", {}).get("body", "")
    personal_sub = {name: chunk for name, chunk in split_subheads(personal_body)}
    rating_fields = fields(personal_sub.get("作者八项评分", personal_body))
    scores = {key: None for key in DIMENSION_BY_LABEL.values()}
    for label, key in DIMENSION_BY_LABEL.items():
        raw = rating_fields.get(label, "").strip()
        if raw.isdigit() and 1 <= int(raw) <= 5:
            scores[key] = int(raw)
    sources = [{"label": m.group(1), "url": m.group(2)} for m in LINK_RE.finditer(sec.get("08", {}).get("body", ""))]
    return {"path": str(path), "meta": meta, "artwork": {"title": sec.get("01", {}).get("title", "视觉设计"), "paletteTitle": art_fields.get("色彩模块标题", "色彩元素"), "paragraphs": paragraphs(art_body)}, "artist": {"title": sec.get("02", {}).get("title", "艺人背景"), "paragraphs": paragraphs(artist_sub.get("艺人背景正文", artist_body)), "profile": artist_fields}, "making": {"title": sec.get("03", {}).get("title", "创作故事"), "paragraphs": paragraphs(make_sub.get("创作故事正文", make_body)), "metrics": make_fields, "timeline": [x for x in timeline if clean(x)]}, "style": {"title": sec.get("04", {}).get("title", "音乐风格、表现内容、情感与价值观"), "terms": terms, "sound": paragraphs(style_sub.get("声音", "")), "content": paragraphs(style_sub.get("内容", "")), "emotion": paragraphs(style_sub.get("情感", "")), "values": paragraphs(style_sub.get("价值观", ""))}, "tracks": tracks, "reviews": reviews, "reviewOverall": overall, "personal": {"scores": scores, "summary": rating_fields.get("作者评分总述", ""), "body": " ".join(paragraphs(personal_sub.get("第一人称评价正文", "")))}, "sources": sources, "sections": sec, "raw": text}


def _hex_luminance(value: str) -> float:
    value = value.lstrip("#")
    if len(value) != 6:
        return 0.0
    rgb = [int(value[index:index + 2], 16) / 255 for index in (0, 2, 4)]
    linear = [channel / 12.92 if channel <= 0.03928 else ((channel + 0.055) / 1.055) ** 2.4 for channel in rgb]
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]


def _contrast_ratio(first: str, second: str) -> float:
    high, low = sorted((_hex_luminance(first), _hex_luminance(second)), reverse=True)
    return (high + 0.05) / (low + 0.05)


def _rgb_channels(value: str) -> list[int]:
    value = value.lstrip("#")
    if len(value) != 6:
        return [0, 0, 0]
    return [int(value[index:index + 2], 16) for index in (0, 2, 4)]


def _mix_hex(first: str, second: str, first_weight: float) -> str:
    weight = min(1.0, max(0.0, first_weight))
    first_rgb = _rgb_channels(first)
    second_rgb = _rgb_channels(second)
    return "#" + "".join(
        f"{round(a * weight + b * (1 - weight)):02X}"
        for a, b in zip(first_rgb, second_rgb)
    )


def _minimum_contrast(value: str, backgrounds: list[str]) -> float:
    return min((_contrast_ratio(value, background) for background in backgrounds), default=21.0)


def _ensure_contrast(value: str, backgrounds: list[str], target: float = 5.2) -> str:
    if _minimum_contrast(value, backgrounds) + 0.01 >= target:
        return value
    rgb = _rgb_channels(value)
    darkened = [
        "#" + "".join(f"{round(channel * factor):02X}" for channel in rgb)
        for factor in [index / 100 for index in range(98, 1, -2)]
    ]
    lightened = [
        "#" + "".join(f"{round(channel + (255 - channel) * amount):02X}" for channel in rgb)
        for amount in [index / 50 for index in range(1, 51)]
    ]
    for candidate in darkened + lightened:
        if _minimum_contrast(candidate, backgrounds) + 0.01 >= target:
            return candidate
    candidates = [value] + darkened + lightened
    return max(candidates, key=lambda candidate: _minimum_contrast(candidate, backgrounds))


def normalize_theme(theme: dict[str, Any] | None) -> dict[str, Any]:
    incoming = theme or {}
    palette = dict(DEFAULT_THEME["palette"])
    palette.update(incoming.get("palette") or {})
    fonts = dict(DEFAULT_THEME["fonts"])
    fonts.update(incoming.get("fonts") or {})
    paper = palette.get("paper", "#FFFFFF")
    wash = palette.get("wash", paper)
    mist = palette.get("mist", paper)
    muted_surface = _mix_hex(mist, paper, 0.24)
    text_surfaces = [paper, wash, muted_surface]
    ink = _ensure_contrast(palette.get("ink", "#000000"), text_surfaces, 7.0)
    palette["ink"] = ink
    palette["inkSoft"] = _ensure_contrast(palette.get("inkSoft", ink), text_surfaces, 5.2)
    palette["accent"] = _ensure_contrast(palette.get("accent", ink), text_surfaces, 5.2)
    palette["highlight"] = _ensure_contrast(palette.get("highlight", paper), [ink], 5.2)
    return {"active": incoming.get("active", "editorial"), "palette": palette, "fonts": fonts, "cover": incoming.get("cover", "assets/cover.jpg"), "artist": incoming.get("artist", "assets/artist.jpg")}


def validate_model(model: dict[str, Any], strict: bool = False) -> list[str]:
    issues = []
    for label in ("浏览器标题", "首屏小标题", "首屏主标题", "Year", "Tracks"):
        if not model["meta"].get(label) or is_placeholder(model["meta"].get(label, "")):
            issues.append(f"首屏字段“{label}”尚未填写。")
    if not model["tracks"]:
        issues.append("没有识别到标准版曲目。")
    for track in model["tracks"]:
        for key, label in (("music", "元素"), ("meaning", "表达"), ("literature", "文学"), ("transition", "衔接")):
            if not track[key].strip():
                issues.append(f'{track["number"]} {track["title"]} 的“{label}”为空。')
    if not model["sources"]:
        issues.append("资料来源为空。")
    if not model["reviews"]:
        issues.append("乐评资料为空。")
    if strict:
        return issues
    return issues


def critical_issues(issues: list[str]) -> list[str]:
    optional = ("乐评资料为空", "音乐风格与主题正文为空")
    return [issue for issue in issues if not any(marker in issue for marker in optional)]


def _clean_research_cell(value: str) -> str:
    return re.sub(r"[*_`]+", "", value).strip()


def _research_field_value(dossier: str, label: str) -> str:
    wanted = _clean_research_cell(label)
    for line in dossier.splitlines():
        bullet = re.match(r"^\s*[-*]\s*(.+?)\s*[：:]\s*(.+?)\s*$", line)
        if bullet and _clean_research_cell(bullet.group(1)) == wanted:
            return _clean_research_cell(bullet.group(2))
        table = re.match(r"^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|", line)
        if table and _clean_research_cell(table.group(1)) == wanted:
            return _clean_research_cell(table.group(2))
    return ""


def _research_release_value(dossier: str) -> str:
    for line in dossier.splitlines():
        bullet = re.match(r"^\s*[-*]\s*(.+?)\s*[：:]\s*(.+?)\s*$", line)
        if bullet:
            label = _clean_research_cell(bullet.group(1))
            if "发行日期" in label or "发行年份" in label:
                value = _clean_research_cell(bullet.group(2))
                if value and not is_placeholder(value):
                    return value
        table = re.match(r"^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|", line)
        if table:
            label = _clean_research_cell(table.group(1))
            if label == "年份" or "发行日期" in label or "发行年份" in label:
                value = _clean_research_cell(table.group(2))
                if value and not is_placeholder(value):
                    return value
    return ""


def research_issues(album_dir: Path) -> list[str]:
    dossier_path = album_dir / "research" / "research-dossier.md"
    sources_path = album_dir / "references" / "sources.md"
    issues: list[str] = []
    if not dossier_path.exists():
        return ["研究档案不存在。"]
    if not sources_path.exists():
        return ["来源索引不存在。"]
    dossier = read_text(dossier_path)
    sources = read_text(sources_path)
    for label in ("艺人", "专辑"):
        value = _research_field_value(dossier, label)
        if not value or is_placeholder(value):
            issues.append(f"研究档案的“{label}”为空。")
    if not _research_release_value(dossier):
        issues.append("研究档案没有明确的发行日期或年份。")
    template_markers = (
        "（列出标准版曲序",
        "（记录封面",
        "（只写与理解本专辑有关的背景",
        "（录音、制作、合作、发行与公开采访",
        "（区分可命名的风格类型",
        "（按曲序记录声音元素",
        "（机构、原始分数",
        "（每条来源标注日期",
        "（资料冲突、未核实说法",
    )
    if any(marker in dossier for marker in template_markers):
        issues.append("研究档案仍是未填写的模板。")
    if len(re.sub(r"\s+", "", dossier)) < 800:
        issues.append("研究档案内容过短，尚未形成可用研究。")
    if not re.search(r"(?m)^\|\s*0?1\s*\|", dossier):
        issues.append("研究档案缺少标准版曲序表。")
    raw_urls = re.findall(r"https?://[^\s<>\"']+", sources)
    source_urls = {
        url.rstrip(".,;）)")
        for url in raw_urls
        if "example.com" not in url and "example.org" not in url
    }
    if len(source_urls) < 3:
        issues.append("来源索引少于 3 条可点击来源。")
    return issues


def run_research_and_validate(album_dir: Path, values: dict[str, Any]) -> None:
    write_state(album_dir, stage="research")
    run_codex("research", album_dir, PROMPTS / "research.md", values)
    issues = research_issues(album_dir)
    if issues:
        write_state(album_dir, stage="research")
        details = "\n".join(f" - {issue}" for issue in issues)
        raise PipelineError(
            "研究阶段没有形成可用母稿，已停止，不会运行 editorial。\n"
            f"{details}\n"
            "请检查 research.log、恢复资料来源后重新运行 resume。"
        )
    write_state(album_dir, stage="research-complete")


def load_manifest() -> dict[str, Any]:
    return load_json(MANIFEST_PATH, {"version": 1, "albums": []})


def save_manifest(manifest: dict[str, Any]) -> None:
    save_json(MANIFEST_PATH, manifest)


def find_entry(manifest: dict[str, Any], slug: str) -> dict[str, Any] | None:
    return next((item for item in manifest.get("albums", []) if item.get("slug") == slug), None)


def slugify(artist: str, album: str, year: str | None, override: str | None) -> str:
    if override:
        return re.sub(r"[^a-z0-9-]+", "-", override.lower()).strip("-")
    raw = f"{artist}-{album}" + (f"-{year}" if year else "")
    normalized = re.sub(r"[^a-z0-9]+", "-", raw.lower()).strip("-")
    return normalized if len(normalized) >= 3 else "album-" + hashlib.sha1(raw.encode()).hexdigest()[:8]


def state_path(album_dir: Path) -> Path:
    return album_dir / "content" / ".album-state.json"


def write_state(album_dir: Path, **updates: Any) -> None:
    state = load_json(state_path(album_dir), {}) or {}
    state.update(updates)
    state["updatedAt"] = now_iso()
    save_json(state_path(album_dir), state)


def render_template(text: str, values: dict[str, Any]) -> str:
    for key, value in values.items():
        text = text.replace("{" + key + "}", str(value))
    return text


def find_codex() -> str:
    configured = os.environ.get("ALBUM_CODEX", "").strip()
    if configured and Path(configured).is_file():
        return configured
    path = shutil.which("codex")
    if path:
        return path
    candidates: list[Path] = []
    for base in (Path(os.environ.get("ProgramFiles", r"C:\Program Files")) / "WindowsApps", Path(os.environ.get("LOCALAPPDATA", "")) / "Microsoft" / "WindowsApps"):
        if base.exists():
            candidates.extend(base.glob("OpenAI.Codex_*/app/resources/codex.exe"))
            candidates.extend(base.glob("codex.exe"))
    if candidates:
        return str(max(candidates, key=lambda item: item.stat().st_mtime))
    try:
        package = subprocess.run(
            ["powershell.exe", "-NoProfile", "-Command", "(Get-AppxPackage -Name 'OpenAI.Codex' | Sort-Object Version -Descending | Select-Object -First 1).InstallLocation"],
            capture_output=True, text=True, timeout=15
        )
        location = package.stdout.strip()
        candidate = Path(location) / "app" / "resources" / "codex.exe"
        if candidate.is_file():
            return str(candidate)
    except Exception:
        pass
    raise PipelineError("找不到 Codex CLI。请把 codex.exe 加入 PATH，或设置 ALBUM_CODEX 环境变量。")


def find_git() -> str:
    configured = os.environ.get("ALBUM_GIT", "").strip()
    if configured and Path(configured).is_file():
        return configured
    path = shutil.which("git")
    if path:
        return path
    home = Path.home()
    local_app = Path(os.environ.get("LOCALAPPDATA", str(home / "AppData" / "Local")))
    program_files = Path(os.environ.get("ProgramFiles", r"C:\Program Files"))
    program_files_x86 = Path(os.environ.get("ProgramFiles(x86)", r"C:\Program Files (x86)"))
    candidates: list[Path] = []
    for candidate in (
        program_files / "Git" / "cmd" / "git.exe",
        program_files / "Git" / "bin" / "git.exe",
        program_files_x86 / "Git" / "cmd" / "git.exe",
        local_app / "Programs" / "Git" / "cmd" / "git.exe",
        local_app / "Programs" / "Git" / "bin" / "git.exe",
        home / "scoop" / "shims" / "git.exe",
        home / "scoop" / "apps" / "git" / "current" / "cmd" / "git.exe",
        Path(os.environ.get("ChocolateyInstall", r"C:\ProgramData\chocolatey")) / "bin" / "git.exe",
    ):
        if candidate.is_file():
            candidates.append(candidate)
    patterns = (
        str(home / ".cache" / "codex-runtimes" / "*" / "dependencies" / "native" / "git" / "cmd" / "git.exe"),
        str(home / ".cache" / "codex-runtimes" / "*" / "dependencies" / "native" / "git" / "bin" / "git.exe"),
        str(home / ".codex" / "runtimes" / "*" / "dependencies" / "native" / "git" / "cmd" / "git.exe"),
        str(local_app / "GitHubDesktop" / "app-*" / "resources" / "app" / "git" / "cmd" / "git.exe"),
    )
    for pattern in patterns:
        for match in glob.glob(pattern):
            match_path = Path(match)
            if match_path.is_file():
                candidates.append(match_path)
    if candidates:
        unique = {str(candidate): candidate for candidate in candidates}
        return str(max(unique.values(), key=lambda item: item.stat().st_mtime))
    raise PipelineError("找不到 Git。请安装 Git、把 git.exe 加入 PATH，或设置 ALBUM_GIT 环境变量指向 git.exe。")


def git_command(*args: str) -> list[str]:
    return [find_git(), *args]


def read_progress_lines(path: Path, seen_count: int) -> tuple[list[str], int]:
    if not path.exists():
        return [], seen_count
    raw_lines = read_text(path).splitlines()
    lines = []
    for line in raw_lines:
        value = re.sub(r"^\s*[-*•]\s*", "", line).strip()
        if value and not value.startswith("#"):
            lines.append(value[:180])
    if len(lines) < seen_count:
        seen_count = 0
    return lines[seen_count:], len(lines)


def report_codex_progress(stage: str, progress_path: Path, seen_count: int) -> int:
    new_lines, seen_count = read_progress_lines(progress_path, seen_count)
    label = "发现" if stage == "research" else "进展"
    for line in new_lines:
        print(f"[Codex] {stage} {label}：{line}", flush=True)
    return seen_count


def codex_timeout_seconds(stage: str) -> int:
    name = stage.strip().lower()
    raw = os.environ.get(f"ALBUM_CODEX_{name.upper()}_TIMEOUT") or os.environ.get("ALBUM_CODEX_TIMEOUT")
    default = 5400 if name == "research" else 3600
    if not raw:
        return default
    try:
        value = int(raw)
    except ValueError as error:
        raise PipelineError(f"Codex 超时设置必须是整数秒：{raw}") from error
    if value < 60:
        raise PipelineError("Codex 超时不能少于 60 秒。")
    return value


NETWORK_ERROR_MARKERS = (
    "connection reset", "connection refused", "failed to connect", "could not connect",
    "unable to access", "recv failure", "send failure", "network is unreachable", "network error",
    "error sending request", "stream disconnected", "connection closed", "unexpected eof",
    "timed out", "timeout", "etimedout", "econnreset", "enotfound", "econnrefused",
    "dns", "lookup address", "resolve host", "temporary failure in name resolution",
    "ssl error", "tls error", "handshake", "upstream", "service unavailable",
    "bad gateway", "gateway timeout", "too many requests", "rate limit", "overloaded",
)


def network_retry_settings() -> tuple[int, int]:
    raw_wait = os.environ.get("ALBUM_NETWORK_RETRY_WAIT", "60")
    raw_count = os.environ.get("ALBUM_NETWORK_RETRY_COUNT", "3")
    try:
        wait_seconds = max(0, int(raw_wait))
        retry_count = max(0, int(raw_count))
    except ValueError as error:
        raise PipelineError("网络重试设置必须是整数秒/次数。") from error
    return wait_seconds, retry_count


def is_network_error(text: str) -> bool:
    lower = text.lower()
    return any(marker in lower for marker in NETWORK_ERROR_MARKERS)


def run_with_network_retry(command: list[str], cwd: Path, label: str = "命令") -> subprocess.CompletedProcess[str]:
    wait_seconds, max_retries = network_retry_settings()
    retries = 0
    while True:
        completed = subprocess.run(command, cwd=str(cwd), text=True, capture_output=True)
        if completed.returncode == 0 or retries >= max_retries:
            return completed
        output = f"{completed.stdout}\n{completed.stderr}"
        if not is_network_error(output):
            return completed
        retries += 1
        print(f"[网络重试] {label} 遇到连接问题，等待 {wait_seconds} 秒后自动重试（{retries}/{max_retries}）…", flush=True)
        time.sleep(wait_seconds)


def codex_command(album_dir: Path, last_path: Path, session_id: str = "") -> list[str]:
    command = [
        find_codex(), "exec", "-C", str(album_dir), "-s", "workspace-write",
        "-c", 'approval_policy="never"', "--output-last-message", str(last_path),
    ]
    if session_id:
        command.extend(["resume", session_id])
    return command


def extract_codex_session_id(text: str) -> str:
    match = re.search(r"session id:\s*([0-9a-f-]{36})", text, re.IGNORECASE)
    return match.group(1) if match else ""


def read_log_head(path: Path, limit: int = 65536) -> str:
    try:
        with path.open("r", encoding="utf-8", errors="replace") as handle:
            return handle.read(limit)
    except OSError:
        return ""


def codex_continuation_prompt(stage: str) -> str:
    if stage == "research":
        return (
            "继续上一次 research 会话，不要从头重做。先检查当前目录里已下载的素材、"
            "logs/research-progress.md 和已有文件，立即把已经核实的内容落盘并补全 "
            "research/research-dossier.md、references/sources.md、research/gaps.md；"
            "随后只补必要缺口并收尾。不要修改其他专辑或提交 Git。"
        )
    if stage == "editorial":
        return (
            "继续上一次 editorial 会话，不要从头重做。先检查 logs/editorial-progress.md "
            "与 content/website-copy.md 的当前内容，继续补全母稿并完成自检；不要修改其他专辑或提交 Git。"
        )
    return "继续上一次会话，先检查已有成果，再完成剩余任务。"


def stop_codex_process(process: subprocess.Popen[str] | None) -> None:
    if process is None or process.poll() is not None:
        return
    try:
        process.terminate()
        process.wait(timeout=5)
    except subprocess.TimeoutExpired:
        try:
            process.kill()
        except OSError:
            pass
    except OSError:
        pass


def run_codex_prompt(stage: str, album_dir: Path, prompt: str) -> str:
    log_path = album_dir / "logs" / f"{stage}.log"
    progress_path = album_dir / "logs" / f"{stage}-progress.md"
    session_path = album_dir / "logs" / f"{stage}.session"
    last_path = album_dir / "content" / ".codex-last.md"
    log_path.parent.mkdir(exist_ok=True)
    wait_seconds, max_retries = network_retry_settings()
    network_retries = 0
    while True:
        timeout_seconds = codex_timeout_seconds(stage)
        session_id = read_text(session_path).strip() if session_path.exists() else ""
        resuming = bool(session_id)
        first_attempt = network_retries == 0
        if resuming:
            input_prompt = codex_continuation_prompt(stage)
            log_mode = "a"
            seen_progress = len(read_progress_lines(progress_path, 0)[0])
            print(f"[Codex] {stage} 继续上次会话，不重做已完成部分。日志：{log_path}")
        elif first_attempt:
            input_prompt = prompt
            log_mode = "w"
            seen_progress = 0
            progress_path.write_text("", encoding="utf-8")
            print(f"[Codex] {stage} 开始，日志：{log_path}")
        else:
            input_prompt = prompt
            log_mode = "a"
            seen_progress = len(read_progress_lines(progress_path, 0)[0])
            print(f"[Codex] {stage} 重新连接，保留已有进度与文件。日志：{log_path}")
        print("[Codex] 核实到有价值的信息时会在这里简短播报，请保持窗口开启。", flush=True)
        last_path.unlink(missing_ok=True)
        command = codex_command(album_dir, last_path, session_id)
        started = time.monotonic()
        process: subprocess.Popen[str] | None = None
        timed_out = False
        try:
            with log_path.open(log_mode, encoding="utf-8") as log_handle:
                process = subprocess.Popen(
                    command, cwd=str(album_dir), stdin=subprocess.PIPE, stdout=log_handle,
                    stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace"
                )
                if process.stdin:
                    process.stdin.write(input_prompt)
                    process.stdin.close()
                while process.poll() is None:
                    elapsed = int(time.monotonic() - started)
                    if not session_id and elapsed < 30:
                        session_id = extract_codex_session_id(read_log_head(log_path))
                        if session_id:
                            write_text(session_path, session_id + "\n")
                    if elapsed >= timeout_seconds:
                        stop_codex_process(process)
                        timed_out = True
                        break
                    seen_progress = report_codex_progress(stage, progress_path, seen_progress)
                    time.sleep(1)
                if not timed_out:
                    report_codex_progress(stage, progress_path, seen_progress)
                    code = process.returncode
        except KeyboardInterrupt:
            stop_codex_process(process)
            if session_id:
                write_text(session_path, session_id + "\n")
            print(f"[Codex] {stage} 已中断；重新运行 resume 会接着本次会话继续。", flush=True)
            raise
        if timed_out:
            if not session_id:
                session_id = extract_codex_session_id(read_log_head(log_path))
            if session_id:
                write_text(session_path, session_id + "\n")
            minutes = timeout_seconds // 60
            raise PipelineError(
                f"Codex {stage} 超时（超过 {minutes} 分钟上限）。"
                "已完成的成果已保留；再次运行“继续未完成专辑”(resume) 会恢复本次 Codex 会话，不从头重来。"
                f"日志：{log_path}"
            )
        if not session_id:
            session_id = extract_codex_session_id(read_log_head(log_path))
        if code:
            if session_id:
                write_text(session_path, session_id + "\n")
            tail_lines = read_text(log_path).splitlines()[-40:]
            tail_text = "\n".join(tail_lines)
            if is_network_error(tail_text) and network_retries < max_retries:
                network_retries += 1
                print(
                    f"[Codex] {stage} 遇到网络连接问题，等待 {wait_seconds} 秒后自动继续"
                    f"（第 {network_retries}/{max_retries} 次重试）…",
                    flush=True,
                )
                time.sleep(wait_seconds)
                continue
            print(f"[Codex] {stage} 失败，退出码 {code}。日志尾部：", flush=True)
            for line in tail_lines[-12:]:
                print(line)
            suffix = "（网络相关重试已用尽）" if is_network_error(tail_text) else ""
            raise PipelineError(f"Codex {stage} 失败{suffix}，日志：{log_path}")
        print(f"[Codex] {stage} 完成。", flush=True)
        if not last_path.exists():
            raise PipelineError(f"Codex {stage} 没有生成最终输出：{last_path}")
        session_path.unlink(missing_ok=True)
        return read_text(last_path).strip()


def run_codex(stage: str, album_dir: Path, prompt_path: Path, values: dict[str, Any]) -> None:
    prompt = render_template(read_text(prompt_path), values)
    run_codex_prompt(stage, album_dir, prompt)


def clean_generated_markdown(value: str) -> str:
    value = value.strip()
    if value.startswith("```"):
        lines = value.splitlines()
        if lines and lines[0].startswith("```"):
            lines = lines[1:]
        if lines and lines[-1].strip() == "```":
            lines = lines[:-1]
        value = "\n".join(lines).strip()
    marker = value.find("# ")
    if marker > 0:
        value = value[marker:].strip()
    return value


def run_editorial(album_dir: Path, values: dict[str, Any]) -> None:
    copy_path = album_dir / "content" / "website-copy.md"
    research_path = album_dir / "research" / "research-dossier.md"
    source_path = album_dir / "references" / "sources.md"
    theme_path = album_dir / "design" / "theme.json"
    assets_path = album_dir / "assets" / "manifest.json"
    prompt = render_template(read_text(PROMPTS / "editorial.md"), values)
    prompt += f"""

--- CURRENT COPY TEMPLATE ---
{read_text(copy_path)}

--- RESEARCH DOSSIER ---
{read_text(research_path)}

--- SOURCE INDEX ---
{read_text(source_path)}

--- ASSETS MANIFEST ---
{read_text(assets_path)}

--- THEME ---
{read_text(theme_path)}

--- OUTPUT CONTRACT ---
Return ONLY the complete Markdown content for content/website-copy.md.
The only permitted tool use is appending brief progress lines to logs/editorial-progress.md; do not modify any other file. Do not discuss the task. Do not wrap the answer in a code fence.
Keep the section structure exactly as the current template. Fill verifiable content from the research dossier. Keep private evaluation fields empty. If a section is not supported by the research material, use the existing placeholder form.
"""
    generated = clean_generated_markdown(run_codex_prompt("editorial", album_dir, prompt))
    candidate = album_dir / "logs" / "editorial-copy.candidate.md"
    write_text(candidate, generated + "\n")
    model = parse_copy(candidate)
    issues = critical_issues(validate_model(model, strict=True))
    if issues:
        print("[Codex] editorial 返回值未通过结构检查，未覆盖现有母稿：", flush=True)
        for issue in issues:
            print(" - " + issue, flush=True)
        raise PipelineError(f"编辑稿未通过检查，候选文件：{candidate}")
    write_text(copy_path, generated + "\n")


def scaffold(artist: str, album: str, year: str | None, slug: str, manifest: dict[str, Any]) -> Path:
    target = ROOT / slug
    if target.exists() or find_entry(manifest, slug):
        raise PipelineError(f"目录或清单中已存在：{slug}")
    for folder in ("assets", "content", "design", "references", "research", "site"):
        (target / folder).mkdir(parents=True, exist_ok=True)
    index = max([int(item.get("index", 0)) for item in manifest.get("albums", [])] or [0]) + 1
    values = {"ARTIST": artist, "ALBUM": album, "YEAR": year or "待补", "SLUG": slug, "DISPLAY_INDEX": f"{index:02d}"}
    write_text(target / "content" / "website-copy.md", render_template(read_text(TEMPLATES / "website-copy.template.md"), values))
    write_text(target / "research" / "research-dossier.md", render_template(read_text(TEMPLATES / "research-dossier.template.md"), values))
    write_text(target / "research" / "gaps.md", "# 资料缺口与冲突\n\n待资料研究后补充。\n")
    write_text(target / "references" / "sources.md", render_template(read_text(TEMPLATES / "sources.template.md"), values))
    save_json(target / "assets" / "manifest.json", {"cover": {"path": "assets/cover.jpg", "alt": f"{artist}《{album}》专辑封面"}, "artist": {"path": "assets/artist.jpg", "alt": f"{artist} 形象照"}, "discography": []})
    save_json(target / "design" / "theme.json", normalize_theme(load_json(TEMPLATES / "theme.template.json", DEFAULT_THEME)))
    write_text(target / "README.md", f"# {artist}《{album}》\n\n由 tools/album.ps1 new 创建。\n\n- content/website-copy.md：唯一文字编辑母稿\n- research/：研究资料与缺口\n- references/：来源索引\n- assets/：封面、艺人照与前作素材\n- design/theme.json：页面色彩和字体配置\n")
    write_text(target / "design" / "README.md", render_template(read_text(TEMPLATES / "design-readme.template.md"), values))
    save_json(state_path(target), {"slug": slug, "artist": artist, "album": album, "year": int(year) if year and year.isdigit() else None, "stage": "scaffold", "createdAt": now_iso(), "updatedAt": now_iso()})
    manifest.setdefault("albums", []).append({"slug": slug, "artist": artist, "album": album, "year": int(year) if year and year.isdigit() else None, "index": index, "status": "draft", "kind": "generated", "path": f"{slug}/site/index.html", "cover": f"{slug}/assets/cover.jpg", "coverAlt": f"{artist}《{album}》专辑封面", "accent": DEFAULT_THEME["palette"]["accent"]})
    save_manifest(manifest)
    return target


def make_svg(path: Path, label: str, theme: dict[str, Any]) -> None:
    palette = theme["palette"]
    initials = html.escape((label or "LP")[:2].upper(), quote=False)
    write_text(path, f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="{palette["paper"]}"/><circle cx="200" cy="180" r="92" fill="{palette["accentSoft"]}"/><text x="200" y="212" text-anchor="middle" font-family="Georgia,serif" font-size="70" fill="{palette["ink"]}">{initials}</text><text x="200" y="322" text-anchor="middle" font-family="monospace" font-size="15" letter-spacing="4" fill="{palette["inkSoft"]}">ALBUM ARCHIVE</text></svg>')


def asset_link(album_dir: Path, path_value: str, label: str, theme: dict[str, Any]) -> str:
    if not path_value:
        path_value = "assets/cover.svg"
    target = album_dir / path_value
    if not target.exists():
        target = album_dir / "assets" / "cover.svg"
        make_svg(target, label, theme)
        path_value = "assets/cover.svg"
    version = hashlib.sha256(target.read_bytes()).hexdigest()[:12]
    return "../" + path_value.replace("\\", "/") + "?v=" + version


def ensure_theme(album_dir: Path) -> dict[str, Any]:
    path = album_dir / "design" / "theme.json"
    theme = normalize_theme(load_json(path, DEFAULT_THEME))
    save_json(path, theme)
    return theme


def ensure_assets(album_dir: Path, model: dict[str, Any], theme: dict[str, Any]) -> dict[str, Any]:
    path = album_dir / "assets" / "manifest.json"
    assets = load_json(path, {}) or {}
    cover = assets.setdefault("cover", {})
    if not cover.get("path"):
        cover["path"] = theme.get("cover", "assets/cover.jpg")
    if not (album_dir / cover["path"]).exists():
        make_svg(album_dir / "assets" / "cover.svg", model["meta"].get("首屏主标题", "LP"), theme)
        cover["path"] = "assets/cover.svg"
    cover.setdefault("alt", model["meta"].get("封面替代文本", "专辑封面"))
    artist = assets.setdefault("artist", {})
    if not artist.get("path"):
        artist["path"] = theme.get("artist", "assets/artist.jpg")
    if not (album_dir / artist["path"]).exists():
        make_svg(album_dir / "assets" / "artist.svg", model["meta"].get("首屏小标题", "ARTIST"), theme)
        artist["path"] = "assets/artist.svg"
    artist.setdefault("alt", model["meta"].get("艺人形象照替代文本", "艺人形象照"))
    save_json(path, assets)
    return assets


def ensure_favicon(album_dir: Path, theme: dict[str, Any]) -> None:
    path = album_dir / "assets" / "favicon.svg"
    if path.exists():
        return
    p = theme["palette"]
    write_text(path, f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="8" fill="{p["accent"]}"/><path d="M18 46V18h28v28H18Zm7-7h14V25H25v14Z" fill="{p["paper"]}"/></svg>')


def render_paragraphs(items: Iterable[str]) -> str:
    return "".join(f"<p>{md_inline(item)}</p>" for item in items if item)


def section(index: str, title: str, inner: str, element_id: str, extra_class: str = "") -> str:
    if not inner.strip():
        return ""
    classes = "chapter" + (f" {extra_class}" if extra_class else "")
    return f'<section class="{classes}" id="{element_id}" aria-labelledby="{element_id}-title"><div class="chapter__inner"><header class="chapter__head"><p class="chapter__index">{index}</p><h2 class="chapter__title" id="{element_id}-title">{html.escape(title)}</h2></header>{inner}</div></section>'


def nav_links(model: dict[str, Any]) -> str:
    items = []
    if model["artwork"]["paragraphs"]:
        items.append(("artwork", "视觉设计"))
    if model["artist"]["paragraphs"]:
        items.append(("artist", "艺人背景"))
    if model["making"]["paragraphs"]:
        items.append(("making", "创作故事"))
    if any(model["style"][key] for key in ("sound", "content", "emotion", "values")):
        items.append(("style-themes", "音乐风格"))
    if model["tracks"]:
        items.append(("tracks", "曲目"))
    if model["reviews"]:
        items.append(("reviews", "乐评"))
    items.append(("personal-evaluation", "私人评价"))
    return "".join(f'<a href="#{key}">{label}</a>' for key, label in items)


def render_artwork(model: dict[str, Any], theme: dict[str, Any]) -> str:
    if not model["artwork"]["paragraphs"]:
        return ""
    palette = theme["palette"]
    chips = [("paper", palette["paper"]), ("ink", palette["ink"]), ("accent", palette["accent"]), ("soft", palette["accentSoft"]), ("mist", palette["mist"])]
    swatches = "".join(f'<li class="swatch" style="--swatch:{color}"><span class="swatch__chip" aria-hidden="true"></span><code>{html.escape(color)}</code></li>' for _, color in chips)
    inner = f'<div class="artwork-layout"><div class="prose prose--lead artwork-copy">{render_paragraphs(model["artwork"]["paragraphs"])}</div><aside class="palette-panel" aria-labelledby="palette-title"><div class="visual-heading"><h3 id="palette-title">{html.escape(model["artwork"]["paletteTitle"])}</h3></div><ul class="palette-grid" aria-label="封面色板">{swatches}</ul></aside></div>'
    return section("01", model["artwork"]["title"], inner, "artwork")


def render_artist(model: dict[str, Any], theme: dict[str, Any], assets: dict[str, Any], album_dir: Path) -> str:
    if not model["artist"]["paragraphs"]:
        return ""
    profile = "".join(f'<div><dt>{html.escape(key)}</dt><dd>{md_inline(value)}</dd></div>' for key, value in model["artist"]["profile"].items() if clean(value))
    profile_html = f'<aside class="profile-card" aria-label="艺人档案"><dl class="profile-facts">{profile}</dl></aside>' if profile else ""
    photo = assets.get("artist", {})
    photo_path = asset_link(album_dir, photo.get("path", "assets/artist.jpg"), model["meta"].get("首屏小标题", "ARTIST"), theme)
    photo_size = ""
    if photo.get("width") and photo.get("height"):
        photo_size = f' width="{int(photo["width"])}" height="{int(photo["height"])}"'
    photo_html = f'<figure class="feature-photo feature-photo--portrait"><img src="{html.escape(photo_path)}" alt="{html.escape(photo.get("alt", "艺人形象照"))}"{photo_size} loading="lazy" decoding="async"><figcaption><span>{md_inline(photo.get("caption", "艺人形象照"))}</span></figcaption></figure>'
    disc_cards = []
    for item in assets.get("discography", []):
        if not item.get("path"):
            continue
        size_attrs = ""
        if item.get("width") and item.get("height"):
            size_attrs = f' width="{int(item["width"])}" height="{int(item["height"])}"'
        disc_cards.append(f'<article class="discography-card"><img src="{html.escape(asset_link(album_dir, item.get("path", ""), item.get("title", "LP"), theme))}" alt="{html.escape(item.get("alt", item.get("title", "专辑封面")))}"{size_attrs} loading="lazy" decoding="async"><div><h3>{html.escape(item.get("title", ""))}</h3><p>{md_inline(item.get("note", ""))}</p></div></article>')
    cards = "".join(disc_cards)
    discography = f'<section class="discography" aria-labelledby="discography-title"><h3 class="sr-only" id="discography-title">专辑视觉谱系</h3><div class="discography-grid">{cards}</div></section>' if cards else ""
    inner = f'<div class="artist-profile"><div class="prose">{render_paragraphs(model["artist"]["paragraphs"])}</div>{profile_html}</div>{photo_html}{discography}'
    return section("02", model["artist"]["title"], inner, "artist")


def render_making(model: dict[str, Any]) -> str:
    data = model["making"]
    if not (data["paragraphs"] or data["metrics"] or data["timeline"]):
        return ""
    prose = f'<div class="prose">{render_paragraphs(data["paragraphs"])}</div>' if data["paragraphs"] else ""
    cards = "".join(f'<article class="metric-card"><span>{html.escape(key)}</span><strong>{md_inline(value)}</strong></article>' for key, value in data["metrics"].items() if clean(value) and key != "章节标题")
    metrics = f'<div class="archive-metrics" aria-label="制作档案">{cards}</div>' if cards else ""
    timeline = '<section class="making-timeline" aria-label="创作时间线"><ol>' + "".join(f"<li>{md_inline(item)}</li>" for item in data["timeline"]) + '</ol></section>' if data["timeline"] else ""
    return section("03", data["title"], prose + metrics + timeline, "making")


def render_style(model: dict[str, Any]) -> str:
    data = model["style"]
    if not (data["terms"] or data["sound"] or data["content"] or data["emotion"] or data["values"]):
        return ""
    nav = ""
    if data["terms"]:
        links = "".join(f'<a href="{html.escape(style_link(term))}">{html.escape(term)}</a>' for term in data["terms"])
        nav = f'<nav class="style-link-row" aria-label="音乐风格词条">{links}</nav>'
    sound = f'<div class="sound-stack"><div class="prose">{render_paragraphs(data["sound"])}</div></div>' if data["sound"] else ""
    cards = []
    for label, key in (("内容", "content"), ("情感", "emotion"), ("价值观", "values")):
        if data[key]:
            cards.append(f'<article class="theme-card"><h3>{label}</h3>{render_paragraphs(data[key])}</article>')
    themes = f'<div class="theme-grid">{"".join(cards)}</div>' if cards else ""
    return section("04", data["title"], nav + sound + themes, "style-themes", "chapter--style")


def render_tracks(model: dict[str, Any]) -> str:
    if not model["tracks"]:
        return ""
    names = "、".join(item["title"] for item in model["tracks"])
    inner = '<div class="track-intro"><div class="track-intro__heading"><p class="track-section-label">Lyrics as literature</p><h3 class="track-intro__title">歌词文学鉴赏</h3></div></div><div class="track-workbench"><div class="track-list-wrap"><div id="track-list" role="tablist" aria-label="选择曲目" aria-orientation="vertical"></div></div><div id="track-panel" class="track-panel" role="tabpanel" aria-live="polite"></div></div><noscript><p class="noscript-note">逐曲档案需要启用 JavaScript。曲序：' + html.escape(names) + '。</p></noscript>'
    return section("05", "曲目", inner, "tracks", "chapter--tracks")


def render_reviews(model: dict[str, Any]) -> str:
    if not model["reviews"] and not model["reviewOverall"]:
        return ""
    cards = []
    for index, item in enumerate(model["reviews"]):
        klass = "review-card review-card--featured review-card--wide" if index == 0 else "review-card"
        quote = f'<blockquote lang="en">{md_inline(item["quote"])}</blockquote>' if item["quote"] else ""
        translation = f'<p class="quote-translation">中文翻译：{md_inline(item["translation"])}</p>' if item["translation"] else ""
        summary = f'<p class="review-summary">{md_inline(item["summary"])}</p>' if item["summary"] else ""
        credit = md_inline(item["credit"])
        if item["url"]:
            credit += f' · <a href="{html.escape(item["url"])}" target="_blank" rel="noreferrer">评论原文</a>'
        cards.append(f'<article class="{klass}"><div class="review-card__top"><p class="review-source">{html.escape(item["source"])}</p><p class="review-score">{html.escape(item["score"])}</p></div><p class="review-tag">{html.escape(item["tag"])}</p>{quote}{translation}{summary}<p class="review-credit">{credit}</p></article>')
    overall = f'<div class="review-context"><article><h3>综合判断</h3><p>{md_inline(model["reviewOverall"])}</p></article></div>' if model["reviewOverall"] else ""
    return section("06", "乐评", '<div class="review-grid">' + "".join(cards) + "</div>" + overall, "reviews")


def render_personal() -> str:
    inner = '<div class="evaluation-layout"><form id="rating-form" class="rating-form" novalidate><div id="rating-fields"></div><div class="rating-status-row"><div><p id="rating-status" class="rating-status" aria-live="polite">已填写 0 / 8 项</p><p id="rating-config-note" class="rating-status" aria-live="polite">还需完成 8 项。</p></div><div class="rating-actions"><button class="button" id="reveal-button" type="submit" disabled>揭示作者评分</button><button class="button button--ghost" id="reset-button" type="button">重新打分</button></div></div></form><aside id="sealed-card" class="sealed-card" aria-labelledby="sealed-title"><h3 id="sealed-title">作者评分</h3><p id="sealed-copy">作者评分待录入。</p><div class="sealed-card__arc" aria-hidden="true"></div></aside></div><section id="comparison" class="comparison" aria-labelledby="comparison-title" hidden><h3 id="comparison-title">评分对比</h3><div id="comparison-summary"></div><div id="comparison-table"></div><p id="comparison-note" class="comparison-note"></p></section>'
    return section("07", "私人评价", inner, "personal-evaluation", "chapter--personal")


def render_sources(model: dict[str, Any]) -> str:
    if not model["sources"]:
        return ""
    items = "".join(f'<li><a href="{html.escape(item["url"])}" target="_blank" rel="noreferrer">{html.escape(item["label"])}</a></li>' for item in model["sources"])
    return section("08", "来源与资料", f'<div class="sources-grid"><section class="sources-group"><h3>来源索引</h3><ul class="source-list">{items}</ul></section></div>', "sources")


def render_site(model: dict[str, Any], theme: dict[str, Any], assets: dict[str, Any], album_dir: Path, entry: dict[str, Any], style_version: str = "") -> str:
    meta = model["meta"]
    title = meta.get("浏览器标题", f'{meta.get("首屏小标题", "")}《{meta.get("首屏主标题", "")}》专辑档案')
    cover = assets.get("cover", {})
    cover_path = asset_link(album_dir, cover.get("path", "assets/cover.jpg"), meta.get("首屏主标题", "LP"), theme)
    hero = f'<section class="hero" id="top" aria-labelledby="hero-title"><div class="hero__copy"><p class="eyebrow">{html.escape(meta.get("首屏小标题", ""))}</p><h1 id="hero-title">{html.escape(meta.get("首屏主标题", ""))}</h1><dl class="hero__meta"><div><dt>Year</dt><dd>{html.escape(meta.get("Year", ""))}</dd></div><div><dt>Genre</dt><dd>{html.escape(meta.get("Genre", ""))}</dd></div><div><dt>City</dt><dd>{html.escape(meta.get("City", ""))}</dd></div><div><dt>Tracks</dt><dd>{len(model["tracks"])}</dd></div></dl><a class="text-link" href="#artwork">走进专辑 <span aria-hidden="true">↓</span></a></div><figure class="hero__cover"><img src="{html.escape(cover_path)}" alt="{html.escape(cover.get("alt", meta.get("封面替代文本", "专辑封面")))}" width="1200" height="1200" decoding="async" fetchpriority="high"><figcaption><span>{md_inline(meta.get("封面图注", "封面图注待补"))}</span></figcaption></figure></section>'
    sections = [render_artwork(model, theme), render_artist(model, theme, assets, album_dir), render_making(model), render_style(model), render_tracks(model), render_reviews(model), render_personal(), render_sources(model)]
    template = read_text(TEMPLATES / "site.template.html")
    replacements = {"__META_DESCRIPTION__": html.escape(meta.get("页面描述", title)), "__THEME_COLOR__": theme["palette"]["paper"], "__BODY_CLASS__": "theme-" + theme["active"], "__SKIP_LINK__": html.escape(meta.get("跳至正文链接", "跳至正文")), "__SITE_TITLE__": html.escape(title), "__BRAND__": html.escape(meta.get("页头品牌", f'唱片档案 · No. {entry.get("index", 0):02d}')), "__NAV__": nav_links(model), "__HERO__": hero, "__ARTWORK__": sections[0], "__ARTIST__": sections[1], "__MAKING__": sections[2], "__STYLE__": sections[3], "__TRACKS__": sections[4], "__REVIEWS__": sections[5], "__PERSONAL__": sections[6], "__SOURCES__": sections[7], "__FOOTER_BRAND__": html.escape(meta.get("页头品牌", f'唱片档案 · No. {entry.get("index", 0):02d}')), "__STYLE_VERSION__": html.escape(style_version)}
    for key, value in replacements.items():
        template = template.replace(key, value)
    return template


def render_css(theme: dict[str, Any]) -> str:
    template = read_text(TEMPLATES / "site.template.css")
    p, f = theme["palette"], theme["fonts"]
    values = {"{{MIST}}": p["mist"], "{{MUTED}}": _mix_hex(p["mist"], p["paper"], 0.24), "{{INK_SOFT}}": p["inkSoft"], "{{HIGHLIGHT}}": p["highlight"], "{{WASH}}": p["wash"], "{{ACCENT_SOFT}}": p["accentSoft"], "{{ACCENT}}": p["accent"], "{{PAPER}}": p["paper"], "{{INK}}": p["ink"], "{{DISPLAY}}": f["display"], "{{EDITORIAL}}": f["editorial"], "{{SERIF_CN}}": f["serifCn"], "{{BODY}}": f["body"], "{{MONO}}": f["mono"]}
    for key, value in values.items():
        template = template.replace(key, value)
    contrast = read_text(TEMPLATES / "site.contrast.css")
    return template.rstrip() + "\n\n" + contrast.strip() + "\n"


def render_js(model: dict[str, Any]) -> str:
    scores = model["personal"]["scores"]
    author = {"configured": all(isinstance(value, int) for value in scores.values()), "scores": scores, "summary": model["personal"]["summary"]}
    groups = [{"label": f'曲目 · 01—{len(model["tracks"]):02d}', "start": 0, "end": len(model["tracks"])}]
    template = read_text(TEMPLATES / "site.template.js")
    template = template.replace("__TRACKS_JSON__", json.dumps(model["tracks"], ensure_ascii=False, indent=2))
    template = template.replace("__AUTHOR_EVALUATION_JSON__", json.dumps(author, ensure_ascii=False, indent=2))
    template = template.replace("__TRACK_GROUPS_JSON__", json.dumps(groups, ensure_ascii=False))
    return template


def style_slug(term: str) -> str:
    normalized = unicodedata.normalize("NFKD", term.lower()).encode("ascii", "ignore").decode("ascii")
    return re.sub(r"[^a-z0-9]+", "-", normalized).strip("-")


def style_groups() -> dict[str, list[dict[str, Any]]]:
    path = ROOT / "music-styles" / "content.md"
    if not path.exists():
        return {}
    categories: dict[str, list[dict[str, Any]]] = {}
    current = ""
    group: dict[str, Any] | None = None
    entry: dict[str, str] | None = None
    for line in read_text(path).splitlines():
        if line.startswith("## "):
            current = line[3:].strip()
            categories.setdefault(current, [])
            group = None
            entry = None
        elif line.startswith("### "):
            title = line[4:].strip()
            parts = re.split(r"\s*/\s*", title, maxsplit=1)
            group = {
                "title": title,
                "en": parts[0].strip(),
                "zh": parts[1].strip() if len(parts) > 1 else "",
                "slug": style_slug(parts[0]),
                "styles": [],
            }
            categories.setdefault(current, []).append(group)
            entry = None
        elif line.startswith("#### "):
            title = line[5:].strip()
            parts = re.split(r"\s*/\s*", title, maxsplit=1)
            entry = {"title": title, "en": parts[0].strip(), "zh": parts[1].strip() if len(parts) > 1 else "", "body": ""}
            if group is None:
                group = {"title": "", "en": "", "zh": "", "slug": "", "styles": []}
                categories.setdefault(current, []).append(group)
            group["styles"].append(entry)
        elif entry is not None and current:
            text = line.strip()
            if text and not text.startswith("代表作品："):
                entry["body"] = (entry["body"] + " " + text).strip()
    return categories


def style_categories() -> dict[str, list[dict[str, str]]]:
    categories: dict[str, list[dict[str, str]]] = {}
    for category, groups in style_groups().items():
        categories[category] = []
        for group in groups:
            for style in group["styles"]:
                item = dict(style)
                item["group"] = group["title"]
                item["groupSlug"] = group["slug"]
                categories[category].append(item)
    return categories


def style_term_candidates(term: str) -> set[str]:
    cleaned = term.strip()
    candidates = {cleaned.lower()}
    parts = re.split(r"\s*(?:→|›)\s*", cleaned)
    if len(parts) > 1 and parts[-1].strip():
        candidates.add(parts[-1].strip().lower())
    return candidates


def style_link(term: str) -> str:
    lower = term.lower().strip()
    candidates = style_term_candidates(term)
    for category, entries in style_categories().items():
        for item in entries:
            if candidates & {item["en"].lower(), item["zh"].lower()}:
                category_file = {
                    "Rock": "rock",
                    "Pop": "pop",
                    "R&B / Soul": "rnb-soul",
                    "Folk": "folk",
                    "Classical": "classical",
                }.get(category)
                if not category_file:
                    category_file = style_slug(category) or "rock"
                slug = style_slug(item["en"]) or "pending"
                return f"../../music-styles/{category_file}.html#{slug}"
    slug = style_slug(term) or "pending"
    pending_path = ROOT / "music-styles" / "pending.json"
    pending = load_json(pending_path, {"styles": []})
    known = {item["term"].lower() for item in pending.get("styles", [])}
    if lower not in known:
        pending.setdefault("styles", []).append({"term": term, "slug": slug, "status": "pending", "description": "这是新专辑使用、但共享词典尚未定义的音乐类型。发布前需要确认定义、分类和代表作品。"})
        save_json(pending_path, pending)
    return f"../../music-styles/pending.html#{slug}"


def build_pending_page() -> None:
    pending = load_json(ROOT / "music-styles" / "pending.json", {"styles": []})
    known = {entry["en"].lower() for entries in style_categories().values() for entry in entries if entry.get("en")}
    known.update({entry["zh"].lower() for entries in style_categories().values() for entry in entries if entry.get("zh")})
    items = [item for item in pending.get("styles", []) if not (style_term_candidates(item.get("term", "")) & known)]
    if not items:
        (ROOT / "music-styles" / "pending.json").unlink(missing_ok=True)
        (ROOT / "music-styles" / "pending.html").unlink(missing_ok=True)
        return
    pending["styles"] = items
    save_json(ROOT / "music-styles" / "pending.json", pending)
    entries = "".join(f'<article class="style-entry" id="{html.escape(item["slug"])}"><p class="style-entry__number">待审</p><div><h2>{html.escape(item["term"])}</h2><p>{html.escape(item.get("description", "该风格词条由新专辑自动提出，发布前需要确认定义与代表作品。"))}</p></div></article>' for item in items)
    page = f'<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>待审核风格｜音乐风格词典</title><link rel="stylesheet" href="styles.css"></head><body class="theme-rock"><main class="dictionary-main"><nav class="breadcrumbs"><a href="index.html">音乐风格词典</a> / 待审核</nav><section class="category-hero"><div><p class="eyebrow">Pending review</p><h1>待审核风格</h1><p class="category-cn">补齐定义和代表作品后再发布</p></div></section>{entries}</main></body></html>'
    write_text(ROOT / "music-styles" / "pending.html", page)


def approve_pending_styles(entry: dict[str, Any], yes: bool = False) -> None:
    pending_path = ROOT / "music-styles" / "pending.json"
    pending = load_json(pending_path, {"styles": []})
    styles = pending.get("styles", [])
    if not styles:
        return
    print("检测到待审核风格词条：")
    for item in styles:
        print(" - " + item["term"])
    if not yes:
        answer = input("编辑 music-styles/content.md 后输入 APPROVE 继续：").strip()
        if answer != "APPROVE":
            raise PipelineError("新增风格词条尚未确认。")
    content_path = ROOT / "music-styles" / "content.md"
    content = read_text(content_path) if content_path.exists() else ""
    unresolved = [item["term"] for item in styles if item["term"].lower() not in content.lower()]
    if unresolved:
        raise PipelineError("待审核风格尚未写入 music-styles/content.md：" + "、".join(unresolved))
    pending_path.unlink(missing_ok=True)


def build_site(album_dir: Path, entry: dict[str, Any], strict: bool = False) -> dict[str, Any]:
    copy_path = album_dir / "content" / "website-copy.md"
    model = parse_copy(copy_path)
    year_match = re.search(r"(?:19|20)\d{2}", model["meta"].get("Year", ""))
    if year_match:
        entry["year"] = int(year_match.group(0))
    if model["meta"].get("封面替代文本"):
        entry["coverAlt"] = model["meta"]["封面替代文本"]
    issues = validate_model(model, strict=strict)
    core_issues = critical_issues(issues)
    if strict and core_issues:
        raise PipelineError("文字稿仍有必须处理的问题：\n- " + "\n- ".join(core_issues))
    theme = ensure_theme(album_dir)
    assets = ensure_assets(album_dir, model, theme)
    site_dir = album_dir / "site"
    site_dir.mkdir(parents=True, exist_ok=True)
    site_css = render_css(theme)
    write_text(site_dir / "site.css", site_css)
    style_version = hashlib.sha256((site_dir / "site.css").read_bytes()).hexdigest()[:12]
    write_text(site_dir / "index.html", render_site(model, theme, assets, album_dir, entry, style_version))
    write_text(site_dir / "site.js", render_js(model))
    ensure_favicon(album_dir, theme)
    redirect = site_dir / "music-styles"
    redirect.mkdir(exist_ok=True)
    write_text(redirect / "index.html", '<meta http-equiv="refresh" content="0;url=../../../music-styles/index.html">')
    build_pending_page()
    entry["accent"] = theme["palette"]["accent"]
    if assets.get("cover", {}).get("path"):
        entry["cover"] = f"{album_dir.name}/{assets['cover']['path']}"
    return {"model": model, "theme": theme, "issues": issues, "site": site_dir}


def build_root_index(include_slug: str | None = None) -> None:
    manifest = load_manifest()
    albums = [item for item in manifest.get("albums", []) if item.get("status") == "published" or item.get("slug") == include_slug]
    cards = []
    for item in albums:
        cover = item.get("cover") or f'{item.get("slug")}/assets/cover.jpg'
        if not (ROOT / cover).exists():
            fallback = ROOT / item.get("slug", "") / "assets" / "cover.svg"
            if fallback.exists():
                cover = f'{item.get("slug")}/assets/cover.svg'
        cover_file = ROOT / cover
        cover_version = hashlib.sha256(cover_file.read_bytes()).hexdigest()[:12] if cover_file.exists() else "missing"
        cover_url = cover + "?v=" + cover_version
        cards.append(f'<a class="album-card" href="{html.escape(item.get("path", ""))}"><img class="album-card__cover" src="{html.escape(cover_url)}" alt="{html.escape(item.get("coverAlt", "专辑封面"))}" width="1200" height="1200" loading="lazy" decoding="async"><div class="album-card__copy"><p class="album-card__artist">{html.escape(item.get("artist", ""))}</p><h2>{html.escape(item.get("album", ""))}</h2><p class="album-card__meta">{html.escape(str(item.get("year", "")))}<br>唱片档案 · No. {int(item.get("index", 0)):02d}</p><span class="album-card__enter">打开档案</span></div></a>')
    page = f'<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="description" content="唱片档案：个人专辑资料与文字档案。"><link rel="icon" type="image/svg+xml" href="./favicon.svg"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500;6..96,600&family=IBM+Plex+Mono:wght@400;500&family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@400;500;600;700&display=swap" rel="stylesheet"><title>唱片档案</title><style>:root{{--paper:#e7d7b7;--ink:#211e18;--sky:#dfe9ec;--display:"Bodoni Moda","Times New Roman",serif;--serif:"Noto Serif SC","Songti SC",serif;--sans:"Noto Sans SC","Microsoft YaHei UI",sans-serif;--mono:"IBM Plex Mono",Consolas,monospace;}}*{{box-sizing:border-box}}img{{display:block;max-width:100%;height:auto}}body{{margin:0;color:var(--ink);background:linear-gradient(112deg,var(--paper) 0 47%,var(--sky) 47% 100%);font-family:var(--sans);line-height:1.8}}a{{color:inherit;text-decoration:none}}.shell{{width:min(1180px,calc(100% - 40px));margin:auto;padding:clamp(46px,8vw,100px) 0 42px}}.masthead{{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:clamp(44px,7vw,82px);padding-bottom:20px;border-bottom:1px solid rgba(33,30,24,.25)}}h1{{margin:0;font-family:var(--serif);font-size:clamp(3rem,7vw,6.3rem);font-weight:600;letter-spacing:-.055em;line-height:1.06}}.masthead__link{{color:var(--ink);font-family:var(--mono);font-size:.66rem;letter-spacing:.06em;border-bottom:1px solid currentColor}}.album-grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,250px));justify-content:center;gap:clamp(22px,3.5vw,38px)}}.album-card{{display:flex;flex-direction:column;padding:14px;border:1px solid rgba(33,30,24,.25);background:var(--paper);color:var(--ink);box-shadow:0 12px 28px rgba(33,30,24,.12);transition:transform .25s ease}}.album-card:hover{{transform:translateY(-6px)}}.album-card__cover{{width:100%;aspect-ratio:1;object-fit:cover}}.album-card__copy{{display:flex;flex:1;flex-direction:column;padding:18px 4px 4px}}.album-card__artist{{margin:0 0 8px;color:var(--ink);font-family:var(--mono);font-size:.68rem;letter-spacing:.09em;text-transform:uppercase}}.album-card h2{{margin:0;font-family:var(--display);font-size:clamp(1.78rem,2.6vw,2.35rem);font-weight:500;line-height:1}}.album-card__meta{{margin:22px 0 0;font-family:var(--mono);font-size:.6rem;letter-spacing:.07em;line-height:1.8;text-transform:uppercase;color:var(--ink);opacity:1}}.album-card__enter{{margin-top:auto;padding-top:20px;color:var(--ink);font-family:var(--mono);font-size:.64rem;letter-spacing:.05em}}@media(max-width:520px){{.album-grid{{grid-template-columns:1fr}}.masthead{{align-items:flex-start;flex-direction:column}}}}</style></head><body><main class="shell"><header class="masthead"><h1>唱片档案</h1><a class="masthead__link" href="music-styles/index.html">音乐风格词典 →</a></header><div class="album-grid">{"".join(cards)}</div></main></body></html>'
    write_text(ROOT / "index.html", page)


def continue_album(slug: str) -> None:
    album_dir, entry, _ = resolve(slug)
    state = load_json(state_path(album_dir), {}) or {}
    stage = state.get("stage", "scaffold")
    if stage == "draft":
        copy_path = album_dir / "content" / "website-copy.md"
        try:
            existing_model = parse_copy(copy_path)
            existing_issues = critical_issues(validate_model(existing_model, strict=True))
        except Exception:
            existing_issues = ["文字稿无法解析"]
        if not existing_issues:
            print(f"已有可用文字稿：{copy_path}")
            print("不会覆盖已有内容。编辑后运行 preview。")
            return
        print("检测到草稿仍有占位或结构问题，重新执行编辑阶段。")
        for issue in existing_issues:
            print(" - " + issue)
        stage = "research-review"
    if stage not in {"scaffold", "research", "research-review", "research-complete"}:
        raise PipelineError(f"当前阶段是 {stage}，不能继续生成文字稿。")
    values = {"ARTIST": entry["artist"], "ALBUM": entry["album"], "YEAR": entry.get("year") or "待补", "SLUG": slug, "ROOT": str(ROOT), "CURRENT_DATE": now_iso()[:10]}
    if stage == "scaffold":
        run_research_and_validate(album_dir, values)
        stage = "research-complete"
    elif stage == "research":
        issues = research_issues(album_dir)
        if issues:
            run_research_and_validate(album_dir, values)
        else:
            write_state(album_dir, stage="research-complete")
        stage = "research-complete"
    elif stage == "research-review":
        issues = research_issues(album_dir)
        if issues:
            details = "\n".join(f" - {issue}" for issue in issues)
            raise PipelineError(
                "研究档案尚未通过检查，不会运行 editorial。\n"
                f"{details}\n"
                "请修正研究档案后重新运行 resume。"
            )
        write_state(album_dir, stage="research-complete")
        stage = "research-complete"
    if stage == "research-complete":
        issues = research_issues(album_dir)
        if issues:
            details = "\n".join(f" - {issue}" for issue in issues)
            raise PipelineError("研究档案尚未通过检查，不会运行 editorial。\n" + details)
        run_editorial(album_dir, values)
        write_state(album_dir, stage="draft")
    print(f"文字稿已完成：{album_dir / 'content' / 'website-copy.md'}")


def run_new(args: argparse.Namespace) -> None:
    artist, album = args.artist.strip(), args.album.strip()
    manifest = load_manifest()
    slug = slugify(artist, album, args.year, args.slug)
    existing = find_entry(manifest, slug)
    existing_dir = ROOT / slug
    if existing and existing_dir.exists() and existing.get("status") == "draft":
        state = load_json(state_path(existing_dir), {}) or {}
        if state.get("stage") in {"scaffold", "research", "draft"}:
            print(f"发现未完成草稿：{slug}，继续现有流程。")
            continue_album(slug)
            return
    album_dir = scaffold(artist, album, args.year, slug, manifest)
    values = {"ARTIST": artist, "ALBUM": album, "YEAR": args.year or "待补", "SLUG": slug, "ROOT": str(ROOT), "CURRENT_DATE": now_iso()[:10]}
    if not args.no_ai:
        run_research_and_validate(album_dir, values)
        run_editorial(album_dir, values)
        write_state(album_dir, stage="draft")
    else:
        write_state(album_dir, stage="draft")
    copy_path = album_dir / "content" / "website-copy.md"
    print(f"\n文字稿已完成：{copy_path}")
    print("请编辑 Markdown；确认后运行 preview，最后运行 publish。")
    if not args.no_open:
        try:
            os.startfile(copy_path)  # type: ignore[attr-defined]
        except Exception:
            pass


def resolve(slug: str) -> tuple[Path, dict[str, Any], dict[str, Any]]:
    manifest = load_manifest()
    entry = find_entry(manifest, slug)
    if not entry:
        raise PipelineError(f"清单中没有专辑：{slug}")
    album_dir = ROOT / slug
    if not album_dir.exists():
        raise PipelineError(f"目录不存在：{album_dir}")
    return album_dir, entry, manifest


def preview(args: argparse.Namespace) -> None:
    album_dir, entry, manifest = resolve(args.slug)
    result = build_site(album_dir, entry, strict=False)
    write_state(album_dir, stage="built")
    save_manifest(manifest)
    build_root_index(include_slug=args.slug)
    print(f"已生成：{result['site'] / 'index.html'}")
    if result["issues"]:
        print("提示（可继续修改）：")
        for issue in result["issues"]:
            print(" - " + issue)
    print(f"请从项目根目录启动静态服务器后访问 /{args.slug}/site/")


def rate(args: argparse.Namespace) -> None:
    album_dir, _, _ = resolve(args.slug)
    copy_path = album_dir / "content" / "website-copy.md"
    text = read_text(copy_path)
    match = re.search(r"(?ms)^## 07 私人评价\s*(.*?)(?=^## 08\s|\Z)", text)
    if not match:
        raise PipelineError("没有 07 私人评价章节。")
    raw_scores = [int(item.strip()) for item in args.scores.split(",")] if args.scores else []
    if not raw_scores:
        for dim in DIMENSIONS:
            raw = input(f"{dim['label']}：").strip()
            raw_scores.append(int(raw) if raw.isdigit() and 1 <= int(raw) <= 5 else 0)
    if len(raw_scores) != len(DIMENSIONS):
        raise PipelineError("必须提供八项评分。")
    summary = args.summary if args.summary is not None else input("作者评分总述（可留空）：").strip()
    section = match.group(1)
    for dim, score in zip(DIMENSIONS, raw_scores):
        section = re.sub(rf"(?m)^- {re.escape(dim['label'])}：.*$", f"- {dim['label']}：{score or ''}", section)
    section = re.sub(r"(?m)^- 作者评分总述：.*$", f"- 作者评分总述：{summary}", section)
    write_text(copy_path, text[:match.start(1)] + section + text[match.end(1):])
    print("评分已写入母稿。运行 preview 后 publish 更新公开站。")


def validate_command(args: argparse.Namespace) -> None:
    album_dir, _, _ = resolve(args.slug)
    model = parse_copy(album_dir / "content" / "website-copy.md")
    issues = validate_model(model, strict=args.strict)
    if issues:
        print("发现问题：")
        for issue in issues:
            print(" - " + issue)
        if args.strict and critical_issues(issues):
            raise PipelineError("严格校验失败。")
    else:
        print("结构校验通过。")
    print(f"曲目：{len(model['tracks'])}｜乐评：{len(model['reviews'])}｜来源：{len(model['sources'])}")


def publish(args: argparse.Namespace) -> None:
    album_dir, entry, manifest = resolve(args.slug)
    git = find_git()
    result = build_site(album_dir, entry, strict=True)
    if args.dry_run:
        print(f"发布前检查通过：{result['site'] / 'index.html'}")
        return
    approve_pending_styles(entry, yes=args.yes)
    result = build_site(album_dir, entry, strict=True)
    if not args.yes:
        print("即将构建、提交并推送到 GitHub Pages。")
        if input("输入 PUBLISH 继续：").strip() != "PUBLISH":
            print("已取消发布。")
            return
    entry.update({"status": "published", "path": f"{args.slug}/site/index.html", "cover": entry.get("cover") or f"{args.slug}/assets/cover.jpg"})
    save_manifest(manifest)
    build_root_index()
    write_state(album_dir, stage="published")
    commands = [
        [git, "add", "--", "index.html", "albums/manifest.json", "music-styles", args.slug],
        [git, "commit", "-m", f"album: add {entry['artist']} - {entry['album']}"],
    ]
    for command in commands:
        completed = subprocess.run(command, cwd=str(ROOT), text=True, capture_output=True)
        if completed.returncode:
            if command[1] == "commit":
                staged = subprocess.run([git, "diff", "--cached", "--quiet"], cwd=str(ROOT), text=True, capture_output=True)
                if staged.returncode == 0:
                    print("没有新的变更需要提交，继续推送已有提交。")
                    continue
            raise PipelineError(f"命令失败：{' '.join(command)}\n{completed.stdout}\n{completed.stderr}")
        print(completed.stdout.strip())
    push_command = [git, "push", "github", "master"]
    completed = run_with_network_retry(push_command, ROOT, "Git push")
    if completed.returncode:
        raise PipelineError(f"命令失败：{' '.join(push_command)}\n{completed.stdout}\n{completed.stderr}")
    print(completed.stdout.strip())
    public_url = f"https://mzylxh.github.io/music-album-archive/{args.slug}/site/"
    print(f"已推送，公开地址：{public_url}")
    for attempt in range(6):
        try:
            with urllib.request.urlopen(public_url + "?v=" + str(int(time.time())), timeout=20) as response:
                body = response.read(200000).decode("utf-8", errors="replace")
                if response.status == 200 and entry["album"] in body:
                    print("GitHub Pages 已确认更新。")
                    return
        except Exception:
            pass
        time.sleep(8 if attempt < 5 else 0)
    print("已推送，但 GitHub Pages 尚未确认更新。")


def status(args: argparse.Namespace) -> None:
    album_dir, entry, _ = resolve(args.slug)
    state = load_json(state_path(album_dir), {}) or {}
    model = parse_copy(album_dir / "content" / "website-copy.md")
    print(f"{entry['artist']}《{entry['album']}》")
    print(f"slug: {args.slug}")
    print(f"state: {state.get('stage', 'unknown')}")
    print(f"status: {entry.get('status', 'draft')}")
    print(f"tracks: {len(model['tracks'])}｜reviews: {len(model['reviews'])}｜sources: {len(model['sources'])}")
    print(f"copy: {album_dir / 'content' / 'website-copy.md'}")


def resume(args: argparse.Namespace) -> None:
    continue_album(args.slug)

def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="唱片档案自动生产线")
    sub = parser.add_subparsers(dest="command", required=True)
    p = sub.add_parser("new")
    p.add_argument("-Artist", "--artist", required=True)
    p.add_argument("-Album", "--album", required=True)
    p.add_argument("-Year", "--year")
    p.add_argument("-Slug", "--slug")
    p.add_argument("--no-ai", action="store_true")
    p.add_argument("--no-open", action="store_true")
    p.set_defaults(func=run_new)
    p = sub.add_parser("preview")
    p.add_argument("-Slug", "--slug", required=True)
    p.set_defaults(func=preview)
    p = sub.add_parser("validate")
    p.add_argument("-Slug", "--slug", required=True)
    p.add_argument("--strict", action="store_true")
    p.set_defaults(func=validate_command)
    p = sub.add_parser("rate")
    p.add_argument("-Slug", "--slug", required=True)
    p.add_argument("--scores")
    p.add_argument("--summary")
    p.set_defaults(func=rate)
    p = sub.add_parser("publish")
    p.add_argument("-Slug", "--slug", required=True)
    p.add_argument("--yes", action="store_true")
    p.add_argument("--dry-run", action="store_true")
    p.set_defaults(func=publish)
    p = sub.add_parser("status")
    p.add_argument("-Slug", "--slug", required=True)
    p.set_defaults(func=status)
    p = sub.add_parser("resume")
    p.add_argument("-Slug", "--slug", required=True)
    p.set_defaults(func=resume)
    args = parser.parse_args(argv)
    try:
        args.func(args)
        return 0
    except PipelineError as error:
        print("ERROR: " + str(error), file=sys.stderr)
        return 2
    except EOFError:
        print("没有收到交互输入，操作已取消。", file=sys.stderr)
        return 130
    except KeyboardInterrupt:
        print("已取消。", file=sys.stderr)
        return 130


if __name__ == "__main__":
    raise SystemExit(main())
