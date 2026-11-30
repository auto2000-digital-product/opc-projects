(function () {
  'use strict';

  function init() {
    var header = document.querySelector('[data-testid=site-header]');
    var nav = document.querySelector('[data-testid=main-nav]');
    var toggle = document.querySelector('[data-testid=nav-toggle]');
    var reduceMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Buka/tutup menu HP
    function setMenu(open) {
      if (nav) nav.classList.toggle('open', open);
      if (toggle) toggle.setAttribute('aria-expanded', String(open));
    }

    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        setMenu(!nav.classList.contains('open'));
      });
    }

    // Smooth scroll untuk semua link anchor, dan tutup menu setelah klik
    document.addEventListener('click', function (e) {
      var link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!link) return;

      setMenu(false);

      var id = link.getAttribute('href').slice(1);
      var target = id ? document.getElementById(id) : null;
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    });

    // Header diberi class "scrolled" saat scroll > 10px
    if (header) {
      var onScroll = function () {
        header.classList.toggle('scrolled', window.scrollY > 10);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // Active link berdasarkan section yang terlihat
    var navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];
    var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));

    if ('IntersectionObserver' in window && navLinks.length && sections.length) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
          });
        });
      }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

      sections.forEach(function (section) {
        observer.observe(section);
      });
    }

    // FAQ: buka/tutup jawaban dalam item yang sama
    var faqButtons = document.querySelectorAll('[data-testid=faq-question]');
    Array.prototype.forEach.call(faqButtons, function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('[data-testid=faq-item]');
        if (!item) return;

        var answer = item.querySelector('[data-testid=faq-answer]');
        var open = btn.getAttribute('aria-expanded') !== 'true';

        btn.setAttribute('aria-expanded', String(open));
        if (answer) answer.hidden = !open;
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