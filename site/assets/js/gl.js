/* ORYQEN STUDIOS — the dot ring, in 3D (WebGL, no library).
   The brand mark is a ring of dots that grows from small to large and trails off into a tail. Here it is built
   from points in 3D space, surrounded by faint concentric dotted rings and dust.

   <canvas class="gl gl--fixed" data-gl="ring">  sits behind the whole home page. Sections marked data-scene="…"
        each give the ring a pose (see SCENES); the ring glides between poses as the visitor scrolls:
        the mark → a tunnel you fly through → a tilted orbit → a helix beside the process → the mark again.
   <canvas class="gl" data-gl="ring">            inside a page header: one calm pose that deepens on scroll.

   Everywhere: the scene leans towards the cursor, dots move aside for it, a click sends a ripple,
   and dragging in the header turns the ring. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Quality tier, chosen in main.js before this file is loaded: 'full', 'reduced' or 'still'.
  var tier = window.__oqTier || 'full';
  var touch = window.matchMedia('(pointer: coarse)').matches;
  var root = document.documentElement;
  // Fall back to the still poster image: used when WebGL fails, the context is lost, or the frame rate stays low.
  function goStill(canvas) {
    if (canvas) canvas.style.display = 'none';
    root.classList.remove('gl-live'); root.classList.add('tier-still');
    window.__oqTier = tier = 'still';
  }
  var F = 1.9; // focal length

  // pose: x,y = screen offset (-1..1), s = scale, tx,ty = tilt, depth = spacing between ring layers,
  // cam = camera distance, helix = 0 ring … 1 helix, a = overall opacity, sphere = 1 sphere … 0 dot ring
  var SCENES = {
    hero:      { x: 0.0, y: -0.02, s: 0.98, tx: 0.0, ty: 0.0, depth: 0.4, cam: 3.6, helix: 0, a: 1.0, sphere: 1 },
    tunnel:    { x: 0.0, y: 0.0, s: 1.5, tx: 0.0, ty: 0.0, depth: 6.0, cam: 1.3, helix: 0, a: 0.95, sphere: 0 },
    orbit:     { x: 1.04, y: 0.0, s: 1.6, tx: 0.3, ty: 0.6, depth: 0.9, cam: 3.6, helix: 0, a: 0.13, sphere: 0 },
    backdrop:  { x: 0.0, y: 0.0, s: 2.4, tx: 0.5, ty: 0.0, depth: 1.6, cam: 3.6, helix: 0, a: 0.14, sphere: 0 },
    side:      { x: -0.62, y: 0.0, s: 1.35, tx: 0.2, ty: 0.9, depth: 1.0, cam: 3.6, helix: 0, a: 0.3, sphere: 0 },
    helix:     { x: -0.17, y: 0.0, s: 0.9, tx: 0.12, ty: 0.0, depth: 0.4, cam: 3.6, helix: 1, a: 0.55, sphere: 0 },
    mark:      { x: 0.0, y: 0.02, s: 1.95, tx: 0.0, ty: 0.0, depth: 0.5, cam: 3.6, helix: 0, a: 0.32, sphere: 0 },
    page:      { x: 0.0, y: 0.0, s: 0.86, tx: 0.0, ty: 0.0, depth: 0.5, cam: 3.6, helix: 0, a: 0.85, sphere: 1 }
  };
  var KEYS = ['x', 'y', 's', 'tx', 'ty', 'depth', 'cam', 'helix', 'a', 'sphere'];

  var VERT = [
    'attribute vec4 aA;', // radius, angle, size (world units), alpha
    'attribute vec4 aB;', // layer 0..1, order 0..1, random, kind (0 mark, 1 faint ring, 2 dust)
    'uniform float uTime, uAspect, uPx, uScale, uDepth, uCam, uHelix, uAlpha, uReveal, uScroll, uF, uSphere;',
    'uniform vec2 uPos, uTilt, uMouse;',
    'uniform vec3 uPulse;',
    'varying float vAlpha;',
    'varying float vEdge;',
    'varying float vTint;',
    'mat2 rot(float a){ float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }',
    'void main(){',
    '  float isMark = step(aB.w, 0.5);',
    '  float isSphere = step(2.5, aB.w);',
    '  float isDust = step(1.5, aB.w) * (1.0 - isSphere);',
    '  float dir = mod(floor(aB.x * 14.0 + 0.5), 2.0) * 2.0 - 1.0;',
    '  float ang = aA.y + mix(dir * (uTime * 0.035 * (0.5 + aB.x) + uScroll * 0.5), sin(uTime * 0.3) * 0.05, isMark);',
    '  vec3 p = vec3(aA.x * cos(ang), aA.x * sin(ang), (aB.x - 0.5) * mix(uDepth, uDepth + 5.0, isDust));',
    // helix: the mark winds into a spiral inside a column of stacked rings
    '  float ha = mix(ang, aB.y * 15.7 + uTime * 0.25 + uScroll * 2.5, isMark);',
    '  float hr = mix(0.78, 0.5, isMark);',
    '  vec3 hp = vec3(hr * cos(ha), (mix(aB.x, aB.y, isMark) - 0.5) * 3.4, hr * sin(ha));',
    '  p = mix(p, hp, uHelix * (1.0 - isDust));',
    // sphere: a slowly turning shell of particles, with a bright swell that wanders across its surface.
    // For sphere particles aA.x is longitude and aA.y is latitude.
    '  float lon = aA.x + uTime * 0.14;',
    '  vec3 sd = vec3(sin(aA.y) * cos(lon), cos(aA.y), sin(aA.y) * sin(lon));',
    '  vec3 hd = normalize(vec3(sin(uTime * 0.55), sin(uTime * 0.37) * 0.7, cos(uTime * 0.55)));',
    '  float swell = smoothstep(0.8, 1.0, dot(sd, hd)) * isSphere;',
    '  vec3 sp = sd * (1.0 + (aB.z - 0.5) * 0.06 + swell * 0.13 * aB.y);',
    '  sp = mix(sd * (2.2 + aB.x * 4.5), sp, uSphere);',
    '  p = mix(p, sp, isSphere);',
    '  p.yz = rot(uTilt.x) * p.yz;',
    '  p.xz = rot(uTilt.y) * p.xz;',
    '  p *= uScale;',
    '  float w = uCam - p.z;',
    '  vec2 ndc = vec2(p.x * uF / uAspect, p.y * uF) / max(w, 0.001) + uPos;',
    // dots step aside for the cursor, and ride the ripple of a click
    '  vec2 dm = (ndc - uMouse) * vec2(uAspect, 1.0);',
    '  float dist = length(dm);',
    '  float push = smoothstep(0.36, 0.0, dist);',
    '  ndc += (dm / max(dist, 0.0001)) * push * mix(0.07, 0.035, isMark) / vec2(uAspect, 1.0);',
    '  vec2 dp = (ndc - uPulse.xy) * vec2(uAspect, 1.0);',
    '  float dl = length(dp);',
    '  float ring = smoothstep(0.16, 0.0, abs(dl - uPulse.z * 1.9)) * (1.0 - uPulse.z);',
    '  ndc += (dp / max(dl, 0.0001)) * ring * 0.07 / vec2(uAspect, 1.0);',
    '  float shown = mix(smoothstep(0.25, 1.0, uReveal), smoothstep(aB.y * 0.8, aB.y * 0.8 + 0.2, uReveal), max(isMark, isSphere));',
    '  float breathe = 1.0 + isMark * 0.1 * sin(aB.y * 12.566 - uTime * 1.3) + swell * 1.4;',
    '  float size = aA.z * uScale * uPx / max(w, 0.05) * breathe * (0.4 + 0.6 * shown) * (1.0 + ring * 0.9 + push * 0.35 * (1.0 - isMark));',
    '  gl_PointSize = clamp(size, 1.0, 220.0);',
    '  gl_Position = vec4(ndc, 0.0, 1.0);',
    '  if (w < 0.1) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);',
    '  float near = smoothstep(0.1, 1.1, w);',
    '  float far = smoothstep(11.0, 4.0, w);',
    '  float facing = 0.3 + 0.7 * smoothstep(-1.0, 1.0, p.z / max(uScale, 0.01));',
    '  float group = mix(mix(uAlpha * (1.0 - uSphere), min(1.0, uAlpha * 1.5), isDust), uAlpha * uSphere * facing, isSphere);',
    '  vAlpha = aA.w * shown * near * far * group * min(1.0, size) * (1.0 + swell) + ring * 0.35 * shown;',
    '  vTint = isSphere * (0.25 + 0.6 * aB.z + swell * 0.4);',
    '  vEdge = clamp(1.6 / max(size, 1.0), 0.02, 0.5);',
    '}'
  ].join('\n');

  var FRAG = [
    'precision mediump float;',
    'varying float vAlpha;',
    'varying float vEdge;',
    'varying float vTint;',
    'void main(){',
    '  float d = length(gl_PointCoord - 0.5);',
    '  float a = smoothstep(0.5, 0.5 - vEdge, d) * vAlpha;',
    '  vec3 col = mix(vec3(0.96, 0.96, 0.98), vec3(0.72, 0.68, 1.0), clamp(vTint, 0.0, 1.0));',
    '  gl_FragColor = vec4(col * a, a);',
    '}'
  ].join('\n');

  function build(small) {
    var A = [], B = [], rad = Math.PI / 180;
    function add(r, ang, size, alpha, layer, order, kind) { A.push(r, ang, size, alpha); B.push(layer, order, Math.random(), kind); }
    // the mark: 44 dots, largest at the top, shrinking as they travel round anticlockwise
    var M = 44;
    for (var i = 0; i < M; i++) {
      var s = i / (M - 1);
      add(1, (70 + s * 322) * rad, 0.02 + 0.076 * Math.pow(1 - s, 1.25), 1, 0.5, 0.12 + s * 0.88, 0);
    }
    // its tail, leaving the ring to the upper right
    for (var j = 0; j < 6; j++) {
      var u = j / 5;
      add(1.05 + u * 0.72, (57 - u * 20) * rad, 0.09 - u * 0.07, 1 - u * 0.45, 0.5, 0.12 - (u + 0.2) * 0.1, 0);
    }
    // faint concentric dotted rings, each on its own depth layer
    var rings = 14;
    for (var k = 0; k < rings; k++) {
      var r = 0.16 + k * 0.118, n = Math.round((small ? 34 : 56) * r + 10), off = Math.random() * 6.283;
      var alpha = 0.6 - Math.abs(k - 7.5) * 0.035;
      for (var q = 0; q < n; q++) add(r, off + (q / n) * 6.2832, 0.011, alpha, k / (rings - 1), Math.random(), 1);
    }
    // dust
    var D = small ? 500 : 1300;
    for (var d = 0; d < D; d++) add(0.3 + Math.sqrt(Math.random()) * 4.2, Math.random() * 6.2832, 0.006 + Math.random() * 0.006, 0.12 + Math.random() * 0.3, Math.random(), Math.random(), 2);
    // the sphere: an even shell of fine particles (longitude, latitude)
    var S = small ? 4200 : 9500, golden = Math.PI * (3 - Math.sqrt(5));
    for (var e = 0; e < S; e++) add(golden * e, Math.acos(1 - (e / (S - 1)) * 2), 0.008 + Math.random() * 0.012, 0.55 + Math.random() * 0.45, Math.random(), Math.random(), 3);
    return { A: new Float32Array(A), B: new Float32Array(B), n: A.length / 4 };
  }

  function compile(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  }

  function init(canvas) {
    var fixed = canvas.classList.contains('gl--fixed');
    if (tier === 'still') { goStill(canvas); return; }
    // antialiasing stays off at every pixel ratio: the dots are drawn with soft edges in the shader instead
    var gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
    if (!gl) { goStill(canvas); return; }
    var vs = compile(gl, gl.VERTEX_SHADER, VERT), fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) { goStill(canvas); return; }
    var prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { goStill(canvas); return; }
    gl.useProgram(prog);

    var geo = build(tier === 'reduced' || window.innerWidth < 800); // fewer particles on phones and modest devices
    [['aA', geo.A], ['aB', geo.B]].forEach(function (a) {
      var b = gl.createBuffer(), loc = gl.getAttribLocation(prog, a[0]);
      gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a[1], gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);
    });
    var U = {};
    ['uTime', 'uAspect', 'uPx', 'uScale', 'uDepth', 'uCam', 'uHelix', 'uAlpha', 'uReveal', 'uScroll', 'uF', 'uSphere', 'uPos', 'uTilt', 'uMouse', 'uPulse']
      .forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    gl.uniform1f(U.uF, F);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    var host = fixed ? (document.querySelector('.hero') || document.body) : canvas.parentElement;
    var dpr = 1, W = 1, H = 1, portrait = false;
    var dprCap = touch || tier === 'reduced' ? 1.5 : 2; // drops to 1 if the frame rate stays low
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      var r = canvas.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width * dpr)); H = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      gl.viewport(0, 0, W, H);
      portrait = W / H < 1.05;
      gl.uniform1f(U.uAspect, W / H);
      gl.uniform1f(U.uPx, F * H / 2);
    }

    /* ----- scroll scenes ----- */
    var anchors = fixed ? Array.prototype.slice.call(document.querySelectorAll('[data-scene]')) : [];
    function target() {
      var out = {}, k;
      if (!anchors.length) {
        var base = SCENES.page, r = canvas.getBoundingClientRect();
        var gone = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
        for (k = 0; k < KEYS.length; k++) out[KEYS[k]] = base[KEYS[k]];
        out.s += gone * 0.5; out.sphere = 1 - gone * 0.9; out.a *= 1 - gone * 0.5;
      } else {
        var mid = window.innerHeight / 2, prev = null, next = null, pd = 0, nd = 0;
        for (var i = 0; i < anchors.length; i++) {
          var b = anchors[i].getBoundingClientRect(), d = b.top + b.height / 2 - mid;
          // a tall section holds its pose while the viewport centre is inside it
          var hold = Math.max(0, b.height / 2 - window.innerHeight * 0.3);
          var dd = d > hold ? d - hold : (d < -hold ? d + hold : 0);
          if (dd <= 0) { prev = anchors[i]; pd = dd; } else if (!next) { next = anchors[i]; nd = dd; }
        }
        var a = SCENES[(prev || next).getAttribute('data-scene')] || SCENES.hero;
        var c = SCENES[(next || prev).getAttribute('data-scene')] || a;
        var t = prev && next ? -pd / (nd - pd) : 0;
        t = t * t * (3 - 2 * t);
        for (k = 0; k < KEYS.length; k++) out[KEYS[k]] = a[KEYS[k]] + (c[KEYS[k]] - a[KEYS[k]]) * t;
      }
      if (portrait) { // phones: smaller and centred
        out.s *= Math.min(1, (W / H) * (out.sphere > 0.5 ? 1.5 : 1.08));
        out.x *= 0.3;
        if (out.sphere < 0.5) out.a *= 0.8;
      }
      return out;
    }

    /* ----- pointer ----- */
    var mouse = { x: 0, y: 0, tx: 0, ty: 0, active: false };
    var drag = { on: false, down: false, x: 0, y: 0, vx: 0, vy: 0, lx: 0, ly: 0, moved: 0 };
    var pulse = { x: 9, y: 9, age: 1 };
    var interactive = function (t) { return t.closest && t.closest('a, button, input, select, textarea, label, summary, .pstep, .hwork__viewport'); };
    var toNdc = function (e) { var r = canvas.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1), r]; };
    window.addEventListener('pointermove', function (e) {
      var n = toNdc(e);
      mouse.active = e.clientY > n[2].top - 60 && e.clientY < n[2].bottom + 60;
      if (mouse.active) { mouse.tx = n[0]; mouse.ty = n[1]; }
      if (!drag.down) return;
      var dx = e.clientX - drag.lx, dy = e.clientY - drag.ly;
      drag.lx = e.clientX; drag.ly = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
      if (drag.on) { drag.vx = dx * 0.006; drag.vy = dy * 0.006; drag.x += drag.vx; drag.y += drag.vy; }
    }, { passive: true });
    window.addEventListener('pointerdown', function (e) {
      if (interactive(e.target)) return;
      var n = toNdc(e);
      if (e.clientY < n[2].top || e.clientY > n[2].bottom) return;
      drag.moved = 0; drag.lx = e.clientX; drag.ly = e.clientY; drag.down = true;
      if (e.pointerType === 'mouse' && host.contains(e.target)) { drag.on = true; host.classList.add('is-grabbing'); }
    });
    window.addEventListener('pointerup', function (e) {
      if (!drag.down) return;
      drag.down = false; drag.on = false; host.classList.remove('is-grabbing');
      if (drag.moved < 8) { var n = toNdc(e); pulse.x = n[0]; pulse.y = n[1]; pulse.age = 0; kick(); }
    });
    window.addEventListener('pointercancel', function () { drag.down = false; drag.on = false; host.classList.remove('is-grabbing'); });

    var reveal = reduce ? 1 : 0, revealOn = reduce;
    if (window.__oqReady) revealOn = true; // this file is loaded after the page, so the page may already be ready
    document.addEventListener('oryqen:ready', function () { revealOn = true; });
    setTimeout(function () { revealOn = true; }, 3500);

    var cur = null, visible = true, raf = 0, start = performance.now(), last = start;
    // the fixed scene is not drawn while an opaque pinned section (the book, the card deck) fills the screen
    var covers = fixed ? Array.prototype.slice.call(document.querySelectorAll('.hwork, .why')) : [];
    function covered() {
      for (var i = 0; i < covers.length; i++) { var r = covers[i].getBoundingClientRect(); if (r.top <= 0 && r.bottom >= window.innerHeight) return true; }
      return false;
    }
    // frame-rate watch: under 45fps for 2 seconds drops a tier (lower resolution first, then the still image)
    var slowFor = 0, live = false, dead = false, guard = !/[?&]fps=off/.test(location.search);
    function watch(dt) {
      if (!guard || reveal < 1 || dt > 0.25) { slowFor = 0; return; }
      slowFor = dt > 1 / 45 ? slowFor + dt : Math.max(0, slowFor - dt * 2);
      if (slowFor < 2) return;
      slowFor = 0;
      if (dprCap > 1) { dprCap = 1; resize(); } else { dead = true; goStill(canvas); }
    }
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); dead = true; goStill(canvas); });
    function frame(now) {
      raf = 0;
      if (dead) return;
      if (covered()) { last = now; return; } // a scroll event restarts the loop
      var raw = (now - last) / 1000, dt = Math.min(0.05, raw); last = now;
      watch(raw);
      if (!live && reveal > 0.45) { live = true; root.classList.add('gl-live'); } // the poster fades out as the scene arrives
      var t = (now - start) / 1000, k, tg = target();
      if (!cur) cur = tg;
      var ease = reduce ? 1 : Math.min(1, dt * 4.5);
      for (k = 0; k < KEYS.length; k++) cur[KEYS[k]] += (tg[KEYS[k]] - cur[KEYS[k]]) * ease;
      mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 4);
      mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 4);
      if (!drag.on) { drag.x += drag.vx; drag.y += drag.vy; drag.vx *= 0.94; drag.vy *= 0.94; drag.x *= 0.985; drag.y *= 0.985; }
      drag.y = Math.max(-1.3, Math.min(1.3, drag.y));
      if (revealOn && reveal < 1) reveal = Math.min(1, reveal + dt * 0.5);
      if (pulse.age < 1) pulse.age = Math.min(1, pulse.age + dt * 0.8);

      gl.uniform1f(U.uTime, reduce ? 0 : t);
      gl.uniform1f(U.uScale, cur.s);
      gl.uniform1f(U.uDepth, cur.depth);
      gl.uniform1f(U.uCam, cur.cam);
      gl.uniform1f(U.uHelix, cur.helix);
      gl.uniform1f(U.uAlpha, cur.a);
      gl.uniform1f(U.uSphere, cur.sphere);
      gl.uniform1f(U.uReveal, reveal);
      gl.uniform1f(U.uScroll, (window.scrollY || 0) * 0.0012);
      gl.uniform2f(U.uPos, cur.x, cur.y);
      gl.uniform2f(U.uTilt, cur.tx - mouse.y * 0.28 + drag.y, cur.ty + mouse.x * 0.38 + drag.x);
      gl.uniform2f(U.uMouse, mouse.active ? mouse.x : 9, mouse.active ? mouse.y : 9);
      gl.uniform3f(U.uPulse, pulse.x, pulse.y, pulse.age);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, geo.n);
      if (visible && !reduce && !document.hidden) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }

    resize();
    window.addEventListener('resize', function () { resize(); kick(); });
    window.addEventListener('scroll', function () { if (reduce || !raf) kick(); }, { passive: true });
    document.addEventListener('visibilitychange', kick);
    if (!fixed && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) kick(); }).observe(canvas);
    }
    kick();
  }

  function boot() { Array.prototype.forEach.call(document.querySelectorAll('canvas.gl'), init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
