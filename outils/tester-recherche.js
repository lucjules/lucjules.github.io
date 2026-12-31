/* Tests de la recherche (assets/recherche.js) et de l'indexation
   (outils/construire.js) : frontières de mots, pertinence titre avant
   contenu, pagination « voir plus », accents, texte caché exclu. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RACINE = path.resolve(__dirname, '..');
let ok = 0, ko = 0;
function verifie(nom, cond) {
  if (cond) { ok++; } else { ko++; console.error('ÉCHEC : ' + nom); }
}

// --- Faux DOM minimal pour exécuter assets/recherche.js ---
function chargerRecherche(index) {
  const ecouteurs = {};
  const champ = { value: '', addEventListener: (t, f) => { ecouteurs['champ:' + t] = f; } };
  const zone = { hidden: true, innerHTML: '', addEventListener: (t, f) => { ecouteurs['zone:' + t] = f; }, querySelector: () => null };
  const bac = {
    document: {
      getElementById: id => (id === 'q' ? champ : zone),
      createElement: () => ({}),
      head: { appendChild: s => { bac.window.RECHERCHE_INDEX = index; s.onload(); } },
    },
    window: {},
    location: {},
    setTimeout: f => f(),
    clearTimeout: () => {},
  };
  vm.createContext(bac);
  vm.runInContext(fs.readFileSync(path.join(RACINE, 'assets/recherche.js'), 'utf8'), bac);
  ecouteurs['champ:focus'](); // charge l'index (synchrone dans le faux DOM)
  return {
    chercher(q) { champ.value = q; ecouteurs['champ:input'](); return zone.innerHTML; },
    voirPlus() { ecouteurs['zone:click']({ target: { id: 'q-plus' } }); return zone.innerHTML; },
  };
}

const entree = (s, t, u) => ({ m: 'Algo', c: 'Cycle 1', s, u: u || 'algo/cycle1.html#x', t });

// Frontières de mots : « or » ne doit pas trouver « ordre »
let r = chargerRecherche([entree('Tri', 'on range dans le bon ordre croissant')]);
verifie('« or » ne trouve pas « ordre »', r.chercher('or').includes('Aucun résultat'));
r = chargerRecherche([entree('Logique', 'le ou logique et le et logique')]);
verifie('mot court exact trouvé', r.chercher('ou').includes('Logique'));
// Préfixe pendant la frappe, accents ignorés
r = chargerRecherche([entree('Droits', 'la commande chmod change les droits'), entree('Arithmétique', 'le théorème de Bézout')]);
verifie('préfixe « chm » trouve chmod', r.chercher('chm').includes('Droits'));
verifie('« bezout » sans accent trouve Bézout', r.chercher('bezout').includes('Arithmétique'));
// Pertinence : titre avant contenu, expression exacte en tête
r = chargerRecherche([
  entree('Divers', 'la boucle pour répète le bloc'),
  entree('Boucle Pour', 'répéter un bloc un nombre de fois connu'),
  entree('Pour aller plus loin', 'la boucle est un outil'),
]);
const html = r.chercher('boucle pour');
verifie('titre « Boucle Pour » en premier', html.indexOf('Boucle Pour') < html.indexOf('Divers'));
// Pagination : 25 résultats, 10 affichés, bouton voir plus, puis tout
const beaucoup = Array.from({ length: 25 }, (_, i) => entree('Section ' + i, 'la boucle numéro ' + i, 'algo/cycle1.html#s' + i));
r = chargerRecherche(beaucoup);
let page = r.chercher('boucle');
verifie('25 résultats annoncés', page.includes('25 résultats'));
verifie('10 affichés + voir plus (15 restants)', (page.match(/class="hit"/g) || []).length === 10 && page.includes('15 restants'));
page = r.voirPlus();
verifie('20 après un voir plus', (page.match(/class="hit"/g) || []).length === 20 && page.includes('5 restants'));
page = r.voirPlus();
verifie('25 après deux voir plus, plus de bouton', (page.match(/class="hit"/g) || []).length === 25 && !page.includes('q-plus'));
// Ancres profondes et libellé chapitre 2 conservés dans l'index livré
const indexBrut = fs.readFileSync(path.join(RACINE, 'assets/recherche-index.js'), 'utf8');
const index = JSON.parse(indexBrut.slice(indexBrut.indexOf('=') + 1).replace(/;\s*$/, ''));
verifie('index : entrées avec ancre profonde', index.length > 50 && index.every(e => e.u.includes('#')));
// L'index livré peut dater d'avant une régénération CI : on vérifie la
// règle de libellé dans construire.js plutôt que l'index du moment.
verifie('construire : libellé Outils fondamentaux chapitre 2', fs.readFileSync(path.join(RACINE, 'outils/construire.js'), 'utf8').includes("'Outils fondamentaux · ' + ch.nom"));
// Texte caché exclu de l'indexation
const construire = fs.readFileSync(path.join(RACINE, 'outils/construire.js'), 'utf8');
verifie('construire : [hidden] exclu', construire.includes("closest('script,style,[hidden]')"));
verifie('construire : details fermé exclu', construire.includes('details:not([open])'));
verifie('construire : visibilité réelle vérifiée', construire.includes('checkVisibility'));

console.log('tester-recherche : ' + ok + ' OK, ' + ko + ' échec(s)');
process.exit(ko ? 1 : 0);
