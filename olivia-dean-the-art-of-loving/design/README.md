# Olivia Dean《The Art of Loving》视觉配置

页面结构由统一模板生成，视觉差异集中在 `design/theme.json`。

- 主题：`editorial`。
- 封面：黑白运动模糊肖像，以黑、灰、纸白为主要层级。
- 页面：纸白底、近黑正文、暗陶红作为链接与交互辅助色；暗陶红不宣称为封面原色。
- 字体：Bodoni Moda + Instrument Serif + Noto Serif SC + Noto Sans SC + IBM Plex Mono。

可修改：
- `active`：paper、editorial、nocturnal 三种预设之一。
- `palette`：paper、ink、inkSoft、accent、accentSoft、highlight、mist、wash。
- `fonts`：display、editorial、serifCn、body、mono。
- `cover` 与 `artist`：相对专辑目录的图片路径。

修改后运行 preview；不要直接编辑生成的 `site/site.css`。
