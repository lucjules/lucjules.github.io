/* Vérifie le précache sélectif du service worker et l'alignement de Filon Infini.
   Lancer : node outils/tester-performance.js (depuis la racine du site) */
const fs = require('fs');
const path = require('path');
const RACINE = path.resolve(__dirname, '..');
let echecs = 0;
const ok = (cond, msg) => { console.log((cond ? 'OK  ' : 'ÉCHEC ') + msg); if (!cond) echecs++; };

const sw = fs.readFileSync(path.join(RACINE, 'sw.js'), 'utf8');
const bloc = sw.match(/const FICHIERS = \[([\s\S]*?)\];/)[1];
const fichiers = [...bloc.matchAll(/'([^']+)'/g)].map(m => m[1]).filter(f => f !== './');
const poids = fichiers.reduce((n, f) => n + fs.statSync(path.join(RACINE, f)).size, 0);

/* Seuils relevés le 1er janvier 2027 : le site est passé à 9 matières, la
   coquille régénérée par construire.js compte 67 fichiers. Reste très loin
   des 128 fichiers et 5 731 Ko d'avant le précache sélectif. */
ok(fichiers.length < 75, 'précache sélectif : ' + fichiers.length + ' fichiers (avant : 128)');
ok(poids < 850 * 1024, 'précache léger : ' + Math.round(poids / 1024) + ' Ko (avant : 5 731 Ko)');
ok(!fichiers.some(f => f.startsWith('jeux/')), 'aucun jeu précaché');
ok(!fichiers.includes('assets/recherche-index.js'), 'index de recherche non précaché');
ok(!fichiers.some(f => f.endsWith('.zip')), 'aucune archive zip précachée');
ok(!fichiers.some(f => /-(cyrillic|greek|vietnamese)/.test(f)), 'subsets de polices inutiles exclus');
ok(fichiers.includes('index.html') && fichiers.includes('cours.html') && fichiers.includes('maths/index.html'),
  'coquille du site précachée (accueils et hubs)');
ok(sw.includes("CACHE_VISITE = 'mes-cours-visite'"), 'cache à la demande persistant présent');
/* Bug cartes du 1er janvier 2027 : le bloc généré de sw.js était périmé,
   cartes.css/cartes.js/apprentissage.js et les nouveaux hubs hors précache,
   dossiers web/architecture/anglais/communication non gérés. */
for (const f of ['assets/cartes.css', 'assets/cartes.js', 'assets/apprentissage.js', 'assets/aujourdhui.js',
  'web/index.html', 'architecture/index.html', 'anglais/index.html', 'communication/index.html', 'aujourd-hui.html']) {
  ok(fichiers.includes(f), 'précache à jour : ' + f);
}
for (const d of ['web', 'architecture', 'anglais', 'communication']) {
  ok(sw.includes('"' + d + '"'), 'dossier géré par le service worker : ' + d);
}
ok(sw.includes('purgerCoquilleVisitee'), 'ancienne coquille purgée du cache visité à l\'activation');
ok(/k !== CACHE_VISITE/.test(sw), 'le cache visité survit à l\'activation');
ok((sw.match(/console\.warn/g) || []).length >= 2, 'échecs de cache visibles en console');

const construire = fs.readFileSync(path.join(RACINE, 'outils/construire.js'), 'utf8');
ok(construire.includes('function estEssentiel'), 'construire.js régénère le précache sélectif');

const filon = fs.readFileSync(path.join(RACINE, 'jeux/filon-infini/index.html'), 'utf8');
ok(filon.includes('rel="manifest"'), 'Filon Infini : manifest lié');
ok(filon.includes("serviceWorker.register('../../sw.js')"), 'Filon Infini : service worker enregistré');
const manifest = JSON.parse(fs.readFileSync(path.join(RACINE, 'jeux/filon-infini/manifest.webmanifest'), 'utf8'));
ok(manifest.name.includes('Filon Infini') && manifest.icons.length >= 2, 'Filon Infini : manifest valide');

console.log(echecs ? echecs + ' échec(s)' : 'Tout est vert.');
process.exit(echecs ? 1 : 0);
