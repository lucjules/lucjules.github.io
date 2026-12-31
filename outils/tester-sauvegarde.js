/* Sauvegarde et progression : export limité aux cours, import atomique en remplacement réel,
   réinitialisation par matière, langue ExAlgo/Java partagée, manipulateurs persistants.
   Simule assets/sauvegarde.js dans un faux navigateur. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const racine = path.join(__dirname, '..');
let echecs = 0;
function ok(cond, msg) { if (!cond) { echecs++; console.error('ÉCHEC : ' + msg); } }

function simuler(stockage, confirme) {
  const els = {};
  const mk = id => els[id] = { id, value: '', textContent: '', className: '', files: [],
    handlers: {}, addEventListener(ev, fn) { this.handlers[ev] = fn; }, click() { if (this.handlers.click) this.handlers.click.call(this); }, select() {} };
  ['bk-dl', 'bk-copy', 'bk-code', 'bk-import', 'bk-file-btn', 'bk-file', 'bk-msg',
   'bk-reset-matiere', 'bk-reset-btn', 'bk-reset-all'].forEach(mk);
  const ctx = {
    console, setTimeout, Date, JSON, Blob: class {}, URL: { createObjectURL: () => 'blob:x', revokeObjectURL() {} },
    navigator: {}, confirm: () => confirme !== false,
    localStorage: {
      get length() { return Object.keys(stockage).length; },
      key: i => Object.keys(stockage)[i],
      getItem: k => (k in stockage ? stockage[k] : null),
      setItem: (k, v) => { stockage[k] = String(v); },
      removeItem: k => { delete stockage[k]; }
    },
    document: { getElementById: id => els[id] || null, createElement: () => ({ click() {}, remove() {} }),
      body: { appendChild() {} }, execCommand: () => true },
    btoa: s => Buffer.from(s, 'binary').toString('base64'),
    atob: s => Buffer.from(s, 'base64').toString('binary'),
    escape, unescape, FileReader: class {}
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(racine, 'assets/sauvegarde.js'), 'utf8'), ctx);
  return { ctx, els, stockage };
}

// Export : seuls les cours, pas les jeux (le code copié le prouve)
let s = simuler({ 'mdb1-v2': '{"qcm":{}}', 'hub:algo/cycle1': '{"done":3}', 'mine-clic': '{"blocs":9}', 'voie-libre': '{"record":1}' });
s.els['bk-copy'].click();
const code = s.els['bk-code'].value;
ok(code.startsWith('MCIUT1.'), 'code de sauvegarde produit');
const exporte = JSON.parse(Buffer.from(code.slice(7), 'base64').toString('utf8'));
ok('mdb1-v2' in exporte.donnees && 'hub:algo/cycle1' in exporte.donnees, 'export : cours inclus');
ok(!('mine-clic' in exporte.donnees) && !('voie-libre' in exporte.donnees), 'export : jeux exclus');

// Import d'une ancienne sauvegarde (jeux inclus) : remplacement réel des cours, jeux intacts
s = simuler({ 'mdb1-v2': 'ancien', 'exalgo-cycle1-v1': 'a-effacer', 'mine-clic': 'partie-actuelle' });
s.els['bk-code'].value = JSON.stringify({ format: 'mes-cours-iut', version: 1, date: '2026-12-01T00:00:00Z',
  donnees: { 'mdb1-v2': 'nouveau', 'mine-clic': 'partie-ecrasee', 'cle-inconnue': 'x' } });
s.els['bk-import'].click();
ok(s.stockage['mdb1-v2'] === 'nouveau', 'import : cours remplacés');
ok(!('exalgo-cycle1-v1' in s.stockage), 'import : clé absente de la sauvegarde effacée (remplacement, pas fusion)');
ok(s.stockage['mine-clic'] === 'partie-actuelle', 'import : partie de jeu intacte');
ok(!('cle-inconnue' in s.stockage), 'import : clé hors liste blanche ignorée');

// Import refusé à la confirmation : rien ne bouge
s = simuler({ 'mdb1-v2': 'ancien' }, false);
s.els['bk-code'].value = JSON.stringify({ format: 'mes-cours-iut', donnees: { 'mdb1-v2': 'nouveau' } });
s.els['bk-import'].click();
ok(s.stockage['mdb1-v2'] === 'ancien', 'import annulé : progression conservée');

// Données invalides rejetées sans écrasement
for (const mauvais of ['{"format":"mes-cours-iut","donnees":null}', '{"format":"autre","donnees":{}}', 'nimporte quoi']) {
  s = simuler({ 'mdb1-v2': 'ancien' });
  s.els['bk-code'].value = mauvais; s.els['bk-import'].click();
  ok(s.stockage['mdb1-v2'] === 'ancien', 'import invalide rejeté : ' + mauvais.slice(0, 30));
}

// Réinitialisation par matière : maths seulement, thème et jeux intacts
s = simuler({ 'mdb1-v2': 'x', 'outils-fond-v1': 'x', 'hub:maths/logique': 'x', 'hub:outils-fondamentaux/matrices': 'x',
  'exalgo-cycle1-v1': 'x', 'cours-theme': 'dark', 'mine-clic': 'x' });
s.els['bk-reset-matiere'].value = 'maths'; s.els['bk-reset-btn'].click();
ok(!('mdb1-v2' in s.stockage) && !('outils-fond-v1' in s.stockage) && !('hub:maths/logique' in s.stockage), 'reset maths : clés maths effacées');
ok(s.stockage['exalgo-cycle1-v1'] === 'x' && s.stockage['cours-theme'] === 'dark' && s.stockage['mine-clic'] === 'x', 'reset maths : algo, thème et jeux intacts');

// Réinitialisation globale : tous les cours, thème et jeux intacts
s.els['bk-reset-all'].click();
ok(!('exalgo-cycle1-v1' in s.stockage) && s.stockage['cours-theme'] === 'dark' && s.stockage['mine-clic'] === 'x', 'reset global : cours effacés, thème et jeux intacts');

// Vérifications statiques : langue partagée dans les 4 cycles, manipulateurs persistants
for (let n = 1; n <= 4; n++) {
  const html = fs.readFileSync(path.join(racine, 'algo/cycle' + n + '.html'), 'utf8');
  ok(html.includes("localStorage.getItem('algo-lang')") && html.includes("localStorage.setItem('algo-lang'"), 'cycle ' + n + ' : langue partagée algo-lang');
}
const outils = fs.readFileSync(path.join(racine, 'maths/outils.js'), 'utf8');
const app = fs.readFileSync(path.join(racine, 'maths/app.js'), 'utf8');
ok(outils.includes('maths-manipulateurs-v1') && outils.includes('function persisterManipulateur'), 'manipulateurs : persistance définie');
ok((app.match(/persisterManipulateur\(/g) || []).length >= 2, 'manipulateurs : branchés démos + calculateurs');
const cours = fs.readFileSync(path.join(racine, 'cours.html'), 'utf8');
ok(cours.includes('bk-reset-matiere') && cours.includes('bk-reset-all'), 'page cours : réinitialisation présente');

if (echecs) { console.error(echecs + ' échec(s)'); process.exit(1); }
console.log('tester-sauvegarde : OK');
