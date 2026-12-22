/* ============================
   Blog — filtro por tema
   ----------------------------
   blog.html lists every article as a .blog-card with data-cat; the
   .blog-filter buttons show only the cards of one theme ("all" shows all).
   The articles themselves are plain HTML pages (blog-*.html), so their
   full text is in the page source for search engines.
   ============================ */
(function () {
  'use strict';
  window.Site = window.Site || {};

  Site.mountBlogFilter = function () {
    var wrap = document.querySelector('.blog-filters');
    if (!wrap || wrap.getAttribute('data-ready')) return;
    wrap.setAttribute('data-ready', '1');
    var buttons = Array.prototype.slice.call(wrap.querySelectorAll('.blog-filter'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('.blog-card'));
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        buttons.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        cards.forEach(function (c) {
          c.hidden = !(f === 'all' || c.getAttribute('data-cat') === f);
        });
      });
    });
  };
})();
