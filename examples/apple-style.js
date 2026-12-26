// The small scripts behind the example page. No libraries. MIT.
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = function (n) { return Math.min(1, Math.max(0, n)); };
  document.documentElement.classList.add('js');

  // Sideways rows: the browser does the scrolling, we only add two buttons
  document.querySelectorAll('.rail').forEach(function (rail) {
    var nav = document.createElement('div'); nav.className = 'rail-nav';
    var ends = [['Back', '\u2039', -1], ['Next', '\u203a', 1]].map(function (x) {
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', x[0]); b.textContent = x[1];
      b.onclick = function () { rail.scrollBy({ left: x[2] * (rail.querySelector('li').offsetWidth + 20), behavior: still ? 'auto' : 'smooth' }); };
      nav.append(b); return b;
    });
    function check() { ends[0].disabled = rail.scrollLeft < 8; ends[1].disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8; }
    rail.after(nav); rail.addEventListener('scroll', check, { passive: true }); addEventListener('resize', check); check();
  });

  // Colour dots: change the picture and keep the choice in the link
  document.querySelectorAll('.card').forEach(function (card) {
    var dots = card.querySelectorAll('.dots button'), link = card.querySelector('a.btn');
    function pick(d) { dots.forEach(function (x) { x.setAttribute('aria-pressed', String(x === d)); }); card.style.setProperty('--pick', d.dataset.colour); link.hash = 'colour=' + d.dataset.name; }
    dots.forEach(function (d) { d.firstElementChild.style.background = d.dataset.colour; d.onclick = function () { pick(d); }; });
    if (dots[0]) pick(dots[0]);
  });

  // Pinned scene: one number from 0 to 1 draws everything, so scrolling back undoes it
  var scene = document.querySelector('.scene'), parts = scene.querySelectorAll('[data-from]'), words = scene.querySelector('.tell'), lines = JSON.parse(scene.dataset.words), waiting = false;
  function draw(p) {
    parts.forEach(function (el) {
      var k = clamp((p - el.dataset.from) / (el.dataset.to - el.dataset.from)); k = 1 - Math.pow(1 - k, 3);
      if (el.dataset.how === 'line') { el.style.strokeDasharray = 1; el.style.strokeDashoffset = 1 - k; } else { el.style.opacity = Math.min(1, k * 3); el.style.transform = 'translateY(' + (1 - k) * (el.dataset.how === 'drop' ? -60 : 40) + 'px)'; }
    });
    var t = lines[Math.min(lines.length - 1, Math.floor(p * lines.length))]; if (words.textContent !== t) words.textContent = t;
  }
  function read() { waiting = false; var r = scene.getBoundingClientRect(); draw(clamp(-r.top / (r.height - innerHeight))); }
  if (still) draw(1); else { addEventListener('scroll', function () { if (!waiting) { waiting = true; requestAnimationFrame(read); } }, { passive: true }); addEventListener('resize', read); read(); }

  // Glass slider and segmented control
  document.querySelectorAll('input[type=range]').forEach(function (r) { var out = document.querySelector('output[for="' + r.id + '"]'); function show() { r.style.setProperty('--at', (r.value - r.min) / (r.max - r.min) * 100 + '%'); out.textContent = 'Week ' + r.value + ' of ' + r.max; } r.addEventListener('input', show); show(); });
  document.querySelectorAll('.seg').forEach(function (s) { s.onclick = function (e) { var b = e.target.closest('button'); if (b) s.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }; });
  document.querySelectorAll('.bars i').forEach(function (b) { b.style.height = b.dataset.h + '%'; });

  // Fade up once
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .15 }); document.querySelectorAll('.rise').forEach(function (x) { io.observe(x); }); } else document.querySelectorAll('.rise').forEach(function (x) { x.classList.add('in'); });
})();
