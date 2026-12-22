/* ============================
   Homepage "Áreas de atuação" tiles
   ----------------------------
   Sourced from window.AREAS (js/data/areas-data.js) — the same list that
   builds every area's detail page.
   ============================ */
(function () {
  'use strict';
  window.Site = window.Site || {};

  // Builds the markup for one homepage "área de atuação" tile.
  function homeAreaCardHTML(item) {
    var flip = item.flip ? ' flip' : '';
    var name = (item.name || '').split('\n').join('<br>');
    return [
      '<a href="' + item.href + '" class="home-area-card home-area-card--' + item.color + '">',
      '  <div class="home-area-card-illu' + flip + '"><img src="' + item.icon + '" alt="" ' + Site.IMG_FALLBACK_ATTR + ' /></div>',
      '  <div class="home-area-card-foot">',
      '    <span class="home-area-card-name">' + name + '</span>',
      '    <i class="fa-solid fa-arrow-right home-area-card-arrow" aria-hidden="true"></i>',
      '  </div>',
      '</a>'
    ].join('');
  }

  Site.mountHomeAreas = function () {
    var slot = document.getElementById('home-areas-slot');
    var items = window.AREAS || Site.readJsonData('home-areas-data');
    if (!slot || !items) return;
    // outerHTML so each card lands as its own grid item, not wrapped in the slot div.
    slot.outerHTML = items.map(homeAreaCardHTML).join('');
    // Cards pop in one by one as the section scrolls into view — see
    // js/components/scroll-reveal.js.
    Site.mountStaggeredCardReveal('.home-areas', '.home-area-card', '.home-areas-title');
    applyHomeAreaColors();
    if (!Site._homeAreaColorsBound) {
      Site._homeAreaColorsBound = true;
      var t;
      window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(applyHomeAreaColors, 120); });
    }
  };

  // Cores dos cartões consoante o número de colunas visíveis, para nunca
  // haver duas cores iguais lado a lado nem uma por cima da outra.
  // (Não existe uma ordem única que sirva para 4, 3 e 2 colunas ao mesmo tempo.)
  var COLOR_SEQUENCES = {
    4: 'white blue yellow red yellow white red blue white blue yellow white',
    3: 'white blue yellow yellow red white red blue red blue yellow white',
    2: 'white blue blue red yellow white red blue white yellow yellow red',
    1: 'white blue yellow red yellow white red blue white blue yellow white'
  };
  var COLORS = ['white', 'blue', 'yellow', 'red', 'dark'];

  function applyHomeAreaColors() {
    var grid = document.querySelector('.home-areas-grid');
    if (!grid) return;
    var cols = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length;
    var seq = (COLOR_SEQUENCES[cols] || COLOR_SEQUENCES[4]).split(' ');
    var cards = grid.querySelectorAll('.home-area-card');
    for (var i = 0; i < cards.length; i++) {
      var c = seq[i % seq.length];
      for (var k = 0; k < COLORS.length; k++) cards[i].classList.remove('home-area-card--' + COLORS[k]);
      cards[i].classList.add('home-area-card--' + c);
    }
  }
})();
