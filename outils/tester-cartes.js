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
/* Bug du 31 décembre 2026 : carte en <button> effondrée en petit carré sur
   mobile et aucun retournement animé. Même structure que les cartes maths. */
ok(!/<button[^>]*fcard-hub/.test(moteur), 'la carte n\'est pas un <button>');
ok(moteur.includes('cartes-wrap') && moteur.includes('role="button"'), 'enveloppe + carte en div role=button');
ok(moteur.includes("classList.toggle('flip'"), 'retournement en place par bascule de classe');
const corpsRetourner = (moteur.match(/function retourner\(\) \{([\s\S]*?)\n    \}/) || [])[1] || '';
ok(corpsRetourner && !/rendre\(\)|innerHTML/.test(corpsRetourner), 'le clic ne reconstruit pas la carte');
const style = fs.readFileSync(path.join(racine, 'assets', 'cartes.css'), 'utf8');
ok(/\.cartes-wrap\{[^}]*perspective:/.test(style), 'perspective sur l\'enveloppe');
ok(/\.fcard-hub\{[^}]*min-height:(2[4-9][0-9]|[3-9][0-9][0-9])px/.test(style), 'hauteur minimale de carte suffisante');
ok(/\.fcard-hub \.face\{[^}]*position:absolute;inset:0/.test(style), 'faces plein cadre');
ok(/backface-visibility:hidden/.test(style) && /transition:transform/.test(style), 'faces masquées au dos + transition');
ok(/\.fcard-hub\.flip \.back\{transform:rotateY\(0\)\}/.test(style), 'verso visible après retournement');
if (erreurs) { console.error(erreurs + ' erreur(s)'); process.exit(1); }
console.log('tester-cartes : OK');
