import html
import importlib
import re
import sys
import unicodedata
import unittest
from pathlib import Path

TOOL = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(TOOL))
pipeline = importlib.import_module("核心生产线")


def normalize(value):
    text = unicodedata.normalize("NFKC", str(value)).casefold()
    text = re.sub(r"[’‘`´]", "'", text)
    return re.sub(r"\s+", " ", text).strip()


def dictionary_collected_works():
    raw = (pipeline.STYLE_DIR / "词条内容.md").read_text(encoding="utf-8")
    current = None
    works = {}
    for line in raw.splitlines():
        match = re.match(r"^####\s+(.+?)\s*/\s*(.+?)\s*$", line)
        if match:
            current = match.group(1).strip()
            works[current] = []
            continue
        if current and line.startswith("已收集作品："):
            for title, artist in re.findall(r"\*([^*]+)\*（([^）]+)）", line.split("：", 1)[1]):
                works[current].append((normalize(title), normalize(artist)))
    return works


class StyleDictionaryTests(unittest.TestCase):
    def test_published_tracks_all_appear_in_dictionary_collected_works(self):
        collected = {
            title
            for pairs in dictionary_collected_works().values()
            for title, _artist in pairs
        }
        manifest = pipeline.load_manifest()
        missing = []
        for entry in manifest.get("albums", []):
            if entry.get("status") != "published":
                continue
            model = pipeline.parse_copy(pipeline.ALBUMS_DIR / entry["slug"] / "文字稿" / "文字稿.md")
            for track in model["tracks"]:
                if normalize(track["title"]) not in collected:
                    missing.append(f'{entry["slug"]} / {track["title"]}')
        self.assertEqual(missing, [])

    def test_every_published_album_chip_is_one_dictionary_style(self):
        canonical = {
            style["en"].lower()
            for entries in pipeline.style_categories().values()
            for style in entries
        }
        manifest = pipeline.load_manifest()
        for entry in manifest.get("albums", []):
            if entry.get("status") != "published":
                continue
            model = pipeline.parse_copy(pipeline.ALBUMS_DIR / entry["slug"] / "文字稿" / "文字稿.md")
            for term in model["style"]["terms"]:
                self.assertIn(pipeline.style_display_name(term).lower(), canonical)
                self.assertEqual(pipeline.style_display_name(term), pipeline.style_display_name(term).strip())
            page_html = (pipeline.ALBUMS_DIR / entry["slug"] / "网页" / "index.html").read_text(encoding="utf-8")
            nav = re.search(r'class="style-terms"[^>]*>(.*?)</(?:nav|p)>', page_html, re.S)
            if not model["style"]["terms"]:
                self.assertIsNone(nav)
                continue
            self.assertIsNotNone(nav)
            links = re.findall(r'<a\s+href="([^"]+)"[^>]*>(.*?)</a>', nav.group(1), re.S)
            labels = [html.unescape(re.sub(r"<[^>]+>", "", item)).strip() for _href, item in links]
            self.assertTrue(labels)
            for href, label in links:
                label = html.unescape(re.sub(r"<[^>]+>", "", label)).strip()
                self.assertNotIn(">", label)
                self.assertNotIn("→", label)
                self.assertNotIn("（", label)
                self.assertIn(label.lower(), canonical)
                relative, _, anchor = href.partition("#")
                target = (pipeline.ALBUMS_DIR / entry["slug"] / "网页" / relative).resolve()
                self.assertTrue(target.exists(), f"{entry['slug']}: {href}")
                target_html = target.read_text(encoding="utf-8")
                self.assertIn(f'id="{anchor}"', target_html, f"{entry['slug']}: {href}")


if __name__ == "__main__":
    unittest.main()
