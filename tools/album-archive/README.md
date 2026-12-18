# 专辑自动生产线

这个目录是“唱片档案”的可复用自动化入口。它负责创建新专辑目录、调用 Codex 完成公开资料研究与文字稿、解析固定 Markdown、生成响应式静态页面，并在明确发布命令后提交到 GitHub。

## 命令

```powershell
# 1. 新建专辑：会创建目录、研究资料并生成文字稿
.\tools\album.ps1 new -Artist "歌手" -Album "专辑" -Year 2026

# 2. 编辑
# content/website-copy.md

# 3. 检查与本地生成
.\tools\album.ps1 validate -Slug "slug"
.\tools\album.ps1 preview -Slug "slug"

# 4. 录入私人评价（可选）
.\tools\album.ps1 rate -Slug "slug" --scores 4,5,4,5,4,4,3,5 --summary "总述"

# 5. 确认后发布
.\tools\album.ps1 publish -Slug "slug"

# 只做发布前构建检查，不提交或推送
.\tools\album.ps1 publish -Slug "slug" --dry-run

# 继续中断的 Codex 研究/写作阶段
.\tools\album.ps1 resume -Slug "slug"
```

`new` 默认调用 Codex CLI 两轮：研究资料和编辑文字稿。不会自动发布。

运行期间不再每 10 秒播报耗时。Codex 会把新核实到的发行信息、曲序、制作人、封面线索、评分等写入 `logs/research-progress.md`，编辑阶段把章节进度写入 `logs/editorial-progress.md`；外层窗口只实时播报这些新增要点。

## 编码与退出码

- 自助入口由 `powershell.exe`（Windows PowerShell 5.1）运行。含中文的 `.ps1` 脚本必须保存为 UTF-8 with BOM；`optimize-images.ps1` 已按此保存并由回归测试检查。
- `optimize-images.ps1` 以显式 UTF-8 读取 `assets/manifest.json`，并写回无 BOM UTF-8，避免 5.1 默认按 ANSI 解码中文或给 JSON 添加 BOM。
- 图片优化失败会返回非零退出码并中止 `preview` / `publish`；自助窗口不会在检查失败后继续询问是否发布。
- 发布器会通过 `ALBUM_GIT`、PATH、常见 Git 安装目录及 Codex 内置 Git 自动定位 `git.exe`；自助窗口确认一次 `PUBLISH` 后直接以 `--yes` 提交并推送，不再二次询问。

## 超时、网络重试与续跑

- 研究阶段默认上限 90 分钟，编辑阶段默认 60 分钟；可用 `ALBUM_CODEX_RESEARCH_TIMEOUT`、`ALBUM_CODEX_EDITORIAL_TIMEOUT` 或通用 `ALBUM_CODEX_TIMEOUT` 以秒为单位覆盖。
- 非交互调用固定传递 `approval_policy="never"`，避免 Codex 发出无法处理的交互审批请求。
- 超时或 `Ctrl+C` 时会保存 `logs/<stage>.session` 与已落盘文件，并把研究阶段状态写为 `research`。再次运行 `resume` 或菜单“继续未完成专辑”会恢复同一 Codex 会话，不从头重来。
- Codex 或 `git push` 遇到连接重置、断网、超时等网络问题时不会立刻退出：默认等待 60 秒后自动续接/重试，最多 3 次。可用 `ALBUM_NETWORK_RETRY_WAIT` 与 `ALBUM_NETWORK_RETRY_COUNT` 覆盖。
- 研究提示要求先完成核心事实并落盘第一版 `research-dossier.md`、`sources.md`、`gaps.md`，再补逐曲、素材与调色；不要求通读历史设计规范。

## 目录与职责

- `album.ps1`：唯一 PowerShell 入口，调用共享 Python；`preview` 与 `publish` 前自动压缩图片。
- `../optimize-images.ps1`：按封面 1200px、艺人照 1800px、缩略图/前作封面 500px 压缩图片，并同步 assets manifest 的尺寸。
- `album_pipeline.py`：无第三方依赖的编排、解析、生成和发布逻辑。
- `templates/website-copy.template.md`：固定八段式文字母稿。
- `templates/site.template.*`：统一响应式网站模板。
- `prompts/`：研究和编辑阶段的 Codex 指令。
- `schemas/`：状态与主题配置的 JSON Schema。
- `albums/manifest.json`：首页专辑清单。Funeral 与 Olivia 以 legacy 条目登记，页面不被改写。

