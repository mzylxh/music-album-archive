const TRACKS = [
  {
    "number": "01",
    "title": "早朝、郵便受け",
    "music": "器乐：短曲\n曲长：1:05",
    "meaning": "以清晨打开信箱的动作命名，把日常里最轻的一次查看变成专辑的起点。开篇用收信与拆信的期待建立听觉入口，让听众和小说读者从同一个动作出发。",
    "literature": "器乐曲，无歌词。",
    "transitionLabel": "01 → 结束",
    "transition": "位于叙事最前端，先把“收信”设为听觉与阅读的共同起点。"
  },
  {
    "number": "02",
    "title": "雲になる",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n钢琴：平畑徹也\n小号：寺久保伶矢",
    "meaning": "短句反复祈求“成为云”，从入道云、海月与夕烧的仰望中抽离肉身，带着高烧梦境的漂浮感。最终采用发烧时在家录下的试唱，鼻音与不稳的气声被完整留下，使脆弱的呼吸成为云朵透明的质地。",
    "literature": "“If only I could become a cloud.”／“愿我能化作一朵云。”",
    "transitionLabel": "02 → 结束",
    "transition": "承接开篇拆信后的进入感，以“云—雨—海”的循环启动全专的天气与变形母题。"
  },
  {
    "number": "03",
    "title": "花も騒めく",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓、打击乐：Masack\n钢琴：平畑徹也\n和声：n-buna",
    "meaning": "正午的风、花、白袖、海与两张面孔在盛夏光线下交叠，歌声跟着“与要好女孩牵手跑过海边花径”的记忆画面展开。D 段略抢拍，让明快的行进多了一点身体先于节拍的冲劲。",
    "literature": "“The wind passes through—you and me.”／“风穿行而过，你与我。”",
    "transitionLabel": "03 → 结束",
    "transition": "把上一曲的湿冷高烧感推向盛放的夏日，明快色彩为《魔性》的炽红转折蓄力。"
  },
  {
    "number": "04",
    "title": "魔性",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓、打击乐：Masack\n钢琴：平畑徹也\n和声：n-buna",
    "meaning": "夕烧、赤红、朱玉与霓虹灯牌吞没街巷，把“オマージュ”与“文脈のない引用”误认成天才和魔性，锋芒直指模仿、复制与魅惑。suis 把演唱比作醉醺醺挥旗的导游，舍弃一半“把话传达清楚”的原则，让声音也染上失控的艳色。",
    "literature": "“Dye the whole world red, like a ruby.”／“把世界染成红色，如红宝石一般。”",
    "transitionLabel": "04 → 结束",
    "transition": "夏日花朵骤然转为侵略性的红；从《魔性》的“无文脉引用”引向《ポスト春》对批评、评论与暴力的讽刺。"
  },
  {
    "number": "05",
    "title": "プレイシック",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n键盘：平畑徹也\n小号：寺久保伶矢\n其他乐器：n-buna",
    "meaning": "轻快反拍、时髦管乐与中速律动包裹都市倦怠，昏暗房间、雨停后的散步与假装生病的星期一在歌里连成一段散漫日常。suis 刻意减少“唱歌”的腔调，让表演感与疲惫感贴得更近。",
    "literature": "“We were in love—with a flickering light bulb.”／“我们相爱过，爱着那盏明灭不定的灯泡。”",
    "transitionLabel": "05 → 结束",
    "transition": "以轻松的入口给专辑换气，同时把“装病／表演”主题带入随后更尖锐的社会讽刺。"
  },
  {
    "number": "06",
    "title": "ポスト春",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n小号：寺久保伶矢",
    "meaning": "深夜四时、传感器、无邻人的东京与“春”并置，画面像黑白 talkie 电影。歌词把一切化为评论、解释与表演的世相摊开，又把批评、批评家与暴力冲动放在同一股寒意里。",
    "literature": "“Even criticism and critique are snow.”／“连批判与批评也成了雪。”",
    "transitionLabel": "06 → 结束",
    "transition": "从《プレイシック》的私人倦怠跃向社会性讥讽，编曲撤去钢琴，使词句更冷、更硬，再转入大银幕感的《太陽》。"
  },
  {
    "number": "07",
    "title": "太陽",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n钢琴：平畑徹也\n小提琴：須原杏、須磨和声\n中提琴：村田泰子\n大提琴：飯島奏人",
    "meaning": "蝶翼、鳞粉、沙漠与海原构成极大的移动尺度，抒情主体在光里缓慢越过道路、花、死亡与日常，像一次生命的回望。弦乐把视野从脚下的细小事物扩展到地平线，也让“太阳”带有辽远而温柔的回望意味。",
    "literature": "“Slowly, slowly, with the lightness of a yawn.”／“缓缓地，缓缓地，如一个哈欠般轻盈。”",
    "transitionLabel": "07 → 结束",
    "transition": "弦乐把视野从都市街角放大到地平线；“太阳”承接前两曲的春与雨，也为下一曲的放晴准备光的条件。"
  },
  {
    "number": "08",
    "title": "晴る",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n钢琴：平畑徹也\n和声：n-buna",
    "meaning": "风、眼睑、玻璃与云组成透明视线，在哭泣、暴雨与春荒之中反复宣告放晴。“晴る”被写成一个带着痛感仍向远处越过的动词；开头的清音吉他刷弦为《葬送的芙莉莲》开篇设计，为向上扬起的旋律留出空间。",
    "literature": "“Clear up, clear up—let the flowers bloom.”／“放晴吧，放晴吧，让花盛开。”",
    "transitionLabel": "08 → 结束",
    "transition": "从《太陽》的强光转为雨后天色，是前半最明确的上升段；它把小说中少年看电视新闻写诗的线条接入联动曲群。"
  },
  {
    "number": "09",
    "title": "忘れてください",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n钢琴：平畑徹也",
    "meaning": "反复以“给我心、赠你花束”的口吻请求对方遗忘共同住宅、厨房小窗、庭院、枇杷与海边翡翠色。物件写得越具体，遗忘的请求越像一次缓慢的自我抹除，克制的轻声里藏着难以收拢的眷恋。",
    "literature": "“Please forget even the jade color you saw with me.”／“请连你曾与我共见的翡翠色也一并忘掉。”",
    "transitionLabel": "09 → 结束",
    "transition": "从《晴る》的外放歌唱收拢到室内私语；细小家居物件与书信体的日常尺度相合，随后被《修羅》的风暴撕开。"
  },
  {
    "number": "10",
    "title": "修羅",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓、打击乐：Masack\n钢琴：平畑徹也",
    "meaning": "山影、海、木立与风暴都映照“独自一人”的修羅，孤独在这里变成张口呼号。作品受宫泽贤治诗集《春と修羅》影响，歌词把其中令人难忘的段落转化为自我与天地对峙的力量。",
    "literature": "“I am an asura, all alone.”／“我是修羅，独自一人。”",
    "transitionLabel": "10 → 结束",
    "transition": "紧接《忘れてください》的克制，以风、海、咆哮扩大音量；也把专辑前半的文学引用推到最醒目的位置。"
  },
  {
    "number": "11",
    "title": "火星人",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n钢琴：平畑徹也\n和声：n-buna",
    "meaning": "指尖与口中出现火星，日常被“休符”切断；主角在外星式错位中渴望普通共情，想摆脱引力与惰性，又在“月之反射”“脑之反射”的自嘲里怀疑自我是否真实。带 Funk 弹性的节奏组让这份疏离保持幽默和摆动。",
    "literature": "“Mars rendezvous—I do not need a lantern or a mirror.”／“火星相会，我无需提灯，也无需镜子。”",
    "transitionLabel": "11 → 结束",
    "transition": "从《修羅》的沉重孤独切换到带 Funk 与幽默的异星人格，为连续两首节奏组主导的曲目开场，也预示后文的非人变形。"
  },
  {
    "number": "12",
    "title": "ルバート",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n钢琴：平畑徹也\n小号：寺久保伶矢\n萨克斯：MELRAW",
    "meaning": "自由速度、进行曲、从头反复、活泼板等音乐术语拼出心跳与旧唱片，主角既想忘掉旧爱的歌，又承认正是它让人快乐、让身体起舞。铜管与萨克斯把这份矛盾吹得热闹，曲尾却收得干脆。",
    "literature": "“I loved even the sad songs.”／“连悲伤的歌，我也爱过。”",
    "transitionLabel": "12 → 结束",
    "transition": "与《火星人》组成铜管与律动的双子段，热闹在曲尾戛然而止；下一曲撤去钢琴，只剩更冷的重击。"
  },
  {
    "number": "13",
    "title": "火葬",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n打击乐：鈴木ヨシロー\n小号：寺久保伶矢\n和声：n-buna",
    "meaning": "镜中面孔下的空洞、半透明幽灵与“满月当烟灰缸”的奇想，把自我厌恶、对他人烟味的嫌恶和焚毁欲望推向黑色喜剧的边缘。suis 说这是最共鸣的歌词，却用近乎不出声的自言自语拉开距离，让灼热内容保持冷感。",
    "literature": "“Head to the crematorium and burn me down to the bone.”／“去火葬场吧，把我烧到只剩白骨。”",
    "transitionLabel": "13 → 结束",
    "transition": "喧闹铜管和恋爱叙事在此变成刺耳的反高潮；火的意象回收《魔性》的赤红，把“引用—自我”的焦虑烧成灰，为《アポリア》的梦境腾空。"
  },
  {
    "number": "14",
    "title": "アポリア",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n钢琴：平畑徹也",
    "meaning": "画中膨胀的光、小小叹气的人与载着二人漂浮的气球，把世界推向“也许全是颜料”的假设。明知悖论无解，鱼群、地平线与求知欲仍继续前行；7/8 与 8/8 拍的交替让这份不稳定成为可听见的步伐。",
    "literature": "“I wish this dream were the sequel to the book we read that day.”／“但愿这场梦，是那天所读书籍的续篇。”",
    "transitionLabel": "14 → 结束",
    "transition": "骨灰的静止被升空气球取代；从火到风，从封闭房间到海平线，引出下一曲蛇对春天与外部世界的初次窥探。"
  },
  {
    "number": "15",
    "title": "へび",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n钢琴：平畑徹也\n和声：n-buna",
    "meaning": "蛇在春光中醒来，以鳞、双舌、眼睑、艾草香与鸟声认识世界。“巫山の雲”既借古典典故，也把“只想再见你”的欲望写成身体性的渴求；歌中刻意吞掉“ふ”的元音，让词义随节奏变得含混。",
    "literature": "“I only want to see the clouds of Wushan once more.”／“我只想再看一次巫山的云。”",
    "transitionLabel": "15 → 结束",
    "transition": "继承《アポリア》的求知冲动，却将意识放进冷血动物的感官；春日意象回照《晴る》《花も騒めく》，随后转入对语言本身的怀疑。"
  },
  {
    "number": "16",
    "title": "うめき",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓、打击乐：Masack\n钢琴：平畑徹也",
    "meaning": "说出的“我”总比沉默的“我”少一块，语言像沙堡，身体像铅笔。suis 为带“歌”字的文本刻意强调歌手的存在，以花瓣在春风中飞舞的想象来唱，让呻吟保有歌的形状。",
    "literature": "“Speaking myself in words is not myself.”／“用言语说出的我，总比沉默的我少一块。”",
    "transitionLabel": "16 → 结束",
    "transition": "蛇的无言感官之后，本曲正面谈“不可言说”；于是下一曲把声部削减到笔尖、指尖与敲击声，把呻吟落成书写。"
  },
  {
    "number": "17",
    "title": "啄木鳥",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna\n打击乐：Masack\n钢琴：平畑徹也",
    "meaning": "空心的“我”伏在桌旁，笔声像啄木鸟敲字；一握的砂、白纸、正午月与烈日把写作变成孤独的节拍。标题与“一握”也打开通往石川啄木《一握の砂》的互文入口，属于解读线索。suis 只记最低限旋律与节奏，排练时一次通过，保留了近乎原初的书写节拍。",
    "literature": "“My heart is hollow; a lonely ballad pecks on.”／“我心空空，一支寂寞的歌谣啄个不停。”",
    "transitionLabel": "17 → 结束",
    "transition": "把《うめき》对语言的反思落实为书写的身体动作；在专辑中段以极简音响制造留白，紧接着让重录旧作登场。"
  },
  {
    "number": "18",
    "title": "ヒッチコック (Re-Recording)",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓、打击乐：Masack\n钢琴：平畑徹也\n和声：n-buna",
    "meaning": "少年不断向“先生”提出人生咨询：为何怀念气味、为何痛苦、为何幸福要带钱币符号。重录让成年后的回望进入旧作，情绪从认命走向更复杂、更成熟的坦率，也把自传层与虚构书信层叠在一起。",
    "literature": "“Teacher, I have a question about life.”／“老师，我有一桩人生咨询。”",
    "transitionLabel": "18 → 结束",
    "transition": "旧作在 2026 年小说与重录编曲中回归，像过去的少年与如今的 n-buna、suis 正面对话；它开启尾声组，把自传层与虚构书信层叠合。"
  },
  {
    "number": "19",
    "title": "月光浴",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n钢琴：平畑徹也\n和声：n-buna",
    "meaning": "月下海岸、白色砂砾、鱼鳍与水中呼吸构成清凉的夜海；在“加、加、溢出的月日”里，人与鱼的界限逐渐消失，月光成为可以浸浴的液体，亲密而清凉。",
    "literature": "“Someone called these days lived inside the moon ‘months and days’.”／“有人说，在月里度过的日子，就叫‘月日’。”",
    "transitionLabel": "19 → 结束",
    "transition": "重录旧曲之后再次潜入夜海，把日落、阳光与月夜接成完整时间循环；从被月光浸透滑向下一曲白昼的风。"
  },
  {
    "number": "20",
    "title": "千鳥",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓：Masack\n钢琴：平畑徹也\n小号：織田祐亮、寺久保伶矢\n萨克斯：MELRAW\n长号、管乐编配：前田大輔\n其他乐器：n-buna",
    "meaning": "风在外呼唤，鸟、云与树一起叫人出门；主角假装微醺，以千鸟足踉跄走过晴天与阴天，在轻快摇摆与铜管齐鸣中确认“大概我也活着”。构思受到宫泽贤治诗《風がおもてで呼んでゐる》启发，柔韧的 Funk 律动与放开的歌声汇成全专最明亮的合奏。",
    "literature": "“The wind is calling outside—calling, calling.”／“风在外头呼唤，一声又一声。”",
    "transitionLabel": "20 → 结束",
    "transition": "把前半的风、花、鸟、晴与酒意汇成明亮的合奏与情绪高点；曲尾保持开放，让步伐继续走向有水的终点。"
  },
  {
    "number": "21",
    "title": "櫂",
    "music": "词曲：n-buna\n编曲、制作：n-buna\n主唱：suis\n吉他：n-buna、下鶴光康\n贝斯：キタニタツヤ\n鼓、打击乐：Masack\n钢琴：平畑徹也\n和声：n-buna",
    "meaning": "意识像蝴蝶脱壳般离体，想走到海边却忘了身体；借来你的桨、请求波浪别停，让无法命名的疼痛与声音化成千鸟。最后乐句承载全专灵魂，也被 suis 视为最像ヨルシカ的一节；n-buna 则称它是“没有引用的乐曲”，以怒意的回答抵达必然的收束。",
    "literature": "“Lend me your oar.”／“把你的桨借给我。”",
    "transitionLabel": "21 → 结束",
    "transition": "从千鸟的陆地欢腾转向离体与水路，櫂把“声音”交给风浪；被视作“终曲”的它之后仍保留两分零九秒的器乐尾声《海へ》，让文字退场，只剩水域。"
  },
  {
    "number": "22",
    "title": "海へ",
    "music": "器乐：尾声短曲\n曲长：2:09",
    "meaning": "标题意为“向海而去”。它把信箱、云、花、雨、焰、风与舟桨的连续变形收束为开放的海面，作为全专尾声，给文字留出退场后的水域。",
    "literature": "器乐曲，无歌词。",
    "transitionLabel": "22 → 结束",
    "transition": "紧承《櫂》的“借桨”，以无词的水域给全书信叙事留下未被文字规定的尾声。"
  }
];
const AUTHOR_EVALUATION = {
  "configured": false,
  "scores": {
    "replayDesire": null,
    "emotionalImpact": null,
    "durability": null,
    "albumCohesion": null,
    "memorability": null,
    "novelty": null,
    "situationalCompanionship": null,
    "afterglow": null
  },
  "summary": ""
};
const TRACK_GROUPS = [{"label": "曲目 · 01—22", "start": 0, "end": 22}];
const DIMENSIONS = [
  { key: "replayDesire", label: "重听意愿" },
  { key: "emotionalImpact", label: "情绪冲击" },
  { key: "durability", label: "耐听度" },
  { key: "albumCohesion", label: "专辑整体感" },
  { key: "memorability", label: "记忆点" },
  { key: "novelty", label: "新鲜与独特" },
  { key: "situationalCompanionship", label: "场景陪伴" },
  { key: "afterglow", label: "后劲" }
];

