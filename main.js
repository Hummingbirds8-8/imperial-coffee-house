'use strict';

/**
 * The Imperial Coffee House — Editorial Interactions
 * 控えめなスクロール表示と現在地ナビゲーションのハイライトのみを行います。
 */
(function () {
  function initScrollEnhancements() {
    if (typeof IntersectionObserver === 'undefined') return;

    document.documentElement.classList.add('js-ready');

    var revealTargets = document.querySelectorAll('.reveal');
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -10px 0px' }
    );
    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });

    var navLinks = document.querySelectorAll('.nav-list a[data-section]');
    var sections = document.querySelectorAll('main section[id]');
    if (!navLinks.length || !sections.length) return;

    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('data-section') === id);
          });
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  document.addEventListener('DOMContentLoaded', initScrollEnhancements);
})();
