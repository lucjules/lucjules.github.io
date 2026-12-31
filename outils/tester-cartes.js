/* Vérifie les cartes mémoire algo/système/SQL/management (PR7). */
'use strict';
const fs = require('fs');
const path = require('path');
const racine = path.join(__dirname, '..');
global.window = {};
const donnees = require(path.join(racine, 'assets', 'cartes-donnees.js'));
let erreurs = 0;
function ok(cond, msg) { if (!cond) { erreurs++; console.error('ÉCHEC : ' + msg); } }
for (const mat of ['algo', 'systeme', 'sql', 'management', 'web']) {
  const cartes = donnees[mat] || [];
  ok(cartes.length >= 30, mat + ' : au moins 30 cartes (' + cartes.length + ')');
  const rectos = new Set();
  for (const c of cartes) {
    ok(c.f && c.f.trim().length > 3, mat + ' : recto non vide');
    ok(c.v && c.v.trim().length >= 3, mat + ' : verso non vide pour « ' + c.f + ' »');
    ok(!rectos.has(c.f), mat + ' : doublon de recto « ' + c.f + ' »');
    rectos.add(c.f);
  }
  const hub = fs.readFileSync(path.join(racine, mat, 'index.html'), 'utf8');
  ok(hub.includes('data-cartes="' + mat + '"'), mat + ' : section cartes dans le hub');
  ok(hub.includes('cartes-donnees.js') && hub.includes('assets/cartes.js'), mat + ' : scripts cartes chargés');
  ok(hub.includes('cartes.css'), mat + ' : style cartes chargé');
  console.log(mat + ' : ' + cartes.length + ' cartes');
}
const moteur = fs.readFileSync(path.join(racine, 'assets', 'cartes.js'), 'utf8');
ok(!/mdb1-v2|outils-fond-v1/.test(moteur), 'clés maths/outils intactes');
if (erreurs) { console.error(erreurs + ' erreur(s)'); process.exit(1); }
console.log('tester-cartes : OK');
