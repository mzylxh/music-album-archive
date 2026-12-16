# John Mayer《Continuum》网站内容母稿

> 版本：1.0
>
> 状态：编辑母稿（私人评价留空）
>
> 用途：这是本专辑唯一的文字编辑母稿。修改后运行预览或发布命令，不要直接修改 `site/index.html`。
>
> 发布范围：内部站点与 GitHub Pages 必须同步。

## 00 页面基础与首屏

- 浏览器标题：John Mayer《Continuum》专辑档案
- 页面描述：John Mayer《Continuum》专辑档案：2006年视觉设计、艺人背景、创作故事、音乐风格、12首曲目、乐评与私人评价。
- 页头品牌：唱片档案 · No. 06
- 跳至正文链接：跳至正文
- 主导航：视觉设计｜艺人背景｜创作故事｜音乐风格｜曲目｜乐评｜私人评价｜风格词典
- 首屏小标题：John Mayer
- 首屏主标题：Continuum
- Year：2006
- City：洛杉矶、纽约、孟菲斯
- Genre：蓝眼灵魂、蓝调摇滚、流行摇滚
- Tracks：12首｜约50分钟
- 首屏入口按钮：走进专辑 ↓
- 封面替代文本：John Mayer《Continuum》官方数字封面：冷灰底上是深灰色加宽字标 CONTINUUM，下方以青蓝色写着 MUSIC BY JOHN MAYER，底部有 Columbia Records 标志与编号。
- 封面图注：Aware Records／Columbia Records；官方数字封面经 Apple Music 获取。同版文字标志设计在 Wikimedia Commons 标为 Public domain（PD-textlogo）。
- 艺人形象照替代文本：John Mayer 在纽约麦迪逊广场花园演出的近景，他手持白色电吉他并靠近麦克风。
- 艺人形象照图注：摄影：slgckgc（Flickr／Wikimedia Commons），CC BY 2.0；2019年7月25日纽约麦迪逊广场花园现场，未裁切。
- 主题预设：editorial
- 色彩编号：#83878A、#707676、#02A0C3、#5B94A5、#1F2324

## 01 视觉设计

- 章节标题：视觉设计
- 色彩模块标题：色彩元素

