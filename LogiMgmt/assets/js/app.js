/* ============================================================
 * 《物流運籌管理》第三版　廣宣頁　互動邏輯
 * 渲染（特色／序文／五篇頁籤／認證／統計／三部曲）· 連結設定 · 選單 · 導覽高亮
 * ============================================================ */
(function () {
  'use strict';

  const BOOK = window.LM_CHAPTERS;
  const P = window.LM_PROMO;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const EXAM_CLASS = { '必考': 'badge-must', '選考': 'badge-opt', '延伸': 'badge-ext' };
  const PART_NUM = ['', '第一篇', '第二篇', '第三篇', '第四篇', '第五篇'];

  /* --------- 連結：依 content.js 設定；null 則隱藏按鈕、顯示替代說明 --------- */
  function applyLinks() {
    $$('[data-link]').forEach(a => {
      const url = P.links[a.dataset.link];
      if (url) {
        a.href = url;
        if (!/^https?:/.test(url)) { a.removeAttribute('target'); a.removeAttribute('rel'); }
      } else {
        a.removeAttribute('target');
        a.removeAttribute('rel');
        if (a.closest('.panel') || a.closest('.foot-links')) a.hidden = true;
      }
    });
    $$('[data-pending]').forEach(p => { p.hidden = !!P.links[p.dataset.pending]; });
  }

  /* --------- 第三版新特色 --------- */
  function renderFeatures() {
    $('#features-grid').innerHTML = P.features.map(f => `
      <article class="feature-card c-${f.color}">
        <p class="feature-num">FEATURE ${f.n}</p>
        <h3 class="feature-title">${f.title}</h3>
        <p class="feature-body">${f.body}</p>
      </article>`).join('');
  }

  /* --------- 序文短引（quote 空白者不顯示） --------- */
  function renderPrefaces() {
    $('#prefaces-grid').innerHTML = P.prefaces.filter(p => p.quote).map(p => `
      <figure class="preface-card">
        <p class="preface-role">${esc(p.role)}</p>
        <blockquote>
          <p class="preface-quote">${esc(p.quote)}</p>
          ${p.more ? `<p class="preface-more">${esc(p.more)}</p>` : ''}
        </blockquote>
        <figcaption><strong>${esc(p.name)}</strong><span>${esc(p.title)}</span></figcaption>
      </figure>`).join('');
  }

  /* --------- 全書架構：五篇頁籤（WAI-ARIA tabs） --------- */
  /* 每章一張可展開卡：原生 <details>，無 JS／列印也能展開（設計規範第 6 節第 2 條） */
  function chapterRow(c) {
    const isNew = !!c.special;
    const secs = (c.sections || []).map(s => `
      <li><span class="lm-sec-no">${esc(s.no)}</span><span class="lm-sec-title">${esc(s.title)}</span>${
        s.keywords && s.keywords.length ? `<span class="lm-sec-kw">${s.keywords.map(esc).join(' · ')}</span>` : ''}</li>`).join('');
    const objs = (c.objectives || []).map(o => `<li>${esc(o)}</li>`).join('');
    const fig = c.figure ? `
        <figure class="lm-fig">
          <button type="button" class="lm-fig-btn" data-zoom="assets/img/${esc(c.figure.file)}" data-cap="${esc(c.figure.caption)}" aria-label="放大檢視：${esc(c.figure.caption)}">
            <img src="assets/img/${esc(c.figure.file)}" alt="${esc(c.figure.caption)}" loading="lazy">
          </button>
          <figcaption>${esc(c.figure.caption)}<span>${esc(c.figure.ref)}（重繪圖，點圖放大）</span></figcaption>
        </figure>` : '';
    const body = (secs || objs || c.core_question) ? `${fig}
        <div class="lm-ch-body">
          ${secs ? `<div><h4 class="lm-h">本章大綱${c.pages ? `<small>課本 ${esc(c.pages)}</small>` : ''}</h4><ol class="lm-secs">${secs}</ol></div>` : ''}
          <div>
            ${objs ? `<h4 class="lm-h">學習目標</h4><ul class="klist">${objs}</ul>` : ''}
            ${c.core_question ? `<div class="qbox lm-q"><strong>核心問題</strong><p>${esc(c.core_question)}</p></div>` : ''}
            ${c.case ? `<div class="lm-case"><strong>思考案例</strong><p>${esc(c.case)}</p>${
              c.case_link ? `<a class="lm-case-link" href="${esc(c.case_link.url)}" target="_blank" rel="noopener">▶ ${esc(c.case_link.label)} ↗</a>` : ''}</div>` : ''}
          </div>
        </div>` : '';
    return `
      <li class="ch-row${isNew ? ' is-new' : ''}" id="row-${c.code}">
        <details${body ? '' : ' class="lm-empty"'}>
          <summary>
            <span class="ch-code">${c.code}</span>
            <span class="ch-name">${esc(c.title)}${isNew ? `<span class="badge badge-new">${esc(c.special)}</span>` : ''}
              ${c.subtitle ? `<span class="ch-sub">${esc(c.subtitle)}</span>` : ''}</span>
            <span class="badge ${EXAM_CLASS[c.exam] || ''}">${c.exam}</span>
          </summary>
          ${body}
        </details>
      </li>`;
  }

  function casesBlock(part) {
    const groups = {};
    part.cases.forEach(c => { (groups[c.section] = groups[c.section] || []).push(c); });
    const label = { '第二部分': '競爭力專文', '第三部分': '物流服務案例' };
    const caseUrl = P.links.cases;
    return `
      <p class="cases-note">${esc(part.note || '')}</p>
      ${Object.entries(groups).map(([sec, list]) => `
        <h4 class="cases-sec">${sec}　${label[sec] || ''}（${list.length}）</h4>
        <ol class="case-list">${list.map(c => `<li>${esc(c.title)}</li>`).join('')}</ol>`).join('')}
      ${caseUrl ? `<a class="btn btn-secondary" href="${caseUrl}" target="_blank" rel="noopener">公開試讀：前往案例篇 ↗</a>` : ''}`;
  }

  function renderParts() {
    const tabs = $('#part-tabs');
    const panels = $('#part-panels');
    tabs.innerHTML = BOOK.parts.map((p, i) => `
      <button type="button" role="tab" class="part-tab" id="tab-p${p.part}"
        aria-controls="panel-p${p.part}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
        <span class="part-tab-num">${PART_NUM[p.part]}</span>
        <span class="part-tab-name">${esc(p.name)}</span>
      </button>`).join('');

    panels.innerHTML = BOOK.parts.map((p, i) => `
      <div role="tabpanel" class="part-panel" id="panel-p${p.part}" aria-labelledby="tab-p${p.part}" tabindex="0" ${i === 0 ? '' : 'hidden'}>
        <p class="part-tagline">${esc(P.partTaglines[p.part] || '')}</p>
        ${p.chapters.length ? `<ul class="ch-list">${p.chapters.map(chapterRow).join('')}</ul>` : ''}
        ${p.cases ? casesBlock(p) : ''}
      </div>`).join('');

    const tabEls = $$('[role=tab]', tabs);
    tabEls.forEach((t, i) => {
      t.addEventListener('click', () => selectTab(i));
      t.addEventListener('keydown', e => {
        let n = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabEls.length;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabEls.length) % tabEls.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End') n = tabEls.length - 1;
        if (n !== null) { e.preventDefault(); selectTab(n); tabEls[n].focus(); }
      });
    });
  }

  function selectTab(idx) {
    $$('#part-tabs [role=tab]').forEach((t, i) => {
      const on = i === idx;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
  }

  /* CH13 主視覺卡 → 切到第四篇並標示 CH13 */
  function bindCh13() {
    $('#ch13-card').addEventListener('click', e => {
      e.preventDefault();
      const idx = BOOK.parts.findIndex(p => p.part === 4);
      selectTab(idx);
      const row = $('#row-CH13');
      if (row) {
        const d = row.querySelector('details');
        if (d) d.open = true;
        row.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
        row.classList.remove('flash'); void row.offsetWidth; row.classList.add('flash');
      }
    });
  }

  /* --------- TALM 認證卡 --------- */
  function renderTalm() {
    const t = P.talm;
    const n = BOOK.exam_note;
    const cards = [
      { k: '證照名稱', v: `「${t.name}」`, s: t.org },
      { k: '教育部採認', v: `證照代碼 ${t.code}`, s: '技專校院師生取得民間職業能力鑑定證書採認計畫' },
      { k: '考試範圍', v: '第 1～8 章必考', s: `${n['選考'].replace('第9～11章', '第 9～11 章')}；第 12～13 章為延伸閱讀` },
      { k: '通過標準', v: `${t.passScore} 分`, s: '命題方式以協會公告為準' },
      { k: '教材優惠', v: `折抵 NT$${t.discount}`, s: '報名時輸入教材內頁的優惠序號' }
    ];
    $('#talm-grid').innerHTML = cards.map(c => `
      <div class="talm-card"><p class="talm-k">${c.k}</p><p class="talm-v">${esc(c.v)}</p><p class="talm-s">${esc(c.s)}</p></div>`).join('');
  }

  /* --------- 統計數字 --------- */
  function renderStats() {
    $('#stats-row').innerHTML = P.stats.map(s => `
      <div class="stat"><span class="stat-num">${s.num}</span><span class="stat-label">${s.label}</span></div>`).join('');
  }

  /* --------- 影音（有 Stream id 才顯示整區） --------- */
  function renderVideos() {
    const list = P.videos.filter(v => v.id && v.customer);
    if (!list.length) return;
    $('#video-grid').innerHTML = list.map(v => `
      <figure class="video-card">
        <div class="video-frame">
          <iframe src="https://customer-${v.customer}.cloudflarestream.com/${v.id}/iframe" title="${esc(v.ch + ' ' + v.title)}"
            loading="lazy" allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
        </div>
        <figcaption><strong>${v.ch}　${esc(v.title)}</strong>${v.note ? `<span>${esc(v.note)}</span>` : ''}</figcaption>
      </figure>`).join('');
    $('#video').hidden = false;
  }

  /* --------- 三部曲 --------- */
  function renderSeries() {
    $('#series-list').innerHTML = P.series.map(s => {
      const url = s.linkKey ? P.links[s.linkKey] : null;
      const inner = `
        <span class="series-order">${s.order}</span>
        <span class="series-title">${esc(s.title)}</span>
        <span class="series-theme">${esc(s.theme)}</span>
        ${s.current ? '<span class="series-here">本書</span>' : ''}`;
      return `<li class="series-item${s.current ? ' is-current' : ''}">${url ? `<a href="${url}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
    }).join('');
  }

  /* --------- 行動版選單 --------- */
  function setupMenu() {
    const btn = $('#menu-btn');
    const nav = $('#site-nav');
    const close = () => { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    $$('a', nav).forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* --------- 導覽高亮 --------- */
  function setupScrollSpy() {
    const links = $$('#site-nav a[href^="#"]:not(.nav-cta)');
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.removeAttribute('aria-current'));
        const a = map.get(en.target.id);
        if (a) a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* --------- 圖片燈箱（原生 <dialog>：Esc 關閉、焦點自動回到觸發按鈕） --------- */
  function setupLightbox() {
    const dlg = $('#lm-lightbox');
    if (!dlg || typeof dlg.showModal !== 'function') return; // 不支援時維持一般圖片
    const img = $('img', dlg);
    const cap = $('figcaption', dlg);
    document.addEventListener('click', e => {
      const btn = e.target.closest('.lm-fig-btn');
      if (btn) {
        img.src = btn.dataset.zoom;
        img.alt = btn.dataset.cap;
        cap.textContent = btn.dataset.cap;
        dlg.showModal();
        return;
      }
      if (e.target === dlg || e.target.closest('.lm-lb-close')) dlg.close();
    });
  }

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function init() {
    renderFeatures();
    renderPrefaces();
    renderParts();
    bindCh13();
    renderTalm();
    renderStats();
    renderVideos();
    renderSeries();
    applyLinks();
    setupMenu();
    setupScrollSpy();
    setupLightbox();
    // 列印時展開所有章節
    window.addEventListener('beforeprint', () => $$('.ch-row details').forEach(d => { d.open = true; }));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
