/* ==========================================================================
   祝京涛 · 学术主页 / Jingtao Zhu · Academic Homepage
   --------------------------------------------------------------------------
   小型渲染脚本：读取 content.js → 生成三栏（个人简介 / 研究方向 / 近期动态）。
   日常不需要改这里；改内容请编辑 content.js，改版式请编辑 style.css。
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'jt-lang';
  var state = { lang: 'zh', content: null };

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  // 读取双语字段：{ zh: "...", en: "..." }；普通字符串则原样返回。
  function tr(value) {
    if (typeof value === 'string') return value;
    if (!value) return '';
    return value[state.lang] != null ? value[state.lang] : (value.zh || '');
  }

  // 纯文本 + 手动换行（\n → <br>）；先转义，再生成换行。
  function lines(value) {
    return esc(tr(value)).replace(/\n/g, '<br>');
  }

  function initialLanguage() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (error) { /* localStorage 不可用时忽略 */ }
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'zh-CN';
    return /^zh/i.test(nav) ? 'zh' : 'en';
  }

  function buildSchema(c) {
    var p = c.profile;
    var canonical = $('link[rel="canonical"]');
    var base = canonical && canonical.href ? canonical.href : location.href;
    var schema = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      'name': p.latinName,
      'alternateName': p.chineseName,
      'url': base,
      'image': new URL(p.photo2x, base).href,
      'description': tr(c.meta.description),
      'jobTitle': tr(p.jobTitle),
      'affiliation': {
        '@type': 'CollegeOrUniversity',
        'name': tr(p.affiliation)
      },
      'email': 'mailto:' + p.email,
      'sameAs': [p.github],
      'knowsAbout': c.research.map(function (item) { return tr(item.title); })
    };
    return schema;
  }

  function applyMeta(c) {
    var p = c.profile;
    var title = tr(c.meta.title);
    var description = tr(c.meta.description);
    var isZh = state.lang === 'zh';

    document.title = title;
    document.documentElement.lang = isZh ? 'zh-CN' : 'en';
    document.documentElement.setAttribute('data-lang', state.lang);

    var descriptionMeta = $('meta[name="description"]');
    if (descriptionMeta) descriptionMeta.setAttribute('content', description);

    var ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    var ogDescription = $('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', description);
    var ogLocale = $('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', isZh ? 'zh_CN' : 'en_US');
    var ogLocaleAlt = $('meta[property="og:locale:alternate"]');
    if (ogLocaleAlt) ogLocaleAlt.setAttribute('content', isZh ? 'en_US' : 'zh_CN');
    var twitterTitle = $('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', title);
    var twitterDescription = $('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute('content', description);
    var author = $('meta[name="author"]');
    if (author) author.setAttribute('content', p.latinName);
    var ogSiteName = $('meta[property="og:site_name"]');
    if (ogSiteName) ogSiteName.setAttribute('content', p.latinName);

    var schemaEl = $('#person-schema');
    if (schemaEl) schemaEl.textContent = JSON.stringify(buildSchema(c), null, 2);

    var skip = $('.skip-link');
    if (skip) skip.textContent = tr(c.ui.skip);

    var portraitAlt = $('#portrait');
    if (portraitAlt) portraitAlt.setAttribute('alt', tr(p.photoAlt));
  }

  function sectionHeading(key, c) {
    var title = c.sections[key].title;
    var small = state.lang === 'zh' ? '<small>' + esc(title.en) + '</small>' : '';
    return '<h2 id="' + key + '-title">' + esc(tr(title)) + small + '</h2>';
  }

  function externalAttrs(href) {
    return /^https?:\/\//i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
  }

  function render() {
    var c = state.content;
    if (!c) return;

    var p = c.profile;
    var ui = c.ui;
    var isZh = state.lang === 'zh';
    var nameMain = isZh ? p.chineseName : p.latinName;
    var nameAlt = isZh ? p.latinName : p.chineseName;
    var altLang = isZh ? 'en' : 'zh-CN';

    var aboutHtml = c.about.map(function (paragraph) {
      return '<p>' + lines(paragraph) + '</p>';
    }).join('');

    var researchHtml = c.research.map(function (item) {
      return '<li><b>' + lines(item.title) + '</b><span>' + lines(item.description) + '</span></li>';
    }).join('');

    var newsHtml = c.news.map(function (item) {
      var links = '';
      if (Array.isArray(item.links) && item.links.length) {
        var anchors = item.links.map(function (link) {
          var external = /^https?:\/\//i.test(link.href);
          return '<a href="' + esc(link.href) + '"' + externalAttrs(link.href) + '>' + esc(tr(link.label)) +
            (external ? '<span class="sr-only"> (' + esc(tr(ui.external)) + ')</span>' : '') + '</a>';
        }).join('<span class="dot" aria-hidden="true"> · </span>');
        links = '<span class="news-links">' + anchors + '</span>';
      }
      return '<li><time datetime="' + esc(item.iso || item.date) + '">' + esc(item.date) + '</time>' +
        '<div class="entry">' + lines(item.text) + links + '</div></li>';
    }).join('');

    var educationHtml = (Array.isArray(p.education) ? p.education : []).map(function (item) {
      return '<li><span class="edu-period">' + esc(item.period) + '</span>' +
        '<span class="edu-text">' + lines(item.text) + '</span></li>';
    }).join('');

    var year = new Date().getFullYear();
    var extraLinks = (Array.isArray(p.links) ? p.links : []).map(function (link) {
      var label = tr(link.label);
      var href = link.href || '';
      var external = /^https?:\/\//i.test(href);
      return '<a href="' + esc(href) + '"' + externalAttrs(href) + '>' + esc(label) +
        (external ? '<span class="sr-only"> (' + esc(tr(ui.external)) + ')</span>' : '') + '</a>';
    }).join('<span class="dot" aria-hidden="true">·</span>');

    var template =
      '<nav class="lang" aria-label="' + esc(tr(ui.language)) + '">' +
        '<button type="button" data-lang="zh" lang="zh-CN" aria-pressed="' + (isZh ? 'true' : 'false') +
          '" aria-label="中文 — ' + esc(ui.switchToZh) + '">中文</button>' +
        '<button type="button" data-lang="en" lang="en" aria-pressed="' + (!isZh ? 'true' : 'false') +
          '" aria-label="EN — ' + esc(ui.switchToEn) + '">EN</button>' +
      '</nav>' +

      '<header>' +
        '<figure class="portrait">' +
          '<img id="portrait" src="' + esc(p.photo) + '" srcset="' + esc(p.photo) + ' 1x, ' + esc(p.photo2x) +
            ' 2x" width="180" height="225" alt="' + esc(tr(p.photoAlt)) + '" decoding="async" fetchpriority="high">' +
        '</figure>' +
        '<div class="identity">' +
          '<h1>' + esc(nameMain) + '<span class="alt" lang="' + altLang + '">' + esc(nameAlt) + '</span></h1>' +
          '<ul class="education" aria-label="' + esc(tr(ui.education)) + '">' + educationHtml + '</ul>' +
          '<div class="links">' +
            '<a href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a>' +
            '<span class="dot" aria-hidden="true">·</span>' +
            '<a href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer">GitHub' +
              '<span class="sr-only"> (' + esc(tr(ui.external)) + ')</span></a>' +
            (extraLinks ? '<span class="dot" aria-hidden="true">·</span>' + extraLinks : '') +
          '</div>' +
        '</div>' +
      '</header>' +

      '<section aria-labelledby="about-title">' +
        sectionHeading('about', c) +
        '<div class="section-body">' + aboutHtml + '</div>' +
      '</section>' +

      '<section aria-labelledby="research-title">' +
        sectionHeading('research', c) +
        '<div class="section-body"><ul class="research">' + researchHtml + '</ul></div>' +
      '</section>' +

      '<section aria-labelledby="news-title">' +
        sectionHeading('news', c) +
        '<div class="section-body"><ul class="news">' + newsHtml + '</ul></div>' +
      '</section>' +

      '<footer><p>© ' + year + ' ' + esc(nameMain) +
        '<span class="dot" aria-hidden="true">·</span>' + esc(tr(ui.lastUpdated)) + ' ' + esc(c.meta.lastUpdated) +
      '</p></footer>';

    var main = $('#main');
    main.innerHTML = template;
    applyMeta(c);
  }

  function setLanguage(lang) {
    if (lang !== 'zh' && lang !== 'en') return;
    if (lang === state.lang) return;
    state.lang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (error) { /* 忽略 */ }

    var scrollY = window.scrollY;
    render();
    window.scrollTo(0, scrollY);

    var active = $('.lang button[data-lang="' + lang + '"]');
    if (active) active.focus({ preventScroll: true });
  }

  function showError(error) {
    var main = $('#main');
    if (!main) return;
    main.innerHTML = '<div class="load-error">' +
      '<h1>页面加载失败</h1>' +
      '<p>没有成功读取 content.js。请检查该文件是否有语法错误（例如漏了逗号或引号），然后刷新页面。</p>' +
      '<p class="noscript-note">技术信息：' + esc(error && error.message ? error.message : String(error)) + '</p>' +
      '</div>';
  }

  function loadContent() {
    return new Promise(function (resolve, reject) {
      window.SITE_CONTENT = undefined;
      var script = document.createElement('script');
      script.src = 'content.js?v=' + Date.now();
      script.onload = function () {
        if (window.SITE_CONTENT && typeof window.SITE_CONTENT === 'object') {
          resolve(window.SITE_CONTENT);
        } else {
          reject(new Error('content.js 中没有找到 SITE_CONTENT 对象。'));
        }
      };
      script.onerror = function () {
        reject(new Error('无法加载 content.js，请检查文件名与路径。'));
      };
      document.head.appendChild(script);
    });
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('.lang button[data-lang]') : null;
    if (button) setLanguage(button.getAttribute('data-lang'));
  });

  loadContent().then(function (content) {
    state.content = content;
    state.lang = initialLanguage();
    render();
  }).catch(function (error) {
    console.error(error);
    showError(error);
  });
})();