## 数据约定

`content/website-copy.md` 是唯一人工编辑源。构建时会从它解析：

- 00 首屏与页面元数据
- 01 视觉设计
- 02 艺人背景
- 03 创作故事
- 04 音乐风格、表现内容、情感与价值观
- 05 曲目：元素、表达、文学；衔接为可选段，只有研究档案有依据时才写
- 06 乐评
- 07 私人评价
- 08 资料来源

`research/research-dossier.md`、`references/sources.md`、`assets/manifest.json` 和 `design/theme.json` 是研究与生成辅助文件。页面不会直接读取它们。

## 首页发布信息

`albums/manifest.json` 顶层的 `siteRelease.version` 与 `siteRelease.uploadedAt`（ISO 8601，含 `+08:00`）会在 `build_root_index()` 中写入首页底部；每次正式上传前更新这两项，再运行一次预览构建即可刷新 `index.html`。

## 全站内容规范（新专辑与旧专辑共用）

1. 00 首屏不输出封面图注；新增专辑在 00 填“首页主风格”（单个英文单词），构建时自动写入清单，首页目录卡片用“年份 · 主风格”作底栏。
2. 01 视觉设计只写封面本身，不写像素采样、主题配置、字体配置、素材清单、内页/周年包装或艺人照说明。
3. 01–07 正文不放 Markdown 或 HTML 超链接；只有 08 资料来源允许链接。`md_inline()` 默认也会剥离链接作为第二道保护。
4. 色彩元素竖排，色卡在左、色号在右；正文内容区铺满可用宽度，不再被窄阅读栏限制。
5. 02 艺人档案与 03 制作档案、时间线用“｜”分隔的短行；艺人形象照使用音乐平台/厂牌标准肖像或宣传照，新专辑默认保存为 `assets/artist-promo.jpg`，不使用 live 现场照。
6. 04 必须写出“音乐风格、表现内容、情感、价值观”四个小标题，使用普通正文，不使用卡片或方框。
7. 05 不输出“歌词文学鉴赏 / Lyrics as literature”。元素按“职责：姓名”逐行写；表达使用自己的分析；文学只保留一句英文歌词与中文翻译，纯器乐写“器乐曲，无歌词。”；无依据的衔接整段省略。
8. 06 只保留机构名、数字分数（没有就省略）、英文评语、中文翻译；聚合分等缺少原文与翻译的条目会被渲染器跳过，分数只显示数字评分。
9. 07 不写“现在还想不想再听一遍”等评分提示语。08 标题固定“资料来源”，来源平铺为多列网格，不写“来源索引”或分类小标题。
10. `validate_model()` 会在严格校验时检查上述结构规则；修改模板、提示词或校验规则后必须同步更新 `tests/test_pipeline.py`。

## 风格词典层级

- `music-styles/content.md` 使用英文专业术语：`##` Genre、`###` Subgenre、`####` Style。
- 每个 Style 均包含 `已收集作品：` 与 `未收集作品：` 两行；页面以双栏展示，每个 Subgenre 下的 Style 从 `01` 重新编号。
- 每个 Style 保留独立锚点；旧分类地址保留跳转。
- 自动生成器从三级标题提取链接，并在遇到重音字符时生成与页面一致的 ASCII 锚点。

## 研究与发布门禁

- 研究完成后必须先通过结构检查：研究档案不能仍是模板，必须包含艺人、专辑、发行时间、标准版曲序表，并至少有 3 条可点击来源。
- 研究档案支持 `- 字段：值` 与 Markdown 表格两种写法；来源索引同时识别 Markdown 链接与直接 URL。
- 研究门禁失败时会停止在 `research` 阶段，不启动 editorial，也不会覆盖已有正文；检查 `research.log`、补齐资料后运行 `resume`。
- 时间线条目中的 Markdown 链接不会被误识别为“制作档案”字段。
- 缺少专辑名、年份、曲目或四段字段时，`publish` 会停止。
- 局部资料不足可以在研究档案与 `gaps.md` 中说明，但空模板不得进入 editorial。
- 私人评价可以为空，`rate` 后再重新预览与发布。
- 新出现的音乐风格会先进入待审核状态；发布前需要你确认。
- 公开站始终从当前仓库的 `github/master` 部署，提交和推送只在 `publish` 中发生。
