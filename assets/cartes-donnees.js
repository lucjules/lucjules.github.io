/* Cartes mémoire des matières hors moteur maths. Format {f: recto, v: verso}. */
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
  },
  {
   "f": "En Java, que signifie static sur un attribut ?",
   "v": "Un seul exemplaire pour la classe entière, partagé par toutes les méthodes : c'est l'état du programme."
  },
  {
   "f": "Comparer deux chaînes en Java ?",
   "v": "Avec equals, qui compare le contenu. == compare les références et peut marcher par hasard sur des littéraux."
  },
  {
   "f": "Que vaut s.substring(1, 3) ?",
   "v": "Les caractères d'indices 1 et 2 : début inclus, fin exclue."
  },
  {
   "f": "Agrégation minute → heure : quels indices pour l'heure h ?",
   "v": "De h × 60 à h × 60 + 59, soit 60 cases, puis division par 60."
  },
  {
   "f": "Fenêtre glissante de taille k sur n valeurs : combien de fenêtres ?",
   "v": "n − k + 1. La somme suivante = somme − case sortante + case entrante."
  },
  {
   "f": "Histogramme boolean[8][24] : que désigne histo[ligne][heure] ?",
   "v": "Vrai si la température de cette heure tombe dans la tranche de cette ligne ; une case vraie par colonne."
  },
  {
   "f": "Complexité d'une double boucle sur n cases ?",
   "v": "O(n²) : doubler n multiplie le coût par 4. Une dichotomie, c'est O(log n)."
  },
  {
   "f": "Un test JUnit est rouge : par quoi commencer ?",
   "v": "Lire l'attendu et l'obtenu : leur écart désigne souvent le défaut. Puis tracer le cas du test."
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
  }  ,
  {
   "f": "Première connexion ssh : que vérifier ?",
   "v": "L'empreinte du serveur, comparée à celle de l'administrateur ; elle part dans ~/.ssh/known_hosts."
  },
  {
   "f": "Installer sa clé publique sur un serveur ?",
   "v": "ssh-keygen -t ed25519, puis ssh-copy-id compte@machine : elle va dans ~/.ssh/authorized_keys distant."
  },
  {
   "f": "Alias ssh ?",
   "v": "Dans ~/.ssh/config : Host alias, HostName machine, User compte. Puis ssh alias."
  },
  {
   "f": "rsync : miroir exact ?",
   "v": "rsync -av --delete source/ machine:destination (le / copie le contenu, --delete supprime là-bas les disparus)."
  },
  {
   "f": "Chiffrer un fichier avec un mot de passe ?",
   "v": "openssl enc -aes-256-cbc -salt -in f -out g ; déchiffrer avec -d et le même mot de passe."
  },
  {
   "f": "Chiffrer pour quelqu'un en RSA ?",
   "v": "Avec sa clé publique : openssl pkeyutl -encrypt -pubin -inkey publique.pem ; il déchiffre avec sa clé privée."
  },
  {
   "f": "tmux : créer, lister, rattacher, détacher ?",
   "v": "tmux new -s nom ; tmux ls ; tmux attach -t nom ; Ctrl+b puis d."
  },
  {
   "f": "git : cycle complet ?",
   "v": "status, add, commit -m, push ; pull pour récupérer ; checkout -b branche, merge branche."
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
  },
  {
   "f": "Conversion : cardinalité 0,1 côté entité ?",
   "v": "La clé étrangère va dans cette entité et elle est nullable : le lien est facultatif."
  },
  {
   "f": "Conversion : association réflexive ?",
   "v": "Clé étrangère vers la même table, nommée par le rôle (ex. codeParrain référence codeEtudiant)."
  },
  {
   "f": "Conversion : association ternaire ?",
   "v": "Elle devient une table ; sa clé est formée des clés des entités, sauf retrait pour garantir une unicité."
  },
  {
   "f": "CHECK : rôle ?",
   "v": "Contrainte vérifiée par le SGBD à chaque écriture, ex. CHECK (prix >= 0)."
  },
  {
   "f": "Ajouter une clé étrangère après coup ?",
   "v": "ALTER TABLE t ADD CONSTRAINT nom FOREIGN KEY (col) REFERENCES autre (cle)."
  },
  {
   "f": "NOT IN et NULL : piège ?",
   "v": "Si la sous-requête renvoie un NULL, NOT IN ne renvoie aucune ligne : filtrer les NULL ou utiliser NOT EXISTS."
  },
  {
   "f": "Supprimer une ligne encore référencée ?",
   "v": "Refusé par la contrainte de référence : d'abord mettre les clés étrangères à NULL ou supprimer les lignes qui référencent."
  },
  {
   "f": "Ordre de remplissage d'une base ?",
   "v": "D'abord les tables référencées, ensuite celles qui portent les clés étrangères."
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
 ],
 "web": [
  {
   "f": "Quelle est la structure minimale d'une page HTML5, et à quoi servent lang, charset et viewport ?",
   "v": "<!DOCTYPE html> puis <html lang=\"fr\">, <head> avec <meta charset=\"utf-8\">, <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> et <title>, puis <body>. lang aide les lecteurs d'écran, charset fixe l'encodage, viewport adapte la mise en page au mobile."
  },
  {
   "f": "Quand utiliser header, nav, main et footer plutôt que des div ?",
   "v": "header : en-tête de page ou de section ; nav : navigation principale ; main : contenu principal unique de la page ; footer : pied de page ou de section. div ne porte aucun sens : à réserver aux regroupements purement visuels."
  },
  {
   "f": "Quelle différence entre article, section et aside ?",
   "v": "article : contenu autonome et réutilisable (billet, carte, commentaire). section : regroupement thématique, normalement avec un titre. aside : contenu complémentaire lié au contenu voisin (encadré, liens associés)."
  },
  {
   "f": "Quelles règles suivre pour la hiérarchie des titres h1 à h6 ?",
   "v": "Un seul h1 décrivant la page, puis h2, h3… sans sauter de niveau. Les titres décrivent la structure du contenu, pas la taille voulue : la taille se règle en CSS."
  },
  {
   "f": "Comment rendre une image accessible, et quand utiliser figure et figcaption ?",
   "v": "<img src=\"chat.jpg\" alt=\"Chat roux endormi\"> : alt décrit l'image si elle apporte une information, alt=\"\" si elle est décorative. figure regroupe l'image et sa légende figcaption quand la légende fait partie du contenu."
  },
  {
   "f": "Pourquoi préférer strong et em à b et i, et ul/ol à des paragraphes pour une liste ?",
   "v": "strong marque une importance, em une emphase : ce sens est transmis aux lecteurs d'écran, contrairement à b et i purement visuels. ul (sans ordre) et ol (avec ordre) avec des li annoncent une vraie liste et son nombre d'éléments."
  },
  {
   "f": "Dans quel ordre la spécificité CSS départage-t-elle les règles en conflit ?",
   "v": "Du plus faible au plus fort : sélecteur d'élément (p), classe, attribut et pseudo-classe (.carte, [type], :hover), identifiant (#menu), style en ligne, puis !important. À spécificité égale, la dernière règle lue gagne."
  },
  {
   "f": "Quelles propriétés CSS sont héritées par défaut, et lesquelles ne le sont pas ?",
   "v": "Héritées : color, font-family, font-size, line-height, text-align. Non héritées : margin, padding, border, background, width. On peut forcer avec inherit, ou revenir à la valeur initiale avec initial."
  },
  {
   "f": "Quelles sont les quatre zones du modèle de boîte, de l'intérieur vers l'extérieur ?",
   "v": "content (contenu), padding (marge intérieure), border (bordure), margin (marge extérieure). Le fond background couvre le contenu et le padding, pas la margin."
  },
  {
   "f": "Que change box-sizing: border-box, et pourquoi l'appliquer partout ?",
   "v": "Avec * { box-sizing: border-box; }, width et height incluent padding et border. Une boîte de width: 200px fait vraiment 200px, ce qui rend les mises en page prévisibles."
  },
  {
   "f": "Quelle différence entre display: block, inline, inline-block et none ?",
   "v": "block : occupe toute la largeur, retour à la ligne, width/height applicables. inline : dans le texte, width/height ignorés. inline-block : dans le texte mais width/height applicables. none : élément retiré de l'affichage et de l'arbre d'accessibilité."
  },
  {
   "f": "Que fait display: flex, et qu'appelle-t-on axe principal et axe transversal ?",
   "v": "display: flex sur le conteneur place ses enfants directs en ligne flexible. L'axe principal suit flex-direction, l'axe transversal lui est perpendiculaire. justify-content agit sur l'axe principal, align-items sur l'axe transversal."
  },
  {
   "f": "Que valent flex-direction: row et flex-direction: column pour l'axe principal ?",
   "v": "row (défaut) : axe principal horizontal, enfants de gauche à droite. column : axe principal vertical, enfants de haut en bas. justify-content et align-items échangent donc de direction visuelle."
  },
  {
   "f": "Quelles valeurs de justify-content répartissent les enfants sur l'axe principal ?",
   "v": "flex-start (début), center, flex-end (fin), space-between (espace entre, bords collés), space-around (espace autour de chacun), space-evenly (espaces tous égaux)."
  },
  {
   "f": "Quelle différence entre align-items et align-content en Flexbox ?",
   "v": "align-items aligne les enfants sur l'axe transversal dans leur ligne (stretch, center, flex-start, flex-end, baseline). align-content répartit les lignes entre elles et n'agit que s'il y a plusieurs lignes (flex-wrap)."
  },
  {
   "f": "Comment faire passer les enfants Flexbox à la ligne avec un espacement régulier ?",
   "v": "Sur le conteneur : flex-wrap: wrap; autorise le retour à la ligne, et gap: 1rem; fixe l'espace entre enfants, lignes comprises, sans marges à compenser."
  },
  {
   "f": "Que signifie flex: 1 sur un enfant, et à quoi sert align-self ?",
   "v": "flex: 1 équivaut à flex-grow: 1; flex-shrink: 1; flex-basis: 0% : l'enfant prend une part égale de l'espace libre. align-self remplace align-items pour ce seul enfant."
  },
  {
   "f": "Quelle différence entre position: relative et position: absolute ?",
   "v": "relative décale l'élément par rapport à sa place normale, qui reste réservée. absolute le retire du flux et le place avec top/right/bottom/left par rapport à l'ancêtre positionné le plus proche, sinon à la page."
  },
  {
   "f": "Quelle différence entre position: fixed et position: sticky ?",
   "v": "fixed : élément retiré du flux, fixé par rapport à la fenêtre, il ne défile pas. sticky : dans le flux, il défile puis reste collé à top: 0 (par exemple) dans son conteneur."
  },
  {
   "f": "Quelle différence entre rem, em, %, vw et vh ?",
   "v": "rem : relatif à la taille de police de la racine html (souvent 16px, donc 1.5rem = 24px). em : relatif à l'élément parent, avec effets en cascade. % : relatif au conteneur. vw/vh : 1 % de la largeur/hauteur de la fenêtre."
  },
  {
   "f": "À quoi sert z-index, et sur quels éléments agit-il ?",
   "v": "z-index règle l'ordre d'empilement : plus la valeur est grande, plus l'élément est devant. Il n'agit que sur les éléments positionnés (relative, absolute, fixed, sticky) et les enfants Flexbox."
  },
  {
   "f": "Comment déclarer et utiliser une variable CSS ?",
   "v": "Déclaration sur :root { --couleur-principale: #1a5fb4; } puis utilisation : color: var(--couleur-principale); On peut prévoir un repli : var(--couleur-principale, blue)."
  },
  {
   "f": "Que sont les pseudo-classes :hover, :focus, :first-child et :nth-child ?",
   "v": "Elles ciblent un état ou une position : a:hover (survol), a:focus (focus clavier), li:first-child (premier enfant), li:nth-child(2n) (enfants pairs). Elles s'écrivent avec un seul deux-points."
  },
  {
   "f": "Que sont les pseudo-éléments ::before et ::after, et quelle propriété leur est indispensable ?",
   "v": "Ils créent un contenu décoratif avant ou après le contenu de l'élément, par exemple .note::before { content: \"» \"; }. Sans content (même content: \"\"), ils ne s'affichent pas. Jamais d'information essentielle dedans."
  },
  {
   "f": "Comment animer un survol avec transition et transform sans décaler la mise en page ?",
   "v": ".carte { transition: transform 0.2s ease; } .carte:hover { transform: translateY(-4px) scale(1.02); } transform déplace visuellement sans affecter le flux, contrairement à margin ou width."
  },
  {
   "f": "Comment associer correctement une étiquette à un champ de formulaire ?",
   "v": "<label for=\"email\">Adresse e-mail</label> <input id=\"email\" name=\"email\" type=\"email\"> : for reprend l'id du champ. Le placeholder n'est pas une étiquette : il disparaît à la saisie."
  },
  {
   "f": "À quoi servent les attributs type, name et required sur un input ?",
   "v": "type choisit le champ et sa validation (email, password, number, date, checkbox, radio…). name est la clé envoyée avec la valeur. required rend le champ obligatoire avant envoi."
  },
  {
   "f": "Comment regrouper des boutons radio ou des cases à cocher de façon accessible ?",
   "v": "Avec <fieldset> et <legend> décrivant le groupe, chaque choix ayant son label. Les radio d'un même groupe partagent le même name pour n'en sélectionner qu'un. Bouton d'envoi : <button type=\"submit\">, bouton neutre : type=\"button\"."
  },
  {
   "f": "Quel contraste minimal viser entre texte et fond, et quelle autre règle d'accessibilité des couleurs ?",
   "v": "Rapport de contraste d'au moins 4,5:1 pour le texte courant, 3:1 pour le grand texte. Ne jamais transmettre une information par la seule couleur : ajouter un texte, une icône ou un soulignement."
  },
  {
   "f": "Pourquoi ne jamais supprimer le contour de focus, et comment le styliser ?",
   "v": "Le focus visible permet la navigation au clavier : outline: none sans remplacement la rend impossible. On le stylise avec :focus-visible { outline: 3px solid var(--couleur-principale); outline-offset: 2px; }"
  },
  {
   "f": "Dans les DevTools, comment savoir pourquoi une règle CSS ne s'applique pas ?",
   "v": "Inspecter l'élément (clic droit, Inspecter) : le panneau Styles montre les règles appliquées, celles barrées sont écrasées par une règle plus spécifique ou plus tardive. Le schéma du modèle de boîte y affiche content, padding, border et margin."
  },
  {
   "f": "Quelle méthode suivre pour déboguer une mise en page qui déborde ?",
   "v": "Inspecter l'élément fautif, vérifier box-sizing, width, padding et margin dans les DevTools, désactiver les règles une à une pour isoler la cause, tester en largeur mobile, puis valider le HTML et le CSS avec les validateurs du W3C."
  }
 ]
};
if (typeof module !== 'undefined') module.exports = window.CARTES_DONNEES;
