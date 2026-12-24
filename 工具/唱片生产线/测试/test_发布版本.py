import importlib
import sys
import unittest
from datetime import datetime, timezone
from pathlib import Path

TOOL = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(TOOL))
pipeline = importlib.import_module("核心生产线")


class ReleaseVersionTests(unittest.TestCase):
    def test_first_release_of_day_uses_beijing_date(self):
        manifest = {"siteRelease": {"version": "v2026.12.21.3", "uploadedAt": "2026-12-21T14:43:51+08:00"}}
        release = pipeline.next_site_release(manifest, datetime(2026, 12, 23, 14, 4, 49, tzinfo=timezone.utc))
        self.assertEqual(release, {"version": "v2026.12.23.1", "uploadedAt": "2026-12-23T22:04:49+08:00"})
        self.assertEqual(manifest["siteRelease"], release)

    def test_same_day_release_increments_sequence(self):
        manifest = {"siteRelease": {"version": "v2026.12.23.1", "uploadedAt": "2026-12-23T22:04:49+08:00"}}
        release = pipeline.next_site_release(manifest, datetime(2026, 12, 23, 15, 0, 0, tzinfo=timezone.utc))
        self.assertEqual(release["version"], "v2026.12.23.2")
        self.assertEqual(release["uploadedAt"], "2026-12-23T23:00:00+08:00")

    def test_homepage_randomizes_album_order_each_load(self):
        template = (pipeline.TEMPLATES / "首页模板.html").read_text(encoding="utf-8")
        self.assertIn("const shuffleAlbums", template)
        self.assertIn("Math.random()", template)
        self.assertIn('addEventListener("DOMContentLoaded", shuffleAlbums', template)
        self.assertIn("grid.replaceChildren(...cards)", template)

    def test_next_day_resets_sequence(self):
        manifest = {"siteRelease": {"version": "v2026.12.23.9"}}
        release = pipeline.next_site_release(manifest, datetime(2026, 12, 24, 0, 30, 0, tzinfo=timezone.utc))
        self.assertEqual(release, {"version": "v2026.12.24.1", "uploadedAt": "2026-12-24T08:30:00+08:00"})


if __name__ == "__main__":
    unittest.main()