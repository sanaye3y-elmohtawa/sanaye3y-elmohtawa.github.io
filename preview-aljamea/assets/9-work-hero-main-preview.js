
(function () {
  var css = ''
    + '#work .case .case-samples{display:flex!important;flex-wrap:nowrap!important;gap:14px!important;height:236px!important;overflow-x:auto!important;overflow-y:hidden!important;align-items:flex-start!important;padding-bottom:10px;scroll-snap-type:x proximity;scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.38) rgba(0,0,0,.07);}'
    + '#work .case .case-samples::-webkit-scrollbar{height:8px;display:block;}'
    + '#work .case .case-samples::-webkit-scrollbar-track{background:rgba(0,0,0,.07);border-radius:4px;}'
    + '#work .case .case-samples::-webkit-scrollbar-thumb{background:rgba(0,0,0,.38);border-radius:4px;}'
    + '#work .case .case-samples > figure{flex:0 0 auto!important;height:236px!important;width:127px!important;min-width:127px!important;margin:0!important;position:relative!important;overflow:hidden;border-radius:0;scroll-snap-align:start;}'
    + '#work .case .case-samples > figure > img{display:block!important;height:100%!important;width:100%!important;object-fit:cover;}'
    + '#work .case .case-samples > figure > a.mx-link{position:absolute;inset:0;z-index:3;background:transparent!important;}'
    + '#work .case .ias-grids{display:none!important;}'
    + '#work .case .cm-btn-top{display:none!important;}'
    + '#work .case .case-pin{box-sizing:border-box!important;height:100vh!important;max-height:100vh!important;padding-top:6vh!important;padding-bottom:6vh!important;overflow:visible!important;align-items:center!important;}'
    + '#work .case.mx-flow{height:auto!important;}'
    + '#work .case.mx-flow .case-pin{position:static!important;height:auto!important;max-height:none!important;overflow:visible!important;align-items:flex-start!important;}'
    + '@media (max-width:860px){#work .case .case-samples{height:180px!important;gap:10px!important;padding-bottom:8px;}'
    + '#work .case .case-samples > figure{height:180px!important;width:97px!important;min-width:97px!important;}}';
  function put() {
    var old = document.getElementById('mx-grid-css');
    if (old) old.parentNode.removeChild(old);
    var st = document.createElement('style');
    st.id = 'mx-grid-css';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }
  put();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put);
  window.addEventListener('load', put);
  [300, 900, 1800, 3000].forEach(function (t) { setTimeout(function () { if (window.__mxSync) window.__mxSync(); if (window.__mxBrands) window.__mxBrands(); if (window.__mxPins) window.__mxPins(); if (window.__mxTiles) window.__mxTiles(); }, t); });
})();

/* Work intro: full-viewport hero section (photo left, big display type right),
   scroll transition into the cases, marker highlights on four phrases.
   Copy is never edited: words are only wrapped in spans for painting. */
