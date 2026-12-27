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