(() => {
  "use strict";

  const trackList = document.querySelector("#track-list");
  const trackPanel = document.querySelector("#track-panel");
  let activeTrackIndex = 0;

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);

  const inlineMarkup = (value) => escapeHtml(value)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>")
    .replace(/\n/g, "<br>");

  const renderTrackPanel = (index) => {
    const track = TRACKS[index];
    if (!track || !trackPanel) return;
    const group = TRACK_GROUPS.find((item) => index >= item.start && index < item.end) || { label: "" };
    trackPanel.innerHTML = `
      <div class="track-panel__top">
        <span class="track-panel__act">${escapeHtml(group.label)}</span>
        <span class="track-panel__index">${escapeHtml(track.number)} / ${TRACKS.length}</span>
      </div>
      <h3 id="track-panel-title">${escapeHtml(track.title)}</h3>
      <div class="track-copy">
        <section><p class="track-copy__label">元素</p><p>${inlineMarkup(track.music)}</p></section>
        <section><p class="track-copy__label">表达</p><p>${inlineMarkup(track.meaning)}</p></section>
        <section><p class="track-copy__label">文学</p><p>${inlineMarkup(track.literature)}</p></section>
        ${track.transition ? `<section class="track-transition"><p class="track-copy__label">衔接 ${escapeHtml(track.transitionLabel)}</p><p>${inlineMarkup(track.transition)}</p></section>` : ""}
      </div>`;
    trackPanel.setAttribute("aria-labelledby", "track-panel-title");
  };

  const selectTrack = (index, options = {}) => {
    if (!TRACKS.length) return;
    activeTrackIndex = (index + TRACKS.length) % TRACKS.length;
    trackList.querySelectorAll(".track-tab").forEach((tab, tabIndex) => {
      const selected = tabIndex === activeTrackIndex;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      tab.classList.toggle("is-selected", selected);
    });
    renderTrackPanel(activeTrackIndex);
    if (options.focus) trackList.querySelectorAll(".track-tab")[activeTrackIndex]?.focus({ preventScroll: true });
    if (options.scrollPanel && window.matchMedia("(max-width: 900px)").matches) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      trackPanel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  };

  const buildTrackButtons = () => {
    if (!trackList) return;
    trackList.replaceChildren();
    TRACK_GROUPS.forEach((group) => {
      const block = document.createElement("div");
      block.className = "track-act-block";
      const heading = document.createElement("p");
      heading.className = "track-act-label";
      heading.textContent = group.label;
      block.append(heading);
      TRACKS.slice(group.start, group.end).forEach((track, offset) => {
        const index = group.start + offset;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "track-tab";
        button.id = "track-tab-" + track.number;
        button.setAttribute("role", "tab");
        button.setAttribute("aria-controls", "track-panel");
        button.setAttribute("aria-selected", String(index === activeTrackIndex));
        button.tabIndex = index === activeTrackIndex ? 0 : -1;
        button.innerHTML = '<span class="track-tab__number">' + escapeHtml(track.number) + '</span><span class="track-tab__title">' + escapeHtml(track.title) + '</span>';
        button.addEventListener("click", () => selectTrack(index, { scrollPanel: true }));
        block.append(button);
      });
      trackList.append(block);
    });
  };

  const initializeTracks = () => {
    if (!trackList || !trackPanel) return;
    buildTrackButtons();
    selectTrack(0);
    trackList.addEventListener("keydown", (event) => {
      if (!event.target.matches(".track-tab")) return;
      let nextIndex = activeTrackIndex;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex += 1;
      else if (event.key === "ArrowUp" || event.key === "ArrowLeft") nextIndex -= 1;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = TRACKS.length - 1;
      else return;
      event.preventDefault();
      selectTrack(nextIndex, { focus: true });
    });
  };

  const ratingFields = document.querySelector("#rating-fields");
  const ratingStatus = document.querySelector("#rating-status");
  const ratingNote = document.querySelector("#rating-config-note");
  const ratingForm = document.querySelector("#rating-form");
  const revealButton = document.querySelector("#reveal-button");
  const resetButton = document.querySelector("#reset-button");
  const sealedCard = document.querySelector("#sealed-card");
  const sealedCopy = document.querySelector("#sealed-copy");
  const comparison = document.querySelector("#comparison");
  const comparisonSummary = document.querySelector("#comparison-summary");
  const comparisonTable = document.querySelector("#comparison-table");
  const comparisonNote = document.querySelector("#comparison-note");
  const userScores = Object.fromEntries(DIMENSIONS.map((dimension) => [dimension.key, null]));

  const buildRatingFields = () => {
    if (!ratingFields) return;
    ratingFields.replaceChildren();
    DIMENSIONS.forEach((dimension) => {
      const row = document.createElement("fieldset");
      row.className = "rating-row";
      row.dataset.dimension = dimension.key;
      const legend = document.createElement("legend");
      legend.className = "rating-label";
      legend.textContent = dimension.label;
      const control = document.createElement("div");
      control.className = "rating-control";
      for (let score = 1; score <= 5; score += 1) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "star-button";
        button.dataset.score = String(score);
        button.setAttribute("aria-label", dimension.label + " " + score + " 星");
        button.setAttribute("aria-pressed", "false");
        button.textContent = "★";
        button.addEventListener("click", () => setRating(dimension.key, score));
        control.append(button);
      }
      const value = document.createElement("span");
      value.className = "rating-value";
      value.textContent = "未评分";
      row.append(legend, control, value);
      ratingFields.append(row);
    });
  };

  const setRating = (key, score) => {
    userScores[key] = score;
    const row = ratingFields.querySelector('[data-dimension="' + key + '"]');
    row.querySelectorAll(".star-button").forEach((button) => {
      const active = Number(button.dataset.score) <= score;
      button.classList.toggle("is-filled", active);
      button.setAttribute("aria-pressed", String(Number(button.dataset.score) === score));
    });
    row.querySelector(".rating-value").textContent = score + " / 5";
    updateRatingStatus();
  };

  const updateRatingStatus = () => {
    const completed = DIMENSIONS.filter((dimension) => Number.isFinite(userScores[dimension.key])).length;
    const complete = completed === DIMENSIONS.length;
    if (ratingStatus) ratingStatus.textContent = "已填写 " + completed + " / " + DIMENSIONS.length + " 项";
    if (ratingNote) ratingNote.textContent = complete ? (AUTHOR_EVALUATION.configured ? "评分完整，可以揭示作者评分。" : "评分完整；作者评分待录入。") : "还需完成 " + (DIMENSIONS.length - completed) + " 项。";
    if (revealButton) revealButton.disabled = !complete || !AUTHOR_EVALUATION.configured;
  };

  const resetRating = (announce = false) => {
    if (!ratingFields) return;
    DIMENSIONS.forEach((dimension) => { userScores[dimension.key] = null; });
    ratingFields.querySelectorAll(".rating-row").forEach((row) => {
      row.querySelectorAll(".star-button").forEach((button) => {
        button.classList.remove("is-filled");
        button.setAttribute("aria-pressed", "false");
      });
      row.querySelector(".rating-value").textContent = "未评分";
    });
    if (comparison) comparison.hidden = true;
    comparisonSummary?.replaceChildren();
    comparisonTable?.replaceChildren();
    if (comparisonNote) comparisonNote.textContent = "";
    sealedCard?.classList.remove("is-open");
    if (sealedCopy) sealedCopy.textContent = "完成本次评分后查看作者评分。";
    updateRatingStatus();
    if (announce && ratingStatus) ratingStatus.textContent = "评分已重置，已填写 0 / " + DIMENSIONS.length + " 项";
  };

  const deltaLabel = (value) => value > 0 ? "+" + value.toFixed(1) : value.toFixed(1);
  const average = (scores) => DIMENSIONS.reduce((sum, dimension) => sum + Number(scores[dimension.key]), 0) / DIMENSIONS.length;

  const revealEvaluation = () => {
    if (!ratingFields || !AUTHOR_EVALUATION.configured || DIMENSIONS.some((dimension) => !Number.isFinite(userScores[dimension.key]))) return;
    const userAverage = average(userScores);
    const authorAverage = average(AUTHOR_EVALUATION.scores);
    comparisonSummary.innerHTML = '<div><span>本次评分</span><strong>' + userAverage.toFixed(1) + '<small> / 5</small></strong></div><div><span>作者评分</span><strong>' + authorAverage.toFixed(1) + '<small> / 5</small></strong></div><div><span>平均分差</span><strong>' + deltaLabel(userAverage - authorAverage) + '</strong></div>';
    comparisonTable.innerHTML = '<div class="comparison-table-wrap"><table class="comparison-table"><caption class="sr-only">本次评分与作者评分对比</caption><thead><tr><th>维度</th><th>本次评分</th><th>作者评分</th><th>差值</th></tr></thead><tbody>' + DIMENSIONS.map((dimension) => '<tr><th scope="row">' + escapeHtml(dimension.label) + '</th><td>' + userScores[dimension.key] + ' / 5</td><td>' + AUTHOR_EVALUATION.scores[dimension.key] + ' / 5</td><td>' + deltaLabel(userScores[dimension.key] - AUTHOR_EVALUATION.scores[dimension.key]) + '</td></tr>').join("") + '</tbody></table></div>';
    comparisonNote.textContent = AUTHOR_EVALUATION.summary || "作者评分已揭示。";
    sealedCard?.classList.add("is-open");
    if (sealedCopy) sealedCopy.textContent = "作者评分已揭示。";
    if (comparison) comparison.hidden = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    comparison?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  const initializeRatings = () => {
    if (!ratingForm) return;
    buildRatingFields();
    resetRating(false);
    ratingForm.addEventListener("submit", (event) => { event.preventDefault(); revealEvaluation(); });
    resetButton?.addEventListener("click", () => resetRating(true));
    window.addEventListener("pageshow", () => resetRating(false));
  };

  const initializeNavigation = () => {
    if (!("IntersectionObserver" in window)) return;
    const links = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
    const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.removeAttribute("aria-current"));
        const current = links.find((link) => link.getAttribute("href") === "#" + entry.target.id);
        if (current) current.setAttribute("aria-current", "location");
      });
    }, { rootMargin: "-25% 0px -62% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  };

  initializeTracks();
  initializeRatings();
  initializeNavigation();
})();

