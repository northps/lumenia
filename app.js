// The rift between painting and game model.
document.querySelectorAll('.rift').forEach(function (r) {
  var i = r.querySelector('input');
  function set(v) { r.style.setProperty('--x', v); }
  i.addEventListener('input', function () { set(i.value); });
  // One opening move: the tear slides in from the edge.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var t0 = null, touched = false; i.addEventListener('pointerdown', function () { touched = true; });
    set(100);
    requestAnimationFrame(function f(t) { if (touched) return; t0 = t0 || t; var k = Math.min((t - t0 - 500) / 900, 1); if (k > 0) set(100 - 38 * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); else i.value = 62; });
  }
});
// Turntable: 24 pictures side by side.
document.querySelectorAll('.spin').forEach(function (s) {
  var n = 0, x0 = null, n0 = 0;
  function show(v) { n = ((v % 24) + 24) % 24; s.style.backgroundPosition = (n / 23 * 100) + '% 0'; s.setAttribute('aria-valuenow', n); }
  function load() { s.style.backgroundImage = 'url(' + s.dataset.src + ')'; }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { load(); o.disconnect(); } }, { rootMargin: '400px' }).observe(s); else load();
  s.addEventListener('pointerdown', function (e) { x0 = e.clientX; n0 = n; s.setPointerCapture(e.pointerId); });
  s.addEventListener('pointermove', function (e) { if (x0 !== null) show(n0 - Math.round((e.clientX - x0) / 14)); });
  ['pointerup', 'pointercancel'].forEach(function (k) { s.addEventListener(k, function () { x0 = null; }); });
  s.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { show(n + 1); e.preventDefault(); } if (e.key === 'ArrowRight') { show(n - 1); e.preventDefault(); } });
  show(0);
});
// Guide: mark the section being read.
(function () {
  var a = [].slice.call(document.querySelectorAll('.side a')); if (!a.length) return;
  function on() { var c = a[0]; a.forEach(function (l) { if (document.querySelector(l.hash).getBoundingClientRect().top < 160) c = l; }); a.forEach(function (l) { l.classList.toggle('on', l === c); }); }
  addEventListener('scroll', on, { passive: true }); on();
})();
// The opening: a coin of light, the tear, two manga cuts, the cast, then the dark itself rips open on the home page.
(function () {
  var box = document.getElementById('intro'), root = document.documentElement; if (!box || !box.animate) { root.classList.remove('opening'); return; }
  root.classList.add('js');
  var $ = function (q) { return box.querySelector(q); }, anims = [], timer = 0, raf = 0, run = 0, skip = $('.btn');
  var rest = [].slice.call(document.body.children).filter(function (n) { return n !== box && n.tagName !== 'SCRIPT'; });
  function go(q, frames, at, len, ease) {
    var el = typeof q === 'string' ? $(q) : q, a = el.animate(frames, { delay: at, duration: len, easing: ease || 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
    anims.push(a); return a;
  }
  function show(q, a, b) { go(q, [{ opacity: 0, offset: 0 }, { opacity: 1, offset: 180 / (b - a) }, { opacity: 1, offset: 1 - 180 / (b - a) }, { opacity: 0, offset: 1 }], a, b - a, 'linear'); }
  function end() {
    cancelAnimationFrame(raf); clearTimeout(timer); run++; anims.forEach(function (a) { a.cancel(); }); anims = [];
    root.classList.remove('opening'); rest.forEach(function (n) { n.inert = false; }); document.removeEventListener('keydown', key);
    try { sessionStorage.intro = 1; } catch (e) { }
  }
  // The two dark halves part; everything drawn on them fades first.
  var leaving = false;
  function open() {
    if (leaving) return; leaving = true; clearTimeout(timer);
    var o = { duration: 1000, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' };
    skip.style.visibility = 'hidden';
    anims.push($('.stage').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }), $('.half.l').animate([{ transform: 'none' }, { transform: 'translateX(-56%)' }], o), $('.half.r').animate([{ transform: 'none' }, { transform: 'translateX(56%)' }], o));
    timer = setTimeout(end, 1000);
  }
  function key(e) { if (e.key === 'Escape') open(); }
  function sparks() {
    var c = $('canvas'), g = c.getContext('2d'), w = c.width = innerWidth, h = c.height = innerHeight, t0 = performance.now(), p = [];
    for (var i = 0; i < 90; i++) p.push({ a: Math.random() * 6.283, d: Math.random(), s: .08 + Math.random() * .2, r: 1 + Math.random() * 2.4 });
    (function f(t) {
      var k = (t - t0) / 1000; g.clearRect(0, 0, w, h); if (k > 9) return;
      p.forEach(function (q) { var d = 1 - ((q.d + k * q.s) % 1), R = d * d * Math.max(w, h) * .62 + 14, a = q.a + (1 - d) * 1.7; g.globalAlpha = Math.min(1, (1 - d) * 2) * .9; g.fillStyle = q.r > 2.4 ? '#FFB53E' : '#C9A8FF'; g.beginPath(); g.arc(w / 2 + Math.cos(a) * R, h / 2 + Math.sin(a) * R, q.r, 0, 7); g.fill(); });
      raf = requestAnimationFrame(f);
    })(t0);
  }
  function timeline() {
    var small = innerWidth <= 860, at = small ? '74% 42%' : '82% 42%';
    sparks();
    show('.s1', 300, 2300);
    go('.seam', [{ transform: 'scale(.2)' }, { transform: 'scale(1.1)', offset: .3 }, { transform: 'scale(.85)', offset: .6 }, { transform: 'scale(1)' }], 0, 2200, 'ease-in-out');
    go('.seam', [{ transform: 'scale(1)' }, { transform: 'scale(.3,70)' }], 2250, 300, 'cubic-bezier(.8,0,.9,.4)');
    go('.seam', [{ opacity: 1 }, { opacity: 0 }], 2550, 200);
    go('.flash', [{ opacity: 0 }, { opacity: .85, offset: .3 }, { opacity: 0 }], 2430, 420, 'linear');
    // first cut: the tear widens into a panel
    go('.cut.a', [{ opacity: 1, clipPath: 'polygon(50% 7%,50% 0,50% 92%,50% 100%)' }, { opacity: 1, clipPath: 'polygon(0 7%,100% 0,100% 92%,0 100%)' }], 2550, 420);
    go('.cut.a img', [{ transform: 'scale(1.16)' }, { transform: 'scale(1.02)' }], 2550, 2900, 'linear'); show('.s2', 3000, 5250);
    go('.cut.a', [{ transform: 'none' }, { transform: 'translateX(-104%)' }], 5300, 320, 'cubic-bezier(.7,0,.8,.4)');
    // second cut: ink, then the flame brings the colour back
    go('.cut.b', [{ opacity: 1, transform: 'translateX(104%)' }, { opacity: 1, transform: 'none' }], 5300, 380);
    [].forEach.call(box.querySelectorAll('.cut.b img'), function (m) { go(m, [{ transform: 'scale(1.02)' }, { transform: 'scale(1.12)' }], 5300, 3900, 'linear'); });
    show('.s3', 5850, 8850);
    go('.fire', [{ clipPath: 'circle(0% at ' + at + ')' }, { clipPath: 'circle(9% at ' + at + ')', offset: .3 }, { clipPath: 'circle(150% at ' + at + ')' }], 6700, 1500, 'cubic-bezier(.6,0,.3,1)');
    // the cast, one slanted panel at a time, then the name
    go('.cast', [{ opacity: 1 }, { opacity: 1 }], 8850, 1);
    [].forEach.call(box.querySelectorAll('.cast i'), function (n, i) { go(n, [{ opacity: 1, transform: 'translateY(' + (i % 2 ? 105 : -105) + '%)' }, { opacity: 1, transform: 'none' }], 8900 + i * 95, 380); });
    go('.name', [{ opacity: 0, transform: 'scale(1.5)' }, { opacity: 1, transform: 'none' }], 9950, 260, 'cubic-bezier(.5,0,.2,1)');
    go('.flash', [{ opacity: 0 }, { opacity: .6, offset: .4 }, { opacity: 0 }], 10080, 320, 'linear');
    timer = setTimeout(open, 12000);
  }
  function start() {
    leaving = false; skip.style.visibility = ''; root.classList.add('opening'); scrollTo(0, 0); rest.forEach(function (n) { n.inert = true; }); document.addEventListener('keydown', key); skip.focus({ preventScroll: true });
    var me = ++run, wait = [].map.call(box.querySelectorAll('img'), function (m) { if (!m.src) m.src = m.dataset.src; return m.decode ? m.decode().catch(function () { }) : 0; });
    // Slow line: do not keep anyone waiting for pictures.
    Promise.race([Promise.all(wait).then(function () { return true; }), new Promise(function (r) { setTimeout(r, 5000); })]).then(function (ok) { if (me !== run || leaving) return; if (ok) timeline(); else open(); });
  }
  skip.addEventListener('click', open);
  document.getElementById('replay').addEventListener('click', start);
  if (root.classList.contains('opening')) start();
})();
// Changing language keeps the place you were reading.
document.querySelectorAll('.lang a').forEach(function (a) { a.addEventListener('click', function () {
  var h = location.hash, s = document.querySelectorAll('.chap,.guide section'); s.forEach(function (n) { if (n.getBoundingClientRect().top < 200) h = '#' + n.id; }); a.hash = h;
}); });
