/* ORYQEN STUDIOS — interactions. Requires gsap, ScrollTrigger and lenis (loaded before this file). */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     CONFIG — contact form delivery.
     Paste a form endpoint (Formspree, Web3Forms, Basin, your own API…)
     to receive enquiries by POST. Leave empty to open the visitor's
     email app with the enquiry pre-filled instead.
  ------------------------------------------------------------------ */
  var CONTACT_EMAIL = 'oryqenstudios@gmail.com';
  // Enquiries are delivered to CONTACT_EMAIL by FormSubmit (formsubmit.co), a form-to-email service.
  // The very first submission makes FormSubmit email an activation link to that address; click it once.
  // To use another service, replace this URL with its endpoint. Set it to '' to fall back to the visitor's email app.
  var FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + CONTACT_EMAIL;
  var WHATSAPP_NUMBER = '6586839176';

  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var motion = hasGsap && !reduce;

  /* ---------- quality tier for the 3D scene ----------
     full    desktop-class devices: the whole scene at up to 2x resolution
     reduced phones, tablets and modest devices: fewer particles, resolution capped at 1.5x
     still   no WebGL, data saver on, reduced motion requested, or very little memory: a still image, no 3D code loaded
     The scene also watches its own frame rate and steps down a tier if it stays under 45fps (see gl.js). */
  var coarse = window.matchMedia('(pointer: coarse)').matches;
  var tier = (function () {
    var conn = navigator.connection || {}, mem = navigator.deviceMemory, cores = navigator.hardwareConcurrency;
    var webgl = false;
    try { var t = document.createElement('canvas'); webgl = !!(window.WebGLRenderingContext && (t.getContext('webgl') || t.getContext('experimental-webgl'))); } catch (e) {}
    var forced = (location.search.match(/[?&]tier=(full|reduced|still)/) || [])[1];
    if (forced) return forced;
    if (!webgl || reduce || conn.saveData || (mem && mem <= 2)) return 'still';
    if (coarse || window.innerWidth < 800 || (mem && mem <= 4) || (cores && cores <= 4)) return 'reduced';
    return 'full';
  })();
  window.__oqTier = tier;
  root.classList.add('tier-' + tier);
  // The 3D code is fetched only after the page has loaded, so text and the poster image appear first.
  if (tier !== 'still' && $('canvas.gl')) {
    var loadScene = function () { var s = document.createElement('script'); s.src = '/assets/js/gl.js'; s.async = true; document.head.appendChild(s); };
    var whenIdle = function () { if ('requestIdleCallback' in window) requestIdleCallback(loadScene, { timeout: 1500 }); else setTimeout(loadScene, 200); };
    if (document.readyState === 'complete') whenIdle(); else window.addEventListener('load', whenIdle);
  }
  var curtain = $('.curtain');
  var lenis = null;

  clearTimeout(window.__oqFailsafe);
  if (!motion) {
    root.classList.add('no-motion');
    if (curtain) curtain.classList.add('is-done');
  } else {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: 'expo.out', duration: 1.1 });
  }

  /* ---------- ghost wordmark: scale the type so the whole name spans the screen ---------- */
  function fitGhosts() {
    $$('[data-fit]').forEach(function (el) {
      var box = el.parentElement.clientWidth || window.innerWidth;
      if (!box) return;
      el.style.fontSize = '100px';
      var w = el.getBoundingClientRect().width;
      var share = parseFloat(el.getAttribute('data-fit')) || 0.95; // share of the width to fill
      if (w > 0) el.style.fontSize = (100 * (box * share) / w).toFixed(1) + 'px';
    });
  }
  fitGhosts();
  window.addEventListener('resize', fitGhosts);
  window.addEventListener('load', fitGhosts);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitGhosts);

  /* ---------- smooth scroll ---------- */
  // touch devices keep their native scrolling; smooth scrolling is for mouse and trackpad only
  if (motion && !coarse && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------- text splitting ---------- */
  function splitWords(el, outer, inner) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var parts = node.nodeValue.split(/(\s+)/), frag = document.createDocumentFragment();
      parts.forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
        var o = document.createElement('span'); o.className = outer;
        if (inner) { var i = document.createElement('span'); i.className = inner; i.textContent = part; o.appendChild(i); }
        else o.textContent = part;
        frag.appendChild(o);
      });
      node.parentNode.replaceChild(frag, node);
    });
  }

  /* ---------- particle figure: a cloud of points that re-forms into simple pictograms ----------
     Each shape is drawn off-screen as an ordinary line drawing, and the particles' targets are sampled from it. */
  function particleFigure(canvas, names, count) {
    var turn = parseFloat(canvas.getAttribute('data-turn')) || 1; // how far the figure swings from side to side
    var dot = parseFloat(canvas.getAttribute('data-dot')) || 1; // particle size multiplier
    var ctx = canvas.getContext('2d'), S = 220, N = Math.round((count || 2800) * (tier === 'reduced' || window.innerWidth < 800 ? 0.5 : 1));
    var drawings = {
      eye: function (c) { c.lineWidth = 12; c.beginPath(); c.moveTo(18, 110); c.quadraticCurveTo(110, 22, 202, 110); c.quadraticCurveTo(110, 198, 18, 110); c.stroke(); c.beginPath(); c.arc(110, 110, 34, 0, 7); c.stroke(); c.beginPath(); c.arc(110, 110, 13, 0, 7); c.fill(); },
      search: function (c) { c.lineWidth = 15; c.beginPath(); c.arc(94, 94, 58, 0, 7); c.stroke(); c.lineWidth = 22; c.beginPath(); c.moveTo(140, 140); c.lineTo(196, 196); c.stroke(); },
      phone: function (c) { c.lineWidth = 12; c.beginPath(); c.moveTo(78, 16); c.lineTo(142, 16); c.quadraticCurveTo(160, 16, 160, 34); c.lineTo(160, 186); c.quadraticCurveTo(160, 204, 142, 204); c.lineTo(78, 204); c.quadraticCurveTo(60, 204, 60, 186); c.lineTo(60, 34); c.quadraticCurveTo(60, 16, 78, 16); c.stroke(); c.fillRect(82, 46, 56, 9); c.fillRect(82, 66, 38, 9); c.lineWidth = 6; c.strokeRect(84, 92, 52, 54); c.beginPath(); c.arc(110, 178, 7, 0, 7); c.fill(); },
      // about page: the studio's dot-ring mark, a map pin for Singapore, and a browser window for what we make
      mark: function (c) { for (var i = 0; i < 12; i++) { var a = (57 + i * 30.3) * Math.PI / 180, R = i === 0 ? 92 : 74; c.beginPath(); c.arc(110 + Math.cos(a) * R, 114 - Math.sin(a) * R, 15 - i * 0.95, 0, 7); c.fill(); } },
      pin: function (c) { c.lineWidth = 14; c.beginPath(); c.arc(110, 84, 58, Math.PI * 0.8, Math.PI * 0.2); c.lineTo(110, 206); c.closePath(); c.stroke(); c.beginPath(); c.arc(110, 84, 20, 0, 7); c.fill(); },
      window: function (c) { c.lineWidth = 11; c.strokeRect(16, 40, 188, 144); c.beginPath(); c.moveTo(16, 74); c.lineTo(204, 74); c.stroke(); [36, 54, 72].forEach(function (x) { c.beginPath(); c.arc(x, 57, 5, 0, 7); c.fill(); }); c.fillRect(36, 96, 74, 12); c.fillRect(36, 118, 52, 12); c.fillRect(36, 150, 44, 16); c.lineWidth = 7; c.strokeRect(128, 96, 58, 70); },
      // work, process, pricing and contact pages
      frames: function (c) { c.lineWidth = 9; c.strokeRect(62, 26, 140, 104); c.lineWidth = 12; c.fillStyle = '#000'; c.fillRect(18, 74, 150, 118); c.fillStyle = '#fff'; c.clearRect(18, 74, 150, 118); c.strokeRect(18, 74, 150, 118); c.fillRect(38, 96, 66, 11); c.fillRect(38, 118, 44, 11); c.fillRect(38, 158, 40, 14); },
      steps: function (c) { var p = [[24, 184], [58, 152], [94, 124], [130, 92], [166, 62], [198, 30]]; c.lineWidth = 7; c.beginPath(); p.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.stroke(); p.forEach(function (q, i) { c.beginPath(); c.arc(q[0], q[1], 10 + i * 1.4, 0, 7); c.fill(); }); },
      pencil: function (c) { c.save(); c.translate(112, 108); c.rotate(-Math.PI / 4); c.lineWidth = 12; c.strokeRect(-62, -19, 132, 38); c.beginPath(); c.moveTo(-62, -19); c.lineTo(-104, 0); c.lineTo(-62, 19); c.stroke(); c.beginPath(); c.moveTo(42, -19); c.lineTo(42, 19); c.stroke(); c.beginPath(); c.arc(-98, 0, 6, 0, 7); c.fill(); c.restore(); },
      check: function (c) { c.lineWidth = 13; c.beginPath(); c.arc(110, 110, 86, 0, 7); c.stroke(); c.lineWidth = 17; c.beginPath(); c.moveTo(66, 114); c.lineTo(98, 146); c.lineTo(156, 80); c.stroke(); },
      tiers: function (c) { c.lineWidth = 11; c.strokeRect(22, 132, 50, 64); c.strokeRect(85, 88, 50, 108); c.strokeRect(148, 36, 50, 160); },
      tag: function (c) { c.lineWidth = 12; c.beginPath(); c.moveTo(18, 110); c.lineTo(78, 48); c.lineTo(202, 48); c.lineTo(202, 172); c.lineTo(78, 172); c.closePath(); c.stroke(); c.lineWidth = 8; c.beginPath(); c.arc(82, 110, 13, 0, 7); c.stroke(); c.fillRect(116, 92, 62, 11); c.fillRect(116, 118, 42, 11); },
      doc: function (c) { c.lineWidth = 11; c.strokeRect(44, 16, 132, 188); c.fillRect(68, 50, 84, 10); c.fillRect(68, 76, 84, 10); c.fillRect(68, 102, 54, 10); c.fillRect(68, 152, 84, 18); },
      envelope: function (c) { c.lineWidth = 12; c.strokeRect(16, 46, 188, 128); c.beginPath(); c.moveTo(16, 46); c.lineTo(110, 124); c.lineTo(204, 46); c.stroke(); },
      chat: function (c) { c.lineWidth = 12; c.beginPath(); c.moveTo(46, 30); c.lineTo(174, 30); c.quadraticCurveTo(200, 30, 200, 56); c.lineTo(200, 122); c.quadraticCurveTo(200, 148, 174, 148); c.lineTo(112, 148); c.lineTo(62, 194); c.lineTo(70, 148); c.lineTo(46, 148); c.quadraticCurveTo(20, 148, 20, 122); c.lineTo(20, 56); c.quadraticCurveTo(20, 30, 46, 30); c.stroke(); [72, 110, 148].forEach(function (x) { c.beginPath(); c.arc(x, 90, 10, 0, 7); c.fill(); }); },
      key: function (c) { c.lineWidth = 15; c.beginPath(); c.arc(66, 110, 42, 0, 7); c.stroke(); c.lineWidth = 16; c.beginPath(); c.moveTo(108, 110); c.lineTo(204, 110); c.moveTo(168, 110); c.lineTo(168, 146); c.moveTo(198, 110); c.lineTo(198, 138); c.stroke(); }
    };
    function sample(name) {
      var off = document.createElement('canvas'); off.width = off.height = S;
      var c = off.getContext('2d'); c.fillStyle = c.strokeStyle = '#fff'; c.lineCap = c.lineJoin = 'round';
      (drawings[name] || drawings.eye)(c);
      var data = c.getImageData(0, 0, S, S).data, hits = [], out = new Float32Array(N * 2);
      for (var y = 0; y < S; y++) for (var x = 0; x < S; x++) if (data[(y * S + x) * 4 + 3] > 110) hits.push(x, y);
      for (var i = 0; i < N; i++) {
        var k = hits.length ? (Math.floor(Math.random() * (hits.length / 2)) * 2) : 0;
        out[i * 2] = ((hits[k] || S / 2) + Math.random() - 0.5) / S - 0.5;
        out[i * 2 + 1] = ((hits[k + 1] || S / 2) + Math.random() - 0.5) / S - 0.5;
      }
      return out;
    }
    var shapes = names.map(sample), target = 0;
    var px = new Float32Array(N), py = new Float32Array(N), pz = new Float32Array(N), sd = new Float32Array(N);
    for (var i = 0; i < N; i++) { px[i] = (Math.random() - 0.5) * 1.6; py[i] = (Math.random() - 0.5) * 1.6; pz[i] = (Math.random() - 0.5) * 0.22; sd[i] = Math.random(); }
    var W = 0, H = 0, dpr = 1, visible = false, raf = 0, t0 = performance.now(), mx = 0;
    function resize() { dpr = Math.min(window.devicePixelRatio || 1, coarse || tier === 'reduced' ? 1.5 : 2); var r = canvas.getBoundingClientRect(); W = canvas.width = Math.max(1, Math.round(r.width * dpr)); H = canvas.height = Math.max(1, Math.round(r.height * dpr)); }
    window.addEventListener('pointermove', function (e) { mx = (e.clientX / window.innerWidth - 0.5) * 0.9; }, { passive: true });
    function frame(now) {
      raf = 0;
      var t = (now - t0) / 1000, tg = shapes[target], ang = (Math.sin(t * 0.5) * 0.45 + mx) * turn, ca = Math.cos(ang), sa = Math.sin(ang), size = Math.min(W, H) * 0.86;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < N; i++) {
        var k = 0.045 + sd[i] * 0.06;
        px[i] += (tg[i * 2] - px[i]) * k; py[i] += (tg[i * 2 + 1] - py[i]) * k;
        var wob = Math.sin(t * 1.4 + sd[i] * 40) * 0.004;
        var x = (px[i] + wob) * ca + pz[i] * sa, z = -(px[i]) * sa + pz[i] * ca, p = 1 / (1 - z * 0.7);
        var a = Math.max(0.12, Math.min(1, 0.55 + z * 1.6)) * (0.5 + sd[i] * 0.5), r = (0.7 + sd[i] * 1.1) * dpr * p * dot;
        ctx.fillStyle = sd[i] > 0.8 ? 'rgba(255,255,255,' + a + ')' : 'rgba(198,190,255,' + a + ')';
        ctx.fillRect(W / 2 + x * size * p - r / 2, H / 2 + (py[i] + wob) * size * p - r / 2, r, r);
      }
      if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    resize(); window.addEventListener('resize', function () { resize(); kick(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) { resize(); kick(); } }).observe(canvas);
    else { visible = true; kick(); }
    return {
      go: function (i) {
        if (i === target) return; target = i;
        for (var j = 0; j < N; j++) { px[j] += (Math.random() - 0.5) * 0.5; py[j] += (Math.random() - 0.5) * 0.5; } // scatter, then re-form
        kick();
      }
    };
  }

  /* ---------- scroll + reveal animations ---------- */
  function initAnimations() {
    // headings: words rise out of a mask
    $$('[data-split]').forEach(function (el) {
      el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
      splitWords(el, 'w', 'wi');
      el.classList.add('is-split');
      gsap.set($$('.wi', el), { yPercent: 115 });
      var play = function () { gsap.to($$('.wi', el), { yPercent: 0, duration: 1.25, stagger: 0.045 }); };
      if (el.closest('.hero, .phead')) play();
      else ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: play });
    });

    // hero headline: letters rise in one after another
    $$('[data-chars]').forEach(function (el) {
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [], n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(function (node) {
        var frag = document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          var w = document.createElement('span'); w.className = 'cw';
          part.split('').forEach(function (ch) { var s = document.createElement('span'); s.className = 'ch'; s.textContent = ch; w.appendChild(s); });
          frag.appendChild(w);
        });
        node.parentNode.replaceChild(frag, node);
      });
      el.classList.add('is-split');
      gsap.fromTo($$('.ch', el), { yPercent: 90, opacity: 0, rotation: 8 }, { yPercent: 0, opacity: 1, rotation: 0, duration: 0.9, stagger: 0.032, ease: 'back.out(1.7)', delay: 0.15 });
    });

    // figures count up
    $$('[data-count-to]').forEach(function (el) {
      var end = parseFloat(el.getAttribute('data-count-to')) || 0, o = { v: 0 };
      el.textContent = '0';
      gsap.to(o, { v: end, duration: 2.2, delay: 0.7, ease: 'power2.out', onUpdate: function () { el.textContent = Math.round(o.v); } });
    });

    // ghost words drift sideways with the scroll
    $$('[data-drift]').forEach(function (el, i) {
      var wide = !!el.closest('.ghostword'); // the fitted wordmark only drifts slightly, so it stays on screen
      gsap.fromTo(el, { x: wide ? 0 : (i % 2 ? -60 : 60) }, { x: wide ? 0 : (i % 2 ? 80 : -120), yPercent: wide ? 18 : 0, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });

    // single elements and staggered groups
    var all = $$('[data-reveal]').concat($$('[data-stagger] > *'));
    var isTop = function (el) { return !!el.closest('.hero, .phead'); };
    var top = all.filter(isTop), items = all.filter(function (el) { return !isTop(el); });
    gsap.set(all, { y: 34 });
    // cards and tiles swing up into place in 3D
    var swing = items.filter(function (el) { return el.matches('.tile, .pcard, .plan, .post, .svc, .pstep, .steps-grid li, .values li'); });
    if (window.innerWidth > 900) gsap.set(swing, { y: 70, rotationX: -22, transformPerspective: 900, transformOrigin: '50% 100%' });
    // page-header content plays straight away, in order, regardless of scroll position
    gsap.to(top, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, delay: 0.35, clearProps: 'transform' });
    ScrollTrigger.batch(items, {
      start: 'top 92%', once: true,
      onEnter: function (batch) { gsap.to(batch, { opacity: 1, y: 0, rotationX: 0, duration: 1.2, stagger: 0.08, overwrite: true, clearProps: 'transform' }); }
    });

    // statement text: words light up as you scroll
    $$('[data-scrub]').forEach(function (el) {
      splitWords(el, 'sw');
      gsap.to($$('.sw', el), { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 55%', scrub: 0.4 } });
    });

    // media: clip reveal + parallax
    $$('[data-clip]').forEach(function (el) {
      gsap.fromTo(el, { clipPath: 'inset(14% 10% 14% 10% round 14px)' }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.6, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    // the studio image turns in 3D as it travels up the screen
    $$('.statement__media').forEach(function (el) {
      gsap.fromTo(el, { rotationY: -24, rotationX: 8, transformPerspective: 1100 }, { rotationY: 10, rotationX: -4, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
    $$('[data-parallax]').forEach(function (el) {
      var amt = parseFloat(el.getAttribute('data-parallax')) || 10;
      gsap.fromTo(el, { yPercent: 0 }, { yPercent: -amt, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // marquee, reacts to scroll velocity
    $$('[data-marquee]').forEach(function (track) {
      var tw = gsap.to(track, { xPercent: -50, ease: 'none', duration: 30, repeat: -1 });
      var base = 1;
      var settle = function () { gsap.to(tw, { timeScale: base, duration: 0.9, ease: 'power2.out', overwrite: true }); };
      // hovering slows it right down so it can be read
      track.parentElement.addEventListener('pointerenter', function () { base = 0.12; settle(); });
      track.parentElement.addEventListener('pointerleave', function () { base = 1; settle(); });
      ScrollTrigger.create({
        onUpdate: function (self) {
          var boost = Math.min(5, Math.abs(self.getVelocity()) / 350);
          tw.timeScale(base + boost);
          settle();
        }
      });
    });

    // horizontal project gallery (desktop only; phones get a native swipe carousel)
    var mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', function () {
      $$('[data-hscroll]').forEach(function (sec) {
        var track = $('[data-hscroll-track]', sec), bar = $('[data-hscroll-bar]', sec), pin = $('.hwork__pin', sec);
        var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
        var cards = $$('.pcard, .hwork__end', track);
        gsap.to(track, {
          x: function () { return -dist(); }, ease: 'none',
          scrollTrigger: {
            trigger: sec, pin: pin, start: 'top top', end: function () { return '+=' + dist(); }, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1,
            onUpdate: function (self) {
              if (bar) bar.style.transform = 'scaleX(' + self.progress + ')';
              // 3D carousel: cards turn towards the centre of the screen and recede at the edges
              var half = window.innerWidth / 2;
              cards.forEach(function (card) {
                var r = card.getBoundingClientRect(), off = Math.max(-1.4, Math.min(1.4, (r.left + r.width / 2 - half) / half));
                gsap.set(card, { rotationY: -off * 16, z: -Math.abs(off) * 150, transformPerspective: 1400 });
              });
            }
          }
        });
      });
    });

    // the portfolio book: it lies closed on the desk; the section pins, the first scroll step opens the cover
    // and every step after that turns one sheet over the spine
    var bookMM = gsap.matchMedia();
    bookMM.add({ wide: '(min-width: 901px)', narrow: '(max-width: 900px)' }, function (ctx) {
      var narrow = ctx.conditions.narrow;
      $$('[data-book]').forEach(function (sec) {
        var pin = $('.hwork__pin', sec), desk = $('[data-desk]', sec), book = $('[data-book-el]', sec), shadow = $('.book__shadow', sec);
        var sheets = $$('.sheet', sec), n = sheets.length;
        var bar = $('[data-book-bar]', sec), count = $('[data-book-count]', sec), hint = $('.book__hint', sec);
        if (!n) return;
        sheets.forEach(function (s, i) { gsap.set(s, { rotationX: 0, rotationY: 0, z: (n - i) * 0.6, zIndex: n - i }); });
        var total = n + 0.35;
        var tl = gsap.timeline({
          scrollTrigger: {
            trigger: sec, pin: pin, start: 'top top', scrub: 0.9, anticipatePin: 1, invalidateOnRefresh: true,
            end: function () { return '+=' + Math.round(n * window.innerHeight * 0.8); },
            onUpdate: function (self) {
              var turned = Math.min(n, Math.floor(self.progress * total + 0.5));
              if (bar) bar.style.transform = 'scaleX(' + self.progress + ')';
              if (count) count.textContent = String(Math.max(1, turned)).padStart(2, '0');
              if (hint) hint.textContent = turned ? 'Scroll to turn the page' : 'Scroll to open the book';
            }
          }
        });
        // opening: the closed book sits centred and steeply tilted, then slides over and the view rises as the cover lifts
        var open = { duration: 1, ease: 'power2.inOut' };
        if (narrow) {
          tl.fromTo(book, { yPercent: -25 }, Object.assign({ yPercent: 0 }, open), 0)
            .fromTo(desk, { rotationX: 30, scale: 0.94 }, Object.assign({ rotationX: 12, scale: 1 }, open), 0);
          if (shadow) tl.fromTo(shadow, { scaleY: 0.5 }, Object.assign({ scaleY: 1 }, open), 0);
        } else {
          tl.fromTo(book, { xPercent: -25 }, Object.assign({ xPercent: 0 }, open), 0)
            .fromTo(desk, { rotationX: 56, scale: 0.9 }, Object.assign({ rotationX: 32, scale: 1 }, open), 0);
          if (shadow) tl.fromTo(shadow, { scaleX: 0.5 }, Object.assign({ scaleX: 1 }, open), 0);
        }
        sheets.forEach(function (s, i) {
          var turn = { duration: 1, ease: 'power2.inOut' };
          turn[narrow ? 'rotationX' : 'rotationY'] = narrow ? 180 : -180;
          tl.to(s, turn, i)
            .set(s, { zIndex: i + 1, z: (i + 1) * 0.6 }, i + 0.5)                       // once past upright it joins the turned pile
            .fromTo(s, { '--dark': 0 }, { '--dark': 0.55, duration: 0.5, ease: 'sine.in' }, i)  // the page darkens as it stands up…
            .to(s, { '--dark': 0, duration: 0.5, ease: 'sine.out' }, i + 0.5);                  // …and clears as it lands
        });
        tl.to({}, { duration: 0.35 }); // a short hold on the last spread before the page moves on
      });
    });

    // "why it matters": the section pins; scrolling advances the deck and the particle figure takes the active card's shape
    $$('[data-why]').forEach(function (sec) {
      var pin = $('.why__pin', sec), cards = $$('.wcard', sec), n = cards.length;
      var bar = $('[data-why-bar]', sec), count = $('[data-why-count]', sec), canvas = $('[data-why-canvas]', sec);
      if (!n) return;
      var art = canvas && tier !== 'still' ? particleFigure(canvas, cards.map(function (c) { return c.getAttribute('data-shape'); })) : null;
      var cur = -1;
      function show(i) {
        if (i === cur) return; cur = i;
        cards.forEach(function (c, k) { c.classList.toggle('is-past', k < i); c.classList.toggle('is-active', k === i); });
        if (count) count.textContent = String(i + 1).padStart(2, '0');
        if (art) art.go(i);
      }
      show(0);
      var st = ScrollTrigger.create({
        trigger: sec, pin: pin, start: 'top top', anticipatePin: 1, invalidateOnRefresh: true,
        end: function () { return '+=' + Math.round(n * window.innerHeight * 0.62); },
        onUpdate: function (self) {
          if (bar) bar.style.transform = 'scaleX(' + self.progress + ')';
          show(Math.min(n - 1, Math.floor(self.progress * n * 0.999)));
        }
      });
      // clicking a waiting card scrolls straight to it
      cards.forEach(function (c, i) {
        c.addEventListener('click', function () {
          if (i === cur) return;
          var y = st.start + (st.end - st.start) * ((i + 0.5) / n);
          if (lenis) lenis.scrollTo(y, { duration: 1 }); else window.scrollTo({ top: y, behavior: 'smooth' });
        });
      });
    });

    // process: active step + counter + progress line
    $$('[data-steps]').forEach(function (list) {
      var num = $('[data-step-num]'), line = $('[data-steps-line]', list);
      $$('.pstep', list).forEach(function (step) {
        ScrollTrigger.create({
          trigger: step, start: 'top 62%', end: 'bottom 62%',
          onToggle: function (self) {
            step.classList.toggle('is-active', self.isActive);
            if (self.isActive && num && num.textContent !== step.dataset.step) {
              gsap.fromTo(num, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5 });
              num.textContent = step.dataset.step;
            }
          }
        });
      });
      if (line) gsap.to(line, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 62%', end: 'bottom 62%', scrub: true } });
    });

    // hero copy drifts up and fades as the hero leaves
    var hero = $('.hero');
    if (hero) gsap.to($$('.hero__inner, .hero__base', hero), { yPercent: -14, opacity: 0.1, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

    // footer wordmark rises in
    var mark = $('[data-footer-mark]');
    if (mark) gsap.fromTo(mark, { yPercent: 45 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: mark, start: 'top bottom', end: 'bottom bottom', scrub: true } });

    // CTA glow swells
    $$('.cta__glow').forEach(function (g) {
      gsap.fromTo(g, { scale: 0.6, opacity: 0.4 }, { scale: 1.15, opacity: 1, ease: 'none', scrollTrigger: { trigger: g.parentElement, start: 'top bottom', end: 'bottom bottom', scrub: true } });
    });

    // tilt on project imagery
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      $$('[data-tilt]').forEach(function (el) {
        gsap.set(el, { transformPerspective: 900 });
        var rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
        var ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
        el.addEventListener('pointermove', function (e) {
          var r = el.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 9);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 7);
        });
        el.addEventListener('pointerleave', function () { rx(0); ry(0); });
      });
    }

    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }

  /* ---------- curtain: first-load counter + page transitions ---------- */
  function ready() { window.__oqReady = true; document.dispatchEvent(new CustomEvent('oryqen:ready')); }

  function intro() {
    if (!motion || !curtain) { ready(); return; }
    var panel = $('.curtain__panel', curtain), card = $('.curtain__card', curtain), ghost = $('.curtain__ghost', curtain), count = $('[data-count]', curtain);
    var first = false;
    try { first = !sessionStorage.getItem('oq-seen'); sessionStorage.setItem('oq-seen', '1'); } catch (e) {}
    var tl = gsap.timeline({ onComplete: function () { curtain.classList.add('is-done'); } });
    if (first) {
      // first visit: the card carries the percentage across the wordmark
      var o = { v: 0 };
      gsap.set(card, { x: '6vw' });
      tl.to(o, {
        v: 100, duration: 1.7, ease: 'power2.inOut',
        onUpdate: function () { count.textContent = Math.round(o.v) + '%'; gsap.set(card, { x: (6 + o.v * 0.74) + 'vw' }); }
      }).to({}, { duration: 0.2 });
    } else {
      gsap.set([card, ghost], { autoAlpha: 0 });
      tl.to({}, { duration: 0.12 });
    }
    tl.add(function () { initAnimations(); ready(); })
      .to([card, ghost], { autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, '<')
      .set(panel, { transformOrigin: 'top' }, '<')
      .to(panel, { scaleY: 0, duration: 0.95, ease: 'expo.inOut' }, '<0.1');
  }

  function leave(url) {
    if (!motion || !curtain) { window.location.href = url; return; }
    var panel = $('.curtain__panel', curtain), card = $('.curtain__card', curtain), ghost = $('.curtain__ghost', curtain);
    curtain.classList.remove('is-done');
    if (lenis) lenis.stop();
    gsap.timeline({ onComplete: function () { window.location.href = url; } })
      .set(panel, { transformOrigin: 'bottom', scaleY: 0 })
      .set(card, { autoAlpha: 0 })
      .set(ghost, { autoAlpha: 0 })
      .to(panel, { scaleY: 1, duration: 0.6, ease: 'expo.inOut' })
      .to(ghost, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' }, '-=0.25');
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (href.charAt(0) === '#') {
      var target = href === '#top' ? 0 : $(href);
      if (target === null) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { duration: 1.4, offset: target === 0 ? 0 : -90 }); else if (target === 0) window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); else target.scrollIntoView();
      return;
    }
    var url;
    try { url = new URL(a.href, window.location.href); } catch (err) { return; }
    if (url.origin !== window.location.origin || !/^https?:$/.test(url.protocol)) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;
    e.preventDefault();
    closeMenu(true);
    leave(url.href);
  });

  // back/forward cache: never show a stale curtain
  window.addEventListener('pageshow', function (e) {
    if (e.persisted && curtain) { curtain.classList.add('is-done'); if (lenis) lenis.start(); }
  });

  /* ---------- navigation ---------- */
  var nav = $('[data-nav]'), menu = $('#menu'), toggle = $('.nav__toggle');
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY || 0;
    if (!nav) return;
    nav.classList.toggle('is-solid', y > 30);
    if (Math.abs(y - lastY) < 4) return;
    if (y > lastY && y > 260 && !root.classList.contains('menu-open')) nav.classList.add('is-hidden');
    else nav.classList.remove('is-hidden');
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function openMenu() {
    root.classList.add('menu-open');
    menu.setAttribute('aria-hidden', 'false'); toggle.setAttribute('aria-expanded', 'true'); toggle.setAttribute('aria-label', 'Close menu');
    if (lenis) lenis.stop();
    if (motion) {
      gsap.killTweensOf(menu);
      gsap.set(menu, { visibility: 'visible' });
      gsap.fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'expo.inOut' });
      gsap.fromTo($$('.menu__links a, .menu__side > *', menu), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.045, delay: 0.3 });
    } else { menu.style.visibility = 'visible'; menu.style.clipPath = 'none'; }
  }
  function closeMenu(instant) {
    if (!root.classList.contains('menu-open')) return;
    root.classList.remove('menu-open');
    menu.setAttribute('aria-hidden', 'true'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu');
    if (lenis) lenis.start();
    if (motion && !instant) {
      gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'expo.inOut', onComplete: function () { gsap.set(menu, { visibility: 'hidden' }); } });
    } else if (!instant) { menu.style.visibility = 'hidden'; }
  }
  if (toggle) toggle.addEventListener('click', function () { root.classList.contains('menu-open') ? closeMenu() : openMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenu(); $$('.nav__drop.is-open').forEach(function (d) { d.classList.remove('is-open'); }); } });

  $$('.nav__drop').forEach(function (drop) {
    var b = $('button', drop);
    b.addEventListener('click', function () { var on = drop.classList.toggle('is-open'); b.setAttribute('aria-expanded', String(on)); });
    document.addEventListener('click', function (e) { if (!drop.contains(e.target)) { drop.classList.remove('is-open'); b.setAttribute('aria-expanded', 'false'); } });
  });

  /* ---------- FAQ accordions ---------- */
  $$('.faq__item').forEach(function (item) {
    var summary = $('summary', item), body = $('.faq__body', item);
    summary.addEventListener('click', function (e) {
      if (!motion) return; // native <details> behaviour
      e.preventDefault();
      var close = function (it) {
        var b = $('.faq__body', it);
        gsap.to(b, { height: 0, duration: 0.5, ease: 'power3.inOut', onComplete: function () { it.removeAttribute('open'); b.style.height = ''; ScrollTrigger.refresh(); } });
      };
      if (item.hasAttribute('open')) { close(item); return; }
      $$('.faq__item[open]', item.parentElement).forEach(close);
      item.setAttribute('open', '');
      gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: 0.6, ease: 'power3.inOut', onComplete: function () { body.style.height = ''; ScrollTrigger.refresh(); } });
    });
  });

  /* ---------- cursor glow on tiles ---------- */
  $$('.tile, .plan, .post, .values li, .steps-grid li, .stage__grid > div').forEach(function (tile) {
    tile.addEventListener('pointermove', function (e) {
      var r = tile.getBoundingClientRect();
      tile.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      tile.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- filters (portfolio + insights) ---------- */
  $$('[data-filters]').forEach(function (bar) {
    var grid = bar.parentElement.querySelector('[data-grid]');
    if (!grid) return;
    var items = $$('[data-cats]', grid), buttons = $$('[data-filter]', bar);
    var matches = function (el, key) { var c = el.getAttribute('data-cats'); return key === 'all' || c === key || c.split(' ').indexOf(key) > -1; };
    function apply(key, animate) {
      buttons.forEach(function (b) { var on = b.dataset.filter === key; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
      var swap = function () {
        items.forEach(function (el) { el.hidden = !matches(el, key); });
        grid.classList.toggle('is-filtered', key !== 'all');
      };
      if (!motion || !animate) { swap(); if (hasGsap) ScrollTrigger.refresh(); return; }
      gsap.to(items, {
        opacity: 0, y: 18, duration: 0.28, ease: 'power2.in', overwrite: true,
        onComplete: function () {
          swap();
          var shown = items.filter(function (el) { return !el.hidden; });
          gsap.fromTo(shown, { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.07, clearProps: 'transform' });
          ScrollTrigger.refresh();
        }
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        apply(b.dataset.filter, true);
        try { var u = new URL(window.location.href); if (b.dataset.filter === 'all') u.searchParams.delete('filter'); else u.searchParams.set('filter', b.dataset.filter); history.replaceState(null, '', u); } catch (e) {}
      });
    });
    var initial = new URLSearchParams(window.location.search).get('filter');
    if (initial && buttons.some(function (b) { return b.dataset.filter === initial; })) apply(initial, false);
  });

  /* ---------- contact form ---------- */
  $$('[data-form]').forEach(function (form) {
    var err = $('.form__error', form), done = $('.form__done', form), doneText = $('[data-form-done]', form);
    var labels = { name: 'Name', company: 'Company', email: 'Email', phone: 'Mobile number', industry: 'Industry', project_type: 'Type of project', budget: 'Estimated budget', timeline: 'Preferred timeline', website: 'Existing website', source: 'How they found us', requirements: 'Project requirements', marketing: 'Wants updates about Oryqen Labs tools' };

    function validate() {
      var ok = true, firstBad = null;
      $$('input, select, textarea', form).forEach(function (el) {
        var wrap = el.closest('.field, .check'); if (!wrap) return;
        var bad = !el.checkValidity();
        wrap.classList.toggle('is-invalid', bad);
        if (bad) { ok = false; firstBad = firstBad || el; }
      });
      err.hidden = ok;
      if (!ok) { err.textContent = 'Please complete the highlighted fields and tick the consent box.'; firstBad.focus(); }
      return ok;
    }
    function compose() {
      var data = new FormData(form), lines = [];
      Object.keys(labels).forEach(function (k) { var v = (data.get(k) || '').toString().trim(); if (v) lines.push(labels[k] + ': ' + v); });
      if (!data.get('marketing')) lines.push(labels.marketing + ': No'); // say so explicitly, so it is never assumed
      return { data: data, text: 'New website enquiry\n\n' + lines.join('\n') };
    }
    function finish(msg) { doneText.textContent = msg; done.hidden = false; done.focus(); }

    // live completion meter
    var meterBar = $('[data-form-meter]', form), meterText = $('[data-form-meter-text]', form);
    function meter() {
      if (!meterBar) return;
      var seen = {}, total = 0, doneCount = 0;
      $$('[required]', form).forEach(function (el) {
        if (seen[el.name]) return; seen[el.name] = true; total++;
        var ok = el.type === 'radio' ? !!form.querySelector('input[name="' + el.name + '"]:checked') : el.checkValidity();
        if (ok) doneCount++;
      });
      meterBar.style.transform = 'scaleX(' + (doneCount / total) + ')';
      meterText.textContent = doneCount === total ? 'Ready to send' : doneCount + ' of ' + total + ' required details complete';
    }
    form.addEventListener('input', meter); form.addEventListener('change', meter); meter();

    form.addEventListener('input', function (e) { var w = e.target.closest('.field, .check'); if (w) w.classList.remove('is-invalid'); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      var c = compose();
      if (FORM_ENDPOINT) {
        var button = $('button[type=submit]', form); button.disabled = true;
        if ((c.data.get('_honey') || '').toString()) { finish('Thank you.'); return; } // filled only by bots
        // send under readable labels, so the email arrives as a tidy table
        var payload = {};
        Object.keys(labels).forEach(function (k) { var v = (c.data.get(k) || '').toString().trim(); if (v) payload[labels[k]] = v; });
        if (!c.data.get('marketing')) payload[labels.marketing] = 'No';
        payload.email = (c.data.get('email') || '').toString().trim();   // lets you reply straight to the sender
        payload._replyto = payload.email;
        payload._subject = 'Website enquiry — ' + (c.data.get('company') || c.data.get('name'));
        payload._template = 'table';
        payload._captcha = 'false';
        delete payload[labels.email];
        fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) })
          .then(function (r) { if (!r.ok) throw new Error('send failed'); return r.json().catch(function () { return {}; }); })
          .then(function (res) {
            if (res && String(res.success) === 'false') throw new Error(/activ/i.test(res.message || '') ? 'needs-activation' : 'send refused');
            form.reset(); meter();
            finish('Your enquiry has been sent. We’ll review it and get back to you to arrange a discovery consultation.');
          })
          .catch(function (e) {
            err.hidden = false;
            // Before the one-time activation link has been clicked, the service accepts nothing and says so.
            err.textContent = e && e.message === 'needs-activation'
              ? 'This form is waiting for its one-time activation, so your enquiry was not sent. Please email ' + CONTACT_EMAIL + ' or use the WhatsApp button for now.'
              : 'Sorry, the enquiry could not be sent. Please email ' + CONTACT_EMAIL + ' or use the WhatsApp button instead.';
          })
          .then(function () { button.disabled = false; });
      } else {
        window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Website enquiry — ' + (c.data.get('company') || c.data.get('name'))) + '&body=' + encodeURIComponent(c.text);
        finish('Your email app should now be open with your enquiry filled in — press send to deliver it. If nothing opened, use the WhatsApp button or email ' + CONTACT_EMAIL + '.');
      }
    });

    var wa = $('[data-form-wa]', form);
    if (wa) wa.addEventListener('click', function () {
      if (!validate()) return;
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(compose().text), '_blank', 'noopener');
      finish('WhatsApp should now be open with your enquiry filled in — press send to deliver it.');
    });
  });

  /* ---------- scroll progress bar ---------- */
  var prog = $('[data-progress]');
  if (prog) {
    var setProg = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    };
    window.addEventListener('scroll', setProg, { passive: true });
    window.addEventListener('resize', setProg);
    setProg();
  }

  /* ---------- custom cursor + magnetic buttons (mouse only) ---------- */
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var cur = $('.cursor');
  if (cur && fine && motion) {
    var curLabel = $('.cursor__label', cur);
    var cx = gsap.quickTo(cur, 'x', { duration: 0.3, ease: 'power3.out' });
    var cy = gsap.quickTo(cur, 'y', { duration: 0.3, ease: 'power3.out' });
    window.addEventListener('pointermove', function (e) {
      cx(e.clientX); cy(e.clientY);
      cur.classList.add('is-on');
      var t = e.target && e.target.closest ? e.target : null;
      var lab = t && t.closest('[data-cursor]');
      var link = t && t.closest('a, button, summary, .chip');
      if (lab && lab.classList.contains('pstep') && lab.classList.contains('is-active')) lab = null;
      cur.classList.toggle('is-label', !!lab);
      cur.classList.toggle('is-link', !lab && !!link);
      if (lab) curLabel.textContent = lab.getAttribute('data-cursor');
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () { cur.classList.remove('is-on'); });
    window.addEventListener('pointerdown', function () { cur.classList.add('is-down'); });
    window.addEventListener('pointerup', function () { cur.classList.remove('is-down'); });

    $$('.btn, .nav__toggle').forEach(function (el) {
      var mx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      var my = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.28);
        my((e.clientY - r.top - r.height / 2) * 0.42);
      });
      el.addEventListener('pointerleave', function () { mx(0); my(0); });
    });
  }

  /* ---------- drag the project gallery ---------- */
  if (fine) {
    $$('[data-hscroll]').forEach(function (sec) {
      var vp = $('.hwork__viewport', sec), down = false, lx = 0, moved = 0;
      vp.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || e.button !== 0 || window.innerWidth <= 900) return;
        down = true; lx = e.clientX; moved = 0;
      });
      window.addEventListener('pointermove', function (e) {
        if (!down) return;
        var dx = e.clientX - lx; lx = e.clientX; moved += Math.abs(dx);
        if (moved > 6) sec.classList.add('is-dragging');
        var y = window.scrollY - dx * 1.5;
        if (lenis) lenis.scrollTo(y, { immediate: true }); else window.scrollTo(0, y);
      }, { passive: true });
      window.addEventListener('pointerup', function () {
        if (!down) return;
        down = false;
        setTimeout(function () { sec.classList.remove('is-dragging'); }, 0);
      });
      vp.addEventListener('click', function (e) { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
      vp.addEventListener('dragstart', function (e) { e.preventDefault(); });
    });
  }

  /* ---------- process: click a step to bring it into focus ---------- */
  $$('.pstep').forEach(function (step) {
    step.addEventListener('click', function () {
      var y = step.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.45;
      if (lenis) lenis.scrollTo(y, { duration: 1.1 }); else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ---------- process page: stage navigator ---------- */
  var stageNav = $('[data-stagenav]');
  if (stageNav) {
    var stageLinks = $$('a', stageNav), stages = stageLinks.map(function (a) { return $(a.getAttribute('href')); });
    var updStages = function () {
      var mid = window.innerHeight * 0.5, act = -1;
      stages.forEach(function (s, i) { if (s.getBoundingClientRect().top <= mid) act = i; });
      var end = stages[stages.length - 1].getBoundingClientRect().bottom;
      stageNav.classList.toggle('is-on', act > -1 && end > mid * 0.5);
      stageLinks.forEach(function (a, i) { a.classList.toggle('is-active', i === act); });
    };
    window.addEventListener('scroll', updStages, { passive: true });
    updStages();
  }

  /* ---------- footer wordmark: letters respond to the cursor ---------- */
  var fmark = $('[data-footer-mark]');
  if (fmark) {
    var letters = fmark.textContent;
    fmark.textContent = '';
    letters.split('').forEach(function (ch) { var s = document.createElement('span'); s.className = 'fl'; s.textContent = ch; fmark.appendChild(s); });
  }

  /* ---------- FAQ search ---------- */
  var faqSearch = $('[data-faq-search]');
  if (faqSearch) {
    var faqEmpty = $('[data-faq-empty]'), faqItems = $$('.faq-groups .faq__item'), faqShown = false;
    faqItems.forEach(function (it) { it._q = $('summary span', it); it._orig = it._q.textContent; it._text = it.textContent.toLowerCase(); });
    faqSearch.addEventListener('input', function () {
      var q = faqSearch.value.trim().toLowerCase(), n = 0;
      if (!faqShown && motion) { // make sure nothing is still waiting for its scroll reveal
        faqShown = true;
        gsap.set($$('.faq-groups [data-reveal], .faq-groups [data-stagger] > *'), { opacity: 1, y: 0 });
        gsap.set($$('.faq-groups .wi'), { yPercent: 0 });
      }
      faqItems.forEach(function (it) {
        var hit = !q || it._text.indexOf(q) > -1;
        it.hidden = !hit; if (hit) n++;
        it._q.textContent = it._orig;
        var i = q ? it._orig.toLowerCase().indexOf(q) : -1;
        if (hit && i > -1) {
          var m = document.createElement('mark'); m.textContent = it._orig.substr(i, q.length);
          it._q.textContent = '';
          it._q.appendChild(document.createTextNode(it._orig.slice(0, i)));
          it._q.appendChild(m);
          it._q.appendChild(document.createTextNode(it._orig.slice(i + q.length)));
        }
        $('.faq__body', it).style.height = '';
        if (q && hit) it.setAttribute('open', ''); else it.removeAttribute('open');
      });
      $$('.faq-groups .split').forEach(function (g) { g.hidden = !$$('.faq__item', g).some(function (it) { return !it.hidden; }); });
      faqEmpty.hidden = n > 0;
      if (hasGsap) ScrollTrigger.refresh();
    });
  }

  /* ---------- pricing: package finder ---------- */
  $$('[data-finder]').forEach(function (f) {
    var data = JSON.parse($('[data-finder-data]', f).textContent);
    var nameEl = $('[data-finder-name]', f), whyEl = $('[data-finder-why]', f), plans = $$('.plan'), current = 0;
    var pageWhy = ['', 'a larger page count', 'a large site structure'], stageWhy = ['', 'a growing business', 'specialised requirements'];
    function update(user) {
      var lvl = 0, why = [];
      $$('input:checked', f).forEach(function (i) { lvl = Math.max(lvl, +i.value); });
      if (lvl > 0) {
        $$('input:checked', f).forEach(function (i) {
          if (+i.value !== lvl) return;
          why.push(i.getAttribute('data-why') || (i.name === 'pages' ? pageWhy[lvl] : stageWhy[lvl]));
        });
      }
      var join = why.length > 1 ? why.slice(0, -1).join(', ') + ' and ' + why[why.length - 1] : why[0];
      nameEl.textContent = data[lvl].name;
      whyEl.textContent = data[lvl].for + (why.length ? ', based on ' + join : '') + '.';
      if (user) plans.forEach(function (p, i) { p.classList.toggle('is-match', i === lvl); });
      if (user && motion && lvl !== current) gsap.fromTo(nameEl, { yPercent: 35, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6 });
      current = lvl;
    }
    f.addEventListener('change', function () { update(true); });
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    update(false);
  });

  /* ---------- page header figures: particles form a few pictograms in turn, each with a caption ----------
     Used on the About, Work, Process, Pricing and Contact pages. The shapes and captions come from the canvas:
     data-fig="mark,pin,window" data-caps="Who we are|Based in Singapore|What we make" */
  $$('[data-fig]').forEach(function (cv) {
    if (!motion || tier === 'still') return;
    var names = cv.getAttribute('data-fig').split(','), caps = (cv.getAttribute('data-caps') || '').split('|');
    var wrap = cv.parentElement, cap = $('[data-fig-cap]', wrap), dots = $$('.about-fig__cap i', wrap);
    var fig = particleFigure(cv, names, 9000), at = 0;
    var go = function (i) {
      at = (i + names.length) % names.length;
      fig.go(at);
      if (cap) { cap.textContent = caps[at] || ''; gsap.fromTo(cap, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6 }); }
      dots.forEach(function (d, k) { d.classList.toggle('is-on', k === at); });
    };
    var next = function () { if (!document.hidden) go(at + 1); };
    var timer = setInterval(next, 4200);
    // clicking the header moves to the next figure straight away
    cv.closest('.phead').addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      clearInterval(timer); go(at + 1); timer = setInterval(next, 4200);
    });
  });

  /* ---------- Singapore clock ---------- */
  var clock = $('[data-clock]');
  if (clock) {
    var tick = function () {
      try { clock.textContent = new Intl.DateTimeFormat('en-SG', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Singapore' }).format(new Date()) + ' SGT'; } catch (e) {}
    };
    tick(); setInterval(tick, 30000);
  }

  /* ---------- go ---------- */
  intro();
})();
