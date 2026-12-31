---
name: Jingtao Zhu — Academic Homepage
description: A bilingual field bulletin for a researcher working between control, data, and learning systems.
colors:
  forest-cover: "#0b2118"
  forest-deep: "#081a13"
  forest-panel: "#123528"
  sage-paper: "#edf1e8"
  sage-paper-light: "#f7f9f0"
  sage-paper-deep: "#e3eade"
  ink: "#12231b"
  ink-soft: "#3f5247"
  cream: "#f5f1e6"
  cream-muted: "#b8c6b9"
  signal-lime: "#dafa62"
  signal-lime-soft: "#e6ff86"
  annotation-ember: "#a33a18"
  plot-ember: "#ff8a62"
  plot-sage: "#9fb2a4"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Noto Sans SC, PingFang SC, sans-serif"
    fontSize: "clamp(3.8rem, 9.6vw, 9.25rem)"
    fontWeight: 650
    lineHeight: "0.82"
    letterSpacing: "-0.04em"
    fontVariation: "\"opsz\" 96, \"wdth\" 92, \"wght\" 650"
  section-title-zh:
    fontFamily: "Noto Serif SC, Songti SC, SimSun, serif"
    fontSize: "clamp(2.15rem, 4.75vw, 3.7rem)"
    fontWeight: 700
    lineHeight: "1.1"
    letterSpacing: "0.025em"
  lead-zh:
    fontFamily: "Noto Serif SC, Songti SC, SimSun, serif"
    fontSize: "clamp(1.55rem, 2.55vw, 2.28rem)"
    fontWeight: 600
    lineHeight: "1.56"
    letterSpacing: "0.012em"
  body:
    fontFamily: "Bricolage Grotesque, Noto Sans SC, PingFang SC, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.86"
    letterSpacing: "0.003em"
  label:
    fontFamily: "Bricolage Grotesque, Noto Sans SC, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 650
    lineHeight: "1.5"
    letterSpacing: "0.11em"
rounded:
  square: "0px"
  hairline: "1px"
  control: "2px"
  mark: "3px"
spacing:
  gutter: "clamp(20px, 4.2vw, 60px)"
  section-y: "clamp(72px, 9vw, 132px)"
  hero-gap: "clamp(36px, 5.6vw, 88px)"
  control-x: "18px"
  control-y: "11px"
components:
  button-primary:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.forest-cover}"
    rounded: "{rounded.control}"
    padding: "11px 18px"
    height: "48px"
  button-ghost-light:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    rounded: "{rounded.control}"
    padding: "11px 18px"
    height: "48px"
  button-ink:
    backgroundColor: "{colors.forest-cover}"
    textColor: "{colors.cream}"
    rounded: "{rounded.control}"
    padding: "11px 18px"
    height: "48px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "11px 18px"
    height: "48px"
  section-title:
    textColor: "{colors.ink}"
    typography: "{typography.section-title-zh}"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.control}"
    padding: "5px 10px"
  language-switch-active:
    backgroundColor: "{colors.signal-lime}"
    textColor: "{colors.forest-cover}"
    rounded: "{rounded.hairline}"
    height: "44px"
---

# Design System: Jingtao Zhu · 学术主页

## Overview

**Creative North Star: "田野信号笔记 / Field Bulletin"**

The page is a research bulletin written in the field and set in type: pale sage graph paper for daylight reading, a deep forest cover for the first viewport and the closing contact area, and one signal colour — a highlighter lime — reserved for the things that matter. It borrows the authority of a lab notebook (rules, figure numbers, measured labels, a typed citation block) without pretending to be a physical object. The subject is a data-science undergraduate whose work moves from disturbance observers to clustering to retrieval-augmented models; the page therefore treats plots, a lunate epsilon (ϵ), and a portrait “field plate” as the only imagery.

