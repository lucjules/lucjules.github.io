/* Régénère les fichiers dérivés du site. À relancer après l'ajout ou la modification d'un chapitre :
     cd outils && npm install && npx playwright install chromium   (la première fois)
     node outils/construire.js                                      (depuis la racine du site)
   - assets/recherche-index.js : index de la recherche de la page d'accueil, construit en ouvrant
     chaque chapitre dans un navigateur et en lisant le texte de chaque leçon ;
   - sw.js : liste des fichiers essentiels précachés hors ligne et numéro de version du cache.
     Le reste (chapitres, jeux, index de recherche, zip) est mis en cache à la demande par le
     service worker, quand la page est visitée : la première visite ne télécharge plus tout le site. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { chromium } = require('playwright');

const RACINE = path.resolve(__dirname, '..');
const url = f => 'file://' + path.join(RACINE, f);
const propre = s => String(s || '').replace(/\s+/g, ' ').trim();

async function indexer(page) {
  const entrees = [];
  await page.goto(url('cours.html')); // accueil des cours : une carte par matière
  const matieres = await page.$$eval('.grid a.card', as => as.map(a => ({ href: a.getAttribute('href'), nom: a.querySelector('h2').innerText })));
  for (const m of matieres) {
    const dir = path.dirname(m.href);
    await page.goto(url(m.href));
    const chapitres = await page.$$eval('.grid a.card', as => as.map(a => ({ href: a.getAttribute('href'), nom: a.querySelector('h3').innerText })));
    for (const ch of chapitres) {
      const f = dir + '/' + ch.href;
      await page.goto(url(f));
      await page.waitForTimeout(150);
      // Chapitre 2 des maths : garder « Outils fondamentaux » dans le libellé de recherche
      const base = { m: m.nom, c: ch.href.indexOf('outils-fondamentaux/') === 0 ? 'Outils fondamentaux · ' + ch.nom : ch.nom };
      // Pages de maths (maths/app.js) : une entrée par chapitre, avec ses parties, son « à retenir » et ses énoncés d'exercices
      const estMaths = await page.evaluate(() => typeof COURS !== 'undefined' && typeof MATHS !== 'undefined');
      if (estMaths) {
        const chap = await page.evaluate(() => MATHS.OWN.map(c => ({
          id: c.id, n: c.idx + 1, titre: brut(c.titre),
          t: brut([c.intro].concat(c.sections.map(x => x.t + ' ' + x.h), c.retenir, c.exos.map(x => x.n + ' ' + x.q)).join(' '))
        })));
        for (const c of chap) entrees.push({ ...base, s: 'Chapitre ' + c.n + ' · ' + c.titre, u: f + '#' + c.id, t: propre(c.t) });
        continue;
      }
      const sections = await page.$$eval('.nav a[href^="#"]', as => as.map(a => ({ id: a.getAttribute('href'), titre: a.querySelector('.nav-t') ? a.querySelector('.nav-t').innerText : a.innerText })));
      for (const s of sections) {
        await page.evaluate(h => { location.hash = h; }, s.id);
        await page.waitForTimeout(60);
        // Texte visible seulement : indices, corrections et blocs repliés
        // ([hidden], display:none, <details> fermé) ne sont pas indexés,
        // sinon la recherche trouve des réponses cachées et l'index gonfle.
        const t = await page.$eval('#main', e => {
          const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), r = [];
          while (w.nextNode()) {
            const p = w.currentNode.parentElement;
            if (!p || p.closest('script,style,[hidden]')) continue;
            const d = p.closest('details:not([open])');
            if (d && !p.closest('summary')) continue;
            if (p.checkVisibility && !p.checkVisibility()) continue;
            r.push(w.currentNode.nodeValue);
          }
          return r.join(' ');
        });
        entrees.push({ ...base, s: propre(s.titre), u: f + s.id, t: propre(t) });
      }
    }
  }
  return entrees;
}

function fichiersDuSite() {
  const ignores = new Set(['.git', 'outils', 'node_modules']);
  const res = [];
  (function parcourir(dir) {
    for (const n of fs.readdirSync(path.join(RACINE, dir)).sort()) {
      const rel = dir ? dir + '/' + n : n;
      if (ignores.has(n) || n.startsWith('.')) continue;
      if (fs.statSync(path.join(RACINE, rel)).isDirectory()) parcourir(rel);
      else if (!/\.(md|txt)$/.test(n) && n !== 'sw.js') res.push(rel);
    }
  })('');
  return res;
}

/* Précache sélectif : coquille du site (accueils, hubs, styles, scripts communs,
   polices latines, icônes, redirections). Chapitres, jeux, index de recherche,
   archives zip et subsets de polices inutiles en français sont exclus : le service
   worker les met en cache quand ils sont réellement visités. */
function estEssentiel(f) {
  if (f.startsWith('jeux/') || f.endsWith('.zip')) return false;
  if (f === 'assets/recherche-index.js') return false;
  if (/-(cyrillic|greek|vietnamese)/.test(f)) return false;
  return !f.includes('/') || f.startsWith('assets/') || f.endsWith('/index.html') ||
    f.startsWith('outils-fondamentaux/');
}

(async () => {
  const navigateur = await chromium.launch();
  const page = await navigateur.newPage({ locale: 'fr-FR', timezoneId: 'Europe/Paris' });
  // Hasard figé (ordre des réponses des QCM) : deux lancements donnent exactement le même index
  await page.addInitScript(() => { let g = 42; Math.random = () => ((g = (g * 16807) % 2147483647) - 1) / 2147483646; });
  const erreurs = [];
  page.on('pageerror', e => erreurs.push(e.message));
  const index = await indexer(page);
  await navigateur.close();
  if (erreurs.length) throw new Error('Erreurs JavaScript pendant l\'indexation :\n' + erreurs.join('\n'));

  fs.writeFileSync(path.join(RACINE, 'assets/recherche-index.js'),
    '/* Généré par outils/construire.js : ne pas modifier à la main. */\nwindow.RECHERCHE_INDEX=' + JSON.stringify(index) + ';\n');

  const fichiers = fichiersDuSite();
  const essentiels = fichiers.filter(estEssentiel);
  const dossiers = [...new Set(fichiers.filter(f => f.includes('/')).map(f => f.split('/')[0]))].sort();
  // Version calculée sur les seuls essentiels : modifier un chapitre ou un jeu
  // ne force plus le re-téléchargement du précache entier.
  const h = crypto.createHash('sha1');
  for (const f of essentiels) h.update(f).update(fs.readFileSync(path.join(RACINE, f)));
  const sw = path.join(RACINE, 'sw.js');
  const bloc = '// <généré>\nconst VERSION = \'' + h.digest('hex').slice(0, 10) + '\';\nconst FICHIERS = [\n  \'./\',\n' +
    essentiels.map(f => '  \'' + f + '\'').join(',\n') +
    '\n];\nconst DOSSIERS = new Set(' + JSON.stringify(dossiers) + ');\n// </généré>';
  fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace(/\/\/ <généré>[\s\S]*?\/\/ <\/généré>/, bloc));

  const taille = fs.statSync(path.join(RACINE, 'assets/recherche-index.js')).size;
  const poids = essentiels.reduce((n, f) => n + fs.statSync(path.join(RACINE, f)).size, 0);
  console.log(index.length + ' sections indexées (' + Math.round(taille / 1024) + ' Ko), ' +
    essentiels.length + ' fichiers essentiels précachés (' + Math.round(poids / 1024) + ' Ko), le reste en cache à la demande.');
})().catch(e => { console.error(e.message || e); process.exit(1); });
