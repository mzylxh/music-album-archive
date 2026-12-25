from __future__ import annotations

import hashlib
import html
import json
import random
import re
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

TEMPLATES = Path(__file__).resolve().parent / "模板"
TEMPLATE_PATH = TEMPLATES / "听众互动模板.html"
DIMENSION_KEYS = [
    "replayDesire",
    "emotionalImpact",
    "durability",
    "albumCohesion",
    "memorability",
    "novelty",
    "situationalCompanionship",
    "afterglow",
]
DEFAULT_TAGS = [
    ("night", "夜听"),
    ("replay", "循环"),
    ("commute", "通勤"),
    ("focus", "专注"),
    ("memory", "回忆"),
    ("live", "现场感"),
    ("alone", "独处"),
    ("healing", "治愈"),
]
DEFAULT_CITIES = ["上海", "北京", "成都", "东京", "悉尼", "柏林"]


def _sha(value: str, length: int = 12) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()[:length]


def _seed(slug: str, salt: str) -> int:
    return int(hashlib.sha256(f"{slug}:{salt}".encode("utf-8")).hexdigest()[:16], 16)


def storage_key(slug: str) -> str:
    return "album-listener-" + hashlib.sha1(slug.encode("utf-8")).hexdigest()[:12] + "-v1"


def _release_year(model: dict[str, Any], now: datetime) -> int:
    match = re.search(r"(?:19|20)\d{2}", model.get("meta", {}).get("Year", ""))
    if match:
        return int(match.group(0))
    return now.year


def _rating_distribution(total: int, target: int, seed: int) -> list[int]:
    rng = random.Random(seed)
    weights = [max(0.04, 1.0 - abs(value - target) * 0.22) * rng.uniform(0.82, 1.18) for value in range(1, 6)]
    weight_sum = sum(weights)
    raw = [total * weight / weight_sum for weight in weights]
    counts = [int(value) for value in raw]
    remainder = total - sum(counts)
    order = sorted(range(5), key=lambda index: (raw[index] - counts[index], -index), reverse=True)
    for index in order[:remainder]:
        counts[index] += 1
    return counts


def _track_ids(model: dict[str, Any]) -> list[str]:
    return [str(track.get("number", "")).strip() or f"{index:02d}" for index, track in enumerate(model.get("tracks", []), 1)]


def _author_scores(model: dict[str, Any]) -> dict[str, int]:
    scores = model.get("personal", {}).get("scores", {})
    return {key: int(scores[key]) if isinstance(scores.get(key), int) else 4 for key in DIMENSION_KEYS}


def _default_track_votes(track_ids: list[str], author_pick: str, slug: str) -> dict[str, int]:
    rng = random.Random(_seed(slug, "track-votes"))
    votes = {track_id: rng.randint(8, 29) for track_id in track_ids}
    if author_pick in votes:
        votes[author_pick] += rng.randint(14, 32)
    return votes


def _default_notes(tracks: list[dict[str, Any]], now: datetime) -> list[dict[str, str]]:
    titles = [str(track.get("title", "")).strip() for track in tracks if str(track.get("title", "")).strip()]
    if not titles:
        titles = ["开场曲"]
    first = titles[0]
    middle = titles[min(2, len(titles) - 1)]
    last = titles[-1]
    return [
        {"id": "d-note-1", "author": "示例听众 A", "text": f"循环到《{first}》时，先注意到的是它留下的呼吸和空间。", "date": now.strftime("%Y.%m.%d")},
        {"id": "d-note-2", "author": "示例听众 B", "text": f"《{middle}》适合把音量放低，细节会慢慢浮出来。", "date": now.strftime("%Y.%m.%d")},
        {"id": "d-note-3", "author": "示例听众 C", "text": "完整听完以后，曲序像一段有起伏的现场记录。", "date": now.strftime("%Y.%m.%d")},
        {"id": "d-note-4", "author": "示例听众 D", "text": f"听到《{last}》时又从头播放了一遍，结尾余味很足。", "date": now.strftime("%Y.%m.%d")},
    ]


def _default_memories(slug: str, release_year: int, now: datetime) -> list[dict[str, Any]]:
    rng = random.Random(_seed(slug, "memories"))
    span = max(0, now.year - release_year)
    scenes = ["夜里戴上耳机从头听", "通勤路上单曲循环", "雨天窗边完整听完", "朋友来访时一起播放", "周末整理房间时重听", "夜里散步时想起一段旋律"]
    memories = []
    for index, city in enumerate(DEFAULT_CITIES):
        year = release_year + (round(index * span / 5) if span else 0)
        date = (now - timedelta(days=6 - index)).strftime("%Y.%m.%d")
        memories.append({"id": f"d-memory-{index + 1}", "year": year, "city": city, "scene": scenes[index], "date": date})
    return memories


def default_data(album_dir: Path, model: dict[str, Any], now: datetime | None = None) -> dict[str, Any]:
    now = now or datetime.now(timezone(timedelta(hours=8)))
    slug = album_dir.name
    track_ids = _track_ids(model)
    author_scores = _author_scores(model)
    author_pick = track_ids[0] if track_ids else "01"
    total = 96 + _seed(slug, "listeners") % 141
    tag_rng = random.Random(_seed(slug, "tags"))
    tags = [{"key": key, "label": label, "count": 20 + tag_rng.randint(0, 46)} for key, label in DEFAULT_TAGS]
    release_year = _release_year(model, now)
    return {
        "schemaVersion": 1,
        "listenerTotal": total,
        "authorPick": author_pick,
        "ratingCounts": {key: _rating_distribution(total, author_scores[key], _seed(slug, key)) for key in DIMENSION_KEYS},
        "trackVotes": _default_track_votes(track_ids, author_pick, slug),
        "tags": tags,
        "notes": _default_notes(model.get("tracks", []), now),
        "memories": _default_memories(slug, release_year, now),
    }


