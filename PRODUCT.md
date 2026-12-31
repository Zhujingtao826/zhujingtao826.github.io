# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: 零构建静态站点（HTML + CSS + 原生 JavaScript），所有文案集中在 `content.js`，字体与图片自托管，直接由 GitHub Pages 发布。这样用户改一行文字或一篇论文后不需要安装、编译，推送即可上线。

## Users

主要访客是国内外高校教师、研究生招生老师与课题组、科研合作者、同学和竞赛伙伴。他们通常只停留几十秒到两分钟，想快速确认：这个人是谁、研究什么、有什么可信成果、如何联系。

次要访客是来了解项目与获奖经历的招聘方或同校师生。

## Product Purpose

用一个双语、可信、有辨识度的学术主页，替代 2026 年 5 月版本的旧个人简历页；让访客在首屏就理解祝京涛的研究身份，并在向下滚动时依次看到研究主线、已发表论文、在研工作、软件与项目、获奖和联系方式。网站由用户拥有的 GitHub Pages 仓库 `Zhujingtao826/zhujingtao826.github.io` 提供。

成功标准：
- 所有原有真实信息被保留并重新组织，且已核验的论文信息更新到最新状态。
- 手机与桌面都易读、可操作、可访问；无横向溢出，键盘可完成关键操作。
- 用户后续可以在 GitHub 网页上直接修改 `content.js` 完成日常更新，不需要构建工具。
- 视觉上明显区别于旧站与常见学术模板，但仍像一位严肃本科研究者的学术主页。

## Positioning

“田野里的信号笔记”：把农业院校的田野气质与控制/数据研究的信号语言放在同一张编辑式版面上。不是通用模板换色，也不是堆砌图标的作品集；视觉母题（网格点阵、响应曲线、ε 记号、田间感的纸张与墨绿）都来自本人的研究与成长背景。

## Operating Context

- 源仓库：`https://github.com/Zhujingtao826/zhujingtao826.github.io`，默认分支 `main`，GitHub Pages 用户站点。
- 用户是数据科学与大数据技术专业的本科生，熟悉基础编程，但日常更新应尽量在浏览器里完成。
- 网站部署在 GitHub Pages；无需后端、数据库、外部接口或分析脚本。
- 访客可能在国内网络环境，故不依赖 Google Fonts、jsDelivr、polyfill.io 等外部资源。

## Capabilities and Constraints

已确认：
- 单页学术主页，中英双语，默认中文，可切换并记忆语言偏好。
- 栏目：首屏、关于、研究、论文、项目、获奖、联系。
- 首屏含最新论文消息；页脚含版权、更新时间和源码入口。
- 内容由 `content.js` 一个文件驱动；可读注释和中文 `README.md` 说明如何改文字、换照片、加论文、改配色。
- 零第三方运行时依赖；字体、图像、图标均自托管。
- 支持系统“减少动态效果”偏好；键盘可访问；语义化结构。

不做：
- 不加博客、评论、登录、联系表单、访问统计或后端。
- 不编造论文录用、作者顺序、研究结果、学位、毕业年份、导师职称以外的事实。
- 不将 `itsayz.com` 作为外链按钮（当前证书异常），只保留项目名称，待用户修复后可自行添加链接。

## Brand Commitments

- 姓名：祝京涛 / Jingtao Zhu；邮箱 `c_jingtaozhu@163.com`；GitHub 用户名 `Zhujingtao826`。
- 保留旧站“Anything is impossible”的精神？该句表达有歧义且偏口号，不沿用；以研究陈述替代。
- 用户明确授权自由选择模板与设计方案，并要求之后容易自行修改。
- 原有个人照片可继续使用；旧站蓝色夜景插画不再沿用。

## Evidence on Hand

- 旧站源码快照：`C:\Users\22523\Desktop\主页\_old_repo\zhujingtao826.github.io-main`（本地产物，不进入最终仓库）。
- 原照片：`static/assets/img/photo.png`（实际为 JPEG，920 × 1279）。
- 旧站文案：`contents/home.md`、`experience.md`、`publications.md`、`awards.md`、`config.yml`。
- 论文元数据经 Crossref 与 OpenAlex 于 2026-12-31 查询核实：
  - 标题：*Low order and higher order ϵ type disturbance observers with faster convergence and smaller observer gain*
  - 作者：Jingtao Zhu, Song Liang
  - 期刊：*European Journal of Control*, Vol. 92, Article 101686, 2026
  - DOI：`10.1016/j.ejcon.2026.101686`
  - 状态：已正式发表（Crossref `published` 2026-11；OpenAlex `is_published: true`）
- 旧站列出的在准备论文、软件著作权、省级大创项目、RAG 应用、竞赛与奖学金信息，均按原文保留；未再找到独立公开佐证，不额外加戏。
- 尚缺：真实简历 PDF、Google Scholar/ORCID/ResearchGate 主页、项目截图或论文 PDF。上述内容不编造，保留可扩展字段。

## Product Principles

1. **先可信，再惊艳。** 每个视觉决定都要让研究信息更清楚，而不是压过事实。
2. **一个来源，改一处就够。** 日常文案、论文与链接集中在 `content.js`；示意图内部标签、静态 SEO/无 JS 回退、照片与分享图等少量手动项在 README 中列明。
3. **中文是母语，英文是桥。** 两种语言都完整、自然，不做机器直译的附属品。
4. **有研究者的个人气质。** 视觉语言从控制、数据和田野经验里长出来，不借用泛化的“学术模板感”。
5. **轻而稳。** 无外部字体/CDN/框架依赖，在手机、慢网和减少动态效果模式下同样成立。

## Accessibility & Inclusion

- 目标 WCAG 2.1 AA：正文对比度 ≥ 4.5:1，大字号 ≥ 3:1，可见焦点，非颜色单一指示。
- 语言切换会同步更新 `html[lang]`、按钮状态与文档标题；两种语言都提供真实内容。
- 所有图像有替代文本；装饰性 SVG 标为 `aria-hidden`，研究示意图配备可读说明。
- 主要交互目标（导航、按钮、语言切换、菜单、复制、邮箱与页脚链接）≥ 44px；正文内联链接除外；支持键盘操作、Escape 关闭移动导航；跳至正文链接。
- `prefers-reduced-motion: reduce` 下停用滚动显现与描线动画。