(() => {
  "use strict";
  const frame = document.getElementById("listener-interaction-frame");
  if (!frame) return;

  const requestHeight = () => {
    if (frame.contentWindow) frame.contentWindow.postMessage({ type: "listener-interaction-height-request" }, "*");
  };

  const setHeight = (height) => {
    const nextHeight = Math.ceil(Number(height));
    if (!Number.isFinite(nextHeight) || nextHeight < 400) return;
    if (Math.abs(frame.getBoundingClientRect().height - nextHeight) < 1) return;
    frame.style.height = `${nextHeight + 1}px`;
  };

  window.addEventListener("message", (event) => {
    if (event.source !== frame.contentWindow || !event.data) return;
    if (event.data.type === "listener-interaction-height") {
      setHeight(event.data.height);
      return;
    }
    if (event.data.type === "listener-interaction-scroll") {
      const offset = Number(event.data.top);
      if (!Number.isFinite(offset)) return;
      const header = document.querySelector(".site-header");
      const headerHeight = header ? header.getBoundingClientRect().height : 0;
      const frameTop = frame.getBoundingClientRect().top + window.scrollY;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: Math.max(0, frameTop + offset - headerHeight - 18),
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }
  });

  frame.addEventListener("load", requestHeight);
  requestHeight();
  window.setTimeout(requestHeight, 300);
  window.setTimeout(requestHeight, 1200);
})();
