#!/usr/bin/env node
/**
 * Content sanity check — no dependencies.
 * Run: npm run check
 *
 * Catches the mistakes that are easy to make while editing content.js:
 * syntax errors, missing bilingual fields, wrong array/object shapes,
 * unknown diagram/status keys, duplicate ids, broken anchors or local files,
 * invalid DOI/email formats, and stale "featured" flags.
 */

import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const fails = [];
const warns = [];
const fail = (message) => fails.push(message);
const warn = (message) => warns.push(message);

let content;
try {
  const code = readFileSync(resolve(root, 'content.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: 'content.js', timeout: 1500 });
  content = sandbox.window.SITE_CONTENT;
} catch (error) {
  console.error(`\n✗ content.js 有语法错误：\n  ${error.message}\n`);
  console.error('  常见原因：少了引号 / 逗号 / 花括号，或最后一项后面多了不配对的符号。\n');
  process.exit(1);
}

if (!content || typeof content !== 'object' || Array.isArray(content)) {
  console.error('✗ content.js 没有生成 window.SITE_CONTENT。');
  process.exit(1);
}

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isPair = (value) => isObject(value) && typeof value.zh === 'string' && typeof value.en === 'string';
const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;

function requirePair(value, label, { allowEmpty = false } = {}) {
  if (!isPair(value)) {
    fail(`${label} 需要同时有 zh 与 en 两个字段。`);
    return false;
  }
  if (!allowEmpty && (!value.zh.trim() || !value.en.trim())) {
    fail(`${label} 的 zh 或 en 为空。`);
    return false;
  }
  return true;
}

function requireArray(value, label, { min = 0 } = {}) {
  if (!Array.isArray(value)) {
    fail(`${label} 应该是数组（用 [ ... ] 包起来）。`);
    return [];
  }
  if (value.length < min) fail(`${label} 至少需要 ${min} 项。`);
  return value;
}

function checkOptionalStringOrPair(value, label) {
  if (value == null || value === '') return;
  if (typeof value === 'string') return;
  if (!isPair(value)) fail(`${label} 应该是字符串，或 { "zh": "…", "en": "…" } 形式。`);
}

const ALLOWED_ANCHORS = new Set(['top', 'updates', 'about', 'research', 'publications', 'projects', 'awards', 'contact', 'main']);

function checkHref(value, label) {
  if (value == null || value === '') return;
  if (typeof value !== 'string') {
    fail(`${label} 应该是字符串链接。`);
    return;
  }
  if (value.startsWith('#')) {
    if (value.length > 1 && !ALLOWED_ANCHORS.has(value.slice(1))) {
      warn(`${label} 指向未知的页内锚点：${value}（可用：#about #research #publications #projects #awards #contact #updates #top）`);
    }
    return;
  }
  if (value.startsWith('mailto:')) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.slice(7))) fail(`${label} 的 mailto 地址格式不正确：${value}`);
    return;
  }
  if (/^https?:\/\//i.test(value)) {
    try {
      const u = new URL(value);
      if (!u.hostname) fail(`${label} 不是完整网址：${value}`);
    } catch (_) {
      fail(`${label} 不是有效网址：${value}`);
    }
    if (/^http:\/\//i.test(value)) warn(`${label} 使用了 http，建议改为 https：${value}`);
    return;
  }
  const isRelative = !/^[a-z][a-z0-9+.-]*:/i.test(value) && !value.startsWith('//');
  if (isRelative && !value.includes('..')) {
    const cleanPath = value.split('#')[0].split('?')[0];
    if (cleanPath && !existsSync(resolve(root, cleanPath))) {
      fail(`${label} 指向的本地文件不存在：${value}`);
    }
    return;
  }
  fail(`${label} 是不支持的链接（仅允许 http(s)、mailto、页内锚点或仓库内相对路径）：${value}`);
}

