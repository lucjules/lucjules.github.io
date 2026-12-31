/* Vérifie les extensions du moteur SQL (assets/sql-moteur.js), lancé par la GitHub Action :
     node outils/tester-sql-avance.js        (depuis la racine du site, sans navigateur)
   Sous-requêtes (scalaire, IN / NOT IN, EXISTS, corrélées), mises à jour INSERT / UPDATE /
   DELETE via SQLE.exec, contraintes déclarées dans les tables (pk, unique, notNull, fk,
   identity, check), atomicité en cas d'échec, SQLE.clone. */
const path = require('path');
const RACINE = path.resolve(__dirname, '..');
const SQLE = require(path.join(RACINE, 'assets/sql-moteur.js'));

let echecs = 0, total = 0;
const verifier = (nom, ok, detail) => {
  total++;
  if (!ok) { console.log('  ✗ ' + nom + (detail ? ' : ' + detail : '')); echecs++; }
  return ok;
};

/* base fraîche à chaque test : les mises à jour mutent la base passée à exec */
const base = () => ({
  tables: [
    {
      name: 'Auteur', cols: ['numAut', 'nom', 'pays'],
      pk: ['numAut'], unique: [['nom']], notNull: ['nom'],
      rows: [[1, 'Hugo', 'France'], [2, 'Zola', 'France'], [3, 'Austen', 'Angleterre']]
    },
    {
      name: 'Livre', cols: ['numLiv', 'titre', 'prix', 'numAut'],
      pk: ['numLiv'], identity: 'numLiv', notNull: ['titre'],
      fk: [{ cols: ['numAut'], refTable: 'Auteur', refCols: ['numAut'] }],
      check: [{ nom: 'prix_positif', expr: 'prix >= 0' }],
      rows: [
        [1, 'Les Misérables', 25, 1],
        [2, 'Germinal', 18, 2],
        [3, 'Orgueil et Préjugés', 22, 3],
        [4, 'Notre-Dame de Paris', 25, 1],
        [5, 'Thérèse Raquin', null, 2]
      ]
    },
    {
      name: 'Edition', cols: ['numLiv', 'annee', 'editeur'],
      pk: ['numLiv', 'annee'],
      fk: [{ cols: ['numLiv'], refTable: 'Livre', refCols: ['numLiv'] }],
      rows: [[1, 1862, 'Lacroix'], [2, 1885, 'Charpentier']]
    }
  ]
});

const lignes = (db, q) => SQLE.run(db, q).rows.map(r => r.map(v => SQLE.fmt(v)));
const egal = (nom, db, q, attendu) => {
  try { const r = lignes(db, q); verifier(nom, JSON.stringify(r) === JSON.stringify(attendu), `${q} -> ${JSON.stringify(r)}, attendu ${JSON.stringify(attendu)}`); }
  catch (e) { verifier(nom, false, `${q} -> erreur : ${e.message}`); }
};
const erreur = (nom, fn, motif) => {
  try { fn(); verifier(nom, false, 'aurait dû échouer'); }
  catch (e) { verifier(nom, motif.test(e.message), `« ${e.message} » ne correspond pas à ${motif}`); }
};
/* exécute une mise à jour censée réussir et vérifie le nombre de lignes touchées */
const maj = (nom, db, sql, type, affected) => {
  try {
    const r = SQLE.exec(db, sql);
    verifier(nom, r.type === type && r.affected === affected, `${sql} -> ${JSON.stringify(r)}, attendu { type: '${type}', affected: ${affected} }`);
  } catch (e) { verifier(nom, false, `${sql} -> erreur : ${e.message}`); }
};

