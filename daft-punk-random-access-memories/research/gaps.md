# 资料缺口与冲突：Daft Punk《Random Access Memories》

> 核验日期：2026-12-18。整体互联网可用：浏览器内置入口不可用，系统代理/Schannel访问失败；改用项目规定的共享Python只读环境直连公开网页，核心母稿已由Apple、GRAMMY、Daft Punk官网、Rolling Stone、Pitchfork、MusicBrainz与Wikimedia Commons完成。以下为单源失败、口径冲突与未补足项。

## 一、已发现的事实冲突

1. **标准版曲目数字段不一致**
   - Apple/iTunes官方搜索对象的标准版`collection.trackCount`为14；同一官方`lookup?id=617154241&entity=song`只返回1个collection与13个歌曲对象，MusicBrainz美国CD也是13首。[O1][O8]
   - **采用口径**：母稿以实际13个歌曲对象和CD曲目表为准。14可能来自数字小册子或目录字段，但未获Apple说明，保留为未解释冲突。

2. **第1曲与第13曲的时长**
   - Apple毫秒值：第1曲274,403ms≈4:34；第13曲381,351ms≈6:21。
   - MusicBrainz美国CD：第1曲275,386ms≈4:35；第13曲383,626ms≈6:24。[O1][O8]
   - **采用口径**：曲目表统一使用Apple数字版的取整秒数；实体CD/不同母带可能含索引或尾音差，未将其混用。其余曲目多只有不足1秒的进位差异。

3. **格莱美“Producers”概述漏列Daft Punk**
   - GRAMMY专辑页简介写“Julian Casablancas, DJ Falcon and Todd Edwards produced the album”，没有把Thomas Bangalter与Guy-Manuel列入该栏。[O5]
   - MusicBrainz逐曲录音关系显示Thomas Bangalter与Guy-Manuel在13首均署producer；Julian Casablancas仅《Instant Crush》、Todd Edwards仅《Fragments of Time》、DJ Falcon仅《Contact》署co-producer。[O8]
   - **采用口径**：母稿明确写“Daft Punk为全专制作人，三位客座为分曲联合制作”，不把格莱美概述当作完整制作名单；若需正式网站定稿，建议再查实体CD内页版权行。

4. **10周年版发行日期的API字段**
   - Apple 10周年版collection条目的`releaseDate`仍写2013-05-17，但同一目录的版权年是2023、曲目名为10周年版；Pitchfork公告明确2023-05-12发行。[O2][I2]
   - **采用口径**：原版2013-05-17；10周年版2023-05-12；无鼓版2023-11-17（Apple条目与Pitchfork评论相互一致）。[O1][O2][O3][I2][R3]

## 二、尚未补齐 / 不宜编造

1. **五家录音室的完整名单**
   - 已由原始采访和评论确认巴黎工作室、Electric Lady、Henson（含Henson B）。采访只说部分歌曲跨两年半、五家录音室。[I1][R2]
   - Gang、Capitol、Ocean Way等常见二手说法未在可访问的一手来源中逐项核实，母稿暂不写全名单。

2. **更细的制作人员/录音室逐曲归属**
   - MusicBrainz已给13首的producer/co-producer、主唱、主要乐器和部分录音关系；编曲、管弦/合唱抄谱、具体哪一首在哪间房录制等逐曲细目尚不完整。
   - 格莱美页确认四位获工程奖的工程师与两位母带师；Peter Franco、Cédric Hervet等的完整职务分工可再查专辑内页或录音工程师原始采访。

3. **封面设计者与艺术指导署名**
   - 已从Apple官方高清图目视核实构图、字体、颜色与尺寸；未能从可访问的一手页面确认封面作者/艺术指导姓名。
   - `assets/manifest.json`只写版权方与用途，不猜测设计者。后续可在实体内页、可访问的Discogs版本导致者栏或厂牌新闻包中补证。

4. **版权与许可**
   - 艺人照为Wikimedia Commons的CC BY 4.0素材，作者署名Sony Music Entertainment，使用时应保留署名、许可链接及改动说明。[I3]
   - 专辑封面是官方版权素材，不是CC0/公有领域；母稿和manifest已明确“仅作评论/识别用途，不主张开放许可”。若要公开站点长期发布，仍应确认项目既有编辑用途政策。

5. **评论聚合与部分权威乐评**
   - 已核实：Pitchfork 8.8（原版）、7.7（10周年版）、5.4（无鼓版）；Rolling Stone 4/5。[R1]–[R4]
   - 未核实：Metacritic聚合分、AnyDecentMusic?、AllMusic、The Guardian、NME等。过程记录：
     - Metacritic页面返回403；尝试公开后端路径返回404。
     - AllMusic搜索与条目返回403。
     - Discogs API返回401、公开页返回403。
     - The Guardian域名在当前DNS下解析失败。
     - NME猜测评论路径404，公开WordPress搜索返回401。
     - Wikipedia/Wikimedia主内容API多次连接重置或超时；Commons API改用透明研究UA后成功取得素材许可元数据。
   - **处理**：不写未经本轮现场核实的“Metacritic 87”等数值。待网络条件允许可优先补验Metacritic、AllMusic与The Guardian。

6. **地区版与收藏版差异**
   - 已核实三种Apple数字版、标准美版CD、10周年版与无鼓版的大框架。
   - MusicBrainz搜索显示日本CD（14曲）、USB（15曲）、限量盒装、地区发行等更多版本；尚未逐版展开曲目、附赠物与差异。10周年版明确把《Horizon (Japan CD)》列入增补碟，说明日本版历史差异存在，但其原始实体包装仍未核验。[O2][O8]

7. **歌词出处覆盖**
   - 正文只在GRAMMY一手口述史中引用《Touch》与《Beyond》各一句以内短句，其余曲目改用公开评论，不复制完整歌词。[O7]
   - 若后续需要逐曲歌词主题更细的论证，应使用有授权的歌词页逐条记录作词者与作词归属；当前不为凑齐“文学”栏而猜测歌词。

8. **风格词典映射**
   - 评论明确使用disco、soft rock、prog-pop、house、electro-pop、electro-jazz-funk、jazz fusion、funk等词；`music-styles/content.md`现有词条未单列多数术语。
   - 母稿暂保留来源术语，没有硬塞进三级词典。若网站要求绑定词条ID，需项目方确认：是扩充共享词典，还是映射到现有`electro-pop`/`art pop`/`synth-pop`/`soul`等最近邻。

9. **社交/销量/榜单补充**
   - GRAMMY艺人页确认RAM首次登顶Billboard 200、《Get Lucky》Hot 100第2；尚未逐周核实各国榜单、认证销量、单曲发行日历与MV时间线。这些不属于当前核心母稿的必需事实，留待增量补证。
