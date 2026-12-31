/* Service worker : rend le site installable et disponible hors ligne.
   Seule la coquille essentielle (accueils, hubs, styles, polices latines) est précachée
   dès la première visite ; chapitres et jeux sont mis en cache à la demande, quand ils
   sont visités, dans un cache persistant qui survit aux mises à jour du précache.
   Ensuite, le réseau est essayé d'abord et le cache sert de secours hors ligne.
   VERSION, FICHIERS et DOSSIERS sont générés par outils/construire.js : ne pas modifier à la main. */
// <généré>
const VERSION = '7b31514a1f';
const FICHIERS = [
  './',
  '404.html',
  'LICENSE',
  'algo/index.html',
  'anglais/index.html',
  'architecture/index.html',
  'assets/algo.css',
  'assets/apple-touch-icon.png',
  'assets/apprentissage.js',
  'assets/archi-moteur.js',
  'assets/aujourdhui.js',
  'assets/base.css',
  'assets/cartes-anglais.js',
  'assets/cartes-archi.js',
  'assets/cartes-communication.js',
  'assets/cartes-donnees.js',
  'assets/cartes.css',
  'assets/cartes.js',
  'assets/common.js',
  'assets/exalgo-moteur.js',
  'assets/favicon.svg',
  'assets/fonts/atkinson-hyperlegible-400-latin-ext.woff2',
  'assets/fonts/atkinson-hyperlegible-400-latin.woff2',
  'assets/fonts/atkinson-hyperlegible-700-latin-ext.woff2',
  'assets/fonts/atkinson-hyperlegible-700-latin.woff2',
  'assets/fonts/atkinson-hyperlegible-italic-400-latin-ext.woff2',
  'assets/fonts/atkinson-hyperlegible-italic-400-latin.woff2',
  'assets/fonts/bricolage-grotesque-latin-ext.woff2',
  'assets/fonts/bricolage-grotesque-latin.woff2',
  'assets/fonts/fonts.css',
  'assets/fonts/jetbrains-mono-latin-ext.woff2',
  'assets/fonts/jetbrains-mono-latin.woff2',
  'assets/hub.css',
  'assets/hub.js',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/icon-maskable-512.png',
  'assets/management.css',
  'assets/maths.css',
  'assets/recherche.js',
  'assets/sae103.css',
  'assets/sauvegarde.js',
  'assets/sql-moteur.js',
  'assets/sql.css',
  'assets/systeme.css',
  'assets/web-moteur.js',
  'assets/web.css',
  'aujourd-hui.html',
  'communication/index.html',
  'cours.html',
  'epreuves.html',
  'glossaire.html',
  'index.html',
  'jeux.html',
  'management/index.html',
  'manifest.webmanifest',
  'maths/index.html',
  'outils-fondamentaux/index.html',
  'outils-fondamentaux/inversion.html',
  'outils-fondamentaux/matrices.html',
  'outils-fondamentaux/revision.html',
  'outils-fondamentaux/systemes.html',
  'outils-fondamentaux.html',
  's2.html',
  'sitemap.xml',
  'sql/index.html',
  'systeme/index.html',
  'web/index.html'
];
const DOSSIERS = new Set(["algo","anglais","architecture","assets","communication","jeux","management","maths","outils-fondamentaux","sql","systeme","web"]);
// </généré>
const CACHE = 'mes-cours-' + VERSION;
// Cache à la demande : pages et jeux visités. Nom fixe, jamais purgé à l'activation,
// pour que les cours déjà visités restent disponibles hors ligne après une mise à jour.
const CACHE_VISITE = 'mes-cours-visite';
// Les jeux publiés à la même adresse (/LunaPoke/…) ont leur propre service worker : on ne gère que
// les fichiers à la racine du site et ceux des dossiers du site (algo/, assets/…)
const RACINE = new URL('./', location).pathname;
const DELAI = 4000; // au-delà, on sert la copie en cache si elle existe

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(FICHIERS.map(f => c.add(new Request(f, { cache: 'reload' }))
      .catch(err => console.warn('[sw] précache impossible :', f, err)))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('mes-cours-') && k !== CACHE && k !== CACHE_VISITE)
      .map(k => caches.delete(k))))
    .then(purgerCoquilleVisitee)
    .then(() => self.clients.claim()));
});

// Le cache visité survit aux mises à jour pour garder les chapitres hors ligne,
// mais il ne doit pas resservir une ancienne coquille (page de hub, CSS ou JS
// périmés) après le délai réseau : à chaque activation, on en retire les
// fichiers précachés, dont la copie fraîche est dans le nouveau précache.
async function purgerCoquilleVisitee() {
  const c = await caches.open(CACHE_VISITE);
  const coquille = new Set(FICHIERS);
  for (const req of await c.keys()) {
    const chemin = new URL(req.url).pathname.slice(RACINE.length);
    if (coquille.has(chemin) || chemin === '') await c.delete(req);
  }
}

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
  if (res.ok && res.type === 'basic') {
    const c = await caches.open(CACHE_VISITE);
    c.put(req, res.clone()).catch(err => console.warn('[sw] mise en cache impossible :', req.url, err));
  }
  return res;
}

function enCache(req) { return caches.match(req, { ignoreSearch: true }); }
