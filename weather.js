/* Weather (founder decisions, 25 December 2026).
   Three choices: snow, rain and sunshine. Sunshine is the site as it is,
   with nothing falling, because the page is already sunny. Each page
   starts with one of the three at random. A small grey icon at the right
   end of the top banner changes it: snow, rain, sunshine, then round
   again. Snow settles on the tops of cards and boxes. Nothing is saved
   in the browser. The weather is decoration only: hidden from screen
   readers and never catches a click or tap. With reduced motion there is
   no weather and no icon.
   Icons: Yaglot icon set, redrawn from Lucide (lucide.dev).
   Lucide licence: ISC, Copyright (c) 2026 Lucide Icons and Contributors. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;

  var MODES = ['snow', 'rain', 'sun'];
  var NAMES = { snow: 'Snow', rain: 'Rain', sun: 'Sunshine' };
  var ICONS = {
    snow: '<path d="M12.00 2.50L12.00 21.50"/><path d="M20.23 7.25L3.77 16.75"/><path d="M20.23 16.75L3.77 7.25"/><path d="M9.70 3.30L12.00 5.60L14.30 3.30"/><path d="M16.48 4.27L17.54 7.20L20.62 7.67"/><path d="M20.62 16.33L17.54 16.80L16.48 19.73"/><path d="M14.30 20.70L12.00 18.40L9.70 20.70"/><path d="M7.52 19.73L6.46 16.80L3.38 16.33"/><path d="M3.38 7.67L6.46 7.20L7.52 4.27"/>',
    rain: '<path d="M7 15.5h10.2a3.8 3.8 0 0 0 .4-7.58A5.8 5.8 0 0 0 6.5 7.3 4.1 4.1 0 0 0 7 15.5z"/><path d="M8.6 18.6l-.9 2.4"/><path d="M12.6 18.6l-.9 2.4"/><path d="M16.6 18.6l-.9 2.4"/>',
    sun: '<circle cx="12" cy="12" r="4.4"/><path d="M12.00 4.60L12.00 2.40"/><path d="M17.23 6.77L18.79 5.21"/><path d="M19.40 12.00L21.60 12.00"/><path d="M17.23 17.23L18.79 18.79"/><path d="M12.00 19.40L12.00 21.60"/><path d="M6.77 17.23L5.21 18.79"/><path d="M4.60 12.00L2.40 12.00"/><path d="M6.77 6.77L5.21 5.21"/>'
  };
  /* Things snow settles on: cards, boxes and fields with an ink border */
  var LEDGES = '.char-card, .feature-card, .postcard, .post-card, .faq, .contact-form, .uc-art, .uc-notify, .legal .values li, .waitlist-inline input, main .btn-notify';

  /* The icon sits at the right end of the banner, in the banner's grey */
  var css =
    '.weather-btn{position:absolute;top:0;bottom:0;right:16px;width:44px;padding:0;margin:0;border:0;background:transparent;' +
    'color:#57534e;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:color .2s;-webkit-tap-highlight-color:transparent}' +
    '.weather-btn::before{content:"";position:absolute;left:50%;top:50%;width:32px;height:32px;margin:-16px 0 0 -16px;border-radius:8px;background:transparent;transition:background-color .2s}' +
    '.weather-btn svg{position:relative}' +
    '.weather-btn:hover,.weather-btn:active{color:#3a2f2a}' +
    '.weather-btn:hover::before{background:rgba(87,83,78,.14)}' +
    '.weather-btn:active::before{background:rgba(87,83,78,.22)}' +
    '.weather-btn:focus-visible{outline:3px solid #833f26;outline-offset:-3px;border-radius:8px}' +
    '.weather-btn svg{width:20px;height:20px;display:block}' +
    /* The snowflake has more small parts, so it is drawn a little bigger with a thinner line to stay sharp */
    '.weather-btn[data-mode="snow"] svg{width:24px;height:24px}' +
    '.stealth-banner.has-weather{padding-left:52px;padding-right:52px}' +
    '@media (max-width:760px),(max-height:600px){.stealth-banner.has-weather{position:relative}}' +
    '@media (max-width:520px){.stealth-banner.has-weather{padding-left:40px;padding-right:40px}.weather-btn{width:40px}}' +
    '@media (max-width:374px){.stealth-banner.has-weather{padding-left:12px;padding-right:38px}.weather-btn{width:36px}}';

  var canvas, ctx, btn, banner, parts = [], w = 0, h = 0, dpr = 1, last = 0, raf = 0, ledges = [];
  var mode = MODES[Math.floor(Math.random() * 3)];

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function make(top) {
    if (mode === 'snow') return {
      x: rnd(0, w), y: top ? -10 : rnd(0, h), r: rnd(2, 5), vy: rnd(18, 40),
      sway: rnd(8, 22), phase: rnd(0, 6.3), sp: rnd(0.4, 1), star: Math.random() < 0.18,
      spin: rnd(0, 3.1), spinV: rnd(-0.3, 0.3)
    };
    return { x: rnd(-40, w + 40), y: top ? rnd(-60, -10) : rnd(0, h), len: rnd(8, 14), vy: rnd(22, 42) };
  }

  function density() {
    return Math.round(w * h / ((w < 600 ? 11700 : 21000) * (mode === 'rain' ? 0.8 : 1)));
  }

  /* Each ledge keeps a row of snow depths, one every 3px along its top edge,
     and a few lighter and darker patches so the snow looks soft, not flat */
  function findLedges() {
    ledges = [];
    var els = document.querySelectorAll(LEDGES);
    for (var i = 0; i < els.length; i++) {
      var spots = [];
      for (var k = 0; k < 16; k++) spots.push([Math.random(), Math.random(), rnd(5, 14), Math.random() < 0.55]);
      ledges.push({ el: els[i], depth: null, cx: 0, cy: 0, spots: spots });
    }
  }

  function capAt(i, n) {
    var edge = Math.min(i, n - 1 - i) * 3;
    var ramp = Math.max(0, Math.min(1, (edge + 2) / 20));
    return (w < 600 ? 10 : 13) * ramp * (3 - 2 * ramp) * (0.85 + 0.15 * Math.sin(Math.PI * i / (n - 1)));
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
      var ph = rnd(0, 6.3), amp = rnd(0.4, 0.55);
      for (var q = 0; q < n; q++) L.depth[q] = capAt(q, n) * amp * (0.8 + 0.2 * Math.sin(q / 5 + ph) + 0.08 * Math.sin(q / 1.7 + ph * 2));
    }
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var still = Math.abs(cx - L.cx) < 2 && Math.abs(cy - L.cy) < 2;
    L.cx = cx; L.cy = cy;
    return { cx: cx, cy: cy, w: bw, h: bh, a: ang, still: still, on: r.bottom > -20 && r.top < h + 20 };
  }

  function grow(L, dt) {
    var d = L.depth, n = d.length;
    for (var i = 0; i < n; i++) d[i] = Math.min(capAt(i, n), d[i] + 0.05 * dt * capAt(i, n));
  }

  function settle(L, G, lx) {
    var d = L.depth, n = d.length, i = Math.round((lx + G.w / 2) / G.w * (n - 1));
    for (var j = -4; j <= 4; j++) {
      var k = i + j;
      if (k < 0 || k >= n) continue;
      d[k] = Math.min(capAt(k, n), d[k] + 1.5 * (1 - Math.abs(j) / 5));
    }
  }

  /* A soft pale-blue layer that sits over the card's top border and
     curls a little over each corner, like fresh snow on a box */
  function drawLedge(L, G) {
    var d = L.depth, n = d.length, step = G.w / (n - 1);
    ctx.save();
    ctx.translate(G.cx, G.cy); ctx.rotate(G.a);
    var top = -G.h / 2 + 1, x0 = -G.w / 2 - 2, x1 = G.w / 2 + 2;
    ctx.beginPath();
    ctx.moveTo(x0, top + 6);
    ctx.quadraticCurveTo(x0 - 1, top - d[0], -G.w / 2 + step, top - d[1]);
    for (var k = 1; k < n - 1; k++) {
      var x = -G.w / 2 + k * step;
      ctx.quadraticCurveTo(x, top - d[k], x + step / 2, top - (d[k] + d[k + 1]) / 2);
    }
    ctx.quadraticCurveTo(x1 + 1, top - d[n - 1], x1, top + 6);
    ctx.quadraticCurveTo(0, top + 4, x0, top + 6);
    ctx.closePath();
    var gr = ctx.createLinearGradient(0, top - 14, 0, top + 6);
    gr.addColorStop(0, 'rgba(236,245,253,0.98)'); gr.addColorStop(1, 'rgba(204,225,247,0.98)');
    if ('filter' in ctx) ctx.filter = 'blur(0.6px)';
    ctx.shadowColor = 'rgba(176,206,240,0.85)'; ctx.shadowBlur = 6;
    ctx.fillStyle = gr; ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.clip();
    if ('filter' in ctx) ctx.filter = 'blur(2.5px)';
    for (var m = 0; m < L.spots.length; m++) {
      var sp = L.spots[m];
      ctx.beginPath(); ctx.ellipse(x0 + sp[0] * (x1 - x0), top - sp[1] * 9, sp[2], sp[2] * 0.55, 0, 0, 6.2832);
      ctx.fillStyle = sp[3] ? 'rgba(255,255,255,0.55)' : 'rgba(170,202,238,0.4)'; ctx.fill();
    }
    ctx.restore();
  }

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = mode === 'sun' ? 0 : density();
    while (parts.length < n) parts.push(make(false));
    parts.length = n;
    place();
  }

  /* Keep the icon's whole tap area inside the right edge of 'Join the waitlist' below it */
  function place() {
    var cta = document.querySelector('header nav .btn-primary');
    if (!cta || !btn) return;
    var br = banner.getBoundingClientRect().right;
    /* Below 360px the button sits under the logo, so the icon goes to the banner's right edge instead */
    var right = window.innerWidth < 360 ? 2 : br - cta.getBoundingClientRect().right;
    btn.style.right = Math.max(2, Math.ceil(right)) + 'px';
    snap();
  }

  /* Move the icon onto whole screen pixels so its thin lines stay sharp
     (the banner is 41px tall, which would centre it on a half pixel) */
  function snap() {
    var svg = btn && btn.querySelector('svg');
    if (!svg) return;
    svg.style.transform = '';
    var r = svg.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    var fy = (r.top * d - Math.round(r.top * d)) / d, fx = (r.left * d - Math.round(r.left * d)) / d;
    if (fx || fy) svg.style.transform = 'translate(' + (-fx) + 'px,' + (-fy) + 'px)';
  }

  function snowFrame(dt) {
    var geo = [];
    for (var i = 0; i < ledges.length; i++) geo.push(ledgeGeom(ledges[i]));
    for (var p = 0; p < parts.length; p++) {
      var f = parts[p];
      var ox = f.x + Math.sin(f.phase) * f.sway, oy = f.y;
      f.y += f.vy * dt; f.phase += f.sp * dt; f.spin += f.spinV * dt;
      var x = f.x + Math.sin(f.phase) * f.sway, y = f.y;
      if (y - f.r > h) { parts[p] = make(true); continue; }
      var landed = false;
      for (var j = 0; j < geo.length && !landed; j++) {
        var G = geo[j];
        if (!G || !G.on || !G.still) continue;
        var ca = Math.cos(-G.a), sa = Math.sin(-G.a), D = ledges[j].depth;
        var ly0 = (ox - G.cx) * sa + (oy - G.cy) * ca, ly1 = (x - G.cx) * sa + (y - G.cy) * ca;
        var lx = (x - G.cx) * ca - (y - G.cy) * sa;
        var edge = -G.h / 2 - D[Math.max(0, Math.min(D.length - 1, Math.round((lx + G.w / 2) / G.w * (D.length - 1))))];
        if (ly0 < edge && ly1 >= edge && Math.abs(lx) < G.w / 2 - 4 && Math.random() < 0.85) {
          settle(ledges[j], G, lx); landed = true;
        }
      }
      if (landed) { parts[p] = make(true); continue; }
      if (f.star) {
        /* A few small drawn snowflakes, slowly turning */
        var R = f.r + 2.5;
        ctx.save(); ctx.translate(x, y); ctx.rotate(f.spin);
        ctx.strokeStyle = 'rgba(122,150,190,0.75)'; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
        ctx.beginPath();
        for (var k = 0; k < 3; k++) {
          var a = k * Math.PI / 3;
          ctx.moveTo(-Math.cos(a) * R, -Math.sin(a) * R); ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R);
        }
        ctx.stroke(); ctx.restore();
      } else {
        /* Soft white flakes */
        var g = ctx.createRadialGradient(x, y, 0, x, y, f.r * 1.6);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.55, 'rgba(236,244,252,0.95)');
        g.addColorStop(1, 'rgba(160,185,215,0)');
        ctx.beginPath(); ctx.arc(x, y, f.r * 1.6, 0, 6.2832); ctx.fillStyle = g; ctx.fill();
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

  function frame(t) {
    raf = 0;
    ctx.clearRect(0, 0, w, h);
    if (mode === 'sun') return;
    var dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
    last = t;
    if (mode === 'snow') snowFrame(dt); else rainFrame(dt);
    raf = requestAnimationFrame(frame);
  }

  function label() {
    var next = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
    btn.setAttribute('aria-label', 'Weather: ' + NAMES[mode] + '. Change to ' + NAMES[next].toLowerCase());
    btn.title = 'Weather: ' + NAMES[mode];
    btn.setAttribute('data-mode', mode);
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (mode === 'snow' ? '1.5' : '1.75') + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[mode] + '</svg>';
    snap();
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
    if (banner) banner.classList.remove('has-weather');
  }

  function start() {
    banner = document.querySelector('.stealth-banner');
    if (!banner) return;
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
    banner.classList.add('has-weather');
    banner.appendChild(btn);
    document.body.appendChild(canvas);
    findLedges();
    window.addEventListener('resize', size);
    window.addEventListener('load', place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    if (window.ResizeObserver) new ResizeObserver(place).observe(document.querySelector('header nav') || banner);
    setMode(mode);
  }

  if (reduce.addEventListener) reduce.addEventListener('change', function (e) { if (e.matches) stopAll(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
