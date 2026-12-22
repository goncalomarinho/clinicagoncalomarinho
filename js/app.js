/* ============================
   App entry point
   ----------------------------
   Loads last (see the <script> order in every page's <head>). Every other
   file in js/ just attaches functions to window.Site; this file is the
   only one that actually calls them, on first load and after every SPA
   navigation.
   ============================ */
(function () {
  'use strict';
  window.Site = window.Site || {};

  // Site root, taken from this script's own address (works from any page,
  // including 404.html at a missing path).
  var SITE_ROOT = (document.currentScript && document.currentScript.src || '').replace(/js\/app\.js(\?.*)?$/, '');

  function injectFontAwesome() {
    if (document.getElementById('fa-cdn')) return;
    var link = document.createElement('link');
    link.id = 'fa-cdn';
    link.rel = 'stylesheet';
    // Alojado no próprio site (só os conjuntos "solid" e "brands" usados),
    // para não pedir nada a serviços externos — ver a Política de Privacidade.
    link.href = SITE_ROOT + 'assets/vendor/fontawesome/css/all.min.css';
    document.head.appendChild(link);
  }

  // Re-run on every SPA page swap, not just on first load.
  Site.mountCardComponents = function () {
    Site.mountManifestGrid();
    Site.mountAreaDetail();
    Site.mountHomeAreas();
    Site.mountHomeApproach();
    Site.mountTeamGrid();
    Site.mountTeamDetail();
    if (Site.scheduleTeamBadges) Site.scheduleTeamBadges();
    Site.mountBookingForm();
    if (Site.mountBlogFilter) Site.mountBlogFilter();
    Site.mountScrollReveal();
    Site.mountDecorReveal();
    Site.mountAlternatingCardReveal('.consultas-modality-card');
    Site.mountStaggeredCardReveal('.consultas-types', '.consultas-type-card', 'h3');
    Site.mountStaggeredCardReveal('.area-manifest-inverted', '.area-manifest-card', 'h3');
    Site.mountStaggeredCardReveal('.area-symptoms:not(.area-manifest-inverted)', '.area-manifest-card', 'h3');
  };

  function init() {
    injectFontAwesome();
    Site.mountHeader();
    Site.mountFooter();
    Site.mountAreaCta();
    Site.mountCardComponents();
    Site.mountWhatsappFloat();
    Site.setupSpa();
    Site.setupDropdowns();
    Site.setupMobileMenu();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
