/* Service worker : rend le site installable et disponible hors ligne.
   Toutes les pages sont mises en cache dès la première visite ; ensuite, le réseau est
   essayé d'abord (pour avoir la dernière version) et le cache sert de secours.
   VERSION et FICHIERS sont générés par outils/construire.js : ne pas les modifier à la main. */
// <généré>
const VERSION = '88136827a3';
const FICHIERS = [
  './',
  '404.html',
  'algo/cycle1.html',
  'algo/cycle2.html',
  'algo/cycle3.html',
  'algo/cycle4.html',
  'algo/index.html',
  'algo/ressources-cycle3/Cycle3.zip',
  'algo/ressources-cycle3/analyseTableaux.zip',
  'algo/ressources-cycle4/Statuettes.zip',
  'assets/algo.css',
  'assets/apple-touch-icon.png',
  'assets/base.css',
  'assets/common.js',
  'assets/favicon.svg',
  'assets/fonts/atkinson-hyperlegible-400-latin-ext.woff2',
  'assets/fonts/atkinson-hyperlegible-400-latin.woff2',
  'assets/fonts/atkinson-hyperlegible-700-latin-ext.woff2',
  'assets/fonts/atkinson-hyperlegible-700-latin.woff2',
  'assets/fonts/atkinson-hyperlegible-italic-400-latin-ext.woff2',
  'assets/fonts/atkinson-hyperlegible-italic-400-latin.woff2',
  'assets/fonts/bricolage-grotesque-latin-ext.woff2',
  'assets/fonts/bricolage-grotesque-latin.woff2',
  'assets/fonts/bricolage-grotesque-vietnamese.woff2',
  'assets/fonts/fonts.css',
  'assets/fonts/jetbrains-mono-cyrillic-ext.woff2',
  'assets/fonts/jetbrains-mono-cyrillic.woff2',
  'assets/fonts/jetbrains-mono-greek.woff2',
  'assets/fonts/jetbrains-mono-latin-ext.woff2',
  'assets/fonts/jetbrains-mono-latin.woff2',
  'assets/fonts/jetbrains-mono-vietnamese.woff2',
  'assets/hub.css',
  'assets/hub.js',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/icon-maskable-512.png',
  'assets/management.css',
  'assets/maths.css',
  'assets/recherche-index.js',
  'assets/recherche.js',
  'assets/sae103.css',
  'assets/sauvegarde.js',
  'assets/sql-moteur.js',
  'assets/sql.css',
  'assets/systeme.css',
  'cours.html',
  'index.html',
  'jeux/filon-infini/index.html',
  'jeux/mine-clic/icones/icone-192.png',
  'jeux/mine-clic/icones/icone-512.png',
  'jeux/mine-clic/icones/icone-apple-180.png',
  'jeux/mine-clic/icones/icone-masquable-512.png',
  'jeux/mine-clic/index.html',
  'jeux/mine-clic/js/donnees.js',
  'jeux/mine-clic/js/jeu.js',
  'jeux/mine-clic/js/textures.js',
  'jeux/mine-clic/manifest.webmanifest',
  'jeux/mine-clic/polices/pixelify-sans-latin-ext.woff2',
  'jeux/mine-clic/polices/pixelify-sans-latin.woff2',
  'jeux/mine-clic/style.css',
  'jeux/voie-libre/icones/icone-192.png',
  'jeux/voie-libre/icones/icone-512.png',
  'jeux/voie-libre/icones/icone-apple-180.png',
  'jeux/voie-libre/icones/icone-masquable-512.png',
  'jeux/voie-libre/index.html',
  'jeux/voie-libre/js/audio.js',
  'jeux/voie-libre/js/controles.js',
  'jeux/voie-libre/js/course.js',
  'jeux/voie-libre/js/donnees.js',
  'jeux/voie-libre/js/hasard.js',
  'jeux/voie-libre/js/interface.js',
  'jeux/voie-libre/js/main.js',
  'jeux/voie-libre/js/parcours.js',
  'jeux/voie-libre/js/progression.js',
  'jeux/voie-libre/js/rendu/decor.js',
  'jeux/voie-libre/js/rendu/modeles.js',
  'jeux/voie-libre/js/rendu/personnage.js',
  'jeux/voie-libre/js/rendu/scene.js',
  'jeux/voie-libre/js/rendu/textures.js',
  'jeux/voie-libre/lib/three.module.min.js',
  'jeux/voie-libre/manifest.webmanifest',
  'jeux/voie-libre/style.css',
  'jeux.html',
  'management/chapitre1.html',
  'management/index.html',
  'management/introduction.html',
  'manifest.webmanifest',
  'maths/app.js',
  'maths/arithmetique.html',
  'maths/cours-arith.js',
  'maths/cours-logique.js',
  'maths/cours-recurrence.js',
  'maths/cours-revision.js',
  'maths/cours-second.js',
  'maths/index.html',
  'maths/lib.js',
  'maths/logique.html',
  'maths/outils.js',
  'maths/recurrence.html',
  'maths/revision.html',
  'maths/second-degre.html',
  'outils-fondamentaux/cours-inversion.js',
  'outils-fondamentaux/cours-matrices.js',
  'outils-fondamentaux/cours-synthese.js',
  'outils-fondamentaux/cours-systemes.js',
  'outils-fondamentaux/index.html',
  'outils-fondamentaux/inversion.html',
  'outils-fondamentaux/matiere.js',
  'outils-fondamentaux/matrices.html',
  'outils-fondamentaux/outils-algebre.js',
  'outils-fondamentaux/revision.html',
  'outils-fondamentaux/systemes.html',
  'sql/acsi-mcd.html',
  'sql/exercices-requetes.html',
  'sql/exercices-requetes.js',
  'sql/index.html',
  'sql/sql-requetes-simples.html',
  'systeme/index.html',
  'systeme/intro/app.js',
  'systeme/intro/exercices.js',
  'systeme/intro/fiche.js',
  'systeme/intro/lecons.js',
  'systeme/intro/shell.js',
  'systeme/intro-systeme.html',
  'systeme/sae-103.html'
];
// </généré>
const CACHE = 'mes-cours-' + VERSION;
// Les jeux publiés à la même adresse (/LunaPoke/…) ont leur propre service worker : on ne gère que
// les fichiers à la racine du site et ceux des dossiers du site (algo/, assets/…)
const RACINE = new URL('./', location).pathname;
const DOSSIERS = new Set(FICHIERS.filter(f => f.includes('/')).map(f => f.split('/')[0]));
const DELAI = 4000; // au-delà, on sert la copie en cache si elle existe

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(FICHIERS.map(f => c.add(new Request(f, { cache: 'reload' })).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('mes-cours-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(RACINE)) return;
  const chemin = u.pathname.slice(RACINE.length);
  if (chemin.includes('/') && !DOSSIERS.has(chemin.split('/')[0])) return;
  e.respondWith(u.pathname.includes('/assets/fonts/') ? cacheDAbord(req) : reseauDAbord(req));
});

async function cacheDAbord(req) {
  const hit = await caches.match(req);
  return hit || fetchEtGarde(req);
}

async function reseauDAbord(req) {
  const reseau = fetchEtGarde(req);
  reseau.catch(() => {}); // évite une erreur non gérée si le cache a déjà répondu
  const delai = new Promise(r => setTimeout(r, DELAI, 'delai'));
  try {
    const res = await Promise.race([reseau, delai]);
    if (res !== 'delai') return res;
    return (await enCache(req)) || await reseau;
  } catch (err) {
    const hit = await enCache(req);
    if (hit) return hit;
    if (req.mode === 'navigate') { const p = await caches.match('404.html'); if (p) return p; }
    throw err;
  }
}

async function fetchEtGarde(req) {
  const res = await fetch(req);
  if (res.ok && res.type === 'basic') { const c = await caches.open(CACHE); c.put(req, res.clone()); }
  return res;
}

function enCache(req) { return caches.match(req, { ignoreSearch: true }); }
