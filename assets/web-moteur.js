/* Moteur de la matière Développement web (R1.02).
   Chaque chapitre est une coquille qui charge son contenu (web/contenu-*.js,
   window.WEB_CONTENUS) puis ce moteur. Leçons, QCM corrigés, ateliers
   HTML/CSS avec aperçu en direct et correction automatique sur le rendu,
   chasses au défaut, QCM chronométré de 40 questions (chapitre entraînement).
   Progression locale : clé web-r102-v1, plus hub:web/<chapitre> pour les
   barres des pages d'accueil. Aucun JavaScript n'est enseigné ici : c'est le
   moteur du site qui fait tourner les exercices, pas le cours. */
(function () {
  'use strict';
  var CLE = 'web-r102-v1';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function codeInline(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'); }

  /* Document complet de l'aperçu : le HTML de l'étudiant dans un body,
     son CSS dans un style. Fonction pure, testée par outils/tester-web.js. */
  function documentApercu(html, css) {
    return '<!doctype html><html lang="fr"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<style>body{margin:0;font-family:system-ui,sans-serif;color:#16213a;background:#fff}' +
      String(css || '') + '</style></head><body>' + String(html || '') + '</body></html>';
  }

  /* Évalue les vérifications déclaratives d'un atelier dans le document rendu.
     verif : {sel,msg} présence ; {sel,nombre} ; {sel,texte} ; {sel,attr[,valeur]} ;
     {sel,style:{prop:valeur calculée}} ; {css:'regex'} ; {html:'regex'} ; {sel,absent}.
     Rend [{msg, ok}] dans l'ordre. */
  function evaluerVerifs(doc, html, css, verifs) {
    return (verifs || []).map(function (v) {
      var ok = false;
      try {
        if (v.css) ok = new RegExp(v.css, 'i').test(String(css || ''));
        else if (v.html) ok = new RegExp(v.html, 'i').test(String(html || ''));
        else {
          var els = doc ? Array.prototype.slice.call(doc.querySelectorAll(v.sel)) : [];
          if (v.absent) ok = els.length === 0;
          else if (v.nombre != null) ok = els.length === v.nombre;
          else if (!els.length) ok = false;
          else if (v.texte) ok = els.some(function (e) { return e.textContent.indexOf(v.texte) >= 0; });
          else if (v.attr) ok = els.some(function (e) {
            var a = e.getAttribute(v.attr);
            return a != null && a.trim() !== '' && (v.valeur == null || a === v.valeur);
          });
          else if (v.style) ok = els.some(function (e) {
            var cs = doc.defaultView.getComputedStyle(e);
            return Object.keys(v.style).every(function (p) { return cs.getPropertyValue(p).trim() === v.style[p]; });
          });
          else ok = true;
        }
      } catch (e) { ok = false; }
      return { msg: v.msg || 'Vérification', ok: !!ok };
    });
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { documentApercu: documentApercu, evaluerVerifs: evaluerVerifs };
  }
  if (typeof document === 'undefined') return;

  var chapId = document.body && document.body.getAttribute('data-web-chapitre');
  var CH = chapId && window.WEB_CONTENUS && window.WEB_CONTENUS[chapId];
  var app = document.getElementById('app');
  if (!CH || !app) return;

  var etat = { done: {}, lessons: {}, best: 0 };
  try { var s = JSON.parse(localStorage.getItem(CLE) || 'null'); if (s) { etat.done = s.done || {}; etat.lessons = s.lessons || {}; etat.best = s.best || 0; } } catch (e) {}
  function sauver() {
    try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) {}
    var ids = Object.keys(CH.exercices || {});
    var d = ids.filter(function (k) { return etat.done[CH.id + ':' + k]; }).length;
    var total = ids.length + (CH.qcm40 ? 1 : 0);
    var fait = d + (CH.qcm40 && etat.best >= 16 ? 1 : 0);
    try {
      localStorage.setItem('hub:web/' + CH.id, JSON.stringify({
        done: fait, total: total,
        lessons: CH.lecons.filter(function (l) { return etat.lessons[CH.id + ':' + l.id]; }).length,
        nl: CH.lecons.length
      }));
    } catch (e) {}
    var meter = document.querySelector('.meter i'), txt = document.querySelector('.prog-txt');
    if (meter) meter.style.width = (total ? Math.round(100 * fait / total) : 0) + '%';
    if (txt) txt.textContent = fait + ' / ' + total + ' exercices';
    document.querySelectorAll('.nav a').forEach(function (a) {
      a.classList.toggle('is-done', !!etat.lessons[CH.id + ':' + a.getAttribute('data-id')]);
    });
  }
  function marquerExo(id) { etat.done[CH.id + ':' + id] = true; sauver(); }
  function marquerLecon(id) { etat.lessons[CH.id + ':' + id] = true; sauver(); }

  /* ---------- Rendu d'un exercice ---------- */
  function exoHTML(id) {
    var ex = CH.exercices[id];
    if (!ex) return '';
    var done = !!etat.done[CH.id + ':' + id];
    var kind = ex.type === 'qcm' ? 'QCM' : ex.type === 'defaut' ? 'Chasse au défaut' : 'Atelier HTML/CSS';
    var h = '<section class="ex' + (done ? ' is-done' : '') + '" data-exo="' + esc(id) + '">' +
      '<div class="ex-h"><span class="ex-kind">' + kind + '</span>' +
      (done ? '<span class="ex-badge">Réussi ✓</span>' : '') + '</div>';
    if (ex.type === 'qcm') {
      h += '<p class="ex-q">' + codeInline(ex.q) + '</p><div class="choices" role="group" aria-label="Choix de réponse">';
      var ordre = window.qOrder ? window.qOrder(ex.choix) : ex.choix.map(function (_, i) { return i; });
      ordre.forEach(function (i) {
        h += '<button type="button" class="choice" data-choix="' + i + '"><span class="mark" aria-hidden="true"></span><span>' + codeInline(ex.choix[i]) + '</span></button>';
      });
      h += '</div>';
    } else {
      h += '<h4 class="ex-title">' + esc(ex.titre || '') + '</h4><p>' + codeInline(ex.consigne || '') + '</p>' +
        '<div class="web-atelier"><div class="web-edit">' +
        '<div><label for="html-' + esc(id) + '">HTML</label><textarea class="web-ta" id="html-' + esc(id) + '" data-html spellcheck="false" rows="9">' + esc(ex.html || '') + '</textarea></div>' +
        '<div><label for="css-' + esc(id) + '">CSS</label><textarea class="web-ta" id="css-' + esc(id) + '" data-css spellcheck="false" rows="9">' + esc(ex.css || '') + '</textarea></div>' +
        '</div>' +
        '<div class="web-apercu-bar"><span class="lab">Aperçu en direct</span>' +
        '<span class="web-largeurs" role="group" aria-label="Largeur de l’aperçu">' +
        '<button type="button" data-largeur="400" aria-pressed="false">400 px</button>' +
        '<button type="button" data-largeur="" aria-pressed="true">Pleine largeur</button></span></div>' +
        '<div class="web-cadre"><iframe data-apercu title="Aperçu du résultat" sandbox="allow-same-origin" height="' + (ex.hauteur || 220) + '"></iframe></div>' +
        '<ul class="web-verifs" data-verifs hidden></ul></div>';
    }
    h += '<div class="ex-actions">' +
      (ex.type !== 'qcm' ? '<button type="button" class="btn" data-verifier>Vérifier</button>' : '') +
      (ex.indice ? '<button type="button" class="btn ghost" data-indice>Indice</button>' : '') +
      (ex.type !== 'qcm' && ex.solution ? '<button type="button" class="btn ghost" data-solution>Voir une solution</button>' : '') +
      '</div>' +
      (ex.indice ? '<p class="hint" data-hint hidden>' + codeInline(ex.indice) + '</p>' : '') +
      '<p class="ex-fb" data-fb role="status"></p>' +
      (ex.expl ? '<div class="sol" data-sol hidden><p>' + codeInline(ex.expl) + '</p></div>' : '') +
      '</section>';
    return h;
  }

  function brancherExo(sec) {
    var id = sec.getAttribute('data-exo'), ex = CH.exercices[id];
    var fb = sec.querySelector('[data-fb]'), sol = sec.querySelector('[data-sol]');
    var btnIndice = sec.querySelector('[data-indice]'), hint = sec.querySelector('[data-hint]');
    if (btnIndice && hint) btnIndice.addEventListener('click', function () { hint.hidden = !hint.hidden; });
    if (ex.type === 'qcm') {
      sec.querySelectorAll('[data-choix]').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = +b.getAttribute('data-choix'), ok = i === ex.bonne;
          sec.querySelectorAll('[data-choix]').forEach(function (x) {
            x.classList.toggle('ok', +x.getAttribute('data-choix') === ex.bonne);
            x.classList.toggle('ko', x === b && !ok);
          });
          fb.textContent = ok ? 'Bonne réponse ✓' : 'Pas tout à fait : la bonne réponse est en vert.';
          fb.className = 'ex-fb ' + (ok ? 'ok' : 'ko');
          if (sol) sol.hidden = false;
          if (ok) { sec.classList.add('is-done'); marquerExo(id); }
        });
      });
      return;
    }
    var taH = sec.querySelector('[data-html]'), taC = sec.querySelector('[data-css]');
    var cadre = sec.querySelector('.web-cadre'), iframe = sec.querySelector('[data-apercu]');
    var liste = sec.querySelector('[data-verifs]');
    function apercu() { iframe.srcdoc = documentApercu(taH.value, taC.value); }
    taH.addEventListener('input', apercu); taC.addEventListener('input', apercu);
    sec.querySelectorAll('[data-largeur]').forEach(function (b) {
      b.addEventListener('click', function () {
        sec.querySelectorAll('[data-largeur]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        cadre.style.maxWidth = b.getAttribute('data-largeur') ? b.getAttribute('data-largeur') + 'px' : '';
      });
    });
    apercu();
    sec.querySelector('[data-verifier]').addEventListener('click', function () {
      apercu();
      /* Laisser le rendu se faire avant de lire les styles calculés. */
      setTimeout(function () {
        var res = evaluerVerifs(iframe.contentDocument, taH.value, taC.value, ex.verifs);
        liste.hidden = false;
        liste.innerHTML = res.map(function (r) {
          return '<li class="' + (r.ok ? 'ok' : 'ko') + '"><span class="mark" aria-hidden="true">' + (r.ok ? '✓' : '✗') + '</span>' + esc(r.msg) + '</li>';
        }).join('');
        var tout = res.every(function (r) { return r.ok; });
        fb.textContent = tout ? 'Tout est bon, exercice réussi ✓' :
          res.filter(function (r) { return r.ok; }).length + ' vérification(s) sur ' + res.length + ' : corrige une chose à la fois, comme avec DevTools.';
        fb.className = 'ex-fb ' + (tout ? 'ok' : 'ko');
        if (tout) { sec.classList.add('is-done'); if (sol) sol.hidden = false; marquerExo(id); }
      }, 60);
    });
    var btnSol = sec.querySelector('[data-solution]');
    if (btnSol) btnSol.addEventListener('click', function () {
      taH.value = ex.solution.html || ''; taC.value = ex.solution.css || '';
      apercu(); if (sol) sol.hidden = false;
      fb.textContent = 'Solution affichée dans les éditeurs : lis-la, puis clique sur Vérifier, ou réinitialise en rechargeant la page pour réessayer seul.';
      fb.className = 'ex-fb';
    });
  }

  /* ---------- QCM chronométré de 40 questions ---------- */
  function evalHTML() {
    return '<article class="page"><p class="kicker">' + esc(CH.code) + '</p>' +
      '<h1>QCM chronométré, 40 questions</h1>' +
      '<p class="lead">Le format type d’une épreuve sans IA : 40 questions sur tout le programme, ' +
      '40 minutes, correction seulement à la fin. Objectif de maîtrise : au moins 16 bonnes réponses, ' +
      'et viser bien au-delà. Ton meilleur score est gardé dans ce navigateur' +
      (etat.best ? ' (actuel : ' + etat.best + ' / 40)' : '') + '.</p>' +
      '<div data-eval><button type="button" class="btn" data-demarrer>Commencer (40 min)</button></div></article>';
  }
  function brancherEval(racine) {
    var zone = racine.querySelector('[data-eval]');
    if (!zone) return;
    zone.querySelector('[data-demarrer]').addEventListener('click', function () {
      var qs = CH.qcm40.slice(), reponses = {}, i = 0, reste = 40 * 60, fini = false;
      var minuteur = setInterval(function () {
        reste--; var t = zone.querySelector('.web-timer');
        if (t) { t.textContent = Math.floor(reste / 60) + ':' + String(reste % 60).padStart(2, '0'); t.classList.toggle('low', reste < 300); }
        if (reste <= 0) terminer();
      }, 1000);
      function question() {
        var q = qs[i];
        var ordre = window.qOrder ? window.qOrder(q.choix) : q.choix.map(function (_, k) { return k; });
        zone.innerHTML = '<div class="web-eval-top"><span>Question ' + (i + 1) + ' / ' + qs.length + '</span>' +
          '<span class="web-timer" role="timer">' + Math.floor(reste / 60) + ':' + String(reste % 60).padStart(2, '0') + '</span></div>' +
          '<p class="ex-q">' + codeInline(q.q) + '</p><div class="choices">' +
          ordre.map(function (k) {
            return '<button type="button" class="choice" data-choix="' + k + '"><span class="mark" aria-hidden="true"></span><span>' + codeInline(q.choix[k]) + '</span></button>';
          }).join('') + '</div>' +
          '<div class="ex-actions"><button type="button" class="btn ghost" data-terminer>Terminer et corriger</button></div>';
        zone.querySelectorAll('[data-choix]').forEach(function (b) {
          b.addEventListener('click', function () {
            reponses[i] = +b.getAttribute('data-choix');
            if (i < qs.length - 1) { i++; question(); } else terminer();
          });
        });
        zone.querySelector('[data-terminer]').addEventListener('click', terminer);
      }
      function terminer() {
        if (fini) return; fini = true; clearInterval(minuteur);
        var score = qs.filter(function (q, k) { return reponses[k] === q.bonne; }).length;
        if (score > etat.best) { etat.best = score; }
        sauver();
        zone.innerHTML = '<p class="web-score">' + score + ' / ' + qs.length + '</p>' +
          '<p>' + (score >= 32 ? 'Excellent : le format est maîtrisé.' :
            score >= 16 ? 'Seuil de maîtrise atteint. Reprends les questions ratées ci-dessous, puis refais une session.' :
            'En dessous du seuil de maîtrise (16). Reprends les leçons des questions ratées, cartes mémoire, puis réessaie.') + '</p>' +
          qs.map(function (q, k) {
            var ok = reponses[k] === q.bonne;
            return '<div class="web-rev' + (ok ? ' ok' : '') + '"><p><strong>' + (k + 1) + '. ' + codeInline(q.q) + '</strong></p>' +
              '<p>' + (ok ? '✓ ' : '✗ Ta réponse : ' + (reponses[k] == null ? 'aucune' : codeInline(q.choix[reponses[k]])) + ' · Bonne réponse : ') +
              codeInline(q.choix[q.bonne]) + '</p><p>' + codeInline(q.expl || '') + '</p></div>';
          }).join('') +
          '<div class="ex-actions"><button type="button" class="btn" data-refaire>Refaire une session</button></div>';
        zone.querySelector('[data-refaire]').addEventListener('click', function () { location.hash = '#accueil'; setTimeout(function () { location.hash = '#qcm40'; }, 30); });
      }
      question();
    });
  }

  /* ---------- Pages ---------- */
  function navHTML() {
    var items = CH.lecons.map(function (l, i) {
      return '<a href="#' + esc(l.id) + '" data-id="' + esc(l.id) + '"><span class="nav-n">' + (i + 1) + '</span><span class="nav-t">' + esc(l.titre) + '</span></a>';
    }).join('');
    if (CH.qcm40) items += '<a href="#qcm40" data-id="qcm40"><span class="nav-n">★</span><span class="nav-t">QCM chronométré 40 questions</span></a>';
    return '<div class="nav-g"><div class="nav-h">' + esc(CH.titre) + '</div>' +
      '<a href="#accueil" data-id="accueil"><span class="nav-n">⌂</span><span class="nav-t">Accueil du chapitre</span></a>' + items + '</div>';
  }
  function accueilHTML() {
    return '<article class="page"><div class="hero"><p class="kicker">' + esc(CH.code) + '</p>' +
      '<h1>' + esc(CH.titre) + '</h1><p class="lead">' + esc(CH.lead) + '</p></div>' +
      '<ul class="skills">' + CH.lecons.map(function (l, i) {
        var fait = !!etat.lessons[CH.id + ':' + l.id];
        return '<li class="skill' + (fait ? ' is-done' : '') + '"><a href="#' + esc(l.id) + '">' +
          '<span class="sk-n">' + (i + 1) + '</span><span class="sk-t">' + esc(l.titre) + '</span>' +
          '<span class="sk-l">' + esc(l.skill) + ' · ' + l.exos.length + ' exercices</span></a></li>';
      }).join('') +
      (CH.qcm40 ? '<li class="skill"><a href="#qcm40"><span class="sk-n">★</span><span class="sk-t">QCM chronométré, 40 questions</span><span class="sk-l">Format épreuve sans IA, 40 minutes, correction à la fin' + (etat.best ? ' · meilleur score ' + etat.best + ' / 40' : '') + '</span></a></li>' : '') +
      '</ul>' +
      '<aside class="note convention"><div class="note-h">Programme et sources</div><div class="note-b">' +
      '<p>Cette matière suit le programme de développement d’interface web du BUT Informatique, premier semestre (R1.02) : ' +
      'HTML sémantique et CSS, sans JavaScript (il arrive au semestre suivant). Les notions, le vocabulaire et les formats ' +
      'd’épreuves sont ceux enseignés en cours ; pour aller plus loin, les références de fond sont MDN Web Docs (Mozilla) ' +
      'et les spécifications WHATWG HTML et W3C CSS. Si ton programme diffère légèrement, ce sont tes supports de cours qui font foi.</p>' +
      '</div></aside></article>';
  }
  function leconHTML(l, idx) {
    var prev = idx > 0 ? CH.lecons[idx - 1] : null;
    var next = idx < CH.lecons.length - 1 ? CH.lecons[idx + 1] : null;
    return '<article class="page"><p class="kicker">' + esc(CH.code) + ' · Leçon ' + (idx + 1) + '</p>' +
      '<h1>' + esc(l.titre) + '</h1><p class="lead">' + esc(l.skill) + '</p>' +
      '<div class="body">' + l.corps + '</div>' +
      '<div class="practice"><h2>À toi de jouer</h2>' + l.exos.map(exoHTML).join('') + '</div>' +
      '<div class="finish"><button type="button" class="btn" data-finir>Marquer la leçon comme terminée</button></div>' +
      '<nav class="pager" aria-label="Navigation">' +
      (prev ? '<a href="#' + esc(prev.id) + '"><span>Précédent</span>' + esc(prev.titre) + '</a>' : '<a href="#accueil"><span>Retour</span>Accueil du chapitre</a>') +
      (next ? '<a class="next" href="#' + esc(next.id) + '"><span>Suivant</span>' + esc(next.titre) + '</a>' :
        CH.qcm40 ? '<a class="next" href="#qcm40"><span>Pour finir</span>QCM chronométré</a>' :
        '<a class="next" href="index.html"><span>Pour finir</span>Retour à la matière web</a>') +
      '</nav></article>';
  }

  app.innerHTML =
    '<a class="skip" href="#main">Aller au contenu</a>' +
    '<header class="top"><button type="button" id="menu-btn" class="icon-btn" aria-label="Sommaire">☰</button>' +
    '<a class="brand" href="index.html"><span class="brand-mark">&lt;/&gt;</span>Web <small>R1.02</small></a>' +
    '<div class="meter" aria-hidden="true"><i></i></div><span class="prog-txt"></span>' +
    '<span class="tools"><button type="button" id="theme-btn" class="icon-btn" aria-label="Changer le thème" title="Thème clair / sombre">◐</button></span></header>' +
    '<div class="shell"><nav id="side" class="side nav" aria-label="Sommaire">' + navHTML() + '</nav>' +
    '<div class="scrim"></div><main id="main" tabindex="-1"></main></div>';
  document.getElementById('theme-btn').addEventListener('click', function () { if (window.cycleTheme) cycleTheme(); });
  var menuBtn = document.getElementById('menu-btn');
  menuBtn.addEventListener('click', function () { document.body.classList.toggle('drawer-open'); });
  app.querySelector('.scrim').addEventListener('click', function () { document.body.classList.remove('drawer-open'); });

  function rendre() {
    var id = (location.hash || '#accueil').slice(1);
    var main = document.getElementById('main');
    var idx = CH.lecons.findIndex(function (l) { return l.id === id; });
    if (id === 'qcm40' && CH.qcm40) { main.innerHTML = evalHTML(); brancherEval(main); }
    else if (idx >= 0) {
      main.innerHTML = leconHTML(CH.lecons[idx], idx);
      main.querySelectorAll('[data-exo]').forEach(brancherExo);
      var bf = main.querySelector('[data-finir]');
      if (bf) bf.addEventListener('click', function () {
        marquerLecon(CH.lecons[idx].id);
        bf.textContent = 'Leçon terminée ✓'; bf.disabled = true;
      });
    } else { id = 'accueil'; main.innerHTML = accueilHTML(); }
    document.querySelectorAll('.nav a').forEach(function (a) {
      a.setAttribute('aria-current', a.getAttribute('data-id') === id ? 'page' : 'false');
    });
    document.body.classList.remove('drawer-open');
    sauver();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', rendre);
  rendre();
})();
