/* Test du plan complet : architecture, management production, anglais,
   communication, épreuves, glossaire, amorces S2. Présence, cartes,
   liens internes et absence de dates personnelles. */
'use strict';
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
let n = 0, echecs = 0;
function ok(cond, msg) { n++; if (!cond) { echecs++; console.log('  ÉCHEC ' + msg); } }
const pages = ['architecture/index.html', 'architecture/codage.html', 'architecture/adressage-bus.html',
  'architecture/processeur-memoire.html', 'management/production.html',
  'anglais/index.html', 'anglais/vocabulaire-technique.html', 'anglais/presentation-documentation.html',
  'communication/index.html', 'communication/redaction-recherche.html', 'communication/equipe-soutenance.html',
  'epreuves.html', 'glossaire.html', 's2.html', 'aujourd-hui.html'];
pages.forEach(p => ok(fs.existsSync(path.join(R, p)), p + ' présent'));
// cartes des nouvelles matières
global.window = { CARTES_DONNEES: {} };
['archi', 'anglais', 'communication'].forEach(m => {
  require(path.join(R, 'assets/cartes-' + m + '.js'));
  const c = global.window.CARTES_DONNEES[m] || [];
  ok(c.length >= 24 && c.every(x => x.f && x.v), 'cartes ' + m + ' : ' + c.length);
  ok(new Set(c.map(x => x.f)).size === c.length, 'cartes ' + m + ' : rectos uniques');
});
// aucune date personnelle, aucun lien mort dans les nouvelles pages
pages.forEach(p => {
  const h = fs.readFileSync(path.join(R, p), 'utf8');
  ok(!/\b(4|8|11|15|18|22) janvier\b/.test(h), p + ' : aucune échéance personnelle');
  const dir = path.dirname(path.join(R, p));
  (h.match(/(?:href|src)="([^"#]+)"/g) || []).forEach(a => {
    const u = a.replace(/^(?:href|src)="/, '').replace(/"$/, '').split('#')[0];
    if (/^(https?:|mailto:|data:)/.test(u) || !u) return;
    ok(fs.existsSync(path.resolve(dir, u)), p + ' -> ' + u);
  });
});
// compteurs et branchements
ok(fs.readFileSync(path.join(R, 'index.html'), 'utf8').includes('9 matières · 28 chapitres'), 'compteur accueil 9 matières 28 chapitres');
const cours = fs.readFileSync(path.join(R, 'cours.html'), 'utf8');
['architecture/index.html', 'anglais/index.html', 'communication/index.html', 'epreuves.html', 'glossaire.html', 's2.html']
  .forEach(u => ok(cours.includes(u), 'cours.html lie ' + u));
ok((fs.readFileSync(path.join(R, 'sitemap.xml'), 'utf8').match(/<loc>/g) || []).length === 16, 'sitemap 16 adresses');
console.log('tester-plan-complet : ' + n + ' vérifications, ' + echecs + ' échec(s)');
process.exit(echecs ? 1 : 0);
