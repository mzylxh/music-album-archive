# Pink Floyd《The Dark Side of the Moon》网站内容母稿

> 版本：1.0
>
> 状态：编辑定稿
>
> 用途：这是本专辑唯一的文字编辑母稿。修改后运行预览或发布命令，不要直接修改 `site/index.html`。
>
> 发布范围：内部站点与 GitHub Pages 必须同步。

## 00 页面基础与首屏

- 浏览器标题：Pink Floyd《The Dark Side of the Moon》专辑档案
- 页面描述：Pink Floyd《The Dark Side of the Moon》专辑档案：视觉设计、艺人背景、创作故事、音乐风格、曲目、乐评与私人评价。
- 页头品牌：唱片档案 · No. 08
- 跳至正文链接：跳至正文
- 主导航：视觉设计｜艺人背景｜创作故事｜音乐风格｜曲目｜乐评｜私人评价｜风格词典
- 首屏小标题：Pink Floyd
- 首屏主标题：The Dark Side of the Moon
- Year：1973
- City：London（录音地）
- Genre：Rock → Art & Experimental Rock → art rock
- Tracks：10 首｜42:52
- 首屏入口按钮：走进专辑 ↓
- 封面替代文本：Pink Floyd《The Dark Side of the Moon》封面：深色背景上白光穿过三角棱镜，向右展开彩虹光谱
- 封面图注：Pink Floyd 官网正式封面；Pink Floyd / Hipgnosis & George Hardie；受版权保护，仅用于唱片识别与评论性展示
- 艺人形象照替代文本：Pink Floyd 四名成员 1974 年黑白合影：Roger Waters、David Gilmour、Richard Wright 与 Nick Mason
- 艺人形象照图注：佚名摄影师；1974 年美国《Pink Floyd: Live at Pompeii》宣传资料；Wikimedia Commons 标注美国公有领域，其他司法辖区状态需另行确认
- 主题预设：nocturnal
- 色彩编号：#01040D、#C2CCD2、#98A8B8、#E41B25、#F37420、#FADA05、#1793BD、#6B65AD

## 01 视觉设计

- 章节标题：视觉设计
- 色彩模块标题：色彩元素

