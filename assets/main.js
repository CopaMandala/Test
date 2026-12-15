(function () {
  'use strict';

  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (themeToggle) {
      var next = theme === 'dark' ? '浅色' : '深色';
      themeToggle.setAttribute('aria-label', '切换到' + next + '模式');
      themeToggle.setAttribute('title', '切换到' + next + '模式');
    }
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0a0f1e' : '#f5f6fb');
    }
  }

  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        /* Storage may be unavailable; the theme still applies for this visit. */
      }
    });
  }

  var year = document.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!revealItems.length) return;

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealItems.forEach(function (item) {
    observer.observe(item);
  });
})();
