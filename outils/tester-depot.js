// Vérifie l'état du dépôt : liens internes, métadonnées des pages
// principales, licence, et branchement de tous les testeurs dans
// « npm run tester ». Sans navigateur.
const fs = require('fs');
const path = require('path');

const RACINE = path.join(__dirname, '..');
let echecs = 0;
function verifier(nom, condition, detail) {
  if (condition) { console.log('  ok   ' + nom); }
  else { echecs++; console.log('  ÉCHEC ' + nom + (detail ? ' — ' + detail : '')); }
}

function fichiers(dir, ext, acc) {
  acc = acc || [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) fichiers(p, ext, acc);
    else if (p.endsWith(ext)) acc.push(p);
  }
  return acc;
}

// 1. Aucun lien interne mort dans les pages HTML (href/src statiques).
const pages = fichiers(RACINE, '.html');
const morts = [];
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const cible = m[1].split('#')[0].split('?')[0];
    if (!cible || cible.includes('${') || /^(https?:|mailto:|data:|javascript:)/.test(cible)) continue;
    const abs = cible.startsWith('/')
      ? path.join(RACINE, cible)
      : path.resolve(path.dirname(page), decodeURIComponent(cible));
    if (!fs.existsSync(abs) && !fs.existsSync(path.join(abs, 'index.html'))) {
      morts.push(path.relative(RACINE, page) + ' → ' + cible);
    }
  }
}
verifier('aucun lien interne mort (' + pages.length + ' pages)', morts.length === 0, morts.slice(0, 5).join(' ; '));

// 2. Pages principales : titre, description, Open Graph, canonical, lang.
const principales = ['index.html', 'cours.html', 'jeux.html', 'algo/index.html',
  'systeme/index.html', 'sql/index.html', 'management/index.html', 'maths/index.html', 'web/index.html'];
for (const f of principales) {
  const html = fs.readFileSync(path.join(RACINE, f), 'utf8');
  verifier(f + ' : métadonnées complètes',
    /<html lang="fr">/.test(html) && /<title>[^<]+<\/title>/.test(html) &&
    /<meta name="description" content="[^"]{20,200}"/.test(html) &&
    /property="og:title"/.test(html) && /property="og:description"/.test(html) &&
    /rel="canonical"/.test(html) && /class="skip" href="#contenu"/.test(html));
}

// 3. Licence, robots, sitemap présents et cohérents.
verifier('LICENSE présent', fs.existsSync(path.join(RACINE, 'LICENSE')));
const sitemap = fs.readFileSync(path.join(RACINE, 'sitemap.xml'), 'utf8');
verifier('sitemap : 16 adresses du site',
  (sitemap.match(/<loc>https:\/\/lucjules\.github\.io\//g) || []).length === 16);
verifier('robots.txt pointe vers le sitemap',
  fs.readFileSync(path.join(RACINE, 'robots.txt'), 'utf8').includes('sitemap.xml'));

// 4. Tous les tester-*.js sont branchés dans « npm run tester ».
const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
const testeurs = fs.readdirSync(__dirname).filter(f => /^tester-.*\.js$/.test(f));
const nonBranches = testeurs.filter(f => !pkg.scripts.tester.includes(f));
verifier('tous les testeurs branchés (' + testeurs.length + ')',
  nonBranches.length === 0, nonBranches.join(', '));
verifier('lockfile présent', fs.existsSync(path.join(__dirname, 'package-lock.json')));

console.log(echecs ? '\n' + echecs + ' échec(s)' : '\nDépôt : tout est vert.');
process.exit(echecs ? 1 : 0);
