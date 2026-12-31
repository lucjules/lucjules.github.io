/* Cartes mémoire communes (algo, système, SQL, management, web).
   Même principe que la vue cartes du moteur maths : recto, retournement,
   tri « Je savais / À revoir », filtres, mélange, clavier.
   Progression locale par matière, clés cartes-<matiere>-v1. */
(function () {
  'use strict';
  var el = document.querySelector('[data-cartes]');
  if (!el || !window.CARTES_DONNEES) return;
  var matiere = el.getAttribute('data-cartes');
  var toutes = window.CARTES_DONNEES[matiere] || [];
  if (!toutes.length) { el.hidden = true; return; }
  var CLE = 'cartes-' + matiere + '-v1';
  var etat = {};
  try { etat = JSON.parse(localStorage.getItem(CLE) || '{}') || {}; } catch (e) { etat = {}; }
  var filtre = 'toutes', liste = toutes.slice(), i = 0, retournee = false;
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function reconstruire(melanger) {
    liste = toutes.filter(function (c) {
      if (filtre === 'todo') return etat[c.f] !== 'known';
      if (filtre === 'again') return etat[c.f] === 'again';
      if (filtre === 'dues') { var e = window.Apprentissage && Apprentissage.etatCarte(matiere, c.f); return !e || e.echeance <= Date.now(); }
      return true;
    });
    if (melanger) for (var k = liste.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = liste[k]; liste[k] = liste[j]; liste[j] = t; }
    i = 0; retournee = false;
  }
  function rendre() {
    var sues = toutes.filter(function (c) { return etat[c.f] === 'known'; }).length;
    var c = liste[i];
    var filtres = [['toutes', 'Toutes'], ['dues', 'À revoir aujourd\'hui'], ['todo', 'Pas encore sues'], ['again', 'À revoir']].map(function (f) {
      return '<button type="button" class="chip' + (filtre === f[0] ? ' on' : '') + '" data-filtre="' + f[0] + '" aria-pressed="' + (filtre === f[0]) + '">' + f[1] + '</button>';
    }).join('');
    el.innerHTML =
      '<h2 class="chapitre-h"><span class="chapitre-n">↻</span> Cartes mémoire <span class="chapitre-code">' + toutes.length + ' cartes</span></h2>' +
      '<p class="lead">Réponds de tête, retourne la carte, puis dis si tu savais. ' + sues + ' carte' + (sues > 1 ? 's' : '') + ' sue' + (sues > 1 ? 's' : '') + ' sur ' + toutes.length + '.</p>' +
      '<div class="chips cartes-filtres">' + filtres + '<button type="button" class="chip" data-melanger>Mélanger</button></div>' +
      (c
        ? '<p class="cartes-compteur">Carte ' + (i + 1) + ' / ' + liste.length + (function () { var e = window.Apprentissage && Apprentissage.etatCarte(matiere, c.f); return e ? ' · niveau ' + e.niveau + '/5 ' + Apprentissage.NIVEAUX[e.niveau].toLowerCase() : ''; })() + '</p>' +
          '<div class="cartes-wrap"><div role="button" tabindex="0" class="fcard-hub' + (retournee ? ' flip' : '') + '" data-retourner aria-pressed="' + retournee + '" aria-label="' + esc(retournee ? 'Réponse : ' + c.v + '. Toucher pour revoir la question.' : 'Question : ' + c.f + '. Toucher pour retourner la carte.') + '">' +
          '<div class="face recto"><span class="lab">Question</span><div class="big">' + esc(c.f) + '</div><span class="cartes-aide">Touche pour retourner</span></div>' +
          '<div class="face verso"><span class="lab">Réponse</span><div class="ans">' + esc(c.v) + '</div></div></div></div>' +
          '<div class="cartes-actions"><button type="button" class="btn sec" data-again>À revoir</button><button type="button" class="btn" data-known>Je savais</button></div>' +
          '<p class="cartes-aide">Clavier : espace pour retourner, flèches pour changer de carte.</p>'
        : '<div class="cartes-vide"><b>Aucune carte dans ce filtre.</b><p>Change de filtre. Si tu as tout su, bravo.</p></div>');
    el.querySelectorAll('[data-filtre]').forEach(function (b) {
      b.addEventListener('click', function () { filtre = b.getAttribute('data-filtre'); reconstruire(false); rendre(); });
    });
    var m = el.querySelector('[data-melanger]');
    if (m) m.addEventListener('click', function () { reconstruire(true); rendre(); });
    var f = el.querySelector('[data-retourner]');
    /* Retournement en place, comme les cartes maths : on bascule la classe
       sans reconstruire le HTML, sinon la transition ne peut pas jouer. */
    function retourner() {
      retournee = !retournee;
      f.classList.toggle('flip', retournee);
      f.setAttribute('aria-pressed', retournee);
      f.setAttribute('aria-label', retournee ? 'Réponse : ' + c.v + '. Toucher pour revoir la question.' : 'Question : ' + c.f + '. Toucher pour retourner la carte.');
    }
    if (f) {
      f.addEventListener('click', retourner);
      f.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); retourner(); }
      });
    }
    function avancer() { if (i < liste.length - 1) { i++; retournee = false; rendre(); } else { reconstruire(false); rendre(); } }
    var ka = el.querySelector('[data-again]'), kk = el.querySelector('[data-known]');
    if (ka) ka.addEventListener('click', function () { etat[c.f] = 'again'; sauver(); if (window.Apprentissage) Apprentissage.noterCarte(matiere, c.f, c.v, false); avancer(); });
    if (kk) kk.addEventListener('click', function () { etat[c.f] = 'known'; sauver(); if (window.Apprentissage) Apprentissage.noterCarte(matiere, c.f, c.v, true); avancer(); });
  }
  document.addEventListener('keydown', function (e) {
    if (!liste.length || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (!el.contains(document.activeElement) && document.activeElement !== document.body) return;
    if (e.key === 'ArrowRight') { i = (i + 1) % liste.length; retournee = false; rendre(); }
    else if (e.key === 'ArrowLeft') { i = (i - 1 + liste.length) % liste.length; retournee = false; rendre(); }
  });
  reconstruire(false);
  rendre();
})();
