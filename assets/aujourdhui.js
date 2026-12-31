/* Page « Aujourd'hui » : quoi faire, d'après les données locales uniquement.
   Cartes dues (répétition espacée), journal d'erreurs, révision express par matière. */
(function () {
  'use strict';
  var el = document.getElementById('aujourdhui');
  if (!el || !window.Apprentissage) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var session = null; // {matiere, cartes, i, retournee}

  function rendre() {
    var r = Apprentissage.resume();
    var html = '<p class="lead">' + (r.dues || r.erreurs
      ? 'À faire aujourd\'hui : <b>' + r.dues + ' carte' + (r.dues > 1 ? 's' : '') + ' due' + (r.dues > 1 ? 's' : '') + '</b> et <b>' + r.erreurs + ' erreur' + (r.erreurs > 1 ? 's' : '') + ' à refaire</b>.'
      : 'Rien de dû pour le moment. Fais des exercices et des cartes dans les cours : ce qui sera raté ou à revoir apparaîtra ici, sur cet appareil uniquement.') + '</p>';

    html += '<div class="grid">' + Object.keys(Apprentissage.MATIERES).map(function (m) {
      var p = r.parMatiere[m], niveaux = p.maitrise.parNiveau;
      return '<div class="card"><h2>' + esc(p.nom) + '</h2>' +
        '<p class="muted">' + p.dues + ' carte' + (p.dues > 1 ? 's' : '') + ' due' + (p.dues > 1 ? 's' : '') + ' · ' + p.erreurs + ' erreur' + (p.erreurs > 1 ? 's' : '') + ' au journal</p>' +
        '<p class="muted">Maîtrise des cartes : ' + niveaux.map(function (n, i) { return Apprentissage.NIVEAUX[i] + ' ' + n; }).join(' · ') + '</p>' +
        (p.dues ? '<button type="button" class="btn" data-express="' + m + '">Révision express</button>' : '') +
        '</div>';
    }).join('') + '</div>';

    if (session) {
      var c = session.cartes[session.i];
      html += '<section aria-label="Révision express"><h2>Révision express · ' + esc(Apprentissage.MATIERES[session.matiere]) + '</h2>';
      if (c) {
        html += '<p class="cartes-compteur">Carte ' + (session.i + 1) + ' / ' + session.cartes.length + ' · niveau ' + c.niveau + '/5</p>' +
          '<div class="cartes-wrap"><div role="button" tabindex="0" class="fcard-hub' + (session.retournee ? ' flip' : '') + '" data-retourner aria-pressed="' + session.retournee + '">' +
          '<div class="face recto"><span class="lab">Question</span><div class="big">' + esc(c.recto) + '</div><span class="cartes-aide">Touche pour retourner</span></div>' +
          '<div class="face verso"><span class="lab">Réponse</span><div class="ans">' + esc(c.verso) + '</div></div></div></div>' +
          '<div class="cartes-actions"><button type="button" class="btn sec" data-again>À revoir</button><button type="button" class="btn" data-known>Je savais</button></div>';
      } else {
        html += '<p><b>Session terminée.</b> Les cartes sues reviendront plus tard, les autres demain.</p>';
      }
      html += '</section>';
    }

    var errs = Apprentissage.erreurs();
    html += '<section aria-label="Journal d\'erreurs"><h2>Journal d\'erreurs</h2>' + (errs.length
      ? '<ul>' + errs.map(function (e) {
          return '<li><b>' + esc(Apprentissage.MATIERES[e.matiere] || e.matiere) + '</b> · ' + esc(e.notion) +
            ' <span class="muted">(' + e.echecs + ' échec' + (e.echecs > 1 ? 's' : '') + ')</span> ' +
            '<a href="' + esc(e.url) + '">Refaire l\'exercice →</a></li>';
        }).join('') + '</ul><p class="muted">Une erreur sort du journal dès que l\'exercice est réussi.</p>'
      : '<p class="muted">Aucune erreur au journal. Les exercices ratés dans les cours s\'y ajouteront tout seuls.</p>') + '</section>';

    el.innerHTML = html;
    el.querySelectorAll('[data-express]').forEach(function (b) {
      b.addEventListener('click', function () {
        var m = b.getAttribute('data-express');
        session = { matiere: m, cartes: Apprentissage.cartesDues(m).slice(0, 20), i: 0, retournee: false };
        rendre();
      });
    });
    var f = el.querySelector('[data-retourner]');
    if (f) f.addEventListener('click', function () { session.retournee = !session.retournee; f.classList.toggle('flip', session.retournee); f.setAttribute('aria-pressed', session.retournee); });
    function noter(su) {
      var c = session.cartes[session.i];
      Apprentissage.noterCarte(session.matiere, c.recto, c.verso, su);
      session.i++; session.retournee = false; rendre();
    }
    var ka = el.querySelector('[data-again]'), kk = el.querySelector('[data-known]');
    if (ka) ka.addEventListener('click', function () { noter(false); });
    if (kk) kk.addEventListener('click', function () { noter(true); });
  }
  rendre();
})();
