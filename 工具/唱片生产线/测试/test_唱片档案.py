import contextlib
import io
import json
import os
import re
import shutil
import subprocess
import sys
import unittest
from unittest.mock import patch
from pathlib import Path

TOOL = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(TOOL))
import importlib
pipeline = importlib.import_module("核心生产线")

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
- 首页主风格：Rock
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

- 2026｜测试完成

## 04 音乐风格、表现内容、情感与价值观

- 风格词条：art rock｜post-punk

### 音乐风格

吉他与鼓机推进。

### 表现内容

测试内容。

### 情感

测试情绪。

### 价值观

测试价值。

## 05 曲目

### 01 / First Track

**元素**
词曲：Test Artist
吉他、鼓机：Test Musician

**表达**
第一首表达。

**文学**
“First line.”
“第一句。”

**衔接** 01 → 02
进入第二首。

### 02 / Second Track

**元素**
词曲：Test Artist
鼓：Test Drummer

**表达**
第二首表达。

**文学**
“Second line.”
“第二句。”

**衔接** 02 → 结束
收束。

## 06 乐评

### Pitchfork｜8.0 / 10

- 英文评语：A careful record.
- 中文翻译：一张谨慎的唱片。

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
        self.tmp = Path(__file__).parent / ".临时"
        self.tmp.mkdir(exist_ok=True)
        self.album = self.tmp / "test-album"
        if self.album.exists():
            shutil.rmtree(self.album)
        (self.album / "文字稿").mkdir(parents=True)
        (self.album / "设计").mkdir()
        (self.album / "素材").mkdir()
        (self.album / "文字稿" / "文字稿.md").write_text(SAMPLE_COPY, encoding="utf-8")
        theme = pipeline.normalize_theme(pipeline.DEFAULT_THEME)
        (self.album / "设计" / "主题.json").write_text(json.dumps(theme), encoding="utf-8")
        (self.album / "素材" / "素材清单.json").write_text("{}", encoding="utf-8")

    def tearDown(self):
        shutil.rmtree(self.album, ignore_errors=True)

    def test_release_time_formats_in_beijing_time(self):
        self.assertEqual(pipeline.format_release_time("2026-12-18T16:20:00+08:00"), "2026-12-18 16:20（北京时间）")
        self.assertEqual(pipeline.format_release_time(""), "未记录")

    def test_slugify_ascii_and_unicode(self):
        self.assertEqual(pipeline.slugify("Test Artist", "Test Album", "2026", None), "test-artist-test-album-2026")
        self.assertEqual(pipeline.slugify("测试歌手", "测试专辑", None, None), "测试歌手-测试专辑")
        self.assertEqual(pipeline.slugify("ヨルシカ", "二人称", None, None), "ヨルシカ-二人称")
        self.assertTrue(pipeline.slugify("🎵", "🎶", None, None).startswith("album-"))

    def test_parse_scores_accepts_common_separators_and_validates(self):
        self.assertEqual(pipeline.parse_scores("3.3.3.2.3.3.2.2"), [3, 3, 3, 2, 3, 3, 2, 2])
        self.assertEqual(pipeline.parse_scores("4，5、4；5 4。4／3;5"), [4, 5, 4, 5, 4, 4, 3, 5])
        for bad in ("3,3,3", "6,5,4,3,2,1,4,5", "4,x,4,5,4,4,3,5"):
            with self.assertRaises(pipeline.PipelineError):
                pipeline.parse_scores(bad)

    def test_incomplete_editorial_reply_is_detected(self):
        refusal = "抱歉，上一轮内容被内容过滤器拦截，我无法重试或通过改写绕过限制。"
        self.assertEqual(pipeline.missing_copy_sections(refusal), list(pipeline.REQUIRED_COPY_SECTIONS))
        self.assertEqual(pipeline.missing_copy_sections(SAMPLE_COPY), [])

    def test_parse_track_labels(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        self.assertEqual([track["title"] for track in model["tracks"]], ["First Track", "Second Track"])
        self.assertEqual(model["tracks"][0]["transitionLabel"], "01 → 02")
        self.assertEqual(model["tracks"][1]["transitionLabel"], "02 → 结束")
        self.assertEqual(model["personal"]["scores"]["replayDesire"], 4)
    def test_style_terms_normalize_enumeration_and_pending_labels(self):
        raw = "Pop（待审核）、pop rock（待审核）、chamber pop（待审核）、art pop（待审核）"
        self.assertEqual(pipeline.normalize_style_terms(raw), ["pop rock", "chamber pop", "art pop"])
        self.assertEqual(pipeline.normalize_style_terms("Rock｜post-punk｜post-punk"), ["post-punk"])
        self.assertEqual(pipeline.normalize_style_terms("Pop"), ["Pop"])

    def test_pending_style_terms_pass_validation_until_publish(self):
        copy_path = self.album / "文字稿" / "文字稿.md"
        copy_text = copy_path.read_text(encoding="utf-8")
        copy_path.write_text(copy_text.replace("art rock｜post-punk", "test-only-pop（待审核）｜art rock"), encoding="utf-8")
        model = pipeline.parse_copy(copy_path)
        self.assertEqual(model["style"]["terms"], ["test-only-pop（待审核）", "art rock"])
        issues = pipeline.validate_model(model, strict=True)
        self.assertFalse(any("test-only-pop" in issue for issue in issues))

        copy_path.write_text(copy_text.replace("art rock｜post-punk", "Pop"), encoding="utf-8")
        category_model = pipeline.parse_copy(copy_path)
        category_issues = pipeline.validate_model(category_model, strict=True)
        self.assertTrue(any("顶层分类" in issue for issue in category_issues))

    def test_pending_style_link_stores_clean_term(self):
        style_dir = self.tmp / "dictionary-pending"
        style_dir.mkdir(exist_ok=True)
        (style_dir / "词条内容.md").write_text("# 词典\n\n## Pop\n\n### Test / 测试\n\n#### test-pop / 测试流行\n\n说明。\n", encoding="utf-8")
        with patch.object(pipeline, "STYLE_DIR", style_dir):
            href = pipeline.style_link("city pop（待审核）")
            pending = json.loads((style_dir / "待审核词条.json").read_text(encoding="utf-8"))
        self.assertTrue(href.endswith("待审核.html#city-pop"))
        self.assertEqual(pending["styles"][0]["term"], "city pop")
        self.assertEqual(pending["styles"][0]["slug"], "city-pop")

    def test_md_inline_handles_code_relative_links_and_parentheses(self):
        raw = "查看 `素材/封面.jpg`、[Wikipedia](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Cover_art) 与 [素材清单](../素材/素材清单.json)。"
        rendered = pipeline.md_inline(raw)
        self.assertIn("<code>素材/封面.jpg</code>", rendered)
        self.assertIn("Wikipedia", rendered)
        self.assertIn("素材清单", rendered)
        self.assertNotIn("href=", rendered)
        self.assertNotIn("`", rendered)
        self.assertNotIn("](", rendered)
        linked = pipeline.md_inline(raw, allow_links=True)
        self.assertIn('href="https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Cover_art"', linked)
        self.assertIn('href="../素材/素材清单.json"', linked)

    def test_find_markdown_links_preserves_balanced_url_parentheses(self):
        links = pipeline.find_markdown_links("[One](https://example.com/a_(b)) and [Two](../file.json)")
        self.assertEqual(links[0][1], "https://example.com/a_(b)")
        self.assertEqual(links[1][1], "../file.json")

    def test_md_lines_breaks_structured_fields_and_strips_links(self):
        rendered = pipeline.md_lines("美国创作歌手、吉他手｜John Clayton Mayer｜1977.10.16｜[来源](https://example.com)")
        self.assertEqual(rendered.count("<br>"), 3)
        self.assertIn("John Clayton Mayer", rendered)
        self.assertNotIn("href=", rendered)

    def test_style_renderer_has_four_plain_sections(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        rendered = pipeline.render_style(model)
        self.assertEqual(rendered.count('<section class="style-block"'), 4)
        for heading in ("音乐风格", "表现内容", "情感", "价值观"):
            self.assertIn(f">{heading}</h3>", rendered)
        self.assertNotIn("theme-card", rendered)
        self.assertIn('href="../../../音乐风格词典/摇滚.html#art-rock"', rendered)
        self.assertIn('href="../../../音乐风格词典/摇滚.html#post-punk"', rendered)

    def test_reviews_only_keep_score_quote_and_translation(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        model["reviews"][0].update({"tag": "Best New Music", "summary": "奇怪的补充语言", "credit": "Test Critic", "url": "https://example.com/review"})
        rendered = pipeline.render_reviews(model)
        self.assertIn('class="review-score"', rendered)
        self.assertIn("<blockquote", rendered)
        self.assertIn("中文翻译", rendered)
        for forbidden in ("Best New Music", "奇怪的补充语言", "Test Critic", "评论原文", "review-summary", "review-credit", "综合判断"):
            self.assertNotIn(forbidden, rendered)

    def test_sources_dedupe_by_source_family(self):
        sources = [
            {"label": "Apple Music", "url": "https://music.apple.com/album/1"},
            {"label": "Apple iTunes", "url": "https://itunes.apple.com/lookup?id=1"},
            {"label": "Apple Artist", "url": "https://music.apple.com/artist/1"},
            {"label": "Example One", "url": "https://www.example.com/one"},
            {"label": "Example Two", "url": "https://example.com/two"},
        ]
        result = pipeline.dedupe_sources(sources)
        self.assertEqual([item["label"] for item in result], ["Apple Music", "Example One"])

    def test_published_album_chapters_and_source_typography(self):
        root = TOOL.parents[1]
        pages = sorted((root / "专辑").glob("*/网页/index.html"))
        self.assertEqual(len(pages), 20)
        for page in pages:
            html = page.read_text(encoding="utf-8")
            with self.subTest(page=page.parent.parent.name):
                for element_id, number, title in (
                    ("listener-interaction", "07", "听众互动"),
                    ("sources", "08", "资料来源"),
                ):
                    match = re.search(rf'<section\b[^>]*\bid="{element_id}"[^>]*>(.*?)</section>', html, re.S)
                    self.assertIsNotNone(match)
                    body = match.group(1)
                    self.assertIn(f'<p class="chapter__index">{number}</p>', body)
                    self.assertIn(f'>{title}</h2>', body)
        css_files = sorted((root / "专辑").glob("*/网页/样式.css"))
        self.assertEqual(len(css_files), 20)
        for css_file in css_files:
            self.assertNotRegex(css_file.read_text(encoding="utf-8"), r"\.chapter--sources\s+\.chapter__index")

    def test_sources_render_as_flat_wide_grid(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        rendered = pipeline.render_sources(model)
        self.assertIn('<header class="chapter__head"><p class="chapter__index">08</p><h2 class="chapter__title" id="sources-title">资料来源</h2></header>', rendered)
        self.assertNotIn('<p class="chapter__index">09</p>', rendered)
        self.assertIn('<ul class="source-list source-list--wide">', rendered)
        self.assertIn('href="https://example.com/source"', rendered)
        self.assertNotIn("来源索引", rendered)
        self.assertNotIn("sources-grid", rendered)

    def test_track_transition_is_optional(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        model["tracks"][0]["transition"] = ""
        self.assertFalse(any("衔接" in issue for issue in pipeline.validate_model(model, strict=True)))

    def test_making_timeline_stays_out_of_metric_cards(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        self.assertEqual(model["making"]["metrics"], {"制作人": "Test Producer", "录音室": "Test Room"})
        self.assertEqual(len(model["making"]["timeline"]), 1)
        rendered = pipeline.render_making(model)
        self.assertEqual(rendered.count('class="metric-card"'), 2)
        self.assertEqual(rendered.count("<li>"), 1)
        self.assertIn("2026<br>测试完成", rendered)
        self.assertNotIn('href=', rendered)

    def test_placeholder_research_is_rejected(self):
        research = self.album / "研究资料"
        references = self.album / "参考资料"
        research.mkdir()
        references.mkdir()
        (research / "研究档案.md").write_text(
            "# Test Album\n\n- 艺人：\n- 专辑：\n- 发行年份：\n\n## 2. 曲目与制作\n\n（列出标准版曲序、曲长与可核实制作人员。）\n",
            encoding="utf-8",
        )
        (references / "资料来源.md").write_text("# Sources\n\n- [待补](https://example.com)\n", encoding="utf-8")
        issues = pipeline.research_issues(self.album)
        self.assertTrue(any("模板" in issue for issue in issues))
        self.assertTrue(any("曲序" in issue for issue in issues))
        self.assertTrue(any("来源" in issue for issue in issues))

    def test_substantive_research_is_accepted(self):
        research = self.album / "研究资料"
        references = self.album / "参考资料"
        research.mkdir()
        references.mkdir()
        dossier = "# Test Album\n\n- 艺人：Test Artist\n- 专辑：Test Album\n- 发行日期：2026-01-01\n\n| # | 曲名 |\n|---:|---|\n| 01 | First Track |\n\n" + "可核实的研究内容。" * 120
        (research / "研究档案.md").write_text(dossier, encoding="utf-8")
        (references / "资料来源.md").write_text(
            "# Sources\n\n- [One](https://source-one.test/one)\n- [Two](https://source-two.test/two)\n- [Three](https://source-three.test/three)\n",
            encoding="utf-8",
        )
        self.assertEqual(pipeline.research_issues(self.album), [])

    def test_research_tracklist_with_leading_act_column_is_accepted(self):
        research = self.album / "研究资料"
        references = self.album / "参考资料"
        research.mkdir()
        references.mkdir()
        dossier = (
            "# Test Album\n\n- 艺人：Test Artist\n- 专辑：Test Album\n- 发行日期：2026-01-01\n\n"
            "| 幕次 | 曲序 | 曲名 |\n|---|---:|---|\n"
            "| 第一幕 秋 | 1 | First Track |\n"
            "| 第一幕 秋 | 2 | Second Track |\n\n"
            + "可核实的研究内容。" * 120
        )
        (research / "研究档案.md").write_text(dossier, encoding="utf-8")
        (references / "资料来源.md").write_text(
            "# Sources\n\n- [One](https://source-one.test/one)\n- [Two](https://source-two.test/two)\n- [Three](https://source-three.test/three)\n",
            encoding="utf-8",
        )
        self.assertEqual(pipeline.research_issues(self.album), [])

    def test_clean_generated_markdown_strips_body_template_advisories(self):
        raw = (
            "# Test Album\n\n> 版本：1.0\n\n"
            "## 01 视觉设计\n\n> 允许边界：不要写主题预设。\n\n封面正文。\n"
        )
        cleaned = pipeline.clean_generated_markdown(raw)
        self.assertIn("> 版本：1.0", cleaned)
        self.assertNotIn("允许边界", cleaned)
        self.assertIn("封面正文。", cleaned)

    def test_progress_lines_are_incremental(self):
        path = self.album / "日志" / "研究进度.md"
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
        path = self.album / "日志" / "研究进度.md"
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
        research = self.album / "研究资料"
        references = self.album / "参考资料"
        research.mkdir()
        references.mkdir()
        dossier = "# Test Album\n\n| 项目 | 核实内容 |\n|---|---|\n| 艺人 | Test Artist |\n| 专辑 | Test Album |\n| 美国／Apple Music发行日期 | 2026-01-01 |\n\n| # | 曲名 |\n|---:|---|\n| 1 | First Track |\n\n" + "可核实的研究内容。" * 120
        (research / "研究档案.md").write_text(dossier, encoding="utf-8")
        (references / "资料来源.md").write_text(
            "# Sources\n\n- One — https://source-one.test/one\n- Two — https://source-two.test/two\n- Three — https://source-three.test/three\n",
            encoding="utf-8",
        )
        self.assertEqual(pipeline.research_issues(self.album), [])

    def test_markdown_inline(self):
        rendered = pipeline.md_inline("**重点** [来源](https://example.com)")
        self.assertIn("<strong>重点</strong>", rendered)
        self.assertIn("来源", rendered)
        self.assertNotIn("href=", rendered)
        linked = pipeline.md_inline("**重点** [来源](https://example.com)", allow_links=True)
        self.assertIn('href="https://example.com"', linked)

    def test_bridge_builds_static_site(self):
        entry = {"slug": "test-album", "artist": "Test Artist", "album": "Test Album", "index": 99, "status": "draft"}
        result = pipeline.build_site(self.album, entry, strict=False)
        html = (result["site"] / "index.html").read_text(encoding="utf-8")
        js = (result["site"] / "脚本.js").read_text(encoding="utf-8")
        self.assertIn("Test Album", html)
        self.assertNotIn("歌词文学鉴赏", html)
        self.assertNotIn('<figcaption><span>测试图注</span></figcaption>', html)
        self.assertEqual(html.count('<section class="style-block"'), 4)
        self.assertIn('<ul class="source-list source-list--wide">', html)
        self.assertIn("资料来源", html)
        self.assertNotIn("来源索引", html)
        self.assertRegex(html, r"\.\./素材/封面\.(?:jpg|svg)\?v=[a-f0-9]{12}")
        self.assertRegex(html, r'脚本\.js\?v=[a-f0-9]{12}')
        self.assertIn("First Track", js)
        self.assertNotIn("__TRACKS_JSON__", js)
        self.assertTrue((result["site"] / "样式.css").exists())

    def test_build_site_generates_listener_interaction_and_author_scores(self):
        entry = {"slug": "test-album", "artist": "Test Artist", "album": "Test Album", "index": 99, "status": "draft"}
        result = pipeline.build_site(self.album, entry, strict=False)
        site = result["site"]
        html = (site / "index.html").read_text(encoding="utf-8")
        js = (site / "脚本.js").read_text(encoding="utf-8")
        css = (site / "样式.css").read_text(encoding="utf-8")
        page = (site / "听众互动.html").read_text(encoding="utf-8")
        data = json.loads((self.album / "设计" / "互动数据.json").read_text(encoding="utf-8"))
        self.assertIn('id="listener-interaction-frame"', html)
        self.assertIn('href="#listener-interaction"', html)
        self.assertIn("资料来源", html)
        self.assertIn('<header class="chapter__head"><p class="chapter__index">07</p><h2 class="chapter__title" id="listener-interaction-title">听众互动</h2></header>', html)
        self.assertIn('<header class="chapter__head"><p class="chapter__index">08</p><h2 class="chapter__title" id="sources-title">资料来源</h2></header>', html)
        self.assertIn(".listener-interaction-frame", css)
        self.assertIn("listener-interaction-height-request", js)
        self.assertIn('"configured": true', js)
        self.assertIn("Test Album · 听众互动", page)
        self.assertIn("album-listener-", page)
        self.assertIn('"authorScores": {', page)
        self.assertIn('"replayDesire": 4', page)
        self.assertNotIn('id="personal-evaluation"', html)
        self.assertNotIn("私人评价", html)
        self.assertNotIn("trackVotes", data)
        self.assertTrue(all("count" not in tag for tag in data["tags"]))
        self.assertNotIn("本机演示", page)
        self.assertNotIn("短笺经作者审核通过后", page)
        self.assertNotIn("trackVotes", page)
        self.assertIn("function reviewMemoryEntry", page)
        self.assertTrue(all(sum(counts) == data["listenerTotal"] for counts in data["ratingCounts"].values()))

    def test_build_site_preserves_legacy_listener_page_without_data(self):
        site = self.album / "网页"
        site.mkdir()
        legacy = site / "听众互动.html"
        legacy.write_text("<!doctype html><title>legacy listener</title>", encoding="utf-8")
        entry = {"slug": "test-album", "artist": "Test Artist", "album": "Test Album", "index": 99, "status": "draft"}
        pipeline.build_site(self.album, entry, strict=False)
        self.assertEqual(legacy.read_text(encoding="utf-8"), "<!doctype html><title>legacy listener</title>")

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
        self.assertEqual(list(categories), ["Rock", "Pop", "R&B / Soul", "Electronic", "Jazz", "Folk", "Classical"])
        self.assertEqual([len(items) for items in categories.values()], [8, 10, 5, 2, 2, 1, 4])
        groups = pipeline.style_groups()
        self.assertEqual([len(items) for items in groups.values()], [4, 5, 3, 2, 1, 1, 2])
        self.assertEqual(
            [[style["en"] for style in group["styles"]] for group in groups["Rock"]],
            [["art rock"], ["alternative rock", "indie rock", "post-punk", "lo-fi"], ["blues rock"], ["pop rock", "soft rock"]],
        )
        self.assertEqual(categories["Pop"][0]["group"], "Synth & Electronic Pop / 合成器与电子流行")
        expected = {
            "blue-eyed soul": "节奏布鲁斯与灵魂乐.html#blue-eyed-soul",
            "soul": "节奏布鲁斯与灵魂乐.html#soul",
            "R&B": "节奏布鲁斯与灵魂乐.html#r-b",
            "Québec chanson": "流行.html#quebec-chanson",
            "choral music": "古典.html#choral-music",
            "indie folk": "民谣.html#indie-folk",
            "lo-fi": "摇滚.html#lo-fi",
            "Rock → Art & Experimental Rock → art rock": "摇滚.html#art-rock",
            "Rock > Blues & Roots Rock > blues rock": "摇滚.html#blues-rock",
            "R&B / Soul > Rhythm & Blues > R&B": "节奏布鲁斯与灵魂乐.html#r-b",
            "R&B / Soul > Soul & Blue-Eyed Soul > soul": "节奏布鲁斯与灵魂乐.html#soul",
            "Disco & Funk > funk": "节奏布鲁斯与灵魂乐.html#funk",
            "Pop > Pop & Soft Rock > pop rock": "摇滚.html#pop-rock",
            "prog-pop": "流行.html#prog-pop",
            "disco": "节奏布鲁斯与灵魂乐.html#disco",
            "funk": "节奏布鲁斯与灵魂乐.html#funk",
            "house": "电子.html#house",
            "jazz fusion": "爵士.html#jazz-fusion",
            "electro-jazz-funk": "爵士.html#electro-jazz-funk",
            "solo piano": "古典.html#solo-piano",
            "contemporary instrumental": "古典.html#contemporary-instrumental",
            "minimalism": "古典.html#minimalism",
            "ambient": "电子.html#ambient",
        }
        for term, target in expected.items():
            self.assertTrue(pipeline.style_link(term).endswith(target))
        self.assertEqual(pipeline.style_display_name("Folk > Contemporary & Indie Folk > indie folk"), "indie folk")
        self.assertEqual(pipeline.style_display_name("Chamber Pop（室内流行）"), "chamber pop")
        self.assertEqual(pipeline.style_display_name("Rock → Art & Experimental Rock → art rock"), "art rock")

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
        scripts = list((pipeline.ROOT / "工具").glob("*.ps1"))
        self.assertGreaterEqual(len(scripts), 2)
        for script in scripts:
            raw = script.read_bytes()
            if any(byte >= 0x80 for byte in raw):
                self.assertTrue(raw.startswith(b"\xef\xbb\xbf"), f"{script.name} 含中文但缺少 UTF-8 BOM")
        optimizer = (pipeline.ROOT / "工具" / "压缩图片.ps1").read_text(encoding="utf-8-sig")
        self.assertNotIn("Set-Content -LiteralPath $manifestFile.FullName -Encoding utf8", optimizer)
        self.assertNotIn("Get-Content -LiteralPath $manifestFile.FullName -Raw | ConvertFrom-Json", optimizer)
        self.assertIn("ReadAllText($manifestFile.FullName", optimizer)
        self.assertIn("[System.Text.UTF8Encoding]::new($false)", optimizer)
        interactive = (pipeline.ROOT / "工具" / "交互菜单.ps1").read_text(encoding="utf-8-sig")
        self.assertIn("@('publish', '-Slug', $slug, '--yes')", interactive)

    def test_launcher_batch_is_ascii_only_and_finds_interactive_menu(self):
        raw = (pipeline.ROOT / "启动专辑生产线.bat").read_bytes()
        self.assertTrue(all(byte < 128 for byte in raw))
        self.assertIn(b"function Show-Status", raw)
        self.assertNotIn(b"chcp 65001", raw)

    def test_find_git_uses_override_path_and_builds_commands(self):
        fake_git = self.album / "fake-git.exe"
        fake_git.write_text("", encoding="utf-8")
        with patch.dict(os.environ, {"ALBUM_GIT": str(fake_git)}, clear=False):
            self.assertEqual(pipeline.find_git(), str(fake_git))
        with patch.dict(os.environ, {"ALBUM_GIT": ""}, clear=False):
            with patch.object(pipeline.shutil, "which", return_value="C:/工具/git.exe"):
                self.assertEqual(pipeline.find_git(), "C:/工具/git.exe")
        with patch.object(pipeline, "find_git", return_value="C:/工具/git.exe"):
            self.assertEqual(
                pipeline.git_command("push", "github", "master"),
                ["C:/工具/git.exe", "push", "github", "master"],
            )

    def test_clean_master_passes_universal_validation(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        self.assertEqual(pipeline.validate_model(model, strict=True), [])

    def test_universal_validation_rejects_body_links_and_out_of_scope_artwork(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        model["sections"]["02"]["body"] += "\n\n[Wikipedia](https://example.com/artist)"
        model["sections"]["03"]["body"] += "\n\n裸链接 https://example.com/studio"
        model["artwork"]["paragraphs"].append("这里记录像素统计与十周年包装。")
        issues = pipeline.validate_model(model, strict=True)
        self.assertTrue(any("02 正文包含超链接" in issue for issue in issues))
        self.assertTrue(any("03 正文包含超链接" in issue for issue in issues))
        self.assertTrue(any("检测到越界信息：像素统计" in issue for issue in issues))
        self.assertTrue(any("检测到越界信息：十周年" in issue for issue in issues))

    def test_universal_validation_requires_exact_four_style_headings(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        model["sections"]["04"]["body"] = model["sections"]["04"]["body"].replace("### 音乐风格", "### 声音", 1)
        issues = pipeline.validate_model(model, strict=True)
        self.assertTrue(any("04 必须完整写出四个小标题" in issue for issue in issues))

    def test_universal_validation_rejects_review_extras_and_non_numeric_scores(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        model["sections"]["06"]["body"] = (
            "### Rolling Stone｜第 55 名\n\n- 标签：榜单项\n- 英文评语：An excerpt.\n- 中文翻译：一段摘录。\n- 评语：补充说明。\n- 链接：[原文](https://example.com)\n\n"
            "### 综合判断\n\n额外总结。"
        )
        issues = pipeline.validate_model(model, strict=True)
        self.assertTrue(any("不是数字评分" in issue for issue in issues))
        self.assertTrue(any("只保留分数、英文原文与中文翻译" in issue for issue in issues))
        self.assertTrue(any("综合判断" in issue for issue in issues))

    def test_review_renderer_drops_aggregate_only_cards_and_non_numeric_scores(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        model["reviews"] = [
            {"source": "Metacritic", "score": "87 / 100", "quote": "", "translation": "", "tag": "", "summary": "", "credit": "", "url": ""},
            {"source": "Rolling Stone", "score": "第 55 名", "quote": "The 500 Greatest Albums of All Time", "translation": "史上最伟大的500张专辑", "tag": "", "summary": "", "credit": "", "url": ""},
            {"source": "Pitchfork", "score": "8.2 / 10", "quote": "A careful record.", "translation": "一张谨慎的唱片。", "tag": "", "summary": "", "credit": "", "url": ""},
        ]
        rendered = pipeline.render_reviews(model)
        self.assertEqual(rendered.count('<article class="review-card'), 2)
        self.assertIn("8.2 / 10", rendered)
        self.assertIn("The 500 Greatest Albums of All Time", rendered)
        self.assertNotIn("Metacritic", rendered)
        self.assertNotIn("第 55 名", rendered)
        self.assertNotIn('review-score">87', rendered)

    def test_universal_validation_checks_track_fields_and_rating_hints(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        model["tracks"][0]["music"] = "吉他与鼓机。"
        model["tracks"][0]["literature"] = "只有一句文学赏析。"
        model["sections"]["07"]["body"] += "\n\n现在还想不想再听一遍。"
        issues = pipeline.validate_model(model, strict=True)
        self.assertTrue(any("职责：姓名" in issue for issue in issues))
        self.assertTrue(any("只保留一句原文歌词与中文翻译或简短释义" in issue for issue in issues))
        self.assertTrue(any("现在还想不想再听一遍" in issue for issue in issues))

    def test_main_style_is_normalized_and_required_for_new_entries(self):
        self.assertEqual(pipeline.normalize_main_style("alternative"), "Alternative")
        self.assertEqual(pipeline.normalize_main_style("Art Rock"), "")
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        model["meta"]["首页主风格"] = "Art Rock"
        issues = pipeline.validate_model(model, strict=True)
        self.assertTrue(any("首页主风格" in issue for issue in issues))

        copy_path = self.album / "文字稿" / "文字稿.md"
        copy_text = copy_path.read_text(encoding="utf-8")
        entry = {"slug": "test-album", "artist": "Test Artist", "album": "Test Album", "index": 99, "status": "draft"}
        result = pipeline.build_site(self.album, entry, strict=False)
        self.assertEqual(entry.get("mainStyle"), "Rock")
        self.assertNotIn("首页主风格", "\n".join(result["issues"]))

        copy_path.write_text(copy_text.replace("- 首页主风格：Rock\n", ""), encoding="utf-8")
        entry2 = {"slug": "test-album", "artist": "Test Artist", "album": "Test Album", "index": 99, "status": "draft"}
        result2 = pipeline.build_site(self.album, entry2, strict=False)
        self.assertTrue(any("首页主风格" in issue for issue in result2["issues"]))

    def test_new_album_defaults_use_promo_portrait_and_rules_in_prompts(self):
        self.assertEqual(pipeline.normalize_theme({})["artist"], "素材/艺人宣传照.jpg")
        theme_template = json.loads((pipeline.TEMPLATES / "主题模板.json").read_text(encoding="utf-8"))
        self.assertEqual(theme_template["artist"], "素材/艺人宣传照.jpg")
        copy_template = (pipeline.TEMPLATES / "文字稿模板.md").read_text(encoding="utf-8")
        self.assertIn("- 首页主风格：待补", copy_template)
        self.assertIn("素材/艺人宣传照.jpg", copy_template)
        research_prompt = (pipeline.PROMPTS / "研究.md").read_text(encoding="utf-8")
        self.assertIn("素材/艺人宣传照.jpg", research_prompt)
        self.assertIn("不要使用演唱会", research_prompt)
        self.assertIn("原文歌词", research_prompt)
        self.assertIn("简短释义", research_prompt)
        editorial_prompt = (pipeline.PROMPTS / "编辑.md").read_text(encoding="utf-8")
        self.assertIn("原文歌词", editorial_prompt)
        self.assertIn("中文释义", editorial_prompt)
        self.assertNotIn("只写一句英文歌词", editorial_prompt)
        self.assertIn("首页主风格", editorial_prompt)
        self.assertIn("不列 Rock、Pop 等顶层分类", editorial_prompt)
        self.assertIn("不要为了加粗把词语生硬提前到句首", editorial_prompt)
        self.assertIn("而不是", editorial_prompt)

    def test_dictionary_styles_have_collected_and_uncollected_works(self):
        groups = pipeline.style_groups()
        styles = [style for entries in groups.values() for group in entries for style in group["styles"]]
        self.assertEqual(len(styles), 32)
        for style in styles:
            self.assertNotIn("已收集作品：", style["body"])
            self.assertNotIn("未收集作品：", style["body"])
        raw = (pipeline.ROOT / "音乐风格词典" / "词条内容.md").read_text(encoding="utf-8")
        self.assertEqual(raw.count("已收集作品："), 32)
        self.assertEqual(raw.count("未收集作品："), 32)

    def test_track_placeholder_line_does_not_clear_other_credits(self):
        track = pipeline.track_from_block(
            "03",
            "Test Track",
            "**元素**\n词曲：n-buna\n小号：（资料不足，暂不展示）\n\n**表达**\n测试表达。\n\n**文学**\n“Line.”／“一行。”",
        )
        self.assertIn("词曲：n-buna", track["music"])
        self.assertNotIn("资料不足", track["music"])

    def test_prune_incomplete_reviews_drops_score_only_entries(self):
        raw = (
            "## 06 乐评\n\n"
            "### 豆瓣音乐｜7.7/10\n\n"
            "### 豆瓣音乐｜8.0/10\n\n- 英文评语：（资料不足，暂不展示）\n- 中文翻译：（资料不足，暂不展示）\n\n"
            "### Real Sound\n\n- 英文评语：Ever bright.\n- 中文翻译：始终明朗。\n\n"
            "## 07 私人评价\n\n"
        )
        cleaned = pipeline.prune_incomplete_reviews(raw)
        self.assertNotIn("豆瓣音乐", cleaned)
        self.assertIn("Real Sound", cleaned)
        self.assertIn("## 07 私人评价", cleaned)
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        model["sections"]["06"]["body"] = "### 豆瓣音乐｜7.7/10\n\n- 英文评语：（资料不足，暂不展示）\n- 中文翻译：（资料不足，暂不展示）"
        issues = pipeline.validate_model(model, strict=True)
        self.assertTrue(any("没有英文原文或中文翻译" in issue for issue in issues))

    def test_pending_page_ignores_existing_genre_names(self):
        style_dir = self.tmp / "dictionary"
        style_dir.mkdir(exist_ok=True)
        (style_dir / "词条内容.md").write_text("# 词典\n\n## Pop\n\n### Test / 测试\n\n#### test-pop / 测试流行\n\n说明。\n\n已收集作品：\n未收集作品：\n", encoding="utf-8")
        (style_dir / "待审核词条.json").write_text('{"styles":[{"term":"Pop","slug":"pop"}]}', encoding="utf-8")
        (style_dir / "待审核.html").write_text("old", encoding="utf-8")
        with patch.object(pipeline, "STYLE_DIR", style_dir):
            pipeline.build_pending_page()
        self.assertFalse((style_dir / "待审核词条.json").exists())
        self.assertFalse((style_dir / "待审核.html").exists())

    def test_missing_track_field_is_critical(self):
        model = pipeline.parse_copy(self.album / "文字稿" / "文字稿.md")
        model["tracks"][0]["literature"] = ""
        issues = pipeline.validate_model(model, strict=True)
        self.assertTrue(pipeline.critical_issues(issues))

    def test_chinese_workspace_layout(self):
        self.assertTrue((pipeline.ROOT / "专辑" / "专辑清单.json").exists())
        self.assertTrue((pipeline.ROOT / "音乐风格词典" / "词条内容.md").exists())
        self.assertTrue((pipeline.ROOT / "工具" / "唱片生产线.ps1").exists())
        self.assertFalse((pipeline.ROOT / "tools").exists())
        self.assertFalse((pipeline.ROOT / "music-styles").exists())
        self.assertTrue((pipeline.ROOT / "专辑" / "daft-punk-random-access-memories" / "网页" / "index.html").exists())


if __name__ == "__main__":
    unittest.main()
