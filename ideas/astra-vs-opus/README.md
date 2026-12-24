# Astra 作品 × Opus 临摹（astra-vs-opus）

## 简短介绍

GPT-6 Astra（OpenAI，2026-09-03 发布）发布周里，X 上出现了一批「一句话生成一个能跑的 3D 网页」的作品。
本站从这些公开作品里挑了 **6 件**，用 Claude Opus 5 各自**重写一遍**，做成左右对照：左边是原作出处与作者，右边是临摹版本，可直接点开跑。

> **这是「按描述重写」，不是 1:1 像素复刻。**
> 制作时运行环境的出口网络屏蔽了 `x.com` 与各 demo 域名，无法逐帧对着原作改。
> 每件临摹依据的是原帖文字描述与社区整理（`magiccreator-ai/awesome-gpt-6-astra`）里的作品说明，代码全部重写。
> 页面上的「自评还原度」是对自己实现完成度的判断，不是对原作的评分。

## 六件对照

| 临摹页面 | 原作 | 原作者 | 原帖 |
|---|---|---|---|
| `works/abyssal/` 深渊：活着的深海 | ABYSSAL: The Living Deep | @emollick，在 Token-Gremlin 的开源海面项目（MIT）上扩展 | `x.com/emollick/status/2095673885605630429` |
| `works/v8-engine/` V8 四冲程剖面 | Interactive V8 Engine | @DilumSanjaya | `x.com/DilumSanjaya/status/2096280244663775423` |
| `works/seoul-atlas/` 首尔立体地图 | Seoul 3D Atlas | @synabreu | `x.com/synabreu/status/2096557555086725159` |
| `works/van-gogh-town/` 可以走进去的梵高小镇 | Walk Through Van Gogh | @petergostev | `x.com/petergostev/status/2095776685807346105` |
| `works/orbital-core/` 轨道核心 | Orbital Core Showcase | @oneruofeng | `x.com/oneruofeng/status/2096551010089263181` |
| `works/brandenburg-piano/` 勃兰登堡键盘 | Brandenburg Piano | @DeryaTR_ | `x.com/DeryaTR_/status/2096090915790069857` |

## 案例集（`cases/`）

`cases/index.html` 是发布周作品的索引页：**128 件**（游戏 48 / 网页 51 / Blender·3D 23 / 视频 4 / 绘画 2，其中 52 件有 live demo），
可按分类筛选、按关键词搜索，已临摹的 6 件带角标直接跳到本站版本。数据内联在页面里，纯静态、无请求。

- 数据来源：`github.com/magiccreator-ai/awesome-gpt-6-astra`（该仓库自述 171 条，本次转录 128 条），标题与描述经中文改写，链接原样保留、**未逐条人工核对**。
- 页内另有「官方公开演示」一栏（财务建模 / 模板演示稿 / 建站与前端 QA / Blender→UE5 / 日常 computer use）：
  **转述自公开报道，不是 openai.com 原文** —— 本环境的出口网络屏蔽了 `openai.com`，抓不到官方页面。拿到官方链接或正文可随时按原文替换这一栏。

## Prompt

每件产出旁边都挂着生成它需要的 prompt，可一键复制：

- **6 件临摹**：总览页每张卡片底部的「生成这件临摹用的 prompt」折叠块 —— 是我实际用来写这件作品的完整提示词（几何做法、交互、面板参数都写在里面）。
- **128 件案例**：案例集每张卡片的「复刻 prompt」—— **按作品描述反推的起手式，不是原作者的原始 prompt**（绝大多数原作者没有公开），按分类（游戏 / Blender·3D / 网页 / 视频 / 绘画）套不同模板生成。
- 聚合站 `website-gallery` 的每条展览卡片下面也挂了同一份 prompt。

## 技术栈

- three.js **r128**，已 vendored 到 `assets/vendor/three.min.js`（无 CDN 依赖、无构建步骤）
- 每件作品是一个**独立的单文件 HTML**，共用 `assets/work.css` 的外壳样式（顶栏 / 控制面板 / 读数）
- 纯程序化几何：没有任何外部模型或贴图，窗灯贴图是运行时用 Canvas 画的
- 音频部分（勃兰登堡键盘）用 WebAudio 合成，前瞻调度器排程

### 每件作品支持的 URL 参数（截图与外链用）

| 作品 | 参数 |
|---|---|
| abyssal | `?depth=<米>&seed=<字符串>&azim=<弧度>` |
| v8-engine | `?rpm=<转速>&yaw=<弧度>&spin=0` |
| seoul-atlas | `?time=<0-1>&tour=0&go=<地标序号>` |
| van-gogh-town | `?x=&z=&yaw=&auto=0` |
| orbital-core | `?yaw=<弧度>&explode=1` |
| brandenburg-piano | `?silent=1`（只看画面，不发声） |

## 发布链接

GitHub Pages：`https://sunxiaoxi2039-star.github.io/website-showcase-sites/ideas/astra-vs-opus/`
（仓库根已有 `.nojekyll`，静态文件直出。）

## 第二轮：Opus 5.5 隔离记忆重新逆向（`works-v2/` + `compare/`）

对第一版不满意，换到 Opus 5.5 重做。为了真正「不看答案」，每件作品派一个**全新上下文的子代理**：看不到第一版的代码、prompt、截图和对话，只拿到原作的公开资料，技术栈自选，交付作品 + `NOTES.md`（思路与心得）+ `PROMPT.md`。

