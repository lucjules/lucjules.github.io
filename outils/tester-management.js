/* Vérifie que les questions de mini-évaluation Management sont autonomes, lancé par la GitHub Action :
     node outils/tester-management.js        (depuis la racine du site, sans navigateur)
   La mini-éval tire 8 questions au hasard parmi les QCM et questions numériques : chacune doit
   contenir toutes ses données, sans renvoyer à la question précédente (« Son coût… », « sa marge… »). */
const fs = require('fs');
const path = require('path');
const RACINE = path.resolve(__dirname, '..');

let echecs = 0;
const verifier = (nom, ok, detail) => {
  if (!ok) { console.log('  ✗ ' + nom + (detail ? ' : ' + detail : '')); echecs++; }
  return ok;
};

/* Débuts d'énoncé qui supposent un contexte absent quand la question est tirée seule */
const DEPENDANT = /^(son|sa|ses|leur|leurs|cette entreprise|la même|même entreprise)\b/i;

for (const page of ['management/introduction.html', 'management/chapitre1.html']) {
  const html = fs.readFileSync(path.join(RACINE, page), 'utf8');
  const questions = [...html.matchAll(/'(l\d+-[qn]\d+)':\s*[QN]\('((?:[^'\\]|\\.)*)'/g)];
  verifier(`${page} : questions trouvées`, questions.length > 0, 'aucune question Q/N reconnue');
  for (const [, id, brut] of questions) {
    const texte = brut.replace(/\\'/g, "'").replace(/<[^>]+>/g, '').trim();
    verifier(`${page} ${id} : énoncé autonome`, !DEPENDANT.test(texte), texte.slice(0, 80));
  }
  console.log(`  ${page} : ${questions.length} questions vérifiées`);
}

console.log(echecs ? `\n${echecs} problème${echecs > 1 ? 's' : ''}.` : '\nTout est bon : les questions de mini-éval sont autonomes.');
process.exit(echecs ? 1 : 0);