console.log('Sous-requêtes scalaires');
{
  const db = base();
  egal('scalaire dans WHERE : prix = (SELECT MAX...)', db,
    'SELECT titre FROM Livre WHERE prix = (SELECT MAX(prix) FROM Livre) ORDER BY titre',
    [['Les Misérables'], ['Notre-Dame de Paris']]);
  egal('scalaire dans WHERE : prix > (SELECT AVG...)', db,
    'SELECT titre FROM Livre WHERE prix > (SELECT AVG(prix) FROM Livre) ORDER BY titre',
    [['Les Misérables'], ['Notre-Dame de Paris']]);
  egal('scalaire dans SELECT, avec arithmétique et NULL', db,
    'SELECT titre, prix - (SELECT AVG(prix) FROM Livre) AS ecart FROM Livre ORDER BY numLiv',
    [['Les Misérables', '2.5'], ['Germinal', '-4.5'], ['Orgueil et Préjugés', '-0.5'], ['Notre-Dame de Paris', '2.5'], ['Thérèse Raquin', 'NULL']]);
  egal('scalaire dans HAVING', db,
    'SELECT numAut FROM Livre GROUP BY numAut HAVING AVG(prix) > (SELECT AVG(prix) FROM Livre)',
    [['1']]);
  egal('scalaire sans ligne vaut NULL (WHERE)', db,
    'SELECT titre FROM Livre WHERE prix = (SELECT prix FROM Livre WHERE numLiv = 999)', []);
  egal('scalaire sans ligne vaut NULL (SELECT sans FROM)', db,
    'SELECT (SELECT titre FROM Livre WHERE numLiv = 999)', [['NULL']]);
  egal('scalaire dans ORDER BY', db,
    'SELECT titre FROM Livre ORDER BY prix - (SELECT AVG(prix) FROM Livre), titre',
    [['Thérèse Raquin'], ['Germinal'], ['Orgueil et Préjugés'], ['Les Misérables'], ['Notre-Dame de Paris']]);
  erreur('scalaire multi-lignes refusée', () => SQLE.run(db, 'SELECT titre FROM Livre WHERE prix = (SELECT prix FROM Livre)'),
    /renvoie 5 lignes.*une seule ligne/);
  erreur('scalaire multi-colonnes refusée', () => SQLE.run(db, 'SELECT titre FROM Livre WHERE prix = (SELECT titre, prix FROM Livre WHERE numLiv = 1)'),
    /renvoie 2 colonnes.*une seule colonne/);
  erreur('colonne inconnue dans la sous-requête', () => SQLE.run(db, 'SELECT titre FROM Livre WHERE prix = (SELECT MAX(inconnue) FROM Livre)'),
    /Nom de colonne « inconnue » non valide/);
  erreur('table inconnue dans la sous-requête', () => SQLE.run(db, 'SELECT titre FROM Livre WHERE prix = (SELECT MAX(prix) FROM Revue)'),
    /« Revue » non valide/);
  erreur('agrégat direct dans WHERE toujours refusé, sous-requête suggérée', () => SQLE.run(db, 'SELECT titre FROM Livre WHERE prix > AVG(prix)'),
    /pas autorisée dans WHERE.*sous-requête/);
}

