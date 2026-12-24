/* Falling snow for Monchito Tools and the plan checker.
   It is drawn behind the page, never over the text, and the Snow button turns it on or off.
   To remove it for good, delete this file and the <script src="...snow.js"> line in both pages. */
(function () {
  var KEY = 'monchito-snow', root = document.documentElement, picker = document.querySelector('label.theme-btn');
  if (!picker || !window.requestAnimationFrame) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)');

  var style = document.createElement('style');
  style.textContent =
    '#snow { position: fixed; inset: 0; width: 100%; height: 100%; z-index: -1; pointer-events: none; }' +
    '.snow-row { display: inline-flex; align-items: center; gap: 8px; align-self: center; margin-left: auto; }' +
    '[data-theme="budapest"] .snow-row { margin-left: 0; }' +
    '.snow-row .theme-btn { margin: 0; } .snow-row .theme-btn select { max-width: 170px; }' +
    '.snow-btn { display: inline-flex; flex: none; padding: 8px; cursor: pointer;' +
    ' color: var(--ink, var(--fg)); background: var(--card, var(--surface)); border: 1px solid var(--line); border-radius: 6px; }' +
    '.snow-btn:hover { border-color: var(--accent); }' +
    '.snow-btn[aria-pressed="true"] { border-color: var(--accent); }' +
    '.snow-btn[aria-pressed="false"] svg { opacity: .45; }' +
    '@media print { #snow { display: none; } }';
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'snow-btn'; btn.id = 'snow-btn'; btn.setAttribute('aria-label', 'Snow');
  btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M8 1v14M1.900 4.500l12.200 7M14.100 4.500l-12.200 7M6 2.200l2 1.800 2-1.800M6 13.800l2-1.800 2 1.800"/></svg>';
  var row = document.createElement('div');   // keeps the button beside the theme picker
  row.className = 'snow-row'; picker.parentNode.insertBefore(row, picker); row.appendChild(picker); row.appendChild(btn);

  var canvas = document.createElement('canvas'), g = canvas.getContext('2d');
  canvas.id = 'snow'; canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);

  var flakes = [], W = 0, H = 0, last = 0, frame = 0, on = false, color = '#fff', pixel = false;
  function flake(anywhere) {
    var d = Math.random();   // 0 = far away (small, slow, faint), 1 = close
    return { x: Math.random() * W, y: anywhere ? Math.random() * H : -8, r: 1 + d * 2, v: 18 + d * 34, a: .3 + d * .5, s: Math.random() * 6.28, w: 6 + Math.random() * 12, plus: d > .7 };
  }
  function size() {
    var k = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * k); canvas.height = Math.round(H * k);
    g.setTransform(k, 0, 0, k, 0, 0);
    var n = Math.min(140, Math.round(W * H / 11000));
    while (flakes.length < n) flakes.push(flake(true));
    flakes.length = n;
    flakes.forEach(function (f) { if (f.x > W) f.x = Math.random() * W; });
  }
  function look() {   // white snow on dark themes, blue-gray on light ones, square "stitches" on the pixel themes
    var c = (getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || [255, 255, 255]).map(Number);
    color = c[0] * .3 + c[1] * .59 + c[2] * .11 > 140 ? '#6f8ea6' : '#ffffff';
    pixel = /^(mr-robot-xmas|mr-robot|papers)$/.test(root.getAttribute('data-theme') || '');
  }
  function draw() {
    g.clearRect(0, 0, W, H); g.fillStyle = color;
    flakes.forEach(function (f) {
      var x = f.x + Math.sin(f.s) * f.w, y = f.y, u;
      g.globalAlpha = f.a;
      if (pixel) {
        x = Math.round(x); y = Math.round(y); u = f.r > 2 ? 3 : 2;
        if (f.plus) { g.fillRect(x, y - u, u, u); g.fillRect(x, y + u, u, u); g.fillRect(x - u, y, u, u); g.fillRect(x + u, y, u, u); }
        else g.fillRect(x, y, u, u);
      } else { g.beginPath(); g.arc(x, y, f.r, 0, 6.2832); g.fill(); }
    });
  }
  function tick(t) {
    frame = requestAnimationFrame(tick);
    if (t - last < 32) return;   // about 30 frames a second is enough
    var dt = Math.min((t - last) / 1000, .1); last = t;
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i]; f.y += f.v * dt; f.s += dt * .7;
      if (f.y > H + 8) flakes[i] = flake(false);
    }
    draw();
  }
  function set(v) {
    on = v; btn.setAttribute('aria-pressed', on); btn.title = on ? 'Turn the snow off' : 'Turn the snow on';
    cancelAnimationFrame(frame); canvas.style.display = on ? '' : 'none';
    if (on) { size(); look(); last = performance.now(); frame = requestAnimationFrame(tick); }
  }
  function usual() {   // starts by itself in December and January only, and never if the device asks for less motion
    var m = new Date().getMonth();   // 0 = January, 11 = December
    return (m === 11 || m === 0) && !still.matches;
  }
  function saved() {   // the visitor's own choice wins, all year
    var s = null; try { s = localStorage.getItem(KEY); } catch (e) {}
    return s ? s === 'on' : usual();
  }
  btn.addEventListener('click', function () { 
    set(!on);
    // Only remember a choice that differs from the usual, so December's snow does not stay on until summer.
    try { if (on === usual()) localStorage.removeItem(KEY); else localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {}
  });
  window.addEventListener('resize', function () { if (on && (W !== window.innerWidth || H !== window.innerHeight)) { size(); draw(); } });
  window.addEventListener('storage', function (e) { if (e.key === KEY) set(saved()); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) set(saved()); });
  new MutationObserver(look).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', look);
  set(saved());
})();
