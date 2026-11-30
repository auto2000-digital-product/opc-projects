(function () {
  'use strict';

  function init() {
    var header = document.querySelector('[data-testid=site-header]');
    var nav = document.querySelector('[data-testid=main-nav]');
    var toggle = document.querySelector('[data-testid=nav-toggle]');
    var navLinks = nav ? nav.querySelectorAll('a[href^="#"]') : [];

    // Buka/tutup menu HP dan sinkronkan aria-expanded
    function setMenu(open) {
      if (nav) nav.classList.toggle('open', open);
      if (toggle) toggle.setAttribute('aria-expanded', String(open));
    }

    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        setMenu(!nav.classList.contains('open'));
      });
    }

    // Smooth scroll untuk semua link anchor; hormati prefers-reduced-motion
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var id = link.getAttribute('href').slice(1);
        var target = id ? document.getElementById(id) : null;

        // Menu HP otomatis tertutup setelah link diklik
        setMenu(false);

        if (!target) return;
        e.preventDefault();

        var reduceMotion = window.matchMedia &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start'
        });
      });
    });

    // Tandai link nav yang sesuai section terlihat (IntersectionObserver)
    var sections = document.querySelectorAll('section[id]');
    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          navLinks.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });

      sections.forEach(function (section) {
        observer.observe(section);
      });
    }

    // Header diberi class "scrolled" saat scroll lebih dari 10px
    function onScroll() {
      if (header) header.classList.toggle('scrolled', window.scrollY > 10);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // FAQ: buka/tutup jawaban dalam item yang sama
    document.querySelectorAll('[data-testid=faq-question]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('[data-testid=faq-item]');
        var answer = item ? item.querySelector('[data-testid=faq-answer]') : null;
        if (!answer) return;

        // Jika sebelumnya hidden, berarti sekarang akan dibuka
        var willOpen = answer.hasAttribute('hidden');
        answer.hidden = !willOpen;
        btn.setAttribute('aria-expanded', String(willOpen));
      });
    });
  }

  // Jalankan setelah DOM siap
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();