# 唱片档案

按专辑独立归档的静态音乐网站与资料库。仓库根目录只保留共享入口、部署配置和本说明。

## 当前专辑

- [Arcade Fire - Funeral](./arcade-fire-funeral/)
- [Olivia Rodrigo - you seem pretty sad for a girl so in love](./olivia-rodrigo-you-seem-pretty-sad/)

## 目录约定

每张专辑使用独立文件夹，并按需设置以下分类：

- content/：可直接编辑的网站文字母稿
- design/：设计规范与交互说明
- site/：可部署的 HTML、CSS 与 JavaScript
- assets/：封面、现场照与其它视觉素材
- research/：资料汇总、作品分析和制作信息
- references/：来源索引与引用链接
- notes/private/：用户的私人修改记录，不提交到公开仓库

共享目录：

- music-styles/：所有专辑共用的音乐风格词典，先按 Rock、Pop、Folk & Chanson、Choral & Vocal 分类。
- music-styles/content.md：共享词条正文。

## 发布规则

每次网站修改都必须同步两处：

1. 内部站点：D:\工具\音乐专辑网站
2. 公开站点：https://mzylxh.github.io/music-album-archive/

发布流程：修改内容母稿与网页 → 本地验收 → 提交 master → 推送 github → 检查 GitHub Pages。

## 自动生产线

新专辑使用：

```powershell
.\tools\album.ps1 new -Artist "歌手" -Album "专辑"
```

它会先产出 `content/website-copy.md`，不会自动推送。详细命令见 [tools/album-archive/README.md](./tools/album-archive/README.md)。

## 双击启动

双击根目录的 `启动专辑生产线.bat`，可通过菜单新建、预览、评分、发布、查看状态或继续未完成专辑。