This is a deliberate replacement for the old blue-gradient Bootstrap template and a refusal of three defaults: the white-card academic template, the dark-neon developer portfolio, and the warm-cream + serif + terracotta AI landing page. The paper ground is a pale *sage* (#edf1e8), not cream; the orange is a dry annotation ink, never a large field; and the typography is a hard-working grotesque with Chinese editorial serif, not a decorative display serif.

**Key Characteristics:**
- Forest-ink cover and contact bookends around a pale sage paper body.
- One loud marker (lime) plus one annotation ink (ember); both carry hierarchy, never decoration alone.
- Bricolage Grotesque as the English voice; Noto Serif SC as the Chinese headline voice; Noto Sans SC underneath.
- Hairline rules, small square markers, figure plates and a single citation “offprint” instead of rounded cards.
- One authored motion: the hero error-convergence trace draws once, then the page stays still.

**Asset provenance.** Portrait: user-supplied original from the previous site (`static/assets/img/photo.png`, JPEG 920 × 1279), cropped 4:5 and re-encoded as `assets/images/portrait.jpg`; no generated portrait. Research plots: original inline SVG schematics authored for this build, explicitly labelled “概念示意，非实测数据 / Conceptual schematic · not measured data.” Icons: original 1.8 px stroke SVGs. Logo: original signal-trace mark. Share card `og-image.png`: rendered from `_research/og.html` (not shipped) at 1200 × 630 from the same design tokens, portrait and hero copy. Fonts: OFL files in `assets/fonts/`, Chinese glyphs subset by `scripts/build-fonts.py`; epsilon fallback from Noto Serif Greek.

## Colors

The palette behaves like a two-colour field print plus a marker: cool sage paper, green-black ink, highlighter lime, dry ember.

### Primary
- **Signal Lime** (#dafa62): filled primary buttons, the Chinese name, the ϵ watermark and hero trace, current navigation, focus ring on dark grounds, and the one dot that marks the latest news. Not used as body text on paper.
- **Signal Lime Soft** (#e6ff86): hover fill only.

### Secondary
- **Forest Cover** (#0b2118): masthead, hero, contact, research figure frames, publication rail.
- **Forest Panel** (#123528): the frame just inside the hero plate; hover surface for ink buttons.
- **Forest Deep** (#081a13): footer, one step below the contact area.

### Tertiary
- **Annotation Ember** (#a33a18): small text on paper — tags, figure labels, award levels, update dates, author highlight underline. #a33a18 keeps 5.38:1 on the deepest paper; do not reuse the brighter plot ember for small paper text.
- **Plot Ember** (#ff8a62): the slow DOB curve, secondary data marks and the figure-frame corner on dark.

### Neutral
- **Sage Paper** (#edf1e8): page ground. Ink on it is 14.3:1; soft ink 7.3:1.
- **Sage Paper Light** (#f7f9f0): featured publication panel only.
- **Sage Paper Deep** (#e3eade): research and awards bands, updates strip.
- **Ink** (#12231b): headings and strong copy.
- **Ink Soft** (#3f5247): body copy and quiet labels on paper (≥ 6.8:1 on both paper values).
- **Cream** (#f5f1e6), **Cream Soft** (#dde6dc), **Cream Muted** (#b8c6b9), **Plot Sage** (#9fb2a4): text and marks on forest grounds (Cream Muted is 9.5:1 on forest).

**The One Loud Marker Rule.** Lime is the only saturated fill; it appears on less than 15% of any viewport. If two things compete for lime in the same region, one of them is wrong.

**The Annotation Rule.** Ember is for reading aids attached to something else — a figure number, an award level, a date, an underlined author. It is never a hero background or a gradient.

## Typography

**Display / Latin:** `Bricolage Grotesque` variable (weight 200–800, width 75–100%, optical size 12–96), self-hosted. Used at compact 92% width with tight -0.04em tracking for the hero name and English section titles; at body sizes it is a plain, slightly quirky grotesque. Default optical sizing is left on `auto`.

**Chinese Display / Lead:** `Noto Serif SC` variable (700 for section titles, 600 for the About lead and contact headline). It supplies the editorial, printed-in-China voice that the Latin grotesque cannot. Only used for large Chinese text.

**Body / Interface:** `Noto Sans SC` variable beneath Bricolage for Chinese body, labels and buttons. The page never loads a third-party font request.

**ϵ Fallback.** Neither Noto SC file carries U+03F5. `Epsilon Fallback` (Noto Serif Greek 400/600, `unicode-range: U+03F5`) is appended to display and serif stacks so the lunate epsilon in the paper title, research copy and giant watermark always resolves consistently. Do not replace the official `ϵ` with `ε` in the publication title.

### Hierarchy
- **Hero display** (650, `clamp(3.8rem, 9.6vw, 9.25rem)`, line-height 0.82, tracking -0.04em): two lines, “Jingtao / Zhu” with 祝京涛 set inline in Noto Serif SC at `clamp(1.5rem, 2.8vw, 2.7rem)` in lime.
- **Section title** (Chinese 700 / English 650, `clamp(2.15rem, 4.75vw, 3.7rem)`, line-height 1.1 / 1.02): main language leads; the other language follows as a 0.86–0.95rem companion with its own `lang` attribute.
- **About lead** (Chinese 600, `clamp(1.55rem, 2.55vw, 2.28rem)`, 1.56; English 550, `clamp(1.65rem, 2.65vw, 2.55rem)`, 1.24): a single question, max 23em, balanced.
- **Card / row titles** (Chinese serif 700, ~1.25–2.28rem; English display 600, 1.2–2.4rem): research rows, publication rows, project titles.
- **Body** (400, 1rem, 1.86 Chinese / 1.72–1.8 English, max ~43–46em): ink-soft on paper, cream-soft on forest.
- **Label** (650, 0.72–0.8rem, tracking 0.08–0.12em): eyebrows inside facts, figure numbers, chart labels, dates, status text. Never a decorative kicker above a page heading.

**The Paired Voice Rule.** Chinese leads with the serif and English leads with the grotesque. The other language is always set smaller beside or beneath it and marked `lang`; no language is hidden or machine-translated at runtime.

## Layout

- **Container:** max 1280px; gutter `clamp(20px, 4.2vw, 60px)`. Everything aligns to the same left/right margin.
- **Header:** sticky, 72px high (64px ≤ 960px), forest ground; brand left, nav right, language switch + menu at the far right. DOM order is brand → tools → nav so a keyboard user reaches the mobile menu and then its links; CSS order places nav between brand and tools on desktop.
- **Hero:** 12-column-like split `1.18fr / 0.82fr` above 980px with `clamp(36px, 5.6vw, 88px)` gap and min-height `min(100svh - 72px, 900px)`; below 980px it becomes one column, copy first then a 400px-wide field plate. Copy occupies roughly 7 of 12 columns; the plate is max 390px.
- **Section rhythm:** `clamp(72px, 9vw, 132px)` vertical padding; section heads use a `1.24fr / 0.76fr` split above 900px and one column below. Section heads always begin with a 1px rule and 17px top padding.
- **Content grids:** About `1.32fr / 0.68fr` (one column ≤ 980px; facts become two columns then stack ≤ 760px). Research rows `0.87fr / 1.13fr` (one column ≤ 900px, figure max 560px). Publications use a 236px forest rail plus the paper body; further papers use 220px rail + body (one column ≤ 760px). Projects use 255px rail + body (one column ≤ 900px). Awards `1.1fr / 0.9fr` (one column ≤ 900px). Contact `1.24fr / 0.76fr` (one column ≤ 980px).
- **Breakpoints:** 1100, 980, 960, 900, 760, 620, 420, 350px. They exist to protect type and tables, not to add new patterns. At 320px there is no horizontal overflow.
- **Spacing character:** generous section breathing; tight 6–12px clusters inside labels; 15–20px between list rows; 24–48px around major blocks. No uniform “gap-4 everywhere”.
- **Print:** paper and ink collapse to white/black; hero plate, rails, actions and decorative layers are hidden; rows avoid breaking across pages.

## Elevation & Depth

The system is **flat printed matter**; depth comes from ground contrast, a dark rail against light paper, and overlapping only where a figure sits on the hero cover. There is no generic card shadow.

**Shadow Vocabulary**
- `0 30px 70px -34px rgba(0,0,0,0.65)` — the hero portrait plate only, anchoring it on the forest cover.
- `0 20px 36px rgba(0,0,0,0.24)` — the open mobile navigation sheet.
- `0 12px 34px rgba(0,0,0,0.28)` — the copy confirmation toast.

**Rules:** Never put a soft shadow on paper sections. Use 1px rules and full borders to separate. No glass/blur, no gradient text, no glow. The hero plate’s small lime corner brackets are measurement marks, not decoration.

## Shapes

- **Radius:** 0px for plates, panels, figures and section blocks; 2px for buttons, tags, timeline marks, toast and inputs; 3px for the brand mark/favicon; circles only for dots, the ϵ-font dot and avatar-free indicators.
- **Borders:** 1px low-opacity ink on paper (`rgba(18,35,27,.16)` quiet, `.42` strong); 1px cream at 16–34% on forest. Section heads use a single top rule; publication rail and featured paper use a full enclosed border.
- **Markers:** small squares carry hierarchy: 9px ember square next to section titles, 7px lime/ember squares in fact labels, 6px project dots, 6px bullet for current mobile nav. The hero uses 15px lime corner brackets and 17px ember bracket on figure frames.
- **No pill-heavy language.** Status tags are rectangular 2px chips; the only circular shapes are literal dots and the signal curve’s endpoints.
- **Photo:** 4:5 crop, object-position 50% 23%, slight desaturation; plate padding 9px, no rounding.

## Components

**Buttons** — rectangular, 48px min-height, 2px radius, 11px 18px padding, 600 weight, 9px icon gap. `primary` = lime on forest; `ghost-light` = transparent + cream border on forest (used in hero, contact); `ink` = forest on paper (Read the paper); `outline` = transparent + ink border (Copy BibTeX, 44px `btn--small` variant in publication rows). Hover shifts icon 2px and adjusts fill; active translates 1px; focus-visible is a 2px ember ring on paper or lime ring on dark; copied state fills lime with forest text. No disabled state is needed on the static page.

**Language switch** — bordered two-button group, 44 × 44px targets, 2px gap; active is lime with forest text; inactive is cream on transparent. Accessible names include the visible “中”/“EN” plus the full action (e.g. “EN — Switch to English”) and `aria-pressed`.

**Navigation** — desktop: 0.89rem cream-soft links with 44px target and an animated 1.5px lime underline; current section gets `aria-current="location"` and lime text. Mobile: under 960px the same DOM becomes an absolute forest sheet, 52px rows, hairline dividers, current marker; off-canvas via visibility + opacity + transform, not display. Menu button shows “菜单/Menu” → “关闭/Close”, 44px, two-line icon morphing to X. Escape closes and returns focus; outside click and link click close.

**Hero field plate** — a portrait (4:5) above a dark signal strip, enclosed by a 1px panel and 9px padding, with four small lime corner brackets. The strip contains a legend (`DOB`, `ϵ-DOB`), a dashed disturbance marker `d(t)`, a slow ember response and a fast lime response. The lime path draws once with a 1.7s ease-out, followed by its end dot; reduced motion shows the completed plot. Caption pattern: `图 01` / `Fig. 01` in lime or ember, description in cream-soft/ink-soft, schematic note on its own line.

**Section heading** — top rule, ember square, large Chinese serif or English grotesque title, small other-language companion, right-aligned 38ch dek on desktop (left below 900px). Titles wrap but never orphan a single character; shared heading IDs power `aria-labelledby`.

**Updates band** — paper-deep strip under the hero: 150px label column + three equal items with left hairlines on desktop; stacked with top rules on mobile. Dates use ember tabular figures and 0.72rem; text is 0.83–0.86rem ink. Each item may link; the icon is 14px.

**Fact ledger** — 2px top rule, 7px coloured square + tracked label, serif/display organisation, small period, dotted-leader GPA/English rows. No boxes, no icons. In the 980px breakpoint the two blocks become two columns then stack.

**Research row** — dark 1px-bordered figure panel with 8px padding and an ember corner bracket; SVG at 420 × 250, dot-grid background, three authored schematic modes (observer / clustering / RAG). Caption below with ember figure number. Right column: title, ember tagline, body copy, 2px outlined keyword tags. Rows are separated by one hairline; first and last rows drop outer padding.

**Publication offprint** — full 1px ink border; forest rail (venue, oversized lime year, volume/article/date, status + role) beside a light paper body (title, authors, summary, actions, DOI). The first author name is bold with a 2px ember underline. `doi`/`url` generate the Read the paper button; `bibtex` generates the Copy BibTeX button. `featured: true` selects the offprint (otherwise the first entry); further publications are border-top rows with a status/year/role rail and the same optional venue, link and BibTeX actions; no boxes.

**Project row** — border-top/bottom ledger; left rail with small outlined tag (coloured square: lime, ember, ink across rows) and optional mono meta; right body with serif/display title, body copy and optional inline links. All links have visible text; external links get an arrow and hidden “opens in a new tab” text.

**Award ledger** — two column groups with 2px ink top rule, serif group title, ember summary, and rows: 86px tabular year + name + optional ember prize line. No medals, icons or badges; the wording carries the achievement.

**Contact block** — forest ground with a low-opacity dot grid and a single wide decaying trace at the bottom; small lime ϵ mark, large two-line headline (Chinese serif with manual break; English grotesque), cream-soft body, right column with 1px top rule, lime email link, copy button, GitHub button and optional `profile.links`. The contact area flows directly into the deeper forest footer.

**Toast + live region** — bottom-centre forest toast with lime text, 2px radius, appears 2.4s on copy; a visually hidden `role="status"` mirrors the same message so assistive tech hears it. Toast itself is `aria-hidden`.

**Footer** — deeper forest, brand mark + motto on the left, copyright/last-updated/links on the right; stacks left-aligned ≤ 760px.

## Do's and Don'ts

### Do:
- **Do** keep all editable copy, links and dates in `content.js`; keep node identifiers (`id`, `statusKey`, array order) stable when editing copy.
- **Do** write both `zh` and `en` for every bilingual field; let Chinese lead in serif and English lead in grotesque where the layout calls for it.
- **Do** use the existing tokens — forest `#0b2118`, paper `#edf1e8`, lime `#dafa62`, ember `#a33a18` — and preserve ≥ 4.5:1 for small text.
- **Do** keep the first publication featured and label self-authorship with `"self": true`.
- **Do** use the authored figure modes (`observer`, `clustering`, `rag`) or add a new matching SVG in `assets/js/app.js`; keep the “概念示意” note when the plot is not measured data.
- **Do** preserve alt text, `aria-label`s, keyboard order, the skip link, Escape-to-close and focus return.
- **Do** run `npm run check`, verify at 1440 / 768 / 390 (and ideally 320), and test a language switch after copy or layout changes.

### Don't:
- **Don't** add rounded SaaS cards, soft card shadows, glassmorphism, gradient text, glow, emoji icons, or a hero-metric strip.
- **Don't** add a decorative kicker above a section heading; the second language companion and real metadata labels are the only small type above/next to titles.
- **Don't** introduce Google Fonts, jsDelivr, polyfill.io or any third-party runtime request; all fonts and images are local.
- **Don't** write invented facts, degree names, graduation dates, author roles, paper results, or links. The DBSCAN manuscript, `itsayz.com` certificate issue and missing CV/Scholar links are documented in `README.md`.
- **Don't** turn ϵ into ε in the paper title; keep the lunate glyph and its `Epsilon Fallback` face.
- **Don't** use bright `#ff8a62` as small text on paper; it is a plot colour only. Use `#a33a18`.
- **Don't** use more than one authored motion moment; the only on-load animation is the hero trace. Reduced motion must always leave content fully visible.
- **Don't** make the hero plate larger than 390px or reintroduce a big full-width banner image; the portrait + plotted strip is the identity.
