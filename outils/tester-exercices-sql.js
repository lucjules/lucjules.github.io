/* Vérifie le fichier de données du chapitre 1 bis (sql/exercices-requetes.js), lancé par la GitHub Action :
     node outils/tester-exercices-sql.js        (depuis la racine du site, sans navigateur)
   Pour chaque base : colonnes et lignes cohérentes, clés primaires uniques, clés étrangères qui
   référencent bien une ligne existante. Pour chaque exercice : champs remplis, identifiant unique,
   base existante, solution qui s'exécute avec le moteur du site et donne au moins une ligne. */
const path = require('path');
const RACINE = path.resolve(__dirname, '..');
const SQLE = require(path.join(RACINE, 'assets/sql-moteur.js'));
const { BASES, EXERCICES } = require(path.join(RACINE, 'sql/exercices-requetes.js'));

let echecs = 0;
const verifier = (nom, ok, detail) => {
  if (!ok) { console.log('  ✗ ' + nom + (detail ? ' : ' + detail : '')); echecs++; }
  return ok;
};

console.log('Bases');
for (const [id, b] of Object.entries(BASES)) {
  verifier(`${id} : nom`, typeof b.nom === 'string' && b.nom.trim());
  verifier(`${id} : liste de contraintes`, Array.isArray(b.contraintes));
  for (const t of b.tables) {
    const ou = `${id}.${t.name}`;
    verifier(`${ou} : clé primaire parmi les colonnes`, t.key.length && t.key.every(k => t.cols.includes(k)), t.key.join(', '));
    t.rows.forEach((r, i) => verifier(`${ou} : ligne ${i + 1} de ${t.cols.length} valeurs`, r.length === t.cols.length, JSON.stringify(r)));
    const cles = t.rows.map(r => JSON.stringify(t.key.map(k => r[t.cols.indexOf(k)])));
    verifier(`${ou} : clé primaire unique`, new Set(cles).size === cles.length);
    for (const [col, cible] of Object.entries(t.fk)) {
      const tc = b.tables.find(x => x.name === cible);
      if (!verifier(`${ou}.${col} : table référencée ${cible}`, tc && t.cols.includes(col) && tc.key.length === 1)) continue;
      const existantes = new Set(tc.rows.map(r => r[tc.cols.indexOf(tc.key[0])]));
      t.rows.forEach(r => {
        const v = r[t.cols.indexOf(col)];
        verifier(`${ou}.${col} = ${v} référence une ligne de ${cible}`, v === null || existantes.has(v));
      });
    }
  }
  console.log(`  ${id} (${b.nom}) : ${b.tables.length} tables`);
}

console.log('Exercices');
const vus = new Set();
for (const x of EXERCICES) {
  const nom = x.id || '(sans id)';
  verifier(`${nom} : identifiant sans espace`, /^[\w-]+$/.test(x.id || ''));
  verifier(`${nom} : identifiant unique`, !vus.has(x.id)); vus.add(x.id);
  for (const champ of ['titre', 'enonce', 'solution']) verifier(`${nom} : champ ${champ}`, typeof x[champ] === 'string' && x[champ].trim());
  verifier(`${nom} : niveau facile, moyen ou difficile`, ['facile', 'moyen', 'difficile'].includes(x.niveau), x.niveau);
  if (!verifier(`${nom} : base « ${x.base} » existante`, !!BASES[x.base])) continue;
  try {
    const r = SQLE.run(BASES[x.base], x.solution);
    verifier(`${nom} : la solution donne au moins une ligne`, r.rows.length > 0);
    console.log(`  ${nom} : ${r.rows.length} ligne${r.rows.length > 1 ? 's' : ''}${r.ordered ? ', ordonnées' : ''}`);
  } catch (e) {
    verifier(`${nom} : la solution s'exécute`, false, e.message);
  }
}

