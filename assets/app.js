(function () {
  'use strict';
  var CH = window.CHAPTERS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Render ---------- */
  var sectionCount = 0, figCount = 0;
  var gridHtml = '', navHtml = '', bodyHtml = '';
  CH.forEach(function (c) {
    var cid = 'ch-' + c.id;
    var demoN = c.sections.reduce(function (n, s) { return n + (s.html.match(/data-demo=/g) || []).length; }, 0);
    gridHtml += '<a class="ch-card" href="#' + cid + '" style="--cc:' + c.color + '">' +
      '<span class="n">' + c.num + (demoN ? ' · 互动 ×' + demoN : '') + '</span><span class="t">' + esc(c.title) + '</span>' +
      '<span class="s">' + esc(c.summary) + '</span>' +
      '<span class="tags">' + c.sections.slice(0, 4).map(function (s) { return '<span>' + esc(s.title) + '</span>'; }).join('') +
      (c.sections.length > 4 ? '<span>+' + (c.sections.length - 4) + '</span>' : '') + '</span></a>';

    navHtml += '<div class="nav-ch" data-ch="' + cid + '"><a href="#' + cid + '"><span class="num">' + c.num + '</span>' + esc(c.title) + '</a><ul class="nav-sub">' +
      c.sections.map(function (s) { return '<li><a href="#' + cid + '-' + s.id + '">' + esc(s.title) + '</a></li>'; }).join('') + '</ul></div>';

    bodyHtml += '<article class="chapter" id="' + cid + '" style="--cc:' + c.color + '">' +
      '<header class="ch-head"><div class="num">CHAPTER ' + c.num + '</div><h2>' + esc(c.title) + '</h2><div class="en">' + esc(c.en) + '</div>' +
      '<p>' + c.intro + '</p><div class="toc">' +
      c.sections.map(function (s, i) { return '<a href="#' + cid + '-' + s.id + '">' + (i + 1) + '. ' + esc(s.title) + '</a>'; }).join('') +
      '</div></header>' +
      c.sections.map(function (s, i) {
        sectionCount++;
        figCount += (s.html.match(/<figure/g) || []).length;
        return '<section class="sec" id="' + cid + '-' + s.id + '"><h3><span class="idx">' + c.num + '.' + (i + 1) + '</span>' + esc(s.title) + '</h3>' + s.html + '</section>';
      }).join('') + '</article>';
  });
  $('#chapterGrid').innerHTML = gridHtml;
  $('#nav').innerHTML = navHtml;
  $('#chapters').innerHTML = bodyHtml;
  $('#heroStats').innerHTML =
    '<div><b>' + CH.length + '</b>个章节</div><div><b>' + sectionCount + '</b>个知识点</div><div><b>' + figCount + '</b>张图示</div><div><b>' + $$('[data-demo]').length + '</b>个互动演示</div>';

  /* ---------- Demos (run before building search index so their text is searchable) ---------- */
  var demos = window.DEMOS || {};
  $$('[data-demo]').forEach(function (el) {
    var fn = demos[el.dataset.demo];
    if (!fn) return;
    try { fn(el); } catch (e) { el.innerHTML = '<div class="muted-s">演示加载失败：' + esc(e.message) + '</div>'; if (window.console) console.error(e); }
  });

  /* ---------- Theme ---------- */
  function currentTheme() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  $$('[data-theme-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('aigc-kb-theme', next); } catch (e) {}
    });
  });

  /* ---------- Mobile nav ---------- */
  function closeNav() { document.body.classList.remove('nav-open'); }
  $('#menuBtn').addEventListener('click', function () { document.body.classList.toggle('nav-open'); });
  $('#scrim').addEventListener('click', closeNav);
  $('#sidebar').addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });

  /* ---------- Scroll: progress, to-top, scrollspy ---------- */
  var progress = $('#progress'), totop = $('#totop');
  var secs = $$('.sec'), chs = $$('.chapter');
  var navChs = $$('.nav-ch'), subLinks = $$('.nav-sub a');
  var lastKey = null;
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    totop.classList.toggle('show', h.scrollTop > 800);
    var y = 120, cur = null, curCh = null;
    for (var i = 0; i < secs.length; i++) { if (secs[i].getBoundingClientRect().top <= y) cur = secs[i]; else break; }
    for (var j = 0; j < chs.length; j++) { if (chs[j].getBoundingClientRect().top <= y) curCh = chs[j]; else break; }
    var id = cur ? cur.id : null, key = id + '|' + (curCh ? curCh.id : '');
    if (key === lastKey) return;
    lastKey = key;
    navChs.forEach(function (n) { n.classList.toggle('active', !!curCh && n.dataset.ch === curCh.id); });
    subLinks.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('active', on);
      if (on && window.innerWidth > 900) {
        var nav = $('#nav'), r = a.getBoundingClientRect(), nr = nav.getBoundingClientRect();
        if (r.top < nr.top + 40 || r.bottom > nr.bottom - 40) nav.scrollTop += r.top - nr.top - nr.height / 2;
      }
    });
  }
  var ticking = false;
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); } }, { passive: true });
  onScroll();
  totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---------- Search ---------- */
  var index = [];
  CH.forEach(function (c) {
    c.sections.forEach(function (s) {
      var el = document.getElementById('ch-' + c.id + '-' + s.id);
      var clone = el.cloneNode(true);
      $$('svg,canvas,script', clone).forEach(function (n) { n.remove(); });
      index.push({ href: '#' + el.id, ch: c.num + ' ' + c.title, title: s.title, text: clone.textContent.replace(/\s+/g, ' ') });
    });
  });
  var sInput = $('#search'), sBox = $('#searchResults'), nav = $('#nav');
  function hl(str, q) {
    var i = str.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return esc(str);
    return esc(str.slice(0, i)) + '<mark>' + esc(str.slice(i, i + q.length)) + '</mark>' + esc(str.slice(i + q.length));
  }
  sInput.addEventListener('input', function () {
    var q = sInput.value.trim();
    if (!q) { sBox.hidden = true; nav.hidden = false; return; }
    var ql = q.toLowerCase();
    var res = index.map(function (it) {
      var inTitle = it.title.toLowerCase().indexOf(ql) >= 0;
      var p = it.text.toLowerCase().indexOf(ql);
      return { it: it, score: inTitle ? 2 : (p >= 0 ? 1 : 0), p: p };
    }).filter(function (r) { return r.score; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 30);
    sBox.hidden = false; nav.hidden = true;
    if (!res.length) { sBox.innerHTML = '<div class="search-empty">没有找到「' + esc(q) + '」相关内容，换个关键词试试。</div>'; return; }
    sBox.innerHTML = res.map(function (r) {
      var snip = '';
      if (r.p >= 0) { var st = Math.max(0, r.p - 14); snip = (st > 0 ? '…' : '') + r.it.text.slice(st, r.p + q.length + 26) + '…'; }
      return '<a href="' + r.it.href + '">' + hl(r.it.title, q) + '<small>' + esc(r.it.ch) + (snip ? ' · ' + hl(snip, q) : '') + '</small></a>';
    }).join('');
  });
  sInput.addEventListener('keydown', function (e) { if (e.key === 'Escape') { sInput.value = ''; sInput.dispatchEvent(new Event('input')); } });
  document.addEventListener('keydown', function (e) {
    var tag = document.activeElement && document.activeElement.tagName;
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); if (window.innerWidth <= 900) document.body.classList.add('nav-open'); sInput.focus(); }
  });

  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 30); }
})();
