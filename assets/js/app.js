/* ==========================================================================
   Jingtao Zhu · Academic Homepage
   Zero-build renderer. All editable copy lives in /content.js.
   ========================================================================== */

(() => {
  'use strict';

  const C = () => window.SITE_CONTENT;
  const state = {
    lang: 'zh',
    menuOpen: false,
    activeSection: ''
  };

  let navSections = [];
  let scrollTick = false;
  let toastTimer = 0;
  let booted = false;
  let els = {};

  /* ------------------------------------------------------------------------
     Small utilities
     ------------------------------------------------------------------------ */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function getInitialLang() {
    try {
      const saved = window.localStorage.getItem('jt-lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (_) { /* storage can be unavailable on file:// */ }
    const browser = (navigator.language || 'zh').toLowerCase();
    return browser.startsWith('zh') ? 'zh' : 'en';
  }

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  /** Pick the current-language value of a bilingual field. */
  function t(value) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    if (Array.isArray(value)) return value;
    return value[state.lang] ?? value.zh ?? value.en ?? '';
  }

  /** Pick the other language's value (used for the paired section titles). */
  function other(value) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return state.lang === 'zh' ? (value.en ?? '') : (value.zh ?? '');
  }

  function otherLangCode() {
    return state.lang === 'zh' ? 'en' : 'zh-CN';
  }

  function safeHref(href) {
    const raw = String(href ?? '').trim();
    if (!raw) return '';
    if (raw.startsWith('#') || raw.startsWith('mailto:')) return raw;
    try {
      const u = new URL(raw);
      if (u.protocol === 'https:' || u.protocol === 'http:') return raw;
    } catch (_) {
      // Relative links (for example a local CV in assets/files/) are allowed,
      // as long as they carry no scheme, protocol-relative prefix, or parent path.
      if (!/^[a-z][a-z0-9+.-]*:/i.test(raw) && !raw.startsWith('//') && !raw.includes('..')) return raw;
    }
    return '';
  }

  function isExternal(href) {
    return /^https?:\/\//i.test(href || '');
  }

  function extAttrs(href) {
    return isExternal(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
  }

  function externalSR(href) {
    return isExternal(href)
      ? ` <span class="sr-only">(${esc(t(C().ui.external))})</span>`
      : '';
  }

  /** Optional profile.links (CV, Scholar, ORCID…): rendered in the hero and contact actions. */
  function profileLinkButtons() {
    const p = C().profile || {};
    return (Array.isArray(p.links) ? p.links : []).map((link) => {
      const href = safeHref(link.href);
      if (!href) return '';
      return `<a class="btn btn--ghost-light" href="${esc(href)}"${extAttrs(href)}><span class="btn__label">${esc(t(link.label))}</span>${ICON.arrowUpRight}${externalSR(href)}</a>`;
    }).join('');
  }

  function pad2(number) {
    return String(number).padStart(2, '0');
  }

  function figureLabel(number) {
    return `${t(C().ui.figure)} ${pad2(number)}`;
  }

  function absoluteUrl(value, base) {
    const raw = String(value ?? '').trim();
    if (!raw) return '';
    try {
      return new URL(raw, base || window.location.href).href;
    } catch (_) {
      return raw;
    }
  }

  /** Escape first, then turn authored line breaks into <br> for display headlines. */
  function withLineBreaks(value) {
    return esc(value).replace(/\r?\n/g, '<br>');
  }

  /* ------------------------------------------------------------------------
     Icons — one consistent 1.8px stroke, 20px grid
     ------------------------------------------------------------------------ */

  const ICON = {
    arrowUpRight: '<svg class="icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5.2 14.8 14.8 5.2M7.1 5.2h7.7v7.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowDown: '<svg class="icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M10 3.8v12.4M4.8 11l5.2 5.2 5.2-5.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowRight: '<svg class="icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M3.8 10h12.4M11 4.8l5.2 5.2-5.2 5.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowUp: '<svg class="icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="M10 16.2V3.8M4.8 9 10 3.8 15.2 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    copy: '<svg class="icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><rect x="7.1" y="7.1" width="9" height="9" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12.9 7.1V5.4c0-.9-.7-1.6-1.6-1.6H5.4c-.9 0-1.6.7-1.6 1.6v5.9c0 .9.7 1.6 1.6 1.6h1.7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    check: '<svg class="icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><path d="m4.2 10.5 3.8 3.7 7.8-8.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    github: '<svg class="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.1.67-3.75-1.31-3.75-1.31-.5-1.3-1.24-1.65-1.24-1.65-1.02-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.5 0-1.22.43-2.21 1.14-2.99-.11-.28-.49-1.41.11-2.94 0 0 .93-.3 3.06 1.14a10.55 10.55 0 0 1 5.56 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.12 2.94.71.78 1.14 1.77 1.14 2.99 0 4.27-2.61 5.21-5.1 5.49.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z"/></svg>'
  };

  function logoMark() {
    return '<svg class="brand__symbol" viewBox="0 0 40 40" width="34" height="34" aria-hidden="true" focusable="false"><rect width="40" height="40" rx="3" fill="#dafa62"/><path d="M7.5 26.8c4.7 0 5.1-13.1 11.1-13.1 6 0 5.3 14.1 11.7 14.1 2.2 0 3.2-2.2 4.2-4.7" fill="none" stroke="#0b2118" stroke-width="3" stroke-linecap="round"/><circle cx="33.4" cy="14.2" r="2.6" fill="#b94320"/></svg>';
  }

  /* ------------------------------------------------------------------------
     Authored SVG figures
     ------------------------------------------------------------------------ */

  function dotGrid(id, width = 420, height = 250, step = 16) {
    return `<defs><pattern id="${id}" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#f5f1e6" opacity=".18"/></pattern></defs><rect x="0" y="0" width="${width}" height="${height}" fill="url(#${id})"/>`;
  }

  function heroTraceSvg() {
    return `
      <svg class="hero-trace" viewBox="0 0 440 132" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        ${dotGrid('hero-grid', 440, 132, 15)}
        <g class="hero-trace__legend">
          <circle cx="30" cy="20" r="3" fill="#ff8a62"/>
          <text x="39" y="25">DOB</text>
          <circle cx="98" cy="20" r="3" fill="#dafa62"/>
          <text x="107" y="25">ϵ-DOB</text>
        </g>
        <line x1="28" y1="109" x2="424" y2="109" stroke="#f5f1e6" stroke-opacity=".26" stroke-width="1"/>
        <line x1="70" y1="36" x2="70" y2="109" stroke="#f5f1e6" stroke-opacity=".42" stroke-width="1" stroke-dasharray="2 5"/>
        <text x="62" y="56" text-anchor="end" class="plot-label">d(t)</text>
        <path class="trace-slow" d="M70 40 C98 40 112 72 148 86 C190 102 270 106 420 107" fill="none" stroke="#ff8a62" stroke-width="2.2" stroke-linecap="round"/>
        <path class="trace-fast" d="M70 40 C86 40 89 79 111 95 C129 108 170 110 250 111" fill="none" stroke="#dafa62" stroke-width="2.7" stroke-linecap="round" pathLength="1"/>
        <circle cx="70" cy="40" r="3.6" fill="#f5f1e6"/>
        <circle cx="70" cy="40" r="6.6" fill="none" stroke="#f5f1e6" stroke-opacity=".34"/>
        <circle class="trace-end" cx="250" cy="111" r="3.4" fill="#dafa62"/>
        <text x="422" y="126" text-anchor="end" class="plot-label">t</text>
      </svg>
    `;
  }

  function observerFigureSvg() {
    return `
      <svg class="figure-svg" viewBox="0 0 420 250" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        ${dotGrid('fig-observer-grid', 420, 250, 16)}
        <g class="plot-legend">
          <line x1="280" y1="24" x2="298" y2="24" stroke="#ff8a62" stroke-width="2.2"/>
          <text x="304" y="28">DOB</text>
          <line x1="340" y1="24" x2="358" y2="24" stroke="#dafa62" stroke-width="2.7"/>
          <text x="364" y="28">ϵ-DOB</text>
        </g>
        <g stroke="#f5f1e6" stroke-opacity=".44" stroke-width="1">
          <line x1="48" y1="36" x2="48" y2="196"/>
          <line x1="48" y1="196" x2="392" y2="196"/>
        </g>
        <text x="40" y="36" text-anchor="end" class="plot-label">|e(t)|</text>
        <text x="392" y="220" text-anchor="end" class="plot-label">t</text>
        <line x1="96" y1="36" x2="96" y2="196" stroke="#f5f1e6" stroke-opacity=".38" stroke-width="1" stroke-dasharray="2 5"/>
        <text x="104" y="50" class="plot-label">d(t)</text>
        <path d="M96 46 C136 46 160 100 198 128 C238 156 300 176 386 188" fill="none" stroke="#ff8a62" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M96 46 C114 46 120 114 146 150 C168 182 196 192 262 194" fill="none" stroke="#dafa62" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="96" cy="46" r="4" fill="#f5f1e6"/>
        <circle cx="386" cy="188" r="3.2" fill="#ff8a62"/>
        <circle cx="262" cy="194" r="3.6" fill="#dafa62"/>
      </svg>
    `;
  }

  function clusteringFigureSvg() {
    const clusters = [
      { a: [36, 183], b: [382, 86], color: '#dafa62', seed: 0.8, n: 21, ry: 31 },
      { a: [124, 42], b: [300, 216], color: '#ff8a62', seed: 2.4, n: 19, ry: 27 },
      { a: [32, 137], b: [388, 143], color: '#f5f1e6', seed: 4.1, n: 23, ry: 24 }
    ];

    const shapes = [];
    const lines = [];
    const dots = [];

    clusters.forEach((cluster, index) => {
      const [ax, ay] = cluster.a;
      const [bx, by] = cluster.b;
      const dx = bx - ax;
      const dy = by - ay;
      const length = Math.hypot(dx, dy);
      const ux = dx / length;
      const uy = dy / length;
      const px = -uy;
      const py = ux;
      const cx = (ax + bx) / 2;
      const cy = (ay + by) / 2;
      const angle = Math.atan2(dy, dx) * 180 / Math.PI;
      const rx = length * 0.465;

      shapes.push(`<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${cluster.ry}" transform="rotate(${angle.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="${cluster.color}" fill-opacity=".05" stroke="${cluster.color}" stroke-opacity=".68" stroke-width="1.2" stroke-dasharray="3 6"/>`);
      lines.push(`<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${cluster.color}" stroke-opacity=".42" stroke-width="1.2"/>`);

      for (let i = 0; i < cluster.n; i += 1) {
        const along = 0.035 + (0.93 * i) / (cluster.n - 1);
        const jitter = Math.sin(i * 2.17 + cluster.seed * 2.4 + index) * (cluster.ry * 0.27);
        const warm = Math.sin(i * 0.93 + cluster.seed) * 1.6;
        const x = ax + dx * along + px * (jitter + warm);
        const y = ay + dy * along + py * (jitter + warm);
        const r = 2.0 + 0.7 * Math.abs(Math.sin(i * 1.31 + cluster.seed));
        dots.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${cluster.color}" fill-opacity="${i % 4 === 0 ? '.72' : '.96'}"/>`);
      }
    });

    return `
      <svg class="figure-svg" viewBox="0 0 420 250" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        ${dotGrid('fig-cluster-grid', 420, 250, 16)}
        <g>${shapes.join('')}</g>
        <g>${lines.join('')}</g>
        <g>${dots.join('')}</g>
        <g class="plot-legend">
          <circle cx="30" cy="23" r="3" fill="#dafa62"/><text x="38" y="27">1</text>
          <circle cx="66" cy="23" r="3" fill="#ff8a62"/><text x="74" y="27">2</text>
          <circle cx="102" cy="23" r="3" fill="#f5f1e6"/><text x="110" y="27">3</text>
        </g>
      </svg>
    `;
  }

  function ragFigureSvg() {
    const labels = state.lang === 'zh'
      ? { query: '问题', retriever: '检索', docs: '资料', llm: '大模型', answer: '回答' }
      : { query: 'Query', retriever: 'Retrieve', docs: 'Docs', llm: 'LLM', answer: 'Answer' };

    const node = ({ x, y, w, h, label, accent = '#f5f1e6' }) => `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#0b2118" stroke="${accent}" stroke-opacity=".62" stroke-width="1.2"/>
        <text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" class="rag-label">${esc(label)}</text>
      </g>
    `;

    const arrow = (x1, y1, x2, y2, dir) => {
      if (dir === 'right') {
        return `<line x1="${x1}" y1="${y1}" x2="${x2 - 4}" y2="${y2}" stroke="#9fb2a4" stroke-width="1.3"/><path d="m${x2 - 9} ${y2 - 5} 5 5-5 5" fill="none" stroke="#9fb2a4" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2 + 4}" stroke="#9fb2a4" stroke-width="1.3"/><path d="m${x2 - 5} ${y2 + 9} 5-5 5 5" fill="none" stroke="#9fb2a4" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
    };

    return `
      <svg class="figure-svg" viewBox="0 0 420 250" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        ${dotGrid('fig-rag-grid', 420, 250, 16)}
        <rect x="123" y="174" width="84" height="44" rx="2" fill="#0b2118" stroke="#ff8a62" stroke-opacity=".28" stroke-width="1"/>
        ${node({ x: 22, y: 99, w: 72, h: 44, label: labels.query })}
        ${node({ x: 116, y: 99, w: 84, h: 44, label: labels.retriever, accent: '#dafa62' })}
        ${node({ x: 116, y: 178, w: 84, h: 44, label: labels.docs, accent: '#ff8a62' })}
        ${node({ x: 222, y: 99, w: 72, h: 44, label: labels.llm, accent: '#dafa62' })}
        ${node({ x: 318, y: 99, w: 78, h: 44, label: labels.answer })}
        ${arrow(96, 121, 116, 121, 'right')}
        ${arrow(158, 176, 158, 143, 'up')}
        ${arrow(202, 121, 222, 121, 'right')}
        ${arrow(296, 121, 318, 121, 'right')}
      </svg>
    `;
  }

  function contactTraceSvg() {
    return `
      <svg viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <pattern id="contact-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".9" fill="#f5f1e6" opacity=".13"/>
          </pattern>
        </defs>
        <rect width="1440" height="240" fill="url(#contact-grid)"/>
        <path d="M0 178 C 180 178 232 80 398 86 C 560 92 624 178 792 168 C 968 158 1036 42 1218 52 C 1322 57 1384 88 1440 98" fill="none" stroke="#dafa62" stroke-opacity=".28" stroke-width="1.6"/>
        <path d="M0 196 C 200 196 252 152 400 142 C 540 132 610 196 800 188 C 966 181 1050 126 1200 114 C 1320 104 1380 112 1440 120" fill="none" stroke="#f5f1e6" stroke-opacity=".13" stroke-width="1.2" stroke-dasharray="3 7"/>
        <circle cx="1218" cy="52" r="4.5" fill="#dafa62" fill-opacity=".8"/>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     Head
     ------------------------------------------------------------------------ */

  function applyMeta() {
    const c = C();
    const p = c.profile;
    const title = t(c.meta.title);
    const description = t(c.meta.description);
    const base = c.meta.url || window.location.href;
    document.title = title;
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.documentElement.dataset.lang = state.lang;

    const setMeta = (selector, attr, value) => {
      const el = $(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[name="author"]', 'content', p.latinName || p.name.en);
    setMeta('link[rel="canonical"]', 'href', base);
    setMeta('meta[property="og:url"]', 'content', base);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:locale"]', 'content', state.lang === 'zh' ? 'zh_CN' : 'en_US');
    setMeta('meta[property="og:site_name"]', 'content', `${p.latinName || p.name.en} · ${p.chineseName || p.name.zh}`);
    setMeta('meta[property="og:image:alt"]', 'content', t(c.meta.ogImageAlt));
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image:alt"]', 'content', t(c.meta.ogImageAlt));

    const imageUrl = absoluteUrl(c.meta.ogImage, base);
    if (imageUrl) {
      setMeta('meta[property="og:image"]', 'content', imageUrl);
      setMeta('meta[name="twitter:image"]', 'content', imageUrl);
    }

    // Keep the JSON-LD Person record in sync with the visible identity fields.
    const schema = $('#person-schema');
    if (schema) schema.textContent = JSON.stringify(buildPersonSchema(c), null, 2);

    const skip = $('.skip-link');
    if (skip) skip.textContent = t(c.ui.skip);
  }

  function buildPersonSchema(c) {
    const p = c.profile || {};
    const base = c.meta?.url || window.location.href;
    const school = c.about?.education?.school;
    const interests = c.about?.interests?.en;
    const knows = [
      ...(Array.isArray(interests) ? interests : []),
      'Disturbance observers',
      'Retrieval-augmented generation'
    ];
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: p.latinName || p.name?.en || '',
      alternateName: p.chineseName || p.name?.zh || '',
      url: base,
      mainEntityOfPage: base,
      jobTitle: 'Undergraduate student',
      knowsAbout: [...new Set(knows)]
    };
    if (p.photo) person.image = absoluteUrl(p.photo, base);
    if (school?.en) {
      person.affiliation = { '@type': 'CollegeOrUniversity', name: school.en };
    }
    if (p.email) person.email = `mailto:${p.email}`;
    if (p.github) person.sameAs = [p.github];
    return person;
  }

  /* ------------------------------------------------------------------------
     Header + navigation
     ------------------------------------------------------------------------ */

  function renderHeader() {
    const c = C();
    const p = c.profile;
    const navItems = ['about', 'research', 'publications', 'projects', 'awards', 'contact'];
    const links = navItems.map((id) => {
      const section = c.sections[id];
      if (!section) return '';
      return `<li><a class="nav-link" href="#${id}" data-nav="${id}">${esc(t(section.nav))}</a></li>`;
    }).join('');

    const zhActive = state.lang === 'zh';

    return `
      <div class="container site-header__inner">
        <a class="brand" href="#top">
          <span class="brand__mark" aria-hidden="true">${logoMark()}</span>
          <span class="brand__name">
            <span class="brand__han" lang="zh-CN">${esc(p.chineseName || p.name.zh)}</span>
            <span class="brand__latin" lang="en">${esc(p.latinName || p.name.en)}</span>
          </span>
        </a>
        <div class="header-tools">
          <div class="lang-switch" role="group" aria-label="${esc(t(c.ui.language))}">
            <button class="lang-btn${zhActive ? ' is-active' : ''}" type="button" data-lang="zh" aria-pressed="${zhActive}" aria-label="中 — ${esc(c.ui.switchToZh)}" lang="zh-CN">中</button>
            <button class="lang-btn${zhActive ? '' : ' is-active'}" type="button" data-lang="en" aria-pressed="${!zhActive}" aria-label="EN — ${esc(c.ui.switchToEn)}" lang="en">EN</button>
          </div>
          <button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
            <span class="menu-toggle__label">${esc(t(c.ui.menuOpen))}</span>
            <span class="menu-toggle__icon" aria-hidden="true"><span></span><span></span></span>
          </button>
        </div>
        <nav class="primary-nav" id="primary-nav" aria-label="${esc(t(c.ui.navLabel))}">
          <ul class="primary-nav__list">${links}</ul>
        </nav>
      </div>
    `;
  }

  function setMenu(open) {
    if (!booted) return;
    state.menuOpen = Boolean(open);
    const header = $('#site-header');
    const toggle = $('#menu-toggle');
    const label = toggle ? $('.menu-toggle__label', toggle) : null;
    if (header) header.classList.toggle('menu-open', state.menuOpen);
    if (toggle) toggle.setAttribute('aria-expanded', String(state.menuOpen));
    if (label) label.textContent = t(state.menuOpen ? C().ui.menuClose : C().ui.menuOpen);
    document.body.classList.toggle('menu-open', state.menuOpen);
  }

  function collectSections() {
    navSections = $$('#primary-nav a[data-nav]')
      .map((link) => document.getElementById(link.dataset.nav))
      .filter(Boolean);
  }

  function updateActiveNav() {
    if (!navSections.length) return;
    const header = $('#site-header');
    const isScrolled = window.scrollY > 8;
    if (header) header.classList.toggle('is-scrolled', isScrolled);

    let active = '';
    const probe = window.scrollY + Math.min(window.innerHeight * 0.36, 340);
    navSections.forEach((section) => {
      if (section.getBoundingClientRect().top + window.scrollY <= probe) active = section.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
      active = navSections[navSections.length - 1].id;
    }

    state.activeSection = active;
    $$('#primary-nav a[data-nav]').forEach((link) => {
      if (link.dataset.nav === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function onScroll() {
    if (scrollTick) return;
    scrollTick = true;
    window.requestAnimationFrame(() => {
      scrollTick = false;
      updateActiveNav();
    });
  }

  /* ------------------------------------------------------------------------
     Section heading
     ------------------------------------------------------------------------ */

  function sectionHead(id) {
    const section = C().sections[id];
    if (!section) return '';
    return `
      <header class="section-head">
        <h2 class="section-title" id="${id}-title">
          <span class="section-title__square" aria-hidden="true"></span>
          <span class="section-title__main">${esc(t(section.title))}</span>
          <span class="section-title__alt" lang="${otherLangCode()}">${esc(other(section.title))}</span>
        </h2>
        ${section.dek ? `<p class="section-dek">${esc(t(section.dek))}</p>` : ''}
      </header>
    `;
  }

  /* ------------------------------------------------------------------------
     Hero
     ------------------------------------------------------------------------ */

  function renderHero() {
    const c = C();
    const p = c.profile;
    const h = c.hero;
    const latinName = String(p.latinName || p.name.en || '').trim();
    const nameParts = latinName.split(/\s+/).filter(Boolean);
    const nameFirst = nameParts.shift() || latinName;
    const nameRest = nameParts.join(' ');
    const hanName = p.chineseName || p.name.zh;
    const mail = `mailto:${p.email}`;
    const newsHref = safeHref(h.news.href);
    const newsInner = `
      <span class="hero__news-label"><span class="signal-dot" aria-hidden="true"></span>${esc(t(h.news.label))}</span>
      <span class="hero__news-text">${esc(t(h.news.text))}</span>
      ${ICON.arrowUpRight}
    `;
    const news = newsHref
      ? `<a class="hero__news" href="${esc(newsHref)}"${extAttrs(newsHref)}>${newsInner}${externalSR(newsHref)}</a>`
      : `<p class="hero__news">${newsInner}</p>`;

    return `
      <section class="hero" id="top" aria-labelledby="hero-title">
        <span class="hero__glyph" aria-hidden="true">ϵ</span>
        <div class="hero__dots" aria-hidden="true"></div>
        <div class="container hero__inner">
          <div class="hero__copy">
            <h1 class="hero__name" id="hero-title">
              <span class="hero__name-line">${esc(nameFirst)}</span>
              <span class="hero__name-line">${esc(nameRest)}<span class="hero__name-han" lang="zh-CN">${esc(hanName)}</span></span>
            </h1>
            <p class="hero__meta">
              <span class="hero__meta-square" aria-hidden="true"></span>
              <span>${esc(t(p.role))}</span>
              <span class="hero__meta-sep" aria-hidden="true">/</span>
              <span>${esc(t(p.affiliation))}</span>
            </p>
            <p class="hero__statement">${esc(t(h.statement))}</p>
            <div class="hero__actions">
              <a class="btn btn--primary" href="#publications"><span class="btn__label">${esc(t(c.ui.readPaper))}</span>${ICON.arrowDown}</a>
              <a class="btn btn--ghost-light" href="${esc(mail)}"><span class="btn__label">${esc(t(c.ui.emailMe))}</span>${ICON.arrowUpRight}</a>
              ${profileLinkButtons()}
            </div>
            ${news}
          </div>
          <div class="hero__aside">
            <figure class="hero-plate">
              <div class="hero-plate__frame">
                <div class="hero-plate__photo">
                  <img src="${esc(p.photo)}" width="920" height="1150" alt="${esc(t(p.photoAlt))}" fetchpriority="high" decoding="async">
                  <span class="hero-plate__corner hero-plate__corner--tl" aria-hidden="true"></span>
                  <span class="hero-plate__corner hero-plate__corner--tr" aria-hidden="true"></span>
                </div>
                <div class="hero-plate__signal">
                  <div class="hero-plate__signal-head">
                    <span class="hero-plate__tag">${esc(t(h.figure.label))}</span>
                    <span class="hero-plate__figure-title">${esc(t(h.figure.title))}</span>
                  </div>
                  ${heroTraceSvg()}
                </div>
              </div>
              <figcaption class="hero-plate__caption">
                <span class="fig-label">${esc(figureLabel(1))}</span>
                <span class="fig-caption">${esc(t(h.figure.caption))}</span>
                <span class="schematic-note">${esc(t(c.ui.schematic))}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     Updates band
     ------------------------------------------------------------------------ */

  function renderUpdates() {
    const c = C();
    if (!Array.isArray(c.updates) || !c.updates.length) return '';
    const items = c.updates.map((item) => {
      const href = safeHref(item.href);
      const inner = `<time class="update-date" datetime="${esc(item.iso || item.date)}">${esc(item.date)}</time><span class="update-text">${esc(t(item.text))}</span>${href ? ICON.arrowUpRight : ''}${href ? externalSR(href) : ''}`;
      if (href) {
        return `<li class="update-item"><a class="update-link" href="${esc(href)}"${extAttrs(href)}>${inner}</a></li>`;
      }
      return `<li class="update-item"><div class="update-link update-link--static">${inner}</div></li>`;
    }).join('');

    return `
      <section class="updates-band" id="updates" aria-labelledby="updates-title">
        <div class="container updates-band__inner">
          <h2 class="updates-band__label" id="updates-title">
            <span class="signal-dot" aria-hidden="true"></span>
            <span>${esc(t(c.ui.updates))}</span>
            <span class="updates-band__alt" lang="${otherLangCode()}">${esc(other(c.ui.updates))}</span>
          </h2>
          <ol class="updates-band__list">${items}</ol>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     About
     ------------------------------------------------------------------------ */

  function renderAbout() {
    const c = C();
    const a = c.about;
    const edu = a.education;
    const group = a.group;
    const interests = (a.interests[state.lang] || a.interests.zh || [])
      .map((item) => `<li>${esc(item)}</li>`).join('');
    const details = edu.details.map((detail) => `<div class="fact-detail"><dt>${esc(t(detail.label))}</dt><dd>${esc(detail.value)}</dd></div>`).join('');

    return `
      <section class="section section--about" id="about" aria-labelledby="about-title">
        <div class="container">
          ${sectionHead('about')}
          <div class="about-grid">
            <div class="about-main">
              <p class="about-lead">${withLineBreaks(t(a.lead))}</p>
              <div class="about-copy">
                ${a.paragraphs.map((paragraph) => `<p class="body-copy">${esc(t(paragraph))}</p>`).join('')}
              </div>
              <div class="interests">
                <h3 class="mini-label">${esc(t(c.ui.interests))}</h3>
                <ul class="tag-list">${interests}</ul>
              </div>
            </div>
            <aside class="about-side">
              <div class="fact-block">
                <h3 class="fact-label"><span class="fact-mark" aria-hidden="true"></span>${esc(t(edu.label))}</h3>
                <p class="fact-org">${esc(t(edu.school))}</p>
                <p class="fact-role">${esc(t(edu.program))}</p>
                <p class="fact-period">${esc(t(edu.period))}</p>
                <dl class="fact-details">${details}</dl>
              </div>
              <div class="fact-block">
                <h3 class="fact-label"><span class="fact-mark fact-mark--ember" aria-hidden="true"></span>${esc(t(group.label))}</h3>
                <p class="fact-org">${esc(t(group.name))}</p>
                <p class="fact-period">${esc(t(group.period))}</p>
                <p class="fact-focus">${esc(t(group.focus))}</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     Research
     ------------------------------------------------------------------------ */

  function researchFigure(kind) {
    if (kind === 'clustering') return clusteringFigureSvg();
    if (kind === 'rag') return ragFigureSvg();
    return observerFigureSvg();
  }

  function renderResearch() {
    const c = C();
    const rows = c.research.map((item, index) => `
      <article class="research-item" aria-labelledby="research-${esc(item.id)}-title">
        <figure class="research-figure">
          <div class="figure-frame">
            ${researchFigure(item.figure)}
          </div>
          <figcaption class="figure-caption">
            <span class="fig-label">${esc(figureLabel(index + 2))}</span>
            <span class="fig-caption">${esc(t(item.figureCaption))}</span>
            <span class="schematic-note">${esc(t(c.ui.schematic))}</span>
          </figcaption>
        </figure>
        <div class="research-copy">
          <h3 class="research-title" id="research-${esc(item.id)}-title">${esc(t(item.title))}</h3>
          <p class="research-tagline">${esc(t(item.tagline))}</p>
          <p class="body-copy research-description">${esc(t(item.description))}</p>
          <ul class="tag-list tag-list--research">
            ${(item.keywords[state.lang] || item.keywords.zh || []).map((keyword) => `<li>${esc(keyword)}</li>`).join('')}
          </ul>
        </div>
      </article>
    `).join('');
    return `
      <section class="section section--research" id="research" aria-labelledby="research-title">
        <div class="container">
          ${sectionHead('research')}
          <div class="research-list">${rows}</div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     Publications
     ------------------------------------------------------------------------ */

  function authorsMarkup(authors = []) {
    return authors.map((author) => (
      author.self
        ? `<strong class="author-self">${esc(author.name)}</strong>`
        : `<span>${esc(author.name)}</span>`
    )).join('<span class="author-comma" aria-hidden="true">, </span>');
  }

  function renderPublications() {
    const c = C();
    const publications = c.publications || [];
    if (!publications.length) return '';
    const featured = publications.find((pub) => pub.featured === true) || publications[0];
    const featuredIndex = publications.indexOf(featured);
    const others = publications.filter((pub) => pub !== featured);
    const featuredHref = safeHref(featured.url || (featured.doi ? `https://doi.org/${featured.doi}` : ''));
    const featuredLink = featuredHref
      ? `<a class="btn btn--ink" href="${esc(featuredHref)}"${extAttrs(featuredHref)}><span class="btn__label">${esc(t(c.ui.viewPaper))}</span>${ICON.arrowUpRight}${externalSR(featuredHref)}</a>`
      : '';
    const copyButton = featured.bibtex
      ? `<button class="btn btn--outline" type="button" data-copy-bibtex="${featuredIndex}">${ICON.copy}<span class="btn__label">${esc(t(c.ui.copyBibtex))}</span></button>`
      : '';
    const doiLine = featured.doi
      ? `<p class="pub-doi"><span class="pub-doi__label">${esc(t(c.ui.doi))}</span>${featuredHref ? `<a href="${esc(featuredHref)}"${extAttrs(featuredHref)}>${esc(featured.doi)}${externalSR(featuredHref)}</a>` : `<span>${esc(featured.doi)}</span>`}</p>`
      : '';

    const othersMarkup = others.map((pub) => {
      const index = publications.indexOf(pub);
      const href = safeHref(pub.url || (pub.doi ? `https://doi.org/${pub.doi}` : ''));
      const link = href
        ? `<a class="inline-link" href="${esc(href)}"${extAttrs(href)}>${esc(t(c.ui.viewPaper))}${ICON.arrowUpRight}${externalSR(href)}</a>`
        : '';
      const bibButton = pub.bibtex
        ? `<button class="btn btn--outline btn--small" type="button" data-copy-bibtex="${index}">${ICON.copy}<span class="btn__label">${esc(t(c.ui.copyBibtex))}</span></button>`
        : '';
      const metaLine = [pub.venue || '', t(pub.details)].filter(Boolean).join(' · ');
      const actions = [link, bibButton].filter(Boolean).join('');
      return `
        <article class="pub-row" aria-labelledby="pub-${esc(pub.id)}-title">
          <div class="pub-row__rail">
            <span class="status status--${esc(pub.statusKey || 'manuscript')}"><span class="status__dot" aria-hidden="true"></span>${esc(t(pub.status))}</span>
            <p class="pub-row__year">${esc(pub.year || '')}</p>
            <p class="pub-row__role">${esc(t(pub.role))}</p>
          </div>
          <div class="pub-row__body">
            <h3 class="pub-row__title" id="pub-${esc(pub.id)}-title">${esc(pub.title)}</h3>
            <p class="pub-authors">${authorsMarkup(pub.authors)}</p>
            ${metaLine ? `<p class="pub-row__details">${esc(metaLine)}</p>` : ''}
            <p class="body-copy pub-summary">${esc(t(pub.summary))}</p>
            ${actions ? `<div class="pub-row__actions">${actions}</div>` : ''}
          </div>
        </article>
      `;
    }).join('');

    return `
      <section class="section section--publications" id="publications" aria-labelledby="publications-title">
        <div class="container">
          ${sectionHead('publications')}
          <article class="pub-featured" aria-labelledby="pub-${esc(featured.id)}-title">
            <div class="pub-featured__rail">
              <p class="pub-venue">${esc(featured.venue)}</p>
              <p class="pub-year">${esc(featured.year)}</p>
              <p class="pub-detail">${esc(t(featured.details))}</p>
              <ul class="pub-badges">
                <li><span class="status status--${esc(featured.statusKey || 'published')}"><span class="status__dot" aria-hidden="true"></span>${esc(t(featured.status))}</span></li>
                <li>${esc(t(featured.role))}</li>
              </ul>
            </div>
            <div class="pub-featured__body">
              <h3 class="pub-title" id="pub-${esc(featured.id)}-title">${esc(featured.title)}</h3>
              <p class="pub-authors">${authorsMarkup(featured.authors)}</p>
              <p class="body-copy pub-summary">${esc(t(featured.summary))}</p>
              <div class="pub-actions">
                ${featuredLink}
                ${copyButton}
              </div>
              ${doiLine}
            </div>
          </article>
          ${othersMarkup ? `<div class="pub-others">${othersMarkup}</div>` : ''}
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     Projects
     ------------------------------------------------------------------------ */

  function renderProjectLinks(links = []) {
    if (!Array.isArray(links) || !links.length) return '';
    const items = links.map((link) => {
      const href = safeHref(link.href);
      if (!href) return '';
      return `<li><a class="inline-link" href="${esc(href)}"${extAttrs(href)}>${esc(t(link.label))}${ICON.arrowUpRight}${externalSR(href)}</a></li>`;
    }).join('');
    return items ? `<ul class="project-links">${items}</ul>` : '';
  }

  function renderProjects() {
    const c = C();
    const rows = (c.projects || []).map((project) => `
      <li class="project-row">
        <div class="project-row__rail">
          <span class="project-tag"><span class="project-tag__dot" aria-hidden="true"></span>${esc(t(project.tag))}</span>
          ${project.meta ? `<p class="project-row__meta">${esc(t(project.meta))}</p>` : ''}
        </div>
        <div class="project-row__body">
          <h3 class="project-title">${withLineBreaks(t(project.title))}</h3>
          <p class="body-copy">${esc(t(project.description))}</p>
          ${renderProjectLinks(project.links)}
        </div>
      </li>
    `).join('');
    return `
      <section class="section section--projects" id="projects" aria-labelledby="projects-title">
        <div class="container">
          ${sectionHead('projects')}
          <ol class="project-list">${rows}</ol>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     Awards
     ------------------------------------------------------------------------ */

  function renderAwards() {
    const c = C();
    const groups = ['competitions', 'honors'].map((key) => {
      const group = c.awards[key];
      if (!group) return '';
      const items = group.items.map((item) => `
        <li class="award-item">
          <span class="award-year">${esc(item.year)}</span>
          <div class="award-content">
            <p class="award-name">${esc(t(item.title))}</p>
            ${item.prize ? `<p class="award-prize">${esc(t(item.prize))}${item.note ? ` <span class="award-note">· ${esc(t(item.note))}</span>` : ''}</p>` : ''}
            ${!item.prize && item.note ? `<p class="award-prize"><span class="award-note">${esc(t(item.note))}</span></p>` : ''}
          </div>
        </li>
      `).join('');
      return `
        <div class="award-group">
          <div class="award-group__head">
            <h3 class="award-group__title">${esc(t(group.label))}</h3>
            <p class="award-group__summary">${esc(t(group.summary))}</p>
          </div>
          <ul class="award-list">${items}</ul>
        </div>
      `;
    }).join('');
    return `
      <section class="section section--awards" id="awards" aria-labelledby="awards-title">
        <div class="container">
          ${sectionHead('awards')}
          <div class="awards-grid">${groups}</div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     Contact + footer
     ------------------------------------------------------------------------ */

  function renderContact() {
    const c = C();
    const ct = c.contact;
    const p = c.profile;
    const mail = `mailto:${p.email}`;
    const github = safeHref(p.github);
    return `
      <section class="section section--contact" id="contact" aria-labelledby="contact-title">
        <div class="contact__trace" aria-hidden="true">${contactTraceSvg()}</div>
        <div class="container">
          <div class="contact-grid">
            <div class="contact-main">
              <span class="contact-mark" aria-hidden="true">ϵ</span>
              <h2 class="contact-headline" id="contact-title">${withLineBreaks(t(ct.headline))}</h2>
              <p class="contact-body">${esc(t(ct.body))}</p>
            </div>
            <div class="contact-side">
              <a class="contact-email" href="${esc(mail)}">${esc(p.email)}${ICON.arrowUpRight}</a>
              <p class="contact-note">${esc(t(ct.emailNote))}</p>
              <div class="contact-actions">
                <button class="btn btn--ghost-light" type="button" data-copy-email>${ICON.copy}<span class="btn__label">${esc(t(c.ui.copyEmail))}</span></button>
                ${github ? `<a class="btn btn--ghost-light" href="${esc(github)}"${extAttrs(github)}>${ICON.github}<span class="btn__label">${esc(t(ct.githubLabel))}</span>${externalSR(github)}</a>` : ''}
                ${profileLinkButtons()}
              </div>
            </div>
          </div>
        </div>
      </section>
      `;
  }

  function renderFooter() {
    const c = C();
    const p = c.profile;
    const github = safeHref(p.github);
    const year = new Date().getFullYear();
    return `
      <div class="container site-footer__inner">
        <div class="site-footer__brand">
          ${logoMark()}
          <p class="site-footer__motto">${esc(t(c.footer.motto))}</p>
        </div>
        <div class="site-footer__meta">
          <p>© ${year} <span lang="zh-CN">${esc(p.chineseName || p.name.zh)}</span> <span lang="en">${esc(p.latinName || p.name.en)}</span></p>
          <p>${esc(t(c.ui.lastUpdated))} ${esc(c.meta.lastUpdated)}</p>
          <div class="site-footer__links">
            ${github ? `<a href="${esc(github)}"${extAttrs(github)}>${esc(t(c.ui.viewSource))}${ICON.arrowUpRight}${externalSR(github)}</a>` : ''}
            <a href="#top">${esc(t(c.ui.backToTop))}${ICON.arrowUp}</a>
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Render + interactions
     ------------------------------------------------------------------------ */

  function renderAll() {
    const c = C();
    applyMeta();
    els.header.innerHTML = renderHeader();
    els.main.innerHTML = [
      renderHero(),
      renderUpdates(),
      renderAbout(),
      renderResearch(),
      renderPublications(),
      renderProjects(),
      renderAwards(),
      renderContact()
    ].filter(Boolean).join('');
    els.footer.innerHTML = renderFooter();
    state.menuOpen = false;
    document.body.classList.remove('menu-open');
    collectSections();
    updateActiveNav();
    setMenu(false);
  }

  function setLanguage(next) {
    if (next === state.lang || (next !== 'zh' && next !== 'en')) return;
    state.lang = next;
    try { window.localStorage.setItem('jt-lang', next); } catch (_) { /* ignore */ }
    if (state.menuOpen) setMenu(false);
    const y = window.scrollY;
    renderAll();
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: y, behavior: 'auto' });
      const nextButton = $(`.lang-btn[data-lang="${next}"]`);
      if (nextButton) nextButton.focus({ preventScroll: true });
    });
  }

  function announce(message) {
    if (!els.live) return;
    els.live.textContent = '';
    window.setTimeout(() => { els.live.textContent = message; }, 30);
  }

  function showToast(message) {
    if (!els.toast) return;
    window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove('is-visible');
    }, 2400);
  }

  async function writeClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) { /* fall through to legacy path */ }
    }
    const holder = document.createElement('textarea');
    holder.value = text;
    holder.setAttribute('readonly', '');
    holder.style.position = 'fixed';
    holder.style.top = '-1000px';
    holder.style.opacity = '0';
    document.body.appendChild(holder);
    holder.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
    holder.remove();
    return ok;
  }

  async function handleCopy(button, text, successMessage) {
    if (!button || !text) return;
    const label = $('.btn__label', button);
    const original = label ? label.textContent : '';
    let ok = false;
    try { ok = await writeClipboard(text); } catch (_) { ok = false; }
    if (!ok) {
      announce(t(C().ui.copyFailed));
      showToast(t(C().ui.copyFailed));
      return;
    }
    if (label) label.textContent = successMessage;
    button.classList.add('is-copied');
    announce(successMessage);
    showToast(successMessage);
    window.clearTimeout(button._copyReset);
    button._copyReset = window.setTimeout(() => {
      if (!button.isConnected) return;
      if (label) label.textContent = original;
      button.classList.remove('is-copied');
    }, 2400);
  }

  function onDocumentClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const langButton = target.closest('.lang-btn[data-lang]');
    if (langButton) {
      setLanguage(langButton.dataset.lang);
      return;
    }

    const menuButton = target.closest('#menu-toggle');
    if (menuButton) {
      setMenu(!state.menuOpen);
      return;
    }

    const emailButton = target.closest('[data-copy-email]');
    if (emailButton) {
      handleCopy(emailButton, C().profile.email, t(C().ui.emailCopied));
      return;
    }

    const bibButton = target.closest('[data-copy-bibtex]');
    if (bibButton) {
      const pub = C().publications[Number(bibButton.dataset.copyBibtex)];
      if (pub && pub.bibtex) handleCopy(bibButton, pub.bibtex, t(C().ui.bibtexCopied));
      return;
    }

    if (target.closest('#site-header a')) {
      setMenu(false);
      return;
    }

    if (state.menuOpen && !target.closest('#site-header')) {
      setMenu(false);
    }
  }

  function onDocumentKeydown(event) {
    if (event.key === 'Escape' && state.menuOpen) {
      setMenu(false);
      const toggle = $('#menu-toggle');
      if (toggle) toggle.focus({ preventScroll: true });
    }
  }

  function showFatalError(error) {
    const main = $('#main');
    if (!main) return;
    const detail = error && error.message
      ? `<p class="body-copy">技术信息：<code>${esc(error.message)}</code></p>`
      : '';
    main.innerHTML = `
      <section class="section section--about">
        <div class="container">
          <h1 class="about-lead">祝京涛 · Jingtao Zhu</h1>
          <p class="body-copy">页面内容没有成功载入，请刷新重试。若问题持续，请运行 <code>npm run check</code> 查看 <code>content.js</code> 的错误。</p>
          ${detail}
          <p class="body-copy"><a class="inline-link" href="mailto:c_jingtaozhu@163.com">c_jingtaozhu@163.com</a></p>
        </div>
      </section>
    `;
  }

  function init() {
    if (!window.SITE_CONTENT) {
      showFatalError(new Error('content.js 没有返回 SITE_CONTENT'));
      return;
    }
    try {
      els = {
        header: $('#site-header'),
        main: $('#main'),
        footer: $('#site-footer'),
        toast: $('#toast'),
        live: $('#live-region')
      };
      state.lang = getInitialLang();
      booted = true;
      renderAll();
      document.addEventListener('click', onDocumentClick);
      document.addEventListener('keydown', onDocumentKeydown);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', () => {
        if (state.menuOpen && window.innerWidth > 960) setMenu(false);
        onScroll();
      }, { passive: true });
      window.requestAnimationFrame(updateActiveNav);
    } catch (error) {
      console.error(error);
      booted = false;
      showFatalError(error);
    }
  }

  function boot() {
    const script = document.createElement('script');
    script.src = `content.js?v=${Date.now()}`;
    script.onload = init;
    script.onerror = () => showFatalError(new Error('无法加载 content.js'));
    document.head.appendChild(script);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
