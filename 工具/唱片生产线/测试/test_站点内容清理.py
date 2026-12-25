import json
import sys
import unittest
from pathlib import Path

TOOL = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(TOOL))
import importlib

pipeline = importlib.import_module("核心生产线")

REPLY_MARKERS = (
    "作者回信",
    "Author's replies",
    "note-reply-link",
    "reply-toggle",
    "reply-list",
    "replies-block",
    "letter-pair",
    "hasReply",
    "renderReplies",
)
EVIDENCE_MARKERS = (
    "Rolling Stone",
    "Pitchfork",
    "NME",
    "DIY",
    "Independent",
    "Zane Lowe",
    "Apple Music",
    "乐评",
    "华纳版豆瓣",
    "n-buna",
    "官方",
)


class PublishedSiteCleanupTests(unittest.TestCase):
    def published_entries(self):
        manifest = pipeline.load_manifest()
        return [entry for entry in manifest.get("albums", []) if entry.get("status") == "published"]

    def test_listener_interaction_has_no_author_replies(self):
        for entry in self.published_entries():
            album_dir = pipeline.ALBUMS_DIR / entry["slug"]
            pages = [album_dir / "网页" / "听众互动.html"]
            if entry["slug"] == "arcade-fire-funeral":
                pages.append(album_dir / "听众互动-离线测试.html")
            for page in pages:
                text = page.read_text(encoding="utf-8")
                for marker in REPLY_MARKERS:
                    self.assertNotIn(marker, text, f"{page}: {marker}")

            data_path = album_dir / "设计" / "互动数据.json"
            if data_path.exists():
                data = json.loads(data_path.read_text(encoding="utf-8"))
                self.assertNotIn("replies", data, str(data_path))
                for note in data.get("notes", []):
                    self.assertNotIn("hasReply", note, str(data_path))

    def test_parent_scripts_have_no_reply_scroll_bridge(self):
        for entry in self.published_entries():
            script = (pipeline.ALBUMS_DIR / entry["slug"] / "网页" / "脚本.js").read_text(encoding="utf-8")
            self.assertNotIn("listener-interaction-scroll", script, entry["slug"])

    def test_remaining_transitions_have_explicit_source_attribution(self):
        for entry in self.published_entries():
            copy_path = pipeline.ALBUMS_DIR / entry["slug"] / "文字稿" / "文字稿.md"
            model = pipeline.parse_copy(copy_path)
            for track in model["tracks"]:
                transition = track.get("transition", "").strip()
                if not transition:
                    continue
                self.assertTrue(
                    any(marker in transition for marker in EVIDENCE_MARKERS),
                    f"{entry['slug']} / {track['number']} 缺少明确来源归属：{transition}",
                )


if __name__ == "__main__":
    unittest.main()