- `compare/index.html` —— 三方对照页：每件作品三栏并排（Astra 原作 / Opus 5 第一版 / Opus 5.5 独立逆向），「三窗同开」全屏同时运行三个版本，下挂 5.5 的心得与 prompt，并标出每件的「起跑线说明」。
- `compare/originals/` —— 原作截图：轨道核心（用作者公开仓库代码本地运行后截取）、深渊（取自原作仓库 docs/media，MIT，© Token-Gremlin，许可原文在 `compare/originals/LICENSE-abyssal.txt`）。

各件的起跑线并不相同，对照时要注意：

| 作品 | 子代理掌握的资料 | 备注 |
|---|---|---|
| 梵高小镇 | 只有文字描述 | 最干净的盲测 |
| V8 四冲程 | 只有文字描述（原作无 demo） | |
| 深渊 | 原作仓库 README + 仓库截图 | 未读源码 |
| 首尔立体地图 | 原作仓库 README 文字 | 未读源码；改用真实地理数据 |
| 轨道核心 | 原作公开源码 + GLB 模型（读过、本地跑过） | 未复用代码与模型；另有一处搜索摘要泄漏（见心得） |
| 勃兰登堡键盘 | 只有文字描述 | **暂不公开**，见下 |

数据与授权：

- **首尔**：建筑 / 道路 / 水系来自 Overture Maps（大部分源自 OSM），派生数据按 **ODbL 1.0** 相同方式共享；地形来自 AWS Terrain Tiles。详见 `works-v2/seoul-atlas/data/DATA-LICENSE.md`。
- **勃兰登堡键盘**：用的是巴赫六首勃兰登堡协奏曲的**真实总谱**（斯坦福 CCARH 的 MuseData/Humdrum 电子版），但 CCARH 的授权条款限于个人单用户与学术研究、不得公开表演、不得嵌入对外分发的材料，所以作品文件**没有提交进仓库**，只在对照页公开心得、prompt 与一张注明出处的截图。仓库作者无法去申请 CCARH 的许可，因此这件**确定不公开发布**（对照页已写明原因）；如果以后要公开，只能换成 Mutopia 等公有领域乐谱重做。
- 各件 `vendor/` 里的第三方库（three.js、字体、Salamander 钢琴采样等）附各自的 LICENSE。

## 第三轮：20 道 Astra 原题同题对打（`battle/`）

- **题目**：从公开仓库里挑了 20 件**带原始 prompt** 的 Astra 作品——MiaAI-Lab《GPT-6 Astra 100 HTML Files》里 17 件，Ayi1337 的瓜体实验室与苔翼，MartinDelophy 收录的雷霆战机（CC0）。
- **盲做**：每道题派一个全新上下文的 Opus 5.5 子代理，prompt 一字不改（原作者追加过的反馈也原样给），格式约束与原作一致，禁止查看原作。
- **统一截图**：两边都在同一台机器、同一脚本、1400×875、加载后等 4 秒截图（`battle/originals/`、`battle/shots/`）。
- **盲评**：两件作品复制成匿名的「作品 A / B」、抹掉署名字样、随机分配，由新的评审代理实际运行操作后按五项各 10 分打分；合计相差 ≤ 1 分记平局。抽 5 道题对调 A/B 交给另一个新评委复核。
- **结果**：见对打页记分板。页面开头写明了不公平之处（批量生成 vs 单件精修、评委也是 Claude、雷霆战机原作是多轮迭代），并把「重量级 3 题」与「批量组 17 题」分开计分。
- **版权**：MiaAI-Lab 与 Ayi1337 的仓库未声明许可证，本站放了它们公开的原题全文，和自己跑出来的截图，用于对比评论并注明出处、链接原作，不复制其代码。
- **字体**：10 件作品的 `work.html` 里内嵌了 12 款字体，都是 SIL OFL 1.1，清单和许可全文在 `battle/works/FONTS-OFL.txt`。
- **单件页面**：`battle/works/<slug>/work.html` 是作品本身，一个字没改；`index.html` 是外壳，最上面一条写原题、作者和版权（样式、脚本共用 `works/shell.css`、`works/shell.js`）。
- **生成脚本**（在会话临时目录，不入库）：`make_brief.py`（对打指令）、`make_judge.py`（匿名 A/B 与评审指令）、`finalize_judge.py`（还原 A/B）、`build_battle.py`（生成对打页）。

## 最近更新

2026-09-26 —— 第三轮：20 道 Astra 原题同题对打 + 盲评 + 换标签复核（`battle/`）；勃兰登堡键盘确定不公开发布。
2026-09-24 —— 第二轮：Opus 5.5 隔离记忆重新逆向 5 件（勃兰登堡暂扣）+ 三方对照页。
2026-09-13 —— 建站，完成 6 件临摹、对照总览页与封面图。

## 备注

- **素材来源**：原作标题 / 作者 / 原帖 / demo 链接均来自 `github.com/magiccreator-ai/awesome-gpt-6-astra`；作品描述来自原帖公开文字。
- **版权**：临摹代码全部为重写，原作版权归各原作者所有，本站仅作学习对照用途。
- **勃兰登堡键盘的说明**：内置乐句是按 BWV 1048 第一乐章的织体（连绵十六分音符 + 行走低音）生成的巴赫风格段落，**不是原谱转录**，页面上也已标注。
- **后续动作**：想继续加的候选 —— @ashebytes 的 Exploded Male Anatomy（人体解剖爆炸图）、@blueemi99 的 iPhone 编年史、@ashebytes 的 Navier–Stokes 可视论文。

## 分类

- 类型：网站设计 - ideas（临摹型 / 对照研究）
