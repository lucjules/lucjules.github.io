/* Couche apprentissage, 100 % locale au navigateur :
   - répétition espacée des cartes mémoire (boîtes de Leitner, intervalles croissants) ;
   - journal d'erreurs : un exercice raté y entre, il en sort après réussite ;
   - maîtrise graduée (niveau 0 à 5) au lieu de « réussi une fois » ;
   - données pour la page « Aujourd'hui » et la révision express.
   Aucune date d'épreuve, rien ne part sur un serveur : chaque visiteur a ses données.
   Clé unique « apprentissage-v1 », les clés existantes ne sont pas touchées. */
(function (global) {
  'use strict';
  var CLE = 'apprentissage-v1';
  var INTERVALLES = [0, 1, 3, 7, 14, 30]; // jours avant la prochaine révision, par niveau
  var NIVEAUX = ['Nouvelle', 'Fragile', 'En cours', 'Solide', 'Ancrée', 'Maîtrisée'];
  var MATIERES = { algo: 'Algorithmique', systeme: 'Système', sql: 'Bases de données', management: 'Management', maths: 'Mathématiques', web: 'Développement web', archi: 'Architecture', anglais: 'Anglais technique', communication: 'Communication' };

  function jour(ts) { var d = new Date(ts || Date.now()); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function vide() { return { cartes: {}, erreurs: [] }; }
  function lire() {
    try {
      var d = JSON.parse(global.localStorage.getItem(CLE) || 'null');
      if (d && typeof d === 'object' && d.cartes && Array.isArray(d.erreurs)) return d;
    } catch (e) {}
    return vide();
  }
  function sauver(d) { try { global.localStorage.setItem(CLE, JSON.stringify(d)); } catch (e) {} }
  function cleCarte(matiere, recto) { return matiere + '|' + recto; }

  /* Noter une carte : su -> niveau supérieur et échéance repoussée ;
     pas su -> retour au niveau 1, à revoir demain (et aujourd'hui dans la file). */
  function noterCarte(matiere, recto, verso, su, maintenant) {
    var d = lire(), k = cleCarte(matiere, recto);
    var c = d.cartes[k] || { matiere: matiere, recto: recto, verso: verso || '', niveau: 0, echeance: 0, revues: 0, reussites: 0, echecs: 0 };
    if (verso) c.verso = verso;
    c.revues++;
    if (su) { c.reussites++; c.niveau = Math.min(INTERVALLES.length - 1, c.niveau + 1); }
    else { c.echecs++; c.niveau = Math.min(c.niveau, 1); }
    c.echeance = jour(maintenant) + INTERVALLES[c.niveau] * 86400000;
    c.derniere = maintenant || Date.now();
    d.cartes[k] = c; sauver(d);
    return c;
  }
  function etatCarte(matiere, recto) { return lire().cartes[cleCarte(matiere, recto)] || null; }
  /* Cartes dues : jamais vues (si on connaît le paquet) ou échéance atteinte. */
  function cartesDues(matiere, maintenant) {
    var limite = jour(maintenant) + 86399999;
    return Object.keys(lire().cartes).map(function (k) { return lire().cartes[k]; })
      .filter(function (c) { return (!matiere || c.matiere === matiere) && c.echeance <= limite; })
      .sort(function (a, b) { return a.echeance - b.echeance || a.niveau - b.niveau; });
  }
  function maitrise(matiere) {
    var cs = Object.keys(lire().cartes).map(function (k) { return lire().cartes[k]; })
      .filter(function (c) { return !matiere || c.matiere === matiere; });
    var par = [0, 0, 0, 0, 0, 0];
    cs.forEach(function (c) { par[Math.max(0, Math.min(5, c.niveau))]++; });
    return { total: cs.length, parNiveau: par, dues: cartesDues(matiere).length };
  }

  /* Journal d'erreurs : une entrée par exercice (matière + page + notion). */
  function idErreur(matiere, url, notion) { return matiere + '|' + url + '|' + notion; }
  function noterErreur(matiere, notion, url, maintenant) {
    if (!notion) return null;
    var d = lire(), id = idErreur(matiere, url, notion), t = maintenant || Date.now();
    var e = null;
    d.erreurs.forEach(function (x) { if (x.id === id) e = x; });
    if (!e) { e = { id: id, matiere: matiere, notion: notion, url: url, echecs: 0, premier: t, dernier: t }; d.erreurs.push(e); }
    e.echecs++; e.dernier = t;
    d.erreurs.sort(function (a, b) { return b.dernier - a.dernier; });
    if (d.erreurs.length > 200) d.erreurs.length = 200;
    sauver(d);
    return e;
  }
  function reussirExercice(matiere, notion, url) {
    var d = lire(), id = idErreur(matiere, url, notion), avant = d.erreurs.length;
    d.erreurs = d.erreurs.filter(function (x) { return x.id !== id; });
    if (d.erreurs.length !== avant) sauver(d);
    return avant - d.erreurs.length;
  }
  function erreurs(matiere) {
    return lire().erreurs.filter(function (e) { return !matiere || e.matiere === matiere; });
  }
  function effacerMatiere(matiere) {
    var d = lire();
    Object.keys(d.cartes).forEach(function (k) { if (d.cartes[k].matiere === matiere) delete d.cartes[k]; });
    d.erreurs = d.erreurs.filter(function (e) { return e.matiere !== matiere; });
    sauver(d);
  }
  function resume(maintenant) {
    var par = {};
    Object.keys(MATIERES).forEach(function (m) {
      par[m] = { nom: MATIERES[m], dues: cartesDues(m, maintenant).length, erreurs: erreurs(m).length, maitrise: maitrise(m) };
    });
    return { parMatiere: par, dues: cartesDues(null, maintenant).length, erreurs: erreurs().length };
  }

  var API = {
    CLE: CLE, INTERVALLES: INTERVALLES, NIVEAUX: NIVEAUX, MATIERES: MATIERES,
    noterCarte: noterCarte, etatCarte: etatCarte, cartesDues: cartesDues, maitrise: maitrise,
    noterErreur: noterErreur, reussirExercice: reussirExercice, erreurs: erreurs,
    effacerMatiere: effacerMatiere, resume: resume, lire: lire
  };
  global.Apprentissage = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;

  /* --- Branchement automatique sur les exercices des pages de cours ---
     On observe les retours affichés par les moteurs d'exercices : un retour
     « ko » fait entrer l'exercice au journal, un retour « ok » l'en fait sortir.
     La notion est le titre de section le plus proche, le lien pointe sur la page. */
  if (!global.document || !global.location) return;
  var CHEMINS = [['algo/', 'algo'], ['systeme/', 'systeme'], ['sql/', 'sql'], ['management/', 'management'], ['maths/', 'maths'], ['web/', 'web'], ['architecture/', 'archi'], ['anglais/', 'anglais'], ['communication/', 'communication']];
  function matierePage() {
    var p = global.location.pathname;
    for (var i = 0; i < CHEMINS.length; i++) if (p.indexOf('/' + CHEMINS[i][0]) >= 0 || p.indexOf(CHEMINS[i][0]) === 0) return CHEMINS[i][1];
    return null;
  }
  function notionDe(el) {
    var zone = el.closest ? el.closest('section,article,.lecon,.exo,.card,main') : null;
    var h = zone && zone.querySelector('h1,h2,h3,h4');
    var t = h ? h.textContent.replace(/\s+/g, ' ').trim() : '';
    return (t || global.document.title.split('·')[0]).trim().slice(0, 120);
  }
  function urlPage(el) {
    var zone = el.closest ? el.closest('[id]') : null;
    var base = global.location.pathname.replace(/^\//, '');
    return base + (zone && zone.id ? '#' + zone.id : global.location.hash || '');
  }
  var vus = {};
  function traiter(el, ok) {
    var m = matierePage(); if (!m) return;
    var notion = notionDe(el), url = urlPage(el), id = idErreur(m, url, notion) + '|' + ok;
    var t = Date.now();
    if (vus[id] && t - vus[id] < 3000) return; // même retour réaffiché
    vus[id] = t;
    if (ok) reussirExercice(m, notion, url); else noterErreur(m, notion, url);
  }
  function scanner(racine) {
    if (!racine.querySelectorAll) return;
    racine.querySelectorAll('.fb b.ko,.fb b.ok').forEach(function (b) { traiter(b, b.classList.contains('ok')); });
    racine.querySelectorAll('.fb,.feedback,.msg').forEach(function (f) {
      var t = f.textContent || '';
      if (/^\s*(Pas encore|Incorrect|Raté|Faux\b|Ce n'est pas)/.test(t)) traiter(f, false);
      else if (/^\s*(Exact|Bonne réponse|Bravo|Correct)/.test(t)) traiter(f, true);
    });
  }
  function demarrer() {
    if (!matierePage() || !global.MutationObserver) return;
    new MutationObserver(function (muts) {
      muts.forEach(function (mu) {
        mu.addedNodes.forEach(function (n) { if (n.nodeType === 1) scanner(n); });
        if (mu.type === 'attributes' && mu.target.nodeType === 1) scanner(mu.target);
      });
    }).observe(global.document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }
  if (global.document.readyState === 'loading') global.document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})(typeof window !== 'undefined' ? window : globalThis);
