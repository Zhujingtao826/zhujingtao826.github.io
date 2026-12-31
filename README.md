# 祝京涛 · 学术主页

> 关于信号、结构与学习的田野笔记。  
> A bilingual academic homepage for **Jingtao Zhu（祝京涛）** — control, data, learning systems.

**在线访问：** <https://zhujingtao826.github.io/>  
**源仓库：** <https://github.com/Zhujingtao826/zhujingtao826.github.io>

![学术主页预览](assets/images/og-image.png)

---

## 这个版本是什么

这是一个为祝京涛重新设计的单页学术主页，直接替换旧版模板站（原 `senli1073/academic-homepage-template` 的二次修改版）。

- **零构建、零框架**：纯 HTML + CSS + 原生 JavaScript，直接由 GitHub Pages 发布。
- **一个内容文件**：日常改文字、加论文、换照片，只需要动 [`content.js`](content.js)。
- **中英双语**：默认中文，右上角可切换 English；选择会记在浏览器里。
- **自托管资源**：字体、图片、图标都在仓库内，不依赖 Google Fonts、jsDelivr、polyfill.io 等外部 CDN。
- **可访问性**：语义化标题层级、跳到正文、键盘焦点、移动端菜单、减少动态效果偏好、颜色对比度均按 WCAG AA 检查。
- **原创视觉**：深林绿 + 浅苔纸色 + 荧光黄绿 + 朱砂橙；响应曲线、ϵ 记号与田野笔记式的版面，不是模板换色。

想了解设计决策，可看 [`PRODUCT.md`](PRODUCT.md) 与 [`DESIGN.md`](DESIGN.md)；日常修改不需要读它们。

