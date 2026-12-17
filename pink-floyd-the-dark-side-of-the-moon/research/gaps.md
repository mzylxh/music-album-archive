# 资料缺口与冲突

> 核查日期：2026-12-17  
> 对应母稿：`research/research-dossier.md`  
> 原则：多个独立来源互证的事实写为确定结论；来源冲突保留双方；没有可核实来源的内容留作缺口，不补写推测。

## 1. 已发现的资料冲突

### 1.1 原始发行日期

| 来源 | 记录 |
|---|---|
| S1 Pink Floyd官网 | 页面正文写“March 1973”；MusicAlbum结构化字段为 `datePublished: 1973-03-16`。 |
| S3 Abbey Road录音档案 | 写母带送往美国Harvest、准备于“1 March”发行。 |
| S4 Abbey Road 40周年文 | 写“originally released in March 1973”。 |
| S6 Apple Music美国区元数据 | 标准版 `releaseDate: 1973-03-01`。 |
| S13 Billboard 2013年回顾 | 写美国首发为“March 17, 1973”，且文章日期为2013-03-16。 |
| S11 Rolling Stone 2023年盒装报道 | 写2023-03-24是原始专辑发行“half-century plus 23 days”之后，推算为1973-03-01。 |

**当前处理**：年份1973、月份3月可以确定；母稿不写单一“全球统一发行日”。1 March得到Abbey Road档案、Apple Music美国区元数据及Rolling Stone日期推算支持；16 March来自Pink Floyd官网结构化字段；17 March仅见Billboard 2013年回顾。需要原始Harvest／Capitol唱片封套、贸易广告、唱片目录或厂牌档案才能判定各市场的确切首发日。

### 1.2 厂牌与英美归属

| 来源 | 记录 |
|---|---|
| S5 Grammy曲目页 | Labels：**Harvest/Capitol**。 |
| S14 Pitchfork评论页 | Label：**Capitol**。 |
| S15 Rolling Stone榜单条目 | Subtitle：**EMI, 1973**。 |
| S3 Abbey Road录音档案 | 称完成母带送往美国的“Harvest label”。 |

**当前处理**：母稿标准字段写“Harvest / Capitol；Rolling Stone简写EMI”，并注明Pitchfork与Rolling Stone的不同简写。常见“英国Harvest、美国Capitol”的市场对应尚未由本轮可访问的原始封套或厂牌目录直接核实；Abbey Road文中“美国Harvest”与常见说法有张力，需查原始盘标与封套。

### 1.3 50周年盒装发行日期

| 来源 | 记录 |
|---|---|
| S2 Pink Floyd官网50周年页 | 页面正文“Released May 2023”；结构化字段 `datePublished: 2023-05-24`。 |
| S10 Grammy 2023-03-20文章 | 写50周年盒装“out Mar. 24”。 |
| S11 Rolling Stone 2023-01-19报道 | 写“due out March 24, 2023”。 |

**当前处理**：采用两个同期独立报道一致的 **2023-03-24**；官网50周年页的“May 2023／2023-05-24”记录为页面异常，未据此改写发行日。若后续取得厂牌发售通告或零售发行记录，应回填确认官网是否发布过延后批次。

### 1.4 Money的奇数拍记谱

- S13 Billboard写开头为 **7/8**，后转4/4。
- S14 Pitchfork与S15 Rolling Stone写 **7/4**。

**当前处理**：母稿概括为“奇数拍／7/8或7/4记谱差异”，不擅自判定唯一拍号。两种写法可能对应不同分组与记谱习惯，需依正式总谱或鼓／贝斯逐拍转写确认。

### 1.5 录音结束时间的粒度

- S1官网写录音始于1972年5月底，并以约一年现场演出打磨作品。
- S3 Abbey Road档案给出精确范围 **1972-05-30至1973-02-09**，并列出1973年1—2月逐项混音、编辑与母带节点。
- S13 Billboard 2013写录音在1972年5月至1973年1月之间。

**当前处理**：采用Abbey Road档案精确区间至1973-02-09；Billboard的“到1973年1月”属于较粗概括或未计入2月母带编辑，不视作实质冲突。

### 1.6 Apple Music集合字段的曲目数异常

- S6对应的iTunes Lookup返回中，集合对象 `trackCount` 显示11，但同一次响应实际返回的歌曲对象为10首，且每首歌曲对象的 `trackCount` 均为10；官网曲序与Pitchfork等资料也均为十首。
- **当前处理**：母稿采用实际曲目记录与官网十首曲序，不采用集合级 `trackCount=11` 的异常字段；后续若重新读取Apple Music API，应记录接口版本与返回字段，避免把异常值写成“标准版11首”。

## 2. 尚待补齐的缺口

### 2.1 逐曲完整词曲署名

- 本轮已由Billboard明确核实：Speak to Me署名Nick Mason；Any Colour You Like署名Gilmour／Mason／Wright；Time由四位核心成员共同参与；The Great Gig in the Sky以Wright为核心、Torry后获人声作曲署名；Us and Them原型由Wright创作、Waters填词。
- Breathe、On the Run、Money、Brain Damage、Eclipse的完整法定词曲署名，尚未从原始黑胶内袋、出版目录（如ASCAP／BMI／Songview）或正式数字版作曲者字段逐项核对。
- **补法**：优先查1973年Harvest／Capitol原始内袋扫描、唱片公司版权资料或权威出版数据库；不以粉丝站点或记忆补齐。

