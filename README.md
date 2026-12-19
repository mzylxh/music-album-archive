# 唱片档案

按专辑独立归档的静态音乐网站与资料库。所有专辑、共享词典、生产线和备份都集中在当前工作目录内。

## 目录结构

- `专辑/`：每张专辑一个独立文件夹，首页清单为 `专辑/专辑清单.json`。
- `音乐风格词典/`：所有专辑共用的三级音乐风格词典。
- `工具/`：自动生产线入口、核心脚本、模板、提示词、数据规范与测试。
- `文档/`：项目维护与设计记录。
- `网站版本备份/`：版本快照，仅作本地备份，已加入 `.gitignore`，不会公开部署。
- `启动专辑生产线.bat`：双击启动交互菜单。
- `index.html`、`网站图标.svg`：全站首页与图标。
- `README.md`、`.gitignore`、`.nojekyll`：GitHub 与静态站点约定保留的技术文件名。

每张专辑目录内统一使用：

- `文字稿/文字稿.md`：唯一文字编辑母稿。
- `设计/主题.json`、`设计/说明.md`：页面主题与设计说明。
- `素材/`：封面、艺人宣传照、前作封面和 `素材清单.json`。
- `研究资料/`：`研究档案.md` 与 `资料缺口.md`。
- `参考资料/资料来源.md`：来源索引。
- `网页/`：可直接部署的 `index.html`、`样式.css` 与 `脚本.js`。
- `日志/`、`文字稿/.专辑状态.json`、`文字稿/.Codex最后回复.md`：生产线运行记录，不提交公开仓库。
- `笔记/私人/`：私人记录，不提交公开仓库。

## 当前已发布专辑

- [Arcade Fire - Funeral](./专辑/arcade-fire-funeral/网页/index.html)
- [Olivia Rodrigo - you seem pretty sad for a girl so in love](./专辑/olivia-rodrigo-you-seem-pretty-sad/网页/index.html)
- [Radiohead - OK Computer](./专辑/radiohead-ok-computer/网页/index.html)
- [Billie Eilish - HIT ME HARD AND SOFT](./专辑/billie-eilish-hit-me-hard-and-soft/网页/index.html)
- [Olivia Dean - The Art of Loving](./专辑/olivia-dean-the-art-of-loving/网页/index.html)
- [John Mayer - Continuum](./专辑/john-mayer-continuum/网页/index.html)
- [Sufjan Stevens - Carrie & Lowell](./专辑/sufjan-stevens-carrie-lowell/网页/index.html)
- [Pink Floyd - The Dark Side of the Moon](./专辑/pink-floyd-the-dark-side-of-the-moon/网页/index.html)
- [Daft Punk - Random Access Memories](./专辑/daft-punk-random-access-memories/网页/index.html)

## 内容规范

全站规范见 [工具/唱片生产线/说明.md](./工具/唱片生产线/说明.md#全站内容规范新专辑与旧专辑共用)。新增专辑由模板、提示词与 `validate_model()` 自动约束。

## 自动生产线

```powershell
.\工具\唱片生产线.ps1 new -Artist "歌手" -Album "专辑"
```

新专辑先产出 `专辑/<slug>/文字稿/文字稿.md`，不会自动推送。详细命令见 [工具/唱片生产线/说明.md](./工具/唱片生产线/说明.md)。

## 发布规则

每次网站修改同步两处：

1. 内部站点：`D:\工具\音乐专辑网站`
2. 公开站点：<https://mzylxh.github.io/music-album-archive/>

发布流程：修改母稿与网页 → 本地验收 → 提交 `master` → 推送 `github` → 检查 GitHub Pages。
