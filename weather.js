/* Weather switch (founder decision, 25 December 2026).
   Each page starts with snow, sun or rain at random. The round button in
   the bottom-left corner changes it: snow, sun, rain, off, then round
   again. Nothing is saved in the browser. The weather is decoration only:
   hidden from screen readers and never catches a click or tap. With
   reduced motion there is no weather and no button.
   Icons: Yaglot icon set, redrawn from Lucide (lucide.dev).
   Lucide licence: ISC, Copyright (c) 2026 Lucide Icons and Contributors. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;

  var MODES = ['snow', 'sun', 'rain', 'off'];
  var NAMES = { snow: 'Snow', sun: 'Sunshine', rain: 'Rain', off: 'Off' };
  var ICONS = {
    snow: '<path d="M12.00 2.50L12.00 21.50"/><path d="M20.23 7.25L3.77 16.75"/><path d="M20.23 16.75L3.77 7.25"/><path d="M9.70 3.30L12.00 5.60L14.30 3.30"/><path d="M16.48 4.27L17.54 7.20L20.62 7.67"/><path d="M20.62 16.33L17.54 16.80L16.48 19.73"/><path d="M14.30 20.70L12.00 18.40L9.70 20.70"/><path d="M7.52 19.73L6.46 16.80L3.38 16.33"/><path d="M3.38 7.67L6.46 7.20L7.52 4.27"/>',
    sun: '<circle cx="12" cy="12" r="4.4"/><path d="M12.00 4.60L12.00 2.40"/><path d="M17.23 6.77L18.79 5.21"/><path d="M19.40 12.00L21.60 12.00"/><path d="M17.23 17.23L18.79 18.79"/><path d="M12.00 19.40L12.00 21.60"/><path d="M6.77 17.23L5.21 18.79"/><path d="M4.60 12.00L2.40 12.00"/><path d="M6.77 6.77L5.21 5.21"/>',
    rain: '<path d="M7 15.5h10.2a3.8 3.8 0 0 0 .4-7.58A5.8 5.8 0 0 0 6.5 7.3 4.1 4.1 0 0 0 7 15.5z"/><path d="M8.6 18.6l-.9 2.4"/><path d="M12.6 18.6l-.9 2.4"/><path d="M16.6 18.6l-.9 2.4"/>',
    off: '<rect x="5.5" y="4" width="4.5" height="16" rx="1.8"/><rect x="14" y="4" width="4.5" height="16" rx="1.8"/>'
  };

  var css = '.weather-btn{position:fixed;left:16px;bottom:16px;z-index:60;width:44px;height:44px;padding:0;border-radius:50%;' +
    'background:#5f7146;color:#f7f0e3;border:2px solid #3a2f2a;box-shadow:0 3px 0 #3a2f2a;display:flex;align-items:center;' +
    'justify-content:center;cursor:pointer;transition:background-color .2s,transform .15s,box-shadow .15s;-webkit-tap-highlight-color:transparent}' +
    '.weather-btn:hover{background:#45532f}' +
    '.weather-btn:active{transform:translateY(2px);box-shadow:0 1px 0 #3a2f2a;background:#45532f}' +
    '.weather-btn:focus-visible{outline:3px solid #833f26;outline-offset:3px;box-shadow:0 3px 0 #3a2f2a,0 0 0 9px #f7f0e3}' +
    '.weather-btn svg{width:24px;height:24px;display:block}' +
    '@media (min-width:1024px){.weather-btn{left:24px;bottom:24px}}';

  var canvas, ctx, btn, parts = [], w = 0, h = 0, dpr = 1, last = 0, raf = 0, t0 = 0;
  var mode = MODES[Math.floor(Math.random() * 3)];

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function make(top) {
    if (mode === 'snow') return {
      x: rnd(0, w), y: top ? -10 : rnd(0, h), r: rnd(2, 5), vy: rnd(18, 40),
      sway: rnd(8, 22), phase: rnd(0, 6.3), sp: rnd(0.4, 1), star: Math.random() < 0.18,
      spin: rnd(0, 3.1), spinV: rnd(-0.3, 0.3)
    };
    if (mode === 'rain') return {
      x: rnd(-40, w + 40), y: top ? rnd(-60, -10) : rnd(0, h), len: rnd(10, 20), vy: rnd(420, 600)
    };
    return {
      x: rnd(0, w), y: top ? h + 10 : rnd(0, h), r: rnd(1.5, 3.5), vy: -rnd(10, 24),
      sway: rnd(6, 16), phase: rnd(0, 6.3), sp: rnd(0.3, 0.8), tw: rnd(0, 6.3), twV: rnd(1, 2.4),
      star: Math.random() < 0.35
    };
  }

  function density() {
    var base = w < 600 ? 11700 : 21000;
    if (mode === 'rain') base *= 0.8;
    if (mode === 'sun') base *= 1.6;
    return Math.round(w * h / base);
  }

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = mode === 'off' ? 0 : density();
    while (parts.length < n) parts.push(make(false));
    parts.length = n;
  }

  function drawSnow(f, dt) {
    f.y += f.vy * dt; f.phase += f.sp * dt;
    if (f.y - f.r > h) return make(true);
    var x = f.x + Math.sin(f.phase) * f.sway;
    if (f.star) {
      f.spin += f.spinV * dt;
      var R = f.r + 2.5;
      ctx.save(); ctx.translate(x, f.y); ctx.rotate(f.spin);
      ctx.strokeStyle = 'rgba(122,150,190,0.75)'; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
      ctx.beginPath();
      for (var k = 0; k < 3; k++) {
        var a = k * Math.PI / 3;
        ctx.moveTo(-Math.cos(a) * R, -Math.sin(a) * R); ctx.lineTo(Math.cos(a) * R, Math.sin(a) * R);
      }
      ctx.stroke(); ctx.restore();
    } else {
      var g = ctx.createRadialGradient(x, f.y, 0, x, f.y, f.r * 1.6);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.55, 'rgba(236,244,252,0.95)');
      g.addColorStop(1, 'rgba(160,185,215,0)');
      ctx.beginPath(); ctx.arc(x, f.y, f.r * 1.6, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
    }
    return f;
  }

  function drawRain(f, dt) {
    f.y += f.vy * dt; f.x -= f.vy * 0.12 * dt;
    if (f.y - f.len > h) return make(true);
    ctx.beginPath();
    ctx.moveTo(f.x, f.y);
    ctx.lineTo(f.x + f.len * 0.12, f.y - f.len);
    ctx.strokeStyle = 'rgba(96,128,172,0.5)'; ctx.lineWidth = 1.3; ctx.lineCap = 'round';
    ctx.stroke();
    return f;
  }

  function drawSun(f, dt) {
    f.y += f.vy * dt; f.phase += f.sp * dt; f.tw += f.twV * dt;
    if (f.y + 10 < 0) return make(true);
    var x = f.x + Math.sin(f.phase) * f.sway;
    var a = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(f.tw));
    if (f.star) {
      var R = f.r + 2.5;
      ctx.beginPath();
      ctx.moveTo(x, f.y - R); ctx.lineTo(x, f.y + R);
      ctx.moveTo(x - R, f.y); ctx.lineTo(x + R, f.y);
      ctx.strokeStyle = 'rgba(214,150,58,' + a + ')'; ctx.lineWidth = 1.3; ctx.lineCap = 'round';
      ctx.stroke();
    } else {
      var g = ctx.createRadialGradient(x, f.y, 0, x, f.y, f.r * 2);
      g.addColorStop(0, 'rgba(255,236,180,' + a + ')');
      g.addColorStop(0.5, 'rgba(240,196,110,' + (a * 0.7) + ')');
      g.addColorStop(1, 'rgba(240,196,110,0)');
      ctx.beginPath(); ctx.arc(x, f.y, f.r * 2, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
    }
    return f;
  }

  function sunGlow(t) {
    var pulse = 0.85 + 0.15 * Math.sin(t / 2600);
    var cx = w + 40, cy = -40, R = Math.max(w, h) * 0.75;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(t / 60000);
    for (var i = 0; i < 7; i++) {
      var ang = Math.PI / 2 + 0.12 + i * 0.16;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(ang - 0.035) * R, Math.sin(ang - 0.035) * R);
      ctx.lineTo(Math.cos(ang + 0.035) * R, Math.sin(ang + 0.035) * R);
      ctx.closePath();
      var g = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
      g.addColorStop(0, 'rgba(255,214,130,' + (0.16 * pulse) + ')');
      g.addColorStop(1, 'rgba(255,214,130,0)');
      ctx.fillStyle = g; ctx.fill();
    }
    ctx.restore();
  }

  function frame(t) {
    raf = 0;
    if (mode === 'off') { ctx.clearRect(0, 0, w, h); return; }
    var dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
    last = t;
    ctx.clearRect(0, 0, w, h);
    if (mode === 'sun') sunGlow(t);
    var draw = mode === 'snow' ? drawSnow : mode === 'rain' ? drawRain : drawSun;
    for (var i = 0; i < parts.length; i++) parts[i] = draw(parts[i], dt);
    raf = requestAnimationFrame(frame);
  }

  function label() {
    var next = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
    btn.setAttribute('aria-label', 'Weather: ' + NAMES[mode] + '. Change to ' + NAMES[next].toLowerCase());
    btn.title = 'Weather: ' + NAMES[mode];
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[mode] + '</svg>';
  }

  function setMode(m) {
    mode = m;
    parts = [];
    last = 0;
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
    document.body.appendChild(canvas);
    document.body.appendChild(btn);
    window.addEventListener('resize', size);
    setMode(mode);
  }

  if (reduce.addEventListener) reduce.addEventListener('change', function (e) { if (e.matches) stopAll(); });
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