### 2.2 全部演奏者与逐曲乐器清单

- 已核实：四位核心成员、Alan Parsons、Peter James、Chris Thomas、Clare Torry、Dick Parry（Money次中音萨克斯）、Doris Troy（Us and Them和声组之一）、Peter Watts笑声采样、Jerry Driscoll结尾旁白。
- 其余客座乐手、和声组成员、具体合成器／键盘型号与逐曲分工未完整核实；Pitchfork提及Wright的EMS Synthi-A与Gilmour的Fender 1000踏板钢棒吉他，属于具体曲目线索，尚不足以充当全专逐曲人员表。
- **补法**：查原始黑胶内袋、CD小册子、官方重制版数字署名或Abbey Road session sheet高清件。

### 2.3 所有历史版本与单曲版本

- 本轮已核实：1973标准黑胶十曲、Apple Music标准数字版十曲42:52、2023 50周年豪华盒装。
- 尚未穷举：不同国家初版、四声道Quadraphonic版本、30周年／SACD／Discovery等历史再版、Money等单曲的编辑长度与B面差异。
- **补法**：以Discogs／MusicBrainz版本库为线索，再回到原始盘标、目录号、厂牌公告与封套核实；当前不把未核实的曲目数或版本内容写入母稿。

### 2.4 权威评分与评论覆盖

- 已核实：Billboard 5星；Rolling Stone榜单第55名；Pitchfork 2023 Sunday Review不设编辑数值分；Grammy 1974年工程提名。
- Metacritic、AllMusic、Britannica等页面在当前网络返回HTTP 403，未将其页面上的Metascore、AllMusic星级或百科内容写入母稿。
- The Guardian、Official Charts、RIAA等域名在当前环境出现DNS失败或HTTP 403；Loudersound／Uncut等亦无法访问，因此未引用其潜在评分。
- Pitchfork页面出现的“0.0”属于未评分／读者分数区占位，不作为“Pitchfork给0分”引用。
- **补法**：若后续网络可访问，应只补充可回链至原始评论页的分数、作者、日期与一句以内短评；不通过搜索摘要或二手转述补分数。

### 2.5 封面与艺人照的许可范围

- 封面 `assets/cover.jpg` 来自Pink Floyd官网正式CDN，1500×1500，属受版权保护的官方发行美术；母稿按唱片识别与评论性展示记录，没有标注为CC或公有领域。
- 艺人照 `assets/artist.jpg` 为Wikimedia Commons的1974年美国《Live at Pompeii》宣传资料，Commons标注美国公有领域（1974年在美国发表且无版权声明），分辨率5127×3543；其他司法辖区是否同为公有领域需按当地法域另行判断。
- 两张图均已目视核验并记录宽高，未用低清缩略图冒充正式素材。
- `assets/manifest.json` 的 `discography` 仍为空数组；本轮任务只要求尽可能下载专辑封面与一张可公开使用的艺人照，未继续下载前作或后续专辑封面。

### 2.6 歌词文本与文学分析边界

- 母稿未收录完整歌词；每首只使用一行以内歌词片段、短语或公开评论，器乐曲不虚构歌词。
- 各曲的文学分析以Billboard逐曲回顾、Pitchfork评论和专辑主题资料为依据；“Any Colour You Like”的色彩呼应已明确标为编辑分析。
- 若网站后续需要更细的韵律、修辞、叙事视角或互文分析，应另建短引文台账，逐条记录歌词版本与出处，并控制版权风险。

### 2.7 采访与事实的时效

- Rolling Stone的Storm Thorgerson与Alan Parsons采访发表于2011-09-28；Grammy五则事实发表于2023-03-20。采访中的回忆属于当事人叙述，母稿在能由Abbey Road档案、官网或同期报道互证时优先交叉引用。
- “Dark Side of the Rainbow”与《绿野仙踪》同步说在Pitchfork与Billboard中均被提及；Billboard称其为未经证实的理论，Pitchfork指出没有事实依据。母稿将其归入文化影响线索，不写成乐队有意设计。

## 3. 网络与访问记录

- 当前环境内置浏览器接口不可用；研究改用PowerShell调用项目外临时Python抓取公开网页，所有临时脚本与缓存均位于系统临时目录，未写入项目。
- 部分站点失败：Metacritic／AllMusic／Britannica等HTTP 403；MusicBrainz API曾返回503；Discogs API返回401；Tidal／部分媒体域名返回403；The Guardian、Official Charts、RIAA等出现DNS失败或403。
- 整体网络并非不可用：Pink Floyd官网、Abbey Road、Grammy、Apple iTunes Search API、Rock Hall、Rolling Stone、Billboard、Pitchfork与Wikimedia Commons均取得有效公开内容，故研究继续并完成母稿。

## 4. 交付前优先补核顺序

1. 原始1973年Harvest／Capitol盘标、封套与内袋扫描：一次性解决首发日、厂牌归属、完整词曲与演奏者署名。
2. ASCAP／BMI／Songview或厂牌版权资料：核对每首歌的法定词曲作者。
3. 厂牌2023年50周年发售通告：确认盒装确切日期并解释官网“May 2023”异常。
4. 可访问的Metacritic／AllMusic原始评论页：补充第二个与第三个可回链的数值评分；若仍不可访问，保持现有缺口说明。