封面署名 Hipgnosis 与 George Hardie，画面以深色近黑为底：左侧白光射入三角棱镜，右侧展开红、橙、黄、绿、蓝、紫的光谱。Pink Floyd 官网的[专辑页](https://www.pinkfloyd.com/albums/the-dark-side-of-the-moon/)列出原始署名；Abbey Road Studios 的[40周年回顾](https://www.abbeyroad.com/news/the-dark-side-of-the-moon-40th-anniversary-2061)记载，Hipgnosis 接到的委托要求是“简洁而大胆”。

Storm Thorgerson 在 [Rolling Stone 访谈](https://www.rollingstone.com/feature/storm-thorgerson-how-i-designed-the-cover-of-dark-side-of-the-moon-99919/)中回忆，**棱镜**主要关联乐队早期灯光秀，三角形对应思想与野心；Rick Wright 希望尝试非摄影的图形方案。银影侠摄影封面曾进入考虑，最终由棱镜方案取代。[Pitchfork 的评论](https://pitchfork.com/reviews/albums/pink-floyd-the-dark-side-of-the-moon/)将黑底棱镜视为摇滚图像史上的转折，Thorgerson 也把封面理解为对专辑“疯狂歌词”的再诠释。

`assets/cover.jpg` 的颜色实测以每 2 像素取样，共 562,500 个采样点。深空蓝黑 `#01040D` 占画面绝大多数；光谱可辨信号红 `#E41B25`、橙 `#F37420`、光谱黄 `#FADA05`、绿 `#4FB643`、电光青蓝 `#1793BD` 与棱镜紫罗兰 `#6B65AD`，另取中性灰白 `#C2CCD2` 与浅灰蓝 `#98A8B8`。主题预设 **nocturnal** 把深空蓝黑、信号红、光谱黄、电光青蓝与棱镜紫罗兰分别设为纸色、强调色、高亮色、雾色与洗色，并以橙、灰白、灰蓝补齐层级。

主题的字体表为 `display: Bodoni Moda`、`editorial: Instrument Serif`、`serifCn: Noto Serif SC`、`body: Noto Sans SC` 与 `mono: IBM Plex Mono`，以英文展示与编辑标题、中文衬线标题、无衬线正文和等宽编号建立字体层级。

## 02 艺人背景

- 章节标题：艺人背景

### 艺人背景正文

Pink Floyd 本专辑的四人核心为 Roger Waters（贝斯、主要词作者、主唱）、David Gilmour（吉他、主唱）、Richard Wright（键盘、主唱）与 Nick Mason（鼓）。Rock & Roll Hall of Fame 的[乐队档案](https://rockhall.com/inductees/pink-floyd/)把 Pink Floyd 称为迷幻摇滚与前卫摇滚两大运动的建构者，并强调其对政治、社会与情感的尖锐评论。Syd Barrett 是乐队最初的创作核心与实验声音来源；他离队后，乐队把重心转向由 Waters 主控、Gilmour、Wright、Mason 共同参与的概念专辑。

Billboard 的[四十周年逐曲回顾](https://www.billboard.com/music/music-news/pink-floyd-the-dark-side-of-the-moon-at-40-classic-track-by-track-review-1552399/)把本作记为 Pink Floyd 第八张录音室专辑，并将它视为乐队从艺术实验团体跃升为国际超级巨星的分水岭。Barrett 的精神状态直接影响 Brain Damage，也影响“dark side”作为不可进入的精神空间这一意象；Waters 的父亲在 Anzio 阵亡，这段经历影响了 Us and Them 的反战主题。

1973年4月，专辑登上美国 Billboard 200 冠军一周；“Money”进入 Billboard Hot 100，最高第13名。Pitchfork 记录专辑连续在榜741周，Billboard 2013年则称其后来重返榜单，总在榜周数超过800周。

### 艺人档案

- 身份：Pink Floyd；Rock & Roll Hall of Fame 所称迷幻摇滚与前卫摇滚运动的建构者。
- 相关作品：《Meddle》（Brain Damage 的早期构思可追溯至这一时期）；为《Zabriskie Point》创作的器乐原型（后发展为 Us and Them）。
- 制作人：Pink Floyd（本专辑）
- 录音：伦敦 Abbey Road Studios 第二、第三录音室；1972年5月30日—1973年2月9日（Room 4 参与母带编辑）

## 03 创作故事

- 章节标题：创作故事
- 制作人：Pink Floyd（[官网专辑页](https://www.pinkfloyd.com/albums/the-dark-side-of-the-moon/)）
- 录音室：伦敦 Abbey Road Studios 第二、第三录音室；Room 4 参与母带编辑与交叉淡化（[Abbey Road 录音档案](https://www.abbeyroad.com/news/the-dark-side-of-the-moon-studio-documents-3299)）
- 标准版：原始黑胶为双面十曲（Side A 五首、Side B 五首）；Apple Music 美国区标准数字版同为十首，总时长42:52（[Apple Music 美国区](https://music.apple.com/us/album/the-dark-side-of-the-moon/1065973699)）
- 发行日期：1973年3月。确切日期存在来源冲突：[Pink Floyd 官网](https://www.pinkfloyd.com/albums/the-dark-side-of-the-moon/)结构化资料记1973-03-16，[Abbey Road 录音档案](https://www.abbeyroad.com/news/the-dark-side-of-the-moon-studio-documents-3299)与 Apple Music 美国区记1973-03-01，[Billboard](https://www.billboard.com/music/music-news/pink-floyd-the-dark-side-of-the-moon-at-40-classic-track-by-track-review-1552399/)称美国首发为1973-03-17；待原始唱片封套或厂牌档案复核。

### 创作故事正文

作品先以现场组曲成形。1972年1月20日，Pink Floyd 在 Brighton 首演当时名为“Eclipse: A Piece for Assorted Lunatics”的组曲；演至 Money 时，预录收银机声与舞台音响、灯光系统冲突，演出中断，数周后 Manchester 又出现同类事故。[Pink Floyd 官网](https://www.pinkfloyd.com/albums/the-dark-side-of-the-moon/)记录，乐队在录音前已用约一年现场演出打磨作品；1972年5月30日，乐队进入 Abbey Road Studios 第二、第三录音室，至1973年2月9日完成。

制作人为 Pink Floyd；Alan Parsons 任录音工程师，Peter James 任助理，Chris Thomas 监督混音。2023年重制由 James Guthrie 与 Joel Plante 在 Das Boot Recording 完成。[官方50周年页](https://www.pinkfloyd.com/albums/the-dark-side-of-the-moon-50th-anniversary/)保留了这份制作名单。

录音室里的声音取向经过反复试验。Parsons 在 [Rolling Stone 访谈](https://www.rollingstone.com/music/music-news/alan-parsons-on-dark-side-roger-knew-something-great-was-in-the-making-99579/)中回忆，第一周像在接受考察，团队常要把一间录音室的设备与另一间录音室的设施合并，才能实现乐队要求。Waters 一度主张更干、更贴近心理探索的声音，Gilmour 支持“大、潮湿、带空间”的混音；Pitchfork 把 Breathe、On the Run、Time 视为 Side A 的声音核心。

歌词追求清楚、具体的表达。官网把主题概括为生命、工作、金钱、旅行与死亡，Billboard 又补入贪婪、冲突、宗教、死亡与精神疾病。Gilmour 回忆，乐队希望歌词“非常清楚、具体”。录音时，团队用问题卡片收集回答，例如“为什么摇滚乐队会解散”；Parsons 起初只从歌曲感到暴力、金钱与一般人生主题，看到问题卡后才意识到作品也指向摇滚乐队自身。

标题也曾走到岔路。Medicine Head 先发行了同名专辑，Pink Floyd 因此考虑改名为 Eclipse；Gilmour 表示，让他介意的是自己早已想到这一标题，对方专辑商业表现不佳后，原计划恢复。[Recording Academy](https://www.grammy.com/news/pink-floyd-the-dark-side-of-the-moon-50-anniversary-boxed-set-facts/)记录了这段命名插曲。

1973年1月21日，Clare Torry 在 Studio Three 为 The Great Gig in the Sky 录制无词人声。她在 Gilmour 与 Wright 的引导下，以“出生与死亡”为想象即兴；第一次演唱出现“baby”，乐队请她去词重唱，最终报酬为30英镑（含周日加班）。2004年，她起诉争取共同创作署名，2005年双方庭外和解，此后她被列为该曲人声作曲者。

### 创作时间线

- 1972-01-20｜Brighton 首演“Eclipse: A Piece for Assorted Lunatics”，Money 段落因预录收银机声与舞台系统冲突而中断
- 1972-05-30｜进入伦敦 Abbey Road Studios 第二、第三录音室开始录制
- 1973-01-21｜Clare Torry 录制 The Great Gig in the Sky 无词人声，后去词重唱并获30英镑报酬
- 1973-02-01｜Alan Parsons 与 Peter James 在 Studio Three 控制室完成 Side A，并处理 Brain Damage、Eclipse 混音
- 1973-02-06｜Peter Bown 与 Peter James 在 Room 4 完成 Money、Us and Them 交叉淡化与编辑
- 1973-02-09｜全专完成
- 1973-03｜原始黑胶发行；确切日期因来源不同保留冲突
- 1973-04｜专辑登上美国 Billboard 200 冠军一周
- 2023-03-24｜50周年豪华盒装发行：2CD／2LP／2Blu-ray，含2023重制、1974年 Wembley Empire Pool 现场、Atmos／5.1／立体声混音、160页硬壳书、76页歌本及两张7英寸单曲复刻

## 04 音乐风格、表现内容、情感与价值观

- 章节标题：音乐风格、表现内容、情感与价值观
- 风格词条：Rock → Art & Experimental Rock → art rock

### 声音

项目词典把本作归入 Rock → Art & Experimental Rock → art rock，以这一已命名风格概括其概念结构、录音室声音拼贴、电子实验与摇滚乐队编制。历史标签另行引述：Rock & Roll Hall of Fame 称 Pink Floyd 为 psychedelic rock 与 progressive rock 两大运动的建构者，Billboard 称本作为“psychedelic concept album”，Pitchfork 的曲目页将 Genre 标为 Rock；这些名称保留其来源语境，不充作词典新增词条。

声响把摇滚、爵士、声音蒙太奇与电子音序器熔在一起。On the Run 的 EMS Synthi-A 八步音序器与机场广播，Time 的钟声、rototom 与布鲁斯化吉他，Money 的收银机循环、行进感贝斯、Dick Parry 次中音萨克斯与奇数拍，Us and Them 的调式和声与 Doris Troy 所在的和声组，Any Colour You Like 的合成器铺底与带摩擦感的吉他独奏，都为这套艺术摇滚结构提供了可辨的声音坐标。Money 的奇数拍在来源中有 7/8（Billboard）与 7/4（Pitchfork、Rolling Stone）两种记谱，母稿并列保留。

### 内容

官方以生命、工作、金钱、旅行与死亡概括正篇主题；Billboard 将其扩展为贪婪、冲突、宗教、死亡与精神疾病。按曲序阅读，作品从心跳与碎片人声开场，经 Breathe 的出生与呼吸、On the Run 的旅行失控、Time 的时间压迫、The Great Gig in the Sky 的无词死亡哀歌、Money 的商业讽刺、Us and Them 的战争与群体隔阂、Any Colour You Like 的器乐释放、Brain Damage 的个体疯狂，收束于 Eclipse 与回归的心跳。这一闭环是研究档案依据曲序、主题与衔接所作的编辑归纳。

### 情感

温柔音响与不安内容常在同一段落里并置：Breathe 把分娩指令、冥想式安抚与惊恐感叠进同一旋律，The Great Gig in the Sky 的无词人声承担哀悼，Money 的讽刺与收银机声带出黑色幽默，Any Colour You Like 在密集词句后松开情绪，Brain Damage 的福音式合唱把个体崩溃抬高，Eclipse 再将视线推向宇宙尺度。Pitchfork 把全专读成从出生、丧失纯真，到与时间、金钱、宗教、死亡和政治搏斗，最终经 Brain Damage 与 Eclipse 完成心理与存在层面的收束。

### 价值观

专辑以批判性视角审视日常制度与现代社会压力，关注资本主义贪婪、宗教与死亡、战争中的“我们／他们”抽象化、旁观者冷漠和精神疾病。Waters 把歌词从早期迷幻幻想推向政治、哲学与人道同情；Brain Damage 的副歌被 Waters 解释为捍卫“与众不同”，Us and Them 则以一句日常托词揭示道德冷漠。个人焦虑与公共议题在这些歌里彼此映照，形成对现代社会压力的持续审视。

## 05 曲目

- 曲目子标题：歌词文学鉴赏
- 曲目子标题英文：Lyrics as literature
- 曲目字段名：元素｜表达｜文学｜衔接

### 01 / Speak to Me

**元素**
渐入的合成心跳、循环音效、Peter Watts 的笑声、讲话采样与 Clare Torry 的人声碎片叠成开场拼贴；[Billboard 的逐曲回顾](https://www.billboard.com/music/music-news/pink-floyd-the-dark-side-of-the-moon-at-40-classic-track-by-track-review-1552399/)记该曲单独署名 Nick Mason。

**表达**
以碎片化声音模拟意识初醒与精神失衡，把“疯狂”设为全专的入口。

**文学**
开场采样可辨出“I've always been mad”一类自白；疯狂主题由说话碎片先行提出，随后才进入正式歌词。

**衔接** 01 → 02
心跳动机在终曲 Eclipse 末尾返回，形成首尾闭环；Breathe 从这片声音拼贴中绽放出来。

### 02 / Breathe (In the Air)

**元素**
Gilmour 主唱、Waters 旋律化贝斯、Mason 轻巧打击、回声吉他、电钢琴、双轨和声与踏板钢棒吉他铺开；[Pitchfork](https://pitchfork.com/reviews/albums/pink-floyd-the-dark-side-of-the-moon/)特别点出 Fender 1000 双颈踏板钢棒吉他、开放 G 定弦与 Stratocaster 上的 Uni-Vibe 颤音。

**表达**
从出生、呼吸、劳作写到过早死亡；“Breathe”既像分娩时的指令，也像冥想或惊恐发作时的自我安抚，温柔音响与不安主题并置。

**文学**
短句“For long you live and high you fly”把人生写成飞行与坠落并存的短暂弧线。

**衔接** 02 → 03
接续 Speak to Me 的人声碎片；Breathe 的第三段歌词在 Time 结尾以约一分钟的再现段返回，把生与死、年轻与衰老接在一起。

### 03 / On the Run

**元素**
脉冲合成器、循环音效、失真效果、节拍器式鼓点、太空感电子音与磁带噪声层层推进，中段以飞机坠毁般声响达到顶点；Pitchfork 补充 EMS Synthi-A 八步音序器与机场航站楼广播。

**表达**
模拟巡演途中的旅行恐慌、现代交通的眩晕与异化劳动循环。

**文学**
纯器乐，无歌词；“On the Run”题名与机场广播、引擎与坠机声响共同构成一则无字的逃亡叙事。

**衔接** 03 → 04
接在 Breathe 之后，把生命旅程推入失控速度；结尾的坠机声无缝切入 Time 的闹钟与钟声。

### 04 / Time

**元素**
闹钟与钟声开场（原为 Parsons 录制的四声道测试素材）、rototom、沉重和弦、Mason 鼓组、Gilmour 蓝调化吉他及灵魂乐式桥段；Billboard 称四位核心成员共同参与。

**表达**
写时间流逝、青春浪费、成年后的焦虑与死亡迫近；Pitchfork 以“杀时间、省时间、花时间，直到突然用完”概括歌词的时间经济。

**文学**
“Hanging on in quiet desperation is the English way”把日常忍耐写成民族性格与存在困境。

**衔接** 04 → 05
由 On the Run 的坠机噪声接入；末尾转入 Breathe 再现段，为 Side A 后半的死亡主题预留回声。

### 05 / The Great Gig in the Sky

**元素**
Richard Wright 的钢琴和弦循环构成骨架，早期器乐版本有 Gilmour 的踏板钢棒吉他；Clare Torry 的无词即兴人声成为主旋律。

**表达**
直面死亡与宗教情感。早期工作标题包括“The Mortality Sequence”与“Religious Theme”，Billboard 记早期现场版曾使用读经录音；Torry 以“出生与死亡”为想象完成演唱。

**文学**
全曲无正式歌词，文学性集中在“The Great Gig in the Sky”的死亡与来世隐喻、早期标题的宗教指向，以及无词人声承担的哀悼功能。

**衔接** 05 → 06
作为 Side A 终曲，Pitchfork 认为它兼具过渡点与向天空上升的叙事作用；翻面后接 Money 的收银机声，死亡哀歌与商业噪音形成尖锐反差，也成为 Pitchfork 所称全专少见的黑色幽默时刻。

### 06 / Money

**元素**
收银机与硬币循环拼贴、Waters 行进感布鲁斯贝斯、Gilmour 主唱与多段吉他独奏、Dick Parry 次中音萨克斯；开头为奇数拍，后转 4/4。Billboard 记 7/8，Pitchfork 与 [Rolling Stone](https://www.rollingstone.com/music/music-lists/best-albums-of-all-time-1062063/pink-floyd-the-dark-side-of-the-moon-3-1063178)记 7/4，母稿并列保留两种记谱。

**表达**
讽刺贪婪、资本主义与金钱拜物教；Billboard 称其歌词以戏谑口吻评论贪婪与资本主义，Pitchfork 把它视为带讽刺歌词的布鲁斯。

**文学**
短句“Money, it's a crime”以第一人称反讽直接亮出歌曲的金钱伦理命题。

**衔接** 06 → 07
作为 Side B 开篇，它从 The Great Gig in the Sky 的死亡哀歌切到商业声景，完成全专最明显的翻面转折；“Money”也是专辑唯一进入 Billboard Hot 100 的歌曲，最高第13名。

### 07 / Us and Them

**元素**
全专最长曲（7:52）；Wright 的调式和声、舒缓长句与灵魂乐和声组构成主体，Pitchfork 确认伴唱组含 Doris Troy。原型是 Wright 为《Zabriskie Point》写的器乐，被 Antonioni 以“太悲伤”退回。

**表达**
聚焦战争、民权、“我们／他们”的阵营抽象化与旁观者冷漠；Waters 父亲在 Anzio 阵亡的经历影响反战主题，第三段写路过流浪者却因“另有心事”而无动于衷。

**文学**
短句“I've got other things on my mind”把宏大道德问题压回一句日常托词，旁人受难被轻轻推开，冷漠因此更具体。

**衔接** 07 → 08
紧接 Money，把商业讽刺推向战争与群体隔阂；Pitchfork 称其为全专最佳歌曲，认为 Wright 的和声与和声组撑起后半段最宽阔的情感场。

### 08 / Any Colour You Like

**元素**
全专第三首纯器乐；田园感合成器铺底、轻打击与 Gilmour 带摩擦感的和声吉他独奏展开，末段发展为迷幻放克即兴；作曲署名为 Gilmour、Mason、Wright。

**表达**
在密集歌词后提供无词释放；题名“Any Colour You Like”保持开放，让听者自行投射色彩与情绪。

**文学**
无歌词；题名像一句开放邀请，与封面棱镜展开的多色光谱形成视觉与听觉的呼应（编辑分析）。

**衔接** 08 → 09
位于 Us and Them 与 Brain Damage 之间，是后半段唯一的纯器乐曲，承担由社会议题转向个体精神崩溃的缓冲与过渡。

### 09 / Brain Damage

**元素**
下行吉他琶音、Gilmour 大调与小调和弦交替、Waters 主唱、低沉男声与狂笑，以及向福音摇滚抬升的合唱。

**表达**
直接受 Syd Barrett 精神崩溃启发；Waters 在 Meddle 时期已开始构思，歌名先后为“Lunatic”“The Lunatic Song”“The Dark Side of the Moon”。“乐队开始演奏不同曲调”被认为影射 Barrett 后期演出失序，副歌则被 Waters 解释为捍卫“与众不同”。

**文学**
短句“The lunatic is on the grass”源自 Waters 童年在 Cambridge 目睹的围栏草坪；Pitchfork 还点出“lunatic”与月亮相连的古老词源，让一个日常场景带上疯狂的原始联想。

**衔接** 09 → 10
作为倒数第二曲，Billboard 称 Eclipse 几乎是“Brain Damage Part II”；福音式副歌把个人疯狂推向全专的宇宙性收束。

### 10 / Eclipse

**元素**
戏剧性鼓组过门、Waters 主唱、层层推进的器乐与合唱；结尾回到 Speak to Me 的合成心跳，并加入 Abbey Road 门房 Jerry Driscoll 的旁白。

**表达**
以日食象征 totality（全食）与存在终点，也象征一切人类行为最终被吞没；歌词列举给予、交易、购买、偷窃、创造、毁灭等行为，全部归于日食。

**文学**
短句“the sun is eclipsed by the moon”把天体现象压缩成存在主义结论；结尾旁白提醒月球的“暗面”其实始终黑暗，回应专辑标题。

**衔接** 10 → 结束
与 Brain Damage 连续成篇；结尾心跳回收开场，Driscoll 的旁白完成从第一人称自白到宇宙视角的闭合，全专回到起点后结束。

## 06 乐评

### Billboard｜5/5

- 标签：Billboard Staff · 2013-03-16
- 英文评语：psychedelic concept album
- 中文翻译：迷幻概念专辑
- 评语：五星评价肯定 Alan Parsons 的磁带循环与当时具有革命性的声音效果，也肯定 Time、Brain Damage、Eclipse 等曲目构成的完整叙事。
- 作者、年份：Billboard Staff · 2013
- 链接：[原文链接](https://www.billboard.com/music/music-news/pink-floyd-the-dark-side-of-the-moon-at-40-classic-track-by-track-review-1552399/)

### Rolling Stone｜第 55 名

- 标签：The 500 Greatest Albums of All Time（2020-09-18 榜单项，2023-12-31 更新）
- 英文评语：The 500 Greatest Albums of All Time
- 中文翻译：史上最伟大的500张专辑
- 评语：榜评称其制作水准出众，并以 Money 的奇数拍与 Top 20 成绩说明流行穿透力；第55名确认的是历史榜单中的长期经典位置。
- 作者、年份：Rolling Stone 榜单（索引未具名作者）· 2020/2023
- 链接：[原文链接](https://www.rollingstone.com/music/music-lists/best-albums-of-all-time-1062063/pink-floyd-the-dark-side-of-the-moon-3-1063178)

### Pitchfork｜不设编辑数值分

- 标签：Sunday Review；页面显示的 0.0 属未评分／读者区占位，不能当作正式评分
- 英文评语：Us and Them
- 中文翻译：《Us and Them》（曲名照录）
- 评语：这篇回顾把专辑置于摇滚正典中“永久在场”的位置，肯定其把摇滚、爵士、声音蒙太奇、电子音序器与访谈拼贴熔于一炉，并称 Us and Them 为全专最佳歌曲。
- 作者、年份：Eric Harvey · 2023
- 链接：[原文链接](https://pitchfork.com/reviews/albums/pink-floyd-the-dark-side-of-the-moon/)

### Recording Academy／Grammy｜1 项提名

- 标签：第16届格莱美 · 1974
- 英文评语：Best Engineered Recording – Non-Classical
- 中文翻译：最佳非古典录音工程
- 评语：提名对象为 Alan Parsons（Pink Floyd），页面厂牌标为 Harvest/Capitol。这项提名确认录音工程在当年学院体系中的专业地位，属于单项工程奖记录，与唱片评分分属不同口径。
- 作者、年份：Recording Academy · 1974
- 链接：[原文链接](https://www.grammy.com/songs/the-dark-side-of-the-moon-album/)

### 综合判断

本作的历史地位由四套不同记录共同支撑：Billboard 的五星评论肯定声音实验与全专叙事，Rolling Stone 的历史榜单第55名确认其长期经典位置，Pitchfork 的2023年回顾不设编辑数值分而强调风格综合与正典地位，Recording Academy 则留下1974年一项工程提名。四套口径各自有效，不作百分制换算。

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

（待填写）

## 08 资料来源

以下来源访问日期均为2026-12-17，编号与 `research/research-dossier.md` 对应。

- **S1｜[The Dark Side of the Moon — Pink Floyd](https://www.pinkfloyd.com/albums/the-dark-side-of-the-moon/)**：Pink Floyd 官方，页面修改2026-10-19。用于发行月份、结构化发行日期、标准曲序、制作人、视觉署名、主题与现场先行信息。
- **S2｜[The Dark Side of the Moon (50th Anniversary) — Pink Floyd](https://www.pinkfloyd.com/albums/the-dark-side-of-the-moon-50th-anniversary/)**：Pink Floyd 官方，页面修改2025-09-11。用于工程师、助理、混音监督、2023年重制人员与50周年盒装内容。
- **S3｜[The Dark Side of the Moon Studio Documents](https://www.abbeyroad.com/news/the-dark-side-of-the-moon-studio-documents-3299)**：Abbey Road Studios，2023-02-09。用于录音周期、第二与第三录音室、Torry 录音与报酬、母带完成节点及发行记录。
- **S4｜[The Dark Side of the Moon 40th Anniversary](https://www.abbeyroad.com/news/the-dark-side-of-the-moon-40th-anniversary-2061)**：Abbey Road Studios，2015-10-13。用于录音概述、发行月份、在榜周数与封面“简洁而大胆”的委托方向。
- **S5｜[The Dark Side Of The Moon (Album) — Grammy Nominations](https://www.grammy.com/songs/the-dark-side-of-the-moon-album/)**：Recording Academy，奖项年份1974。用于 Harvest/Capitol 厂牌记录与最佳非古典录音工程提名。
- **S6｜[The Dark Side of the Moon — Apple Music（美国区）](https://music.apple.com/us/album/the-dark-side-of-the-moon/1065973699)**：Apple Music／iTunes，元数据读取于2026-12-17。用于十首标准版曲序、逐曲时长与总时长42:52。
- **S7｜[Pink Floyd — Rock & Roll Hall of Fame Inductee](https://rockhall.com/inductees/pink-floyd/)**：Rock & Roll Hall of Fame，页面无日期。用于迷幻摇滚与前卫摇滚谱系、Barrett 时期及后 Barrett 时期的创作分工。
- **S8｜[Storm Thorgerson: How I Designed the Cover of ‘Dark Side of the Moon’](https://www.rollingstone.com/feature/storm-thorgerson-how-i-designed-the-cover-of-dark-side-of-the-moon-99919/)**：Rolling Stone，Brian Hiatt 采访，2011-09-28。用于棱镜来源、Wright 的图形方案提议与银影侠方案被否决。
- **S9｜[Alan Parsons on ‘Dark Side’: ‘Roger Knew Something Great Was in the Making’](https://www.rollingstone.com/music/music-news/alan-parsons-on-dark-side-roger-knew-something-great-was-in-the-making-99579/)**：Rolling Stone，Brian Hiatt 采访，2011-09-28。用于 Parsons 的录音回忆、跨录音室设备合并与问题卡片。
- **S10｜[What Was ‘The Dark Side Of The Moon’ Almost Called? 5 Facts About Pink Floyd’s Masterpiece Ahead Of The 50th Anniversary Boxed Set](https://www.grammy.com/news/pink-floyd-the-dark-side-of-the-moon-50-anniversary-boxed-set-facts/)**：Recording Academy，Desiree Bowie，2023-03-20。用于歌词清晰度、Eclipse 备选名、Torry 报酬与诉讼及50周年盒装日期。
- **S11｜[Pink Floyd Announce Massive ‘Dark Side of the Moon’ 50th Anniversary Box Set](https://www.rollingstone.com/music/music-news/pink-floyd-dark-side-of-the-moon-50th-anniversary-box-set-1234663778/)**：Rolling Stone，2023-01-19。用于2023-03-24盒装内容与 Wembley 1974现场配置。
- **S12｜[File:Pink Floyd, 1974.jpg](https://commons.wikimedia.org/wiki/File:Pink_Floyd,_1974.jpg)**：Wikimedia Commons，作品年份1974。用于艺人照来源、分辨率、佚名摄影师及美国公有领域标注。
- **S13｜[Pink Floyd, ‘The Dark Side of the Moon’ At 40: Classic Track-By-Track Review](https://www.billboard.com/music/music-news/pink-floyd-the-dark-side-of-the-moon-at-40-classic-track-by-track-review-1552399/)**：Billboard，Billboard Staff，2013-03-16。用于五星评价、逐曲声音元素、署名与衔接、榜单成绩。
- **S14｜[Pink Floyd: The Dark Side of the Moon Album Review](https://pitchfork.com/reviews/albums/pink-floyd-the-dark-side-of-the-moon/)**：Pitchfork，Eric Harvey，2023-08-06。用于风格判断、不设编辑数值分的评分口径、逐曲分析、在榜周数与封面评价。
- **S15｜[Pink Floyd, ‘The Dark Side of the Moon’ — The 500 Greatest Albums of All Time（第55名）](https://www.rollingstone.com/music/music-lists/best-albums-of-all-time-1062063/pink-floyd-the-dark-side-of-the-moon-3-1063178)**：Rolling Stone，条目2020-09-18，榜单更新2023-12-31。用于第55名、条目副题“EMI, 1973”、制作评价与 Money 的节拍评论。

---