const requiredTop = ['meta', 'ui', 'sections', 'profile', 'hero', 'about', 'updates', 'research', 'publications', 'projects', 'awards', 'contact', 'footer'];
requiredTop.forEach((key) => {
  if (!(key in content)) fail(`缺少顶层字段：${key}`);
});

/* ---------------------------- meta + head ---------------------------- */

if (content.meta) {
  requirePair(content.meta.title, 'meta.title');
  requirePair(content.meta.description, 'meta.description');
  requirePair(content.meta.ogImageAlt, 'meta.ogImageAlt');
  if (!isNonEmptyString(content.meta.url)) fail('meta.url 为空（应为站点完整地址）。');
  if (content.meta.url && !/^https:\/\/[^\s/]+\//.test(content.meta.url)) warn('meta.url 建议填 https:// 开头的完整站点地址。');
  if (!isNonEmptyString(content.meta.ogImage)) fail('meta.ogImage 为空。');
  if (!/^\d{4}\.\d{2}$/.test(content.meta.lastUpdated || '')) warn('meta.lastUpdated 建议使用 2026.12 这种格式。');
  checkHref(content.meta.ogImage, 'meta.ogImage');
}

/* ---------------------------- profile ---------------------------- */

if (content.profile) {
  const p = content.profile;
  requirePair(p.name, 'profile.name');
  if (!isNonEmptyString(p.latinName)) fail('profile.latinName 为空（首屏英文名用）。');
  if (!isNonEmptyString(p.chineseName)) fail('profile.chineseName 为空（首屏中文名用）。');
  requirePair(p.role, 'profile.role');
  requirePair(p.affiliation, 'profile.affiliation');
  requirePair(p.photoAlt, 'profile.photoAlt');
  if (!isNonEmptyString(p.email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) fail('profile.email 格式不正确。');
  checkHref(p.github, 'profile.github');
  checkHref(p.photo, 'profile.photo');
  if (p.links !== undefined) {
    requireArray(p.links, 'profile.links').forEach((link, index) => {
      if (!isObject(link)) return fail(`profile.links[${index}] 应该是对象。`);
      requirePair(link.label, `profile.links[${index}].label`);
      checkHref(link.href, `profile.links[${index}].href`);
    });
  }
}

/* ---------------------------- sections / hero ---------------------------- */

const sectionIds = ['about', 'research', 'publications', 'projects', 'awards', 'contact'];
sectionIds.forEach((id) => {
  const section = content.sections?.[id];
  if (!section) {
    fail(`sections 缺少 ${id}`);
    return;
  }
  requirePair(section.nav, `sections.${id}.nav`);
  requirePair(section.title, `sections.${id}.title`);
  checkOptionalStringOrPair(section.dek, `sections.${id}.dek`);
});

if (content.hero) {
  const h = content.hero;
  requirePair(h.statement, 'hero.statement');
  requirePair(h.news?.label, 'hero.news.label');
  requirePair(h.news?.text, 'hero.news.text');
  requirePair(h.figure?.label, 'hero.figure.label');
  requirePair(h.figure?.title, 'hero.figure.title');
  requirePair(h.figure?.caption, 'hero.figure.caption');
  checkHref(h.news?.href, 'hero.news.href');
}

/* ---------------------------- about ---------------------------- */

if (content.about) {
  const a = content.about;
  requirePair(a.lead, 'about.lead');
  const paragraphs = requireArray(a.paragraphs, 'about.paragraphs', { min: 1 });
  paragraphs.forEach((paragraph, index) => requirePair(paragraph, `about.paragraphs[${index}]`));

  if (!isObject(a.interests)) {
    fail('about.interests 应该是 { "zh": [...], "en": [...] }。');
  } else {
    ['zh', 'en'].forEach((lang) => {
      if (!Array.isArray(a.interests[lang]) || !a.interests[lang].length) {
        fail(`about.interests.${lang} 应为非空数组。`);
      } else if (a.interests[lang].some((item) => !isNonEmptyString(item))) {
        fail(`about.interests.${lang} 里有空项或非字符串项。`);
      }
    });
  }

  const edu = a.education;
  if (!isObject(edu)) {
    fail('about.education 缺失或格式不对。');
  } else {
    ['label', 'school', 'program', 'period'].forEach((key) => requirePair(edu[key], `about.education.${key}`));
    const details = requireArray(edu.details, 'about.education.details');
    details.forEach((detail, index) => {
      if (!isObject(detail)) return fail(`about.education.details[${index}] 应该是对象。`);
      requirePair(detail.label, `about.education.details[${index}].label`);
      if (!isNonEmptyString(detail.value)) fail(`about.education.details[${index}].value 为空。`);
    });
  }

  const group = a.group;
  if (!isObject(group)) {
    fail('about.group 缺失或格式不对。');
  } else {
    ['label', 'name', 'period', 'focus'].forEach((key) => requirePair(group[key], `about.group.${key}`));
  }
}

/* ---------------------------- updates ---------------------------- */

if (!Array.isArray(content.updates)) {
  fail('updates 应该是数组（最新一条放最前面）。');
} else {
  content.updates.forEach((item, index) => {
    if (!isObject(item)) return fail(`updates[${index}] 应该是对象。`);
    requirePair(item.text, `updates[${index}].text`);
    if (!isNonEmptyString(item.date)) fail(`updates[${index}].date 为空。`);
    if (item.iso !== undefined && !/^\d{4}(-\d{2})?$/.test(item.iso)) {
      warn(`updates[${index}].iso 建议写成 2027-03 或 2027；当前为 ${item.iso}。`);
    } else if (item.iso === undefined) {
      warn(`updates[${index}] 没有 iso 字段，<time> 会直接使用 date（建议补上，如 "iso": "2027-03"）。`);
    }
    checkHref(item.href, `updates[${index}].href`);
  });
}

/* ---------------------------- research ---------------------------- */

const researchIds = new Set();
const ALLOWED_FIGURES = new Set(['observer', 'clustering', 'rag']);
const research = Array.isArray(content.research) ? content.research : [];
if (!Array.isArray(content.research) || research.length < 1) fail('research 至少要有一条。');
research.forEach((item, index) => {
  const label = `research[${index}]`;
  if (!isObject(item)) return fail(`${label} 应该是对象。`);
  requirePair(item.title, `${label}.title`);
  requirePair(item.tagline, `${label}.tagline`);
  requirePair(item.description, `${label}.description`);
  requirePair(item.figureCaption, `${label}.figureCaption`);
  if (!isNonEmptyString(item.id)) fail(`${label} 缺少 id。`);
  else if (researchIds.has(item.id)) fail(`${label}.id 与前面的条目重复：${item.id}`);
  else researchIds.add(item.id);
  if (!ALLOWED_FIGURES.has(item.figure)) {
    fail(`${label}.figure 只能是 ${[...ALLOWED_FIGURES].join(' / ')}（当前：${item.figure}）。`);
  }
  if (!isObject(item.keywords) || !Array.isArray(item.keywords.zh) || !Array.isArray(item.keywords.en)) {
    fail(`${label}.keywords 需要 zh 与 en 两个数组。`);
  }
});

/* ---------------------------- publications ---------------------------- */

const pubIds = new Set();
const publications = Array.isArray(content.publications) ? content.publications : [];
if (!Array.isArray(content.publications) || publications.length < 1) fail('publications 至少要有一条。');
let featuredCount = 0;
publications.forEach((pub, index) => {
  const label = `publications[${index}]`;
  if (!isObject(pub)) return fail(`${label} 应该是对象。`);
  if (!isNonEmptyString(pub.title)) fail(`${label}.title 为空。`);
  if (!isNonEmptyString(pub.id)) fail(`${label} 缺少 id。`);
  else if (pubIds.has(pub.id)) fail(`${label}.id 与前面的条目重复：${pub.id}`);
  else pubIds.add(pub.id);
  if (!Array.isArray(pub.authors) || !pub.authors.length) {
    fail(`${label}.authors 应为非空数组。`);
  } else {
    pub.authors.forEach((author, authorIndex) => {
      if (!isObject(author) || !isNonEmptyString(author.name)) fail(`${label}.authors[${authorIndex}].name 为空。`);
    });
    if (!pub.authors.some((author) => author && author.self)) warn(`${label} 没有标记 self: true 的作者，页面上不会突出显示你的名字。`);
  }
  requirePair(pub.status, `${label}.status`);
  requirePair(pub.role, `${label}.role`);
  requirePair(pub.details, `${label}.details`);
  requirePair(pub.summary, `${label}.summary`);
  checkOptionalStringOrPair(pub.venue, `${label}.venue`);
  if (pub.statusKey !== undefined && !['published', 'manuscript'].includes(pub.statusKey)) {
    fail(`${label}.statusKey 只能是 "published" 或 "manuscript"（当前：${pub.statusKey}）。`);
  }
  if (pub.featured !== undefined && typeof pub.featured !== 'boolean') fail(`${label}.featured 应为 true 或 false。`);
  if (pub.featured === true) featuredCount += 1;
  if (pub.doi && !/^10\.\d{4,9}\/\S+$/.test(pub.doi)) fail(`${label}.doi 格式可疑：${pub.doi}`);
  if (pub.doi && pub.url && !pub.url.includes(pub.doi)) warn(`${label}.url 与 doi 不一致，请确认。`);
  checkHref(pub.url, `${label}.url`);
  if (pub.bibtex !== undefined && pub.bibtex !== '' && !String(pub.bibtex).includes('@')) warn(`${label}.bibtex 看起来不像 BibTeX（缺少 @）。`);
});

if (publications.length) {
  if (featuredCount > 1) fail(`publications 里有 ${featuredCount} 条 featured: true；只能把一篇设为重点展示的大卡片。`);
  if (featuredCount === 0) warn('publications 里没有 featured: true；目前默认第一篇作为重点展示。想换重点文章，就把目标条目的 featured 设为 true，其余设为 false。');
}

/* ---------------------------- projects ---------------------------- */

const projectIds = new Set();
const projects = Array.isArray(content.projects) ? content.projects : [];
if (!Array.isArray(content.projects) || projects.length < 1) fail('projects 至少要有一条。');
projects.forEach((project, index) => {
  const label = `projects[${index}]`;
  if (!isObject(project)) return fail(`${label} 应该是对象。`);
  requirePair(project.tag, `${label}.tag`);
  requirePair(project.title, `${label}.title`);
  requirePair(project.description, `${label}.description`);
  checkOptionalStringOrPair(project.meta, `${label}.meta`);
  if (project.id !== undefined) {
    if (!isNonEmptyString(project.id)) fail(`${label}.id 不应为空。`);
    else if (projectIds.has(project.id)) fail(`${label}.id 与前面的项目重复：${project.id}`);
    else projectIds.add(project.id);
  }
  if (project.links !== undefined) {
    requireArray(project.links, `${label}.links`).forEach((link, linkIndex) => {
      if (!isObject(link)) return fail(`${label}.links[${linkIndex}] 应该是对象。`);
      requirePair(link.label, `${label}.links[${linkIndex}].label`);
      checkHref(link.href, `${label}.links[${linkIndex}].href`);
    });
  }
});

/* ---------------------------- awards ---------------------------- */

['competitions', 'honors'].forEach((key) => {
  const group = content.awards?.[key];
  if (!isObject(group)) {
    fail(`awards 缺少 ${key}`);
    return;
  }
  requirePair(group.label, `awards.${key}.label`);
  requirePair(group.summary, `awards.${key}.summary`);
  const items = requireArray(group.items, `awards.${key}.items`, { min: 1 });
  items.forEach((item, index) => {
    const label = `awards.${key}.items[${index}]`;
    if (!isObject(item)) return fail(`${label} 应该是对象。`);
    requirePair(item.title, `${label}.title`);
    if (!isNonEmptyString(item.year)) fail(`${label}.year 为空。`);
    if (item.prize !== undefined) requirePair(item.prize, `${label}.prize`);
    if (item.note !== undefined) requirePair(item.note, `${label}.note`);
  });
});

/* ---------------------------- contact + footer + ui ---------------------------- */

if (content.contact) {
  requirePair(content.contact.headline, 'contact.headline');
  requirePair(content.contact.body, 'contact.body');
  requirePair(content.contact.emailNote, 'contact.emailNote');
  requirePair(content.contact.githubLabel, 'contact.githubLabel');
}
if (content.footer) requirePair(content.footer.motto, 'footer.motto');

['skip', 'navLabel', 'menuOpen', 'menuClose', 'language', 'emailMe', 'readPaper', 'copyEmail', 'emailCopied', 'copyBibtex', 'bibtexCopied', 'copyFailed', 'viewPaper', 'backToTop', 'lastUpdated', 'viewSource', 'external', 'figure', 'updates', 'interests', 'schematic'].forEach((key) => {
  requirePair(content.ui?.[key], `ui.${key}`);
});
checkHref(content.profile?.github, 'profile.github');

/* ---------------------------- generic link walk ---------------------------- */

function walk(value, path) {
  if (value == null) return;
  if (Array.isArray(value)) {
    value.forEach((entry, index) => walk(entry, `${path}[${index}]`));
    return;
  }
  if (typeof value !== 'object') return;
  for (const [key, child] of Object.entries(value)) {
    if (key === 'href' || key === 'url') checkHref(child, `${path}.${key}`);
    walk(child, `${path}.${key}`);
  }
}
walk(content, 'content');

/* ---------------------------- assets, placeholders, stats ---------------------------- */

[content.profile?.photo, content.meta?.ogImage].forEach((path, index) => {
  if (path && !existsSync(resolve(root, path))) fail(`${index === 0 ? 'profile.photo' : 'meta.ogImage'} 指向的图片不存在：${path}`);
});

const serialized = JSON.stringify(content);
if (/lorem ipsum|TODO|FIXME|example\.com/i.test(serialized)) warn('内容中出现了 Lorem / TODO / FIXME / example.com 等占位词，请确认。');

const cjkCount = (serialized.match(/[\u4e00-\u9fff]/g) || []).length;
const englishCount = (serialized.match(/[A-Za-z]/g) || []).length;

console.log('\n祝京涛 · 学术主页内容检查');
console.log('────────────────────────────────');
console.log(`  研究方向      ${research.length}`);
console.log(`  论文          ${publications.length}`);
console.log(`  项目          ${projects.length}`);
console.log(`  竞赛 / 荣誉   ${content.awards?.competitions?.items?.length ?? 0} / ${content.awards?.honors?.items?.length ?? 0}`);
console.log(`  动态          ${Array.isArray(content.updates) ? content.updates.length : 0}`);
console.log(`  文本量        中文 ${cjkCount} 字 · 英文 ${englishCount} 字符`);
console.log('────────────────────────────────');

if (warns.length) {
  console.log(`\n提醒 (${warns.length})：`);
  warns.forEach((message) => console.log(`  · ${message}`));
}

if (fails.length) {
  console.error(`\n✗ 发现 ${fails.length} 个问题：`);
  fails.forEach((message) => console.error(`  · ${message}`));
  console.error('\n请修正 content.js 后重新运行 npm run check。\n');
  process.exit(1);
}

console.log('\n✓ 内容结构检查通过。可以运行 npm run dev 预览，或直接提交。\n');