console.log('Sous-requêtes IN / NOT IN / EXISTS');
{
  const db = base();
  egal('IN (SELECT ...)', db,
    'SELECT nom FROM Auteur WHERE numAut IN (SELECT numAut FROM Livre WHERE prix > 20) ORDER BY nom',
    [['Austen'], ['Hugo']]);
  egal('NOT IN (SELECT ...)', db,
    'SELECT nom FROM Auteur WHERE numAut NOT IN (SELECT numAut FROM Livre WHERE prix > 20) ORDER BY nom',
    [['Zola']]);
  egal('IN (SELECT ...) vide', db,
    'SELECT nom FROM Auteur WHERE numAut IN (SELECT numAut FROM Livre WHERE prix > 1000)', []);
  egal('NOT IN (SELECT ...) vide garde tout', db,
    'SELECT nom FROM Auteur WHERE numAut NOT IN (SELECT numAut FROM Livre WHERE prix > 1000) ORDER BY nom',
    [['Austen'], ['Hugo'], ['Zola']]);
  erreur('IN multi-colonnes refusé', () => SQLE.run(db, 'SELECT nom FROM Auteur WHERE numAut IN (SELECT numAut, nom FROM Auteur)'),
    /sous-requête de IN renvoie 2 colonnes/);
  egal('EXISTS corrélé', db,
    'SELECT nom FROM Auteur WHERE EXISTS (SELECT * FROM Livre WHERE Livre.numAut = Auteur.numAut AND prix > 20) ORDER BY nom',
    [['Austen'], ['Hugo']]);
  egal('NOT EXISTS corrélé : auteurs sans livre', db,
    'SELECT nom FROM Auteur WHERE NOT EXISTS (SELECT * FROM Livre WHERE Livre.numAut = Auteur.numAut)',
    []);
  /* piège classique : un NULL dans la sous-requête rend NOT IN toujours inconnu */
  const db2 = base();
  maj('préparation du piège NOT IN / NULL', db2, "INSERT INTO Livre (titre, prix, numAut) VALUES ('Anonyme', 10, NULL)", 'insert', 1);
  egal('NOT IN avec un NULL dans la sous-requête : aucune ligne', db2,
    'SELECT nom FROM Auteur WHERE numAut NOT IN (SELECT numAut FROM Livre)', []);
  egal('IN avec un NULL dans la sous-requête : lignes connues gardées', db2,
    'SELECT nom FROM Auteur WHERE numAut IN (SELECT numAut FROM Livre) ORDER BY nom',
    [['Austen'], ['Hugo'], ['Zola']]);
}

