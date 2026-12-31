// Vérifie le chapitre « DS machine et agrégations » (algo/ds-machine.html) :
// leçons, exercices de code exécutés par le moteur ExAlgo partagé
// (chaque solution passe tous ses tests, chaque code de départ échoue),
// traces calculées par l'interpréteur, DS blanc et barème, branchement
// hub/cours/sauvegarde/cartes. Sans navigateur.
'use strict';
const fs = require('fs');
const path = require('path');
const racine = path.join(__dirname, '..');
let echecs = 0;
function ok(cond, msg) { if (!cond) { echecs++; console.error('ÉCHEC : ' + msg); } }

global.Exalgo = require(path.join(racine, 'assets', 'exalgo-moteur.js'));
const html = fs.readFileSync(path.join(racine, 'algo', 'ds-machine.html'), 'utf8');
const m = html.match(/<script>([\s\S]*)<\/script>/);
ok(!!m, 'ds-machine : script présent');
const mod = { exports: {} };
new Function('module', 'exports', 'Exalgo', m[1])(mod, mod.exports, global.Exalgo);
const P = mod.exports;

ok(P.LESSONS.length === 7, '7 leçons (' + P.LESSONS.length + ')');
const vus = new Set();
for (const l of P.LESSONS) {
  ok(l.id && l.title && l.skill && l.lead, l.id + ' : titre, compétence, intro');
  const corps = l.body();
  ok(corps.length > 1200, l.id + ' : cours substantiel (' + corps.length + ' caractères)');
  ok(!/\b20(2[5-9]|3\d)\b/.test(corps + l.title + l.lead), l.id + ' : aucune date personnelle');
  ok(Array.isArray(l.ex) && l.ex.length >= 3, l.id + ' : exercices rattachés');
  for (const e of l.ex) { ok(!!P.EX[e], l.id + '/' + e + ' : exercice défini'); ok(!vus.has(e), e + ' : rattaché une seule fois'); vus.add(e); }
}
let nbQcm = 0, nbCode = 0, nbTrace = 0;
const positions = [0, 0, 0, 0];
for (const [id, ex] of Object.entries(P.EX)) {
  if (ex.type === 'qcm') {
    nbQcm++;
    ok(ex.q && ex.choices.length === 4 && ex.answer >= 0 && ex.answer < 4, id + ' : QCM valide');
    ok(new Set(ex.choices).size === 4, id + ' : choix distincts');
    ok(!!ex.why, id + ' : explication');
    positions[P.qOrder(id, 4, ex.answer).indexOf(ex.answer)]++;
  } else if (ex.type === 'code') {
    nbCode++;
    ok(ex.title && ex.prompt && ex.starter && ex.solution && ex.hint, id + ' : titre, consigne, départ, solution, indice');
    ok(Array.isArray(ex.tests) && ex.tests.length >= 2, id + ' : au moins 2 tests automatiques');
    for (const t of ex.tests) ok(t.label && t.call && Array.isArray(t.args) && 'expect' in t, id + ' : test « ' + t.label + ' » complet');
  } else if (ex.type === 'trace') {
    nbTrace++;
    ok(ex.title && ex.prompt && ex.program && Array.isArray(ex.vars) && ex.vars.length >= 2, id + ' : trace complète');
  } else ok(false, id + ' : type connu (' + ex.type + ')');
}
ok(nbTrace >= 6, 'au moins 6 traces nouvelles (' + nbTrace + ')');
ok(Math.max(...positions) - Math.min(...positions) <= 4, 'bonnes réponses réparties à l’écran : ' + positions.join('/'));
ok(P.DS.reduce((s, d) => s + d.pts, 0) === 20, 'DS blanc : barème total 20 points');
for (const d of P.DS) ok(!!P.EX[d.id] && d.pts > 0 && d.titre, 'DS/' + d.id + ' : exercice et points');

// Branchement dans le site
const hub = fs.readFileSync(path.join(racine, 'algo', 'index.html'), 'utf8');
ok(hub.includes('href="ds-machine.html"') && hub.includes('data-prog="algo/ds-machine"'), 'hub algo : carte DS machine');
const cours = fs.readFileSync(path.join(racine, 'cours.html'), 'utf8');
ok(cours.includes('algo/ds-machine') && cours.includes('5 chapitres'), 'cours : algo 5 chapitres, progression branchée');
const index = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
ok(index.includes('9 matières') && index.includes('28 chapitres'), 'index : compteurs 9 matières, 28 chapitres');
const sauv = fs.readFileSync(path.join(racine, 'assets', 'sauvegarde.js'), 'utf8');
ok((sauv.match(/exalgo-ds-v1/g) || []).length >= 2, 'sauvegarde : clé exalgo-ds-v1 en liste blanche et par matière');
ok(html.includes("hub:algo/ds-machine") && html.includes('exalgo-moteur.js'), 'page : progression hub et moteur partagé');
global.window = {};
require(path.join(racine, 'assets', 'cartes-donnees.js'));
ok(window.CARTES_DONNEES.algo.length >= 40, 'cartes algo : au moins 40 (' + window.CARTES_DONNEES.algo.length + ')');

(async () => {
  for (const [id, ex] of Object.entries(P.EX)) {
    if (ex.type === 'code') {
      const sol = await P.runCodeTests(ex, ex.solution);
      ok(sol.ok, id + ' : la solution passe tous ses tests' + (sol.ok ? '' : ' — ' + JSON.stringify(sol)));
      const dep = await P.runCodeTests(ex, ex.starter);
      ok(!dep.ok, id + ' : le code de départ ne passe pas déjà tout');
    } else if (ex.type === 'trace') {
      try {
        const tr = await P.expectedTrace(ex);
        ok(tr.rows.length >= 5, id + ' : trace calculée (' + tr.rows.length + ' lignes)');
        ok(tr.vars.join(',') === ex.vars.join(','), id + ' : colonnes demandées présentes');
      } catch (e) { ok(false, id + ' : trace calculable — ' + e.message); }
    }
  }
  console.log('algo DS machine : ' + P.LESSONS.length + ' leçons, ' + P.EX_IDS.length + ' exercices (' +
    nbQcm + ' QCM, ' + nbCode + ' code testé, ' + nbTrace + ' traces), DS blanc 20 points');
  if (echecs) { console.error(echecs + ' échec(s)'); process.exit(1); }
  console.log('tester-algo-ds : tout passe');
})();
