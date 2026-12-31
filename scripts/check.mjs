#!/usr/bin/env node
/**
 * 轻量内容检查：在提交前发现 content.js 中常见的漏写、错字和失效链接。
 * 用法：npm run check
 */

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, join, dirname, isAbsolute } from 'node:path';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const info = [];

function fail(message) {
  errors.push(message);
}

function isPlainObject(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function isPair(value) {
  return isPlainObject(value) &&
    typeof value.zh === 'string' && value.zh.trim().length > 0 &&
    typeof value.en === 'string' && value.en.trim().length > 0;
}

function isText(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function checkPair(value, path) {
  if (!isPair(value)) {
    fail(`${path} 需要同时有非空的中文（zh）和英文（en），例如 { zh: "……", en: "……" }。`);
    return false;
  }
  return true;
}

// GitHub Pages 区分大小写；Windows 的 existsSync 不区分，所以逐级核对文件名。
function checkLocalFile(value, path) {
  let localPath;
  try {
    localPath = decodeURIComponent(value.split('#')[0].split('?')[0]);
  } catch (error) {
    fail(`${path} 的路径包含无效的转义字符：${value}`);
    return;
  }
  if (isAbsolute(localPath) || /^[A-Za-z]:/.test(localPath)) {
    fail(`${path} 请使用站内相对路径（例如 assets/files/cv.pdf），不要用电脑上的绝对路径：${value}`);
    return;
  }
  const parts = localPath.replace(/\\/g, '/').split('/').filter((part) => part && part !== '.');
  if (!parts.length || parts.includes('..')) {
    fail(`${path} 的路径不正确：${value}`);
    return;
  }
  let current = root;
  for (const part of parts) {
    let entries;
    try {
      entries = readdirSync(current);
    } catch (error) {
      fail(`${path} 指向的目录不存在：${value}`);
      return;
    }
    if (!entries.includes(part)) {
      const loose = entries.find((entry) => entry.toLowerCase() === part.toLowerCase());
      fail(loose
        ? `${path} 的大小写不一致：磁盘上是 “${loose}”，链接里写的是 “${part}”。GitHub Pages 区分大小写。`
        : `${path} 指向的本地文件不存在：${value}`);
      return;
    }
    current = join(current, part);
  }
  if (!statSync(current).isFile()) {
    fail(`${path} 指向的是文件夹，不是文件：${value}（例如简历应写到具体文件 assets/files/cv.pdf）。`);
  }
}

function checkHref(href, path) {
  if (!isText(href)) {
    fail(`${path} 缺少链接地址。`);
    return;
  }
  const value = href.trim();
  if (/^https?:\/\//i.test(value) || /^mailto:/i.test(value) || /^tel:/i.test(value)) return;
  if (/^(javascript|data):/i.test(value)) {
    fail(`${path} 使用了不安全的链接协议，请改用 https:// 或站内文件路径。`);
    return;
  }
  if (value.startsWith('#')) return;

  // Anything else is a local file.
  checkLocalFile(value, path);
}

function syntaxErrorDetail(error, code) {
  const stack = String(error && error.stack ? error.stack : '');
  const match = stack.match(/content\.js:(\d+)(?::(\d+))?/);
  if (!match) return error.message;
  const lineNo = Number(match[1]);
  const colNo = Number(match[2] || 1);
  const sourceLine = code.split(/\r?\n/)[lineNo - 1] || '';
  const indent = sourceLine.length - sourceLine.trimStart().length;
  return `第 ${lineNo} 行附近有语法错误：${error.message}\n    第 ${lineNo} 行：${sourceLine.trim()}\n    ${' '.repeat(Math.max(0, colNo - 1 - indent))}^`;
}

function validate() {
  const requiredFiles = ['index.html', 'style.css', 'script.js', 'content.js', 'assets/images/og-image.png', 'assets/images/favicon.svg'];
  for (const file of requiredFiles) {
    if (!existsSync(join(root, file))) fail(`缺少文件：${file}`);
  }

  let content;
  let code = '';
  try {
    code = readFileSync(join(root, 'content.js'), 'utf8');
    const sandbox = { window: {} };
    vm.runInNewContext(code, sandbox, { filename: 'content.js', timeout: 1000 });
    content = sandbox.window.SITE_CONTENT;
  } catch (error) {
    fail(`content.js 无法解析，${syntaxErrorDetail(error, code)}`);
    return null;
  }
  if (!isPlainObject(content)) {
    fail('content.js 里没有找到 SITE_CONTENT 对象。');
    return null;
  }
  return content;
}

const c = validate();

if (c) {
  // meta
  if (!isPlainObject(c.meta)) {
    fail('meta 应该是对象。');
  } else {
    checkPair(c.meta.title, 'meta.title');
    checkPair(c.meta.description, 'meta.description');
    if (!isText(c.meta.lastUpdated)) fail('meta.lastUpdated 应该是类似 "2026.12" 的字符串。');
  }

  // ui
  if (!isPlainObject(c.ui)) {
    fail('ui 应该是对象。');
  } else {
    for (const key of ['skip', 'language', 'lastUpdated', 'external', 'education']) {
      checkPair(c.ui[key], `ui.${key}`);
    }
    for (const key of ['switchToZh', 'switchToEn']) {
      if (!isText(c.ui[key])) fail(`ui.${key} 应该是非空字符串。`);
    }
  }

  // profile
  if (!isPlainObject(c.profile)) {
    fail('profile 应该是对象。');
  } else {
    const p = c.profile;
    for (const key of ['chineseName', 'latinName']) {
      if (!isText(p[key])) fail(`profile.${key} 应该是非空字符串。`);
    }
    checkPair(p.affiliation, 'profile.affiliation');
    checkPair(p.jobTitle, 'profile.jobTitle');
    if (!Array.isArray(p.education) || p.education.length === 0) {
      fail('profile.education 应该是非空数组，每一项是一条教育经历（period + text）。');
    } else {
      p.education.forEach((item, i) => {
        if (!isPlainObject(item)) {
          fail(`profile.education[${i}] 应该是 { period, text } 对象。`);
          return;
        }
        if (!isText(item.period)) fail(`profile.education[${i}].period 应该是日期文字，例如 "2027.06–"。`);
        checkPair(item.text, `profile.education[${i}].text`);
      });
    }
    if (!isText(p.email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) fail('profile.email 格式不正确。');
    if (!isText(p.github) || !/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/?$/.test(p.github)) fail('profile.github 应该是 https://github.com/你的用户名 的形式。');
    checkPair(p.photoAlt, 'profile.photoAlt');
    for (const key of ['photo', 'photo2x']) {
      if (!isText(p[key])) {
        fail(`profile.${key} 应该是图片路径。`);
      } else {
        checkLocalFile(p[key], `profile.${key}`);
      }
    }
    if (p.links !== undefined) {
      if (!Array.isArray(p.links)) {
        fail('profile.links 应该是数组（没有额外链接就写 []）。');
      } else {
        p.links.forEach((link, i) => {
          if (!isPlainObject(link)) {
            fail(`profile.links[${i}] 应该是 { label, href } 对象。`);
            return;
          }
          checkPair(link.label, `profile.links[${i}].label`);
          checkHref(link.href, `profile.links[${i}].href`);
        });
      }
    }
  }

  // sections: exactly the three requested columns
  if (!isPlainObject(c.sections)) {
    fail('sections 应该是对象。');
  } else {
    const expected = ['about', 'research', 'news'];
    const actual = Object.keys(c.sections);
    for (const key of expected) {
      if (!c.sections[key]) fail(`sections.${key} 缺失；页面需要个人简介、研究方向、近期动态三个栏目。`);
      else if (!isPlainObject(c.sections[key])) fail(`sections.${key} 应该是对象。`);
      else checkPair(c.sections[key].title, `sections.${key}.title`);
    }
    const extra = actual.filter((key) => !expected.includes(key));
    if (extra.length) fail(`sections 里有不认识的栏目：${extra.join('、')}。这版页面只展示 about / research / news 三栏。`);
  }

  // about
  if (!Array.isArray(c.about) || c.about.length === 0) {
    fail('about 应该是非空数组，每一项是一段中英双语文字。');
  } else {
    c.about.forEach((paragraph, i) => checkPair(paragraph, `about[${i}]`));
    info.push(`个人简介    ${c.about.length} 段`);
  }

  // research
  if (!Array.isArray(c.research) || c.research.length === 0) {
    fail('research 应该是非空数组，每一项是一个研究方向。');
  } else {
    c.research.forEach((item, i) => {
      if (!isPlainObject(item)) {
        fail(`research[${i}] 应该是 { title, description } 对象。`);
        return;
      }
      checkPair(item.title, `research[${i}].title`);
      checkPair(item.description, `research[${i}].description`);
    });
    info.push(`研究方向    ${c.research.length} 项`);
  }

  // news
  if (!Array.isArray(c.news) || c.news.length === 0) {
    fail('news 应该是非空数组，每一项是一条近期动态。');
  } else {
    c.news.forEach((item, i) => {
      if (!isPlainObject(item)) {
        fail(`news[${i}] 应该是 { date, text } 对象。`);
        return;
      }
      if (!isText(item.date)) fail(`news[${i}].date 应该是类似 "2026.11" 的日期文字。`);
      if (item.iso !== undefined && (typeof item.iso !== 'string' || !/^\d{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?)?$/.test(item.iso))) {
        fail(`news[${i}].iso 应该是 "2026"、"2026-11" 或 "2026-11-15" 这样的日期（也可以直接删掉 iso）。`);
      }
      checkPair(item.text, `news[${i}].text`);
      if (item.links !== undefined) {
        if (!Array.isArray(item.links)) {
          fail(`news[${i}].links 应该是数组（不需要链接就删掉这个字段）。`);
        } else {
          item.links.forEach((link, j) => {
            if (!isPlainObject(link)) {
              fail(`news[${i}].links[${j}] 应该是 { label, href } 对象。`);
              return;
            }
            checkPair(link.label, `news[${i}].links[${j}].label`);
            checkHref(link.href, `news[${i}].links[${j}].href`);
          });
        }
      }
    });
    info.push(`近期动态    ${c.news.length} 条`);
  }
}

console.log('\n祝京涛 · 学术主页内容检查\n');
for (const line of info) console.log('  ' + line);
console.log('');

if (errors.length) {
  console.error(`✗ 发现 ${errors.length} 个问题：\n`);
  for (const error of errors) console.error('  · ' + error);
  console.error('\n请修改 content.js 后重跑 npm run check。\n');
  process.exit(1);
}

console.log('✓ 内容检查通过。运行 npm run dev 预览，或提交后等待 GitHub Pages 更新。\n');
