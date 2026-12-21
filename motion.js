/* Cracktro Night motion: three dust fields drifting behind the void at layered speeds,
   hero entrance, blinking amber caret. Damped and physical; reduced motion renders all static. */
(function () {
  'use strict';
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- dust: three parallax fields on one fixed canvas ---- */
  var cv = document.getElementById('dust');
  if (cv && !reduced) {
    var ctx = cv.getContext('2d'), W, H, fields = [], speeds = [.06, .16, .38];
    function size() {
      W = cv.width = innerWidth * Math.min(devicePixelRatio || 1, 2);
      H = cv.height = innerHeight * Math.min(devicePixelRatio || 1, 2);
    }
    function mk(n) {
      var a = [];
      for (var i = 0; i < n; i++) a.push({
        x: Math.random() * W, y: Math.random() * H,
        r: (Math.random() * 1.3 + .4) * (W / 1600 + .5)
      });
      return a;
    }
    size();
    fields = [mk(160), mk(90), mk(40)];
    var sc = 0, scTick = false;
    addEventListener('scroll', function () {
      if (scTick) return; scTick = true;
      requestAnimationFrame(function () { sc = scrollY; scTick = false; });
    }, { passive: true });
    (function tick() {
      ctx.clearRect(0, 0, W, H);
      var tones = ['rgba(110,104,88,.35)', 'rgba(154,146,126,.4)', 'rgba(242,236,220,.5)'];
      for (var f = 0; f < 3; f++) {
        var s = speeds[f], pts = fields[f];
        ctx.fillStyle = tones[f];
        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          var py = p.y - sc * s * .35;               // dust answers scroll, deepest least
          py = ((py % H) + H) % H;
          p.x += s * .5; if (p.x > W) p.x = 0;
          ctx.fillRect(p.x, py, p.r, p.r);           // square dust: bitmap, not bokeh
        }
      }
      requestAnimationFrame(tick);
    })();
    addEventListener('resize', function () { size(); fields = [mk(160), mk(90), mk(40)]; });
  } else if (cv) { cv.style.display = 'none'; }

  /* ---- hero entrance: line rises from the void, caret blinks after ---- */
  var caret = document.querySelector('.crack-caret');
  var lines = document.querySelectorAll('.hero .mask-line');
  if (!reduced) {
    lines.forEach(function (l, i) {
      l.style.transitionDelay = (140 + i * 160) + 'ms';
      requestAnimationFrame(function () { l.classList.add('in'); });
    });
    if (caret) {
      caret.style.opacity = '0';
      setTimeout(function () {
        caret.style.opacity = '1';
        caret.style.animation = 'crack-blink 1.1s steps(1) infinite';
      }, 900);
    }
  } else {
    document.querySelectorAll('.mask-line').forEach(function (l) { l.classList.add('in'); });
    if (caret) caret.style.opacity = '1';
  }

  /* ---- scroll reveals: rise from depth ---- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: .16 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  document.querySelectorAll('section .mask-line').forEach(function (el) { io.observe(el); });
})();
