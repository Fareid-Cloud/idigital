// GA4 — iDigital
(function () {
  var ID = 'G-HPDGVKJKRT';
  if (!ID) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ID);
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var ev = null;
    if (h.indexOf('wa.me') > -1) ev = 'whatsapp_click';
    else if (h.indexOf('mailto:') === 0) ev = 'email_click';
    else if (h.indexOf('tel:') === 0) ev = 'call_click';

    if (!ev || typeof gtag !== 'function') return;
    var txt = (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    gtag('event', ev, { link_url: a.href, link_text: txt, page_location: location.pathname });
  }, true);
})();

// iDigital — site.js (no dependencies)
(function () {
  'use strict';

  // Header turns solid once the hero is behind us
  var header = document.getElementById('header');
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle('is-solid', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Reveal on scroll
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Filmstrip: duplicate the figures so the -50% loop is seamless
  var strip = document.getElementById('strip');
  if (strip) {
    var half = strip.children.length;
    strip.innerHTML += strip.innerHTML;
    for (var i = half; i < strip.children.length; i++) {
      strip.children[i].setAttribute('aria-hidden', 'true');
    }
  }

  // Filmstrip pause control
  var stripToggle = document.querySelector('.strip-zone__toggle');
  if (strip && stripToggle) {
    stripToggle.addEventListener('click', function () {
      var paused = strip.classList.toggle('is-paused');
      stripToggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
      stripToggle.textContent = paused ? stripToggle.dataset.play : stripToggle.dataset.pause;
    });
  }

  // Mobile menu
  var sheet = document.getElementById('sheet');
  var open = document.getElementById('menuOpen');
  var close = document.getElementById('menuClose');
  var lastFocus = null;
  var setPageInert = function (state) {
    var kids = document.body.children;
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el === sheet || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') continue;
      if (state) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    }
  };
  var menuFocusables = function () {
    return sheet ? sheet.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') : [];
  };
  var setSheet = function (state) {
    if (!sheet) return;
    if (state) lastFocus = document.activeElement;
    sheet.classList.toggle('open', state);
    sheet.setAttribute('aria-hidden', state ? 'false' : 'true');
    setPageInert(state);
    if (open) open.setAttribute('aria-expanded', state ? 'true' : 'false');
    document.body.style.overflow = state ? 'hidden' : '';
    if (state && close) close.focus();
    else if (!state && lastFocus && lastFocus.focus) { lastFocus.focus(); lastFocus = null; }
  };
  if (sheet) {
    sheet.setAttribute('aria-hidden', 'true');
    sheet.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setSheet(false);
    });
  }
  if (open) open.addEventListener('click', function () { setSheet(true); });
  if (close) close.addEventListener('click', function () { setSheet(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setSheet(false); return; }
    if (e.key !== 'Tab' || !sheet || !sheet.classList.contains('open')) return;
    var f = menuFocusables();
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // Cursor dot (fine pointers only)
  if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var dot = document.createElement('div');
    dot.className = 'cursor-dot';
    document.body.appendChild(dot);
    var x = 0, y = 0, cx = 0, cy = 0, running = false;
    var tick = function () {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      dot.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%)';
      if (Math.abs(x - cx) > 0.2 || Math.abs(y - cy) > 0.2) {
        requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    document.addEventListener('mousemove', function (e) {
      x = e.clientX; y = e.clientY;
      if (!running) { running = true; requestAnimationFrame(tick); }
    }, { passive: true });
    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest('a, button, .work, .svc__row');
      dot.style.width = t ? '34px' : '10px';
      dot.style.height = t ? '34px' : '10px';
      dot.style.background = t ? 'rgba(227,28,110,.35)' : '#E31C6E';
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
