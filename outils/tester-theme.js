/* Thème unifié : une seule clé « cours-theme », trois états partout, bouton carré identique.
   Simule assets/common.js dans un faux navigateur, puis vérifie statiquement les pages. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const racine = path.join(__dirname, '..');
let echecs = 0;
function ok(cond, msg) { if (!cond) { echecs++; console.error('ÉCHEC : ' + msg); } }

function simuler(stockage, systemeSombre) {
  const boutons = [{ id: 'theme-btn', title: '', setAttribute() {} }];
  const racineEl = { dataset: {}, style: { setProperty() {} } };
  const ctx = {
    console, setTimeout, clearTimeout, Date, JSON, URL,
    localStorage: {
      getItem: k => (k in stockage ? stockage[k] : null),
      setItem: (k, v) => { stockage[k] = String(v); },
      removeItem: k => { delete stockage[k]; }
    },
    document: {
      documentElement: racineEl, body: null, currentScript: null,
      querySelectorAll: () => boutons, querySelector: () => null,
      addEventListener() {}
    },
    navigator: {}, location: { protocol: 'file:', href: 'file:///' },
    matchMedia: () => ({ matches: systemeSombre, addEventListener() {} })
  };
  ctx.window = ctx; ctx.window.addEventListener = () => {};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(racine, 'assets/common.js'), 'utf8'), ctx);
  return { ctx, stockage, racineEl, boutons };
}

// Migration : ancien réglage maths repris si la clé partagée est absente
let s = simuler({ 'mdb1-v2': JSON.stringify({ theme: 'dark' }) }, false);
ok(s.stockage['cours-theme'] === 'dark' && s.racineEl.dataset.theme === 'dark', 'migration depuis mdb1-v2');
// La clé partagée gagne toujours sur l'ancien réglage de matière
s = simuler({ 'cours-theme': 'light', 'mdb1-v2': JSON.stringify({ theme: 'dark' }), 'outils-fond-v1': JSON.stringify({ theme: 'dark' }) }, true);
ok(s.racineEl.dataset.theme === 'light', 'cours-theme prioritaire sur store.theme');
// Chaîne vide (ancien setTheme) = automatique, migrée depuis les outils
s = simuler({ 'cours-theme': '', 'outils-fond-v1': JSON.stringify({ theme: 'light' }) }, true);
ok(s.stockage['cours-theme'] === 'light', 'migration depuis outils-fond-v1 après chaîne vide');
// Cycle système sombre : automatique -> clair -> sombre -> automatique (1er clic visible)
s = simuler({}, true);
ok(s.ctx.etatTheme() === null && !s.racineEl.dataset.theme, 'automatique au départ');
s.ctx.cycleTheme(); ok(s.ctx.etatTheme() === 'light' && s.racineEl.dataset.theme === 'light', '1er clic : clair');
s.ctx.cycleTheme(); ok(s.ctx.etatTheme() === 'dark', '2e clic : sombre');
s.ctx.cycleTheme(); ok(s.ctx.etatTheme() === null && !('cours-theme' in s.stockage), '3e clic : retour automatique');
// Cycle système clair : automatique -> sombre -> clair -> automatique
s = simuler({}, false);
s.ctx.cycleTheme(); ok(s.ctx.etatTheme() === 'dark', 'système clair, 1er clic : sombre');
s.ctx.cycleTheme(); ok(s.ctx.etatTheme() === 'light', 'système clair, 2e clic : clair');
s.ctx.cycleTheme(); ok(s.ctx.etatTheme() === null, 'système clair, 3e clic : automatique');
ok(/Thème :/.test(s.boutons[0].title), 'libellé du bouton mis à jour : ' + s.boutons[0].title);

// Vérifications statiques : bouton carré partout, plus de logique de thème locale
const pages = [];
(function marche(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
  if (e.name === '.git' || e.name === 'outils' || e.name === 'jeux') continue;
  const p = path.join(d, e.name);
  if (e.isDirectory()) marche(p); else if (e.name.endsWith('.html')) pages.push(p);
} })(racine);
for (const p of pages) {
  const html = fs.readFileSync(p, 'utf8'), rel = path.relative(racine, p);
  ok(!/class="[^"]*ghost[^"]*"[^>]*id="theme/.test(html) && !/id="theme[^"]*"[^>]*class="[^"]*ghost/.test(html), rel + ' : bouton thème encore en pilule .ghost');
  ok(!html.includes('setTheme('), rel + ' : setTheme local restant');
}
const app = fs.readFileSync(path.join(racine, 'maths/app.js'), 'utf8');
ok(app.includes('class="icon-btn mob-theme" id="themeBtn"'), 'maths : bouton thème carré .icon-btn');
ok(!/store\.theme\s*=/.test(app), 'maths : store.theme ne doit plus être écrit');
const mathsCss = fs.readFileSync(path.join(racine, 'assets/maths.css'), 'utf8');
ok(/\.icon-btn\{border:2px solid var\(--ink\);[^}]*border-radius:8px;width:38px;height:36px/.test(mathsCss), 'maths.css : .icon-btn identique à base.css');
ok(!/\.ghost\{[^}]*border-radius:999px/.test(mathsCss), 'maths.css : .ghost n\'est plus une pilule');
const index = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
ok(index.includes('20 chapitres'), 'index : compteur de chapitres à jour');

if (echecs) { console.error(echecs + ' échec(s) thème'); process.exit(1); }
console.log('Thème unifié OK (' + pages.length + ' pages vérifiées)');