def _valid_counts(value: Any, total: int) -> bool:
    return isinstance(value, list) and len(value) == 5 and all(isinstance(item, int) and item >= 0 for item in value) and sum(value) == total


def ensure_data(album_dir: Path, model: dict[str, Any], now: datetime | None = None) -> dict[str, Any]:
    now = now or datetime.now(timezone(timedelta(hours=8)))
    path = album_dir / "设计" / "互动数据.json"
    raw = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    slug = album_dir.name
    defaults = default_data(album_dir, model, now)
    track_ids = _track_ids(model)
    total = raw.get("listenerTotal") if isinstance(raw.get("listenerTotal"), int) and raw.get("listenerTotal", 0) > 0 else defaults["listenerTotal"]
    author_pick = str(raw.get("authorPick") or defaults["authorPick"])
    if track_ids and author_pick not in track_ids:
        author_pick = track_ids[0]
    scores = _author_scores(model)
    rating_counts = {}
    raw_ratings = raw.get("ratingCounts") if isinstance(raw.get("ratingCounts"), dict) else {}
    for key in DIMENSION_KEYS:
        counts = raw_ratings.get(key)
        rating_counts[key] = counts if _valid_counts(counts, total) else _rating_distribution(total, scores[key], _seed(slug, key))
    raw_votes = raw.get("trackVotes") if isinstance(raw.get("trackVotes"), dict) else {}
    fallback_votes = _default_track_votes(track_ids, author_pick, slug)
    track_votes = {track_id: int(raw_votes[track_id]) if isinstance(raw_votes.get(track_id), int) and raw_votes[track_id] >= 0 else fallback_votes[track_id] for track_id in track_ids}
    tags = raw.get("tags") if isinstance(raw.get("tags"), list) and raw.get("tags") else defaults["tags"]
    notes = raw.get("notes") if isinstance(raw.get("notes"), list) and raw.get("notes") else defaults["notes"]
    memories = raw.get("memories") if isinstance(raw.get("memories"), list) and raw.get("memories") else defaults["memories"]
    data = {
        "schemaVersion": 1,
        "listenerTotal": total,
        "authorPick": author_pick,
        "ratingCounts": rating_counts,
        "trackVotes": track_votes,
        "tags": tags,
        "notes": notes,
        "memories": memories,
    }
    if data != raw:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
    return data


def render_page(album_dir: Path, model: dict[str, Any], theme: dict[str, Any], assets: dict[str, Any], now: datetime | None = None) -> Path:
    now = now or datetime.now(timezone(timedelta(hours=8)))
    data = ensure_data(album_dir, model, now)
    tracks = [{"id": str(track.get("number", "")).strip() or f"{index:02d}", "title": str(track.get("title", "")).strip()} for index, track in enumerate(model.get("tracks", []), 1)]
    demo = {
        "listenerTotal": data["listenerTotal"],
        "authorScores": _author_scores(model),
        "authorPick": data["authorPick"],
        "ratingCounts": data["ratingCounts"],
        "trackVotes": data["trackVotes"],
        "tags": data["tags"],
        "notes": data["notes"],
        "memories": data["memories"],
    }
    meta = model.get("meta", {})
    album = str(meta.get("首屏主标题", "")).strip()
    artist = str(meta.get("首屏小标题", "")).strip()
    year = _release_year(model, now)
    cover = assets.get("cover", {}) if isinstance(assets, dict) else {}
    cover_path = str(cover.get("path") or theme.get("cover") or "素材/封面.jpg").replace("\\", "/")
    cover_file = album_dir / cover_path
    cover_src = "../" + cover_path.lstrip("./") + "?v=" + hashlib.sha256(cover_file.read_bytes()).hexdigest()[:12] if cover_file.exists() else "../" + cover_path.lstrip("./")
    cover_alt = str(cover.get("alt") or meta.get("封面替代文本") or f"{artist}《{album}》专辑封面")
    replacements = {
        "__ALBUM_TITLE__": html.escape(album),
        "__ARTIST__": html.escape(artist),
        "__ARTIST_UPPER__": html.escape(artist.upper()),
        "__ALBUM_UPPER__": html.escape(album.upper()),
        "__YEAR__": str(year),
        "__COVER_SRC__": html.escape(cover_src, quote=True),
        "__COVER_ALT__": html.escape(cover_alt, quote=True),
        "__STORAGE_KEY__": storage_key(album_dir.name),
        "__TRACKS_JSON__": json.dumps(tracks, ensure_ascii=False, indent=2),
        "__DEMO_JSON__": json.dumps(demo, ensure_ascii=False, indent=2),
        "__MIN_YEAR__": str(year),
        "__MAX_YEAR__": str(max(year, now.year)),
    }
    page = TEMPLATE_PATH.read_text(encoding="utf-8")
    for token, value in replacements.items():
        page = page.replace(token, value)
    if re.search(r"__[A-Z_]+__", page):
        raise ValueError("听众互动模板仍有未替换的占位符。")
    output = album_dir / "网页" / "听众互动.html"
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(page, encoding="utf-8", newline="\n")
    return output