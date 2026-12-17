import contextlib
import io
import json
import os
import shutil
import subprocess
import sys
import unittest
from unittest.mock import patch
from pathlib import Path

TOOL = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(TOOL))
import album_pipeline as pipeline

SAMPLE_COPY = """# Test Artist《Test Album》网站内容母稿

## 00 页面基础与首屏

- 浏览器标题：Test Artist《Test Album》专辑档案
- 页面描述：测试页面
- 页头品牌：唱片档案 · No. 99
- 首屏小标题：Test Artist
- 首屏主标题：Test Album
- Year：2026
- City：Test City
- Genre：Rock
- Tracks：2
- 封面替代文本：测试封面
- 封面图注：测试图注
- 主题预设：editorial

## 01 视觉设计

- 色彩模块标题：色彩元素

这段是视觉测试正文。

## 02 艺人背景

### 艺人背景正文

这段是艺人测试正文。

### 艺人档案

- 身份：测试乐队
- 制作人：Test Producer

## 03 创作故事

### 制作档案

- 制作人：Test Producer
- 录音室：Test Room

### 创作故事正文

这段是创作测试正文。

### 创作时间线

- 2026｜测试完成。[来源](https://example.com/timeline)

## 04 音乐风格、表现内容、情感与价值观

- 风格词条：art rock｜post-punk

### 声音

吉他与鼓机推进。

### 内容

测试内容。

### 情感

测试情绪。

### 价值观

测试价值。

## 05 曲目

### 01 / First Track

**元素**
吉他与鼓机。

**表达**
第一首表达。

**文学**
第一首文学。

**衔接** 01 → 02
进入第二首。

### 02 / Second Track

**元素**
鼓点加速。

**表达**
第二首表达。

**文学**
第二首文学。

**衔接** 02 → 结束
收束。

## 06 乐评

### Pitchfork｜8.0 / 10

- 标签：Best New Music
- 英文评语：A careful record.
- 中文翻译：一张谨慎的唱片。
- 评语：评论判断。
- 作者、年份：Test Critic · 2026
- 链接：[原文](https://example.com/review)

## 07 私人评价

### 作者八项评分

- 重听意愿：4
- 情绪冲击：5
- 耐听度：4
- 专辑整体感：5
- 记忆点：4
- 新鲜与独特：4
- 场景陪伴：3
- 后劲：5
- 作者评分总述：测试总述

### 第一人称评价正文

测试私人正文。

## 08 资料来源

- [Test Source](https://example.com/source)
"""


