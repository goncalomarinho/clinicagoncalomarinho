/* ============================
   Area CTA banner component
   ----------------------------
   Every area-detail page ends with the same yellow "Marcar Consulta"
   banner. Pages carry an empty #area-cta-slot placeholder; this swaps
   it for the real markup so the source HTML stays clean.
   ============================ */
(function () {
  'use strict';
  window.Site = window.Site || {};

  var DEFAULT_CTA = {
    lead: 'Se se identifica com estes sintomas,',
    headline: 'pode ser útil procurar uma avaliação especializada.'
  };

  // Each area can override the text with `cta: { lead, headline }` in
  // js/data/areas-data.js (e.g. Pedopsiquiatria).
  function ctaHTML(cta) { return [
    '<section class="area-cta section-spacing">',
    '  <div class="area-container">',
    '    <div class="area-cta-banner">',
    '      <div class="area-cta-content">',
    '        <p class="area-cta-lead">' + cta.lead + '</p>',
    '        <p class="area-cta-headline">' + cta.headline + '</p>',
    '      </div>',
    '      <a href="marcar-consulta.html" class="area-cta-button">',
    '        <img src="assets/icons/calendar.png" alt="" />',
    '        <span>Marcar Consulta</span>',
    '      </a>',
    '    </div>',
    '  </div>',
    '</section>'
  ].join('\n'); }

  Site.mountAreaCta = function () {
    var slot = document.getElementById('area-cta-slot');
    if (!slot) return;
    var root = document.getElementById('area-detail');
    var slug = root && root.getAttribute('data-area-slug');
    var area = slug && window.AREAS && window.AREAS.find(function (a) { return a.slug === slug; });
    slot.outerHTML = ctaHTML((area && area.cta) || DEFAULT_CTA);
  };
})();
