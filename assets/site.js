// Comportamiento mínimo del sitio estático (sin backend, sin dependencias).
(function () {
  var toggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('navbar-default');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('hidden') === false;
      toggle.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.add('hidden');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    var track = root.querySelector('.carousel__track');
    var slides = Array.from(root.querySelectorAll('.carousel__slide'));
    var buttons = Array.from(root.querySelectorAll('.carousel__pagination-button'));
    var prev = root.querySelector('.carousel__prev');
    var next = root.querySelector('.carousel__next');
    var index = 0;
    var timer;

    function show(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + index * 100 + '%)';
      slides.forEach(function (s, n) { s.classList.toggle('carousel__slide--active', n === index); });
      buttons.forEach(function (b, n) { b.classList.toggle('carousel__pagination-button--active', n === index); });
    }
    function start() { timer = setInterval(function () { show(index + 1); }, 6000); }
    function stop() { clearInterval(timer); }

    if (prev) prev.addEventListener('click', function () { stop(); show(index - 1); start(); });
    if (next) next.addEventListener('click', function () { stop(); show(index + 1); start(); });
    buttons.forEach(function (b, n) {
      b.addEventListener('click', function () { stop(); show(n); start(); });
    });
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    show(0);
    start();
  });
})();