> 日常改介绍、论文、项目、获奖、动态只需改 `content.js`。涉及姓名、邮箱、照片或首屏分享卡时，`index.html` 里还有几处给无 JS 访客 / 爬虫看的静态副本，以及静态的 `assets/images/og-image.png`；见文末[“静态副本与手动项”](#静态副本与手动项)。

---

## 先在本机看效果

需要 Node.js 18 或更高版本。在仓库根目录运行：

```bash
npm run dev
```

然后打开 <http://localhost:4173>。修改 `content.js` 保存后刷新页面即可看到变化。

> 不要直接双击 `index.html`：浏览器在 `file://` 下会因 CORS 拦截本地字体，页面文字能显示，但不会用上设计字体。用 `npm run dev` 或任意本地静态服务器即可。

改完之后可以先跑一次内容检查：

```bash
npm run check
```

它会检查 `content.js` 语法、必填的中英文字段、数组 / 对象类型、图示与状态枚举、重复 id、页内锚点、链接格式、本地文件与图片路径等，并给出提醒。

---

## 平时怎么改（三种方式）

### 方式 A：直接在 GitHub 网页改（最省事）

1. 打开 [content.js](https://github.com/Zhujingtao826/zhujingtao826.github.io/blob/main/content.js)。
2. 点右上角的 **铅笔图标**（Edit this file）。
3. 改文字，例如改 `"about"` 里的段落，或加一条 `"updates"`。
4. 点 **Commit changes…**，写一句说明，例如 `Update news`，再确认。
5. 等 1–3 分钟，刷新 <https://zhujingtao826.github.io/>（必要时 Ctrl+F5 强刷）。

> 小技巧：在仓库首页按键盘上的 `.`（句号）可以直接打开 GitHub 的网页版 VS Code，改起来更舒服；保存后同样要 commit。

### 方式 B：在电脑上改，再推送

```bash
# 先拉取最新版本
git pull

# 修改 content.js，本地预览
npm run dev
# 另一个终端里检查
npm run check

# 提交并发布
git add content.js
git commit -m "Update homepage content"
git push
```

### 方式 C：只改文案时，也可以不动英文

中英字段是分开的。`"zh"` 是中文，`"en"` 是英文；只改 `"zh"` 不会影响英文版，但建议两边都同步一下。只改英文同理。

---

## `content.js` 速查：什么内容在哪里

日常展示的文案、论文与链接都在 [`content.js`](content.js)。字段名不要改，值可以改。（RAG 示意图里的“问题 / 检索 / 大模型 / 回答 / 资料”几个节点词画在 `assets/js/app.js` 中，一般不需要动。）

| 想改什么 | 找这个字段 | 备注 |
| --- | --- | --- |
| 姓名、身份、学校、邮箱、GitHub、头像路径 | `profile` | 姓名会驱动页头品牌、首屏大标题与页脚；`email` 同时用于按钮和 `mailto:` 链接。改姓名时也顺手改 `index.html` 里的 `<title>` / JSON-LD 和分享图 |
| 首页研究陈述 | `hero.statement` | 2–3 行最好 |
| 首页“最新”消息 | `hero.news` | `href` 留空可取消链接 |
| 首页右侧图注 / 曲线标题 | `hero.figure` | 曲线为示意，不是实测数据 |
| 关于我的大标题与段落 | `about.lead`、`about.paragraphs` | `lead` 里可以用 `\n` 手动断行；段落是数组，可增减 |
| 研究兴趣标签 | `about.interests` | `zh` 和 `en` 各一个数组 |
| 教育、GPA、英语、课题组 | `about.education`、`about.group` | 可自行增删 `details` 数组 |
| 近况 / 最新动态 | `updates` | 通常最新放最前；每条含 `date`、`iso`（时间标签用）、`text`、可选 `href`。首屏“最新”由 `hero.news` 单独控制，两者不联动 |
| 研究方向 | `research` | 每条含标题、短句、描述、关键词、图注；`figure` 目前可选 `"observer"`、`"clustering"`、`"rag"` |
| 论文 | `publications` | **`featured: true` 的条目是重点展示的大卡片**；没有标记时默认第一篇；其余按数组顺序显示为列表行 |
| 项目与软件 | `projects` | 标签、标题、描述、可选 `meta` 与 `links` |
| 竞赛 | `awards.competitions.items` | 每条含 `year`、`title`，可选 `prize`、`note`；改完记得同步手写的 `awards.competitions.summary` |
| 奖学金与荣誉 | `awards.honors.items` | 同上；`prize` 可省略；同步 `awards.honors.summary` |
| 联系区标题与正文 | `contact.headline`、`contact.body` | 标题里的 `\n` 表示手动换行 |
| 额外链接（简历、Scholar、ORCID 等） | `profile.links` | 默认空数组；会同时出现在首屏按钮组和联系区，格式见下文 |
| 页脚格言、最后更新时间 | `footer.motto`、`meta.lastUpdated` | 更新时间也显示在页脚 |
| 导航 / 栏目标题 | `sections` | 改 `nav` 改导航，改 `title` 改大标题，改 `dek` 改右侧小引 |
| 界面按钮文字（复制、菜单等） | `ui` | 通常不需要改 |

### 改文字的几条规则

- 每个值都放在英文双引号里；若正文里要出现英文双引号，写成 `\"`，或直接用中文引号 `“ ”`。
- 条目之间用英文逗号分隔；最后一项后面加不加逗号都可以（JavaScript 两者都允许），关键是引号、逗号、括号要成对。
- 加数组项时复制一整段 `{ ... }`；加对象字段时复制整行 `"key": value,`。
- `href` / `url` 可以填 `https://…`、`mailto:…`、`#publications` 这类页内锚点，或仓库内相对路径（如 `assets/files/cv.pdf`）。不填或留空则隐藏对应按钮。
- 双语字段请保持 `{ "zh": "…", "en": "…" }` 两个键都存在；它们可以长度不同，不必逐字对应。
- 所有文案按**纯文本**显示，不解析 HTML 或 Markdown；需要链接请用 `href` / `url` 字段。换行 `\n` 在 `about.lead`、`contact.headline`、`project.title` 三处会显示成换行（BibTeX 会原样保留换行）。

改完运行 `npm run check`，大多数手误都会在本地被指出来。

---

## 常见更新示例

### 加一篇论文

在 `publications` 数组里复制下面这段，放到合适的位置：

```js
{
  "id": "short-name-2027",
  "featured": false,
  "title": "Paper Title: Subtitle",
  "authors": [
    { "name": "Jingtao Zhu", "self": true },
    { "name": "Coauthor Name" }
  ],
  "venue": "Journal or Conference Name",
  "details": { "zh": "第 1 卷 · 文章 12345 · 2027 年", "en": "Vol. 1 · Article 12345 · 2027" },
  "year": "2027",
  "status": { "zh": "已发表", "en": "Published" },
  "statusKey": "published",
  "role": { "zh": "第一作者", "en": "First author" },
  "summary": { "zh": "一两句话说明这篇论文做了什么。", "en": "One or two sentences on what the paper does." },
  "doi": "10.xxxx/xxxxx",
  "url": "https://doi.org/10.xxxx/xxxxx",
  "bibtex": "@article{zhu2027,\n  title = {Paper Title},\n  author = {Zhu, Jingtao and Coauthor, Name},\n  year = {2027}\n}"
}
```

要点：

- **重点卡片由 `featured` 决定**：把想放大的那篇设为 `"featured": true`，其余设为 `false`（或删掉该字段）。如果一篇都没标，则默认第一篇；只能有一篇是 `true`。其余论文按数组顺序显示为列表行。
- `authors` 里给本人加 `"self": true`，名字会加朱砂色下划线。
- `statusKey` 用 `"published"` 或 `"manuscript"` 控制状态标签样式。
- `venue` 和 `details` 会显示在重点卡片和列表行；没有 DOI 时可以留空 `doi` 和 `url`；没有 `bibtex` 时对应位置的“复制 BibTeX”按钮自动隐藏（重点卡片与每个列表行各自判断）。
- `id` 要独一无二（用于标题锚点），建议用英文小写和连字符。

**论文录用 / 发表后，建议同步这 4 处：**

1. `publications` 对应条目：改 `status` / `statusKey`、`details`，填入 DOI、URL、BibTeX；想把它作为大卡片就设 `"featured": true`，并把旧重点设为 `false`。
2. `research` 第一条描述（如果里面提到了论文状态）改成最新说法。
3. `hero.news` 和 `updates` 的第一条：换成新消息（两者独立，不会自动联动）。
4. `meta.lastUpdated`、`sitemap.xml` 的日期；如果首屏变了，`assets/images/og-image.png` 也要手动换；最后跑一次 `npm run check`。

### 加一个项目 / 软件

```js
{
  "id": "my-new-project",
  "tag": { "zh": "开源项目", "en": "Open-source project" },
  "title": { "zh": "项目名称", "en": "Project Name" },
  "description": { "zh": "一句话说明它是什么。", "en": "One sentence on what it is." },
  "meta": { "zh": "2027 · 个人项目", "en": "2027 · Personal project" },
  "links": [
    { "label": { "zh": "访问项目", "en": "Visit project" }, "href": "https://example.org" }
  ]
}
```

没有 `meta` 或 `links` 时，直接删除对应行即可（`links: []` 也行）。

### 加一条致谢 / 动态

```js
{
  "date": "2027.03",
  "iso": "2027-03",
  "text": { "zh": "论文被 XXX 接收。", "en": "Paper accepted at XXX." },
  "href": "https://doi.org/10.xxxx/xxxxx"
}
```

`date` 是页面上显示的格式；`iso` 是给机器读的 `<time>` 格式。`href` 可留空。`updates` 一般把最新的一条放最前面；首屏的“最新”则来自 `hero.news`，两者不会互相更新。

### 加一项获奖

```js
{
  "year": "2027",
  "title": { "zh": "比赛名称", "en": "Competition Name" },
  "prize": { "zh": "省一等奖", "en": "Provincial First Prize" }
}
```

`awards.competitions.summary` 与 `awards.honors.summary` 是手写的一句话，不会自动统计；增删奖项后请一起改。`note` 可以单独用，也可以和 `prize` 一起用。

### 把简历 / Google Scholar / ORCID 加到联系区

先在 `profile.links` 里加：

```js
"links": [
  {
    "label": { "zh": "下载简历", "en": "Download CV" },
    "href": "assets/files/cv.pdf"
  },
  {
    "label": { "zh": "Google Scholar", "en": "Google Scholar" },
    "href": "https://scholar.google.com/citations?user=xxxx"
  }
]
```

然后把 PDF 放到 `assets/files/cv.pdf`；`assets/files/` 已建好（带 `.gitkeep`），在 GitHub 网页进入该文件夹 → **Add file → Upload files** 上传即可。保存后，**首屏按钮组和联系区**都会自动多出这些按钮。

### 更新“itsayz.com”的链接

原站记录了 RAG 应用网址 `itsayz.com`。2026-12-31 检查时该域名的 HTTPS 证书不匹配，所以新版只把它作为文字保留，没有做成按钮，避免把访客带到证书警告页。证书修好后，在 `projects` 的 `rag-app` 里把 `links` 改成：

```js
"links": [
  { "label": { "zh": "访问项目", "en": "Visit project" }, "href": "https://itsayz.com" }
]
```

---

## 换照片

1. 把新照片保存为 `assets/images/portrait.jpg`，覆盖旧文件。建议比例 **4:5（宽:高）**，尺寸约 920 × 1150，文件大小控制在 300 KB 以内。
2. 在 `content.js` → `profile.photoAlt` 更新照片替代文本（给读屏器与图片加载失败时用）。
3. 首页的照片会自动裁切为 4:5，并按人物上半身构图（`object-position: 50% 23%`）。如果人物位置不合适，可在 `assets/css/style.css` 搜索 `.hero-plate__photo img` 调整 `object-position`。

**注意：** `assets/images/og-image.png` 是分享到微信 / Twitter / Slack 等时显示的预览卡，里面也嵌了照片与首屏文案。换照片或改名字后它不会自动变；可以手动替换为任意 1200 × 630 的新图，也可以不管它。

---

## 改配色 / 字体（可选）

页面的主配色集中在 [`assets/css/style.css`](assets/css/style.css) 开头的 `:root`：

```css
--forest: #0b2118;     /* 深林绿：首屏、联系区、页脚 */
--paper: #edf1e8;      /* 浅苔纸色：页面底色 */
--paper-light: #f7f9f0; /* 更亮的纸色：论文重点卡片 */
--paper-deep: #e3eade; /* 稍深的苔纸色：研究方向 / 获奖区 */
--ink: #12231b;        /* 正文墨色 */
--lime: #dafa62;       /* 荧光黄绿：强调、按钮、曲线 */
--ember: #a33a18;      /* 朱砂橙：标签、奖级、图注 */
```

改颜色时请保持对比度：纸上小字用 `--ink` / `--ink-soft`，深底小字用 `--cream` / `--cream-muted`。首屏曲线、研究示意图的线条色和部分图表内部色值直接写在 `assets/js/app.js` 的 SVG 模板与 CSS 的图表规则里（搜索 `#dafa62`、`#ff8a62`），不跟随 `:root`；只换主题色时建议保留它们。交付前已用 axe-core 检查桌面与手机的中英文页面（0 项违规）。

字体都在 `assets/fonts/`，并在 `style.css` 顶部用 `@font-face` 引入，没有网络字体请求。

**关于中文新字：** 当前中文子集只包含页面上出现过的汉字。以后在 `content.js` 里加入全新的汉字时，它们会自动回退到访客系统里的中文字体，通常仍然正常。如果希望所有新字都统一用 Noto，运行：

```bash
npm run fonts
```

它需要 Python 3、`fonttools`、`brotli`（`pip install fonttools brotli`）以及本机安装的 `NotoSerifSC-VF.ttf` / `NotoSansSC-VF.ttf` 源字体；路径不对时可用环境变量 `NOTO_SERIF_SC`、`NOTO_SANS_SC` 指定。详见 [`scripts/build-fonts.py`](scripts/build-fonts.py)。

---

## 目录结构

```text
.
├─ index.html                 页面骨架、SEO / 分享卡片 / JSON-LD
├─ content.js                 ★ 日常文案、论文、链接（单一内容源）
├─ assets/
│  ├─ css/style.css           版式、配色、响应式（设计令牌在文件顶部）
│  ├─ js/app.js               双语渲染、菜单、复制、滚动高亮
│  ├─ fonts/                  自托管 WOFF2 子集 + OFL 许可证
│  └─ images/                 肖像、favicon、1200×630 分享图
├─ scripts/
│  ├─ dev.mjs                 零依赖本地预览服务器
│  ├─ check.mjs               内容结构 / 链接 / 图片路径检查
│  └─ build-fonts.py          重新生成中文字体子集（可选）
├─ README.md                  本文件
├─ PRODUCT.md                 产品与内容原则
├─ DESIGN.md                  视觉系统与设计决策
├─ robots.txt · sitemap.xml   搜索引擎基础文件
├─ .nojekyll                  让 GitHub Pages 原样发布静态文件
└─ package.json               仅含 npm 脚本，没有任何运行时依赖
```

---

## 发布与 GitHub Pages

这个仓库就是用户站点仓库 `Zhujingtao826/zhujingtao826.github.io`：

- 发布分支：`main`
- 站点根目录：仓库根目录
- 构建：无（`.nojekyll` 已加入，GitHub Pages 会直接发布静态文件）

提交到 `main` 后，GitHub Pages 会自动重新发布，通常 1–3 分钟生效。可以在仓库的 **Settings → Pages** 确认：

> Source: Deploy from a branch → Branch: `main` → Folder: `/ (root)` → Save

如果刚提交后看不到变化：

1. 等 1–2 分钟；
2. 按 Ctrl+F5 强制刷新（GitHub Pages 的 HTML 缓存约 10 分钟）；
3. 打开 <https://github.com/Zhujingtao826/zhujingtao826.github.io/deployments> 看最新一次部署是否完成；
4. 若长时间不更新，检查仓库 **Settings → Pages** 是否仍指向 `main / (root)`。

`content.js` 在加载时会自动加时间戳绕过旧缓存；部署完成后普通刷新就能看到新文案。但社交平台爬虫、禁用 JS 的访客读取的是 `index.html` 里的静态副本，不会执行这段逻辑（见下节）。

---

## 静态副本与手动项

日常改介绍、论文、项目、获奖、动态，不需要碰下面这些。只有改**姓名、身份、邮箱、照片、首屏文案或站点地址**时，才建议一起看：

| 位置 | 为什么存在 | 何时要改 |
| --- | --- | --- |
| `index.html` 的 `<title>`、`meta description`、OG / Twitter 标签、JSON-LD | 给不执行 JS 的爬虫、首屏渲染与分享卡片看 | 改姓名、身份、首屏简介、站点地址或分享图路径时 |
| `index.html` 的 `<noscript>` | 浏览器禁用 JS 时的兜底介绍 | 改姓名、身份、方向或邮箱时 |
| `assets/images/og-image.png` | 微信 / Twitter / Slack 等社交分享的 1200×630 预览图 | 换头像或改首屏名称 / 文案时，手动替换为同尺寸新图 |
| `sitemap.xml` 的 `<lastmod>` | 告诉搜索引擎页面最后修改时间 | 大改内容后更新日期 |
| `assets/js/app.js` 的 RAG 示意图节点词 | 图表内部的 5 个短标签（问题 / 检索 / 大模型 / 回答 / 资料） | 想改示意图文字时 |
| `PRODUCT.md` / `DESIGN.md` | 设计记录，不参与页面渲染 | 做大的视觉改版时 |

JS 加载后会把 `document.title`、描述、OG/Twitter、canonical、JSON-LD 和页脚更新时间按 `content.js` 更新；但首屏初始 HTML、无 JS 访客与不执行 JS 的爬虫仍读取 `index.html` 里的静态文字，所以这两层保持一致最稳妥。

---

## 内容校对与待你确认的地方

本次重设计只使用旧站已有信息，以及 2026-12-31 可核验的公开元数据，没有编造经历。以下是具体处理：

- **已更新：** 旧站写的是 `Major Revision (2026.5.3)`。经 Crossref 与 OpenAlex 查询，*Low order and higher order ϵ type disturbance observers with faster convergence and smaller observer gain* 已正式发表于 **European Journal of Control**，Vol. 92, Article 101686, 2026 年 11 月，DOI `10.1016/j.ejcon.2026.101686`；作者为 Jingtao Zhu, Song Liang。页面状态已改为“已发表 / Published”，并加了 DOI 与 BibTeX。
- **保持原样：** DBSCAN 论文仍是“在研手稿 / Manuscript in preparation”，作者 Jingtao Zhu, Cheng Peng, Song Liang，角色“第一作者 · 导师通讯”。旧站提到的“预计 5 月底投稿”没有作为事实写进页面，因为时间已过、无法确认最新状态。等有投稿 / 录用消息后再改 `publications[1]`。
- **保持原样：** 软件著作权（登记号 `2025SR0869037`）、省级大创项目（已结题）、RAG 应用、全部竞赛与奖学金信息。竞赛按中文名称直译英文；奖学金与竞赛的一等奖数量汇总（3 项省一等奖、1 项国家三等奖）来自页面所列条目。
- **文字整理：** 旧站“视觉系别系统”按上下文写作“计算机视觉识别系统 / computer-vision recognition system”；两位导师的英文名按论文署名与常见拼写写作 `Kai Wang`、`Song Liang`。如与实际不符，直接改 `research`、`about.group` 里的对应文字即可。
- **未添加：** 简历 PDF、Google Scholar / ORCID / ResearchGate、论文 PDF、项目截图 —— 旧站没有，且没有可核验链接。可日后用 `profile.links` 或 `projects[].links` 补。
- **未沿用：** 旧站“Anything is impossible”口号（语义含糊、偏口号）、旧蓝色夜景横幅、Bootstrap / Marked / MathJax / polyfill.io 等不再需要的旧依赖。
- **照片：** 继续使用旧站原图，仅做 4:5 裁切与重新编码；没有使用 AI 生成的人像。
- **未做：** 访问统计、评论、联系表单、后端、博客。

> 如果上面任何一条与你现在的真实情况不一致，直接改 `content.js` 即可，不需要改页面结构。

---

## 设计与实现参考

选型时看过一些开源学术主页方案，最后没有整站套用：

- [luost26/academic-homepage](https://github.com/luost26/academic-homepage)：Jekyll + 数据文件，功能全，但需要 Ruby / Jekyll 构建，日常改文案门槛更高。
- [wzsyyh/luka-homepage-template](https://github.com/wzsyyh/luka-homepage-template)：零构建、温和极简，更接近通用研究者主页；视觉辨识度与个人信息结构不够贴合。
- [Galaxy-Dawn/academic-homepage-templates](https://github.com/Galaxy-Dawn/academic-homepage-templates)：多主题、`config.js` 驱动，适合快速套用；主题表达不是为本人经历定制。
- [Phospheneser/Phospheneser-awesome-academic-template](https://github.com/Phospheneser/Phospheneser-awesome-academic-template)：配置驱动、多语言、插件体系，功能多于本页所需。
- [senli1073/academic-homepage-template](https://github.com/senli1073/academic-homepage-template)：旧站的底版；其 README 在 2026-06 提示旧版本含 `polyfill.io` 依赖风险，且首页需要 Bootstrap、Marked、MathJax、js-yaml 等运行时拼装，本次全部移除。

最终采用了“**单一内容源 + 零构建 + 自托管字体**”的静态方案，并重写视觉与结构，理由是：更新只需改一个文件、不依赖构建工具或第三方 CDN、样式可完全掌控、长期维护成本最低。

**字体（均为 SIL Open Font License 1.1，许可证已随文件放入 `assets/fonts/`）：**

- Bricolage Grotesque — 拉丁标题与正文
- Noto Serif SC — 中文标题、引语与部分标签
- Noto Sans SC — 中文正文与界面
- Noto Serif Greek — 仅用于补齐 `ϵ`（U+03F5）字形

**页面行为：**

- 中 / 英切换：重新渲染全部文案，更新 `<html lang>`、标题与分享元信息；偏好写入 `localStorage`；首次默认跟随浏览器语言（中文环境为中文，其他为英文）。
- 桌面导航：滚动时高亮当前栏目；锚点滚动会避开吸顶导航。
- 移动端：折叠菜单、Esc 关闭并还焦点、外部点击关闭、点击链接后关闭。
- 复制邮箱 / BibTeX：成功时有按钮反馈、底部轻提示与读屏播报；失败时给出文案提示。
- 动态：仅首屏示意曲线做了描线动画，其余静态；`prefers-reduced-motion` 下全部停下。

---

## 常见问题

**Q：页面空白，只有页头？**  
先运行 `npm run check` 检查 `content.js` 是否缺少括号或引号；也可以打开浏览器控制台看报错。页面顶部有专门的加载失败提示。

**Q：改了中文，英文版没变？**  
这是正常的：`zh` / `en` 是两套独立文案。需要同步修改 `en`。

**Q：手机上菜单点不动？**  
先确认没有旧的 `app.js` 缓存；强制刷新。也可以清空浏览器缓存再试。

**Q：照片更新了但线上还是旧的？**  
GitHub Pages 有缓存。确认提交的是 `main` 分支、部署已完成，然后 Ctrl+F5。必要时把图片文件名改掉，并同步修改 `profile.photo`。

**Q：分享链接时预览图不是新的？**  
`og-image.png` 是静态图，不会自动生成；手动替换成新的 1200 × 630 图即可。

**Q：能不能再加一个博客 / 多页面？**  
可以，但要改 `index.html` 和 `app.js`；目前刻意保持单页与低成本维护。建议先保持现状，确有需要再增加独立静态页面。

---

## 许可

- 文本、照片与个人资料：© 祝京涛 Jingtao Zhu；除本人授权外请勿转载。
- 字体：SIL Open Font License 1.1，见 `assets/fonts/LICENSE-*.txt`。
- 站点代码：可为个人学术主页作参考；如大段复用，请保留对设计来源的说明。
