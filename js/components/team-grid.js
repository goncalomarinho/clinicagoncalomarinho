/* ============================
   Team card component
   ----------------------------
   Renders the "Equipa" grid on equipa.html. Site.teamCardHTML is also
   reused by team-detail.js for the slideshow, so the card markup only
   exists in one place.
   ============================ */
(function () {
  'use strict';
  window.Site = window.Site || {};

  Site.teamCardHTML = function (member) {
    return [
      '<a href="equipa-' + member.slug + '.html" class="team-card">',
      '  <div class="team-card-photo"><img src="' + member.photo + '" alt="' + member.name + '" ' + Site.IMG_FALLBACK_ATTR + ' /></div>',
      '  <div class="team-card-badge team-card-badge--' + member.color + '">',
      '    <span class="team-card-info"><strong>' + member.name + '</strong>' + member.role + '</span>',
      '    <span class="team-card-plus" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>',
      '  </div>',
      '</a>'
    ].join('');
  };

  Site.mountTeamGrid = function () {
    var grid = document.getElementById('team-grid');
    if (!grid || !window.TEAM_MEMBERS) return;
    grid.innerHTML = window.TEAM_MEMBERS.map(Site.teamCardHTML).join('');

    // Cards start hidden (see #team-grid .team-card in style.css) and pop
    // in one by one as each row actually scrolls into view — same
    // scroll-triggered stagger as the "Áreas de atuação" cards (see
    // js/components/scroll-reveal.js's mountStaggeredCardReveal). The team grid has
    // enough members to span several rows, taller than the viewport, so
    // a plain on-mount stagger (the previous approach) was revealing
    // every card immediately regardless of whether it was actually
    // visible yet. Container is .team-page (not #team-grid itself) so the
    // page's <h1> — a sibling of #team-grid, not a descendant — is
    // reachable as the heading to reveal alongside the first card; left
    // alone it just sat there fully visible while the cards were still
    // hidden below it.
    Site.mountStaggeredCardReveal('.team-page', '.team-card', 'h1');
  };

  // Todas as faixas de nome da equipa com a mesma altura e o mais baixas
  // possível: todos os nomes do grupo usam o mesmo tamanho de letra, o maior
  // (até ao normal) em que o nome mais comprido cabe numa linha. Se nem a 11px
  // couber, os nomes compridos passam a duas linhas, a 12px.
  // No fim, todas as faixas do grupo ficam com a altura da mais alta.
  Site.equalizeTeamBadges = function () {
    var groups = document.querySelectorAll('#team-grid, .team-slideshow');
    for (var g = 0; g < groups.length; g++) {
      var badges = groups[g].querySelectorAll('.team-card-badge');
      var names = groups[g].querySelectorAll('.team-card-badge .team-card-info strong');
      var i, max = 0;
      for (i = 0; i < badges.length; i++) badges[i].style.minHeight = '';
      if (names.length) {
        for (i = 0; i < names.length; i++) { names[i].style.fontSize = ''; names[i].style.whiteSpace = 'nowrap'; names[i].parentNode.style.fontSize = ''; }
        var size = parseFloat(getComputedStyle(names[0]).fontSize), fits = false;
        while (true) {
          fits = true;
          for (i = 0; i < names.length; i++) if (names[i].scrollWidth > names[i].clientWidth + 0.5) { fits = false; break; }
          if (fits || size <= 11) break;
          size = Math.max(11, size - 0.5);
          for (i = 0; i < names.length; i++) names[i].style.fontSize = size + 'px';
        }
        // Se nem a 11px couber numa linha, os nomes compridos passam a duas linhas, a 12px.
        if (!fits) for (i = 0; i < names.length; i++) { names[i].style.fontSize = '12px'; names[i].style.whiteSpace = ''; }
        // A especialidade (por baixo do nome) nunca fica maior do que o nome.
        var nameSize = parseFloat(getComputedStyle(names[0]).fontSize);
        for (i = 0; i < names.length; i++) {
          var info = names[i].parentNode, roleSize = parseFloat(getComputedStyle(info).fontSize);
          if (roleSize > nameSize - 1.5) info.style.fontSize = Math.max(10, nameSize - 1.5) + 'px';
        }
      }
      for (i = 0; i < badges.length; i++) max = Math.max(max, badges[i].offsetHeight);
      for (i = 0; i < badges.length; i++) badges[i].style.minHeight = max + 'px';
    }
  };
  var badgeTimer;
  function scheduleBadges() { clearTimeout(badgeTimer); badgeTimer = setTimeout(Site.equalizeTeamBadges, 80); }
  window.addEventListener('resize', scheduleBadges);
  window.addEventListener('load', scheduleBadges);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleBadges);
  Site.scheduleTeamBadges = scheduleBadges;
})();
