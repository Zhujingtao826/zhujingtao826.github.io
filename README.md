# 祝京涛 · 学术主页

> 一个安静、简洁的三栏学术主页：白底、细分隔线、系统字体；版式参考 [minjiang.xmu.edu.cn](https://minjiang.xmu.edu.cn/)。

- **在线访问：** <https://zhujingtao826.github.io/>
- **仓库：** <https://github.com/Zhujingtao826/zhujingtao826.github.io>
- **内容文件：** [`content.js`](content.js)
- **技术：** 纯 HTML / CSS / JavaScript，无框架、无构建、无外部字体或 CDN；字体使用系统字体栈。

---

## 页面结构

只有页头 + 三栏 + 页脚：

1. **页头**：新证件照、姓名（中 / 英）、学校与专业、年级与 GPA、课题组、邮箱、GitHub、语言切换。
2. **个人简介 / About**：3 段短文。
3. **研究方向 / Research**：3 个方向。
4. **近期动态 / News**：5 条动态（按时间倒序）。
5. **页脚**：版权与“最后更新”。

右上角 **中文 / EN** 可在同一页切换；首次访问跟随浏览器语言（中文浏览器显示中文，其他显示英文），之后会记住上次选择。

---

## 以后怎么改

日常改文字、加动态、换链接，只需要改 **`content.js`**。`script.js`（渲染逻辑）和 `style.css`（版式）一般不用动。

### 方式一：直接在 GitHub 网页改（最省事）

1. 打开仓库里的 [`content.js`](https://github.com/Zhujingtao826/zhujingtao826.github.io/blob/main/content.js)。
2. 点右上角铅笔图标，改完后点 **Commit changes**。
3. 等 1–3 分钟，刷新线上页面即可；不用安装任何东西。  
   网页上无法运行 `npm run check`，所以请对照下面的字段规则和括号自查。

### 方式二：本地改、先预览（推荐大改文字时用）

需要安装过 Node.js（18 及以上）。

```powershell
npm run dev      # 打开 http://127.0.0.1:4173
npm run check    # 检查 content.js 字段、链接和图片是否存在
```

改完确认无误后提交并发布：

```powershell
git add -A
git commit -m "Update news"
git push
```

> 也可以直接双击 `index.html` 预览（Chrome 已实测可用）；如果浏览器拦截本地脚本，再用 `npm run dev`。

---

## `content.js` 速查

**双语文案字段**（如 `about`、`research`、`news[].text`、`meta.title`、`profile.role`）都写成 `{ "zh": "中文", "en": "English" }`，两种语言必须都写；姓名、邮箱、链接、日期等本来就是单一值，写普通字符串即可。

| 想改什么 | 字段 | 备注 |
|---|---|---|
| 浏览器标题、搜索描述 | `meta.title`、`meta.description` | 中英各一份；页面加载后会自动切换 |
| “最后更新” | `meta.lastUpdated` | 例如 `2026.12`，记得到期顺手改 |
| 姓名 | `profile.chineseName`、`profile.latinName` | 页头、页脚一起变 |
| 身份 / 年级 / GPA | `profile.role` | 可用 `\n` 手动断行（现在固定为两行） |
| 课题组 | `profile.meta` | 显示为灰色小字；也可用 `\n` 断行 |
| 结构化信息里的学校、身份 | `profile.affiliation`、`profile.jobTitle` | 给搜索引擎的 JSON-LD 用；一般跟随 `role` 一起改 |
| 邮箱、GitHub | `profile.email`、`profile.github` | 页头链接，改完自动可用 |
| 额外链接 | `profile.links` | 数组，默认 `[]`；见下方示例 |
| 证件照 | `profile.photo`、`profile.photo2x` | 一般只替换同名图片，不改这里 |
| 栏目名 | `sections.about.title`、`sections.research.title`、`sections.news.title` | 三个栏目固定为简介 / 研究方向 / 近期动态 |
| 个人简介段落 | `about` | 数组，一项一段；可增减 |
| 研究方向 | `research` | 数组；每项有 `title`、`description` |
| 近期动态 | `news` | 数组；每项有 `date`、`text`，可选 `iso`、`links` |
| 界面小字 | `ui` | 跳过链接、语言切换读屏文字、“最后更新”等；一般不用改 |

**文字规则**

- 全部按纯文本处理，不支持 HTML 或 Markdown；**需要换行**时在字符串里写 `\n`（在 `profile.role`、`profile.meta`、`about` 段落、`research` 的标题/说明、`news` 正文中生效）。
- 需要链接时用字段里的 `href`，不要把 `<a>` 写进正文。
- 文案里如果需要英文双引号 `"`，请写成 `\"`，或直接用中文/弯引号 `“ ”`；否则会提前结束字符串，导致 `content.js` 语法错误。最省事的是像当前文件一样用 `“ ”`、`《 》`。
- **数组**用 `[ ... ]` 包起来，每一项之间用英文逗号 `,`；最后一项后面的逗号可留可不留。
- **本地改完**建议跑一次 `npm run check`：它会指出哪个字段忘了英文、哪个链接或图片不存在、哪个 `iso` 日期格式不对；如果 `content.js` 有语法错误，它会显示出错行号与那一行代码。

### 例 1：新增一条近期动态

把这一项放在 `news` 的**最前面**（想按时间倒序的话）：

```js
{
  "date": "2027.01",
  "iso": "2027-01",
  "text": {
    "zh": "……中文一句话……",
    "en": "……English sentence……"
  },
  "links": [
    { "label": { "zh": "DOI", "en": "DOI" }, "href": "https://doi.org/..." }
  ]
},
```

- `date` 是显示在左边的日期，可写 `2027.01` 或 `2025`；`iso` 给机器读，可省略；保留时请写 `2027-01` 或 `2027`（否则检查会提醒）。
- `links` 不需要就整段删掉；`label` 的中英文可写一样。
- 带 `https://` 的链接自动在新窗口打开。

### 例 2：新增一个研究方向

在 `research` 数组里加：

```js
{
  "title": { "zh": "新方向名称", "en": "New direction" },
  "description": {
    "zh": "一两句话说明在做什么、有什么结果。",
    "en": "One or two sentences on what you work on and the result."
  }
}
```

### 例 3：新增一段个人简介

在 `about` 数组里加一项：

```js
{
  "zh": "新的一段中文。",
  "en": "A new paragraph in English."
}
```

### 例 4：加简历 / Google Scholar 链接

在 `profile.links` 里加（默认是 `[]`）：

```js
"links": [
  { "label": { "zh": "下载简历", "en": "CV" }, "href": "assets/files/cv.pdf" },
  { "label": { "zh": "Google Scholar", "en": "Google Scholar" }, "href": "https://scholar.google.com/..." }
]
```

- 本地文件放进 `assets/files/` 再写相对路径；`npm run check` 会确认文件存在。
- 简历、Scholar 等链接会显示在页头邮箱和 GitHub 之后。
- 外部链接自动新窗口打开；站内文件（如 PDF）在当前页打开。

---

## 换照片

1. 把新照片裁成 **4:5**（宽:高），分别导出为：
   - `assets/images/portrait-480x600.jpg`（480×600，普通屏）
   - `assets/images/portrait-960x1200.jpg`（960×1200，高清屏）
2. 文件名保持不变，覆盖旧文件；再改 `profile.photoAlt` 里的照片说明。
3. 如果换人 / 大换装，顺手重新做一张 `assets/images/og-image.png`（1200×630，用于微信、X 等分享预览）。

当前照片来自你这次提供的证件照，已裁成 4:5，保留头部与肩部。

---

## 改版式与颜色

所有样式在 [`style.css`](style.css) 顶部的 `:root` 变量里：

```css
--bg: #ffffff;      /* 背景 */
--ink: #1d1d1f;     /* 标题、姓名 */
--body: #2b2b2b;    /* 正文 */
--muted: #5f5f66;   /* 次要说明、研究方向描述 */
--faint: #707077;   /* 栏目英文小字、日期、页脚 */
--line: #e8e8ed;    /* 分隔线、页脚上边线 */
--rule: #d4d4da;    /* 语言切换外框、装饰圆点 */
--link: #1f4e8c;    /* 链接 */
--link-hover: #163c6e;
--photo-bg: #f5f5f5;
--hover: #f7f7f8;   /* 语言按钮悬停 */
--active: #f0f0f2;  /* 语言按钮选中 */
--selection: #e3ecf9;
--col: 180px;       /* 左栏宽 */
--gap: 44px;        /* 两栏间距 */
```

版式参考的克制感来自：白底、180px 左栏标签 + 44px 间距 + 右栏正文、系统字体、细分隔线、少量蓝色链接。**建议不要再加卡片、阴影、动画或大色块**——这版的目标就是简洁。

手机端（≤760px）自动改为单列：证件照在上，姓名和身份在下；日期单独占一行。

---

## 文件说明

```
index.html                 页面外壳、SEO / 分享元信息、无 JS 提示
content.js                 ★ 唯一日常内容源（中英双语）
style.css                  版式、颜色、手机适配
script.js                  读取 content.js 并渲染三栏、切换语言、同步页面元信息
assets/images/             证件照、分享卡片、favicon
assets/files/              放简历 PDF 等附件（目前为空）
scripts/dev.mjs            本地预览服务器（Node 内置模块）
scripts/check.mjs          内容 / 链接检查
package.json               npm run dev / npm run check
robots.txt, sitemap.xml    SEO（sitemap 的 lastmod 可手动更新）
.nojekyll                  GitHub Pages 原样发布静态文件
```

旧站（`e05e413`）与上一版多栏目设计（`13e0261`）的完整文字仍在 Git 历史里，可在 GitHub 的旧提交或 `git show 13e0261 --stat` 中查看。当前这版是精简后的三栏版本：旧站的论文、项目、软件著作权、竞赛与奖学金等已合并进简介、研究方向和动态；没有逐项罗列的细节（如 CET 成绩、其余奖项与荣誉的完整清单）如需展示，可以再加到 `about` 或 `news`。

---

## 发布与检查

- **托管：** GitHub Pages，`main` 分支根目录。推送后自动发布；通常 1–3 分钟。
- **提交前：** `npm run check` 应显示 `✓ 内容检查通过`。
- **发布后：** 用无痕窗口或加 `?v=时间` 打开线上页，确认没有看到旧缓存。
- **静态元信息：** `index.html` 里的中文标题、描述、Open Graph 和 JSON-LD 是初始页 / 无 JS 版本。页面加载后 `script.js` 会用 `content.js` 更新标题、描述、OG 标题、作者、JSON-LD（含 `profile.affiliation`、`profile.jobTitle`）；但搜索爬虫和社交平台读取的是 `index.html` 里的静态副本。如果以后改**姓名、学校、身份或首屏简介**，记得同步改 `index.html` 中对应的静态文字、`assets/images/og-image.png` 分享图及其 `alt`。
- **强制刷新：** GitHub Pages 有缓存；改完等 1–3 分钟后用 `Ctrl+F5` 或加 `?v=...` 查看。

---

## 内容口径与待确认

- **EJC 论文：** 旧站写的 “Major Revision (2026.5.3)” 已过时；已按 Crossref / OpenAlex 核实并更新为正式发表：*European Journal of Control*, Vol. 92, Article 101686, Nov 2026，DOI `10.1016/j.ejcon.2026.101686`。
- **DBSCAN 论文：** 仍是“论文正在准备中 / manuscript in preparation”，没有写成已投稿或已录用；有进展后改目前第二条研究方向（聚类与几何结构）的 `description`，并可同步在 `news` 加一条。
- **RAG 应用：** 旧站的 `itsayz.com` 在 2026-12-31 检测到 HTTPS 证书不匹配，所以这版正文只保留“检索增强大模型应用”，没有加失效链接；证书修好后可在目前第三条研究方向（视觉系统与检索增强大模型）的 `description` 末尾加网址，或在 `news` 中用 `links` 加回。
- **精简取舍：** 只保留三个栏目，删除了单独的论文列表、项目卡片、荣誉栏、技能栏和示意图；原有的关键论文（含 DOI）、软件著作权、省级大创、主要竞赛与奖学金都保留在简介 / 研究方向 / 动态里。
- **英文名：** 导师英文名沿用 `Kai Wang` / `Song Liang`；如与公开署名不同，请直接在 `content.js` 里改。
- **未添加不存在的链接：** Google Scholar、ORCID、CV PDF 等目前没有可用地址，因此没有放空按钮或占位链接；需要时按上面“例 4”添加即可。

---

*最后更新：2026-12-31*
