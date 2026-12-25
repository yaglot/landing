/* Weather (founder decisions, 25 December 2026).
   Each page starts with sunshine, rain or snow at random. A plain icon
   to the left of 'Join the waitlist' changes it: sunshine, rain, snow,
   off, then round again. Snow settles on the tops of cards and boxes.
   Nothing is saved in the browser. The weather is decoration only:
   hidden from screen readers and never catches a click or tap. With
   reduced motion there is no weather and no icon.
   Icons: Yaglot icon set, redrawn from Lucide (lucide.dev).
   Lucide licence: ISC, Copyright (c) 2026 Lucide Icons and Contributors. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;

  var MODES = ['sun', 'rain', 'snow', 'off'];
  var NAMES = { sun: 'Sunshine', rain: 'Rain', snow: 'Snow', off: 'Off' };
  var SUN = '<circle cx="12" cy="12" r="4.4"/><path d="M12.00 4.60L12.00 2.40"/><path d="M17.23 6.77L18.79 5.21"/><path d="M19.40 12.00L21.60 12.00"/><path d="M17.23 17.23L18.79 18.79"/><path d="M12.00 19.40L12.00 21.60"/><path d="M6.77 17.23L5.21 18.79"/><path d="M4.60 12.00L2.40 12.00"/><path d="M6.77 6.77L5.21 5.21"/>';
  var ICONS = {
    sun: SUN,
    rain: '<path d="M7 15.5h10.2a3.8 3.8 0 0 0 .4-7.58A5.8 5.8 0 0 0 6.5 7.3 4.1 4.1 0 0 0 7 15.5z"/><path d="M8.6 18.6l-.9 2.4"/><path d="M12.6 18.6l-.9 2.4"/><path d="M16.6 18.6l-.9 2.4"/>',
    snow: '<path d="M12.00 2.50L12.00 21.50"/><path d="M20.23 7.25L3.77 16.75"/><path d="M20.23 16.75L3.77 7.25"/><path d="M9.70 3.30L12.00 5.60L14.30 3.30"/><path d="M16.48 4.27L17.54 7.20L20.62 7.67"/><path d="M20.62 16.33L17.54 16.80L16.48 19.73"/><path d="M14.30 20.70L12.00 18.40L9.70 20.70"/><path d="M7.52 19.73L6.46 16.80L3.38 16.33"/><path d="M3.38 7.67L6.46 7.20L7.52 4.27"/>',
    off: SUN
  };
  /* Things snow settles on: cards, boxes and fields with an ink border */
  var LEDGES = '.char-card, .feature-card, .postcard, .post-card, .faq, .contact-form, .uc-art, .uc-notify, .legal .values li, .waitlist-inline input, main .btn-notify';

  var css =
    '.weather-actions{display:flex;align-items:center;gap:8px;min-width:0}' +
    '.weather-btn{flex:0 1 auto;width:44px;min-width:24px;height:52px;padding:0;margin:0 0 5px;border:0;border-radius:10px;background:transparent;' +
    'color:#3a2f2a;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:color .2s,opacity .2s;-webkit-tap-highlight-color:transparent}' +
    '.weather-btn:hover{color:#5f7146}' +
    '.weather-btn:active{color:#45532f}' +
    '.weather-btn[data-mode="off"] svg{opacity:.4}' +
    '.weather-btn:focus-visible{outline:3px solid #833f26;outline-offset:0}' +
    '.weather-btn svg{width:26px;height:26px;display:block;flex:none}' +
    '.weather-actions .btn{flex-shrink:0;margin-left:0}' +
    '@media (max-width:768px){.weather-btn{height:48px}.weather-btn svg{width:24px;height:24px}' +
    '.weather-actions{gap:0}.weather-actions .btn{padding-left:8px;padding-right:8px}}' +
    '@media (min-width:360px) and (max-width:768px){header nav{gap:2px}}' +
    '@media (min-width:360px) and (max-width:374px){.weather-actions .btn{padding-left:4px;padding-right:4px}}' +
    '@media (max-width:359px){.weather-actions .btn{padding-left:16px;padding-right:16px}}';

  var canvas, ctx, btn, parts = [], w = 0, h = 0, dpr = 1, last = 0, raf = 0;
  var ledges = [], beams = null, sprites = [];
  var mode = MODES[Math.floor(Math.random() * 3)];

  function rnd(a, b) { return a + Math.random() * (b - a); }

  /* Snowflake drawn like the icon: six arms, each with a small V near the tip */
  function flakeSprite(R) {
    var pad = 3, s = Math.ceil((R + pad) * 2), c = document.createElement('canvas');
    c.width = s * dpr; c.height = s * dpr;
    var g = c.getContext('2d');
    g.scale(dpr, dpr); g.translate(s / 2, s / 2); g.lineCap = 'round'; g.lineJoin = 'round';
    function arms() {
      g.beginPath();
      for (var k = 0; k < 6; k++) {
        var a = k * Math.PI / 3, ca = Math.cos(a), sa = Math.sin(a);
        g.moveTo(0, 0); g.lineTo(ca * R, sa * R);
        var bx = ca * R * 0.58, by = sa * R * 0.58, b = R * 0.3;
        g.moveTo(bx + Math.cos(a + 0.8) * b, by + Math.sin(a + 0.8) * b); g.lineTo(bx, by);
        g.lineTo(bx + Math.cos(a - 0.8) * b, by + Math.sin(a - 0.8) * b);
      }
    }
    arms(); g.strokeStyle = 'rgba(112,138,178,0.7)'; g.lineWidth = R > 6 ? 2.8 : 2.4; g.stroke();
    arms(); g.strokeStyle = 'rgba(255,255,255,0.97)'; g.lineWidth = R > 6 ? 1.3 : 1.1; g.stroke();
    return { c: c, s: s };
  }

  /* Soft sunbeams, blurred once per screen size, then gently swayed */
  function makeBeams() {
    var c = document.createElement('canvas'), g;
    var L = Math.hypot(w, h) * 1.15;
    c.width = Math.ceil(w / 2); c.height = Math.ceil(h / 2);
    g = c.getContext('2d');
    g.scale(0.5, 0.5);
    if ('filter' in g) g.filter = 'blur(' + Math.round(Math.max(w, h) / 60) + 'px)';
    var sx = w * 0.92, sy = -h * 0.08;
    var spread = [[0.34, 0.05, 0.10], [0.52, 0.035, 0.08], [0.68, 0.07, 0.11], [0.86, 0.03, 0.07], [1.02, 0.05, 0.09]];
    for (var i = 0; i < spread.length; i++) {
      var ang = Math.PI / 2 + spread[i][0], half = spread[i][1];
      var gr = g.createRadialGradient(sx, sy, 0, sx, sy, L);
      gr.addColorStop(0, 'rgba(255,232,178,' + spread[i][2] * 1.6 + ')');
      gr.addColorStop(0.45, 'rgba(255,228,170,' + spread[i][2] + ')');
      gr.addColorStop(1, 'rgba(255,228,170,0)');
      g.beginPath(); g.moveTo(sx, sy);
      g.lineTo(sx + Math.cos(ang - half) * L, sy + Math.sin(ang - half) * L);
      g.lineTo(sx + Math.cos(ang + half) * L, sy + Math.sin(ang + half) * L);
      g.closePath(); g.fillStyle = gr; g.fill();
    }
    return c;
  }

  function make(top) {
    if (mode === 'snow') {
      var drawn = Math.random() < 0.55;
      return {
        x: rnd(0, w), y: top ? -14 : rnd(0, h), drawn: drawn, k: drawn ? Math.floor(Math.random() * sprites.length) : 0,
        r: rnd(2, 3.8), vy: drawn ? rnd(22, 42) : rnd(18, 34), sway: rnd(8, 24), phase: rnd(0, 6.3), sp: rnd(0.4, 1),
        spin: rnd(0, 6.3), spinV: rnd(-0.5, 0.5), px: 0, py: 0
      };
    }
    if (mode === 'rain') return { x: rnd(-40, w + 40), y: top ? rnd(-60, -10) : rnd(0, h), len: rnd(10, 20), vy: rnd(420, 600) };
    return { x: rnd(0, w), y: rnd(0, h), r: rnd(1, 2.2), vx: rnd(-6, 6), vy: rnd(-5, 3), tw: rnd(0, 6.3), twV: rnd(0.6, 1.6) };
  }

  function density() {
    var base = w < 600 ? 11700 : 21000;
    if (mode === 'rain') base *= 0.8;
    if (mode === 'sun') base *= 2.4;
    return Math.round(w * h / base);
  }

  /* Each ledge keeps a row of snow depths, one every 3px along its top edge */
  function findLedges() {
    ledges = [];
    var els = document.querySelectorAll(LEDGES);
    for (var i = 0; i < els.length; i++) ledges.push({ el: els[i], depth: null, cx: 0, cy: 0 });
  }

  function ledgeGeom(L) {
    var el = L.el, bw = el.offsetWidth, bh = el.offsetHeight;
    if (!bw || !bh) return null;
    var r = el.getBoundingClientRect();
    var cs = getComputedStyle(el), ang = 0;
    if (cs.rotate && cs.rotate !== 'none') ang += parseFloat(cs.rotate) * Math.PI / 180;
    if (cs.transform && cs.transform !== 'none') {
      var m = cs.transform.match(/matrix\(([^,]+),([^,]+)/);
      if (m) ang += Math.atan2(parseFloat(m[2]), parseFloat(m[1]));
    }
    var n = Math.max(4, Math.round(bw / 3));
    if (!L.depth || L.depth.length !== n) {
      /* Start with a light dusting, so the snow shows straight away, then let it build */
      L.depth = new Float32Array(n);
      var ph = rnd(0, 6.3), amp = rnd(0.35, 0.5);
      for (var q = 1; q < n - 1; q++) L.depth[q] = capAt(q, n) * amp * (0.8 + 0.2 * Math.sin(q / 5 + ph) + 0.08 * Math.sin(q / 1.7 + ph * 2));
    }
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var still = Math.abs(cx - L.cx) < 2 && Math.abs(cy - L.cy) < 2;
    L.cx = cx; L.cy = cy;
    return { cx: cx, cy: cy, w: bw, h: bh, a: ang, still: still, on: r.bottom > -20 && r.top < h + 20 };
  }

  function capAt(i, n) {
    /* Thickest in the middle, thinning to nothing before the rounded corners */
    var edge = Math.min(i, n - 1 - i) * 3;
    var ramp = Math.max(0, Math.min(1, (edge - 12) / 26));
    return (w < 600 ? 7 : 9) * ramp * (3 - 2 * ramp) * (0.85 + 0.15 * Math.sin(Math.PI * i / (n - 1)));
  }

  function grow(L, dt) {
    var d = L.depth, n = d.length;
    for (var i = 1; i < n - 1; i++) d[i] = Math.min(capAt(i, n), d[i] + 0.05 * dt * capAt(i, n));
  }

  function settle(L, G, lx) {
    var d = L.depth, n = d.length, i = Math.round((lx + G.w / 2) / G.w * (n - 1));
    for (var j = -4; j <= 4; j++) {
      var k = i + j;
      if (k < 1 || k >= n - 1) continue;
      d[k] = Math.min(capAt(k, n), d[k] + 1.5 * (1 - Math.abs(j) / 5));
    }
  }

  function drawLedge(L, G) {
    var d = L.depth, n = d.length, step = G.w / (n - 1), any = false;
    for (var i = 0; i < n; i++) if (d[i] > 0.3) { any = true; break; }
    if (!any) return;
    ctx.save();
    ctx.translate(G.cx, G.cy); ctx.rotate(G.a);
    var top = -G.h / 2 + 1;
    var a = 4, b = n - 5, x0 = -G.w / 2 + a * step, x1 = -G.w / 2 + b * step;
    ctx.beginPath(); ctx.moveTo(x0, top);
    for (var k = a; k < b; k++) {
      var x = -G.w / 2 + k * step, xn = x + step / 2;
      ctx.quadraticCurveTo(x, top - d[k], xn, top - (d[k] + d[k + 1]) / 2);
    }
    ctx.lineTo(x1, top);
    ctx.shadowColor = 'rgba(96,120,160,0.4)'; ctx.shadowBlur = 3; ctx.shadowOffsetY = -1;
    ctx.strokeStyle = 'rgba(140,165,200,0.6)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.shadowColor = 'transparent';
    ctx.lineTo(x1, top + 1); ctx.lineTo(x0, top + 1); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.restore();
  }

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (mode === 'snow') sprites = [flakeSprite(5), flakeSprite(6.5), flakeSprite(8.5), flakeSprite(11)];
    beams = mode === 'sun' ? makeBeams() : null;
    var n = mode === 'off' ? 0 : density();
    while (parts.length < n) parts.push(make(false));
    parts.length = n;
  }

  function snowFrame(dt) {
    var geo = [];
    for (var i = 0; i < ledges.length; i++) geo.push(ledgeGeom(ledges[i]));
    for (var p = 0; p < parts.length; p++) {
      var f = parts[p];
      var ox = f.x + Math.sin(f.phase) * f.sway, oy = f.y;
      f.y += f.vy * dt; f.phase += f.sp * dt; f.spin += f.spinV * dt;
      var x = f.x + Math.sin(f.phase) * f.sway, y = f.y;
      if (y > h + 14) { parts[p] = make(true); continue; }
      var landed = false;
      for (var j = 0; j < geo.length && !landed; j++) {
        var G = geo[j];
        if (!G || !G.on || !G.still) continue;
        var ca = Math.cos(-G.a), sa = Math.sin(-G.a);
        var ly0 = (ox - G.cx) * sa + (oy - G.cy) * ca, ly1 = (x - G.cx) * sa + (y - G.cy) * ca;
        var lx = (x - G.cx) * ca - (y - G.cy) * sa;
        var edge = -G.h / 2 - ledges[j].depth[Math.max(0, Math.min(ledges[j].depth.length - 1, Math.round((lx + G.w / 2) / G.w * (ledges[j].depth.length - 1))))];
        if (ly0 < edge && ly1 >= edge && Math.abs(lx) < G.w / 2 - 14 && Math.random() < 0.85) {
          settle(ledges[j], G, lx); landed = true;
        }
      }
      if (landed) { parts[p] = make(true); continue; }
      if (f.drawn) {
        var S = sprites[f.k];
        ctx.save(); ctx.translate(x, y); ctx.rotate(f.spin);
        ctx.drawImage(S.c, -S.s / 2, -S.s / 2, S.s, S.s); ctx.restore();
      } else {
        ctx.beginPath(); ctx.arc(x, y, f.r + 0.8, 0, 6.2832); ctx.fillStyle = 'rgba(120,146,184,0.35)'; ctx.fill();
        ctx.beginPath(); ctx.arc(x, y, f.r, 0, 6.2832); ctx.fillStyle = '#ffffff'; ctx.fill();
      }
    }
    for (var q = 0; q < geo.length; q++) if (geo[q] && geo[q].on) { grow(ledges[q], dt); drawLedge(ledges[q], geo[q]); }
  }

  function rainFrame(dt) {
    ctx.strokeStyle = 'rgba(96,128,172,0.5)'; ctx.lineWidth = 1.3; ctx.lineCap = 'round';
    ctx.beginPath();
    for (var i = 0; i < parts.length; i++) {
      var f = parts[i];
      f.y += f.vy * dt; f.x -= f.vy * 0.12 * dt;
      if (f.y - f.len > h) { parts[i] = make(true); continue; }
      ctx.moveTo(f.x, f.y); ctx.lineTo(f.x + f.len * 0.12, f.y - f.len);
    }
    ctx.stroke();
  }

  function sunFrame(dt, t) {
    /* Warm light from the top-right corner that slowly breathes */
    var breathe = 0.85 + 0.15 * Math.sin(t / 3200);
    var sx = w * 0.92, sy = -h * 0.08, R = Math.max(w, h) * 0.9;
    var g = ctx.createRadialGradient(sx, sy, 0, sx, sy, R);
    g.addColorStop(0, 'rgba(255,230,170,' + 0.32 * breathe + ')');
    g.addColorStop(0.18, 'rgba(255,222,150,' + 0.22 * breathe + ')');
    g.addColorStop(0.55, 'rgba(255,220,150,' + 0.11 * breathe + ')');
    g.addColorStop(1, 'rgba(255,224,170,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    if (beams) {
      ctx.save();
      ctx.globalAlpha = 0.8 + 0.2 * Math.sin(t / 4100);
      ctx.drawImage(beams, 0, 0, w, h);
      ctx.translate(sx, sy); ctx.rotate(Math.sin(t / 9000) * 0.025); ctx.translate(-sx, -sy);
      ctx.drawImage(beams, 0, 0, w, h);
      ctx.restore();
    }
    /* Specks of dust drifting in the light */
    for (var i = 0; i < parts.length; i++) {
      var f = parts[i];
      f.vx += rnd(-4, 4) * dt; f.vy += rnd(-4, 4) * dt;
      f.vx = Math.max(-8, Math.min(8, f.vx)); f.vy = Math.max(-7, Math.min(5, f.vy));
      f.x += f.vx * dt; f.y += f.vy * dt; f.tw += f.twV * dt;
      if (f.x < -10) f.x = w + 10; else if (f.x > w + 10) f.x = -10;
      if (f.y < -10) f.y = h + 10; else if (f.y > h + 10) f.y = -10;
      var near = 1 - Math.min(1, Math.hypot(f.x - sx, f.y - sy) / (R * 0.9));
      var a = (0.3 + 0.6 * near) * (0.55 + 0.45 * Math.sin(f.tw));
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832);
      ctx.fillStyle = 'rgba(236,184,96,' + a + ')'; ctx.fill();
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 2.6, 0, 6.2832);
      ctx.fillStyle = 'rgba(246,206,130,' + a * 0.3 + ')'; ctx.fill();
    }
  }

  function frame(t) {
    raf = 0;
    ctx.clearRect(0, 0, w, h);
    if (mode === 'off') return;
    var dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
    last = t;
    if (mode === 'snow') snowFrame(dt); else if (mode === 'rain') rainFrame(dt); else sunFrame(dt, t);
    raf = requestAnimationFrame(frame);
  }

  function label() {
    var next = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
    btn.setAttribute('aria-label', 'Weather: ' + NAMES[mode] + '. Change to ' + NAMES[next].toLowerCase());
    btn.title = 'Weather: ' + NAMES[mode];
    btn.setAttribute('data-mode', mode);
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[mode] + '</svg>';
  }

  function setMode(m) {
    mode = m;
    parts = [];
    last = 0;
    for (var i = 0; i < ledges.length; i++) ledges[i].depth = null;
    size();
    label();
    if (!raf) raf = requestAnimationFrame(frame);
  }

  function stopAll() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
  }

  function start() {
    var nav = document.querySelector('header nav');
    var cta = nav && nav.querySelector('.btn-primary');
    if (!cta) return;
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    canvas = document.createElement('canvas');
    canvas.className = 'weather';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';
    ctx = canvas.getContext('2d');
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'weather-btn';
    btn.addEventListener('click', function () {
      setMode(MODES[(MODES.indexOf(mode) + 1) % MODES.length]);
    });
    var wrap = document.createElement('div');
    wrap.className = 'weather-actions';
    cta.parentNode.insertBefore(wrap, cta);
    wrap.appendChild(btn);
    wrap.appendChild(cta);
    document.body.appendChild(canvas);
    findLedges();
    window.addEventListener('resize', size);
    setMode(mode);
  }

  if (reduce.addEventListener) reduce.addEventListener('change', function (e) { if (e.matches) stopAll(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