官方数字封面由 [Apple Music](https://music.apple.com/us/album/continuum/184335550) 获取，当前档案文件为 [assets/cover.jpg](../assets/cover.jpg)，尺寸1464×1464。画面以大面积冷灰为底，中央是深灰、加宽、几何化的全大写 **CONTINUUM** 字标；下方以高而窄的青色字母排出全大写 **MUSIC BY JOHN MAYER**，底部为黑色 Columbia Records 标志与目录号 **88697 19176 2**。整个识别系统几乎全部由字标、色阶与留白建立，平面处理克制，视觉语气与专辑的经典灵魂乐取向相互呼应；这一气质判断属于编辑分析。[素材清单](../assets/manifest.json)记录了来源、署名、尺寸与文件校验信息。

Wikipedia 将封面与内页设计署给 Mayer 与 Smog Design, Inc.；Smog Design 现行公开作品索引未检出《Continuum》项目，该署名仍待一手资料确认。[Wikipedia：Cover art](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Cover_art)；[SMOG Design](https://www.smogdesign.com/)。同版文字标志设计在 [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Continuum_by_John_Mayer_(2006).jpg) 标为 Public domain（PD-textlogo），封面图仍由 Aware Records／Columbia Records 署名。

色彩元素取自 [assets/cover.jpg](../assets/cover.jpg)：以 Windows System.Drawing 每2像素抽样，共获535824个点，再按灰底、字标炭灰、高饱和青、低饱和青、近黑五个像素家族选取代表众数。方法、统计与主题角色记录于 [design/theme.json](../design/theme.json)。

- **雾灰 #83878A**：封面底色，主题角色为 `palette.mist`；精确 RGB 的最高频值，482550点，占90.06%。
- **字标炭灰 #707676**：CONTINUUM 主字标；主题以它为基础，为正文对比度将 `palette.inkSoft` 加深为 `#535757`；灰色家族高频众数，14182点，占2.65%。
- **电子青 #02A0C3**：MUSIC BY JOHN MAYER 的主青色；主题以它为基础，将 `palette.accent` 加深为 `#015D71` 用于链接与强调；高饱和青家族众数，精确值37点，高饱和青家族3884点，约占0.72%。
- **雾青 #5B94A5**：青色细字与灰底之间的过渡辅助色，主题角色为 `palette.accentSoft`；低饱和青众数，精确值32点。
- **墨黑 #1F2324**：Columbia 标志、细字与最深墨线，主题角色为 `palette.ink`；205点，占0.038%。

主题 active 预设为 `editorial`，以雾灰、字标炭灰、电子青、雾青、墨黑五色作为来源。字标炭灰与电子青在主题中分别加深为 inkSoft `#535757` 和 accent `#015D71`，雾灰 `#83878A` 与 paper 按 24% 混合为浅雾底 `#D8DBDB`，用于曲目与乐评区域。浅色编辑版式另派生 paper `#F3F5F5`、highlight `#B7DDE5` 与 wash `#E7EBEC`；字体分工为 Bodoni Moda（display）、Instrument Serif（editorial）、Noto Serif SC（serifCn）、Noto Sans SC（body）、IBM Plex Mono（mono）。[design/theme.json](../design/theme.json)

## 02 艺人背景

- 章节标题：艺人背景

### 艺人背景正文

John Mayer（John Clayton Mayer）1977年10月16日生于美国，是创作歌手与吉他手。他曾入读 Berklee College of Music 后离开，早年在 Atlanta 俱乐部演出，并经 Aware Records 发行作品。2001年的《Room for Squares》与2003年的《Heavier Things》让他进入主流视野；《Your Body Is a Wonderland》和《Daughters》也强化了他柔和流行、青少年偶像的公众形象。[Wikipedia：John Mayer](https://en.wikipedia.org/wiki/John_Mayer)；[Wikipedia：Continuum](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album))

《Continuum》的直接前史是 John Mayer Trio。Mayer 与资深鼓手、制作人 Steve Jordan 及贝斯手 Pino Palladino 组成三重奏，于2005年发行现场专辑《Try!》。这一组合以 Eric Clapton、Jimi Hendrix、Stevie Ray Vaughan 一类吉他三重奏为参照，鼓、贝斯与电吉他承担高密度互动。[Rolling Stone Q&A，2005-12-17](https://www.rollingstone.com/music/music-news/qa-john-mayer-92935/)；[Wikipedia](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album))

Mayer 在2005年的采访中回顾，自己曾觉得走到“acoustic groove guy”（原声律动歌手）这一设想的尽头；与 Jordan、Palladino 排练《Bold as Love》带来了新的创作刺激。他把灵魂乐看作具有“a timelessness to soul music”（超越时间的恒久感），并认为早期热门曲更像特定年份的流行记录。[Rolling Stone Q&A](https://www.rollingstone.com/music/music-news/qa-john-mayer-92935/) 2006年9月的人物稿引述他将 John Mayer Trio 定义为“the anti-'Daughters,' the anti-'Wonderland'”（反《Daughters》、反《Wonderland》），同期报道记录了他摆脱甜美形象、转向蓝调、灵魂乐与受同行敬重的演奏者社群的意愿。[Rolling Stone：Big Mouth Strikes Again](https://www.rollingstone.com/music/music-news/john-mayer-big-mouth-strikes-again-104467/)

到《Continuum》，Jordan 与 Palladino 继续担任节奏核心，编曲加入键盘、铜管、多人和声与客座吉他。Mayer 在2006年6月说，大编制让歌手与吉他手可以“relax”（放松）、为旋律留出空间，无需像三重奏那样每时每刻高强度对答。[Rolling Stone：Tour Talk](https://www.rollingstone.com/music/music-news/tour-talk-the-raconteurs-john-mayer-and-more-104814/) 专辑汇集 Roy Hargrove、Ben Harper、Charlie Hunter、James Valentine、Ricky Peterson、Larry Goldings 等不同领域的合作者，使蓝调与灵魂乐语言同流行旋律、软放克、民谣摇滚并置。[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)；[AllMusic 短评（转引）](https://www.allmusic.com/album/continuum-mw0000544035)

### 艺人档案

- 身份：美国创作歌手、吉他手；本名 John Clayton Mayer，1977年10月16日生。
- 相关作品：《Room for Squares》（2001）、《Heavier Things》（2003）；John Mayer Trio《Try!》（2005）；《Continuum》为其第三张录音室专辑。
- 制作人：John Mayer、Steve Jordan（《Continuum》）。
- 录音：2005年1月16日至2006年7月；洛杉矶 The Village Recorder，纽约 Avatar Studios／Right Track／Sound on Sound，孟菲斯 Royal Studios。以上为 [Wikipedia](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)) 据 MixOnline 的著录，原制作采访本次访问超时，地点与日期待人工复核。

## 03 创作故事

- 章节标题：创作故事
- 制作人：John Mayer、Steve Jordan
- 录音室：The Village Recorder（洛杉矶）；Avatar Studios／Right Track／Sound on Sound（纽约）；Royal Studios（孟菲斯）
- 标准版：12首，列示时长合计49:54，约50分钟
- 发行日期：2006年9月12日（美国／Apple Music）

### 创作故事正文

2005年12月6日，Rolling Stone 在纽约录音室采访 Mayer。当时的报道明确指出，John Mayer Trio 带来的新声音正在改变他下一张个人专辑的制作，Mayer 也已把新作直接称作《Continuum》。他把这次转向概括为退出对一项并不存在的“流行奖”的争夺，并把 Ray Charles、Jimi Hendrix、Buddy Guy、Eric Clapton 等人的音乐视作已经“dug into the ground”（深挖到底）的传统。[Rolling Stone：Q&A，2005-12-17](https://www.rollingstone.com/music/music-news/qa-john-mayer-92935/)

到2006年6月，Mayer 表示整张专辑已写了两年，几乎一直想着现场演出。键盘与铜管让他无需每一秒都维持三重奏的紧张度，也为歌声和旋律留出呼吸。他同时把新作视为首张“没有明显漏洞”的唱片，认为完整感来自两年间不断筛去不再令他兴奋的想法。[Rolling Stone：Tour Talk，2006-06-16](https://www.rollingstone.com/music/music-news/tour-talk-the-raconteurs-john-mayer-and-more-104814/)

2006年9月的人物稿报道，Columbia 负责人 Don Ienner 当时认为专辑“没有单曲”；Mayer 听后哭了一整天，甚至一度考虑退出音乐工业。同日，他正在完成受 Curtis Mayfield 启发的《Waiting on the World to Change》，认定它是一首热门歌，也重新确认“this is a great record”（这是一张伟大的唱片）。[Rolling Stone：Big Mouth Strikes Again](https://www.rollingstone.com/music/music-news/john-mayer-big-mouth-strikes-again-104467/) 2006年7月11日，该曲作为先行单曲发行。[Wikipedia](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album))

标题线索见于 [Wikipedia：Background](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Background)：条目引述2005年4月与9月的 Esquire 专栏，称 Mayer 先由“时间与自己在连续体中的位置”想到 Continuum，并在录音过程中确认标题。旧专栏的原始页面本次未直读，这条材料仍属次级线索；[Esquire 旧链接](http://www.esquire.com/features/articles/2005/060504_mfe_April__05_Lesson.html)保留作复核入口。

《Gravity》与《Vultures》先以 John Mayer Trio 现场版收入《Try!》；《Bold as Love》则在2005年初的海啸义演排练中由 Mayer、Jordan、Palladino 演奏，Mayer 称它是自己最喜欢的 Hendrix 作品之一。[Wikipedia](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album))；[Rolling Stone Q&A](https://www.rollingstone.com/music/music-news/qa-john-mayer-92935/) 进入录音室阶段后，制作从三重奏的硬派蓝调摇滚扩展为更宽的编制，《In Repair》由 Mayer 与八弦吉他手 Charlie Hunter 合写并共同演奏，成为后段显眼的即兴与跨爵士吉他合作。[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)；[MusicBrainz 录音关系](https://musicbrainz.org/recording/e57d7a5d-f2a3-4ab4-bef2-02cac7335f29)

Rolling Stone 的评论把专辑概括为老派蓝调、R&B 与 Mayer 流行旋律能力的融合，并认为《Heavier Things》中尚像类型练习的孟菲斯灵魂乐触感在本辑“full flower”（充分绽放）。[Rolling Stone：Continuum 评论](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/) 发行节奏随后继续展开：美国标准版于9月12日面世；2007年11月20日追加六首现场曲的2CD特别版发行；2008年4月8日的13曲再版把原为电影原声创作的《Say》加入正式曲序。[Apple Music](https://music.apple.com/us/album/continuum/184335550)；[MusicBrainz：2007特别版](https://musicbrainz.org/release/9ef7ebee-1fe3-3ac6-9fe9-f6c5bb12180b)；[MusicBrainz：2008再版](https://musicbrainz.org/release/c86003eb-b1d1-4afc-86ad-995e0302ca95)

### 创作时间线

- 2005-01｜Jordan、Palladino 参与海啸义演排练并演奏《Bold as Love》，成为新声音的直接刺激之一。[Rolling Stone Q&A](https://www.rollingstone.com/music/music-news/qa-john-mayer-92935/)
- 2005-01-16—2006-07｜Wikipedia 著录的录音跨度，横跨洛杉矶、纽约与孟菲斯；原 MixOnline 采访待人工复核。[Wikipedia](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album))
- 2005-12-06／17｜Mayer 在纽约录音室谈 Trio、灵魂乐与下一张个人专辑，Q&A 随后刊出。[Rolling Stone Q&A](https://www.rollingstone.com/music/music-news/qa-john-mayer-92935/)
- 2006-06-16｜Mayer 称整张专辑已写两年、面向现场，并解释键盘与铜管如何为歌声让出空间。[Rolling Stone：Tour Talk](https://www.rollingstone.com/music/music-news/tour-talk-the-raconteurs-john-mayer-and-more-104814/)
- 2006-07-11｜《Waiting on the World to Change》作为先行单曲发行。[Wikipedia](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album))
- 2006-09-12｜美国／Apple Music 标准版发行。[Apple iTunes Lookup](https://itunes.apple.com/lookup?id=184335550&entity=song&country=us)；[MusicBrainz](https://musicbrainz.org/release/587a4f2d-73a5-3b4e-b68b-95787bf91c9d)
- 2007-11-20｜追加六首现场曲的2CD特别版发行。[MusicBrainz](https://musicbrainz.org/release/9ef7ebee-1fe3-3ac6-9fe9-f6c5bb12180b)
- 2008-04-08｜13曲再版追加《Say》。[MusicBrainz](https://musicbrainz.org/release/c86003eb-b1d1-4afc-86ad-995e0302ca95)

## 04 音乐风格、表现内容、情感与价值观

- 章节标题：音乐风格、表现内容、情感与价值观
- 风格词条：blue-eyed soul｜blues rock｜pop rock｜soft rock｜soul｜R&B

### 声音

公开评论与人员资料为《Continuum》提供了几组可命名的风格坐标。Rolling Stone 称 Mayer 在《Vultures》的假声副歌“sexy and assured”（性感而笃定），认为蓝眼灵魂乐歌手的角色适合他；Mojo 直接称其为“great blue-eyed soul record”（伟大的蓝眼灵魂乐唱片）；Ann Powers 则以“the fluid heart of blue-eyed soul”（蓝眼灵魂乐流动的核心）概括他的长处。[Rolling Stone](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/)；[Wikipedia 引 Mojo／LA Times](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Critical_reception)；[Los Angeles Times](https://www.latimes.com/archives/la-xpm-2006-sep-03-ca-rack3-story.html) 电吉他主导的《Vultures》《Gravity》《Slow Dancing in a Burning Room》与 Hendrix 翻唱《Bold as Love》构成蓝调／蓝调摇滚骨架；《Waiting on the World to Change》《The Heart of Life》《Stop This Train》《Dreaming with a Broken Heart》保留清楚的可唱旋律、原声或钢琴质感与面向电台的歌曲结构。AllMusic 以 blues、soft-funk、R&B、folk、pop 并列描述整辑，键盘、铜管、多人和声与客座吉他则为这些坐标提供编配依据。[AllMusic 短评（转引）](https://www.allmusic.com/album/continuum-mw0000544035)；[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)

声音的中轴是 Mayer 的气声、假声与近前的主唱位置；Jordan 与 Palladino 构成贯穿全辑的灵魂乐节奏骨架。Ricky Peterson、Larry Goldings、Jamie Muhoberac 的键盘与孟菲斯铜管扩展出暖厚织体，Ben Harper、Charlie Hunter、James Valentine 的客座吉他则在《Belief》《Stop This Train》《In Repair》带来不同音色。[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel) Rolling Stone 认为《In Repair》《Gravity》中的短句独奏比 Trio 时期的高速即兴更有说服力，并指出整张专辑没有超过中速的曲目，主色调温和、内省，同时保有锋刃。[Rolling Stone](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/)

### 内容

《Waiting on the World to Change》从战争、电视媒体与被垄断的信息写起，以“we”的世代口吻承认愤怒，也承认自己缺少改变现实的手段；《Belief》把信念写成护身甲与沉重兵器，追问确定性如何阻断改弦易辙；《Vultures》写被窥伺、测试与攫取的压力，把等待他人坠落的外部力量化为食腐鸟。[AZLyrics：Waiting on the World to Change](https://www.azlyrics.com/lyrics/johnmayer/waitingontheworldtochange.html)；[AZLyrics：Belief](https://www.azlyrics.com/lyrics/johnmayer/belief.html)；[AZLyrics：Vultures](https://www.azlyrics.com/lyrics/johnmayer/vultures.html)

欲望与时间构成另一条线索。《Gravity》写“越多越不够”的下坠冲动与对光的求助；《The Heart of Life》在承认痛苦、爱、失控与恐惧之后，仍允许生活的核心保持良善；《Stop This Train》把衰老与父母离去写成无法刹停的列车，让每一代人的失衡在同一节车厢里相遇。[AZLyrics：Gravity](https://www.azlyrics.com/lyrics/johnmayer/gravity.html)；[AZLyrics：The Heart of Life](https://www.azlyrics.com/lyrics/johnmayer/theheartoflife.html)；[AZLyrics：Stop This Train](https://www.azlyrics.com/lyrics/johnmayer/stopthistrain.html)

亲密关系则从预警走向修复。《I Don't Trust Myself (With Loving You)》先怀疑自己爱人的能力，《Slow Dancing in a Burning Room》清醒看着关系烧毁，《Dreaming with a Broken Heart》承受梦醒后的失落，《In Repair》承认痊愈缓慢，最后以《I'm Gonna Find Another You》的幽默告别与行动力收束；《Bold as Love》用颜色拟人化情绪，把嫉妒、愤怒与生命力纳入爱的寓言。[AZLyrics：I Don't Trust Myself (With Loving You)](https://www.azlyrics.com/lyrics/johnmayer/idonttrustmyselfwithlovingyou.html)；[AZLyrics：Slow Dancing in a Burning Room](https://www.azlyrics.com/lyrics/johnmayer/slowdancinginaburningroom.html)；[AZLyrics：Dreaming with a Broken Heart](https://www.azlyrics.com/lyrics/johnmayer/dreamingwithabrokenheart.html)；[AZLyrics：In Repair](https://www.azlyrics.com/lyrics/johnmayer/inrepair.html)；[AZLyrics：Bold as Love](https://www.azlyrics.com/lyrics/johnmayer/boldaslove.html)

### 情感

专辑的情感跨度从公开的无力感与制度怀疑，缩回亲密关系中的自不信任、失控、哀悼与缓慢修复。Mayer 的气声、假声和清楚旋律把这些复杂情绪收束进易记的副歌与抒情线条；外放的政治观察、感情裂缝、时间焦虑与自我怀疑因此同时具有即时可听性和反复琢磨的空间。[Rolling Stone](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/)

这种清晰与顺滑也塑造了评论分歧。高分评论听见克制、流动和经典 R&B 温度，保留意见则把同一质感听成过于安全、过滑或催人入睡的软摇滚迷雾。[Los Angeles Times](https://www.latimes.com/archives/la-xpm-2006-sep-03-ca-rack3-story.html)；[Wikipedia 引 Entertainment Weekly](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Critical_reception) 歌曲内部的情绪安排仍保留明显转折：《Gravity》的讨饶转入《The Heart of Life》的照料，《Dreaming with a Broken Heart》的停滞再转入《In Repair》的继续前行，末尾以带刺的幽默松开沉重的内省。

### 价值观

专辑反复承认限制：承认政治上的无力、承认自己会伤害所爱者、承认无法让时间停下，也承认修复远未完成。与此并存的，是《The Heart of Life》里照顾他人的温柔、《In Repair》中继续走向公园与重新变绿的耐心，以及《I'm Gonna Find Another You》里整理衣物、重新装扮、带着幽默继续上路的行动力。[AZLyrics：The Heart of Life](https://www.azlyrics.com/lyrics/johnmayer/theheartoflife.html)；[AZLyrics：In Repair](https://www.azlyrics.com/lyrics/johnmayer/inrepair.html)；[AZLyrics：I'm Gonna Find Another You](https://www.azlyrics.com/lyrics/johnmayer/imgonnafindanotheryou.html)

专辑的成熟落在克制、怀疑与韧性的并置：它看见宏大解决方案的缺席，也珍视局限之中仍能给出的温柔、诚实和一点前进。结尾停在“仍在维修”与一点行动力之间，保留温度，也保留未完成感。以上价值观判断属于编辑分析。

## 05 曲目

- 曲目子标题：歌词文学鉴赏
- 曲目子标题英文：Lyrics as literature
- 曲目字段名：元素｜表达｜文学｜衔接

### 01 / Waiting on the World to Change

**元素**
3:21；词曲 John Mayer。Mayer 主唱、吉他、和声；Pino Palladino 贝斯与和声；Steve Jordan 鼓、打击乐与和声；Ricky Peterson 键盘；Roy Hargrove 铜管；多人合唱叠加。歌曲为中速灵魂流行律动，2006年7月11日作为先行单曲发行，背景和声为个人叙述增添群体口吻。[MusicBrainz 录音关系](https://musicbrainz.org/recording/946f3c29-5f34-429c-8ab6-a4259bad2343)；[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)；[Wikipedia：Continuum](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album))

**表达**
歌曲以“we”的世代口吻写战争、电视媒体与被垄断的信息。叙述者承认愤怒，也先承认自己缺少改变现实的手段；等待因此兼具消极姿态与抗议意味，把弱势者对正当性缺席的感受唱成集体立场。Rolling Stone 称它是一首为年轻世代看似冷漠辩护、带有 Curtis Mayfield 与 Marvin Gaye 回声的歌曲；人物稿则记录它受 Mayfield 启发，并在厂牌质疑后让 Mayer 重新确认专辑价值。[Rolling Stone：评论](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/)；[Rolling Stone：Big Mouth Strikes Again](https://www.rollingstone.com/music/music-news/john-mayer-big-mouth-strikes-again-104467/)

**文学**
“We just feel like we don't have the means”／“我们只是觉得自己没有那些手段。” “means”兼指资源、渠道与能力，把政治疏离落在缺少工具的具体感受上；先承认无权，再用反复的等待构成节奏，让被动本身成为可被听见的立场。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/waitingontheworldtochange.html)

**衔接**
01 → 02｜Waiting on the World to Change → I Don't Trust Myself (With Loving You)。开场是“我们”对世界的公开判断，下一首缩回“我”对亲密关系的秘密警告。多人合唱退去，较慢的灵魂／放克律动与贴近人声的双贝斯把政治无力感转成个人失信感。

### 02 / I Don't Trust Myself (With Loving You)

**元素**
4:52；词曲 John Mayer。Mayer 主唱、吉他；Pino Palladino 与 Willie Weeks 双贝斯；Steve Jordan 鼓、打击乐；Roy Hargrove 铜管。歌曲采用慢速灵魂／放克律动，贝斯与鼓留出黏稠空间，铜管负责点缀。[MusicBrainz 录音关系](https://musicbrainz.org/recording/b3506ffc-6bee-4f86-a5c1-e5b34e4cfac2)；[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)

**表达**
叙述者先警告新人自己已经改变，随即承认会靠近、抽身、再回到原点；他也质疑对方爱的是自己，还是关于自己的想象。Rolling Stone 把本曲列入专辑中彼此背叛或自我背叛的情感群像；人物稿将它形容为一首像1980年代 Clapton 遗珠的律动曲。[Rolling Stone：评论](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/)；[Rolling Stone：Big Mouth Strikes Again](https://www.rollingstone.com/music/music-news/john-mayer-big-mouth-strikes-again-104467/)

**文学**
“I don't trust myself with loving you”／“我不信任正在爱着你的自己。” “myself”成为被怀疑的对象，“with loving you”把爱变成风险情境；标题句既像给对方的警告，也像无法停止的自我诊断。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/idonttrustmyselfwithlovingyou.html)

**衔接**
02 → 03｜I Don't Trust Myself (With Loving You) → Belief。叙事从一段关系内部的不可靠推进到群体信念为何同样不可靠；节拍略微收紧，私人背叛的焦虑外扩为对公共信念与“所有人”的质问。

### 03 / Belief

**元素**
4:02；词曲 John Mayer。Mayer 主唱、吉他；Pino Palladino 贝斯；Steve Jordan 与 Clayton Cameron 鼓；Manolo Badrena 打击乐；Ben Harper 吉他。Rolling Stone 指出开场有一段细致的吉他动机，桥段采用吟唱式多人和声，社会观察让人想到 Sting。[MusicBrainz 录音关系](https://musicbrainz.org/recording/2746eabf-0335-41a3-bc16-357564cc719e)；[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)；[Rolling Stone：评论](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/)

**表达**
歌词先追问是否有人会因口号改变立场，随后把范围扩大到“everyone”。信念既能保护人，也能成为最沉重的武器；叙述者承认信念是普遍的人类需要，批评的焦点落在它如何变成拒绝怀疑的盔甲。这是对文本的编辑解读。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/belief.html)

**文学**
“Belief is a beautiful armor”／“信念是一副美丽的盔甲。” 盔甲把抽象信念变成可穿戴的护具：美赋予它吸引力，甲的封闭性却让人无法转身；歌词随后以沉重兵器的意象延续“保护即负担”的悖论。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/belief.html)

**衔接**
03 → 04｜Belief → Gravity。从“每个人相信什么”的集体争论，转入独处时无法抗拒的下坠力。吉他与打击乐的棱角让位给风琴、键盘和更直接的灵魂乐呼喊，主题由意识形态转向欲望、失控与求助。

### 04 / Gravity

**元素**
4:05；词曲 John Mayer。Mayer 主唱、吉他；Pino Palladino 贝斯；Steve Jordan 鼓；Larry Goldings 键盘与风琴；Jim LeBlanc-Barnes shaker。歌曲是一首带克制吉他独奏的灵魂乐慢板，现场版先前收入 John Mayer Trio 的《Try!》。LA Times 称其为“soul ranter”，Rolling Stone 把它与《In Repair》并举为 Mayer 简洁、抒情的独奏代表。[MusicBrainz 录音关系](https://musicbrainz.org/recording/39f556d9-ef1c-4773-a937-5dc222389b25)；[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)；[Los Angeles Times](https://www.latimes.com/archives/la-xpm-2006-sep-03-ca-rack3-story.html)

**表达**
“重力”既是向下的物理力，也是越想要越多、越无法维持平衡的冲动。歌者先承认自己总想抛弃已拥有的爱，再向一种无形力量讨饶；请求留在光里构成求救式呼喊，反复下坠则让方向感显得珍贵。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/gravity.html)

**文学**
“Just keep me where the light is”／“只要把我留在有光的地方。” 祈使句带有祷告语气；“light”与“down”构成方向对立，也暗示清醒、恩典或希望。未说破的含义让请求保持脆弱而开放。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/gravity.html)

**衔接**
04 → 05｜Gravity → The Heart of Life。风琴与蓝调呼喊退下，鼓组也暂时撤去，只剩轻打击乐、贝斯、吉他与人声。《Gravity》写迫近的拉扯，《The Heart of Life》转身安慰受伤的“你”，从自我失控进入照料他人的温柔。

### 05 / The Heart of Life

**元素**
3:19；词曲 John Mayer。Mayer 主唱、吉他；Pino Palladino 贝斯；Steve Jordan 只负责打击乐，本曲不使用全套鼓组；织体稀薄，靠人声与和声承重。LA Times 把它与 Paul McCartney 首张个人专辑的田园式温润相比；Robert Christgau 把它列为专辑亮点之一。[MusicBrainz 录音关系](https://musicbrainz.org/recording/199faf67-3190-463b-8185-e7a7c6205d91)；[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)；[Los Angeles Times](https://www.latimes.com/archives/la-xpm-2006-sep-03-ca-rack3-story.html)；[Robert Christgau](https://www.robertchristgau.com/get_album.php?id=13481)

**表达**
歌者先承认痛苦、爱、失去掌控与恐惧，再选择相信生命的核心仍然良善。安慰建立在诚实陪伴之上，承认伤口之后再给出温柔的信念，避免了“一切都会好”的空泛保证。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/theheartoflife.html)

**文学**
“But I know the heart of life is good”／“但我知道，生命的心是好的。” “But”把前句的承认转为信念声明；“heart of life”把抽象人生拟作有心脏的生命体，“know”让这句话成为个人见证，并未展开逻辑论证。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/theheartoflife.html)

**衔接**
05 → 06｜The Heart of Life → Vultures。几乎没有鼓组的安慰曲之后，贝斯、鼓、键盘与带攻击性的假声突然把空间挤满；私人疗愈尚未完成，外部世界已经像食腐鸟一样围到门口。

### 06 / Vultures

**元素**
4:11；词曲 John Mayer、Steve Jordan、Pino Palladino。Mayer 主唱、吉他；Pino Palladino 贝斯；Steve Jordan 鼓；Ricky Peterson 键盘。现场版先收入 John Mayer Trio 的《Try!》，录音室版保留鼓与贝斯的推力，并突出 Mayer 的假声副歌；Rolling Stone 称这些假声段落“sexy and assured”（性感而笃定）。[MusicBrainz 录音关系](https://musicbrainz.org/recording/6896f27d-2b19-43fa-8753-048c1900ce5b)；[Wikipedia 人员与背景](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)；[Rolling Stone](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/)

**表达**
被窥伺者包围的叙述者先问自己为何只是一个号码、如何不沉下去，随后在测试中决定涉火求生。秃鹫既可读作名声工业里的掠食者，也泛指任何等待别人坠落的外部压力；歌中的抵抗落在撑住与脱身，缺少英雄化的胜利姿态。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/vultures.html)

**文学**
“They've never gone this long without a kill before”／“它们从未这么久都没有猎获。” “vultures”把围观、利用与等待失败的人变成食腐鸟；“kill”把精神压力升级为生死捕猎，“never gone this long”写出了掠食者可怕的耐心。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/vultures.html)

**衔接**
06 → 07｜Vultures → Stop This Train。外部掠食者暂退，真正停不下来的却是时间本身。电声乐队收拢为 Mayer 原声吉他的拨弦与敲击，专辑从名声与他人压力转向家庭、衰老与自我成长的私人恐惧。

### 07 / Stop This Train

**元素**
4:45；词曲 John Mayer。Mayer 主唱、吉他；Pino Palladino 贝斯；Steve Jordan 鼓；Jamie Muhoberac 键盘；James Valentine 吉他。原声吉他的拨弦构成和声骨架，也带出节奏打击感；LA Times 特别称赏其中“Lindsey Buckingham-style acoustic guitar run”（类似 Lindsey Buckingham 风格的原声吉他跑句）。[MusicBrainz 录音关系](https://musicbrainz.org/recording/86e85d93-1a85-4d24-a4d6-82ffdd36ba53)；[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)；[Los Angeles Times](https://www.latimes.com/archives/la-xpm-2006-sep-03-ca-rack3-story.html)

**表达**
歌者害怕父母离去、害怕变老，也害怕自己只擅长年轻。与父亲式长者对话后，他得知每一代都经历同样的失衡，却始终没人能让时间停车。结尾接受列车不会停下，仍珍惜亲人尚在身边的片刻。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/stopthistrain.html)

**文学**
“I'm only good at being young”／“我只擅长年轻。” “only”把身份压缩到一段必然流逝的年龄，“good at”又把年轻误写成技能；比喻随后扩展为整列火车，个人的时间焦虑因此获得速度、惯性与无法下车的方向感。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/stopthistrain.html)

**衔接**
07 → 08｜Stop This Train → Slow Dancing in a Burning Room。两首歌曲都写不可逆的失去：前者请求时间停车，后者清醒看着一段感情烧完。民谣式原声亲密感转为电声蓝调慢舞，叙事从家庭时间转向两人关系的终局。

### 08 / Slow Dancing in a Burning Room

**元素**
4:02；词曲 John Mayer。Mayer 主唱、吉他；Pino Palladino 贝斯；Steve Jordan 鼓与打击乐。歌曲采用较慢的蓝调／灵魂乐律动，电吉他以长线条与人声相互回应；Rolling Stone 把本曲列入专辑中写恋人彼此辜负的曲目。[MusicBrainz 录音关系](https://musicbrainz.org/recording/df4f1310-e99c-488a-8c30-74d0f97524fe)；[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)；[Rolling Stone](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/)

**表达**
两人都看见这段关系的终局，却仍以伴侣的亲密称呼和舞步维持仪式；愤怒、怀旧、指责与不舍同时出现。歌曲把分手写成明知房间正在燃烧、仍舍不得立刻松手的慢动作。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/slowdancinginaburningroom.html)

**文学**
“My dear, we're slow dancing in a burning room”／“亲爱的，我们在燃烧的房间里慢舞。” 亲昵称呼、优雅舞步与灾难现场并置，形成持续的反讽；“slow”拉长毁灭的过程，把事故写成一场有意识的持续仪式。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/slowdancinginaburningroom.html)

**衔接**
08 → 09｜Slow Dancing in a Burning Room → Bold as Love。两首都以电吉他和蓝调语法承载强烈情绪，原创分手曲里的“我们”转为 Hendrix 用颜色拟人化情绪的万花筒；翻唱放大音色与情绪，也为后半张专辑从自省转向更外放的灵魂／摇滚表达打开门。

### 09 / Bold as Love

**元素**
4:18；翻唱 The Jimi Hendrix Experience，词曲 Jimi Hendrix。Mayer 主唱、吉他；Pino Palladino 贝斯；Steve Jordan 鼓；Jim LeBlanc-Barnes 和声。电吉他音色与偏摇滚的节奏比周围慢板更外放；Wikipedia 称其为 Mayer 首次正式录成音像的 Hendrix 翻唱。Rolling Stone 认为这次翻唱“capable”（称职），LA Times 则认为表现略显过火。[MusicBrainz 录音关系](https://musicbrainz.org/recording/04363875-dce1-4a91-b21b-39e1b323a24f)；[Wikipedia 背景与人员](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Background)；[Rolling Stone](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/)；[Los Angeles Times](https://www.latimes.com/archives/la-xpm-2006-sep-03-ca-rack3-story.html)

**表达**
Hendrix 原曲把愤怒、嫉妒、蓝、绿、红、橙、黄等情绪与颜色一一拟人化，最后说它们都“bold as love”（爱一般无畏）。Mayer 把翻唱放入专辑，将自己受 Hendrix 影响的蓝调吉他谱系摆在明面上；歌词的寓意落在接纳杂乱情绪，才算真正敢于爱。[AZLyrics：Bold as Love](https://www.azlyrics.com/lyrics/johnmayer/boldaslove.html)

**文学**
“My red is so confident”／“我的红色如此自信。” 红色被赋予说话者般的人格与自信，颜色由此成为欲望、攻击性与生命力的替身；整首歌以这种联觉寓言把抽象情绪排成可以对话的角色。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/boldaslove.html)

**衔接**
09 → 10｜Bold as Love → Dreaming with a Broken Heart。彩色的情绪角色在翻唱后骤然褪色，钢琴与打击乐托起一首安静的情歌；从外放吉他和角色扮演，转向醒来后只剩一人的私密哀伤。

### 10 / Dreaming with a Broken Heart

**元素**
4:07；词曲 John Mayer。Mayer 主唱、吉他；Pino Palladino 贝斯；Steve Jordan 鼓与打击乐。歌曲以钢琴和 Mayer 近前的人声为中心，鼓与贝斯的动态很轻，突出梦境与清醒之间的失落。[MusicBrainz 录音关系](https://musicbrainz.org/recording/ccba89c1-9b4b-4e46-b7bd-b6612e1c99e8)；[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)

**表达**
梦里爱人仍在，醒来的一刻才重新经历失去：下床、跪倒、几乎无法呼吸。歌曲聚焦意识恢复时被迫再次确认“她已不在”的每日仪式；时间没有一次完成治愈，每次醒来都像重新失去。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/dreamingwithabrokenheart.html)

**文学**
“The waking up is the hardest part”／“最难的是醒来。” 日常动作“醒来”被写成痛苦的临界点：梦让缺席暂时失效，清醒则恢复事实；“hardest part”把抽象心碎落到每天必经的具体时刻。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/dreamingwithabrokenheart.html)

**衔接**
10 → 11｜Dreaming with a Broken Heart → In Repair。失落允许人暂时不起身，《In Repair》则让叙述者慢慢站起、走上街、承认还没准备好；接近六分半的篇幅与更多吉他、键盘层次，把停滞的哀悼改成持续施工的修复过程。

### 11 / In Repair

**元素**
6:09；词曲 John Mayer、Charlie Hunter。Mayer 主唱、吉他；Charlie Hunter 八弦吉他；James Valentine 吉他；Pino Palladino 贝斯；Steve Jordan 鼓；Jamie Muhoberac 与 Ricky Peterson 键盘；Jim LeBlanc-Barnes shaker。此曲为全辑最长曲，器乐层数最多；Rolling Stone 特别称赏其中干净、抒情的吉他独奏，并认为 Mayer 在曲中坦诚自己尚未准备好、仍在修整，概括了专辑后段的自我位置。[MusicBrainz 录音关系](https://musicbrainz.org/recording/e57d7a5d-f2a3-4ab4-bef2-02cac7335f29)；[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)；[Rolling Stone](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/)

**表达**
叙述者数着房间里的阴影、午夜和脑中角落，承认自己还没准备好，却仍站在街角等风吹走旧习惯，再走到公园，盼望世界重新变绿时还能被人认得。“修复”呈现为仍会反复、方向已经向前的生活状态，尚未抵达一次完成。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/inrepair.html)

**文学**
“I'm not together but I'm getting there”／“我还没整理好自己，但我正在接近。” 口语化的“getting there”把疗愈写成移动中的过程，完成品还未到来；前句承认破碎，后句保留进行时，形成克制而可继续呼吸的张力。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/inrepair.html)

**衔接**
11 → 12｜In Repair → I'm Gonna Find Another You。从最长、最内省的“仍在维修”转入全辑最短的2:43；前者耐心承认缓慢，后者借孟菲斯式铜管和俏皮押韵把失恋转成收拾行装、重新出发的动作，完成从自省到自嘲的收束。

### 12 / I'm Gonna Find Another You

**元素**
2:43；词曲 John Mayer。Mayer 主唱、吉他；Pino Palladino 贝斯；Steve Jordan 鼓；Ricky Peterson 键盘；Lester Snell 键盘并协助铜管编配；Ben Carley 小号、Jack Hale 长号、Jim Mahorn 上低音萨克斯、Lannie McMillan 次中音萨克斯；Willie Mitchell 与 Boo Mitchell 铜管编配。歌曲以短促的孟菲斯灵魂乐／R&B 收尾，铜管与律动带出轻快而带刺的告别语气。[MusicBrainz 录音关系](https://musicbrainz.org/recording/e25b7502-958d-44d4-9c88-51f8bb14d720)；[Wikipedia 人员表](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album)#Personnel)

**表达**
爱人收拾毛衣离开，叙述者哭过，却坚持对方的理由不能带走自己的韵脚。他想象下一任“最好长得像你，而且脾气更好”，把受伤化成刻薄笑话，再唱着歌、打扮好自己走开。结尾不否认痛，只拒绝让痛独占叙事权。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/imgonnafindanotheryou.html)

**文学**
“I'm gonna sing my way away from blue”／“我要一路唱着歌，离开忧郁。” “blue”同时是颜色、沮丧情绪与 blues 音乐传统；唱歌既是发声，也是把伤痛转成歌曲的动作，失恋由此变成主动离开。[AZLyrics](https://www.azlyrics.com/lyrics/johnmayer/imgonnafindanotheryou.html)

**衔接** 12 → 结束

专辑从《Waiting on the World to Change》里缺少手段的“等待”，走到结尾主动唱歌、换装、寻找新关系的“离开”；短促的孟菲斯铜管像落款，让一张充满犹疑与修复的唱片带着幽默和有限度的自信收束。

## 06 乐评

### Metacritic｜67 / 100

- 标签：Generally favorable reviews
- 英文评语：Generally favorable reviews; 67/100 from 18 critics.
- 中文翻译：评论总体偏正面；18 篇评论的聚合平均分为 67/100。
- 评语：Metacritic 的聚合分显示这张专辑获得总体好评，却远非一致赞誉。原站在本次自动访问中返回 403，分数与评论数依 Wikipedia 条目转引，发布前宜人工复核。
- 作者、年份：Metacritic aggregate · 2006
- 链接：[评论汇总](https://www.metacritic.com/music/continuum/john-mayer)

### Rolling Stone｜4 / 5

- 标签：Album review
- 英文评语：He’s answered the question eloquently on Continuum, a smart, breezy album that deftly fuses his love for old-school blues and R&B with his natural gift for sharp melodies and well-constructed songs.
- 中文翻译：他在《Continuum》里给出了漂亮回答：这是一张聪慧、轻快的专辑，把对老派蓝调与 R&B 的热爱，同敏锐的旋律感和扎实的歌曲写作自然融合。
- 评语：Anthony DeCurtis 认为 Mayer 把蓝调、灵魂乐与流行旋律收进更成熟的乐队声音，同时保留了好记的副歌和清晰的个人语气。
- 作者、年份：Anthony DeCurtis · 2006
- 链接：[评论原文](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/)

### AllMusic｜4.5 / 5

- 标签：Album review
- 英文评语：A gorgeously produced, brilliantly stripped-to-basics album that incorporates blues, soft-funk, R&B, folk and pop in a sound that is totally owned by Mayer.
- 中文翻译：一张制作华美又极其返璞归真的专辑，把蓝调、软放克、R&B、民谣与流行融进完全属于 Mayer 的声音。
- 评语：Matt Collar 把专辑视为 Mayer 找到自身声音的节点：编曲不靠堆叠取胜，而让节奏组、键盘、铜管与演唱保留呼吸。
- 作者、年份：Matt Collar · 2006
- 链接：[评论原文](https://www.allmusic.com/album/continuum-mw0000544035)

### Los Angeles Times｜2.5 / 4

- 标签：Album review
- 英文评语：But he’s best when treading softly, finding the fluid heart of blue-eyed soul.
- 中文翻译：但他最出色的时候，是轻声前行，找到蓝眼灵魂乐流动的核心。
- 评语：Ann Powers 肯定专辑里更轻柔、流动的蓝眼灵魂乐，同时认为部分曲目在“灵魂乐转型”的证明上显得用力；这也是当年评论分歧的典型。
- 作者、年份：Ann Powers · 2006
- 链接：[评论原文](https://www.latimes.com/archives/la-xpm-2006-sep-03-ca-rack3-story.html)

### Robert Christgau｜3 / 5

- 标签：Consumer Guide
- 英文评语：Saying in so many words what his less-gifted, more-pretentious contemporaries think it’s cool to camouflage.
- 中文翻译：把那些天赋较弱、姿态更高的同代音乐人认为该遮掩的话，直白地说了出来。
- 评语：Christgau 给出三星，并点出《Waiting on the World to Change》与《The Heart of Life》；他认可 Mayer 的直率，却没有把专辑捧成无保留的杰作。
- 作者、年份：Robert Christgau · 2006
- 链接：[评论原文](https://www.robertchristgau.com/get_album.php?id=13481)

## 07 私人评价

### 作者八项评分

- 重听意愿：
- 情绪冲击：
- 耐听度：
- 专辑整体感：
- 记忆点：
- 新鲜与独特：
- 场景陪伴：
- 后劲：
- 作者评分总述：

### 第一人称评价正文

（作者评分与第一人称正文待填写）

## 08 资料来源

- [Apple Music：John Mayer《Continuum》](https://music.apple.com/us/album/continuum/184335550)
- [Apple iTunes Lookup：Continuum](https://itunes.apple.com/lookup?id=184335550&entity=song&country=us)
- [MusicBrainz：Continuum 美国首发版](https://musicbrainz.org/release/587a4f2d-73a5-3b4e-b68b-95787bf91c9d)
- [Wikipedia：Continuum (John Mayer album)](https://en.wikipedia.org/wiki/Continuum_(John_Mayer_album))
- [Rolling Stone：Continuum 评论](https://www.rollingstone.com/music/music-album-reviews/continuum-251039/)
- [Los Angeles Times：Angst yields to maturity](https://www.latimes.com/archives/la-xpm-2006-sep-03-ca-rack3-story.html)
- [Robert Christgau：Continuum](https://www.robertchristgau.com/get_album.php?id=13481)
- [Metacritic：Continuum](https://www.metacritic.com/music/continuum/john-mayer)
- [AllMusic：Continuum](https://www.allmusic.com/album/continuum-mw0000544035)
- [Entertainment Weekly：Continuum 归档](https://web.archive.org/web/20180130091724/http://ew.com/article/2006/09/11/continuum/)
- [Rolling Stone：Q&A: John Mayer](https://www.rollingstone.com/music/music-news/qa-john-mayer-92935/)
- [Rolling Stone：John Mayer: Big Mouth Strikes Again](https://www.rollingstone.com/music/music-news/john-mayer-big-mouth-strikes-again-104467/)
- [Rolling Stone：Tour Talk](https://www.rollingstone.com/music/music-news/tour-talk-the-raconteurs-john-mayer-and-more-104814/)
- [Wikimedia Commons：Continuum 封面](https://commons.wikimedia.org/wiki/File:Continuum_by_John_Mayer_(2006).jpg)
- [Wikimedia Commons：John Mayer 2019 现场照](https://commons.wikimedia.org/wiki/File:John_Mayer_in_Concert_at_Madison_Square_Garden_(July_2019).jpg)
- [Flickr：John Mayer in Concert at Madison Square Garden](https://www.flickr.com/photos/slgc/48377555347/)
- [Creative Commons：CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