class PipelineTests(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(__file__).parent / ".tmp"
        self.tmp.mkdir(exist_ok=True)
        self.album = self.tmp / "test-album"
        if self.album.exists():
            shutil.rmtree(self.album)
        (self.album / "content").mkdir(parents=True)
        (self.album / "design").mkdir()
        (self.album / "assets").mkdir()
        (self.album / "content" / "website-copy.md").write_text(SAMPLE_COPY, encoding="utf-8")
        theme = pipeline.normalize_theme(pipeline.DEFAULT_THEME)
        (self.album / "design" / "theme.json").write_text(json.dumps(theme), encoding="utf-8")
        (self.album / "assets" / "manifest.json").write_text("{}", encoding="utf-8")

    def tearDown(self):
        shutil.rmtree(self.album, ignore_errors=True)

    def test_slugify_ascii_and_fallback(self):
        self.assertEqual(pipeline.slugify("Test Artist", "Test Album", "2026", None), "test-artist-test-album-2026")
        self.assertTrue(pipeline.slugify("测试歌手", "测试专辑", None, None).startswith("album-"))

    def test_parse_track_labels(self):
        model = pipeline.parse_copy(self.album / "content" / "website-copy.md")
        self.assertEqual([track["title"] for track in model["tracks"]], ["First Track", "Second Track"])
        self.assertEqual(model["tracks"][0]["transitionLabel"], "01 → 02")
        self.assertEqual(model["tracks"][1]["transitionLabel"], "02 → 结束")
        self.assertEqual(model["personal"]["scores"]["replayDesire"], 4)

    def test_making_timeline_stays_out_of_metric_cards(self):
        model = pipeline.parse_copy(self.album / "content" / "website-copy.md")
        self.assertEqual(model["making"]["metrics"], {"制作人": "Test Producer", "录音室": "Test Room"})
        self.assertEqual(len(model["making"]["timeline"]), 1)
        rendered = pipeline.render_making(model)
        self.assertEqual(rendered.count('class="metric-card"'), 2)
        self.assertEqual(rendered.count("<li>"), 1)
        self.assertIn('href="https://example.com/timeline"', rendered)

    def test_placeholder_research_is_rejected(self):
        research = self.album / "research"
        references = self.album / "references"
        research.mkdir()
        references.mkdir()
        (research / "research-dossier.md").write_text(
            "# Test Album\n\n- 艺人：\n- 专辑：\n- 发行年份：\n\n## 2. 曲目与制作\n\n（列出标准版曲序、曲长与可核实制作人员。）\n",
            encoding="utf-8",
        )
        (references / "sources.md").write_text("# Sources\n\n- [待补](https://example.com)\n", encoding="utf-8")
        issues = pipeline.research_issues(self.album)
        self.assertTrue(any("模板" in issue for issue in issues))
        self.assertTrue(any("曲序" in issue for issue in issues))
        self.assertTrue(any("来源" in issue for issue in issues))

    def test_substantive_research_is_accepted(self):
        research = self.album / "research"
        references = self.album / "references"
        research.mkdir()
        references.mkdir()
        dossier = "# Test Album\n\n- 艺人：Test Artist\n- 专辑：Test Album\n- 发行日期：2026-01-01\n\n| # | 曲名 |\n|---:|---|\n| 01 | First Track |\n\n" + "可核实的研究内容。" * 120
        (research / "research-dossier.md").write_text(dossier, encoding="utf-8")
        (references / "sources.md").write_text(
            "# Sources\n\n- [One](https://source-one.test/one)\n- [Two](https://source-two.test/two)\n- [Three](https://source-three.test/three)\n",
            encoding="utf-8",
        )
        self.assertEqual(pipeline.research_issues(self.album), [])

    def test_progress_lines_are_incremental(self):
        path = self.album / "logs" / "research-progress.md"
        path.parent.mkdir()
        path.write_text("# 进度\n\n- 第一条发现\n- 第二条发现\n", encoding="utf-8")
        new_lines, seen = pipeline.read_progress_lines(path, 0)
        self.assertEqual(new_lines, ["第一条发现", "第二条发现"])
        self.assertEqual(seen, 2)
        path.write_text("# 进度\n\n- 第一条发现\n- 第二条发现\n- 第三条发现\n", encoding="utf-8")
        new_lines, seen = pipeline.read_progress_lines(path, seen)
        self.assertEqual(new_lines, ["第三条发现"])
        self.assertEqual(seen, 3)
        path.write_text("# 进度\n\n- 新一轮发现\n", encoding="utf-8")
        new_lines, seen = pipeline.read_progress_lines(path, seen)
        self.assertEqual(new_lines, ["新一轮发现"])
        self.assertEqual(seen, 1)

    def test_progress_report_prints_findings_without_timer(self):
        path = self.album / "logs" / "research-progress.md"
        path.parent.mkdir()
        path.write_text("- 标准版共 12 首，总长 34:23\n", encoding="utf-8")
        output = io.StringIO()
        with contextlib.redirect_stdout(output):
            seen = pipeline.report_codex_progress("research", path, 0)
        self.assertEqual(seen, 1)
        text = output.getvalue()
        self.assertIn("[Codex] research 发现：标准版共 12 首，总长 34:23", text)
        self.assertNotIn("进行中", text)

    def test_table_research_with_raw_source_urls_is_accepted(self):
        research = self.album / "research"
        references = self.album / "references"
        research.mkdir()
        references.mkdir()
        dossier = "# Test Album\n\n| 项目 | 核实内容 |\n|---|---|\n| 艺人 | Test Artist |\n| 专辑 | Test Album |\n| 美国／Apple Music发行日期 | 2026-01-01 |\n\n| # | 曲名 |\n|---:|---|\n| 1 | First Track |\n\n" + "可核实的研究内容。" * 120
        (research / "research-dossier.md").write_text(dossier, encoding="utf-8")
        (references / "sources.md").write_text(
            "# Sources\n\n- One — https://source-one.test/one\n- Two — https://source-two.test/two\n- Three — https://source-three.test/three\n",
            encoding="utf-8",
        )
        self.assertEqual(pipeline.research_issues(self.album), [])

    def test_markdown_inline(self):
        rendered = pipeline.md_inline("**重点** [来源](https://example.com)")
        self.assertIn("<strong>重点</strong>", rendered)
        self.assertIn('href="https://example.com"', rendered)

    def test_bridge_builds_static_site(self):
        entry = {"slug": "test-album", "artist": "Test Artist", "album": "Test Album", "index": 99, "status": "draft"}
        result = pipeline.build_site(self.album, entry, strict=False)
        html = (result["site"] / "index.html").read_text(encoding="utf-8")
        js = (result["site"] / "site.js").read_text(encoding="utf-8")
        self.assertIn("Test Album", html)
        self.assertIn("歌词文学鉴赏", html)
        self.assertRegex(html, r"\.\./assets/cover\.(?:jpg|svg)\?v=[a-f0-9]{12}")
        self.assertIn("First Track", js)
        self.assertNotIn("__TRACKS_JSON__", js)
        self.assertTrue((result["site"] / "site.css").exists())

    def test_theme_with_mid_gray_mist_keeps_readable_ink(self):
        theme = pipeline.normalize_theme({
            "active": "editorial",
            "palette": {
                "paper": "#F3F5F5",
                "ink": "#1F2324",
                "inkSoft": "#707676",
                "accent": "#02A0C3",
                "accentSoft": "#5B94A5",
                "highlight": "#B7DDE5",
                "mist": "#83878A",
                "wash": "#E7EBEC",
            },
        })
        palette = theme["palette"]
        muted = pipeline._mix_hex(palette["mist"], palette["paper"], 0.24)
        surfaces = [palette["paper"], palette["wash"], muted]
        self.assertGreaterEqual(min(pipeline._contrast_ratio(palette["ink"], bg) for bg in surfaces), 7.0)
        self.assertGreaterEqual(min(pipeline._contrast_ratio(palette["inkSoft"], bg) for bg in surfaces), 5.2)
        self.assertGreaterEqual(min(pipeline._contrast_ratio(palette["accent"], bg) for bg in surfaces), 5.2)
        self.assertEqual(palette["mist"], "#83878A")
        self.assertNotEqual(palette["ink"], "#FFFFFF")
        css = pipeline.render_css(theme)
        self.assertIn(f"--sky-pale: {muted};", css)

    def test_style_links_follow_standard_taxonomy(self):
        categories = pipeline.style_categories()
        self.assertEqual(list(categories), ["Rock", "Pop", "R&B / Soul", "Folk", "Classical"])
        self.assertEqual([len(items) for items in categories.values()], [8, 9, 3, 1, 1])
        groups = pipeline.style_groups()
        self.assertEqual([len(items) for items in groups.values()], [4, 4, 2, 1, 1])
        self.assertEqual(
            [[style["en"] for style in group["styles"]] for group in groups["Rock"]],
            [["art rock"], ["alternative rock", "indie rock", "post-punk", "lo-fi"], ["blues rock"], ["pop rock", "soft rock"]],
        )
        self.assertEqual(categories["Pop"][0]["group"], "Synth & Electronic Pop / 合成器与电子流行")
        expected = {
            "blue-eyed soul": "rnb-soul.html#blue-eyed-soul",
            "soul": "rnb-soul.html#soul",
            "R&B": "rnb-soul.html#r-b",
            "Québec chanson": "pop.html#quebec-chanson",
            "choral music": "classical.html#choral-music",
            "indie folk": "folk.html#indie-folk",
            "lo-fi": "rock.html#lo-fi",
            "Rock → Art & Experimental Rock → art rock": "rock.html#art-rock",
        }
        for term, target in expected.items():
            self.assertTrue(pipeline.style_link(term).endswith(target))

    def test_codex_timeout_settings_and_command(self):
        with patch.dict(os.environ, {}, clear=True):
            self.assertEqual(pipeline.codex_timeout_seconds("research"), 5400)
            self.assertEqual(pipeline.codex_timeout_seconds("editorial"), 3600)
            os.environ["ALBUM_CODEX_TIMEOUT"] = "120"
            self.assertEqual(pipeline.codex_timeout_seconds("research"), 120)
            os.environ["ALBUM_CODEX_RESEARCH_TIMEOUT"] = "7200"
            self.assertEqual(pipeline.codex_timeout_seconds("research"), 7200)
            self.assertEqual(pipeline.network_retry_settings(), (60, 3))
            os.environ["ALBUM_NETWORK_RETRY_WAIT"] = "7"
            os.environ["ALBUM_NETWORK_RETRY_COUNT"] = "2"
            self.assertEqual(pipeline.network_retry_settings(), (7, 2))
        with patch.object(pipeline, "find_codex", return_value="codex"):
            command = pipeline.codex_command(Path("album"), Path("last.md"), "session-123")
        self.assertIn('approval_policy="never"', command)
        self.assertEqual(command[-2:], ["resume", "session-123"])

    def test_network_error_detection_and_retry_runner(self):
        self.assertTrue(pipeline.is_network_error("fatal: unable to access repo: Recv failure: Connection was reset"))
        self.assertFalse(pipeline.is_network_error("SyntaxError: invalid syntax"))
        failed = subprocess.CompletedProcess(["git", "push"], 1, "", "fatal: unable to access repo: Failed to connect to github.com:443")
        succeeded = subprocess.CompletedProcess(["git", "push"], 0, "pushed", "")
        with patch.dict(os.environ, {"ALBUM_NETWORK_RETRY_WAIT": "7", "ALBUM_NETWORK_RETRY_COUNT": "2"}, clear=True):
            with patch.object(pipeline.subprocess, "run", side_effect=[failed, succeeded]) as run_mock, patch.object(pipeline.time, "sleep") as sleep_mock:
                completed = pipeline.run_with_network_retry(["git", "push", "github", "master"], pipeline.ROOT, "Git push")
        self.assertEqual(completed.returncode, 0)
        self.assertEqual(run_mock.call_count, 2)
        sleep_mock.assert_called_once_with(7)

    def test_extract_session_and_research_timeout_state(self):
        log = "OpenAI Codex\nsession id: 01a28375-925e-7cf3-9ec7-65a7439212e3\n"
        self.assertEqual(pipeline.extract_codex_session_id(log), "01a28375-925e-7cf3-9ec7-65a7439212e3")
        with patch.object(pipeline, "run_codex", side_effect=pipeline.PipelineError("timeout")):
            with self.assertRaises(pipeline.PipelineError):
                pipeline.run_research_and_validate(self.album, {"ARTIST": "Test Artist"})
        state = pipeline.load_json(pipeline.state_path(self.album), {})
        self.assertEqual(state.get("stage"), "research")

    def test_self_service_powershell_scripts_are_ps51_safe(self):
        scripts = list((pipeline.ROOT / "tools").glob("*.ps1"))
        self.assertGreaterEqual(len(scripts), 2)
        for script in scripts:
            raw = script.read_bytes()
            if any(byte >= 0x80 for byte in raw):
                self.assertTrue(raw.startswith(b"\xef\xbb\xbf"), f"{script.name} 含中文但缺少 UTF-8 BOM")
        optimizer = (pipeline.ROOT / "tools" / "optimize-images.ps1").read_text(encoding="utf-8-sig")
        self.assertNotIn("Set-Content -LiteralPath $manifestFile.FullName -Encoding utf8", optimizer)
        self.assertNotIn("Get-Content -LiteralPath $manifestFile.FullName -Raw | ConvertFrom-Json", optimizer)
        self.assertIn("ReadAllText($manifestFile.FullName", optimizer)
        self.assertIn("[System.Text.UTF8Encoding]::new($false)", optimizer)
        interactive = (pipeline.ROOT / "tools" / "album-interactive.ps1").read_text(encoding="utf-8-sig")
        self.assertIn("@('publish', '-Slug', $slug, '--yes')", interactive)

    def test_find_git_uses_override_path_and_builds_commands(self):
        fake_git = self.album / "fake-git.exe"
        fake_git.write_text("", encoding="utf-8")
        with patch.dict(os.environ, {"ALBUM_GIT": str(fake_git)}, clear=False):
            self.assertEqual(pipeline.find_git(), str(fake_git))
        with patch.dict(os.environ, {"ALBUM_GIT": ""}, clear=False):
            with patch.object(pipeline.shutil, "which", return_value="C:/tools/git.exe"):
                self.assertEqual(pipeline.find_git(), "C:/tools/git.exe")
        with patch.object(pipeline, "find_git", return_value="C:/tools/git.exe"):
            self.assertEqual(
                pipeline.git_command("push", "github", "master"),
                ["C:/tools/git.exe", "push", "github", "master"],
            )

    def test_missing_track_field_is_critical(self):
        model = pipeline.parse_copy(self.album / "content" / "website-copy.md")
        model["tracks"][0]["literature"] = ""
        issues = pipeline.validate_model(model, strict=True)
        self.assertTrue(pipeline.critical_issues(issues))


if __name__ == "__main__":
    unittest.main()
