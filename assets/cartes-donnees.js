/* Cartes mémoire des matières hors moteur maths (PR7). Format {f: recto, v: verso}. */
window.CARTES_DONNEES = {
 "algo": [
  {
   "f": "En ExAlgo, comment déclarer une variable entière n ?",
   "v": "n : entier ; en Java : int n;"
  },
  {
   "f": "Affectation en ExAlgo et en Java ?",
   "v": "n ← 5 en ExAlgo ; n = 5; en Java."
  },
  {
   "f": "Quels sont les types de base vus en Java ?",
   "v": "int, double, boolean, char et String (chaîne)."
  },
  {
   "f": "Différence entre = et == en Java ?",
   "v": "= affecte une valeur ; == compare deux valeurs."
  },
  {
   "f": "Comment écrire une condition en ExAlgo ?",
   "v": "Si condition Alors ... Sinon ... FinSi"
  },
  {
   "f": "Opérateurs logiques en Java ?",
   "v": "&& (et), || (ou), ! (non)."
  },
  {
   "f": "Boucle Pour en ExAlgo : quand l'utiliser ?",
   "v": "Quand le nombre de répétitions est connu à l'avance."
  },
  {
   "f": "Boucle Tant Que : quand l'utiliser ?",
   "v": "Quand on répète tant qu'une condition reste vraie, nombre de tours inconnu."
  },
  {
   "f": "Différence Tant Que / Faire Tant Que ?",
   "v": "Faire Tant Que exécute le corps au moins une fois avant de tester."
  },
  {
   "f": "À quoi sert Selon Que (switch) ?",
   "v": "Choisir un bloc selon la valeur d'une variable parmi plusieurs cas."
  },
  {
   "f": "Qu'est-ce qu'une trace d'exécution ?",
   "v": "Le tableau des valeurs des variables, pas à pas, pendant l'exécution."
  },
  {
   "f": "Fonction vs procédure ?",
   "v": "Une fonction retourne une valeur ; une procédure exécute des actions sans retour."
  },
  {
   "f": "Passage par valeur : effet sur l'appelant ?",
   "v": "Le paramètre est une copie : modifier le paramètre ne change pas la variable de l'appelant."
  },
  {
   "f": "Comment déclarer un tableau Java de 10 entiers ?",
   "v": "int[] t = new int[10];"
  },
  {
   "f": "Premier et dernier indice d'un tableau de taille n ?",
   "v": "Premier : 0. Dernier : n - 1."
  },
  {
   "f": "Longueur d'un tableau t en Java ?",
   "v": "t.length"
  },
  {
   "f": "Parcours complet d'un tableau : squelette ?",
   "v": "Pour i de 0 à t.length - 1 : traiter t[i]."
  },
  {
   "f": "Recherche séquentielle : principe et coût ?",
   "v": "Tester chaque élément jusqu'à trouver ; coût proportionnel à n dans le pire cas."
  },
  {
   "f": "Dichotomie : condition préalable ?",
   "v": "Le tableau doit être trié ; on coupe l'intervalle en deux à chaque étape."
  },
  {
   "f": "Coût de la dichotomie ?",
   "v": "Environ log2(n) comparaisons."
  },
  {
   "f": "Tri par sélection : principe ?",
   "v": "À chaque tour, placer le plus petit élément restant à sa position."
  },
  {
   "f": "Tri à bulles : principe ?",
   "v": "Échanger les voisins mal ordonnés jusqu'à ce qu'il n'y ait plus d'échange."
  },
  {
   "f": "Tri fusion : principe ?",
   "v": "Diviser en deux moitiés, trier chacune, puis fusionner les deux listes triées."
  },
  {
   "f": "Coût d'un tri simple (sélection, bulles) ?",
   "v": "Proportionnel à n² comparaisons."
  },
  {
   "f": "Qu'est-ce qu'un accumulateur ?",
   "v": "Une variable initialisée (souvent 0) à laquelle on ajoute chaque valeur rencontrée."
  },
  {
   "f": "Compter les éléments vérifiant une propriété ?",
   "v": "Compteur à 0, incrémenté à chaque élément qui vérifie la propriété."
  },
  {
   "f": "Trouver le maximum d'un tableau ?",
   "v": "Initialiser max au premier élément, puis comparer chaque élément et garder le plus grand."
  },
  {
   "f": "Tableau 2D en Java : déclaration ?",
   "v": "int[][] m = new int[lignes][colonnes]; accès m[i][j]."
  },
  {
   "f": "Concaténer des chaînes en Java ?",
   "v": "Avec l'opérateur + ; comparer le contenu avec equals, pas ==."
  },
  {
   "f": "Constante en Java ?",
   "v": "final int MAX = 100; sa valeur ne peut plus changer."
  },
  {
   "f": "Que fait return dans une fonction ?",
   "v": "Il termine la fonction et renvoie la valeur à l'appelant."
  },
  {
   "f": "Pourquoi tester un algorithme ?",
   "v": "Vérifier les cas limites : vide, un élément, valeurs extrêmes, cas général."
  }
 ],
 "systeme": [
  {
   "f": "Afficher le dossier courant ?",
   "v": "pwd"
  },
  {
   "f": "Lister les fichiers, y compris cachés ?",
   "v": "ls -a ; ls -la pour le détail."
  },
  {
   "f": "Changer de dossier / revenir au dossier personnel ?",
   "v": "cd dossier ; cd seul ou cd ~ pour le personnel ; cd .. pour le parent."
  },
  {
   "f": "Créer un dossier ?",
   "v": "mkdir nom"
  },
  {
   "f": "Créer un fichier vide / mettre à jour sa date ?",
   "v": "touch fichier"
  },
  {
   "f": "Copier un fichier / un dossier ?",
   "v": "cp source dest ; cp -r pour un dossier."
  },
  {
   "f": "Déplacer ou renommer ?",
   "v": "mv ancien nouveau"
  },
  {
   "f": "Supprimer un fichier / un dossier ?",
   "v": "rm fichier ; rm -r dossier (prudence, pas de corbeille)."
  },
  {
   "f": "Afficher le contenu d'un fichier ?",
   "v": "cat fichier ; less fichier pour paginer."
  },
  {
   "f": "Chercher un motif dans un fichier ?",
   "v": "grep motif fichier"
  },
  {
   "f": "Manuel d'une commande ?",
   "v": "man commande"
  },
  {
   "f": "Rediriger la sortie vers un fichier ?",
   "v": "> écrase le fichier, >> ajoute à la fin."
  },
  {
   "f": "Relier deux commandes (tube) ?",
   "v": "cmd1 | cmd2 : la sortie de cmd1 devient l'entrée de cmd2."
  },
  {
   "f": "Permissions rwx : signification ?",
   "v": "r lire, w écrire, x exécuter, pour propriétaire, groupe, autres."
  },
  {
   "f": "chmod 755 : qui peut quoi ?",
   "v": "Propriétaire rwx, groupe et autres r-x."
  },
  {
   "f": "chmod symbolique : retirer l'écriture au groupe ?",
   "v": "chmod g-w fichier"
  },
  {
   "f": "Changer le propriétaire ?",
   "v": "chown utilisateur fichier (souvent avec sudo)."
  },
  {
   "f": "Exécuter en administrateur ?",
   "v": "sudo commande"
  },
  {
   "f": "Qui suis-je / mes groupes ?",
   "v": "whoami ; groups ou id."
  },
  {
   "f": "Créer un utilisateur / un groupe ?",
   "v": "sudo adduser nom ; sudo addgroup nom."
  },
  {
   "f": "Archiver et compresser un dossier ?",
   "v": "tar -czf archive.tar.gz dossier"
  },
  {
   "f": "Extraire une archive tar.gz ?",
   "v": "tar -xzf archive.tar.gz"
  },
  {
   "f": "Se connecter à une machine distante ?",
   "v": "ssh utilisateur@machine"
  },
  {
   "f": "Copier un fichier vers une machine distante ?",
   "v": "scp fichier utilisateur@machine:destination"
  },
  {
   "f": "Générer une clé SSH ?",
   "v": "ssh-keygen, puis ssh-copy-id pour installer la clé publique."
  },
  {
   "f": "Synchroniser des dossiers ?",
   "v": "rsync -av source/ destination/"
  },
  {
   "f": "Installer un paquet sous Debian ?",
   "v": "sudo apt update puis sudo apt install paquet"
  },
  {
   "f": "Processus en cours / arrêter un processus ?",
   "v": "ps aux ou top ; kill PID."
  },
  {
   "f": "Variables d'environnement : afficher / définir ?",
   "v": "echo $HOME ; export NOM=valeur."
  },
  {
   "f": "Chemin absolu vs relatif ?",
   "v": "Absolu depuis / ; relatif depuis le dossier courant."
  },
  {
   "f": "Fichiers cachés sous Linux ?",
   "v": "Leur nom commence par un point, ex. .bashrc."
  },
  {
   "f": "Lien symbolique : création ?",
   "v": "ln -s cible lien"
  }
 ],
 "sql": [
  {
   "f": "Clé primaire : rôle ?",
   "v": "Identifier chaque ligne de façon unique, jamais NULL."
  },
  {
   "f": "Clé étrangère : rôle ?",
   "v": "Référencer la clé primaire d'une autre table, garantir l'intégrité référentielle."
  },
  {
   "f": "Cardinalités 0,1 / 1,1 / 0,n / 1,n ?",
   "v": "Minimum et maximum d'occurrences d'une entité dans une association."
  },
  {
   "f": "MCD : que représente-t-il ?",
   "v": "Les entités, associations et cardinalités, sans technique."
  },
  {
   "f": "Passage MCD vers relationnel : association 1,n ?",
   "v": "La clé de l'entité côté 1 migre comme clé étrangère côté n."
  },
  {
   "f": "Association n,n en relationnel ?",
   "v": "Elle devient une table, avec les deux clés en clé primaire composée."
  },
  {
   "f": "SELECT : clause obligatoire avec FROM ?",
   "v": "SELECT colonnes FROM table ; * pour toutes les colonnes."
  },
  {
   "f": "Filtrer les lignes ?",
   "v": "WHERE condition, avant tout regroupement."
  },
  {
   "f": "Trier le résultat ?",
   "v": "ORDER BY colonne ASC ou DESC."
  },
  {
   "f": "Éliminer les doublons ?",
   "v": "SELECT DISTINCT colonne."
  },
  {
   "f": "Jointure interne : principe ?",
   "v": "Ne garder que les lignes qui correspondent dans les deux tables, via la clé."
  },
  {
   "f": "Syntaxe d'une jointure ?",
   "v": "FROM a JOIN b ON a.id = b.a_id"
  },
  {
   "f": "COUNT(*) vs COUNT(colonne) ?",
   "v": "COUNT(*) compte les lignes ; COUNT(colonne) ignore les NULL."
  },
  {
   "f": "GROUP BY : rôle ?",
   "v": "Regrouper les lignes par valeur pour calculer un agrégat par groupe."
  },
  {
   "f": "HAVING vs WHERE ?",
   "v": "WHERE filtre les lignes avant regroupement ; HAVING filtre les groupes après agrégat."
  },
  {
   "f": "SUM, AVG, MIN, MAX ?",
   "v": "Somme, moyenne, minimum, maximum d'une colonne numérique."
  },
  {
   "f": "NULL : signification ?",
   "v": "Valeur absente ou inconnue ; tester avec IS NULL, jamais = NULL."
  },
  {
   "f": "LIKE : motifs ?",
   "v": "% remplace une suite de caractères, _ un seul caractère."
  },
  {
   "f": "IN et BETWEEN ?",
   "v": "IN (liste) teste l'appartenance ; BETWEEN a AND b teste un intervalle inclus."
  },
  {
   "f": "Alias de colonne / de table ?",
   "v": "AS nom, pour renommer dans le résultat ou raccourcir les préfixes."
  },
  {
   "f": "CREATE TABLE : éléments ?",
   "v": "Nom, colonnes typées, PRIMARY KEY, FOREIGN KEY, contraintes."
  },
  {
   "f": "Contraintes courantes ?",
   "v": "NOT NULL, UNIQUE, CHECK, DEFAULT."
  },
  {
   "f": "INSERT : syntaxe ?",
   "v": "INSERT INTO table (col1, col2) VALUES (v1, v2);"
  },
  {
   "f": "UPDATE : piège classique ?",
   "v": "Oublier le WHERE modifie toutes les lignes."
  },
  {
   "f": "DELETE : piège classique ?",
   "v": "Sans WHERE, toutes les lignes sont supprimées."
  },
  {
   "f": "Auto-jointure : quand ?",
   "v": "Joindre une table à elle-même, ex. employé et son manager, avec deux alias."
  },
  {
   "f": "Sous-requête de type valeur ?",
   "v": "Une requête imbriquée qui renvoie une seule valeur, utilisable dans WHERE."
  },
  {
   "f": "Intégrité référentielle : garantie ?",
   "v": "Une clé étrangère pointe toujours vers une ligne existante."
  },
  {
   "f": "Ordre d'écriture des clauses SELECT ?",
   "v": "SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY."
  },
  {
   "f": "Pourquoi normaliser ?",
   "v": "Éviter les redondances et les anomalies de mise à jour."
  },
  {
   "f": "Type pour un texte / un entier / une date en SQL Server ?",
   "v": "VARCHAR(n) ou NVARCHAR(n), INT, DATE."
  },
  {
   "f": "IDENTITY en SQL Server ?",
   "v": "Colonne auto-incrémentée, souvent utilisée pour la clé primaire."
  }
 ],
 "management": [
  {
   "f": "Qu'est-ce qu'une organisation ?",
   "v": "Un ensemble de personnes et de moyens coordonnés vers un objectif commun."
  },
  {
   "f": "Entreprise : finalité principale ?",
   "v": "Créer de la valeur et réaliser un profit pour assurer sa pérennité."
  },
  {
   "f": "Valeur ajoutée : définition ?",
   "v": "Richesse créée : chiffre d'affaires moins consommations intermédiaires."
  },
  {
   "f": "Parties prenantes : exemples ?",
   "v": "Salariés, clients, fournisseurs, actionnaires, État, banques."
  },
  {
   "f": "Fonctions de l'entreprise : exemples ?",
   "v": "Production, commerciale, financière, RH, logistique, R et D."
  },
  {
   "f": "Diagnostic externe : outil des macro-facteurs ?",
   "v": "PESTEL : Politique, Économique, Socioculturel, Technologique, Écologique, Légal."
  },
  {
   "f": "Les 5 forces de Porter ?",
   "v": "Rivalité, nouveaux entrants, produits de substitution, pouvoir des clients, pouvoir des fournisseurs."
  },
  {
   "f": "Diagnostic interne : que regarde-t-on ?",
   "v": "Ressources et compétences, forces et faiblesses de l'entreprise."
  },
  {
   "f": "SWOT : les 4 cases ?",
   "v": "Forces et faiblesses (interne), opportunités et menaces (externe)."
  },
  {
   "f": "Avantage concurrentiel ?",
   "v": "Ce qui distingue durablement l'entreprise de ses concurrents aux yeux des clients."
  },
  {
   "f": "Stratégie de domination par les coûts ?",
   "v": "Proposer les prix les plus bas grâce à des coûts maîtrisés."
  },
  {
   "f": "Stratégie de différenciation ?",
   "v": "Se distinguer par une offre perçue comme unique, justifiant un prix supérieur."
  },
  {
   "f": "Segmentation : principe ?",
   "v": "Découper le marché en groupes homogènes de clients."
  },
  {
   "f": "Ciblage et positionnement ?",
   "v": "Choisir les segments visés, puis l'image voulue dans l'esprit des clients."
  },
  {
   "f": "Marketing mix : les 4P ?",
   "v": "Produit, Prix, Place (distribution), Promotion (communication)."
  },
  {
   "f": "Chiffre d'affaires : calcul ?",
   "v": "Prix de vente unitaire multiplié par quantités vendues."
  },
  {
   "f": "Résultat : calcul simplifié ?",
   "v": "Produits moins charges sur une période."
  },
  {
   "f": "Seuil de rentabilité ?",
   "v": "Niveau d'activité où le résultat devient nul, ni perte ni bénéfice."
  },
  {
   "f": "Charges fixes vs variables ?",
   "v": "Fixes indépendantes de l'activité ; variables proportionnelles à l'activité."
  },
  {
   "f": "Marge sur coût variable ?",
   "v": "Chiffre d'affaires moins charges variables."
  },
  {
   "f": "Structure hiérarchique ?",
   "v": "Chaque salarié dépend d'un seul supérieur, chaîne de commandement claire."
  },
  {
   "f": "Structure fonctionnelle ?",
   "v": "Organisation par grandes fonctions spécialisées."
  },
  {
   "f": "Structure divisionnelle ?",
   "v": "Découpage par produit, marché ou zone géographique, divisions autonomes."
  },
  {
   "f": "Management : les rôles du manager ?",
   "v": "Planifier, organiser, diriger, contrôler."
  },
  {
   "f": "Styles de management : exemples ?",
   "v": "Directif, persuasif, participatif, délégatif, selon la situation."
  },
  {
   "f": "Motivation au travail : leviers ?",
   "v": "Rémunération, reconnaissance, autonomie, conditions, évolution."
  },
  {
   "f": "Culture d'entreprise ?",
   "v": "Valeurs, normes et habitudes partagées qui guident les comportements."
  },
  {
   "f": "RSE : signification ?",
   "v": "Responsabilité sociétale des entreprises : impacts sociaux et environnementaux."
  },
  {
   "f": "Innovation : types ?",
   "v": "Produit, procédé, organisationnelle, commerciale."
  },
  {
   "f": "Cycle de vie d'un produit ?",
   "v": "Lancement, croissance, maturité, déclin."
  },
  {
   "f": "Environnement de l'entreprise : micro vs macro ?",
   "v": "Micro : acteurs proches (clients, concurrents) ; macro : grandes tendances PESTEL."
  },
  {
   "f": "Objectif SMART ?",
   "v": "Spécifique, Mesurable, Atteignable, Réaliste, Temporellement défini."
  }
 ]
};
if (typeof module !== 'undefined') module.exports = window.CARTES_DONNEES;
