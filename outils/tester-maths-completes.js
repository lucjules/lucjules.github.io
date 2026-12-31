/* Vérifie les compléments maths : déterminants, TP NumPy/Hill, chiffrement affine,
   récurrence forte, synthèse de circuits, sujets types DS et grille de rédaction.
     node outils/tester-maths-completes.js   (depuis la racine ; aucun navigateur) */
const fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '..');
let echecs = 0, n = 0;
const ok = (nom, cond) => { n++; if (!cond) { echecs++; console.log('  ✗ ' + nom); } };
const lire = f => fs.readFileSync(path.join(R, f), 'utf8');

global.window = global; global.document = { createElement: () => ({}) };
eval(lire('maths/lib.js'));
const charger = fichiers => { global.COURS = {}; fichiers.forEach(f => eval(lire(f))); return global.COURS; };
const ch1 = charger(['maths/cours-logique.js', 'maths/cours-arith.js', 'maths/cours-recurrence.js', 'maths/cours-second.js', 'maths/cours-revision.js']);
const ch2 = charger(['maths/outils-fondamentaux/cours-systemes.js', 'maths/outils-fondamentaux/cours-matrices.js', 'maths/outils-fondamentaux/cours-inversion.js', 'maths/outils-fondamentaux/cours-synthese.js']);
const chap = (cours, part, id) => cours[part].chapitres.find(c => c.id === id);
const compte = c => [c.exos.length, c.quiz.length, c.cartes.length].join('/');

ok('a8 affine présent (4 exos, 6 QCM, 4 cartes)', compte(chap(ch1, 'arith', 'a8')) === '4/6/4');
ok('r3 récurrence forte présent (5/6/5)', compte(chap(ch1, 'recurrence', 'r3')) === '5/6/5');
ok('l5 synthèse circuits présent (5/6/5)', compte(chap(ch1, 'logique', 'l5')) === '5/6/5');
ok('i5 déterminants présent (10/8/6)', compte(chap(ch2, 'inversion', 'i5')) === '10/8/6');
ok('m5 NumPy/Hill présent (8/8/6)', compte(chap(ch2, 'matrices', 'm5')) === '8/8/6');
ok('v4 sujet DS chapitre 1 : 8 exercices', chap(ch1, 'revision', 'v4').exos.length === 8);
ok('v4 sujet DS chapitre 2 : 7 exercices', chap(ch2, 'revision', 'v4').exos.length === 7);
for (const [cours, part] of [[ch1, 'arith'], [ch1, 'recurrence'], [ch1, 'logique'], [ch2, 'inversion'], [ch2, 'matrices']])
  for (const c of cours[part].chapitres.slice(-1)) {
    ok(c.id + ' : sections, retenir, pièges', c.sections.length >= 3 && c.retenir.length >= 3 && (c.pieges || []).length >= 2);
    ok(c.id + ' : exercices complets', c.exos.every(x => x.id && x.q && x.indice && x.meth && x.s && [1, 2, 3].includes(x.niv)));
    ok(c.id + ' : QCM complets', c.quiz.every(q => q.o.length >= 3 && new Set(q.o).size === q.o.length && q.e.length >= 10));
  }

// Calculs de référence indépendants
const det = M => M.length === 2 ? M[0][0] * M[1][1] - M[0][1] * M[1][0]
  : M[0].reduce((s, x, j) => s + (j % 2 ? -1 : 1) * x * det(M.slice(1).map(r => r.filter((_, k) => k !== j))), 0);
ok('det 3x3 de référence', det([[2, 1, 0], [1, 3, 1], [0, 1, 2]]) === 8);
ok('det 4x4 triangulaire par blocs', det([[1, 2, 0, 0], [0, 3, 0, 0], [0, 0, 2, 1], [0, 0, 1, 2]]) === 9);
const mod26 = x => ((x % 26) + 26) % 26;
ok('affine 5x+8 : C(2) -> S(18)', mod26(5 * 2 + 8) === 18);
ok('inverse de 5 modulo 26 = 21', mod26(5 * 21) === 1);
const hill = (K, v) => [mod26(K[0][0] * v[0] + K[0][1] * v[1]), mod26(K[1][0] * v[0] + K[1][1] * v[1])];
ok('Hill [[3,3],[2,5]] : OK -> UA', hill([[3, 3], [2, 5]], [14, 10]).join(',') === '20,0');
ok('Hill inverse [[15,17],[20,9]] déchiffre', hill([[15, 17], [20, 9]], [20, 0]).join(',') === '14,10');
ok('pgcd(det Hill, 26) = 1', det([[3, 3], [2, 5]]) === 9);

// Manipulateurs enregistrés et grille de rédaction
const outils1 = lire('maths/outils.js'), outils2 = lire('maths/outils-fondamentaux/outils-algebre.js'), app = lire('maths/app.js');
for (const id of ['affine', 'sommes']) ok('outil ' + id + ' enregistré', outils1.includes("id:'" + id + "'"));
for (const id of ['det', 'hill', 'numpy']) ok('outil ' + id + ' enregistré', outils2.includes("id: '" + id + "'"));
ok('grille de rédaction persistée dans le store', app.includes('store.redaction') && app.includes('Grille de rédaction'));
ok('clés localStorage inchangées', app.includes("key: 'mdb1-v2'") && lire('maths/outils-fondamentaux/matiere.js').includes("key: 'outils-fond-v1'"));

console.log(echecs ? '\n' + echecs + ' échec(s) sur ' + n + ' vérifications' : n + ' vérifications : tout est bon.');
process.exit(echecs ? 1 : 0);
