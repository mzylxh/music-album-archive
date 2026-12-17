# Sufjan Stevens《Carrie & Lowell》网站内容母稿

> 版本：1.0
>
> 状态：定稿
>
> 用途：这是本专辑唯一的文字编辑母稿。修改后运行预览或发布命令，不要直接修改 `site/index.html`。
>
> 发布范围：内部站点与 GitHub Pages 必须同步。

## 00 页面基础与首屏

- 浏览器标题：Sufjan Stevens《Carrie & Lowell》专辑档案
- 页面描述：Sufjan Stevens《Carrie & Lowell》专辑档案：视觉设计、艺人背景、创作故事、音乐风格、曲目、乐评与私人评价。
- 页头品牌：唱片档案 · No. 07
- 跳至正文链接：跳至正文
- 主导航：视觉设计｜艺人背景｜创作故事｜音乐风格｜曲目｜乐评｜私人评价｜风格词典
- 首屏小标题：Sufjan Stevens
- 首屏主标题：Carrie & Lowell
- Year：2015
- City：纽约布鲁克林
- Genre：indie folk、lo-fi
- Tracks：11 首（标准版，约 44 分钟）
- 首屏入口按钮：走进专辑 ↓
- 封面替代文本：Sufjan Stevens《Carrie & Lowell》专辑封面：青灰色受损宝丽来照片中，身着浅色衣服的男女并肩相依，上方与下方分别印有白色大写艺人名和专辑名。
- 封面图注：官方发行封面，Asthmatic Kitty Records / Sufjan Stevens；原始宝丽来摄影者未见于[官方商品页](https://store.asthmatickitty.com/products/sufjan-stevens-carrie-lowell)署名。
- 艺人形象照替代文本：Sufjan Stevens在2016年科切拉音乐节演出，身穿彩色纹样服装、背着一对白色羽翼，举起双手面对麦克风演唱，身前挎着班卓琴。
- 艺人形象照图注：Flohmann 摄于 2016-04-15 Coachella Valley Music and Arts Festival；[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sufjan_Stevens,_April_2016.jpg)，CC0 1.0。
- 主题预设：nocturnal
- 色彩编号：#FEFEFE、#303537、#455155、#697371、#A0A18D、#D7DAD2、#F2F3EE

## 01 视觉设计

- 章节标题：视觉设计
- 色彩模块标题：色彩元素

**封面**

正式封面是一张受损、褪色的宝丽来家庭合影：年轻的 Carrie 与 Lowell 并肩靠近，穿浅奶油色衣服；冷青灰色室内的积尘、霉斑与龟裂纹从底色里透出。画面上、下分别压印巨大的白色大写粗体无衬线字“SUFJAN STEVENS”与“CARRIE & LOWELL”。[Asthmatic Kitty 原始档案](https://www.cl.sufjan.com/cloriginal)保存发行信息，[官方商品页](https://store.asthmatickitty.com/products/sufjan-stevens-carrie-lowell)提供 2000×2000 的正式图像；原始宝丽来摄影者与原版美术设计者均未公开署名。

2025 年，AKR 借十周年版公开 3000×3048 的完整原始宝丽来：白边底部有粉红色儿童手写字“Carrie & Lowell”，并确认题字出自 Stevens 的姐妹 Djamilah。专辑名从此有了可见的家庭笔迹来源，十周年版也换上展开的完整宝丽来（[十周年版预购公告](https://asthmatickitty.com/sufjan-stevens-announces-carrie-lowell-10th-anniversary-edition-out-may-30-preorder-live-now/)；[完整原图](https://images.squarespace-cdn.com/content/v1/679d0d750f6c3f276629fa32/704f3fa6-53ee-485c-aa00-13784830cf98/FullPolaroidHiRes.jpg)）。

**内页与十周年版**

[Pitchfork 2015 年评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)写到，内页中幼年的 Stevens 坐在餐桌边吃香蕉，母亲 Carrie 站在身旁；另有海边与半刷漆木屋等照片。评论者注意到，照片中的母亲没有看向孩子，却确实在场。[Lowell Brams 访谈](https://pitchfork.com/thepitch/980-lowell-brams-discusses-sufjan-stevens-album-about-his-life/)补充了当时的处境：桌边还有三个不满十岁的孩子。内页另有 Carrie 钩织的照片，镜中映出持相机的 Lowell。

十周年版由 Sufjan 亲自设计。40 页册子以跨越四代人的旧家庭照拼贴为主，混入死亡、临终、哀恸与 Oregon 主题的绘画，以及他十余年前横越美国西部时拍摄的风景照，另收新随笔。18 支歌词影像由 Rena Johnson 导演、制作，使用原创绘画、档案照片与 Stevens 的 8 毫米胶片；官方还与 Retrospekt 合作推出 Polaroid 600 相机，机身图像由 Stephen Halker 创作（[AKR 发行公告](https://asthmatickitty.com/out-now-sufjan-stevens-carrie-lowell-10th-anniversary-edition/)；[官方十周年档案](https://www.cl.sufjan.com/clanniversary)）。

**色彩与字体**

主题预设为 nocturnal，色彩直接取自封面。对 `assets/cover.jpg` 每 5 像素采样，共 160,000 个像素，以固定随机种子执行 K=5 的 RGB 聚类，得到五个核心色：深炭青 #303537（35.39%）、暗石板青 #455155（23.24%）、灰青 #697371（17.23%）、褪色鼠尾草／暖沙 #A0A18D（15.62%）与标题白 #FEFEFE（8.52%）。mist #D7DAD2 与 wash #F2F3EE 是呼应灰青、纸白的浅色派生表面，承担阅读所需的明暗过渡；封面近六成面积落在深炭青与暗石板青，与夜间独处、失眠和低声独白的听感相合。

字体系统保留 display、editorial、serifCn、body、mono 五个字段，对应 Bodoni Moda、Instrument Serif、Noto Serif SC、Noto Sans SC 与 IBM Plex Mono。

**艺人形象照**

形象照选用 [Wikimedia Commons 的 Sufjan Stevens, April 2016.jpg](https://commons.wikimedia.org/wiki/File:Sufjan_Stevens,_April_2016.jpg)，由 Flohmann 自行拍摄于 2016-04-15 Coachella Valley Music and Arts Festival，原图 4896×3672，按 CC0 1.0 公有领域贡献发布。照片中 Stevens 穿彩色纹样服装，背白色羽翼，举起双手面对麦克风，身前挎着班卓琴。画面记录的是 2016 年音乐节舞台，与 2015 年 Carrie & Lowell 巡演的极简舞台分属不同时期；档案保留拍摄年份与摄影署名，供读者辨认其具体语境。

## 02 艺人背景

- 章节标题：艺人背景

### 艺人背景正文

Sufjan Stevens 于 1975 年 7 月 1 日生于密歇根州底特律，是美国创作歌手与多乐器演奏者。2000 年，他在 Asthmatic Kitty 发行首张专辑《A Sun Came》；2005 年的《Illinois》带来更广泛的知名度。室内编曲、电子、民谣与圣诞歌曲构成他的创作版图，宗教、信仰与美国地理则反复出现（[Wikipedia：Sufjan Stevens](https://en.wikipedia.org/wiki/Sufjan_Stevens)）。

母亲 Carrie 在 Stevens 约一岁时离开家庭，后来与 Lowell Brams 结婚约五年。婚后三个夏天，Stevens 与兄弟姐妹到俄勒冈州 Eugene 与母亲、继父同住，当时约五至八岁。Lowell 在 Eugene 的书店工作，后来与 Stevens 共同创办 Asthmatic Kitty，长期担任厂牌负责人（[Pitchfork 访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)；[Lowell Brams 访谈](https://pitchfork.com/thepitch/980-lowell-brams-discusses-sufjan-stevens-album-about-his-life/)）。这段有限的共同生活，后来成为专辑里反复回望的 Oregon 记忆。

Carrie 于 2012 年 12 月因胃癌去世，Stevens 与家人飞往 ICU 陪伴。公开访谈中，他回顾母亲长期受精神疾病、抑郁与酒精／物质依赖困扰，也强调她在稳定时慈爱、幽默而富有创造力（[Pitchfork 访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)）。这份复杂性构成专辑理解丧亲的重要背景：怀念与愤怒、理解与未解的问题可以同时存在。

### 艺人档案

- 身份：美国创作歌手、多乐器演奏者
- 相关作品：《A Sun Came》（2000）、《Illinois》（2005）、《Seven Swans》、《The Age of Adz》（2010）；本作《Carrie & Lowell》（2015）
- 制作人：Sufjan Stevens、Thomas Bartlett（Doveman；部分资料列为联合制作人）
- 录音：2014 年；主要涉及纽约布鲁克林 DUMBO 的 Asthmatic Kitty 办公室、曼哈顿 Pat Dillett 录音室、波特兰 Flora Recording & Playback、俄克拉何马州诺曼 Black Watch、威斯康星州欧克莱尔 April Base，以及俄勒冈州克拉马斯福尔斯旅馆的 iPhone 录音。

## 03 创作故事

- 章节标题：创作故事
- 制作人：Sufjan Stevens、Thomas Bartlett（Doveman；部分资料列为联合制作人）
- 录音室：纽约布鲁克林 DUMBO 的 Asthmatic Kitty 办公室、曼哈顿 Pat Dillett 录音室、波特兰 Flora Recording & Playback、俄克拉何马州诺曼 Black Watch、威斯康星州欧克莱尔 April Base；另有俄勒冈州克拉马斯福尔斯旅馆的 iPhone 录音。
- 标准版：11 首，约 44 分钟；数字、CD 与十周年版 Disc 1 采用本页曲序，初版黑胶将 Eugene 改置为 B3（全辑第 8 首）。
- 发行日期：2015-03-31（北美）；2015-03-30（英国与欧洲）

### 创作故事正文

母亲于 2012 年 12 月因胃癌去世。Stevens 原以为创作能像以往一样充当疗愈工具，写作与录音却把他推向更深的怀疑与低谷。他在 [Pitchfork 长访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)中说：“This is not my art project; this is my life.”（这不是我的艺术项目，这是我的生活。）这句话把专辑的尺度定在亲历与生存经验上。

2014 年夏天，Stevens 在布鲁克林办公室独自录下大量歌曲草图。Pitchfork 记者探访时听见小空调嗡嗡作响；这层底噪后来直接留在 No Shade in the Shadow of the Cross 的底层，成为狭小、闷热私人空间的标记（[Pitchfork 访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)；[Pitchfork 单曲评论](https://pitchfork.com/reviews/tracks/17333-sufjan-stevens-no-shade-in-the-shadow-of-the-cross/)）。他也在俄勒冈州克拉马斯福尔斯旅馆用 iPhone 录下部分曲目，之后在波特兰、诺曼、欧克莱尔与曼哈顿补录或处理（[Wikipedia：Recording](https://en.wikipedia.org/wiki/Carrie_%26_Lowell)）。

Thomas Bartlett 听完大量素材后接手整合。Stevens 在 Dave Eggers 的 [Guardian 访谈](https://www.theguardian.com/music/2015/apr/26/sufjan-stevens-dave-eggers-carrie-lowell-i-was-recording-songs-means-of-grieving)中回忆，Bartlett 对他说：“These are your songs. This is your record.”（这些是你的歌，这是你的唱片。）Bartlett 在制作中直言不讳地删去多余部分；AKR 的十周年回顾也把这次托付制作权视为 Stevens 少有的放手（引文经 [Wikipedia](https://en.wikipedia.org/wiki/Carrie_%26_Lowell)交叉核对；[AKR 十周年版预购公告](https://asthmatickitty.com/sufjan-stevens-announces-carrie-lowell-10th-anniversary-edition-out-may-30-preorder-live-now/)）。

AKR 在[初版公告](https://asthmatickitty.com/announcing-carrie-lowell-a-new-record-from-sufjan-stevens/)中把专辑称作“44 分钟的死亡、记忆与信仰沉思”，并说每首歌都从脆弱旋律逐渐聚成现代赞美诗。Lowell Brams 起初不知道专辑内容，Stevens 在完成前拿标题与照片取得他的同意；Lowell 后来回忆第一次看现场时自己哭了，也意识到那段破裂婚姻仍为孩子们留下过重要的连接（[Pitchfork 对 Lowell 的访谈](https://pitchfork.com/thepitch/980-lowell-brams-discusses-sufjan-stevens-album-about-his-life/)）。

### 创作时间线

- 1998｜Lowell Brams 与 Stevens 共同创办 Asthmatic Kitty；首张 LP 于 2000 年发行（[Pitchfork 对 Lowell 的访谈](https://pitchfork.com/thepitch/980-lowell-brams-discusses-sufjan-stevens-album-about-his-life/)）。
- 2012-12｜母亲 Carrie 因胃癌去世，家人飞往 ICU 陪伴（[Pitchfork 访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)）。
- 2014｜Stevens 在布鲁克林办公室独录大量素材，后在纽约、波特兰、诺曼、欧克莱尔与俄勒冈旅馆完成录音，Thomas Bartlett 参与整合（[Pitchfork 访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)；[AKR 十周年公告](https://asthmatickitty.com/sufjan-stevens-announces-carrie-lowell-10th-anniversary-edition-out-may-30-preorder-live-now/)）。
- 2015-01-12｜AKR 公布专辑、标准版 11 首、北美与欧洲发行日及首版透明彩胶（[初版公告](https://asthmatickitty.com/announcing-carrie-lowell-a-new-record-from-sufjan-stevens/)）。
- 2015-02 至 03｜No Shade in the Shadow of the Cross、Should Have Known Better 先后作为单曲公开，均获 Pitchfork Best New Track（[单曲一](https://pitchfork.com/reviews/tracks/17333-sufjan-stevens-no-shade-in-the-shadow-of-the-cross/)；[单曲二](https://pitchfork.com/reviews/tracks/17370-sufjan-stevens-should-have-known-better/)）。
- 2015-03-30／31｜标准版发行；Pitchfork 当日发表 9.3 分 Best New Music 评论（[AKR 发行日帖](https://asthmatickitty.com/sufjan-stevens-carrie-and-lowell/)；[Pitchfork 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。
- 2015-11-09｜在南卡罗来纳州 North Charleston Performing Arts Center 举行后来拍成现场专辑的演出（[AKR Live 档案](https://www.cl.sufjan.com/cllive)）。
- 2017-04-28｜Carrie & Lowell Live 以电影与专辑形式发行（[AKR Live 档案](https://www.cl.sufjan.com/cllive)）。
- 2017-11-24｜The Greatest Gift 外编、小样与混音合集发行（[AKR 档案](https://www.cl.sufjan.com/greatestgift)）。
- 2025-05-30｜十周年纪念版发行；AKR 同时确认专辑获 RIAA 金唱片认证、Fourth of July 获白金单曲认证（[AKR 发行公告](https://asthmatickitty.com/out-now-sufjan-stevens-carrie-lowell-10th-anniversary-edition/)）。

## 04 音乐风格、表现内容、情感与价值观

- 章节标题：音乐风格、表现内容、情感与价值观
- 风格词条：indie folk｜lo-fi

### 声音

在 2010 年电子化、结构繁复的 The Age of Adz 之后，Carrie & Lowell 回到接近 Seven Swans 的稀疏民谣。多数曲目由原声吉他或钢琴领衔，辅以风琴、合成器铺底、踏板钢弦、点击式打击、轻打击、多层和声与无词吟唱；鼓组和大编制退到边缘（[Pitchfork 访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)；[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

Stevens 的人声多为近耳语、气声与假声，自己叠录的和声常像从隔壁房间或记忆深处飘来；No Shade in the Shadow of the Cross 中一句赤裸的嘶喊打破低声表面。低分辨率家庭录音质感、房间底噪、教堂式混响与合唱微光并存，[NPR](https://www.npr.org/2015/03/22/393575866/first-listen-sufjan-stevens-carrie-lowell)因此把它称为“一张关于沉默的概念专辑”。

评论对这张专辑的听感描述集中在 stripped-back、sparse folk、室内民谣质感与少量环境电子纹理；这些说法属于针对具体声响的主观概括，与上方可命名的风格词条分开。

### 内容

专辑的核心叙事围绕母亲 Carrie 的死亡、与 Lowell 及 Oregon 夏日有关的童年记忆，以及缺席如何变成持续在场。Death with Dignity 把沉默写成可以听见、却让人害怕靠近的“灵”；Should Have Known Better 从被母亲留在录像带店的记忆写到新生侄女带来的亮光；Eugene、Carrie & Lowell 以 Eugene、Cottage Grove、Spencer's Butte、Lost Blue Bucket Mine 等地名钉住几个最稳定的夏天，也承认那里的家庭生活早已破碎（[Pitchfork 访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)；[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

另一条线索穿过血缘、疾病与信仰。Drawn to the Blood 借血液、独翼鸽子、以利亚与参孙—大利拉的故事追问苦难来源；Fourth of July 在临终床边以一连串昵称拥抱母亲，又重复人人终将死亡的事实；The Only Thing 写幸存者的自毁冲动如何被对逝者的责任拉回。John My Beloved 把宗教呼告与爱欲语言叠在一起，No Shade in the Shadow of the Cross 让祈祷跌入得不到安慰的低谷，Blue Bucket of Gold 则以漫长无词尾奏放开执念。专辑也持续追问艺术能否替代一个具体的人：Eugene 直接问唱歌给再也听不见的人有何意义，末曲把回答交给仍在回响的声音（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[Pitchfork 2025 重评](https://pitchfork.com/reviews/albums/sufjan-stevens-carrie-and-lowell-10th-anniversary-edition/)；[Pitchfork 访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)）。

### 情感

专辑从 Death with Dignity 的无法开口出发，经童年记忆、情欲、疾病、自毁想象与信仰挣扎，抵达 Fourth of July 中“所有人都会死”的共同事实。温柔旋律包裹创伤、羞耻、愤怒与疲惫；The Only Thing 承认爱与悲伤仍把说话者拉回人间，同名曲与 John My Beloved 把神圣之爱与世俗之爱放进同一称呼，No Shade in the Shadow of the Cross 下探至谷底，Blue Bucket of Gold 用漫长尾奏慢慢释放（[Rolling Stone](https://www.rollingstone.com/music/music-album-reviews/carrie-lowell-113010/)；[Pitchfork 2025 重评](https://pitchfork.com/reviews/albums/sufjan-stevens-carrie-and-lowell-10th-anniversary-edition/)）。

这些情绪很少停在单一色调。近耳语的温柔、童真回忆、成人的失望、临终的赤裸与合成器尾奏的升华相互交替，使哀悼呈现为反复而迂回的过程。

### 价值观

专辑的伦理立场接近“不责怪”。Stevens 多次说母亲已经尽力，爱可以在缺少相互理解时继续存在；他也承认自己一度把自我伤害当作亲近母亲的方式，后来才意识到不必被她的痛苦囚禁（[Pitchfork 访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)）。信仰在这里容纳怀疑、愤怒、身体欲望与得不到回应的呼喊，同时保留祈祷的动作；希望则落在继续生活、继续感受、继续为别人留出连接的空间。

## 05 曲目

- 曲目子标题：歌词文学鉴赏
- 曲目子标题英文：Lyrics as literature
- 曲目字段名：元素｜表达｜文学｜衔接

### 01 / Death with Dignity

**元素**
清澈的拨弦吉他动机循环如水，耳语主唱贴近前景；合成器与踏板钢弦在中后段轻轻抬高，无词和声与尾段合唱把房间撑出一层微光，随后淡出（[Pitchfork 访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)；[NPR](https://www.npr.org/2015/03/22/393575866/first-listen-sufjan-stevens-carrie-lowell)；[Pitchfork Live 对照](https://pitchfork.com/reviews/albums/23249-carrie-lowell-live/)）。

**表达**
标题借用了临终自主议题的术语，歌词把丧亲后的失语写成一种需要侧耳倾听的沉默。说话者从不知从哪里开始，走到对母亲说出原谅；祝福与允许离开同时存在，因为每一条路都通向终点（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[歌词页](https://www.azlyrics.com/lyrics/sufjanstevens/deathwithdignity.html)）。

**文学**
开篇以呼告与拟人把沉默变成第二人称：“Spirit of my silence I can hear you, but I’m afraid to be near you.”（沉默之灵，我能听见你，却害怕靠近你。）“听见”与“害怕靠近”的张力，把整首歌推成一次隔着灵界的通话（[AZLyrics：Death with Dignity](https://www.azlyrics.com/lyrics/sufjanstevens/deathwithdignity.html)）。

**衔接** 01 → 02
两首的起句都以“不知如何开始／本应知道”的自我追问打开，也共享室内原声与合成器微光。Death with Dignity 在无力与祝福中散成和声，Should Have Known Better 接住余温，把视线转向被遗弃的童年记忆。

### 02 / Should Have Known Better

**元素**
前半由原声吉他、轻打击与压低的耳语铺出暗幕；中段 Thomas Bartlett 的钢琴和一条被评论者形容为“cheap／chintzy”（廉价、俗气）的键盘旋律进入，轻拍节奏、叠唱与 Laura Veirs 的和声把色调转暖（[Pitchfork 单曲评论](https://pitchfork.com/reviews/tracks/17370-sufjan-stevens-should-have-known-better/)；[Wikipedia：Personnel](https://en.wikipedia.org/wiki/Carrie_%26_Lowell)；[Pitchfork Live 的录音对照](https://pitchfork.com/reviews/albums/23249-carrie-lowell-live/)）。

**表达**
Stevens 回忆约三四岁时被母亲留在录像带店；母亲离去、父亲酗酒与自己的成瘾和麻木在歌中彼此缠绕。视角转向哥哥刚出生的女儿，他在下一代脸上再次看见母亲，悲痛第一次被真实的光亮点燃（[Pitchfork 单曲评论](https://pitchfork.com/reviews/tracks/17370-sufjan-stevens-should-have-known-better/)；[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

**文学**
全曲以“black shroud”（黑色帷幕）与“illumination”（照亮）构成由暗向明的扩展隐喻，结尾把婴儿之美直接写成光：“The beauty that she brings, illumination.”（她带来的美，就是光。）反复出现的“I should have known better”（我本该更明白）也由自责转为承认“Nothing can be changed”（什么也无法改变）的清醒（[AZLyrics：Should Have Known Better](https://www.azlyrics.com/lyrics/sufjanstevens/shouldhaveknownbetter.html)；[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

**衔接** 02 → 03
键盘与和声把专辑第一次托到温暖处，All of Me Wants All of You 随即转入成人欲望、占有与失望；Oregon 的风与 Spencer's Butte 又把两首的成长地点连成同一条记忆线。

### 03 / All of Me Wants All of You

**元素**
克制的原声与键盘织体铺在朦胧合成器上，标题句由多层人声叠唱、回声般反复；现场版本进一步拉长合成器独奏（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[Pitchfork Live](https://pitchfork.com/reviews/albums/23249-carrie-lowell-live/)）。

**表达**
歌中的亲密关系充满错位：对方查看手机，身体靠近而精神抽离；说话者在 Spencer's Butte 追逐一道空轮廓。绝对化的欲望宣言与“看轻你”的反转相邻，爱无法保证相互理解或尊重（[歌词页](https://www.azlyrics.com/lyrics/sufjanstevens/allofmewantsallofyou.html)）。

**文学**
副歌沿用同一句式，翻动谓语后便从迷恋落到幻灭：“All of me wants all of you”／“Now all of me thinks less of you.”（我全部的心想要全部的你／如今我全部的心都看轻了你。）“Poseidon”典故又给眼前人添上一层不可捉摸的海神阴影（[AZLyrics：All of Me Wants All of You](https://www.azlyrics.com/lyrics/sufjanstevens/allofmewantsallofyou.html)）。

**衔接** 03 → 04
All of Me Wants All of You 把情欲推到“全部”的强度，Drawn to the Blood 随即潜入更古老的血液、牺牲与血脉意象；Oregon 的具体地标退为神话与圣经的暗色水域，私人关系接入更长的家族创伤。

### 04 / Drawn to the Blood

**元素**
低速、稀疏的配器把空间留给反复升起的问句，低声部与和声在底部缓慢转动；全曲避开炫技式高潮，听感接近一段压低的忏悔或诊断（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

**表达**
血液在此同时指向疾病、亲缘、献祭与无法抗拒的吸引。歌里依次浮现独翼鸽子、以利亚与参孙故事中的大利拉，追问苦难究竟从哪里来；贯穿全曲的追问使哀伤成为一桩始终无法结案的质询（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

**文学**
密集的圣经与身体意象把“血”写成理性无法解释的宿命，连续疑问构成首语重复：“How did this happen?”（这怎么会发生？）短问句一再返回，仿佛病人与信徒轮流发问，而答案始终缺席（[AZLyrics：Drawn to the Blood](https://www.azlyrics.com/lyrics/sufjanstevens/drawntotheblood.html)）。

**衔接** 04 → 05
“这怎么会发生”的抽象追问，在 Eugene 里落成具体的面孔与气味：柠檬酸奶、掉在地上的烟灰缸与游泳教练。血脉和疾病的质询由此转向一个曾被真实照亮的夏日，质问变成对童年的招魂。

### 05 / Eugene

**元素**
轻拨的原声吉他与柔和键盘托出全辑最透亮的旋律之一，配器短促、留白宽阔；从怀旧记忆切到病床时，声音仍保持室内般的亲近尺度（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[Pitchfork 访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)）。

**表达**
童年舔过的柠檬酸奶、扯住母亲衣角、游泳教练把他叫作“Subaru”，这些细节与病房仪器、母亲病床并置。说话者承认最好的时光已经过去，如今借酒逃避，却仍说出只想靠近她（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[歌词页](https://www.azlyrics.com/lyrics/sufjanstevens/eugene.html)）。

**文学**
前段用高度具体的感官细节抵抗遗忘，“hysterical light from Eugene”（Eugene 那近乎癫狂的光）让一束光带上失控的情绪；结尾忽然转成修辞问句：“What’s the point of singing songs / If they’ll never even hear you?”（若他们再也听不见，唱歌又有什么意义？）问题悬在空中，继续唱的行为本身已经成为回答（[AZLyrics：Eugene](https://www.azlyrics.com/lyrics/sufjanstevens/eugene.html)；[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

**衔接** 05 → 06
Eugene 末尾的“他们再也听不见”直接引出 Fourth of July 的临终场景；前者在记忆里追着母亲跑，后者坐在病床边，把无法唤回的人抱进一连串昵称与反复的死亡真言。

### 06 / Fourth of July

**元素**
原声吉他、风琴与渐层和声织出近乎摇篮曲的表面；原版尾奏逐渐退去，Stevens 几乎独自重复末句，现场版本则以鼓与全场大合唱把这句 mantra 不断推高（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[Pitchfork Live](https://pitchfork.com/reviews/albums/23249-carrie-lowell-live/)）。

**表达**
歌是一段与临终母亲的对话。他问能否把她从死亡中唤醒，也问自己怎样才能把她的生命真正活完；Tillamook 大火、医院询问是否火化遗体等现实细节，与 July Fourth 的烟火、飞鸟和光的比喻交错。爱意推到极盛，死亡事实也清晰在场（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[歌词页](https://www.azlyrics.com/lyrics/sufjanstevens/fourthofjuly.html)）。

**文学**
一连串亲昵称呼把小鸟、萤火虫、鸽子和“天空之星”赠给母亲，形成密密的呼语网络；所有修辞最终收束为最朴素的一句：“We’re all gonna die.”（我们都会死。）重复既是恐惧的锚点，也把死亡说成所有人共享的平等事实（[AZLyrics：Fourth of July](https://www.azlyrics.com/lyrics/sufjanstevens/fourthofjuly.html)；[NPR](https://www.npr.org/2015/03/22/393575866/first-listen-sufjan-stevens-carrie-lowell)）。

**衔接** 06 → 07
死亡格言淡出后，The Only Thing 立刻呈现幸存者的反扑：把他从驾车冲下峡谷与割伤手臂的冲动中拦下的，正是已经离开的母亲。前首承受“你死了”，后首面对“我还活着，却不知为何”。

### 07 / The Only Thing

**元素**
较密的键盘与合成器脉冲、点击式打击一路推动，叠唱与和声在副歌抬升；歌词排比与音轨循环相互咬合，使念头像停不下来的回旋（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[歌词页](https://www.azlyrics.com/lyrics/sufjanstevens/theonlything.html)）。

**表达**
开篇罗列车祸、自伤等侵入性的自毁想象，也写出“我是否在意自己活下来”的麻木。转折来自对逝者的责任：把母亲从悲伤中救出的愿望，成为他继续活下去的唯一理由；目之所及、心之所感，最后都回到她身上（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[歌词页](https://www.azlyrics.com/lyrics/sufjanstevens/theonlything.html)）。

**文学**
以“The only thing…”（唯一的事……）反复起句，随后转入“Should I…”（我是否该……）的连祷；“Signs and wonders”（神迹奇事）把珀耳修斯、美杜莎、飞马、但以理与海狮洞并置成一部个人启示录。末句“Everything I see returns to you somehow.”（我所见的一切都以某种方式回到你那里。）把悼念写成无法关闭的感知回路（[AZLyrics：The Only Thing](https://www.azlyrics.com/lyrics/sufjanstevens/theonlything.html)；[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

**衔接** 07 → 08
The Only Thing 不断说“万物回到你”，同名曲把“你”拆成 Carrie 与 Lowell 两个名字，以及一叠家庭、地点与病院碎片；私人执念由此变成一张被踩碎又重新拼贴的家族相册。

### 08 / Carrie & Lowell

**元素**
细碎如雨点的打击乐（NPR 所称的“pitter-patter percussion”）、低沉合成器、空间化人声与短暂变形的合唱叠在一起，形成全辑最拼贴、最不安稳的声场（[NPR](https://www.npr.org/2015/03/22/393575866/first-listen-sufjan-stevens-carrie-lowell)；[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

**表达**
歌名直呼母亲与继父。Pear 树下、木廊桥、Cottage Grove 与 Oregon 的光景，和“Dido's lament”“Erebus”“Thorazine”等古典、神话及病院词汇交错；约五年的婚姻被压成洪水之后短暂冒出的希望，温暖回忆同时带着药物、牢笼与“像死马”的疲惫（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[歌词页](https://www.azlyrics.com/lyrics/sufjanstevens/carrielowell.html)）。

**文学**
整首采用联想蒙太奇与典故拼贴：古典史诗里的 Dido、冥界 Erebus 被拉进真实的家庭破裂与精神医疗场景。呼唤“Carrie, come home.”（Carrie，回家吧。）简短而无法实现，使“回家”成为全曲最痛的祈使句（[AZLyrics：Carrie & Lowell](https://www.azlyrics.com/lyrics/sufjanstevens/carrielowell.html)；[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

**衔接** 08 → 09
标题曲用破碎名词堆出母亲与继父，John My Beloved 改用完整、虔敬的第二人称独白；神秘的“Beloved of John”承接对母亲的呼唤，也把亲情、爱欲与信仰放进同一个称呼。

### 09 / John My Beloved

**元素**
钢琴、原声拨弦与柔和合成器铺出一处缓慢的祈祷空间，主唱保持近耳语，自己叠录的和声在副歌逐渐加厚；后段更明亮的暖色托住“Jesus I need you”（耶稣，我需要你）的求告（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[歌词页](https://www.azlyrics.com/lyrics/sufjanstevens/johnmybeloved.html)）。

**表达**
说话者在酒吧、薯条、蓝眼睛与神圣呼告之间切换，把爱人的脸读成诗、化石与不可解的经文。他承认自己的心孤独而贪求，也承认这份爱大到世界与头脑都容纳不下；“Beloved of John”、Icarus 与耶稣让亲密关系同时带上门徒、飞向太阳与祈祷的影子（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[歌词页](https://www.azlyrics.com/lyrics/sufjanstevens/johnmybeloved.html)）。

**文学**
核心修辞是夸张与容器悖论：“I love you more than the world can contain / In its lonely and ramshackle head.”（我爱你，超过这世界在其孤独而摇摇欲坠的头颅里所能容纳的限度。）世界大到装得下万物，却被写成盛不下这份爱；人的头颅只是一间破屋，同时承担无限欲望与必死肉身（[AZLyrics：John My Beloved](https://www.azlyrics.com/lyrics/sufjanstevens/johnmybeloved.html)；[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

**衔接** 09 → 10
John My Beloved 最后喊出“Jesus I need you, be near me”（耶稣，我需要你，请靠近我），No Shade in the Shadow of the Cross 接着把十字架、The Dalles 山谷与血迹放到前景；前者仍盼望“Beloved”回应，后者发现十字架的影子下没有遮荫，祈祷跌入最赤裸的崩塌。

### 10 / No Shade in the Shadow of the Cross

**元素**
整首几乎只剩指弹原声吉他、耳语与假声，以及一层高频底噪。Pitchfork 确认那层白噪来自 Stevens 公寓里开到最大的空调风扇；中后段人声越唱越直，爆出全辑最不加修饰的溃败（[Pitchfork 单曲评论](https://pitchfork.com/reviews/tracks/17333-sufjan-stevens-no-shade-in-the-shadow-of-the-cross/)；[Pitchfork 访谈](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)）。

**表达**
首支单曲把丧亲后的复发、追逐麻醉般的沉溺与宗教幻灭放进同一具身体：在 The Dalles 的山谷迷失，自称吸血鬼与刺客，对十字架上的死亡发出呼求，却得不到安慰。Pitchfork 把其中的直白自白视为全辑最诚实、最赤身裸体的瞬间（[Pitchfork 单曲评论](https://pitchfork.com/reviews/tracks/17333-sufjan-stevens-no-shade-in-the-shadow-of-the-cross/)；[歌词页](https://www.azlyrics.com/lyrics/sufjanstevens/noshadeintheshadowofthecross.html)）。

**文学**
标题改写《诗篇》的“死荫幽谷”，并把 Oregon 地名 The Dalles 嵌进“valley”的声音里形成双关；十字架本是庇护的象征，歌里只剩一句：“There’s no shade in the shadow of the cross.”（十字架的影子里没有阴凉。）阴影无法遮荫，恩典的符号变成曝晒的荒原（[AZLyrics：No Shade in the Shadow of the Cross](https://www.azlyrics.com/lyrics/sufjanstevens/noshadeintheshadowofthecross.html)；[Pitchfork 单曲评论](https://pitchfork.com/reviews/tracks/17333-sufjan-stevens-no-shade-in-the-shadow-of-the-cross/)）。

**衔接** 10 → 11
No Shade in the Shadow of the Cross 把信仰、爱和自我剥到只剩一把吉他；Blue Bucket of Gold 保留极简骨架，却用反复的“蓝色金桶”谜语与逐渐展开的合成器尾奏，让专辑从谷底慢慢呼出一口气。两首都在寻找无法兑现的宝藏，收束曲终于允许无词的声音承担告别。

### 11 / Blue Bucket of Gold

**元素**
轻声重复的“My blue bucket of gold”与简洁的拨弦、键盘起步，中后段合成器、叠唱与和声不断铺开，形成全辑最长的器乐与无词尾奏；现场版本把这段延伸成约 18 分钟的即兴高潮（[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)；[Pitchfork Live](https://pitchfork.com/reviews/albums/23249-carrie-lowell-live/)）。

**表达**
说话者向一个称作“Friend”的对象请求回应：举起右手，承诺需要我；或者举起红旗，拒绝我。他不断回到“My blue bucket of gold”，在神话、寓言与闪电般的启示里寻找值得赞美的事物。尾奏把控制权交给声音，让执念在重复中耗尽、升华（[歌词页](https://www.azlyrics.com/lyrics/sufjanstevens/bluebucketofgold.html)；[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

**文学**
标题借用 Oregon 传说中永远找不到的 Lost Blue Bucket Mine，以“蓝色金桶”这一不可能的色彩组合，把珍宝、信念与不可得的爱压进同一意象；紧接着的一句“Friend, why don’t you love me?”（朋友，你为什么不爱我？）又让寓言直直落回人的请求（[AZLyrics：Blue Bucket of Gold](https://www.azlyrics.com/lyrics/sufjanstevens/bluebucketofgold.html)；[Pitchfork 2015 评论](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)）。

**衔接** 11 → 结束
开篇 Death with Dignity 向沉默之灵发问，终曲把回应交回黑夜般的合成器与和声；从无法开口、追问、崩溃到无词长尾，专辑最终停在仍在寻找、仍愿意说出“just when I want you in my life”（恰恰在我想要你进入生命的时候）的余震里。尾奏散尽，回到一小片安静，全辑由此结束。

## 06 乐评

### Pitchfork（2015）｜9.3/10

- 标签：Best New Music
- 英文评语：Sufjan Stevens’ new album, Carrie & Lowell, is his best.
- 中文翻译：Sufjan Stevens 的新专辑《Carrie & Lowell》是他最好的一张。
- 评语：评论认为它回到《Seven Swans》式的稀疏民谣，又多了十年磨练；原声与电子在耳语、和声、点击式打击和快速拨弦中融合，制作“minimal but fathomless”（极简，却深不可测）。这篇评论为专辑定调，指出克制编制里的深不可测层次。
- 作者、年份：Brandon Stosuy · 2015
- 链接：[评论原文](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)

### Rolling Stone｜4/5

- 标签：Album review
- 英文评语：Stevens strips his sound far enough to reveal his deepest anguish.
- 中文翻译：Stevens 把声音剥得足够彻底，露出最深处的痛苦。
- 评语：作者把他放回令人心碎的民谣根源，并将这些美丽哀歌与 Nick Drake、Elliott Smith 的传统相连。评论肯定专辑以减法换来情感的直达与可听性。
- 作者、年份：Jillian Mapes · 2015
- 链接：[评论原文](https://www.rollingstone.com/music/music-album-reviews/carrie-lowell-113010/)

### NPR｜First Listen

- 标签：评分制不适用（First Listen 先听评论）
- 英文评语：a concept album about silence
- 中文翻译：一张关于沉默的概念专辑
- 评语：评论认为作品需要安静注意；《Fourth of July》的昵称与死亡句是全辑悲伤顶点，《Death with Dignity》的尾端合唱、同名曲的细碎打击与《No Shade in the Shadow of the Cross》的声部层次则显出极简中的巧思。这篇评论抓住“沉默”这一听觉条件，也指出低声表面下的编曲细节。
- 作者、年份：Stephen Thompson · 2015
- 链接：[评论原文](https://www.npr.org/2015/03/22/393575866/first-listen-sufjan-stevens-carrie-lowell)

### The Guardian｜5/5

- 标签：Album review
- 英文评语：a delight in every way, and an album of the year
- 中文翻译：在各方面都令人愉悦，也是年度专辑
- 评语：文章标题提供英国媒体最鲜明的满分支持，与 Pitchfork、Rolling Stone 的判断相互印证。评分与标题经 [Wikipedia 评分表](https://en.wikipedia.org/wiki/Carrie_%26_Lowell)核对，原文入口保留在下。
- 作者、年份：Michael Hann · 2015
- 链接：[评论原文](https://www.theguardian.com/music/2015/mar/26/sufjan-stevens-carrie-and-lowell-review)

### Exclaim!｜未统一数值制

- 标签：Album review
- 英文评语：a quietly triumphant return for Stevens
- 中文翻译：一次安静而凯旋的回归
- 评语：评论认为胜利由细小而优雅的瞬间宣告，不靠盛大的烟火，补充了另一种评价尺度：专辑的力量来自低音量里的完成度。原站直连受限，短评经 [Wikipedia](https://en.wikipedia.org/wiki/Carrie_%26_Lowell)转引，原文入口保留下方。
- 作者、年份：Stephen Carlick · 2015
- 链接：[原文入口](http://exclaim.ca/Music/article/sufjan_stevens-carrie_lowell)

### Pitchfork（十周年重评）｜10/10

- 标签：Best New Reissue
- 英文评语：the bleakest kind of prayer / gorgeous
- 中文翻译：最阴郁的一种祈祷／华美
- 评语：评论把原版称为“the bleakest kind of prayer”，并称十周年册子“gorgeous”。作者结合丧女后的真实聆听经验重听，认为专辑在亲密、形式与普世哀悼之间达到罕见完成度；Pitchfork 的评分由 2015 年的 9.3 来到此次的 10。
- 作者、年份：Jayson Greene · 2025
- 链接：[评论原文](https://pitchfork.com/reviews/albums/sufjan-stevens-carrie-and-lowell-10th-anniversary-edition/)

### 综合判断

《Carrie & Lowell》在 2015 年发行后成为当年评价最集中的唱片之一。评论的注意力主要落在三处：编曲退回到原声吉他与钢琴的克制尺度，近耳语人声仍保留微妙的叠录层次，私人哀悼被写成可共享的聆听经验。2025 年十周年版重评给出 10/10，这张唱片的长尾生命力来自形式完成度与情感开放性的叠合。

**聚合分数与其他媒体。** Metacritic 为 90/100，基于 40 篇评论；Album of the Year 为 91/100，综合 47 位评论人；AnyDecentMusic? 为 8.8/10，基于 43 篇评论。聚合原页在本机受访问限制，数字经 [Wikipedia：Carrie & Lowell](https://en.wikipedia.org/wiki/Carrie_%26_Lowell)及其引注核对，[Metacritic](https://www.metacritic.com/music/carrie-lowell/sufjan-stevens)、[Album of the Year](https://www.albumoftheyear.org/album/26035-sufjan-stevens-carrie-lowell.php)、[AnyDecentMusic?](http://www.anydecentmusic.com/review/7085/Sufjan-Stevens-Carrie--Lowell.aspx)保留原始入口。

其他评分保持原口径：AllMusic 5/5（Mark Deming）、The Daily Telegraph 5/5、The A.V. Club A、Entertainment Weekly A−、NME 9/10、Spin 8/10（James Grebey，2015-04-01）、The Independent 4/5。上述星级、等级与评分由 [Wikipedia 评分表](https://en.wikipedia.org/wiki/Carrie_%26_Lowell)汇总；[AllMusic](https://www.allmusic.com/album/carrie-lowell-mw0002817411)与 [Spin](http://www.spin.com/2015/04/sufjan-stevens-carrie-and-lowell-review/)原文入口一并列出。

**榜单与传播侧证。** Pitchfork 2015 年度 50 佳第 6、2010 年代 200 佳第 17；The Guardian 2015 年度 50 佳第 2，并于 2019 年列入“21 世纪百佳”第 37；The A.V. Club 2010 年代 50 佳第 15。美国首周以 53,000 等效专辑单位空降 Billboard 200 第 10，其中纯销量 51,000；英国专辑榜最高第 6。2025-05-30，AKR 宣布专辑获 RIAA 金唱片认证，Fourth of July 获白金单曲认证（[Wikipedia：Accolades and charts](https://en.wikipedia.org/wiki/Carrie_%26_Lowell)；[AKR 发行公告](https://asthmatickitty.com/out-now-sufjan-stevens-carrie-lowell-10th-anniversary-edition/)）。

把首轮评论、十年重评与传播数据放在一起，这张专辑的特别之处清楚可见：极简编曲与私人哀悼同时抵达了评论共识与广泛听众，使一张低声的唱片获得了少见的长尾生命。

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

> 核查与访问日期：2026-12-17。原始页面受 Cloudflare 或连接限制时，评分、标题与短引已按正文说明经 Wikipedia 核对。

**官方与制作**

- [Asthmatic Kitty：Carrie & Lowell 原始作品档案](https://www.cl.sufjan.com/cloriginal)
- [Asthmatic Kitty：Announcing Carrie & Lowell, a new record from Sufjan Stevens](https://asthmatickitty.com/announcing-carrie-lowell-a-new-record-from-sufjan-stevens/)
- [Asthmatic Kitty：Out Now — Carrie & Lowell 10th Anniversary Edition](https://asthmatickitty.com/out-now-sufjan-stevens-carrie-lowell-10th-anniversary-edition/)
- [Asthmatic Kitty：Carrie & Lowell 10th Anniversary Edition 预购公告](https://asthmatickitty.com/sufjan-stevens-announces-carrie-lowell-10th-anniversary-edition-out-may-30-preorder-live-now/)
- [Asthmatic Kitty Store：Carrie & Lowell 原版 LP](https://store.asthmatickitty.com/products/sufjan-stevens-carrie-lowell)
- [Carrie & Lowell Archive：Live](https://www.cl.sufjan.com/cllive)、[The Greatest Gift](https://www.cl.sufjan.com/greatestgift)、[Exploding Whale](https://www.cl.sufjan.com/explodingwhale)、[Blue Bucket of Gold (Remix)](https://www.cl.sufjan.com/bluebucketremix)、[Fourth of July](https://www.cl.sufjan.com/fourthofjuly)
- [Asthmatic Kitty：Sufjan’s Greatest Gift Out in November](https://asthmatickitty.com/sufjans-greatest-gift-out-in-november/)
- [MusicBrainz：Carrie & Lowell 标准 CD／数字版](https://musicbrainz.org/release/a3a5335f-3739-42e9-b755-6f944a5f427a)、[初版黑胶](https://musicbrainz.org/release/395152c9-1ba2-4c44-80ab-5d1488818344)
- [Apple Music：Carrie & Lowell 原版](https://music.apple.com/us/album/carrie-lowell/955572616)、[十周年版](https://music.apple.com/us/album/carrie-lowell-10th-anniversary-edition/1794841863)

**采访、艺人与视觉**

- [Pitchfork：True Myth: A Conversation With Sufjan Stevens](https://pitchfork.com/features/interview/9595-true-myth-a-conversation-with-sufjan-stevens/)
- [Pitchfork：Lowell Brams Discusses Sufjan Stevens’ Album About His Life](https://pitchfork.com/thepitch/980-lowell-brams-discusses-sufjan-stevens-album-about-his-life/)
- [The Guardian：Sufjan Stevens talks to Dave Eggers](https://www.theguardian.com/music/2015/apr/26/sufjan-stevens-dave-eggers-carrie-lowell-i-was-recording-songs-means-of-grieving)
- [Wikipedia：Sufjan Stevens](https://en.wikipedia.org/wiki/Sufjan_Stevens)、[Carrie & Lowell](https://en.wikipedia.org/wiki/Carrie_%26_Lowell)
- [Wikimedia Commons：Sufjan Stevens, April 2016.jpg](https://commons.wikimedia.org/wiki/File:Sufjan_Stevens,_April_2016.jpg)
- [Carrie & Lowell Archive：完整原始宝丽来图](https://images.squarespace-cdn.com/content/v1/679d0d750f6c3f276629fa32/704f3fa6-53ee-485c-aa00-13784830cf98/FullPolaroidHiRes.jpg)

**评论与评分**

- [Pitchfork：Carrie & Lowell（2015）](https://pitchfork.com/reviews/albums/20218-carrie-lowell/)
- [Rolling Stone：Carrie & Lowell（2015）](https://www.rollingstone.com/music/music-album-reviews/carrie-lowell-113010/)
- [NPR：First Listen — Sufjan Stevens, Carrie & Lowell（2015）](https://www.npr.org/2015/03/22/393575866/first-listen-sufjan-stevens-carrie-lowell)
- [The Guardian：Carrie & Lowell review（2015）](https://www.theguardian.com/music/2015/mar/26/sufjan-stevens-carrie-and-lowell-review)
- [Exclaim!：Sufjan Stevens — Carrie & Lowell（2015）](http://exclaim.ca/Music/article/sufjan_stevens-carrie_lowell)
- [Pitchfork：Carrie & Lowell（10th Anniversary Edition，2025）](https://pitchfork.com/reviews/albums/sufjan-stevens-carrie-and-lowell-10th-anniversary-edition/)
- [Pitchfork：Carrie & Lowell Live（2017）](https://pitchfork.com/reviews/albums/23249-carrie-lowell-live/)
- [Pitchfork：“Should Have Known Better” Track Review（2015）](https://pitchfork.com/reviews/tracks/17370-sufjan-stevens-should-have-known-better/)
- [Pitchfork：“No Shade in the Shadow of the Cross” Track Review（2015）](https://pitchfork.com/reviews/tracks/17333-sufjan-stevens-no-shade-in-the-shadow-of-the-cross/)
- [Metacritic：Carrie & Lowell](https://www.metacritic.com/music/carrie-lowell/sufjan-stevens)、[Album of the Year：Carrie & Lowell](https://www.albumoftheyear.org/album/26035-sufjan-stevens-carrie-lowell.php)、[AnyDecentMusic?：Carrie & Lowell](http://www.anydecentmusic.com/review/7085/Sufjan-Stevens-Carrie--Lowell.aspx)
- [AllMusic：Carrie & Lowell](https://www.allmusic.com/album/carrie-lowell-mw0002817411)、[Spin：Carrie & Lowell（2015）](http://www.spin.com/2015/04/sufjan-stevens-carrie-and-lowell-review/)

**歌词核对**

> 歌词页为非官方资料，仅用于核对一句以内短摘与意象位置；文学分析属于本档案的编辑判断。

- [AZLyrics：Sufjan Stevens 歌词索引](https://www.azlyrics.com/s/sufjanstevens.html)
- [Death with Dignity](https://www.azlyrics.com/lyrics/sufjanstevens/deathwithdignity.html)、[Should Have Known Better](https://www.azlyrics.com/lyrics/sufjanstevens/shouldhaveknownbetter.html)、[All of Me Wants All of You](https://www.azlyrics.com/lyrics/sufjanstevens/allofmewantsallofyou.html)、[Drawn to the Blood](https://www.azlyrics.com/lyrics/sufjanstevens/drawntotheblood.html)
- [Eugene](https://www.azlyrics.com/lyrics/sufjanstevens/eugene.html)、[Fourth of July](https://www.azlyrics.com/lyrics/sufjanstevens/fourthofjuly.html)、[The Only Thing](https://www.azlyrics.com/lyrics/sufjanstevens/theonlything.html)、[Carrie & Lowell](https://www.azlyrics.com/lyrics/sufjanstevens/carrielowell.html)
- [John My Beloved](https://www.azlyrics.com/lyrics/sufjanstevens/johnmybeloved.html)、[No Shade in the Shadow of the Cross](https://www.azlyrics.com/lyrics/sufjanstevens/noshadeintheshadowofthecross.html)、[Blue Bucket of Gold](https://www.azlyrics.com/lyrics/sufjanstevens/bluebucketofgold.html)