(function () {
  var FONT_HREF = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&display=swap';

  var CSS = [
    /* ---- full-viewport section ---- */
    '#work{position:relative}',
    '#work .work-intro{',
    '  position:sticky!important;top:0!important;',
    '  height:100svh!important;min-height:100svh!important;',
    '  box-sizing:border-box!important;',
    '  margin:0!important;padding:clamp(18px,5vh,64px) clamp(20px,4.6vw,72px)!important;',
    '  display:grid!important;',
    '  grid-template-columns:minmax(0,38%) minmax(0,1fr)!important;',
    '  align-items:center!important;',
    '  column-gap:clamp(28px,4.6vw,88px)!important;',
    '  background:#f4efec;',
    '  --p:0;',
    '  transform:translate3d(0,calc(var(--p) * -9vh),0);',
    '  opacity:calc(1 - var(--p) * .72);',
    '  will-change:transform,opacity;',
    '}',
    /* photo: left column, tall editorial crop */
    '#work .work-intro .intro-photo{',
    '  display:block!important;position:relative!important;inset:auto!important;',
    '  justify-self:start!important;align-self:center!important;',
    '  height:min(70svh,620px)!important;width:auto!important;aspect-ratio:4/5!important;',
    '  max-width:100%!important;margin:0!important;',
    '  border-radius:22px!important;overflow:hidden!important;',
    '  box-shadow:0 30px 70px rgba(20,17,15,.20)!important;',
    '  background:none!important;opacity:1!important;z-index:1!important;',
    '  transform:scale(calc(1 - var(--p) * .05));transform-origin:50% 60%;',
    '}',
    '#work .work-intro .intro-photo::before{display:none!important}',
    '#work .work-intro .intro-photo img{',
    '  display:block!important;width:100%!important;height:100%!important;',
    '  object-fit:cover!important;object-position:50% 40%!important;',
    '  -webkit-mask-image:none!important;mask-image:none!important;',
    '  mix-blend-mode:normal!important;opacity:1!important;',
    '}',
    /* the intro screen sits on the same paper as the cards */
    '#work .work-intro{background:#f4efec!important}',
    '#work .work-intro::before,#work .work-intro::after{display:none!important}',
    '#work .work-intro .work-lede .kw{opacity:1!important;color:inherit!important}',
    /* display type */
    '#work .work-intro .wl-stack{',
    '  grid-column:2!important;',
    '  font-family:"Fraunces",Georgia,"Times New Roman",serif!important;',
    '  font-size:clamp(2.1rem,3.55vw,4rem)!important;',
    '  line-height:1.12!important;',
    '  letter-spacing:-.022em!important;',
    '  font-weight:400!important;',
    '  font-optical-sizing:auto;',
    '  font-variation-settings:"SOFT" 0,"WONK" 0;',
    '  color:#14110f!important;',
    '  text-align:left!important;',
    '  max-width:none!important;',
    '  margin:0!important;',
    '  text-wrap:pretty;',
    '  opacity:1!important;transform:none!important;transition:none!important;',
    '}',
    /* no drift, no flicker: words stay put */
    '#work .work-lede .kw,#work .work-lede .kw>*{translate:none!important;transform:none!important;transition:none!important;animation:none!important}',
    '#work .work-lede,#work .work-intro .work-lede{opacity:1!important;transform:none!important;transition:none!important}',
    /* ---- the cases are stacked cards ---- */
    '#work .case{position:relative!important;background:transparent!important;border-radius:0!important;box-shadow:none!important}',
    '#work .case-pin{',
    '  background:#f7f4ef!important;',
    '  border-radius:clamp(16px,2.2vw,30px)!important;',
    '  box-shadow:0 24px 60px rgba(20,17,15,.15),0 -1px 0 rgba(20,17,15,.04)!important;',
    '  overflow:hidden!important;',
    '  min-height:calc(100svh - 176px)!important;',
    '  align-items:flex-start!important;',
    '  transform-origin:50% 0!important;',
    '  will-change:transform,opacity;',
    '}',
    '#work .case:not(:has(.case-samples)){height:auto!important;min-height:calc(100svh + 320px)!important}',
    '#work .case:not(:has(.case-samples)) .case-pin{position:sticky!important;top:76px!important}',
    '#work .work-intro .wl-stack .work-lede{',
    '  font-family:inherit!important;font-size:inherit!important;',
    '  line-height:inherit!important;letter-spacing:inherit!important;',
    '  font-weight:inherit!important;color:inherit!important;',
    '  margin:0!important;padding:0!important;max-width:none!important;',
    '  text-align:left!important;opacity:1!important;transform:none!important;',
    '  transition:none!important;',
    '}',
    '#work .work-intro .wl-stack .work-lede + .work-lede{margin-top:.18em!important}',
    /* markers: geometry comes from measured font metrics at runtime */
    '.kw>.hlw,.kw>.hlw-s{position:relative;display:inline-block;line-height:inherit;isolation:isolate;color:inherit}',
    '.kw>.hlw::before,.hlw::before,.kw>.hlw-s::before,.hlw-s::before{',
    '  content:"";position:absolute;left:-.03em;right:-.03em;',
    '  bottom:var(--hl-bottom,.36em);height:var(--hl-h,.6em);',
    '  z-index:-1;pointer-events:none;background-repeat:no-repeat;',
    '  background-size:100% 100%,100% 70%,100% 26%;',
    '  background-position:0 0,0 10%,0 74%;',
    '}',
    '.kw>.hlw::before,.hlw::before{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%205.2%20100%2024.6%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%23bc6a30%27%20fill-opacity%3D%270.50%27%20d%3D%27M2.6%2C9.2%20C16%2C7.6%2034%2C8.6%2050%2C7.8%20C66%2C7.0%2084%2C8.2%2097.2%2C10.1%20L97.0%2C25.4%20C86%2C27.6%2070%2C26.6%2054%2C27.5%20C36%2C28.4%2016%2C27.2%202.9%2C26.4%20Z%27%2F%3E%3C%2Fsvg%3E"),url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%205.2%20100%2024.6%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%23a1531f%27%20fill-opacity%3D%270.26%27%20d%3D%27M4.4%2C14.0%20C22%2C12.8%2044%2C13.8%2062%2C13.0%20C78%2C12.3%2090%2C13.2%2095.6%2C14.2%20L95.4%2C23.8%20C84%2C25.2%2064%2C24.4%2046%2C25.2%20C30%2C25.9%2015%2C25.2%204.9%2C24.6%20Z%27%2F%3E%3C%2Fsvg%3E"),url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%205.2%20100%2024.6%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%237a3d17%27%20fill-opacity%3D%270.20%27%20d%3D%27M3.4%2C23.6%20C22%2C22.6%2044%2C23.6%2064%2C22.8%20C80%2C22.2%2092%2C23.0%2096.6%2C23.7%20L96.8%2C26.6%20C84%2C28.0%2062%2C27.0%2044%2C27.9%20C27%2C28.6%2013%2C27.8%203.0%2C27.2%20Z%27%2F%3E%3C%2Fsvg%3E")}',
    '.kw>.hlw-s::before,.hlw-s::before{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%205.2%20100%2024.6%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%23c07a45%27%20fill-opacity%3D%270.44%27%20d%3D%27M2.6%2C9.2%20C16%2C7.6%2034%2C8.6%2050%2C7.8%20C66%2C7.0%2084%2C8.2%2097.2%2C10.1%20L97.0%2C25.4%20C86%2C27.6%2070%2C26.6%2054%2C27.5%20C36%2C28.4%2016%2C27.2%202.9%2C26.4%20Z%27%2F%3E%3C%2Fsvg%3E"),url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%205.2%20100%2024.6%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%23a1531f%27%20fill-opacity%3D%270.22%27%20d%3D%27M4.4%2C14.0%20C22%2C12.8%2044%2C13.8%2062%2C13.0%20C78%2C12.3%2090%2C13.2%2095.6%2C14.2%20L95.4%2C23.8%20C84%2C25.2%2064%2C24.4%2046%2C25.2%20C30%2C25.9%2015%2C25.2%204.9%2C24.6%20Z%27%2F%3E%3C%2Fsvg%3E"),url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%205.2%20100%2024.6%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20fill%3D%27%237a3d17%27%20fill-opacity%3D%270.16%27%20d%3D%27M3.4%2C23.6%20C22%2C22.6%2044%2C23.6%2064%2C22.8%20C80%2C22.2%2092%2C23.0%2096.6%2C23.7%20L96.8%2C26.6%20C84%2C28.0%2062%2C27.0%2044%2C27.9%20C27%2C28.6%2013%2C27.8%203.0%2C27.2%20Z%27%2F%3E%3C%2Fsvg%3E")}',
    /* mobile: photo above, type below, still one screen */
    '@media (max-width:860px){',
    '  #work .work-intro{',
    '    display:flex!important;flex-direction:column!important;justify-content:center!important;',
    '    align-items:stretch!important;row-gap:clamp(16px,3.2vh,28px)!important;',
    '    padding:clamp(14px,3.4vh,40px) 22px!important;',
    '  }',
    '  #work .work-intro .intro-photo{',
    '    width:100%!important;height:auto!important;max-height:50svh!important;',
    '    aspect-ratio:4/5!important;align-self:center!important;',
    '    border-radius:18px!important;',
    '  }',
    '  #work .work-intro .intro-photo img{object-position:50% 32%!important}',
    '  #work .case-pin{border-radius:14px!important;min-height:calc(100svh - 116px)!important}',
    '  #work .case:not(:has(.case-samples)){min-height:calc(100svh + 220px)!important}',
    '  #work .case:not(:has(.case-samples)) .case-pin{top:48px!important}',
    '  #work .work-intro .wl-stack{',
    '    font-size:clamp(1.55rem,7.1vw,2.25rem)!important;',
    '    line-height:1.16!important;text-align:left!important;',
    '  }',
    '}'
  ].join('\n');

  var PHOTO = '/assets/mustafa-coffee-teal.jpg';
  var FULL = ['story', 'strategy'];
  var SOFT = ['voice', 'ownership'];

  function injectCss() {
    var s = document.getElementById('work-hero-css');
    if (!s) { s = document.createElement('style'); s.id = 'work-hero-css'; }
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function injectFont() {
    if (document.getElementById('work-hero-font')) return;
    var l = document.createElement('link');
    l.id = 'work-hero-font'; l.rel = 'stylesheet'; l.href = FONT_HREF;
    document.head.appendChild(l);
  }

  function lede() { return document.querySelector('#work .work-intro .wl-stack'); }

  /* band geometry from the font's real metrics: band top on the x-height line,
     band bottom on the baseline + 1px */
  function measureBand() {
    var p = lede(); if (!p) return;
    var cs = getComputedStyle(p);
    var size = parseFloat(cs.fontSize) || 16;
    var lh = parseFloat(cs.lineHeight);
    if (!lh || isNaN(lh)) lh = size * 1.2;
    var weight = cs.fontWeight || '400';
    var fam = cs.fontFamily || 'serif';
    var c = document.createElement('canvas').getContext('2d');
    c.font = weight + ' ' + size + 'px ' + fam;
    var m = c.measureText('Hxpg');
    var asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent;
    var x = c.measureText('x');
    var xh = x.actualBoundingBoxAscent;
    if (!asc || !desc || !xh) return;
    var half = (lh - (asc + desc)) / 2;
    var baseline = half + asc;
    var bottom = Math.max(0, lh - baseline - 1);
    var height = xh + 1;
    p.style.setProperty('--hl-bottom', bottom.toFixed(2) + 'px');
    p.style.setProperty('--hl-h', height.toFixed(2) + 'px');
    window.__hlMetrics = { size: size, lh: lh, asc: asc, desc: desc, baseline: baseline, xh: xh, bottom: bottom, height: height };
  }

  function paint(phrase, cls) {
    var p = lede(); if (!p) return 0;
    var ws = [].slice.call(p.querySelectorAll('span.kw'));
    if (!ws.length) return 0;
    var text = ws.map(function (s) { return s.textContent; }).join(' ');
    var idx = text.indexOf(phrase); if (idx < 0) return 0;
    var pos = 0, hit = 0;
    ws.forEach(function (s) {
      var len = s.textContent.length, start = pos, end = pos + len;
      if (end > idx && start < idx + phrase.length && !s.querySelector('.hlw,.hlw-s')) {
        var t = s.textContent, m = t.match(/^([\s\S]*?)([,.!?;:]*)$/);
        while (s.firstChild) s.removeChild(s.firstChild);
        var inner = document.createElement('span');
        inner.className = cls; inner.textContent = m[1];
        s.appendChild(inner);
        if (m[2]) s.appendChild(document.createTextNode(m[2]));
        hit++;
      }
      pos = end + 1;
    });
    return hit;
  }

  function photo() { return; /* keep the portfolio's own portrait */ }

  /* group the lede lines into one display block so the intro is a two-column screen */
  function wrapStack() {
    var box = document.querySelector('#work .work-intro');
    if (!box || box.querySelector('.wl-stack')) return;
    var lines = [].slice.call(box.querySelectorAll('.work-lede'));
    if (!lines.length) return;
    var wrap = document.createElement('div');
    wrap.className = 'wl-stack';
    box.insertBefore(wrap, lines[0]);
    lines.forEach(function (p) { wrap.appendChild(p); });
  }

  function marks() {
    if (!lede()) return 0;
    var hits = 0;
    FULL.forEach(function (t) { hits += paint(t, 'hlw'); });
    SOFT.forEach(function (t) { hits += paint(t, 'hlw-s'); });
    if (hits) window.__workMarks = hits;
    return hits;
  }

  function apply() { injectCss(); injectFont(); photo(); wrapStack(); marks(); measureBand(); }

  /* ---- scroll hand-off: one linear move per card, no oscillation ---- */
  var raf = 0, tops = null, capsTop = 0, pinHs = [], pinTops = [];
  function measureTops() {
    tops = [].map.call(document.querySelectorAll('#work .case'), function (c) {
      return c.getBoundingClientRect().top + window.pageYOffset;
    });
    pinHs = [].map.call(document.querySelectorAll('#work .case .case-pin'), function (p) {
      return p.offsetHeight;
    });
    pinTops = [].map.call(document.querySelectorAll('#work .case .case-pin'), function (p) {
      return parseFloat(getComputedStyle(p).top) || 76;
    });
    var caps = document.querySelector('#caps');
    capsTop = caps ? caps.getBoundingClientRect().top + window.pageYOffset : 0;
    var cs = document.querySelectorAll('#work .case');
    for (var i = 0; i < cs.length; i++) cs[i].style.zIndex = String(2 + i);
  }
  function tick() {
    raf = 0;
    var intro = document.querySelector('#work .work-intro');
    var work = document.querySelector('#work');
    if (!intro || !work) return;
    var vh = window.innerHeight || 800;
    var sy = window.pageYOffset;
    var base = work.getBoundingClientRect().top + sy;
    var p = (sy - base) / vh;
    p = Math.max(0, Math.min(1, p));
    intro.style.setProperty('--p', p.toFixed(3));
    intro.style.visibility = p > 0.995 ? 'hidden' : 'visible';
    window.__workP = p;
    if (!tops || tops.length !== document.querySelectorAll('#work .case').length) measureTops();
    var pins = document.querySelectorAll('#work .case .case-pin');
    for (var i = 0; i < pins.length; i++) {
      var nextTop = (i < tops.length - 1) ? tops[i + 1] : capsTop;
      if (!nextTop) continue;
      var c = (sy + vh - nextTop) / vh;
      c = Math.max(0, Math.min(1, c));
      /* hold the card at its sticky line while the next card climbs over it */
      var ph = pinHs[i] || 0, pt = pinTops[i] || 76;
      var isLast = (i === pins.length - 1);
      var hold = isLast ? 0 : Math.max(0, Math.min(ph, sy + ph + pt - nextTop));
      pins[i].style.transform = 'translate3d(0,' + hold.toFixed(1) + 'px,0) scale(' + (1 - 0.05 * c).toFixed(4) + ')';
      pins[i].style.opacity = (1 - 0.42 * c).toFixed(3);
    }
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', function () { measureTops(); kick(); });
  }

  apply();
  document.addEventListener('DOMContentLoaded', apply);
  window.addEventListener('load', apply);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(apply);
  [300, 800, 1500, 2600, 4200, 7000].forEach(function (t) { setTimeout(apply, t); });
  var tries = 0, iv = setInterval(function () { apply(); if (++tries > 24) clearInterval(iv); }, 500);
  [600, 1600, 3200, 6000].forEach(function (t) { setTimeout(function () { measureTops(); kick(); }, t); });
  measureTops();
  kick();
})();

/* ============================================================
   v3 — portfolio pass:
   1) intro motion (lockup travels to the top right, orange
      portrait rises and settles top left)
   2) coffee photo instead of the dark portraits
   3) the five lines as an advancing statement block + a lone
      closing line
   4) smaller post thumbnails so every post fits in its card
   5) no fade-in on case content (nothing washed out, the
      full-story control always painted)
   6) "What I bring to the table" in the education treatment,
      with the orange portrait beside it
   7) the footer word in the education treatment
   ============================================================ */
(function () {
  var COFFEE = '/assets/mustafa-coffee-teal.jpg';
  var ORANGE = '/assets/mustafa-portrait-orange.jpg';

  var CSS = [
    /* ---- 1. intro ---- */
    '#name{min-height:200svh!important;position:relative!important}',
    '#name .name-page{min-height:200svh!important;display:block!important;padding:0!important}',
    '.topbar{justify-content:flex-end!important}',
    '.topbar .brand{opacity:0;transition:opacity .3s ease}',
    '.topbar .brand.on{opacity:1}',
    '#name .name-page-in{position:sticky!important;top:0!important;height:100svh!important;overflow:hidden!important}',
    '#name .open-lockup{visibility:hidden!important;pointer-events:none!important}',
    '#name{position:relative!important;z-index:4!important}',
    '#name #lk2 .lk-cap{margin:10px 0 0!important;text-align:center!important;line-height:1.5!important;opacity:.72!important;max-width:92vw!important}',
    '#name .open-titles,#name .open-market{opacity:0!important}',
    '.hero-wrap{margin-top:-460px!important;position:relative!important;z-index:1!important}',
    '#name #lk2{position:fixed!important;left:0!important;top:0!important;width:100vw!important;height:100svh!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;pointer-events:none!important;transform-origin:50% 50%!important;will-change:transform,opacity;z-index:5!important}',
    '#name #lk2 h1{margin:0!important;text-align:center!important;line-height:1.18!important;font-weight:400!important;white-space:nowrap!important}',
    '#name #lk2 p{margin:26px 0 0!important;text-align:center!important;letter-spacing:.34em!important;text-transform:uppercase!important}',
    '#name .open-titles,#name .open-market{will-change:opacity}',
    '#name .name-orange{',
    '  position:fixed!important;left:96px!important;top:634px!important;width:148px!important;height:148px!important;',
    '  width:min(36vw,330px)!important;height:min(36vw,330px)!important;aspect-ratio:1/1!important;',
    '  margin:0!important;border-radius:20px!important;overflow:hidden!important;',
    '  box-shadow:0 8px 22px rgba(20,17,15,.12)!important;',
    '  pointer-events:none!important;will-change:transform,opacity;opacity:0;',
    '  transform-origin:0 0!important;',
    '  z-index:2!important;',
    '}',
    '#name .name-orange img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}',
    '@media (max-width:860px){#name .name-orange{left:18px!important}}',

    /* ---- 2. no word jitter anywhere ---- */
    '.kw{transform:none!important;translate:none!important;animation:none!important;transition:none!important}',
    '#top .kw,#work .kw{opacity:1!important;color:inherit!important;text-shadow:none!important}',

    /* ---- 3. the statement block ---- */
    '#work .hlw,#work .hlw-s{position:relative!important;display:inline-block!important;isolation:isolate!important;line-height:inherit!important;color:inherit!important}',
    '#work .work-intro .wl-stage{position:relative!important;display:block!important;min-height:0!important}',
    '#work .work-intro{opacity:1!important;visibility:visible!important;filter:none!important}',
    '@media (max-width:860px){',
    '  #work .case-samples{display:flex!important;flex-wrap:wrap!important;gap:9px!important;justify-content:flex-start!important}',
    '  #work .case-samples figure{flex:0 0 30%!important;max-width:30%!important;width:30%!important;margin:0!important}',
    '  #work .case-samples img{width:100%!important;height:auto!important}',
    '  #work .work-intro .wl-stack{margin-bottom:14px!important}',
    '}',
    '#work .work-intro{position:relative!important;top:auto!important;height:auto!important;min-height:0!important;opacity:1!important;transform:none!important;visibility:visible!important;align-items:center!important;padding:clamp(44px,7vh,86px) clamp(20px,4.6vw,72px)!important}',
    '#work .work-intro .wl-stack,#work .work-intro .wl-stage,#work .work-intro .wl-l,#work .work-intro .wl-coda,#work .work-intro .wl-arrow{visibility:visible!important}',
    '#work .work-intro .wl-stage{display:block!important;position:relative!important;min-height:0!important}',
    '#work .work-intro .wl-stage .wl-l{',
    '  position:relative!important;left:auto!important;right:auto!important;top:auto!important;',
    '  display:block!important;margin:0!important;padding:0 0 0 .86em!important;',
    '  text-indent:0!important;text-align:left!important;white-space:normal!important;overflow-wrap:break-word!important;',
    '  font-size:.8em!important;line-height:1.16!important;',
    '  opacity:0;transform:translate3d(0,18px,0);',
    '  transition:opacity .62s cubic-bezier(.2,.7,.2,1),transform .62s cubic-bezier(.2,.7,.2,1);',
    '}',
    '#work .work-intro .wl-stage .wl-l::before{',
    '  content:""!important;position:absolute!important;left:0!important;top:.46em!important;',
    '  width:.24em!important;height:.24em!important;border-radius:2px!important;background:#bc6a30!important;',
    '}',
    '#work .work-intro .wl-stage .wl-l.is-on{opacity:1!important;transform:none!important}',
    '#work .work-intro .wl-arrow{',
    '  display:block!important;height:clamp(22px,2.6vw,32px)!important;margin:.14em 0 .14em .52em!important;',
    '  opacity:0;transform:translate3d(0,-6px,0);',
    '  transition:opacity .45s ease,transform .45s ease;',
    '}',
    '#work .work-intro .wl-arrow svg{display:block!important;height:100%!important;width:auto!important;overflow:visible!important}',
    '#work .work-intro .wl-arrow svg path{stroke-dasharray:130!important;stroke-dashoffset:130!important;transition:stroke-dashoffset .7s ease .06s}',
    '#work .work-intro .wl-arrow.is-on{opacity:1!important;transform:none!important}',
    '#work .work-intro .wl-arrow.is-on svg path{stroke-dashoffset:0!important}',
    '#work .work-intro .wl-coda{',
    '  margin-top:1.1em!important;padding-top:.8em!important;',
    '  border-top:1px solid rgba(20,17,15,.16)!important;',
    '  opacity:0;transform:translate3d(0,14px,0);transition:opacity .6s ease,transform .6s ease;',
    '}',
    '#work .work-intro .wl-coda.is-on{opacity:1!important;transform:none!important}',
    '#work .work-intro .wl-coda .work-lede{',
    '  opacity:1!important;transform:none!important;transition:none!important;',
    '  font-size:.62em!important;line-height:1.26!important;color:#4d453e!important;',
    '  font-style:italic!important;',
    '}',
    '@media (prefers-reduced-motion:reduce){',
    '  #work .work-intro .wl-stage .wl-l,#work .work-intro .wl-arrow,#work .work-intro .wl-coda{opacity:1!important;transform:none!important;transition:none!important}',
    '  #work .work-intro .wl-arrow svg path{stroke-dashoffset:0!important}',
    '}',

    /* ---- 4. one post grid for every card: even rows, one tile size ---- */
    '.topbar.intro-clear{background:transparent!important;border-bottom-color:transparent!important;box-shadow:none!important}',
    '#name.ride{z-index:60!important;pointer-events:none!important}',
    '#name.ride .open-lockup,#name.ride .name-orange{pointer-events:auto}',
    '.topbar .brand-en{display:none!important}',
    '.topbar .brand{pointer-events:auto!important;position:relative!important;z-index:200!important}',
    '.topbar{position:relative!important;z-index:200!important}',
    '#work .case .nb .nb-k{color:inherit!important}',
    '#name .name-orange, #name .name-orange img{border-radius:50%!important}',
    '#name h1 > span + span{margin-inline-start:0.055em}',
    '#name .name-orange{overflow:hidden!important}',
    '#name .name-orange img{object-fit:cover!important;object-position:50% 35%!important;width:100%!important;height:100%!important}',
    '#work .case-samples{',
    '  display:flex!important;flex-wrap:wrap!important;overflow:visible!important;',
    '  justify-content:center!important;align-items:flex-start!important;',
    '  max-width:none!important;width:100%!important;',
    '  gap:var(--pg,12px)!important;padding:2px 0 0!important;scroll-snap-type:none!important;',
    '}',
    '#name{height:calc(100svh + 30px)!important;min-height:calc(100svh + 30px)!important}',
    '@media (max-width:860px){#name{height:calc(100svh + 20px)!important;min-height:calc(100svh + 20px)!important}}',
    '#work .nb-strip{display:flex!important;gap:10px!important;margin:16px 0 20px!important;width:100%!important;align-items:stretch!important}',
    '#work .nb{flex:1 1 0!important;min-width:0!important;padding:12px 2px 0!important;border-top:1.5px solid rgba(24,20,16,.22)!important;display:flex!important;flex-direction:column!important;gap:4px!important}',
    '#work .nb-k{font-family:var(--serif,Georgia,serif)!important;font-size:clamp(22px,2.4vw,38px)!important;line-height:1.05!important;font-weight:400!important;letter-spacing:-.01em!important;color:inherit!important;display:block!important}',
    '#work .nb-l{font-size:10px!important;line-height:1.3!important;letter-spacing:.14em!important;text-transform:uppercase!important;opacity:.6!important;display:block!important}',
    '@media (max-width:640px){#work .nb-k{font-size:22px!important}#work .nb-l{font-size:9px!important;letter-spacing:.1em!important}}',
    '#work .case-samples figure{',
    '  flex:0 0 var(--tw,200px)!important;',
    '  width:var(--tw,200px)!important;max-width:var(--tw,200px)!important;margin:0!important;',
    '}',
    '#work .case-samples img{',
    '  width:100%!important;height:auto!important;max-height:none!important;max-width:100%!important;',
    '  aspect-ratio:3/4!important;object-fit:contain!important;display:block!important;',
    '  background:#ece3d7!important;border-radius:6px!important;',
    '}',
    '#work .case-samples figcaption{font-size:9px!important;line-height:1.3!important;margin-top:5px!important;text-align:center!important}',
    '#work .ias-grids{display:none!important}',
    '#work .case-inner h2,#work .case-inner h3,#work .case-inner p,#work .case-inner .case-name,#work .case-inner figcaption{color:#14110f!important}',
    '#work .case-inner .cm-btn{color:#14110f!important;border-color:rgba(20,17,15,.34)!important}',
    '@media (max-width:860px){',
    '  #work .case-samples{gap:var(--pg,8px)!important}',
    '  #work .case-samples img{border-radius:4px!important}',
    '}',

    /* ---- 5. nothing faded, nothing hidden: case content is static ---- */
    '#work .case-inner{opacity:1!important}',
    '#work .case-inner *{opacity:1!important;filter:none!important}',
    '#work .case-inner .rv,#work .case-inner .rv-in,#work .case-inner .rv>*,#work .case-inner .w,#work .case-inner [class*="rv"]{',
    '  opacity:1!important;transform:none!important;transition:none!important;filter:none!important;',
    '}',
    '#work .case-inner .cm-btn{opacity:1!important;visibility:visible!important;position:relative!important;z-index:6!important}',
    '#work .case-inner .case-name .w{transition:none!important}',

    /* ---- 6. what I bring to the table, education treatment ---- */
    '#caps{padding-top:clamp(56px,9vh,112px)!important;padding-bottom:clamp(56px,9vh,112px)!important}',
    '#caps .sec-head h2{font-size:clamp(2rem,4.1vw,3.35rem)!important;line-height:1.06!important;margin:0 0 clamp(26px,4.6vh,54px)!important}',
    '#caps .caps-wrap{display:flex!important;align-items:flex-start!important;gap:clamp(26px,3.6vw,60px)!important}',
    '#caps .caps-grid{flex:1 1 auto!important;min-width:0!important;gap:clamp(24px,3.2vw,50px) clamp(20px,2.8vw,44px)!important}',
    '#caps .cap-n{font-size:11.5px!important;letter-spacing:.16em!important;color:#c9773f!important;font-weight:600!important}',
    '#caps .cap h3{font-size:clamp(1.1rem,1.45vw,1.42rem)!important;margin:.34em 0 .5em!important}',
    '#caps .cap p{font-size:clamp(.94rem,1.02vw,1.04rem)!important;line-height:1.62!important;max-width:33ch!important;opacity:.82}',
    '#caps .caps-cta{',
    '  flex:0 0 min(23vw,290px)!important;position:relative!important;display:block!important;',
    '  border-radius:20px!important;overflow:hidden!important;aspect-ratio:3/4!important;',
    '  box-shadow:0 24px 60px rgba(0,0,0,.35)!important;',
    '}',
    '#caps .caps-cta img{width:100%!important;height:100%!important;object-fit:cover!important;display:block!important}',
    '#caps .caps-cta .caps-cta-arrow{',
    '  position:absolute!important;right:14px!important;bottom:14px!important;',
    '  width:38px!important;height:38px!important;border-radius:50%!important;',
    '  display:grid!important;place-items:center!important;',
    '  background:#f7f4ef!important;color:#14110f!important;font-size:17px!important;line-height:1!important;',
    '}',
    '@media (max-width:860px){',
    '  #caps .caps-wrap{flex-direction:column!important}',
    '  #caps .caps-cta{flex:0 0 auto!important;width:min(100%,260px)!important;align-self:flex-start!important}',
    '}',

    /* ---- 7. the footer word ---- */
    '#contact .role-ar{',
    '  font-family:ArefRuqaaSite,"Aref Ruqaa",Georgia,serif!important;font-weight:700!important;',
    '  font-size:clamp(44px,7.4vw,110px)!important;line-height:1.02!important;',
    '  color:#f7f4ef!important;margin:clamp(90px,14vh,170px) auto 26px!important;letter-spacing:0!important;',
    '  text-align:center!important;direction:rtl!important;display:block!important;',
    '}',
    '#contact .contact-photo img{object-position:50% 30%!important}'
  ].join('\n');

  function css() {
    var extraCss = '\n      /* three related posts per row, and the fixed orange badge must clear the card header */\n      #work .case .case-samples{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important;}\n      #work .case .ias-grids{display:block!important;}\n      #work .case .ias-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important;margin:0 0 14px!important;}\n      #work .case .case-inner{padding-top:86px!important;}\n      @media (max-width:860px){\n        #work .case .case-samples{grid-template-columns:repeat(2,minmax(0,1fr))!important;}\n        #work .case .ias-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;}\n        #work .case .case-inner{padding-top:66px!important;}\n      }\n';
    if (!document.getElementById('mx-extra-css')) { var st = document.createElement('style'); st.id='mx-extra-css'; st.textContent = extraCss; document.head.appendChild(st); }

    var s = document.getElementById('work-hero-css3');
    if (!s) { s = document.createElement('style'); s.id = 'work-hero-css3'; }
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ---- 2. the dark portraits give way to the coffee photo ---- */
  function swapPhotos() {
    var b = document.querySelector('#work .work-intro .intro-photo img');
    if (b && b.getAttribute('src') !== COFFEE) b.setAttribute('src', COFFEE);
    var c = document.querySelector('#contact .contact-photo img');
    if (c && c.getAttribute('src') !== ORANGE) c.setAttribute('src', ORANGE);
  }

  /* ---- jitter: unwrap the per-word spans outside the intro ---- */
  function unwrapKw() {
    var spans = [].slice.call(document.querySelectorAll('span.kw'));
    spans.forEach(function (s) {
      if (!s.parentNode) return;
      var frag = document.createDocumentFragment();
      while (s.firstChild) frag.appendChild(s.firstChild);
      s.parentNode.replaceChild(frag, s);
    });
  }

  /* marker highlights after the word-splitting spans are removed */
  function paintWords() {
    var stack = document.querySelector('#work .work-intro .wl-stack');
    if (!stack) return 0;
    var words = ['story', 'strategy', 'voice', 'ownership'];
    var hits = 0;
    words.forEach(function (w) {
      var walker = document.createTreeWalker(stack, NodeFilter.SHOW_TEXT, null);
      var node;
      while ((node = walker.nextNode())) {
        if (node.parentNode && node.parentNode.closest('.hlw')) continue;
        var t = node.nodeValue;
        var i = t.indexOf(w);
        if (i < 0) continue;
        var after = t.charAt(i + w.length);
        if (after && /[a-z]/i.test(after)) continue;
        var before = t.charAt(i - 1);
        if (before && /[a-z]/i.test(before)) continue;
        var span = document.createElement('span');
        span.className = 'hlw';
        span.textContent = w;
        var rest = document.createTextNode(t.slice(i + w.length));
        node.nodeValue = t.slice(0, i);
        node.parentNode.insertBefore(span, node.nextSibling);
        node.parentNode.insertBefore(rest, span.nextSibling);
        hits++;
        break;
      }
    });
    if (hits) window.__workMarks = hits;
    return hits;
  }

  /* ---- 3. four advancing lines + the closing line on its own ---- */
  function buildStage() {
    var stack = document.querySelector('#work .work-intro .wl-stack');
    if (!stack || stack.getAttribute('data-v3')) return;
    var lines = [].slice.call(stack.querySelectorAll(':scope > .work-lede'));
    if (lines.length < 5) return;
    stack.setAttribute('data-v3', '1');
    var stage = document.createElement('div');
    stage.className = 'wl-stage';
    var ARROW = '<svg viewBox="0 0 64 40" aria-hidden="true" focusable="false">' +
      '<path d="M9 3 C9 25 21 34 44 33" fill="none" stroke="#bc6a30" stroke-width="1.7" stroke-linecap="round"/>' +
      '<path d="M36 26 L46 33 L35 38" fill="none" stroke="#bc6a30" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var seq = [];
    lines.slice(0, 4).forEach(function (p, i) {
      if (i) {
        var ar = document.createElement('span');
        ar.className = 'wl-arrow';
        ar.setAttribute('aria-hidden', 'true');
        ar.innerHTML = ARROW;
        stage.appendChild(ar);
        seq.push(ar);
      }
      var row = document.createElement('p');
      row.className = 'wl-l';
      while (p.firstChild) row.appendChild(p.firstChild);
      if (p.parentNode) p.parentNode.removeChild(p);
      stage.appendChild(row);
      seq.push(row);
    });
    var coda = document.createElement('div');
    coda.className = 'wl-coda';
    var last = lines[4];
    if (last.parentNode) last.parentNode.removeChild(last);
    coda.appendChild(last);
    stack.appendChild(stage);
    stack.appendChild(coda);
    seq.push(coda);

    var TH = [0.00, 0.13, 0.24, 0.37, 0.48, 0.61, 0.72, 0.86];
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function upd() {
      var intro = document.querySelector('#work .work-intro');
      if (!intro) return;
      var vh = window.innerHeight || 800;
      var r = intro.getBoundingClientRect();
      var span = Math.max(260, r.height + vh * 0.30);
      var prog = (vh * 0.88 - r.top) / span;
      prog = Math.max(0, Math.min(1, prog));
      window.__wlProg = prog;
      for (var i = 0; i < seq.length; i++) {
        var on = reduce || prog >= TH[i] - 0.0001;
        if (on) seq[i].classList.add('is-on'); else seq[i].classList.remove('is-on');
      }
    }
    if (!reduce) {
      window.addEventListener('scroll', upd, { passive: true });
      window.addEventListener('resize', upd);
    }
    upd();
    [300, 900, 1800, 3000].forEach(function (t) { setTimeout(upd, t); });
  }

  /* ---- 6. orange portrait beside the blocks ---- */
  function capsCta() {
    var caps = document.querySelector('#caps');
    if (!caps || caps.querySelector('.caps-wrap')) return;
    var grid = caps.querySelector('.caps-grid');
    if (!grid) return;
    var wrap = document.createElement('div');
    wrap.className = 'caps-wrap';
    caps.insertBefore(wrap, grid);
    wrap.appendChild(grid);
    var a = document.createElement('a');
    a.className = 'caps-cta magnet';
    a.href = '#contact';
    a.setAttribute('aria-label', 'Get in touch');
    var img = document.createElement('img');
    img.src = ORANGE;
    img.alt = 'Mustafa Mahmoud';
    var arrow = document.createElement('span');
    arrow.className = 'caps-cta-arrow';
    arrow.textContent = '\u2197';
    a.appendChild(img);
    a.appendChild(arrow);
    wrap.appendChild(a);
  }

  /* ---- 7. the footer word ---- */
  function footerWord() {
    var sub = document.querySelector('#contact .contact-sub');
    if (!sub || document.querySelector('#contact .role-ar')) return;
    var span = sub.querySelector('span[lang="ar"]');
    if (!span) return;
    var word = span.textContent.trim();
    var h = document.createElement('div');
    h.className = 'role-ar';
    h.setAttribute('lang', 'ar');
    h.setAttribute('dir', 'auto');
    h.textContent = word;
    sub.parentNode.insertBefore(h, sub);
    var next = span.nextSibling;
    if (span.parentNode) span.parentNode.removeChild(span);
    if (next && next.nodeType === 3 && /^\s*\u00b7\s*$/.test(next.textContent)) {
      if (next.parentNode) next.parentNode.removeChild(next);
    }
  }

  /* ---- 1. intro motion ---- */
  var geo = null;
  function measureIntro(force) {
    if (!force && geo && geo.vw === window.innerWidth && geo.vh === window.innerHeight) return;
    var name = document.querySelector('#name');
    var pin = name && name.querySelector('.name-page-in');
    var lock = name && name.querySelector('.open-lockup');
    if (!name || !pin || !lock) return;
    if (!pin.querySelector('.name-orange')) {
      var f = document.createElement('figure');
      f.className = 'name-orange';
      var im = document.createElement('img');
      /* the moving circle carries the orange-background portrait, same asset as the education site */
      im.src = '/assets/mustafa-portrait-orange.jpg';
      im.alt = 'Mustafa Mahmoud';
      f.appendChild(im);
      pin.appendChild(f);
    }
    var fig = pin.querySelector('.name-orange');
    if (!pin.querySelector('#lk2')) {
      var sh1 = lock.querySelector('h1');
      var sp = lock.querySelector('.open-name-en');
      var c1 = sh1 ? getComputedStyle(sh1) : null;
      var c2 = sp ? getComputedStyle(sp) : null;
      var box = document.createElement('div');
      box.id = 'lk2';
      var ih = document.createElement('h1');
      ih.setAttribute('dir', 'rtl');
      ih.setAttribute('lang', 'ar');
      if (c1) {
        ih.style.fontFamily = c1.fontFamily;
        ih.style.fontSize = c1.fontSize;
        ih.style.lineHeight = c1.lineHeight;
        ih.style.color = c1.color;
        ih.style.fontWeight = c1.fontWeight;
      }
      ih.innerHTML = sh1 ? sh1.innerHTML : '';
      box.appendChild(ih);
      if (sp) {
        var ip = document.createElement('p');
        if (c2) {
          ip.style.fontFamily = c2.fontFamily;
          ip.style.fontSize = c2.fontSize;
          ip.style.color = c2.color;
          ip.style.letterSpacing = c2.letterSpacing;
          ip.style.textTransform = c2.textTransform;
        }
        ip.textContent = sp.textContent;
        box.appendChild(ip);
      }
      var capSrc = [['.open-titles', 'lk-cap-a'], ['.open-market', 'lk-cap-b']];
      capSrc.forEach(function (pair) {
        var src = lock.querySelector(pair[0]) || name.querySelector(pair[0]) || document.querySelector(pair[0]);
        if (!src) return;
        var sc = getComputedStyle(src);
        var dv = document.createElement('div');
        dv.className = 'lk-cap ' + pair[1];
        dv.innerHTML = src.innerHTML;
        dv.style.fontFamily = sc.fontFamily;
        dv.style.fontSize = sc.fontSize;
        dv.style.color = sc.color;
        dv.style.letterSpacing = sc.letterSpacing;
        dv.style.textTransform = sc.textTransform;
        box.appendChild(dv);
      });
      pin.appendChild(box);
    }
    var lh1 = pin.querySelector('#lk2 h1');
    var lp = pin.querySelector('#lk2 p');
    if (lh1) lh1.style.removeProperty('font-size');
    if (lp) lp.style.removeProperty('font-size');
    var pr = pin.getBoundingClientRect();
    var prev = lock.style.getPropertyValue('transform');
    var prevPrio = lock.style.getPropertyPriority('transform');
    lock.style.setProperty('transform', 'none', 'important');
    var lr = lock.getBoundingClientRect();
    if (prev) lock.style.setProperty('transform', prev, prevPrio || 'important');
    else lock.style.removeProperty('transform');
    var vw = window.innerWidth, vh = window.innerHeight;
    var brand = document.querySelector('.topbar .brand');
    var br = brand ? brand.getBoundingClientRect() : null;
    var lw = lr.width, lh = lr.height;
    var lcx = lr.left - pr.left + lw / 2;
    var lcy = lr.top - pr.top + lh / 2;
    /* the mark shrinks to the header mark's own width, so it lands as the same mark */
    var s1 = Math.min(0.5, Math.max(0.06, (vw < 860 ? 15 : 24) / Math.max(1, (lh1 ? parseFloat(getComputedStyle(lh1).fontSize) || 176 : 176))));
    var tcx = br ? (br.left - pr.left + br.width / 2) : (pr.width - 30 - (lw * s1) / 2);
    var tcy = br ? (br.top - pr.top + br.height / 2) : 92;
    geo = {
      vw: vw, vh: vh, s1: s1, pinW: pr.width, pinH: pr.height,
      fw: fig.offsetWidth, fh: fig.offsetHeight,
      /* our own lockup is centred in a 100svh box, so the travel is from the viewport centre */
      dx: (br ? br.left + br.width / 2 : vw - 30) - vw / 2,
      dy: (br ? br.top + br.height / 2 : 92) - vh / 2,
      lcx: lcx, lcy: lcy,
      fs: lh1 ? parseFloat(getComputedStyle(lh1).fontSize) || 0 : 0,
      fp: lp ? parseFloat(getComputedStyle(lp).fontSize) || 0 : 0,
      cornerW: vw < 860 ? 92 : 132,
      cx: vw < 860 ? 18 : 30,
      cy: vw < 860 ? 84 : 96
    };
  }

  function bgRGB() {
    var b = getComputedStyle(document.body).backgroundColor.match(/\d+/g);
    if (!b || b.length < 3) return [244, 241, 234];
    if (b.length > 3 && parseFloat(b[3]) === 0) return [244, 241, 234];
    return [+b[0], +b[1], +b[2]];
  }
  var raf = 0;
  function tickIntro() {
    raf = 0;
    if (window.__hdrTick) { window.__hdrTick(); return; }
    var name = document.querySelector('#name');
    if (!name || !geo) return;
    var lock = name.querySelector('.open-lockup');
    var fig = name.querySelector('.name-orange');
    if (!lock || !fig) return;
    var pinEl = name.querySelector('.name-page-in');
    if (pinEl && (geo.pinW !== pinEl.offsetWidth || geo.pinH !== pinEl.offsetHeight)) measureIntro(true);
    var sy = window.pageYOffset;
    var vh = geo.vh;
    var p = Math.max(0, Math.min(1, sy / (0.34 * vh)));
    var e = p * p * (3 - 2 * p);
    var own = name.querySelector('#lk2');
    var origH = lock.querySelector('h1');
    if (origH) {
      var realFs = parseFloat(getComputedStyle(origH).fontSize) || 0;
      if (realFs > 40 && Math.abs(realFs - geo.fs) > 1 && e < 0.02) geo.fs = realFs;
    }
    if (own) {
      var kk = 1 - (1 - geo.s1) * e;
      var corr = (geo.vw < 860 ? 72 : 53);
      own.style.setProperty('transform', 'translate3d(' + (geo.dx * e).toFixed(2) + 'px,' + (geo.dy * e + sy + corr * e).toFixed(2) + 'px,0)', 'important');
      var oh = own.querySelector('h1');
      var op = own.querySelector('p');
      if (oh && geo.fs) oh.style.setProperty('font-size', (geo.fs * kk).toFixed(2) + 'px', 'important');
      /* the English name never shrinks or travels with the Arabic mark */
      if (op) {
        if (geo.fp) op.style.setProperty('font-size', geo.fp.toFixed(2) + 'px', 'important');
        op.style.setProperty('transform', 'translate3d(' + (-geo.dx * e).toFixed(2) + 'px,' + (-geo.dy * e).toFixed(2) + 'px,0)', 'important');
      }
      /* hand over to the real corner badge as the name lands on it */
      var fo = 1;
      var pfo = 1 - Math.max(0, Math.min(1, sy / 120));
      own.style.setProperty('opacity', '1', 'important');
      [].slice.call(own.querySelectorAll('h1')).forEach(function (el) {
        el.style.setProperty('opacity', fo.toFixed(3), 'important');
      });
      [].slice.call(own.querySelectorAll('p')).forEach(function (el) {
        el.style.setProperty('opacity', pfo.toFixed(3), 'important');
      });
      var capFade = 1 - Math.max(0, Math.min(1, (sy - 130) / 60));
      [].slice.call(own.querySelectorAll('.lk-cap')).forEach(function (c) {
        c.style.setProperty('transform', 'none', 'important');
        c.style.setProperty('opacity', (0.72 * capFade).toFixed(3), 'important');
      });
    }
    var bgc = (geo && geo.bg) || [244, 241, 234];
    var isMob = window.innerWidth <= 860;
    var bgF = e;
    if (isMob) { var pm = Math.max(0, Math.min(1, (sy - 380) / 200)); bgF = pm * pm * (3 - 2 * pm); }
    else { var pmd = Math.max(0, Math.min(1, (sy - 380) / 200)); bgF = pmd * pmd * (3 - 2 * pmd); }
    name.style.setProperty('background', 'rgba(' + bgc[0] + ',' + bgc[1] + ',' + bgc[2] + ',' + (1 - bgF).toFixed(3) + ')', 'important');
    /* on phones the intro panel is shorter than the viewport, so a soft halo in the same colour
       keeps the whole frame cream while the intro is still opaque (no cut-off strip of the hero) */
    if ((1 - bgF) > 0.02) {
      name.style.setProperty('box-shadow', '0 0 0 100vmax rgba(' + bgc[0] + ',' + bgc[1] + ',' + bgc[2] + ',' + (1 - bgF).toFixed(3) + ')', 'important');
    } else {
      name.style.setProperty('box-shadow', 'none', 'important');
    }
    var bar = document.querySelector('.topbar');
    if (bar) bar.classList.toggle('intro-clear', sy < 260);
    var nm = document.getElementById('name');
    if (nm) nm.classList.add('ride');
    var brand = document.querySelector('.topbar .brand');
    if (brand) brand.classList.toggle('on', e > 0.55);
    var kt = Math.min(1, geo.cornerW / Math.max(1, geo.fw));
    /* phase 2: the circle appears top-left only after the name has landed top-right */
    var po = Math.max(0, Math.min(1, (p - 0.72) / 0.28));
    var poe = po * po * (3 - 2 * po);
    /* measured from the reference site: the circle flies in from (25% vw, 129px)
       at 148px and settles at (96px, 634px of the document) at 49px, shrinking */
    var KF = [[0,216,685,250],[240,240,685,250],[280,231,657,239],[320,206,579,207],
              [380,150,407,134],[420,108,277,31],[450,82,197,-9],[500,53,108,5],[620,49,95,14]];
    /* same curve measured on the reference site at a 390px-wide phone viewport */
    var KFM = [[0,171,110,286],[200,183,110,286],[240,190,110,286],[280,187,107,279],
               [320,171,98,250],[380,134,75,178],[420,106,58,89],[450,86,46,20],
               [500,59,30,-7],[560,49,23,14],[900,49,23,14]];
    var vw2 = window.innerWidth;
    var ktab = (vw2 <= 860) ? KFM : KF;
    var kx = 0;
    for (var ki = 0; ki < ktab.length - 1; ki++) if (sy >= ktab[ki][0]) kx = ki;
    var a = ktab[kx], b = ktab[Math.min(kx + 1, ktab.length - 1)];
    var span = Math.max(1, b[0] - a[0]);
    var t = Math.max(0, Math.min(1, (sy - a[0]) / span));
    var ksize = a[1] + (b[1] - a[1]) * t;
    var kxpos = a[2] + (b[2] - a[2]) * t;
    var kypos = a[3] + (b[3] - a[3]) * t;
    if (vw2 <= 860) {
      var kf2 = vw2 / 390;
      ksize *= kf2; kxpos *= kf2;
      kxpos = Math.max(10, Math.min(kxpos, vw2 - ksize - 10));
      kypos = Math.max(4, Math.min(kypos, window.innerHeight - ksize - 8));
    } else {
      kxpos = kxpos * (vw2 / 1600);
    }
    /* the flying circle rides above the sticky header while it arrives, as on the reference */
    fig.style.setProperty('z-index', '60', 'important');
    fig.style.setProperty('width', ksize.toFixed(1) + 'px', 'important');
    fig.style.setProperty('height', ksize.toFixed(1) + 'px', 'important');
    fig.style.setProperty('left', kxpos.toFixed(1) + 'px', 'important');
    fig.style.setProperty('top', kypos.toFixed(1) + 'px', 'important');
    fig.style.setProperty('transform', 'none', 'important');
    poe = (sy < 60) ? Math.max(0, sy / 60) : 1;
    /* the orange portrait stays fixed at top left as the site logo (no fade after arrival) */
    fig.style.setProperty('opacity', poe.toFixed(3), 'important');
    var q = p;
    window.__introP = q;
  }
  function kickIntro() { if (!raf) raf = requestAnimationFrame(tickIntro); }


  /* number blocks: the case's own figures as blocks, never as sentences */
  var NB = {
    2: [['EGP 70K', 'Starting monthly sales'], ['+400%', 'First-month growth'], ['EGP 1M+', 'Monthly sales, month 3']]
  };
  function numBlocks() {
    [].slice.call(document.querySelectorAll('#work .case')).forEach(function (card, i) {
      var data = NB[i];
      if (!data) return;
      var inner = card.querySelector('.case-inner') || card;
      if (inner.querySelector('.nb-strip')) return;
      var strip = document.createElement('div');
      strip.className = 'nb-strip';
      data.forEach(function (d) {
        var b = document.createElement('div');
        b.className = 'nb';
        var k = document.createElement('span'); k.className = 'nb-k'; k.textContent = d[0];
        var l = document.createElement('span'); l.className = 'nb-l'; l.textContent = d[1];
        b.appendChild(k); b.appendChild(l);
        strip.appendChild(b);
      });
      /* the block inherits the card's own ink, so it reads on light cards too */
      var inkEl = card.querySelector('.case-title, h3, h2');
      var ink = inkEl ? getComputedStyle(inkEl).color : '';
      if (ink) {
        [].slice.call(strip.querySelectorAll('.nb-k')).forEach(function (k) { k.style.setProperty('color', ink, 'important'); });
        [].slice.call(strip.querySelectorAll('.nb-l')).forEach(function (l) { l.style.setProperty('color', ink, 'important'); l.style.opacity = '0.72'; });
      }
      var th = inner.querySelector('.case-thesis');
      var box = inner.querySelector('.case-samples');
      if (th && th.parentNode) th.parentNode.insertBefore(strip, th.nextSibling);
      else if (box && box.parentNode) box.parentNode.insertBefore(strip, box);
      else inner.insertBefore(strip, inner.firstChild);
    });
  }

  function gridCases() {
    var mobile = window.innerWidth < 860;
    var maxC = 5;
    var bwMax = 0;
    var ws = [];
    var boxes = [];
    [].slice.call(document.querySelectorAll('#work .case')).forEach(function (card) {
      var box = card.querySelector('.case-samples');
      if (!box) {
        var inner = card.querySelector('.case-inner') || card;
        var btn0 = inner.querySelector('.cm-btn');
        box = document.createElement('div');
        box.className = 'case-samples';
        if (btn0 && btn0.parentNode) btn0.parentNode.insertBefore(box, btn0);
        else inner.appendChild(box);
      }
      if (box.querySelectorAll('figure').length < 2) {
        var grids = card.querySelectorAll('.ias-grids');
        [].slice.call(grids).forEach(function (g) {
          [].slice.call(g.querySelectorAll('figure')).forEach(function (f) { box.appendChild(f); });
          [].slice.call(g.querySelectorAll('img')).forEach(function (im) {
            if (im.closest('figure')) return;
            var f = document.createElement('figure');
            im.parentNode.insertBefore(f, im);
            f.appendChild(im);
            box.appendChild(f);
          });
        });
      }
      var n = box.querySelectorAll('figure').length;
      if (!n) return;
      var MAP = { 2: 2, 3: 3, 4: mobile ? 2 : 4, 5: 5, 6: 3, 7: 7, 8: 4, 9: 3, 10: 5, 12: 4, 15: 5, 16: 4, 20: 5 };
      var c = MAP[n] || 0;
      if (!c) { for (var k = maxC; k >= 2; k--) { if (n % k === 0) { c = k; break; } } }
      if (!c) c = maxC;
      var pg = mobile ? 8 : 12;
      box.style.removeProperty('max-width');
      var bw = box.clientWidth || box.getBoundingClientRect().width || (mobile ? 350 : 1092);
      if (bw > bwMax) bwMax = bw;
      if (bw > 200) ws.push(bw);
      box.style.setProperty('--pc', String(c));
      box.style.setProperty('--pg', pg + 'px');
      box.setAttribute('data-cols', String(c));
      boxes.push(box);
    });
    if (!boxes.length || !bwMax) return;
    if (ws.length) { ws.sort(function (a, b) { return a - b; }); bwMax = ws[Math.floor(ws.length / 2)]; }
    var pgf = mobile ? 8 : 12;
    var tw = Math.floor((bwMax - (maxC - 1) * pgf) / maxC);
    boxes.forEach(function (box) {
      var c = parseInt(box.getAttribute('data-cols'), 10) || maxC;
      var bwB = box.clientWidth || bwMax;
      /* fill the card: tile = the width left over by the chosen column count */
      var twB = Math.floor((bwB - (c - 1) * pgf) / c);
      if (twB < 44) twB = 44;
      box.style.setProperty('--tw', twB + 'px');
      box.style.setProperty('max-width', 'none', 'important');
      box.style.setProperty('margin-left', '0', 'important');
      box.style.setProperty('margin-right', '0', 'important');
    });
  }

  /* the Arabic wordmark must read «صنايعي المحتوى»: a real break after «صنايعي» */
  function markSpace() {
    [].slice.call(document.querySelectorAll('#name h1')).forEach(function (h) {
      var sp = h.querySelectorAll('span');
      if (sp.length < 2) return;
      var between = '', n = sp[0].nextSibling;
      while (n && n !== sp[1]) { between += n.textContent || ''; n = n.nextSibling; }
      if (!/\s/.test(between)) h.insertBefore(document.createTextNode(' '), sp[1]);
    });
  }


  /* Full Story entry: the original CTA sits at the very bottom of each card and the
     next stacked card covers it, so mirror it next to the card header. */

  /* Synchronised sample grid: rebuild tiles so each image carries its own link. */
  function syncGrid() {
    var cards = [].slice.call(document.querySelectorAll('#work .case'));
    cards.forEach(function (card) {
      var figs = [].slice.call(card.querySelectorAll('.case-samples > figure'));
      var wrap = card.querySelector('.ias-grids');
      if (!figs.length || !wrap) return;
      var links = [].slice.call(wrap.querySelectorAll('.media-link'));
      if (links.length !== figs.length) return;
      if (card.getAttribute('data-mx-grid') === '1') return;
      figs.forEach(function (fig, i) {
        var src = links[i];
        var a = document.createElement('a');
        a.className = 'mx-link';
        a.setAttribute('href', src.getAttribute('href') || '#');
        a.setAttribute('target', src.getAttribute('target') || '_blank');
        a.setAttribute('rel', src.getAttribute('rel') || 'noopener noreferrer');
        a.setAttribute('aria-label', src.getAttribute('aria-label') || 'Open the original post');
        fig.style.position = 'relative';
        fig.appendChild(a);
      });
      wrap.style.display = 'none';
      card.setAttribute('data-mx-grid', '1');
    });
  }

  /* Brand logo destinations (supplied/verified list). Unresolved brands stay unlinked. */
  var MX_LOGO = {
    'Calo': 'https://www.instagram.com/calo.ksa/',
    'Iaspis Liege': 'https://www.instagram.com/laspisliege/',
    'Moftaahk': 'https://www.facebook.com/Moftaahk',
    'Al Qasr Group': 'https://www.instagram.com/alqasrestate/',
    'ELIDEX': 'https://www.instagram.com/elidexuae/',
    'Super Car Care': 'https://www.instagram.com/supercarcare.sa/',
    'German Gateway': 'https://www.facebook.com/GermanGatewayCairo'
  };
  function brandLinks() {
    [].slice.call(document.querySelectorAll('#work .case .case-top img')).forEach(function (img) {
      if (img.parentNode && img.parentNode.className === 'mx-logo') return;
      var url = MX_LOGO[img.getAttribute('alt') || ''];
      if (!url) return;
      var a = document.createElement('a');
      a.className = 'mx-logo';
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', (img.getAttribute('alt') || 'Brand') + ' - main page');
      a.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;text-decoration:none;';
      img.parentNode.insertBefore(a, img);
      a.appendChild(img);
    });
  }
  window.__mxBrands = brandLinks;

  /* Cards whose content is taller than their pinned box: release the pin so every post is reachable. */
  function releasePins() {
    [].slice.call(document.querySelectorAll('#work .case')).forEach(function (card) {
      var pin = card.querySelector('.case-pin');
      if (!pin) return;
      if (pin.scrollHeight > pin.clientHeight + 4) card.classList.add('mx-flow');
      else card.classList.remove('mx-flow');
    });
  }
  window.__mxPins = releasePins;

  /* Give each post tile the width its image's aspect ratio needs at the row height. */
  function sizeTiles() {
    [].slice.call(document.querySelectorAll('#work .case .case-samples')).forEach(function (row) {
      var H = row.clientHeight || 225;
      [].slice.call(row.children).forEach(function (fig) {
        var img = fig.querySelector('img');
        if (!img) return;
        if (img.getAttribute('loading') === 'lazy') img.setAttribute('loading', 'eager');
        function apply() {
          if (!img.naturalWidth || !img.naturalHeight) return;
          /* uniform tile size: no per-image width */
        }
        apply();
        if (!img.complete || !img.naturalWidth) {
          img.addEventListener('load', apply);
          img.addEventListener('error', function () { fig.style.setProperty('width', '110px', 'important'); });
        }
      });
    });
  }
  window.__mxTiles = sizeTiles;
  window.__mxSync = syncGrid;
  function storyEntry() {
    /* The card now fits the viewport, so the original CTA at the foot of the card is reachable; drop the cloned one. */
    [].slice.call(document.querySelectorAll('#work .case .cm-btn-top')).forEach(function (el) {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
  }

  /* Meftahak results inside its Full Story: the progression line becomes number blocks.
     Same figures, same order, same words; nothing added. */
  function storyBlocks() {
    var ovs = [].slice.call(document.querySelectorAll('.cm-overlay')).filter(function (o) { return o.offsetWidth || o.offsetHeight; });
    ovs.forEach(function (o) {
      if (o.querySelector('.mx-prog')) return;
      var ps = [].slice.call(o.querySelectorAll('p')), target = null;
      for (var i = 0; i < ps.length; i++) {
        var t = (ps[i].textContent || '').trim();
        if (/^EGP\s*300K/.test(t) && t.indexOf('\u2192') > -1) { target = ps[i]; break; }
      }
      if (!target) return;
      var vals = target.textContent.split('\u2192').map(function (x) { return x.trim(); }).filter(Boolean);
      if (vals.length < 2) return;
      var dark = true;
      var m = (getComputedStyle(o).backgroundColor || '').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (m) { dark = ((+m[1]) * 0.299 + (+m[2]) * 0.587 + (+m[3]) * 0.114) < 140; }
      var row = document.createElement('div');
      row.className = 'mx-prog';
      row.setAttribute('style', 'display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:18px 0 22px;');
      vals.forEach(function (v, idx) {
        if (idx) {
          var a = document.createElement('span');
          a.textContent = '\u2192';
          a.setAttribute('style', 'font-size:19px;opacity:.5;color:' + (dark ? '#fff' : '#111'));
          row.appendChild(a);
        }
        var bd = document.createElement('div');
        bd.textContent = v;
        bd.setAttribute('style', 'padding:14px 20px;border-radius:14px;border:1px solid ' + (dark ? 'rgba(255,255,255,.22)' : 'rgba(0,0,0,.14)') + ';background:' + (dark ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.035)') + ';font-size:clamp(19px,2.4vw,28px);font-weight:600;line-height:1;white-space:nowrap;letter-spacing:.01em;');
        row.appendChild(bd);
      });
      target.parentNode.insertBefore(row, target.nextSibling);
      target.style.setProperty('display', 'none', 'important');
    });
  }


var MX_NUM = {
    '01': [['37.5K', 'views'], ['298', 'likes'], ['28', 'comments']],
    '02': [['515', 'followers'], ['78', 'posts']],
    '07': [['3,579,422', 'Facebook views (up 154%)'], ['199,827', 'interactions (up 152%)'], ['8,192', 'net new followers (up 176%)'], ['31.3K', 'YouTube views'], ['326.4', 'watch hours'], ['1.3K+', 'subscribers'], ['5,676', 'students'], ['132', 'study subjects']],
    '09': [['9K \u2192 70K', 'YouTube subscribers'], ['1.6M', 'Facebook views in the first 90 days (up 669%)'], ['700%', 'social growth'], ['900%', 'platform subscriptions growth']]
  };

  function storyNumbers() {
    var ovs = [].slice.call(document.querySelectorAll('.cm-overlay')).filter(function (o) { return o.offsetWidth || o.offsetHeight; });
    ovs.forEach(function (o) {
      if (o.querySelector('.mx-nb')) return;
      var txt = o.innerText || '';
      var key = (txt.match(/\b(0[1-9])\b/) || [])[1];
      if (!key) {
        var allCards = [].slice.call(document.querySelectorAll('#work .case'));
        var headEl = o.querySelector('h1,h2,h3,h4');
        var headTxt = headEl ? (headEl.innerText || '') : '';
        for (var ci = 0; ci < allCards.length; ci++) {
          var nmEl = allCards[ci].querySelector('.case-name');
          var nmTxt = nmEl ? (nmEl.innerText || '').split('\n')[0].trim() : '';
          if (nmTxt && headTxt && headTxt.toLowerCase().indexOf(nmTxt.toLowerCase().slice(0, 8)) > -1) { key = ('0' + (ci + 1)).slice(-2); break; }
        }
      }
      var rows = key && MX_NUM[key];
      if (!rows) return;
      var hs = [].slice.call(o.querySelectorAll('h4')).filter(function (h) { return /result/i.test(h.textContent || ''); });
      if (!hs.length) return;
      var col = hs[0].parentElement;
      var pEl = col.querySelector('p');
      if (!pEl) return;
      var body = (col.innerText || '');
      var first = rows[0][0].split(' ')[0];
      if (body.indexOf(first) === -1) return;
      var dark = true;
      var m = (getComputedStyle(o).backgroundColor || '').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (m) { dark = ((+m[1]) * 0.299 + (+m[2]) * 0.587 + (+m[3]) * 0.114) < 140; }
      var wrap = document.createElement('div');
      wrap.className = 'mx-nb';
      wrap.setAttribute('style', 'display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 16px;');
      rows.forEach(function (r) {
        var b = document.createElement('div');
        b.setAttribute('style', 'padding:12px 16px;border-radius:12px;border:1px solid ' + (dark ? 'rgba(255,255,255,.18)' : 'rgba(0,0,0,.12)') + ';background:' + (dark ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.03)') + ';min-width:110px;');
        var k = document.createElement('span');
        k.textContent = r[0];
        k.setAttribute('style', 'display:block;font-size:clamp(21px,2.5vw,30px);font-weight:600;line-height:1.05;white-space:nowrap;');
        var l = document.createElement('span');
        l.textContent = r[1];
        l.setAttribute('style', 'display:block;margin-top:6px;font-size:11px;letter-spacing:.09em;text-transform:uppercase;opacity:.62;');
        b.appendChild(k); b.appendChild(l); wrap.appendChild(b);
      });
      col.insertBefore(wrap, pEl);
    });
  }

  
  function hookStory() {
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t || !t.closest) return;
      if (!t.closest('.cm-btn, .cm-btn-top')) return;
      setTimeout(storyBlocks, 500); setTimeout(storyBlocks, 1100); setTimeout(storyBlocks, 1800);
      setTimeout(storyNumbers, 600); setTimeout(storyNumbers, 1200); setTimeout(storyNumbers, 1900);
    }, true);
  }

  function apply() {
    css();
    swapPhotos();
    unwrapKw();
    buildStage();
    paintWords();
    capsCta();
    footerWord();
    gridCases();
    numBlocks();
    markSpace();
    storyEntry();
    syncGrid();
    brandLinks();
    storyNumbers();
    storyBlocks();
    releasePins();
    sizeTiles(); [700,1600,3000,5000].forEach(function(t){setTimeout(sizeTiles,t);});
    storyNumbers();
    setTimeout(storyNumbers, 600); setTimeout(storyNumbers, 1200); setTimeout(storyNumbers, 1900);
    measureIntro();
    kickIntro();
  }

  window.addEventListener('scroll', kickIntro, { passive: true });
  window.addEventListener('resize', function () { gridCases(); measureIntro(true); kickIntro(); if (window.__mxPins) window.__mxPins(); });
  hookStory();
  apply();
  document.addEventListener('DOMContentLoaded', apply);
  window.addEventListener('load', apply);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { apply(); measureIntro(); kickIntro(); });
  var tries = 0, iv = setInterval(function () { apply(); if (++tries > 30) clearInterval(iv); }, 500);
})();

/* ---- header motion v2: nothing docked at scroll 0; the hero mark and the circle travel up
   with the scroll and settle in the top corners, then stay fixed. Replaces the intro tick. ---- */
(function () {
  if (window.__hdrTick) return;
  var doc = document, S = { ready: false };
  function cw() { return doc.documentElement.clientWidth || window.innerWidth; }
  function sm(t) { return t * t * (3 - 2 * t); }
  function c01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function q(s) { return doc.querySelector(s); }
  function sp(el, k, v) { if (el) el.style.setProperty(k, v, 'important'); }

  function layer() {
    var L = doc.getElementById('hdr-layer');
    if (!L) {
      L = doc.createElement('div');
      L.id = 'hdr-layer';
      L.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:60;overflow:visible';
      doc.body.appendChild(L);
    }
    var f = L.querySelector('figure.hdr-circle');
    if (!f) {
      f = doc.createElement('figure');
      f.className = 'hdr-circle';
      f.style.cssText = 'position:absolute;left:0;top:0;margin:0;padding:0;border:0;border-radius:50%;overflow:hidden;box-shadow:0 8px 22px rgba(20,17,15,.12);will-change:transform';
      var im = doc.createElement('img');
      im.src = '/assets/mustafa-portrait-orange.jpg';
      im.alt = 'Mustafa Mahmoud';
      im.style.cssText = 'width:100%;height:100%;object-fit:cover;object-position:50% 35%;display:block';
      f.appendChild(im);
      L.appendChild(f);
    }
    return f;
  }

  function measure() {
    var h1 = q('#lk2 h1'), brand = q('.topbar .brand'), name = q('#name');
    if (!h1 || !brand || !name) return false;
    var vw = cw(), vh = window.innerHeight;
    if (S.ready && S.vw === vw && S.vh === vh && S.h1 === h1) return true;
    var site = q('#name .name-orange');
    if (site) sp(site, 'display', 'none');
    var orig = q('#name .open-lockup h1');
    S.vw = vw; S.vh = vh; S.h1 = h1; S.brand = brand; S.name = name;
    S.fig = layer();
    S.mob = vw < 860;
    S.fs = orig ? (parseFloat(getComputedStyle(orig).fontSize) || 158) : (parseFloat(getComputedStyle(h1).fontSize) || 158);
    sp(q('#lk2'), 'transform', 'none');
    sp(h1, 'font-size', S.fs.toFixed(2) + 'px');
    sp(h1, 'transform', 'none');
    sp(h1, 'transform-origin', '0 0');
    sp(h1, 'will-change', 'transform');
    var r = h1.getBoundingClientRect();
    S.sx = r.left; S.sy0 = r.top; S.ow = r.width; S.oh = r.height;
    var br = brand.getBoundingClientRect();
    S.sEnd = 16 / S.fs;
    S.ex = (br.left + br.width / 2) - (S.ow * S.sEnd) / 2;
    S.ey = (br.top + br.height / 2) - (S.oh * S.sEnd) / 2 + (S.mob ? 18.5 : 4.5);
    S.c0 = S.mob ? 72 : 96;
    S.c1 = S.mob ? 34 : 36;
    S.cx0 = (S.vw - S.c0) / 2;
    S.cy0 = S.sy0 + S.oh - S.c0 * 0.45;
    S.cx1 = Math.round(S.vw * 0.06);
    S.cy1 = (S.ey + (S.oh * S.sEnd) / 2) - S.c1 / 2;
    S.ready = true;
    return true;
  }

  function tick() {
    if (!measure()) return;
    var sy = window.pageYOffset || doc.documentElement.scrollTop || 0;
    var p = c01(sy / (0.5 * S.vh));
    var E = sm(p);
    var Ec = sm(c01((p - 0.08) / 0.92));
    var h1 = S.h1, fig = S.fig;
    var sc = 1 + (S.sEnd - 1) * E;
    sp(h1, 'transform', 'translate3d(' + ((S.ex - S.sx) * E).toFixed(2) + 'px,' + ((S.ey - S.sy0) * E).toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')');
    var cS = S.c0 + (S.c1 - S.c0) * Ec;
    fig.style.width = cS.toFixed(1) + 'px';
    fig.style.height = cS.toFixed(1) + 'px';
    fig.style.transform = 'translate3d(' + (S.cx0 + (S.cx1 - S.cx0) * Ec).toFixed(1) + 'px,' + (S.cy0 + (S.cy1 - S.cy0) * Ec).toFixed(1) + 'px,0)';
    fig.style.opacity = Math.min(1, sy / 70).toFixed(3);
    var box = h1.parentNode;
    sp(box.querySelector('p'), 'opacity', (1 - c01(sy / 120)).toFixed(3));
    var caps = box.querySelectorAll('.lk-cap'), cf = 0.72 * (1 - c01((sy - 130) / 60));
    for (var i = 0; i < caps.length; i++) { sp(caps[i], 'transform', 'none'); sp(caps[i], 'opacity', cf.toFixed(3)); }
    var bgF = sm(c01((sy - 380) / 200)), a = (1 - bgF).toFixed(3);
    sp(S.name, 'background', 'rgba(244,241,234,' + a + ')');
    if (1 - bgF > 0.02) sp(S.name, 'box-shadow', '0 0 0 100vmax rgba(244,241,234,' + a + ')');
    else sp(S.name, 'box-shadow', 'none');
    var bar = q('.topbar'); if (bar) bar.classList.toggle('intro-clear', sy < 260);
    S.name.classList.add('ride');
    S.brand.classList.toggle('on', E > 0.55);
    window.__introP = p;
  }

  window.__hdrTick = tick;
  window.addEventListener('scroll', tick, { passive: true });
  window.addEventListener('resize', function () { S.ready = false; tick(); });
  doc.addEventListener('DOMContentLoaded', tick);
  setTimeout(tick, 50); setTimeout(tick, 400); setTimeout(tick, 1200); setTimeout(tick, 2500);
})();

/* ============================================================================
   preview-only pass (23 Dec, v4): the opening statement as a printed page.
   - the portrait is printed into the paper (no cutout edge, no floating photo)
   - six lines sit on a ring around it, clockwise 1 to 6, revealed in that order
   - the ring draws itself as the reader scrolls, the lines land and step back
   - stronger display type, one of four named directions (set DIR below)
   Nothing here touches copy, order, the header, the cards or production files.
   ============================================================================ */
(function () {
  var DIR = 4;                       /* chosen by the client: 4 Playfair Contrast */

  var DIRS = {
    1: {
      paper: '#f4efec', ink: '#14110f', body: '#2f2823', accent: '#b23a1e', muted: '#5c534d', soft: '#8a7a72',
      ring: 'rgba(186,152,132,.85)', dash: '3 9', ringW: 2,
      fonts: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Inter:wght@400;500;600&display=swap',
      o1: 'font-family:"Bodoni Moda",Georgia,serif;font-weight:400;font-size:clamp(32px,4.2vw,62px);line-height:1.03;letter-spacing:-.012em',
      o3: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:600;font-size:clamp(13px,1.02vw,14.5px);line-height:1.45;letter-spacing:.30em',
      o2: 'font-family:"Bodoni Moda",Georgia,serif;font-style:italic;font-weight:400;font-size:clamp(20px,2.35vw,36px);line-height:1.12',
      o4: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:400;font-size:clamp(16px,1.15vw,17.5px);line-height:1.55',
      o5: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:400;font-size:clamp(14px,1.02vw,15px);line-height:1.6',
      lede: 'font-family:"Bodoni Moda",Georgia,serif;font-weight:400;font-size:clamp(18px,2.1vw,31px);line-height:1.18;letter-spacing:-.004em'
    },
    2: {
      paper: '#f2ebe5', ink: '#12100e', body: '#2f2823', accent: '#a0341c', muted: '#584c44', soft: '#84706a',
      ring: 'rgba(170,138,116,.85)', dash: '4 8', ringW: 2.8,
      fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,900;1,9..144,600&family=Inter:wght@400;500;600&display=swap',
      o1: 'font-family:Fraunces,Georgia,serif;font-weight:900;font-size:clamp(30px,4vw,60px);line-height:1.0;letter-spacing:-.02em',
      o3: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:600;font-size:clamp(13px,1.02vw,14.5px);line-height:1.45;letter-spacing:.30em',
      o2: 'font-family:Fraunces,Georgia,serif;font-style:italic;font-weight:600;font-size:clamp(20px,2.3vw,35px);line-height:1.12',
      o4: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:400;font-size:clamp(16px,1.15vw,17.5px);line-height:1.55',
      o5: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:400;font-size:clamp(14px,1.02vw,15px);line-height:1.6',
      lede: 'font-family:Fraunces,Georgia,serif;font-weight:900;font-size:clamp(17px,1.85vw,27px);line-height:1.16;letter-spacing:-.01em'
    },
    3: {
      paper: '#f3f0ed', ink: '#100f0e', body: '#2f2823', accent: '#aa3c20', muted: '#54504c', soft: '#7e7872',
      ring: 'rgba(168,162,156,.9)', dash: 'none', ringW: 1.6,
      fonts: 'https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wght@400;500;600&display=swap',
      o1: 'font-family:"Archivo Black",Archivo,Helvetica,Arial,sans-serif;font-weight:400;font-size:clamp(28px,3.9vw,58px);line-height:1.04;letter-spacing:-.02em',
      o3: 'font-family:Archivo,Helvetica,Arial,sans-serif;font-weight:600;font-size:clamp(13px,1.02vw,14.5px);line-height:1.45;letter-spacing:.28em',
      o2: 'font-family:Archivo,Helvetica,Arial,sans-serif;font-weight:500;font-size:clamp(18px,2vw,30px);line-height:1.2;letter-spacing:-.005em',
      o4: 'font-family:Archivo,Helvetica,Arial,sans-serif;font-weight:400;font-size:clamp(16px,1.15vw,17.5px);line-height:1.55',
      o5: 'font-family:Archivo,Helvetica,Arial,sans-serif;font-weight:400;font-size:clamp(14px,1.02vw,15px);line-height:1.6',
      lede: 'font-family:Archivo,Helvetica,Arial,sans-serif;font-weight:600;font-size:clamp(17px,1.8vw,26px);line-height:1.22;letter-spacing:-.008em'
    },
    4: {
      paper: '#f6efe7', ink: '#18120e', body: '#2f2823', accent: '#963a22', muted: '#60524a', soft: '#8e7868',
      ring: 'rgba(190,150,120,.9)', dash: '2 10', ringW: 2.2,
      fonts: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&display=swap',
      o1: 'font-family:"Playfair Display",Georgia,serif;font-style:italic;font-weight:900;font-size:clamp(32px,4.2vw,62px);line-height:1.02;letter-spacing:-.01em',
      o3: 'font-family:"IBM Plex Mono",ui-monospace,monospace;font-weight:500;font-size:clamp(12.5px,.98vw,14px);line-height:1.5;letter-spacing:.26em',
      o2: 'font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:clamp(19px,2vw,30px);line-height:1.16',
      o4: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:400;font-size:clamp(16px,1.15vw,17.5px);line-height:1.6',
      o5: 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:400;font-size:clamp(14px,1.02vw,15px);line-height:1.65',
      lede: 'font-family:"Playfair Display",Georgia,serif;font-style:italic;font-weight:900;font-size:clamp(18px,2.05vw,30px);line-height:1.2'
    }
  };

  var D = DIRS[DIR];
  function imp(str) {
    return str.split(';').filter(function (d) { return d.trim(); }).map(function (d) {
      return d.indexOf('!important') > -1 ? d : d + '!important';
    }).join(';');
  }
  var PORTRAIT = '/preview-aljamea/assets/portrait-paper-' + DIR + '.jpg?v=1';

  /* ---------- the type ---------- */
  var CSS = [
    /* ---- 1. the sheet: one paper tone, the glow layer off, the grain on ---- */
    '#top.hero-wrap{background:' + D.paper + '!important;position:relative!important;overflow:visible!important;--v4-paper:' + D.paper + ';--v4-ink:' + D.ink + ';--v4-accent:' + D.accent + '}',
    '#top.hero-wrap::before{display:none!important}',
    'html,body{background:' + D.paper + '!important}',

    /* ---- 2. the stage: one positioned sheet, the old columns dissolved ---- */
    '#top .hero-sticky{position:sticky!important;top:0!important;display:block!important;width:100%!important;height:100svh!important;min-height:100svh!important;padding:0!important;margin:0!important;overflow:visible!important}',
    '#top .open-side{display:contents!important}',
    '#top .oline,#top .open-lede{position:absolute!important;margin:0!important;z-index:3;text-wrap:pretty;clip-path:none!important;animation:none!important}',
    '#top .oline,#top .open-lede{position:absolute!important;margin:0!important;z-index:3;text-wrap:pretty;clip-path:none!important;animation:none!important}',
    '#top.hero-wrap.open.seq .oline.o1{' + imp(D.o1) + ';left:5%!important;top:29.5%!important;width:25.5%!important;text-align:right!important;color:' + D.ink + '!important}',
    '#top.hero-wrap.open.seq .oline.o2{' + imp(D.o2) + ';left:32.5%!important;top:9.5%!important;width:35%!important;text-align:center!important;color:' + D.accent + '!important}',
    '#top.hero-wrap.open.seq .oline.o3{' + imp(D.o3) + ';left:5%!important;top:17.5%!important;width:25.5%!important;text-align:right!important;text-transform:uppercase!important;color:' + D.soft + '!important}',
    '#top.hero-wrap.open.seq .oline.o4{' + imp(D.o4) + ';left:72.5%!important;top:22.5%!important;width:25.5%!important;text-align:left!important;color:' + D.body + '!important}',
    '#top.hero-wrap.open.seq .oline.o5{' + imp(D.o5) + ';left:72.5%!important;top:46.5%!important;width:25.5%!important;text-align:left!important;color:' + D.muted + '!important}',
    '#top.hero-wrap.open.seq .open-lede{' + imp(D.lede) + ';left:19%!important;top:79.5%!important;width:62%!important;text-align:center!important;color:' + D.ink + '!important}',

    /* ---- 3. the portrait, printed into the sheet ---- */
    '#top .open-photo{position:absolute!important;left:50%!important;top:29%!important;width:auto!important;height:47%!important;margin:0!important;transform:translateX(-50%)!important;display:block!important;z-index:1;background:none!important;border:0!important;aspect-ratio:auto!important;max-height:none!important;overflow:visible!important}',
    '#top .open-photo img{display:block!important;height:100%!important;width:auto!important;max-width:none!important;object-fit:contain!important;opacity:1!important;filter:none!important;mix-blend-mode:normal!important;border-radius:0!important;-webkit-mask-image:none!important;mask-image:none!important}',

    /* ---- 4. the ring ---- */
    '#top .v4-ring{position:absolute!important;left:8%!important;top:10%!important;width:84%!important;height:82%!important;z-index:2;pointer-events:none;overflow:visible}',

    /* ---- 5. the reveal: one beat per line, the last one holds the light ---- */
    '#top .v4-line{opacity:0!important;transform:translate3d(0,16px,0)!important;transition:opacity .95s cubic-bezier(.22,.61,.36,1),transform 1.15s cubic-bezier(.19,.72,.24,1)!important;will-change:opacity,transform}',
    '#top .v4-line.v4-on{opacity:.32!important;transform:translate3d(0,0,0)!important}',
    '#top .v4-line.v4-last{opacity:1!important;transform:none!important}',
    '#top.v4-done .v4-line.v4-on{opacity:.92!important}',
    '#top .open-photo{opacity:0;transition:opacity 1.6s ease-out,transform 1.8s cubic-bezier(.19,.72,.24,1)!important}',
    '#top .open-photo.v4-print{opacity:1!important}',

    /* ---- 6. phones: one clean column, the ring off, nothing pinned ---- */
    '@media (max-width:1000px){',
    '  #top.hero-wrap,#top.hero-wrap.open.seq{height:auto!important;min-height:0!important;padding:0!important}',
    '  #top .hero-sticky,#top .hero-wrap.open.seq .hero-sticky{position:relative!important;top:auto!important;height:auto!important;min-height:0!important;overflow:visible!important;display:flex!important;flex-direction:column!important;padding:clamp(28px,7vw,44px) clamp(20px,5.5vw,30px) clamp(30px,7vw,46px)!important}',
    '  #top .open-side{display:contents!important}',
    '  #top.hero-wrap.open.seq .oline,#top.hero-wrap.open.seq .open-lede{position:static!important;width:auto!important;max-width:none!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;transform:none!important;opacity:1!important;text-align:left!important;margin:0!important}',
    '  #top .v4-line{opacity:1!important;transform:none!important}',
    '  #top.hero-wrap.open.seq .oline.o3{order:1!important;font-size:13px!important;line-height:1.5!important;letter-spacing:.24em!important}',
            '  #top .open-photo{order:4!important;position:static!important;left:auto!important;top:auto!important;transform:none!important;width:100%!important;height:auto!important;margin:22px 0 6px!important;opacity:1!important}',
    '  #top .open-photo img{width:100%!important;height:auto!important;max-width:100%!important}',
    '  #top .v4-ring{display:none!important}',
    '  #top.hero-wrap.open.seq .oline.o1{order:2!important;font-size:clamp(30px,8.6vw,42px)!important;line-height:1.06!important;margin-top:14px!important;text-align:left!important}',
    '  #top.hero-wrap.open.seq .oline.o2{order:3!important;font-size:clamp(18px,5vw,24px)!important;margin-top:16px!important}',
    '  #top.hero-wrap.open.seq .oline.o4{order:5!important;font-size:16.5px!important;line-height:1.55!important;margin-top:16px!important}',
    '  #top.hero-wrap.open.seq .oline.o5{order:6!important;font-size:15px!important;line-height:1.62!important;margin-top:12px!important}',
    '  #top.hero-wrap.open.seq .oline.o1,#top.hero-wrap.open.seq .oline.o2,#top.hero-wrap.open.seq .oline.o3,#top.hero-wrap.open.seq .oline.o4,#top.hero-wrap.open.seq .oline.o5,#top.hero-wrap.open.seq .open-lede{width:auto!important;max-width:none!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;position:static!important;text-align:left!important}',
    '  #top.hero-wrap.open.seq .open-lede{order:7!important;font-size:clamp(19px,5.4vw,26px)!important;line-height:1.24!important;margin-top:22px!important;text-align:left!important}',
    '}',

    /* ---- 7. nothing else moves ---- */
    '.cm-drift{display:none!important}',
    '@media (prefers-reduced-motion:reduce){',
    '  #top .v4-line,#top .open-photo{opacity:1!important;transform:none!important;transition:none!important}',
    '}'
  ].join('\n');

  function inject() {
    var old = document.getElementById('pv-v4-css');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var s = document.createElement('style');
    s.id = 'pv-v4-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function loadFonts() {
    if (document.getElementById('pv-v4-fonts')) return;
    var l = document.createElement('link');
    l.id = 'pv-v4-fonts'; l.rel = 'stylesheet'; l.href = D.fonts;
    document.head.appendChild(l);
  }

  /* ---------- the ring, drawn as the reader scrolls ---------- */
  function ring() {
    var host = document.querySelector('#top .hero-sticky');
    if (!host || host.querySelector('.v4-ring')) return;
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'v4-ring');
    svg.setAttribute('viewBox', '0 0 1000 1000');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    var defs = document.createElementNS(ns, 'defs');
    var mask = document.createElementNS(ns, 'mask');
    mask.setAttribute('id', 'v4-ring-mask');
    mask.setAttribute('maskUnits', 'userSpaceOnUse');
    mask.setAttribute('x', '0'); mask.setAttribute('y', '0');
    mask.setAttribute('width', '1000'); mask.setAttribute('height', '1000');
    var mc = document.createElementNS(ns, 'circle');
    mc.setAttribute('class', 'v4-mask');
    mc.setAttribute('cx', '500'); mc.setAttribute('cy', '500'); mc.setAttribute('r', '492');
    mc.setAttribute('fill', 'none'); mc.setAttribute('stroke', '#fff'); mc.setAttribute('stroke-width', '10');
    mc.setAttribute('pathLength', '100'); mc.setAttribute('stroke-dasharray', '0 100');
    mc.setAttribute('transform', 'rotate(-90 500 500)');
    mask.appendChild(mc); defs.appendChild(mask); svg.appendChild(defs);
    var el = document.createElementNS(ns, 'ellipse');
    el.setAttribute('cx', '500'); el.setAttribute('cy', '500');
    el.setAttribute('rx', '492'); el.setAttribute('ry', '492');
    el.setAttribute('fill', 'none');
    el.setAttribute('stroke', D.ring);
    el.setAttribute('stroke-width', String(D.ringW));
    if (D.dash !== 'none') el.setAttribute('stroke-dasharray', D.dash);
    el.setAttribute('mask', 'url(#v4-ring-mask)');
    svg.appendChild(el);
    host.appendChild(svg);
  }

  /* ---------- the six beats ---------- */
  var LINES = ['.o1', '.o2', '.o3', '.o4', '.o5', '.open-lede'];
  var TH = [0.02, 0.16, 0.32, 0.48, 0.64, 0.82];
  var els = [], maskEl = null, stage = null, wrap = null, done = false;

  function grab() {
    stage = document.querySelector('#top .hero-sticky');
    wrap = document.querySelector('#top.hero-wrap') || document.querySelector('.hero-wrap');
    if (!stage) return false;
    els = [];
    for (var i = 0; i < LINES.length; i++) {
      var e = stage.querySelector(LINES[i]);
      if (e) { e.classList.add('v4-line'); els.push(e); }
    }
    maskEl = stage.querySelector('.v4-mask');
    var fig = stage.querySelector('.open-photo');
    if (fig) fig.classList.add('v4-print');
    return els.length > 0;
  }

  function wide() { return (window.innerWidth || 1200) > 1000; }

  function applyStep(step, ringP) {
    if (!els.length) return;
    for (var j = 0; j < els.length; j++) {
      var on = (j + 1) <= step;
      var last = on && (j + 1) === step;
      els[j].classList.toggle('v4-on', on);
      els[j].classList.toggle('v4-last', last);
      if (wide()) {
        var fin = step >= els.length;
        var op = on ? (last ? '1' : (fin ? '0.9' : '0.32')) : '0';
        els[j].style.setProperty('opacity', op, 'important');
        els[j].style.setProperty('transform', on ? 'translate3d(0,0,0)' : 'translate3d(0,16px,0)', 'important');
      } else {
        els[j].style.removeProperty('opacity');
        els[j].style.removeProperty('transform');
      }
    }
    var isDone = step >= els.length;
    if (isDone !== done) { done = isDone; var t = document.getElementById('top'); if (t) t.classList.toggle('v4-done', done); }
    if (!maskEl) maskEl = document.querySelector('.v4-mask');
    if (maskEl && ringP !== undefined) maskEl.setAttribute('stroke-dasharray', (Math.max(0, Math.min(1, ringP)) * 100).toFixed(2) + ' 100');
  }

  function tick() {
    if (!wide() || !wrap || !els.length) return;
    var vh = window.innerHeight || 800;
    var top = wrap.getBoundingClientRect().top + (window.pageYOffset || 0);
    var span = Math.max(1, wrap.offsetHeight - vh);
    var p = (window.pageYOffset - top) / span;
    p = Math.max(0, Math.min(1, p));
    var step = 0;
    if (span < vh * 0.6) step = els.length;
    for (var i = 0; i < TH.length; i++) if (p >= TH[i]) step = i + 1;
    applyStep(step, (p - 0.02) / 0.8);
  }

  var lastY = -1;
  function onScroll() {
    var y = window.pageYOffset || 0;
    if (y === lastY) return;
    lastY = y;
    tick();
  }

  function boot() {
    inject(); loadFonts();
    var tries = [0, 250, 700, 1400, 2400, 3800, 6000];
    for (var i = 0; i < tries.length; i++) setTimeout(init, tries[i]);
    if (!window.__v4freeze) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', function () { init(); });
    }
  }

  function init() {
    var stage = document.querySelector('#top .hero-sticky');
    if (!stage) return false;
    var img = stage.querySelector('.open-photo img');
    if (img && img.getAttribute('src') !== PORTRAIT) img.setAttribute('src', PORTRAIT);
    if (!stage.querySelector('.v4-ring')) ring();
    if (!els.length) { if (!grab()) return false; }
    tick();
    return true;
  }

  window.__v4set = function (step, ringP) { grab(); applyStep(step, ringP === undefined ? step / 6 : ringP); };
  window.__v4tick = function () { grab(); tick(); };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
