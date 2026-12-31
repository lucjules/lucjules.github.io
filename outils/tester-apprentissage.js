/* Test de la couche apprentissage : répétition espacée Leitner, journal
   d'erreurs, maîtrise graduée, résumé, effacement par matière.
   Le module est chargé avec un localStorage simulé, sans navigateur. */
'use strict';
const assert = require('assert');
const store = {};
global.localStorage = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; }
};
const A = require('../assets/apprentissage.js');
const J = 86400000, t0 = new Date('2026-01-05T10:00:00').getTime();
let n = 0;
function ok(cond, msg) { assert(cond, msg); n++; }

// Répétition espacée : niveaux et échéances croissantes
let c = A.noterCarte('sql', 'Clé primaire ?', 'Identifiant unique', true, t0);
ok(c.niveau === 1 && c.echeance > t0 && c.echeance <= t0 + J, 'niveau 1, échéance demain');
ok(A.cartesDues('sql', t0).length === 0, 'pas due le jour même après réussite');
ok(A.cartesDues('sql', t0 + J).length === 1, 'due le lendemain');
c = A.noterCarte('sql', 'Clé primaire ?', 'Identifiant unique', true, t0 + J);
ok(c.niveau === 2, 'niveau 2 après 2e réussite');
ok(A.cartesDues('sql', t0 + 2 * J).length === 0 && A.cartesDues('sql', t0 + 4 * J).length === 1, 'intervalle de 3 jours au niveau 2');
c = A.noterCarte('sql', 'Clé primaire ?', 'Identifiant unique', false, t0 + 4 * J);
ok(c.niveau === 1 && c.echecs === 1 && c.reussites === 2, 'échec : retour niveau 1, compteurs');
for (let i = 0; i < 8; i++) c = A.noterCarte('sql', 'Clé primaire ?', 'Identifiant unique', true, t0 + (5 + i) * J);
ok(c.niveau === 5, 'niveau plafonné à 5 (maîtrisée)');
ok(A.INTERVALLES.length === 6 && A.NIVEAUX.length === 6, '6 niveaux gradués');

// Journal d'erreurs : entrée, compteur, sortie après réussite
A.noterErreur('web', 'Flexbox', 'web/mise-en-page.html#flex', t0);
A.noterErreur('web', 'Flexbox', 'web/mise-en-page.html#flex', t0 + 1000);
ok(A.erreurs('web').length === 1 && A.erreurs('web')[0].echecs === 2, 'une entrée, deux échecs');
A.noterErreur('algo', 'Boucles', 'algo/cycle1.html', t0);
ok(A.erreurs().length === 2, 'journal toutes matières');
ok(A.reussirExercice('web', 'Flexbox', 'web/mise-en-page.html#flex') === 1 && A.erreurs('web').length === 0, 'sortie du journal après réussite');
ok(A.reussirExercice('web', 'Flexbox', 'web/mise-en-page.html#flex') === 0, 'réussite sans entrée : rien à retirer');

// Maîtrise et résumé
A.noterCarte('maths', 'PGCD ?', 'Plus grand diviseur commun', false, t0);
const m = A.maitrise('sql');
ok(m.total === 1 && m.parNiveau[5] === 1, 'maîtrise graduée par niveau');
const r = A.resume(t0);
ok(r.erreurs === 1 && r.parMatiere.maths.dues === 1 && r.parMatiere.algo.erreurs === 1, 'résumé par matière');

// Effacement par matière, sans toucher aux autres
A.effacerMatiere('sql');
ok(A.maitrise('sql').total === 0 && A.maitrise('maths').total === 1, 'effacement ciblé');
ok(JSON.parse(store['apprentissage-v1']).erreurs.length === 1, 'clé apprentissage-v1 persistée');

console.log('tester-apprentissage : ' + n + ' vérifications OK');
