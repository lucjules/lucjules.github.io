window.WEB_CONTENUS = window.WEB_CONTENUS || {};
window.WEB_CONTENUS.entrainement = {
  "id": "entrainement",
  "titre": "Entraînement aux épreuves",
  "code": "R1.02 · Chapitre 4",
  "lead": "Se préparer aux formats d’épreuve du module : chasser un défaut unique avec méthode, construire la page complète du mini-projet, et s’entraîner au QCM sans IA avec un questionnaire de 40 questions couvrant tout le programme.",
  "lecons": [
    {
      "id": "l1",
      "titre": "Chasse au défaut : la méthode",
      "skill": "Symptôme, hypothèses, DevTools, une correction à la fois",
      "corps": "<h2>Un défaut se chasse, il ne se devine pas</h2><p>Face à une page cassée, le réflexe du débutant est de modifier le code au hasard jusqu’à ce que « ça remarche ». C’est lent, et cela crée souvent un second défaut en réparant le premier. La chasse au défaut est un exercice à part entière dans ce module : on vous donne une page qui présente un symptôme précis, et une seule cause, corrigeable en quelques lignes. La compétence évaluée n’est pas de taper vite, mais de raisonner : observer le symptôme, formuler des hypothèses, vérifier avec les outils, corriger une seule chose, puis contrôler que le symptôme a disparu sans rien casser d’autre.</p><h2>La méthode en cinq temps</h2><ol><li><strong>Lire le symptôme</strong> et le reformuler précisément : qu’est-ce qui devrait se passer, qu’est-ce qui se passe réellement ? « Le badge est dans le coin de la page au lieu du coin de la carte » est un symptôme exploitable ; « c’est cassé » ne l’est pas.</li><li><strong>Formuler deux ou trois hypothèses</strong> avant de toucher au code. Pour un badge mal placé : le parent n’est pas positionné, ou les coordonnées sont fausses, ou le badge n’est pas dans la carte.</li><li><strong>Vérifier avec les DevTools</strong> : inspecter l’élément, lire les styles calculés, cocher et décocher des propriétés pour tester une hypothèse sans modifier le fichier.</li><li><strong>Corriger une seule chose</strong> dans le code, la plus petite correction possible.</li><li><strong>Retester</strong> le symptôme, puis jeter un œil au reste de la page pour vérifier qu’on n’a rien déplacé d’autre.</li></ol><p>Les outils de développement sont l’instrument central. L’inspecteur montre l’arbre HTML réel — celui que le navigateur a construit, parfois différent de ce que vous croyez avoir écrit, par exemple quand une balise mal fermée déplace des éléments. Le panneau Styles montre quelles règles s’appliquent, lesquelles sont barrées parce qu’une règle plus spécifique gagne, et lesquelles sont ignorées parce que la propriété ou la valeur est invalide. Les styles calculés donnent la valeur finale de chaque propriété : c’est là qu’on vérifie qu’un <code>position</code>, un <code>display</code> ou une couleur vaut bien ce qu’on attend.</p><aside class=\"note retenir\"><div class=\"note-h\">À retenir</div><div class=\"note-b\"><p>Symptôme → hypothèses → vérification DevTools → une correction → retest. Modifier le code avant d’avoir une hypothèse, c’est tirer dans le noir.</p></div></aside><h2>Les familles de défauts</h2><p>Les défauts de ce module se rangent en familles, et chaque famille a ses suspects habituels. Connaître cette carte permet de formuler les bonnes hypothèses dès la lecture du symptôme.</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Famille</th><th>Symptômes typiques</th><th>Suspects habituels</th></tr></thead><tbody><tr><td>Structure HTML</td><td>Élément au mauvais endroit, clic sans effet, liste bizarre</td><td>Balise mal fermée, imbrication invalide, label non associé, bouton hors du form</td></tr><tr><td>Style et cascade</td><td>Couleur ou taille inchangée malgré la règle écrite</td><td>Propriété mal orthographiée, sélecteur qui ne vise rien, spécificité d’une règle concurrente</td></tr><tr><td>Modèle de boîte</td><td>Débordement, défilement horizontal, tailles inattendues</td><td><code>box-sizing</code> absent, <code>width: 100%</code> + padding, marges qui s’effondrent</td></tr><tr><td>Flexbox</td><td>Éléments collés, centrés sur le mauvais axe, colonne au lieu de rangée</td><td>Confusion <code>justify-content</code> / <code>align-items</code>, <code>flex-direction</code> oublié, <code>gap</code> absent</td></tr><tr><td>Positionnement</td><td>Badge dans le coin de la page, élément qui recouvre tout</td><td>Parent sans <code>position: relative</code>, coordonnées oubliées, <code>z-index</code> mal compris</td></tr><tr><td>Variables</td><td>Couleur absente, fond transparent, thème incohérent</td><td>Nom de variable mal orthographié dans <code>var()</code> ou dans <code>:root</code></td></tr><tr><td>Transitions</td><td>Changement brutal, animation dans un seul sens</td><td><code>transition</code> déclarée sur <code>:hover</code> au lieu de l’état de base, propriété transitionnée ≠ propriété modifiée</td></tr><tr><td>Formulaire</td><td>Envoi sans validation, bouton inerte, étiquette non cliquable</td><td><code>type=\"button\"</code> au lieu de <code>submit</code>, champ en <code>type=\"text\"</code>, <code>for</code>/<code>id</code> désaccordés</td></tr></tbody></table></div><h2>Lire les indices</h2><p>Chaque famille laisse des indices caractéristiques. Une propriété affichée avec un avertissement dans les DevTools est une propriété invalide : faute de frappe ou valeur impossible. Une règle entièrement barrée a perdu contre une règle plus spécifique. Un élément en <code>position: absolute</code> qui se place par rapport à la page signale presque toujours un ancêtre positionné manquant. Une couleur qui retombe sur la valeur par défaut alors qu’une variable est utilisée signale un nom de variable introuvable : <code>var(--primair)</code> ne vaut rien si la variable s’appelle <code>--primaire</code>, et le navigateur ne signale aucune erreur visible, la déclaration est simplement invalide au moment du calcul.</p><p>Le même silence vaut pour les fautes de frappe en général : HTML et CSS ne plantent pas, ils ignorent. Une balise inconnue devient un élément générique, une propriété inconnue est sautée, un sélecteur qui ne correspond à rien ne fait rien. C’est pour cela que « rien ne se passe » est un symptôme précieux : il pointe vers quelque chose qui est ignoré, pas vers quelque chose qui est faux au sens d’une erreur bloquante.</p><aside class=\"note attention\"><div class=\"note-h\">Piège fréquent</div><div class=\"note-b\"><p>Le navigateur ne signale presque jamais les fautes de frappe : il les ignore en silence. Quand une règle « ne fait rien », relisez-la caractère par caractère et vérifiez dans les DevTools si elle est reconnue.</p></div></aside><h2>Fiche symptôme → cause probable</h2><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Symptôme</th><th>Premier endroit à regarder</th></tr></thead><tbody><tr><td>Le badge est dans le coin de la fenêtre</td><td>Le parent a-t-il <code>position: relative</code> ?</td></tr><tr><td>Les cartes sont collées à gauche au lieu d’être centrées</td><td><code>justify-content</code> sur le conteneur flex (axe principal)</td></tr><tr><td>Le survol change d’un coup, sans douceur</td><td><code>transition</code> sur l’état de base, et sur la bonne propriété</td></tr><tr><td>Le bouton ne soumet pas le formulaire</td><td><code>type=\"submit\"</code> et bouton dans le <code>&lt;form&gt;</code></td></tr><tr><td>Cliquer l’étiquette ne focalise pas le champ</td><td><code>for</code> du label et <code>id</code> du champ identiques ?</td></tr><tr><td>La couleur de la variable ne s’applique pas</td><td>Orthographe du nom dans <code>:root</code> et dans <code>var()</code></td></tr><tr><td>Défilement horizontal inexpliqué</td><td><code>width: 100%</code> + padding sans <code>border-box</code></td></tr><tr><td>La règle écrite ne change rien</td><td>Sélecteur, orthographe de la propriété, spécificité concurrente</td></tr></tbody></table></div><p>Les huit exercices de cette leçon couvrent ces familles, un défaut à la fois. Pour chacun, prenez le temps d’énoncer le symptôme et vos hypothèses avant de modifier quoi que ce soit : c’est ce raisonnement, autant que la correction, qui est entraîné.</p>",
      "exos": [
        "d1",
        "d2",
        "d3",
        "d4",
        "d5",
        "d6",
        "d7",
        "d8"
      ]
    },
    {
      "id": "l2",
      "titre": "Épreuve sans IA : QCM et mini-projet",
      "skill": "Format type, grille de critères, stratégie et gestion du temps",
      "corps": "<h2>Le format type d’une épreuve sans IA</h2><p>Une épreuve sans IA de ce module combine généralement deux parties : un QCM chronométré, qui vérifie la connaissance précise du cours, et un mini-projet, qui vérifie la capacité à produire une page complète. Savoir à quoi s’attendre change la façon de réviser : le QCM demande des réflexes exacts (valeurs, seuils, comportements), le mini-projet demande une méthode de construction fiable, répétée jusqu’à devenir automatique. Cette leçon décrit le format générique et la stratégie ; les exercices qui suivent vous y entraînent directement.</p><h2>Le QCM chronométré</h2><p>Les questions portent sur tout le programme : sémantique HTML, modèle de boîte et cascade, Flexbox, positionnement, unités, variables, pseudo-classes et pseudo-éléments, transitions et transformations, formulaires et accessibilité, contraste, outils de développement. Le niveau est celui d’une lecture attentive du cours : on ne demande pas de réciter, mais de prévoir un comportement. « Que se passe-t-il si le parent n’est pas positionné ? », « Quelle déclaration gagne entre ces deux règles ? », « Ce gris passe-t-il le seuil de contraste ? » sont des questions typiques.</p><p>La stratégie tient en trois points. D’abord, répondre à tout : une question laissée vide ne rapporte jamais rien, alors qu’une réponse éliminant deux choix absurdes a une vraie chance. Ensuite, gérer le temps en deux passes : une première passe rapide sur les questions sûres, une seconde sur celles qui demandent de réfléchir ou de calculer. Enfin, se méfier des réponses « presque justes » : en CSS, une propriété voisine (<code>align-items</code> au lieu de <code>justify-content</code>) ou une valeur approchée (3:1 au lieu de 4,5:1) sont les pièges standard. Le questionnaire de 40 questions associé à ce chapitre reproduit ce format et ce niveau.</p><aside class=\"note retenir\"><div class=\"note-h\">À retenir</div><div class=\"note-b\"><p>QCM : tout répondre, deux passes, méfiance envers les propriétés voisines et les valeurs approchées.</p></div></aside><h2>Le mini-projet : une page complète</h2><p>Le mini-projet type demande une page entière, construite à partir d’une maquette ou d’une description : un en-tête avec navigation, une section d’accueil (hero), une rangée de trois cartes dont une porte un badge, un formulaire, et un pied de page. Ce n’est pas un hasard si ces éléments reviennent : chacun teste une famille de compétences du module, et ensemble ils forment la page que vous devez savoir produire sans hésiter.</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Critère</th><th>Ce qui est vérifié</th></tr></thead><tbody><tr><td>Structure</td><td><code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>footer</code> ; un seul <code>h1</code>, hiérarchie sans saut</td></tr><tr><td>Flexbox et unités</td><td>Cartes en rangée flex avec <code>gap</code>, espacements en <code>rem</code>, page lisible à 400px sans défilement horizontal</td></tr><tr><td>Variables et badge</td><td>Au moins trois variables dans <code>:root</code> réutilisées ; badge en <code>position: absolute</code> dans une carte en <code>position: relative</code></td></tr><tr><td>Pseudo et transitions</td><td>Un pseudo-élément (<code>::before</code> ou <code>::after</code>), une transition au survol, un focus visible</td></tr><tr><td>Formulaire accessible</td><td>Labels associés, types adaptés, <code>required</code>, bouton submit dans le formulaire, contraste ≥ 4,5:1</td></tr></tbody></table></div><p>La grille dit l’essentiel : on ne note pas seulement l’apparence, on note le code. Une page qui « ressemble » à la maquette mais construite en div génériques, avec des pixels partout et un formulaire sans labels, perd les points de structure, d’unités et d’accessibilité. À l’inverse, une page sobre mais sémantique, en rem, avec variables et formulaire propre, coche presque toutes les cases.</p><h2>Stratégie de construction</h2><ol><li><strong>Structure d’abord</strong> : écrire tout le HTML sémantique, titres, cartes, formulaire complet avec labels, avant la moindre règle CSS. Une page sans style mais complète vaut déjà une partie des points.</li><li><strong>Variables et base</strong> : déclarer les couleurs et espacements dans <code>:root</code>, poser <code>box-sizing: border-box</code> et la police, avec <code>font: inherit</code> pour les contrôles.</li><li><strong>Grandes zones</strong> : en-tête et navigation en flex, hero, rangée de cartes en flex avec <code>gap</code>, pied de page.</li><li><strong>Détails notés</strong> : badge positionné, pseudo-élément, transition, focus visible, contraste vérifié.</li><li><strong>Contrôles finaux</strong> : largeur de 400px, navigation au clavier, clic sur les labels, envoi du formulaire vide puis rempli.</li></ol><p>Cet ordre protège contre le piège classique : passer la moitié du temps sur un dégradé de hero et livrer un formulaire inachevé. Les critères sont répartis sur toute la page ; mieux vaut tout faire simplement que la moitié brillamment. Si le temps manque, une page complète et sobre bat toujours une page inachevée et sophistiquée.</p><aside class=\"note attention\"><div class=\"note-h\">Piège fréquent</div><div class=\"note-b\"><p>Ne commencez pas par le détail qui vous plaît. Structure complète d’abord, style ensuite, finitions en dernier : c’est l’ordre qui maximise les points quand le temps est compté.</p></div></aside><h2>Gestion du temps</h2><p>Répartissez le temps avant de commencer : par exemple un tiers pour la structure et les grandes zones, un tiers pour les détails notés, et gardez systématiquement les dernières minutes pour les contrôles — 400px, clavier, labels, contraste. Ces vérifications attrapent les défauts qui coûtent des points bêtement : un badge dans le coin de la page, un défilement horizontal, un label désaccordé. Entraînez-vous en conditions réelles : le mini-projet guidé de cette leçon reprend exactement la page type, et le refaire sans regarder la solution, en vous chronométrant, est le meilleur test de préparation.</p><p>Enfin, relisez l’énoncé avant de rendre : chaque exigence explicite (nombre de cartes, présence d’un badge, type de champ) correspond à un critère. Cocher mentalement la liste des demandes, une par une, prend deux minutes et évite les oublis les plus coûteux.</p>",
      "exos": [
        "mini-projet",
        "m1",
        "m2",
        "m3",
        "m4"
      ]
    }
  ],
  "exercices": {
    "d1": {
      "type": "defaut",
      "titre": "La navigation mal imbriquée",
      "consigne": "Symptôme : les puces de la liste de navigation s’affichent de travers et le code de la liste n’est pas valide, alors que les liens fonctionnent. Corrigez l’imbrication (la structure de la liste doit rester une liste de liens).",
      "html": "<nav>\n  <ul>\n    <a href=\"#\"><li>Accueil</li></a>\n    <a href=\"#\"><li>Cours</li></a>\n    <a href=\"#\"><li>Contact</li></a>\n  </ul>\n</nav>",
      "css": "body{font-family:system-ui,sans-serif;padding:1rem}nav ul{display:flex;gap:1rem;list-style:none;padding:0}a{color:#1d4ed8}",
      "hauteur": 200,
      "verifs": [
        {
          "sel": "nav ul li a",
          "nombre": 3,
          "msg": "La liste contient trois éléments, chacun avec un lien"
        },
        {
          "sel": "nav a li",
          "absent": true,
          "msg": "Aucun li n’est imbriqué dans un lien"
        },
        {
          "sel": "nav li",
          "nombre": 3,
          "msg": "Trois éléments de liste sont présents"
        }
      ],
      "indice": "Dans une liste, quel élément a le droit d’être l’enfant direct de ul ?",
      "solution": {
        "html": "<nav>\n  <ul>\n    <li><a href=\"#\">Accueil</a></li>\n    <li><a href=\"#\">Cours</a></li>\n    <li><a href=\"#\">Contact</a></li>\n  </ul>\n</nav>",
        "css": "body{font-family:system-ui,sans-serif;padding:1rem}nav ul{display:flex;gap:1rem;list-style:none;padding:0}a{color:#1d4ed8}"
      },
      "expl": "Un ul ne peut contenir directement que des li. Ici les a entouraient les li : imbrication invalide, que le navigateur tolère mal. La forme correcte est li contenant a."
    },
    "d2": {
      "type": "defaut",
      "titre": "La couleur qui ne prend pas",
      "consigne": "Symptôme : le titre d’alerte devrait être rouge foncé (#b91c1c), il reste noir, alors que la règle semble écrite. Corrigez le défaut (une ligne suffit).",
      "html": "<h2 class=\"alerte\">Attention, places limitées</h2>\n<p>Les inscriptions ferment bientôt.</p>",
      "css": "body{font-family:system-ui,sans-serif;padding:1rem}\n.alerte {\n  colour: #b91c1c;\n}",
      "hauteur": 200,
      "verifs": [
        {
          "sel": ".alerte",
          "style": {
            "color": "rgb(185, 28, 28)"
          },
          "msg": "Le titre est bien en #b91c1c"
        },
        {
          "sel": "h2.alerte",
          "msg": "Le titre d’alerte est toujours présent"
        },
        {
          "sel": "p",
          "texte": "inscriptions",
          "msg": "Le texte d’accompagnement est inchangé"
        }
      ],
      "indice": "Le navigateur ignore en silence ce qu’il ne reconnaît pas. Relisez la propriété caractère par caractère.",
      "solution": {
        "html": "<h2 class=\"alerte\">Attention, places limitées</h2>\n<p>Les inscriptions ferment bientôt.</p>",
        "css": "body{font-family:system-ui,sans-serif;padding:1rem}\n.alerte {\n  color: #b91c1c;\n}"
      },
      "expl": "La propriété était écrite « colour », à l’anglaise britannique : inconnue du navigateur, elle était ignorée sans erreur. En CSS, c’est « color ». Les DevTools signalent ce type de propriété invalide dans le panneau Styles."
    },
    "d3": {
      "type": "defaut",
      "titre": "Les cartes collées à gauche",
      "consigne": "Symptôme : les trois cartes devraient être centrées horizontalement dans leur rangée, elles restent collées au bord gauche, alors qu’un centrage est bien déclaré dans le CSS. Corrigez le défaut (une ligne suffit).",
      "html": "<div class=\"rangee\">\n  <div class=\"carte\">HTML</div>\n  <div class=\"carte\">CSS</div>\n  <div class=\"carte\">Accessibilité</div>\n</div>",
      "css": "body{font-family:system-ui,sans-serif;padding:1rem}\n.rangee{display:flex;gap:1rem;align-items:center;background:#eef2ff;padding:1rem}\n.carte{background:#fff;border:2px solid #1d4ed8;border-radius:.5rem;padding:1rem}",
      "hauteur": 220,
      "verifs": [
        {
          "sel": ".rangee",
          "style": {
            "display": "flex",
            "justify-content": "center"
          },
          "msg": "La rangée centre ses cartes sur l’axe principal"
        },
        {
          "sel": ".carte",
          "nombre": 3,
          "msg": "Les trois cartes sont présentes"
        },
        {
          "sel": ".rangee",
          "style": {
            "column-gap": "16px"
          },
          "msg": "L’espacement de 1rem entre cartes est conservé"
        }
      ],
      "indice": "En flex en rangée, quel axe est horizontal, et quelle propriété distribue le long de cet axe ?",
      "solution": {
        "html": "<div class=\"rangee\">\n  <div class=\"carte\">HTML</div>\n  <div class=\"carte\">CSS</div>\n  <div class=\"carte\">Accessibilité</div>\n</div>",
        "css": "body{font-family:system-ui,sans-serif;padding:1rem}\n.rangee{display:flex;gap:1rem;justify-content:center;background:#eef2ff;padding:1rem}\n.carte{background:#fff;border:2px solid #1d4ed8;border-radius:.5rem;padding:1rem}"
      },
      "expl": "align-items centre sur l’axe transversal (vertical en rangée), pas horizontalement. Pour centrer le long de l’axe principal, c’est justify-content: center. Confusion classique entre les deux propriétés."
    },
    "d4": {
      "type": "defaut",
      "titre": "Le badge fugueur",
      "consigne": "Symptôme : le badge « Nouveau » devrait être dans le coin supérieur droit de la carte, il se retrouve dans le coin de la page. Corrigez le défaut (une ligne suffit).",
      "html": "<article class=\"carte\">\n  <span class=\"badge\">Nouveau</span>\n  <h3>Atelier Flexbox</h3>\n  <p>Centrer, aligner, distribuer : les réflexes de base.</p>\n</article>",
      "css": "body{font-family:system-ui,sans-serif;padding:1rem}\n.carte{border:2px solid #374151;border-radius:.75rem;padding:1rem;max-width:20rem}\n.badge{position:absolute;top:.75rem;right:.75rem;background:#b91c1c;color:#fff;padding:.25rem .625rem;border-radius:999px;font-size:.8125rem}",
      "hauteur": 240,
      "verifs": [
        {
          "sel": ".carte",
          "style": {
            "position": "relative"
          },
          "msg": "La carte sert de référence au positionnement"
        },
        {
          "sel": ".badge",
          "style": {
            "position": "absolute"
          },
          "msg": "Le badge reste en position absolue"
        },
        {
          "sel": ".badge",
          "texte": "Nouveau",
          "msg": "Le badge affiche toujours « Nouveau »"
        }
      ],
      "indice": "Par rapport à quoi un élément en position absolute se place-t-il ? Que manque-t-il à son parent ?",
      "solution": {
        "html": "<article class=\"carte\">\n  <span class=\"badge\">Nouveau</span>\n  <h3>Atelier Flexbox</h3>\n  <p>Centrer, aligner, distribuer : les réflexes de base.</p>\n</article>",
        "css": "body{font-family:system-ui,sans-serif;padding:1rem}\n.carte{position:relative;border:2px solid #374151;border-radius:.75rem;padding:1rem;max-width:20rem}\n.badge{position:absolute;top:.75rem;right:.75rem;background:#b91c1c;color:#fff;padding:.25rem .625rem;border-radius:999px;font-size:.8125rem}"
      },
      "expl": "Un élément absolute se place par rapport à son plus proche ancêtre positionné. Sans position: relative sur la carte, le badge remontait jusqu’à la page. Une ligne sur le parent suffit."
    },
    "d5": {
      "type": "defaut",
      "titre": "La variable muette",
      "consigne": "Symptôme : le bouton devrait avoir un fond bleu (#1d4ed8) défini par une variable, il reste sans fond coloré, sans aucun message d’erreur. Corrigez le défaut (une ligne suffit, gardez l’usage d’une variable).",
      "html": "<button class=\"bouton\" type=\"button\">Commencer</button>",
      "css": ":root{--primaire:#1d4ed8}\nbody{font-family:system-ui,sans-serif;padding:1rem}\n.bouton{background:var(--primair);color:#fff;border:none;padding:.75rem 1.25rem;border-radius:.5rem;font:inherit;cursor:pointer}",
      "hauteur": 200,
      "verifs": [
        {
          "sel": ".bouton",
          "style": {
            "background-color": "rgb(29, 78, 216)"
          },
          "msg": "Le bouton a bien le fond #1d4ed8"
        },
        {
          "css": "(--primaire\\s*:[\\s\\S]*var\\(--primaire\\)|--primair\\s*:[\\s\\S]*var\\(--primair\\))",
          "msg": "Le nom déclaré et le nom utilisé dans var() concordent"
        },
        {
          "sel": ".bouton",
          "texte": "Commencer",
          "msg": "Le bouton est toujours présent"
        }
      ],
      "indice": "Comparez le nom déclaré dans :root et le nom utilisé dans var(), lettre par lettre.",
      "solution": {
        "html": "<button class=\"bouton\" type=\"button\">Commencer</button>",
        "css": ":root{--primaire:#1d4ed8}\nbody{font-family:system-ui,sans-serif;padding:1rem}\n.bouton{background:var(--primaire);color:#fff;border:none;padding:.75rem 1.25rem;border-radius:.5rem;font:inherit;cursor:pointer}"
      },
      "expl": "La variable déclarée s’appelle --primaire, mais var(--primair) cherchait un nom inexistant : la déclaration devient invalide au calcul et le fond retombe sur la valeur par défaut, sans erreur visible."
    },
    "d6": {
      "type": "defaut",
      "titre": "Le survol brutal",
      "consigne": "Symptôme : au survol, le bouton devrait grandir en douceur (transition de 0.3s sur transform) ; il change de taille d’un coup, sans aucune animation, alors qu’une transition est déclarée. Corrigez le défaut (une ligne suffit).",
      "html": "<button class=\"bouton\" type=\"button\">Survolez-moi</button>",
      "css": "body{font-family:system-ui,sans-serif;padding:2rem}\n.bouton{background:#1d4ed8;color:#fff;border:none;padding:.75rem 1.25rem;border-radius:.5rem;font:inherit;cursor:pointer;transition:background-color 0.3s ease}\n.bouton:hover{transform:scale(1.08)}",
      "hauteur": 200,
      "verifs": [
        {
          "css": "transition\\s*:[^;}]*transform",
          "msg": "La transition porte sur transform"
        },
        {
          "css": ":hover\\s*\\{[^}]*transform\\s*:\\s*scale",
          "msg": "Le survol modifie toujours transform"
        },
        {
          "sel": ".bouton",
          "texte": "Survolez-moi",
          "msg": "Le bouton est toujours présent"
        }
      ],
      "indice": "Quelle propriété change au survol, et sur quelle propriété porte la transition déclarée ?",
      "solution": {
        "html": "<button class=\"bouton\" type=\"button\">Survolez-moi</button>",
        "css": "body{font-family:system-ui,sans-serif;padding:2rem}\n.bouton{background:#1d4ed8;color:#fff;border:none;padding:.75rem 1.25rem;border-radius:.5rem;font:inherit;cursor:pointer;transition:transform 0.3s ease}\n.bouton:hover{transform:scale(1.08)}"
      },
      "expl": "La transition portait sur background-color alors que le survol modifie transform : la propriété qui change n’était pas transitionnée, d’où le saut brutal. La transition doit nommer la propriété animée, et être déclarée sur l’état de base."
    },
    "d7": {
      "type": "defaut",
      "titre": "Le bouton qui ne soumet rien",
      "consigne": "Symptôme : cliquer sur « Envoyer » ne déclenche ni validation ni envoi, même avec le champ vide alors qu’il est obligatoire. Corrigez le défaut (une ligne suffit).",
      "html": "<form action=\"#\" method=\"post\">\n  <label for=\"courriel\">Adresse électronique</label>\n  <input id=\"courriel\" name=\"courriel\" type=\"email\" required>\n  <button type=\"button\">Envoyer</button>\n</form>",
      "css": "body{font-family:system-ui,sans-serif;padding:1rem}label{display:block;margin-bottom:.375rem}input{padding:.5rem;font:inherit}button{padding:.5rem 1rem;font:inherit;margin-left:.5rem}",
      "hauteur": 240,
      "verifs": [
        {
          "sel": "form button[type=\"submit\"]",
          "msg": "Le bouton envoie le formulaire"
        },
        {
          "sel": "input[type=\"email\"][required]",
          "msg": "Le champ email obligatoire est toujours là"
        },
        {
          "html": "type=\"submit\"",
          "msg": "Le bouton déclare le type submit"
        },
        {
          "html": "<label[^>]+for=\"([^\"]+)\"[\\s\\S]*<input[^>]+id=\"\\1\"",
          "msg": "Le label reste associé au champ"
        }
      ],
      "indice": "Tous les boutons ne font pas la même chose. Que fait celui-ci, par lui-même ?",
      "solution": {
        "html": "<form action=\"#\" method=\"post\">\n  <label for=\"courriel\">Adresse électronique</label>\n  <input id=\"courriel\" name=\"courriel\" type=\"email\" required>\n  <button type=\"submit\">Envoyer</button>\n</form>",
        "css": "body{font-family:system-ui,sans-serif;padding:1rem}label{display:block;margin-bottom:.375rem}input{padding:.5rem;font:inherit}button{padding:.5rem 1rem;font:inherit;margin-left:.5rem}"
      },
      "expl": "Un bouton type=\"button\" ne fait rien sans JavaScript : ni envoi, ni validation. Le bouton d’envoi est type=\"submit\", placé dans le formulaire."
    },
    "d8": {
      "type": "defaut",
      "titre": "La carte qui déborde",
      "consigne": "Symptôme : la carte, déclarée en width: 100%, dépasse de son conteneur et provoque un défilement horizontal. Corrigez le défaut (une ligne suffit, gardez width: 100% et le padding).",
      "html": "<div class=\"conteneur\">\n  <article class=\"carte\">\n    <h3>Modèle de boîte</h3>\n    <p>Contenu, padding, bordure, marge.</p>\n  </article>\n</div>",
      "css": "body{font-family:system-ui,sans-serif;padding:1rem}\n.conteneur{max-width:24rem;background:#eef2ff;padding:1rem}\n.carte{width:100%;padding:1.5rem;border:3px solid #1d4ed8;border-radius:.75rem;background:#fff}",
      "hauteur": 240,
      "verifs": [
        {
          "sel": ".carte",
          "style": {
            "box-sizing": "border-box"
          },
          "msg": "La largeur inclut padding et bordure"
        },
        {
          "css": "width\\s*:\\s*100%",
          "msg": "La carte reste en width: 100%"
        },
        {
          "css": "box-sizing\\s*:\\s*border-box",
          "msg": "box-sizing: border-box est déclaré"
        }
      ],
      "indice": "Par défaut, que couvre exactement la largeur déclarée : le contenu seul, ou contenu + padding + bordure ?",
      "solution": {
        "html": "<div class=\"conteneur\">\n  <article class=\"carte\">\n    <h3>Modèle de boîte</h3>\n    <p>Contenu, padding, bordure, marge.</p>\n  </article>\n</div>",
        "css": "body{font-family:system-ui,sans-serif;padding:1rem}\n.conteneur{max-width:24rem;background:#eef2ff;padding:1rem}\n.carte{box-sizing:border-box;width:100%;padding:1.5rem;border:3px solid #1d4ed8;border-radius:.75rem;background:#fff}"
      },
      "expl": "Sans border-box, width: 100% ne couvre que le contenu : le padding (1.5rem de chaque côté) et la bordure s’ajoutent, et la carte dépasse. box-sizing: border-box fait entrer padding et bordure dans la largeur déclarée."
    },
    "mini-projet": {
      "type": "atelier",
      "titre": "Mini-projet guidé : la page complète",
      "consigne": "Construisez la page type d’épreuve à partir du squelette : un header avec une nav de 3 liens, une section hero avec un h1, trois cartes (article.carte) dont la première porte un badge (span.badge) en position absolute dans la carte, au moins trois variables dans :root réutilisées dans le CSS, un formulaire avec label associé à un champ email obligatoire et un bouton submit, et un footer. Espacements en rem, page lisible à 400px.",
      "html": "<header>\n  <p class=\"logo\">RéviWeb</p>\n  <!-- nav : 3 liens -->\n</header>\n<main>\n  <section class=\"hero\">\n    <h1>Réviser le web, chapitre par chapitre</h1>\n    <p>HTML sémantique, CSS moderne, formulaires accessibles.</p>\n  </section>\n  <!-- 3 cartes article.carte, badge sur la première -->\n  <!-- formulaire : label + email obligatoire + submit -->\n</main>\n<!-- footer -->",
      "css": "body{font-family:system-ui,sans-serif;margin:0;padding:1rem}\n/* À compléter : variables :root, flex, badge, formulaire */",
      "hauteur": 560,
      "verifs": [
        {
          "sel": "header nav a",
          "nombre": 3,
          "msg": "Le header contient une nav de 3 liens"
        },
        {
          "sel": ".carte",
          "nombre": 3,
          "msg": "Il y a exactement trois cartes"
        },
        {
          "sel": ".badge",
          "style": {
            "position": "absolute"
          },
          "msg": "Le badge est en position absolute"
        },
        {
          "css": ":root\\s*\\{[^}]*--[\\w-]+\\s*:[^}]*--[\\w-]+\\s*:[^}]*--[\\w-]+\\s*:",
          "msg": "Au moins trois variables sont déclarées dans :root"
        },
        {
          "html": "<label[^>]+for=\"([^\"]+)\"[\\s\\S]*<input[^>]+id=\"\\1\"[^>]*type=\"email\"",
          "msg": "Le label est associé au champ email"
        },
        {
          "sel": "footer",
          "msg": "Le footer est présent"
        }
      ],
      "indice": "Suivez l’ordre de la leçon : structure complète d’abord, variables et grandes zones ensuite, badge et finitions en dernier.",
      "solution": {
        "html": "<header>\n  <p class=\"logo\">RéviWeb</p>\n  <nav>\n    <ul>\n      <li><a href=\"#\">Accueil</a></li>\n      <li><a href=\"#\">Chapitres</a></li>\n      <li><a href=\"#\">Entraînement</a></li>\n    </ul>\n  </nav>\n</header>\n<main>\n  <section class=\"hero\">\n    <h1>Réviser le web, chapitre par chapitre</h1>\n    <p>HTML sémantique, CSS moderne, formulaires accessibles.</p>\n  </section>\n  <section class=\"cartes\">\n    <article class=\"carte\">\n      <span class=\"badge\">Nouveau</span>\n      <h2>Structure HTML</h2>\n      <p>Balises sémantiques et hiérarchie des titres.</p>\n    </article>\n    <article class=\"carte\">\n      <h2>Flexbox</h2>\n      <p>Aligner et distribuer sans se battre avec les marges.</p>\n    </article>\n    <article class=\"carte\">\n      <h2>Formulaires</h2>\n      <p>Labels, validation native et accessibilité.</p>\n    </article>\n  </section>\n  <form action=\"#\" method=\"post\">\n    <label for=\"courriel\">Recevoir les nouveautés</label>\n    <input id=\"courriel\" name=\"courriel\" type=\"email\" required>\n    <button type=\"submit\">S’inscrire</button>\n  </form>\n</main>\n<footer>\n  <p>RéviWeb — révisions de développement web.</p>\n</footer>",
        "css": ":root{--primaire:#1d4ed8;--texte:#111827;--fond:#eef2ff;--rayon:0.75rem}\n*{box-sizing:border-box}\nbody{font-family:system-ui,sans-serif;margin:0;padding:1rem;color:var(--texte)}\nheader{display:flex;justify-content:space-between;align-items:center;gap:1rem}\n.logo{font-weight:700;margin:0}\nnav ul{display:flex;gap:1rem;list-style:none;margin:0;padding:0}\nnav a{color:var(--primaire)}\n.hero{background:var(--fond);border-radius:var(--rayon);padding:2rem 1.5rem;margin-block:1.5rem}\n.cartes{display:flex;gap:1rem;flex-wrap:wrap}\n.carte{position:relative;flex:1 1 12rem;border:2px solid var(--primaire);border-radius:var(--rayon);padding:1rem}\n.badge{position:absolute;top:0.75rem;right:0.75rem;background:#b91c1c;color:#fff;padding:0.25rem 0.625rem;border-radius:999px;font-size:0.8125rem}\nform{display:flex;flex-direction:column;gap:0.75rem;max-width:28rem;margin-top:1.5rem}\ninput,button{font:inherit}\ninput{padding:0.75rem 1rem;border:2px solid #6b7280;border-radius:0.5rem}\nbutton{padding:0.75rem 1rem;background:var(--primaire);color:#fff;border:none;border-radius:0.5rem;cursor:pointer;transition:transform 0.2s ease}\nbutton:hover{transform:scale(1.03)}\ninput:focus-visible,button:focus-visible,a:focus-visible{outline:3px solid var(--primaire);outline-offset:2px}\nfooter{margin-top:2rem;border-top:2px solid var(--fond);padding-top:1rem}"
      },
      "expl": "La page coche la grille : structure sémantique complète, nav et cartes en flex, variables réutilisées, badge absolute dans une carte relative, formulaire étiqueté et validé nativement, focus visible. C’est le modèle à savoir reproduire sans aide."
    },
    "m1": {
      "type": "qcm",
      "q": "En épreuve, par quoi faut-il commencer le mini-projet ?",
      "choix": [
        "Par le dégradé du hero",
        "Par toute la structure HTML sémantique, avant le CSS",
        "Par les transitions au survol",
        "Par le pied de page, pour le finir vite"
      ],
      "bonne": 1,
      "indice": "Qu’est-ce qui rapporte des points même sans aucun style ?",
      "expl": "La structure complète vaut des points à elle seule et sert de base à tout le reste. Commencer par un détail visuel risque de laisser la page inachevée."
    },
    "m2": {
      "type": "qcm",
      "q": "Il reste peu de temps et la page est presque finie. Quelle vérification faire en priorité ?",
      "choix": [
        "Ajouter une animation supplémentaire",
        "Contrôler 400px, le clavier, les labels et le contraste",
        "Changer la palette de couleurs",
        "Ajouter une quatrième carte"
      ],
      "bonne": 1,
      "indice": "Quels défauts coûtent des points bêtement en fin d’épreuve ?",
      "expl": "Les contrôles finaux attrapent les défauts coûteux : défilement horizontal à 400px, focus invisible, label désaccordé, contraste insuffisant. Mieux vaut corriger que décorer."
    },
    "m3": {
      "type": "qcm",
      "q": "Au QCM chronométré, une question vous bloque. Quelle est la bonne stratégie ?",
      "choix": [
        "Rester dessus jusqu’à trouver, c’est forcément rentable",
        "La laisser vide définitivement",
        "Passer, répondre aux questions sûres, puis y revenir en seconde passe",
        "Répondre au hasard immédiatement sans réfléchir"
      ],
      "bonne": 2,
      "indice": "Comment répartir un temps limité entre questions sûres et incertaines ?",
      "expl": "Deux passes : d’abord les questions sûres, ensuite les incertaines avec le temps restant. Et tout répondre au final, car une réponse vide ne rapporte jamais rien."
    },
    "m4": {
      "type": "qcm",
      "q": "Face à un défaut inconnu, quelle est la première action utile ?",
      "choix": [
        "Réécrire tout le CSS de la page",
        "Reformuler le symptôme précisément et formuler des hypothèses avant de modifier le code",
        "Ajouter !important sur la règle concernée",
        "Changer de navigateur pour voir si ça marche ailleurs"
      ],
      "bonne": 1,
      "indice": "Que fait-on avant de toucher au code, dans la méthode de chasse au défaut ?",
      "expl": "Symptôme précis, hypothèses, vérification dans les DevTools, une seule correction, retest. Modifier au hasard crée souvent un second défaut."
    }
  },
  "qcm40": [
    {
      "q": "Quelle balise contient le contenu principal unique de la page ?",
      "choix": [
        "<section>",
        "<main>",
        "<article>",
        "<div class=\"main\">"
      ],
      "bonne": 1,
      "expl": "<main> regroupe le contenu principal, unique dans la page ; header, nav et footer sont à l’extérieur."
    },
    {
      "q": "Un article de blog autonome, reprenable tel quel ailleurs, se balise plutôt en…",
      "choix": [
        "<section>",
        "<aside>",
        "<div>",
        "<article>"
      ],
      "bonne": 3,
      "expl": "<article> désigne un contenu autonome et redistribuable ; <section> regroupe un thème dans la page."
    },
    {
      "q": "Combien de h1 une page bien structurée contient-elle en règle générale ?",
      "choix": [
        "Un seul",
        "Autant que de sections",
        "Deux, un pour le titre et un pour le logo",
        "Aucun, on commence à h2"
      ],
      "bonne": 0,
      "expl": "Un seul h1, titre principal ; les sections descendent ensuite en h2, h3 sans saut de niveau."
    },
    {
      "q": "Avec box-sizing: content-box (défaut), width: 200px, padding: 20px et border: 5px, quelle est la largeur totale affichée ?",
      "choix": [
        "200px",
        "225px",
        "250px",
        "270px"
      ],
      "bonne": 2,
      "expl": "En content-box, padding et bordure s’ajoutent : 200 + 2×20 + 2×5 = 250px."
    },
    {
      "q": "Quelle déclaration gagne pour color entre « p { color: blue } », « .texte { color: green } » et « #intro { color: red } » appliquées au même paragraphe ?",
      "choix": [
        "p, car elle est écrite en premier",
        ".texte, car les classes battent les identifiants",
        "#intro, car l’identifiant est le plus spécifique",
        "La dernière écrite dans le fichier, quelle qu’elle soit"
      ],
      "bonne": 2,
      "expl": "La spécificité croît : élément < classe < identifiant. #intro gagne, indépendamment de l’ordre."
    },
    {
      "q": "À spécificité égale, entre deux règles qui visent le même élément, laquelle s’applique ?",
      "choix": [
        "La dernière du fichier",
        "La première du fichier",
        "La plus courte",
        "Celle sans point-virgule"
      ],
      "bonne": 0,
      "expl": "À spécificité égale, la cascade fait gagner la règle déclarée en dernier."
    },
    {
      "q": "La marge verticale entre deux paragraphes successifs est plus petite que la somme des deux marges. Pourquoi ?",
      "choix": [
        "Les marges verticales adjacentes s’effondrent : la plus grande gagne",
        "Le navigateur divise les marges par deux",
        "Le padding absorbe la marge",
        "C’est un bug de rendu"
      ],
      "bonne": 0,
      "expl": "L’effondrement des marges : entre blocs adjacents, seule la plus grande marge verticale compte."
    },
    {
      "q": "Dans un conteneur flex en rangée, justify-content distribue les éléments…",
      "choix": [
        "Sur l’axe transversal, donc verticalement",
        "À l’intérieur de chaque élément",
        "Uniquement s’il y a flex-wrap",
        "Sur l’axe principal, donc horizontalement"
      ],
      "bonne": 3,
      "expl": "justify-content agit sur l’axe principal ; align-items sur l’axe transversal."
    },
    {
      "q": "Pour centrer un élément unique horizontalement et verticalement dans un conteneur flex en rangée, on combine…",
      "choix": [
        "margin: auto sur le conteneur seulement",
        "text-align: center et vertical-align: middle",
        "justify-content: center et align-items: center",
        "float: center"
      ],
      "bonne": 2,
      "expl": "justify-content centre sur l’axe principal, align-items sur l’axe transversal : ensemble, centrage complet."
    },
    {
      "q": "flex-direction: column change quoi, concrètement ?",
      "choix": [
        "L’axe principal devient vertical, donc justify-content agit verticalement",
        "Les éléments deviennent des colonnes de tableau",
        "Le conteneur passe en grille",
        "Les éléments sont triés en colonne alphabétique"
      ],
      "bonne": 0,
      "expl": "En colonne, l’axe principal est vertical : justify-content distribue verticalement, align-items horizontalement."
    },
    {
      "q": "Quel est l’avantage de gap sur des marges posées sur chaque carte flex ?",
      "choix": [
        "gap fonctionne aussi hors flex",
        "L’espacement est régulier, déclaré une fois, sans espace parasite aux extrémités",
        "gap centre automatiquement les cartes",
        "gap remplace flex-wrap"
      ],
      "bonne": 1,
      "expl": "gap ne crée d’espace qu’entre les éléments, sans marge à corriger sur le premier ou le dernier."
    },
    {
      "q": "Un badge en position: absolute avec top: 0; right: 0 se place par rapport à…",
      "choix": [
        "Toujours à la fenêtre",
        "Son parent direct, même non positionné",
        "L’élément qui le précède",
        "Son plus proche ancêtre positionné"
      ],
      "bonne": 3,
      "expl": "La référence est le plus proche ancêtre positionné (souvent le parent en position: relative) ; sinon, la page."
    },
    {
      "q": "position: sticky se comporte comme…",
      "choix": [
        "absolute en permanence",
        "relative jusqu’à un seuil de défilement, puis reste collé",
        "fixed, mais seulement sur mobile",
        "static avec une ombre"
      ],
      "bonne": 1,
      "expl": "L’élément défile normalement puis reste collé quand le seuil (par exemple top: 0) est atteint."
    },
    {
      "q": "1rem vaut, par défaut dans le navigateur…",
      "choix": [
        "10px",
        "La taille de police du parent",
        "16px, la taille de police racine",
        "1% de la largeur de l’écran"
      ],
      "bonne": 2,
      "expl": "rem est relatif à la police de l’élément racine, 16px par défaut, et suit les préférences de l’utilisateur."
    },
    {
      "q": "Pourquoi préférer rem à px pour les espacements et les tailles de texte ?",
      "choix": [
        "Les valeurs suivent la taille de police racine, donc les réglages d’accessibilité de l’utilisateur",
        "rem est plus rapide à calculer",
        "px est interdit en CSS moderne",
        "rem évite tout défilement horizontal"
      ],
      "bonne": 0,
      "expl": "Si l’utilisateur agrandit sa police racine, les dimensions en rem suivent ; celles en px restent figées."
    },
    {
      "q": "Où déclare-t-on habituellement les variables CSS globales d’un site ?",
      "choix": [
        "Dans body, avec var()",
        "Dans :root, avec des noms commençant par --",
        "Dans chaque règle qui les utilise",
        "Dans le HTML, en attribut style"
      ],
      "bonne": 1,
      "expl": ":root cible l’élément racine ; les variables --nom y sont accessibles partout via var(--nom)."
    },
    {
      "q": "var(--primaire, #1d4ed8) : à quoi sert la seconde valeur ?",
      "choix": [
        "C’est la valeur au survol",
        "C’est un commentaire",
        "Elle écrase toujours --primaire",
        "C’est la valeur de secours si --primaire n’est pas définie"
      ],
      "bonne": 3,
      "expl": "La valeur après la virgule est le repli utilisé si la variable est absente ou invalide."
    },
    {
      "q": "a:hover et p::first-line : quelle est la différence de nature ?",
      "choix": [
        "Aucune, ce sont deux pseudo-éléments",
        ":hover est une pseudo-classe (état), ::first-line un pseudo-élément (partie du contenu)",
        "::first-line est une pseudo-classe",
        "Les deux exigent JavaScript"
      ],
      "bonne": 1,
      "expl": "Pseudo-classe = état ou position (:hover, :focus, :first-child) ; pseudo-élément = fragment stylé (::before, ::after, ::first-line)."
    },
    {
      "q": "Pour qu’un ::before s’affiche, quelle propriété est indispensable ?",
      "choix": [
        "content, même vide avec content: \"\"",
        "display: block",
        "position: absolute",
        "visibility: visible"
      ],
      "bonne": 0,
      "expl": "Sans content, le pseudo-élément n’est pas généré, même si toutes les autres propriétés sont là."
    },
    {
      "q": "li:first-child vise…",
      "choix": [
        "Le premier li de chaque liste",
        "Tous les li sauf le dernier",
        "Le premier enfant du document",
        "Les li qui contiennent un lien"
      ],
      "bonne": 0,
      "expl": ":first-child vise l’élément s’il est le premier enfant de son parent, ici le premier li de chaque ul."
    },
    {
      "q": "Une transition déclarée uniquement dans :hover produit quel effet ?",
      "choix": [
        "Une animation douce dans les deux sens",
        "Aucun effet du tout",
        "Entrée animée, retour brutal quand la souris part",
        "Un clignotement"
      ],
      "bonne": 2,
      "expl": "La transition doit être sur l’état de base pour animer l’aller et le retour ; sur :hover, elle disparaît au départ de la souris."
    },
    {
      "q": "transform: scale(1.1) au survol, sans transition, donne…",
      "choix": [
        "Un agrandissement progressif",
        "Un déplacement vers la droite",
        "Une rotation de 10 degrés",
        "Un agrandissement instantané"
      ],
      "bonne": 3,
      "expl": "transform change l’état ; c’est transition qui rend le changement progressif."
    },
    {
      "q": "Quelle propriété animer de préférence pour un effet fluide, plutôt que width ou top ?",
      "choix": [
        "transform et opacity, qui ne déclenchent pas de recalcul de mise en page",
        "margin, plus légère",
        "font-size",
        "border-width"
      ],
      "bonne": 0,
      "expl": "transform et opacity sont compositées par le navigateur sans relayout : animations plus fluides."
    },
    {
      "q": "Un champ de mot de passe se déclare avec…",
      "choix": [
        "<input type=\"password\">",
        "<input type=\"text\" hidden>",
        "<textarea type=\"password\">",
        "<input type=\"secret\">"
      ],
      "bonne": 0,
      "expl": "type=password masque les caractères à l’écran ; cela ne chiffre rien, l’envoi doit passer par HTTPS."
    },
    {
      "q": "Pour un groupe de radio, l’attribut qui garantit un seul choix est…",
      "choix": [
        "Le même id sur chaque radio",
        "La même classe",
        "La même value",
        "Le même name"
      ],
      "bonne": 3,
      "expl": "Le name partagé définit le groupe ; les value distinguent les options, les id restent uniques."
    },
    {
      "q": "Un select envoie quelle valeur pour l’option choisie ?",
      "choix": [
        "Le texte visible de l’option, dans tous les cas",
        "La value de l’option si elle est définie, sinon son texte",
        "Le name du select",
        "Le numéro de l’option dans la liste"
      ],
      "bonne": 1,
      "expl": "Si l’option a une value, c’est elle qui est envoyée ; sans value, le navigateur envoie le texte de l’option."
    },
    {
      "q": "required sur une checkbox d’acceptation des conditions signifie…",
      "choix": [
        "La case est cochée par défaut",
        "La case devient impossible à décocher",
        "Le libellé devient obligatoire",
        "Le formulaire ne peut pas être envoyé tant qu’elle n’est pas cochée"
      ],
      "bonne": 3,
      "expl": "required sur une checkbox unique impose qu’elle soit cochée pour valider l’envoi."
    },
    {
      "q": "minlength=\"8\" sur un champ non requis laissé vide donne…",
      "choix": [
        "Un champ invalide, car 0 < 8",
        "Un champ valide : minlength ne s’applique qu’aux valeurs non vides",
        "Un message d’erreur immédiat",
        "Un champ automatiquement rempli"
      ],
      "bonne": 1,
      "expl": "Sans required, le vide reste valide ; minlength ne contraint que les saisies présentes."
    },
    {
      "q": "pattern=\"[0-9]{5}\" accepte…",
      "choix": [
        "1234",
        "123456",
        "Exactement cinq chiffres, par exemple 33000",
        "Cinq caractères quelconques"
      ],
      "bonne": 2,
      "expl": "[0-9] est un chiffre, {5} exactement cinq fois, et le motif doit couvrir toute la valeur."
    },
    {
      "q": "Quel ratio minimal pour un texte courant sur son fond ?",
      "choix": [
        "2:1",
        "3:1",
        "7:1 dans tous les cas",
        "4,5:1"
      ],
      "bonne": 3,
      "expl": "Le seuil du module : 4,5:1 pour le texte courant ; 3:1 ne suffit que pour les grands titres."
    },
    {
      "q": "Sur fond blanc, lequel de ces gris passe le seuil de 4,5:1 ?",
      "choix": [
        "#bbbbbb",
        "#999999",
        "#595959",
        "#cccccc"
      ],
      "bonne": 2,
      "expl": "#595959 donne environ 7:1. #999 est vers 2,8:1 et les gris plus clairs sont encore en dessous."
    },
    {
      "q": "Le focus clavier ne se voit plus sur les liens. Cause la plus probable ?",
      "choix": [
        "Les liens n’ont pas de href",
        "outline: none a été appliqué sans remplacement",
        "La police est trop petite",
        "Les liens sont en display: inline"
      ],
      "bonne": 1,
      "expl": "Supprimer le contour sans le redessiner rend la navigation au clavier aveugle ; c’est un défaut d’accessibilité."
    },
    {
      "q": "Dans les DevTools, une propriété affichée avec un avertissement dans le panneau Styles signifie…",
      "choix": [
        "Qu’elle est la plus spécifique",
        "Qu’elle est héritée",
        "Qu’elle est invalide ou inconnue, donc ignorée par le navigateur",
        "Qu’elle vient du HTML"
      ],
      "bonne": 2,
      "expl": "Propriété mal orthographiée ou valeur impossible : le navigateur l’ignore, les DevTools la signalent."
    },
    {
      "q": "Dans les DevTools, une règle barrée dans le panneau Styles signifie…",
      "choix": [
        "Qu’elle est en commentaire",
        "Qu’elle perd contre une règle plus spécifique ou plus récente",
        "Qu’elle est réservée au mobile",
        "Qu’elle contient une variable"
      ],
      "bonne": 1,
      "expl": "Barrée = écrasée par la cascade. La règle gagnante est affichée non barrée, souvent au-dessus."
    },
    {
      "q": "À quoi sert le mode responsive des DevTools ?",
      "choix": [
        "À générer le CSS mobile automatiquement",
        "À valider le HTML",
        "À compresser les images",
        "À tester la page à des largeurs précises, par exemple 400px, et repérer les débordements"
      ],
      "bonne": 3,
      "expl": "Il simule des largeurs d’écran : on y vérifie l’absence de défilement horizontal et la lisibilité à 400px."
    },
    {
      "q": "Un élément en display: none est…",
      "choix": [
        "Visible mais transparent",
        "Masqué visuellement mais lu par les lecteurs d’écran",
        "Retiré de l’affichage et de l’arbre d’accessibilité",
        "Réduit à 1px"
      ],
      "bonne": 2,
      "expl": "display: none retire l’élément du rendu et de l’arbre d’accessibilité, contrairement à visibility: hidden qui garde l’espace."
    },
    {
      "q": "max-width: 70ch sur un paragraphe sert à…",
      "choix": [
        "Limiter la longueur des lignes pour la lisibilité, environ 70 caractères",
        "Fixer la hauteur du paragraphe",
        "Centrer le texte",
        "Empêcher le retour à la ligne"
      ],
      "bonne": 0,
      "expl": "Des lignes trop longues fatiguent l’œil ; ch est l’unité « largeur d’un caractère », pratique pour borner un texte."
    },
    {
      "q": "flex-wrap: wrap sur une rangée de cartes permet…",
      "choix": [
        "De trier les cartes",
        "De passer les cartes à la ligne quand la place manque, au lieu de les écraser",
        "De centrer verticalement",
        "D’ajouter un défilement horizontal"
      ],
      "bonne": 1,
      "expl": "Sans wrap, les cartes se compressent sur une seule ligne ; avec wrap, elles passent à la ligne suivante."
    },
    {
      "q": "input:focus-visible cible…",
      "choix": [
        "Tous les champs remplis",
        "Les champs en erreur",
        "Le focus quand il doit être visible, typiquement au clavier",
        "Le premier champ du formulaire"
      ],
      "bonne": 2,
      "expl": ":focus-visible affiche l’indicateur surtout pour la navigation clavier, sans le montrer à chaque clic."
    },
    {
      "q": "Une image décorative doit porter…",
      "choix": [
        "Aucun attribut alt",
        "alt=\"image\"",
        "Le nom du fichier en alt",
        "alt=\"\" vide mais présent"
      ],
      "bonne": 3,
      "expl": "alt vide signale aux lecteurs d’écran d’ignorer l’image ; l’absence d’attribut peut faire annoncer le nom du fichier."
    }
  ]
};