console.log('Sous-requêtes corrélées');
{
  const db = base();
  egal('corrélée scalaire : le plus cher de chaque auteur', db,
    'SELECT titre FROM Livre l WHERE prix = (SELECT MAX(prix) FROM Livre l2 WHERE l2.numAut = l.numAut) ORDER BY titre',
    [['Germinal'], ['Les Misérables'], ['Notre-Dame de Paris'], ['Orgueil et Préjugés']]);
  egal('corrélée dans SELECT : nombre de livres par auteur', db,
    'SELECT nom, (SELECT COUNT(*) FROM Livre WHERE numAut = Auteur.numAut) AS n FROM Auteur ORDER BY nom',
    [['Austen', '1'], ['Hugo', '2'], ['Zola', '2']]);
  egal('colonne externe non qualifiée (pays)', db,
    "SELECT nom FROM Auteur WHERE EXISTS (SELECT * FROM Livre WHERE pays = 'France') ORDER BY nom",
    [['Hugo'], ['Zola']]);
  egal('imbriquée : IN dans la sous-requête scalaire', db,
    "SELECT titre FROM Livre WHERE prix = (SELECT MAX(prix) FROM Livre WHERE numAut IN (SELECT numAut FROM Auteur WHERE pays = 'France')) ORDER BY titre",
    [['Les Misérables'], ['Notre-Dame de Paris']]);
  egal('corrélée : table externe désignée par son nom, interne aliasée', db,
    'SELECT titre FROM Livre WHERE prix = (SELECT MAX(prix) FROM Livre l2 WHERE l2.numAut = Livre.numAut) ORDER BY titre',
    [['Germinal'], ['Les Misérables'], ['Notre-Dame de Paris'], ['Orgueil et Préjugés']]);
  egal('corrélée en requête agrégée, colonne groupée qualifiée dans la sous-requête', db,
    'SELECT numAut, (SELECT COUNT(*) FROM Livre l2 WHERE l2.numAut = Livre.numAut) AS n FROM Livre GROUP BY numAut ORDER BY numAut',
    [['1', '2'], ['2', '2'], ['3', '1']]);
  erreur('corrélée à une colonne non groupée refusée', () => SQLE.run(db,
    'SELECT numAut, (SELECT COUNT(*) FROM Livre l2 WHERE l2.numAut = Livre.numLiv) FROM Livre GROUP BY numAut'),
    /« numLiv » de SELECT n'est ni dans le GROUP BY/);
  erreur('colonne externe inconnue dans la sous-requête', () => SQLE.run(db,
    'SELECT titre FROM Livre l WHERE prix = (SELECT MAX(prix) FROM Livre l2 WHERE l2.numAut = l.inexistant)'),
    /« inexistant » non valide/);
  erreur('préfixe inconnu dans la sous-requête', () => SQLE.run(db,
    'SELECT titre FROM Livre WHERE EXISTS (SELECT * FROM Auteur WHERE Auteur.numAut = Revue.numAut)'),
    /préfixe « Revue »/);
}

console.log('INSERT');
{
  const db = base();
  maj('insert simple, identité automatique', db, "INSERT INTO Livre (titre, prix, numAut) VALUES ('Candide', 15, 1)", 'insert', 1);
  egal('identité = max + 1', db, "SELECT numLiv FROM Livre WHERE titre = 'Candide'", [['6']]);
  maj('insert multi-lignes', db, "INSERT INTO Livre (titre, prix, numAut) VALUES ('Zadig', 12, 1), ('Micromégas', 9, 2)", 'insert', 2);
  egal('identités séquentielles dans un même INSERT', db,
    "SELECT titre, numLiv FROM Livre WHERE titre IN ('Zadig', 'Micromégas') ORDER BY numLiv",
    [['Zadig', '7'], ['Micromégas', '8']]);
  maj('insert sans liste de colonnes, identité omise', db, "INSERT INTO Livre VALUES ('L''Étranger', 14, 3)", 'insert', 1);
  egal('insert sans liste : valeurs à leur place', db, "SELECT numLiv, prix, numAut FROM Livre WHERE titre = 'L''Étranger'", [['9', '14', '3']]);
  maj('identité NULL explicite = automatique', db, "INSERT INTO Livre (numLiv, titre, prix, numAut) VALUES (NULL, 'Sarrasine', 11, 1)", 'insert', 1);
  egal('identité NULL remplacée', db, "SELECT numLiv FROM Livre WHERE titre = 'Sarrasine'", [['10']]);
  maj('clé étrangère NULL acceptée', db, "INSERT INTO Livre (titre, prix, numAut) VALUES ('Anonyme', 10, NULL)", 'insert', 1);
  maj('CHECK inconnu (prix NULL) accepté', db, "INSERT INTO Livre (titre, numAut) VALUES ('Sans prix', 1)", 'insert', 1);
  maj('sous-requête scalaire dans VALUES', db, "INSERT INTO Livre (titre, prix, numAut) VALUES ('Copie du plus cher', (SELECT MAX(prix) FROM Livre), 1)", 'insert', 1);
  egal('valeur de la sous-requête insérée', db, "SELECT prix FROM Livre WHERE titre = 'Copie du plus cher'", [['25']]);
  maj('clé primaire composite : même livre, autre année', db, "INSERT INTO Edition VALUES (1, 2020, 'Gallimard')", 'insert', 1);

  const db2 = base();
  erreur('identité explicite refusée', () => SQLE.exec(db2, "INSERT INTO Livre (numLiv, titre) VALUES (99, 'X')"), /colonne identité « numLiv ».*automatiquement/);
  erreur('clé primaire en double', () => SQLE.exec(db2, "INSERT INTO Auteur VALUES (1, 'Autre', 'France')"), /clé primaire de Auteur.*numAut = 1.*existe déjà/);
  erreur('clé primaire NULL', () => SQLE.exec(db2, "INSERT INTO Auteur VALUES (NULL, 'Autre', 'France')"), /clé primaire de Auteur.*NULL/);
  erreur('clé primaire composite en double', () => SQLE.exec(db2, "INSERT INTO Edition VALUES (1, 1862, 'Autre')"), /clé primaire de Edition.*numLiv = 1, annee = 1862/);
  erreur('UNIQUE en double, casse ignorée', () => SQLE.exec(db2, "INSERT INTO Auteur VALUES (4, 'hugo', 'France')"), /unicité \(UNIQUE\) sur Auteur \(nom\).*existe déjà/);
  erreur('NOT NULL violé', () => SQLE.exec(db2, "INSERT INTO Livre (titre, prix) VALUES (NULL, 10)"), /NOT NULL.*« titre »/);
  erreur('clé étrangère vers une ligne inexistante', () => SQLE.exec(db2, "INSERT INTO Livre (titre, prix, numAut) VALUES ('Orphelin', 10, 99)"), /clé étrangère de Livre \(numAut\) vers Auteur.*numAut = 99/);
  erreur('CHECK violé, contrainte nommée', () => SQLE.exec(db2, "INSERT INTO Livre (titre, prix, numAut) VALUES ('Soldé', -5, 1)"), /CHECK « prix_positif ».*prix >= 0/);
  erreur('nombre de valeurs incorrect', () => SQLE.exec(db2, "INSERT INTO Auteur VALUES (4, 'Dumas')"), /3 valeurs.*tu en donnes 2/);
  erreur('colonne inconnue dans la liste', () => SQLE.exec(db2, "INSERT INTO Livre (titre, isbn) VALUES ('X', '123')"), /Colonne « isbn » inconnue.*titre/);
  erreur('table inconnue', () => SQLE.exec(db2, "INSERT INTO Revue VALUES (1)"), /« Revue » non valide/);
  egal('atomicité : aucun des inserts refusés n\'a laissé de trace', db2, 'SELECT COUNT(*) FROM Livre', [['5']]);
  erreur('insert multi-lignes avec un doublon refusé en bloc', () => SQLE.exec(db2,
    "INSERT INTO Auteur VALUES (4, 'Dumas', 'France'), (1, 'Doublon', 'France')"), /clé primaire/);
  egal('atomicité multi-lignes : la première ligne n\'est pas insérée', db2,
    "SELECT COUNT(*) FROM Auteur WHERE nom = 'Dumas'", [['0']]);
}

console.log('UPDATE');
{
  const db = base();
  maj('update avec WHERE', db, 'UPDATE Livre SET prix = prix + 1 WHERE numAut = 1', 'update', 2);
  egal('prix augmentés, autres lignes intactes', db, 'SELECT prix FROM Livre ORDER BY numLiv',
    [['26'], ['18'], ['22'], ['26'], ['NULL']]);
  maj('update sans WHERE touche tout', db, "UPDATE Auteur SET pays = 'France'", 'update', 3);
  maj('update sans ligne correspondante', db, 'UPDATE Livre SET prix = 0 WHERE numLiv = 999', 'update', 0);
  maj('sous-requête scalaire dans SET', db, 'UPDATE Livre SET prix = (SELECT MAX(prix) FROM Livre) WHERE numLiv = 2', 'update', 1);
  egal('prix aligné sur le maximum', db, 'SELECT prix FROM Livre WHERE numLiv = 2', [['26']]);
  maj('sous-requête corrélée dans SET', db,
    'UPDATE Livre l SET prix = (SELECT AVG(prix) FROM Livre l2 WHERE l2.numAut = l.numAut) WHERE numLiv = 5', 'update', 1);
  egal('prix = moyenne des livres du même auteur', db, 'SELECT prix FROM Livre WHERE numLiv = 5', [['26.0']]);
  maj('WHERE avec IN (SELECT ...)', db,
    "UPDATE Livre SET prix = 0 WHERE numAut IN (SELECT numAut FROM Auteur WHERE pays = 'Angleterre')", 'update', 0);
  const db2 = base();
  maj('WHERE avec IN (SELECT ...), pays d\'origine', db2,
    "UPDATE Livre SET prix = 0 WHERE numAut IN (SELECT numAut FROM Auteur WHERE pays = 'Angleterre')", 'update', 1);
  maj('échange de colonnes : SET lit l\'ancienne ligne', db2, 'UPDATE Auteur SET nom = pays, pays = nom WHERE numAut = 1', 'update', 1);
  egal('échange effectué', db2, 'SELECT nom, pays FROM Auteur WHERE numAut = 1', [['France', 'Hugo']]);
  maj('clé étrangère mise à NULL', db2, 'UPDATE Livre SET numAut = NULL WHERE numLiv = 1', 'update', 1);
  maj('clé primaire non référencée modifiable', db2, "INSERT INTO Auteur VALUES (4, 'Dumas', 'France')", 'insert', 1);
  maj('update de cette clé', db2, 'UPDATE Auteur SET numAut = 10 WHERE numAut = 4', 'update', 1);

  const db3 = base();
  erreur('update UNIQUE violé', () => SQLE.exec(db3, "UPDATE Auteur SET nom = 'Zola' WHERE numAut = 1"), /unicité \(UNIQUE\)/);
  erreur('update NOT NULL violé', () => SQLE.exec(db3, 'UPDATE Auteur SET nom = NULL WHERE numAut = 1'), /NOT NULL.*« nom »/);
  erreur('update clé étrangère inexistante', () => SQLE.exec(db3, 'UPDATE Livre SET numAut = 99 WHERE numLiv = 1'), /clé étrangère de Livre/);
  erreur('update CHECK violé', () => SQLE.exec(db3, 'UPDATE Livre SET prix = -1 WHERE numLiv = 1'), /CHECK « prix_positif »/);
  erreur('update de la colonne identité refusé', () => SQLE.exec(db3, 'UPDATE Livre SET numLiv = 99 WHERE numLiv = 1'), /colonne identité « numLiv »/);
  erreur('update colonne inconnue', () => SQLE.exec(db3, "UPDATE Livre SET isbn = '123'"), /Colonne « isbn » inconnue/);
  erreur('update de la clé primaire référencée refusé', () => SQLE.exec(db3, 'UPDATE Auteur SET numAut = 10 WHERE numAut = 1'),
    /Impossible de modifier la clé.*Auteur.*référencée par la table Livre/);
  erreur('update multi-lignes en échec : atomicité', () => SQLE.exec(db3, "UPDATE Auteur SET nom = 'Hugo' WHERE numAut IN (2, 3)"), /unicité/);
  egal('atomicité update : noms inchangés', db3, 'SELECT nom FROM Auteur ORDER BY numAut', [['Hugo'], ['Zola'], ['Austen']]);
  egal('atomicité update : prix inchangés', db3, 'SELECT prix FROM Livre ORDER BY numLiv',
    [['25'], ['18'], ['22'], ['25'], ['NULL']]);
}

console.log('DELETE');
{
  const db = base();
  maj('delete avec WHERE', db, 'DELETE FROM Edition WHERE annee < 1900', 'delete', 2);
  maj('delete sans ligne correspondante', db, 'DELETE FROM Livre WHERE numLiv = 999', 'delete', 0);
  maj('WHERE avec IN (SELECT ...)', db,
    "DELETE FROM Livre WHERE numAut IN (SELECT numAut FROM Auteur WHERE pays = 'Angleterre')", 'delete', 1);
  erreur('suppression d\'une ligne référencée refusée', () => SQLE.exec(db, 'DELETE FROM Auteur WHERE numAut = 1'),
    /Impossible de supprimer la ligne de Auteur \(numAut = 1\).*référencée par la table Livre/);
  egal('atomicité delete : l\'auteur est toujours là', db, 'SELECT COUNT(*) FROM Auteur WHERE numAut = 1', [['1']]);
  maj('suppression des livres d\'abord', db, 'DELETE FROM Livre WHERE numAut = 1', 'delete', 2);
  maj('puis suppression de l\'auteur devenue possible', db, 'DELETE FROM Auteur WHERE numAut = 1', 'delete', 1);
  maj('delete sans WHERE vide la table', db, 'DELETE FROM Livre', 'delete', 2);
  egal('table vide', db, 'SELECT COUNT(*) FROM Livre', [['0']]);
  maj('identité après vidage repart de 1', db, "INSERT INTO Livre (titre, prix, numAut) VALUES ('Nouveau', 10, 2)", 'insert', 1);
  egal('identité = 1 sur table vide', db, "SELECT numLiv FROM Livre WHERE titre = 'Nouveau'", [['1']]);
}

console.log('exec, run et clone');
{
  const db = base();
  const r = SQLE.exec(db, 'SELECT nom FROM Auteur ORDER BY nom');
  verifier('exec délègue SELECT', r.type === 'select' && r.ordered === true
    && JSON.stringify(r.rows) === JSON.stringify([['Austen'], ['Hugo'], ['Zola']]), JSON.stringify(r));
  erreur('run refuse INSERT', () => SQLE.run(db, "INSERT INTO Auteur VALUES (4, 'Dumas', 'France')"),
    /INSERT modifie les données.*SELECT/);
  erreur('instruction inconnue', () => SQLE.exec(db, 'DROP TABLE Livre'), /commence par SELECT, INSERT, UPDATE ou DELETE/);
  erreur('deux instructions refusées', () => SQLE.exec(db, 'DELETE FROM Livre; DELETE FROM Auteur'), /Une seule instruction à la fois/);

  const copie = SQLE.clone(db);
  maj('insert dans le clone', copie, "INSERT INTO Auteur VALUES (4, 'Dumas', 'France')", 'insert', 1);
  maj('update dans le clone', copie, "UPDATE Livre SET prix = 0 WHERE numLiv = 1", 'update', 1);
  egal('clone modifié', copie, 'SELECT COUNT(*) FROM Auteur', [['4']]);
  egal('original inchangé (lignes)', db, 'SELECT COUNT(*) FROM Auteur', [['3']]);
  egal('original inchangé (valeurs)', db, 'SELECT prix FROM Livre WHERE numLiv = 1', [['25']]);
  copie.tables[0].pk.push('nom');
  verifier('clone indépendant (contraintes)', db.tables[0].pk.length === 1, JSON.stringify(db.tables[0].pk));
  copie.tables[1].rows[0][1] = 'Titre modifié';
  egal('clone indépendant (cellules)', db, 'SELECT titre FROM Livre WHERE numLiv = 1', [['Les Misérables']]);
}

console.log('Compatibilité key / fk-objet des bases existantes');
{
  const db = {
    tables: [
      { name: 'Pays', cols: ['codePays', 'nomPays'], key: ['codePays'], fk: {}, rows: [['FR', 'France'], ['GB', 'Royaume-Uni']] },
      { name: 'Ville', cols: ['nom', 'codePays'], key: ['nom'], fk: { codePays: 'Pays' }, rows: [['Bordeaux', 'FR'], ['Londres', 'GB']] }
    ]
  };
  maj('insert compatible', db, "INSERT INTO Ville VALUES ('Paris', 'FR')", 'insert', 1);
  erreur('key vaut clé primaire', () => SQLE.exec(db, "INSERT INTO Ville VALUES ('Paris', 'GB')"), /clé primaire de Ville.*nom = Paris/);
  erreur('fk-objet vaut clé étrangère', () => SQLE.exec(db, "INSERT INTO Ville VALUES ('Nowhere', 'XX')"), /clé étrangère de Ville \(codePays\) vers Pays/);
  erreur('suppression référencée refusée (fk-objet)', () => SQLE.exec(db, "DELETE FROM Pays WHERE codePays = 'FR'"),
    /référencée par la table Ville/);
}

console.log(echecs ? `\n${echecs} problème${echecs > 1 ? 's' : ''} sur ${total} vérifications.` : `\nTout est bon : ${total} vérifications (sous-requêtes, INSERT/UPDATE/DELETE, contraintes, atomicité, clone).`);
process.exit(echecs ? 1 : 0);