console.log('Comparaison des résultats (SQLE.compare)');
{
  const exp = { cols: ['nom', 'prénom'], rows: [['Lovelace', 'Ada'], ['Turing', 'Alan']] };
  verifier('colonnes permutées acceptées', SQLE.compare({ cols: ['prénom', 'nom'], rows: [['Ada', 'Lovelace'], ['Alan', 'Turing']] }, exp, false)[0]);
  verifier('tri demandé toujours vérifié malgré la permutation', SQLE.compare({ cols: ['prénom', 'nom'], rows: [['Alan', 'Turing'], ['Ada', 'Lovelace']] }, exp, true)[0] === false);
  verifier('mauvais contenu toujours rejeté', SQLE.compare({ cols: ['prénom', 'nom'], rows: [['Ada', 'Turing'], ['Alan', 'Lovelace']] }, exp, false)[0] === false);
  verifier('flottant équivalent accepté', SQLE.compare({ cols: ['x'], rows: [[0.1 + 0.2]] }, { cols: ['x'], rows: [[0.3]] }, false)[0]);
}

console.log('Agrégation (COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING)');
{
  const club = BASES.club, cine = BASES.cinema;
  const lignes = (db, q) => SQLE.run(db, q).rows.map(r => r.map(v => SQLE.fmt(v)));
  const egal = (nom, db, q, attendu) => {
    try { const r = lignes(db, q); verifier(nom, JSON.stringify(r) === JSON.stringify(attendu), `${q} -> ${JSON.stringify(r)}, attendu ${JSON.stringify(attendu)}`); }
    catch (e) { verifier(nom, false, `${q} -> erreur : ${e.message}`); }
  };
  const erreur = (nom, db, q, motif) => {
    try { SQLE.run(db, q); verifier(nom, false, `${q} aurait dû échouer`); }
    catch (e) { verifier(nom, motif.test(e.message), `${q} -> « ${e.message} »`); }
  };
  egal('COUNT(*) compte les lignes', club, 'SELECT COUNT(*) FROM Adherent', [['15']]);
  egal('COUNT(colonne) ignore les NULL', club, 'SELECT COUNT(email) FROM Adherent', [['10']]);
  egal('COUNT(DISTINCT colonne)', club, 'SELECT COUNT(DISTINCT ville) FROM Adherent', [['5']]);
  egal('SUM, AVG, MIN, MAX', club, 'SELECT SUM(tarif), AVG(tarif), MIN(tarif), MAX(tarif) FROM Activite', [['1360', '136.0', '60', '220']]);
  egal('GROUP BY + ORDER BY alias DESC', club, 'SELECT ville, COUNT(*) AS n FROM Adherent GROUP BY ville ORDER BY n DESC, ville',
    [['Bordeaux', '6'], ['Pessac', '3'], ['Talence', '3'], ['Mérignac', '2'], ['Bègles', '1']]);
  egal('HAVING filtre les groupes', club, 'SELECT ville, COUNT(*) FROM Adherent GROUP BY ville HAVING COUNT(*) >= 3 ORDER BY ville',
    [['Bordeaux', '6'], ['Pessac', '3'], ['Talence', '3']]);
  egal('HAVING sur la colonne groupée', club, "SELECT ville FROM Adherent GROUP BY ville HAVING ville <> 'Bordeaux' ORDER BY ville",
    [['Bègles'], ['Mérignac'], ['Pessac'], ['Talence']]);
  egal('jointure + GROUP BY', club, 'SELECT a.ville, COUNT(*) FROM Adherent a JOIN Inscription i ON i.numAdh = a.numAdh GROUP BY a.ville ORDER BY a.ville',
    [['Bègles', '2'], ['Bordeaux', '9'], ['Mérignac', '4'], ['Pessac', '4'], ['Talence', '5']]);
  egal('expression dans GROUP BY et SELECT', cine, 'SELECT annéeSortie / 10 * 10 AS decennie, COUNT(*) FROM Film GROUP BY annéeSortie / 10 * 10 ORDER BY decennie',
    [['1950', '3'], ['1960', '3'], ['1970', '1'], ['1980', '1'], ['2000', '5'], ['2010', '5'], ['2020', '2']]);
  egal('fonction scalaire sur colonne groupée', club, 'SELECT UPPER(ville), COUNT(*) FROM Adherent GROUP BY ville ORDER BY ville',
    [['BÈGLES', '1'], ['BORDEAUX', '6'], ['MÉRIGNAC', '2'], ['PESSAC', '3'], ['TALENCE', '3']]);
  egal('ORDER BY sur agrégat non aliasé', club, 'SELECT ville FROM Adherent GROUP BY ville ORDER BY COUNT(*) DESC, ville',
    [['Bordeaux'], ['Pessac'], ['Talence'], ['Mérignac'], ['Bègles']]);
  egal('groupe vide : COUNT(*) vaut 0', club, "SELECT COUNT(*) FROM Adherent WHERE ville = 'Nowhere'", [['0']]);
  egal('groupe vide : SUM vaut NULL', club, 'SELECT SUM(tarif), AVG(tarif), MIN(tarif) FROM Activite WHERE tarif > 9999', [['NULL', 'NULL', 'NULL']]);
  egal('HAVING sans GROUP BY peut tout écarter', club, 'SELECT COUNT(*) FROM Adherent HAVING COUNT(*) > 100', []);
  egal('TOP après regroupement', club, 'SELECT TOP 2 ville, COUNT(*) AS n FROM Adherent GROUP BY ville ORDER BY n DESC, ville', [['Bordeaux', '6'], ['Pessac', '3']]);
  egal('MIN/MAX sur des dates', club, 'SELECT MIN(dateInscription), MAX(dateInscription) FROM Inscription', [['2025-09-03', '2026-01-12']]);
  erreur('colonne ni groupée ni agrégée', club, 'SELECT nom FROM Adherent GROUP BY ville', /ni dans le GROUP BY ni dans une fonction d'agrégation/);
  erreur('colonne mélangée à un agrégat sans GROUP BY', club, 'SELECT nom, COUNT(*) FROM Adherent', /sans GROUP BY/);
  erreur('agrégat dans WHERE', club, 'SELECT ville FROM Adherent WHERE COUNT(*) > 2 GROUP BY ville', /pas autorisée dans WHERE.*HAVING/);
  erreur('agrégat dans GROUP BY', club, 'SELECT ville FROM Adherent GROUP BY COUNT(*)', /pas autorisée dans GROUP BY/);
  erreur('colonne non groupée dans HAVING', club, "SELECT ville, COUNT(*) FROM Adherent GROUP BY ville HAVING nom <> 'x'", /« nom » de HAVING/);
  erreur('SELECT * avec GROUP BY', club, 'SELECT * FROM Adherent GROUP BY ville', /SELECT \* est incompatible/);
  erreur('SUM(*)', club, 'SELECT SUM(*) FROM Activite', /seul COUNT accepte \*/);
  erreur('agrégats imbriqués', club, 'SELECT COUNT(SUM(tarif)) FROM Activite', /imbriquer/);
  erreur('SUM sur du texte', club, 'SELECT SUM(nom) FROM Adherent', /ne s'applique qu'à des nombres/);
  erreur('colonne inconnue dans un agrégat, même sans ligne', club, 'SELECT COUNT(inconnue) FROM Adherent WHERE 1 = 0', /Nom de colonne « inconnue » non valide/);

  console.log('Plafond de sécurité des jointures');
  const table = (name, n) => ({ name, cols: ['id'], rows: Array.from({ length: n }, (_, i) => [i]) });
  const gros = { tables: [table('A', 200), table('B', 200)] };
  erreur('produit cartésien 200 × 200 refusé', gros, 'SELECT COUNT(*) FROM A, B', /trop volumineuse.*10\s000 lignes intermédiaires/);
  erreur('produit cartésien en JOIN sans ON refusé', gros, 'SELECT * FROM A CROSS JOIN B', /trop volumineuse/);
  egal('jointure avec ON sur les mêmes tables acceptée', gros, 'SELECT COUNT(*) FROM A JOIN B ON A.id = B.id', [['200']]);
  egal('exactement 10 000 lignes intermédiaires acceptées', { tables: [table('A', 100), table('B', 100)] }, 'SELECT COUNT(*) FROM A, B', [['10000']]);
}

console.log(echecs ? `\n${echecs} problème${echecs > 1 ? 's' : ''}.` : `\nTout est bon : ${Object.keys(BASES).length} base${Object.keys(BASES).length > 1 ? 's' : ''}, ${EXERCICES.length} exercices.`);
process.exit(echecs ? 1 : 0);
