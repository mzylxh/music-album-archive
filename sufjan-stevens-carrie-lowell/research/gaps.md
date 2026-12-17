# 资料缺口与冲突

> 核查日期：2026-12-17
>
> 结论：核心研究母稿与素材已完成，无阻断性缺口。下列条目保留已观察到的冲突、来源限制与仍需后续补充的细项，不自行猜测。

## 已解决的冲突与口径

1. **曲序依载体不同**：数字版、CD 与十周年版 Disc 1 采用 Eugene 第 5、Fourth of July 第 6 的顺序；初版单张黑胶按 Side A／B 重新排曲，Fourth of July 为 A5，Eugene 为 B3、全辑第 8。母稿同时列出两套顺序，并以 AKR 十周年公告、MusicBrainz 两张发行条目及 Wikipedia 注记交叉确认。
2. **发行日区分地区**：英国与欧洲为 2015-03-30，北美为 2015-03-31；不是来源冲突。母稿主字段取北美日期并括注欧洲日期。
3. **总时长不强行统一**：Wikipedia 曲目表为 43:35，MusicBrainz 标准 CD 毫秒合计约 43:42，Apple Music 美国区数字曲目毫秒合计约 43:44，AKR 文案称 44 分钟。差异源于取整、间隔与平台版本，母稿使用通行逐曲时长并说明约 44 分钟。
4. **十周年版日期字段异常**：Apple Music 十周年版条目的 releaseDate 字段显示 2015-03-31，实际厂牌公告与发行页明确为 2025-05-30；采用 AKR 官方日期。
5. **原版 trackCount 字段异常**：Apple iTunes Lookup 对原版返回 trackCount=12，但实际仅返回 11 首数字曲目；AKR、Wikipedia、MusicBrainz 均为 11 首，判为平台字段异常，不据此写第 12 首。
6. **拼写与数据噪声**：Wikipedia 十周年加曲表把 Wallowa Lake Monster 漏写一个 a；采用 AKR、Apple Music 与官方原文的 Wallowa。MusicBrainz 初版黑胶部分毫秒时长疑有错位，只采用其与 Wikipedia 相互确认的 Side A／B 曲序。
7. **RIAA 认证为厂牌口径**：金唱片与 Fourth of July 白金来自 AKR 2025-05-30 公告，未独立查询 RIAA 数据库完成第二重验证；若后续需要认证编号、确切认证日期，应补查 RIAA Gold & Platinum。

## 来源访问限制

- Metacritic、Album of the Year、AllMusic、The Guardian、Exclaim!、Spin 与 OregonLive 在本机网络下返回 Cloudflare 挑战、403、502 或连接失败。其评分、短评或专题线索经 Wikipedia 当前条目及其引注核对，研究母稿已逐项注明“转引／经 Wikipedia”，未把这些原站页面写成已直接读取。
- Guardian 的 Dave Eggers 访谈原文无法从本机直连；母稿只引用 Wikipedia 明确标注出处的短句与事实，并保留原文链接供人工复核。
- AZLyrics 是非官方歌词站，仅用于核对每首一句以内歌词与意象；所有文学分析均以中文原创表达呈现。

## 仍需人工补充的细项

1. **原版宝丽来摄影者与原版封套设计师**：AKR 官方页只确认原始家庭照片、标题由 Sufjan 的姐妹 Djamilah 手写，十周年版由 Sufjan 设计；原版封面摄影者和设计师未署名。Pitchfork 对 Lowell 拍摄部分内页照片为评论者推测，不能升级为署名。
2. **艺人照与专辑时期不完全重合**：正式保存的是 4896×3672、CC0 的 2016-04-15 Coachella 高分辨率照片；舞台造型（羽翼、班卓琴）与 2015 年 Carrie & Lowell 极简巡演不同。Commons 的 2015-05-11 巡演自拍仅 640×640，未作为正式素材。若找到高分辨率、开放许可且可核实为 2015 宣发期的新照，可更新 assets/artist.jpg 与 manifest。
3. **前作／伴随版本封面未下载**：assets/manifest.json 的 discography 为空。本轮只保存主封面与艺人照；Exploding Whale、The Greatest Gift、Carrie & Lowell Live、十周年替代封面、Retrospekt 相机等已记录出处，但未额外下载，避免把未经逐项许可判断的图片混入正式素材。
4. **未进行音频听写或声学测量**：逐曲“元素”依据可核实的评论、采访、人员名单与公开歌词叙事；“衔接”与部分音色描述属于编辑分析，后续若做正式网站可结合试听逐句校订配器细节，不应把分析句标为艺术家原话。
