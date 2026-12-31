window.WEB_CONTENUS = window.WEB_CONTENUS || {};
window.WEB_CONTENUS.fondations = {
  id: 'fondations',
  titre: 'Fondations HTML et CSS',
  code: 'R1.02 · Chapitre 1',
  lead: 'Construire une page sémantique, la styliser en comprenant la cascade, maîtriser le modèle de boîte et déboguer méthodiquement avec les DevTools : les quatre réflexes qui servent dans tous les projets web.',
  lecons: [
    {
      id: 'l1',
      titre: 'Le squelette d’une page et le HTML sémantique',
      skill: 'Écrire une page HTML complète et sémantique, lisible par les humains, les navigateurs et les lecteurs d’écran.',
      corps: `
<h2>Pourquoi la sémantique compte</h2>
<p>Le HTML ne sert pas d’abord à « faire joli » : il décrit le <strong>sens</strong> du contenu. Un titre, un menu de navigation, un article, un pied de page ne sont pas de simples blocs visuels, ce sont des rôles. Quand on choisit la balise qui correspond au rôle, plusieurs bénéfices arrivent gratuitement : les lecteurs d’écran peuvent naviguer de repère en repère, les moteurs de recherche comprennent la hiérarchie, le navigateur applique des styles par défaut cohérents, et le code reste lisible pour la personne qui le reprendra dans six mois. À l’inverse, une page faite uniquement de <code>&lt;div&gt;</code> et de <code>&lt;span&gt;</code> oblige à tout réinventer en CSS et reste muette pour les technologies d’assistance. La règle de travail est simple : <em>d’abord le sens, ensuite l’apparence</em>. On écrit le document comme un plan de texte, puis on le stylise.</p>
<h2>Le squelette minimal</h2>
<p>Toute page commence par le doctype, qui indique au navigateur d’utiliser le mode standard de HTML5. Sans lui, le navigateur bascule dans un mode de compatibilité hérité des années 2000, avec des calculs de boîtes différents : c’est une source classique de « ça marche chez moi mais pas dans l’autre navigateur ». La balise <code>&lt;html&gt;</code> porte l’attribut <code>lang</code>, indispensable pour la prononciation par synthèse vocale et la césure automatique. Le <code>&lt;head&gt;</code> contient les métadonnées : encodage, titre d’onglet, description, lien vers la feuille de style. Le <code>&lt;body&gt;</code> contient tout ce qui s’affiche.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">HTML</span></div><pre class="cb-code">&lt;!DOCTYPE html&gt;
&lt;html lang="fr"&gt;
&lt;head&gt;
  &lt;meta charset="utf-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;
  &lt;title&gt;Recettes du campus — Accueil&lt;/title&gt;
  &lt;meta name="description" content="Des recettes simples et peu chères pour étudiants."&gt;
  &lt;link rel="stylesheet" href="style.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;!-- le contenu visible --&gt;
&lt;/body&gt;
&lt;/html&gt;</pre></div>
<p>Trois détails méritent l’attention. D’abord <code>&lt;meta charset="utf-8"&gt;</code> doit apparaître tôt dans le <code>head</code>, idéalement en premier : sans lui, les accents peuvent s’afficher en caractères bizarres. Ensuite le <code>viewport</code> indique aux mobiles d’utiliser la vraie largeur de l’écran plutôt qu’une largeur virtuelle de bureau réduite ; sans lui, une page pensée pour petit écran paraît minuscule sur téléphone. Enfin le <code>&lt;title&gt;</code> n’est pas décoratif : c’est le texte de l’onglet, du favori et du résultat de recherche. Un bon titre est unique par page et décrit son contenu, par exemple « Horaires — Bibliothèque universitaire » plutôt que « Page 2 ».</p>
<h2>Les grandes zones : header, nav, main, section, article, footer</h2>
<p>HTML5 fournit des balises de structure qui découpent la page en zones reconnaissables. <code>&lt;header&gt;</code> introduit la page ou une section (logo, titre, accroche). <code>&lt;nav&gt;</code> regroupe les liens de navigation principaux. <code>&lt;main&gt;</code> contient le contenu principal, unique dans la page : c’est la cible du lien « aller au contenu » que les lecteurs d’écran proposent. <code>&lt;section&gt;</code> regroupe un thème, normalement avec son propre titre. <code>&lt;article&gt;</code> désigne un contenu autonome qui garderait son sens hors de la page : billet, carte produit, commentaire. <code>&lt;footer&gt;</code> ferme la page ou une section (mentions, contacts, liens secondaires). <code>&lt;aside&gt;</code> accueille un contenu tangentiel : encadré, publicité, liens connexes.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">HTML</span></div><pre class="cb-code">&lt;header&gt;
  &lt;p class="logo"&gt;Recettes du campus&lt;/p&gt;
  &lt;nav aria-label="Navigation principale"&gt;
    &lt;ul&gt;
      &lt;li&gt;&lt;a href="index.html"&gt;Accueil&lt;/a&gt;&lt;/li&gt;
      &lt;li&gt;&lt;a href="recettes.html"&gt;Recettes&lt;/a&gt;&lt;/li&gt;
    &lt;/ul&gt;
  &lt;/nav&gt;
&lt;/header&gt;
&lt;main&gt;
  &lt;h1&gt;Manger bien sans se ruiner&lt;/h1&gt;
  &lt;section&gt;
    &lt;h2&gt;Recettes de la semaine&lt;/h2&gt;
    &lt;article&gt;
      &lt;h3&gt;Pâtes au citron&lt;/h3&gt;
      &lt;p&gt;Quinze minutes, trois ingrédients.&lt;/p&gt;
    &lt;/article&gt;
  &lt;/section&gt;
&lt;/main&gt;
&lt;footer&gt;&lt;p&gt;Projet étudiant — BUT Informatique&lt;/p&gt;&lt;/footer&gt;</pre></div>
<p>Choisir entre <code>section</code> et <code>div</code> se fait par une question : « ce regroupement a-t-il un thème que je pourrais titrer ? » Si oui, <code>section</code> avec un titre ; si le regroupement ne sert qu’à la mise en page (aligner, espacer), <code>div</code> reste l’outil honnête. De même, <code>article</code> ne veut pas dire « texte long » mais « unité autonome et réutilisable ».</p>
<h2>Titres, paragraphes, listes, liens, images</h2>
<p>Les titres <code>h1</code> à <code>h6</code> forment le plan du document. On vise un seul <code>h1</code> par page, puis des niveaux emboîtés sans saut : après un <code>h2</code> vient un <code>h3</code>, pas directement un <code>h4</code> choisi parce que sa taille par défaut plaît. La taille se règle en CSS ; le niveau exprime la hiérarchie. Les paragraphes vivent dans <code>&lt;p&gt;</code>, jamais séparés par des <code>&lt;br&gt;</code> répétés. Les énumérations utilisent <code>&lt;ul&gt;</code> (sans ordre) ou <code>&lt;ol&gt;</code> (étapes numérotées), chaque item dans un <code>&lt;li&gt;</code> : un menu de navigation est ainsi une liste de liens, ce que les lecteurs d’écran annoncent comme « liste, 4 éléments ».</p>
<p>Un lien <code>&lt;a href="..."&gt;</code> doit annoncer sa destination : « Voir les horaires d’ouverture » plutôt que « cliquez ici », car les lecteurs d’écran permettent de lister les liens hors contexte. Pour une image, l’attribut <code>alt</code> donne l’équivalent textuel : il décrit l’information, pas l’apparence (« Graphique : la fréquentation double en septembre » plutôt que « image graphique »). Une image purement décorative reçoit <code>alt=""</code> pour être ignorée. Oublier <code>alt</code> force le lecteur d’écran à épeler le nom du fichier, ce qui est rarement une bonne expérience.</p>
<aside class="note retenir"><div class="note-h">À retenir</div><div class="note-b">Doctype, <code>lang</code>, <code>charset</code>, <code>viewport</code>, <code>title</code> unique : le squelette se récite. Ensuite, chaque balise répond à la question « quel est le rôle de ce contenu ? », jamais « à quoi ça doit ressembler ? ».</div></aside>
<aside class="note attention"><div class="note-h">Piège fréquent</div><div class="note-b">Utiliser un <code>h3</code> parce qu’on veut un texte « moyen » casse le plan du document. Gardez le niveau sémantique correct et changez la taille avec <code>font-size</code> en CSS.</div></aside>
<h2>Vérifier son HTML</h2>
<p>Deux contrôles rapides évitent la majorité des erreurs : le validateur du W3C, qui signale les balises mal fermées ou mal imbriquées, et l’arbre d’accessibilité des DevTools, qui montre comment la page est perçue par un lecteur d’écran. Si le plan des titres y est cohérent et que les repères <code>header</code>, <code>nav</code>, <code>main</code>, <code>footer</code> y apparaissent, la structure est saine et le CSS peut travailler sur des fondations solides.</p>
`,
      exos: ['l1q1', 'l1q2', 'l1q3', 'l1a1']
    },
    {
      id: 'l2',
      titre: 'Sélecteurs, cascade, spécificité et héritage',
      skill: 'Prédire quel style s’applique à un élément et écrire des sélecteurs sobres, sans guerre de spécificité.',
      corps: `
<h2>Cibler des éléments : les sélecteurs de base</h2>
<p>Une règle CSS associe un sélecteur, qui désigne des éléments, à un bloc de déclarations. Les sélecteurs de base sont le nom de balise (<code>p</code>), la classe (<code>.carte</code>), l’identifiant (<code>#menu</code>) et l’universel (<code>*</code>). On les combine : <code>p.intro</code> vise les paragraphes de classe <code>intro</code>, <code>.carte p</code> vise les paragraphes descendants d’une carte, <code>.carte &gt; p</code> seulement les enfants directs. La virgule regroupe plusieurs sélecteurs partageant les mêmes déclarations : <code>h1, h2 { color: navy; }</code>. En pratique, les classes sont l’outil principal du stylage : réutilisables, prévisibles, elles évitent de dépendre de la structure exacte du HTML. Les identifiants servent plutôt aux ancres et aux formulaires ; les utiliser pour styler crée des règles difficiles à surcharger.</p>
<div class="tbl-wrap"><table class="tbl">
<thead><tr><th>Sélecteur</th><th>Vise</th><th>Exemple d’usage</th></tr></thead>
<tbody>
<tr><td><code>p</code></td><td>tous les paragraphes</td><td>style de texte par défaut</td></tr>
<tr><td><code>.carte</code></td><td>éléments de classe carte</td><td>composant réutilisable</td></tr>
<tr><td><code>.carte p</code></td><td>paragraphes dans une carte</td><td>texte interne d’un composant</td></tr>
<tr><td><code>.carte &gt; h3</code></td><td>titres enfants directs</td><td>éviter les effets en cascade profonde</td></tr>
<tr><td><code>a:hover</code></td><td>lien survolé</td><td>retour visuel interactif</td></tr>
</tbody></table></div>
<h2>La cascade : quand plusieurs règles se contredisent</h2>
<p>Le « C » de CSS signifie <em>cascading</em> : plusieurs sources de styles coexistent (feuille du navigateur, feuille de l’auteur, styles en ligne) et le navigateur arbitre. Pour deux règles de l’auteur qui visent le même élément et la même propriété, l’arbitrage se fait en deux temps. D’abord la <strong>spécificité</strong> : chaque sélecteur a un poids, calculé en comptant les identifiants, puis les classes (et pseudo-classes), puis les balises. Un identifiant bat n’importe quel nombre de classes ; une classe bat n’importe quel nombre de balises. Ensuite, à spécificité égale, la règle qui apparaît <strong>en dernier</strong> dans la feuille gagne. Le style en ligne (<code>style="..."</code>) bat les règles de feuille, et <code>!important</code> bat presque tout — c’est précisément pour cela qu’il faut l’éviter : il casse l’arbitrage et force les suivants à surenchérir.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">CSS</span></div><pre class="cb-code">p { color: gray; }            /* (0,0,1) */
.intro { color: teal; }       /* (0,1,0) gagne contre p */
.carte .intro { color: navy; }/* (0,2,0) gagne contre .intro */
#accueil { color: crimson; }  /* (1,0,0) gagne contre tout le reste */</pre></div>
<p>La bonne hygiène consiste à garder une spécificité basse et régulière : des classes simples, peu de descendants enchaînés, pas d’identifiants de style. Quand un style « ne s’applique pas », la cause est presque toujours une règle plus spécifique ailleurs, ou une règle plus tardive à égalité. Les DevTools montrent les déclarations perdantes barrées, ce qui rend l’arbitrage visible (voir la leçon 4).</p>
<h2>L’héritage : les propriétés qui descendent</h2>
<p>Certaines propriétés se transmettent des parents aux enfants : <code>color</code>, <code>font-family</code>, <code>font-size</code>, <code>line-height</code>, <code>text-align</code>. C’est pour cela qu’on définit la typographie de base sur <code>body</code> et qu’elle irrigue toute la page. D’autres ne s’héritent pas : <code>margin</code>, <code>padding</code>, <code>border</code>, <code>background</code> — heureusement, sinon chaque enfant répéterait les bordures de ses ancêtres. Attention au piège : un lien ne prend pas automatiquement la couleur héritée, car la feuille du navigateur lui donne sa propre couleur ; il faut écrire <code>a { color: inherit; }</code> si on veut qu’il suive le texte environnant. De même, les boutons et champs de formulaire n’héritent pas toujours de la police : <code>font: inherit</code> les réaligne.</p>
<h2>Couleurs et polices</h2>
<p>Une couleur s’écrit en hexadécimal (<code>#2563eb</code>), en <code>rgb(37 99 235)</code> ou avec un nom (<code>navy</code>). Le choix n’est pas qu’esthétique : le contraste entre texte et fond doit atteindre au moins <strong>4,5 pour 1</strong> pour le texte courant (critère d’accessibilité WCAG), faute de quoi une partie des lecteurs ne peut tout simplement pas lire. Un gris clair sur blanc, élégant sur un écran calibré, devient illisible en plein soleil. Les outils de développement affichent le ratio de contraste dans le sélecteur de couleur ; prenez l’habitude de le vérifier pour chaque couple texte/fond.</p>
<p>Pour les polices, on déclare une pile de repli : <code>font-family: "Segoe UI", system-ui, sans-serif;</code>. Le navigateur essaie chaque nom jusqu’à trouver une police installée, et le dernier terme générique (<code>sans-serif</code>, <code>serif</code>, <code>monospace</code>) garantit un résultat correct partout. La hauteur de ligne <code>line-height: 1.5</code> (sans unité, donc proportionnelle à la taille) améliore nettement la lisibilité des paragraphes. Enfin, limitez le nombre de graisses et de tailles : une échelle typographique courte (par exemple 1rem, 1.25rem, 1.6rem, 2rem) donne un rythme visuel cohérent.</p>
<aside class="note retenir"><div class="note-h">À retenir</div><div class="note-b">Spécificité d’abord (identifiants &gt; classes &gt; balises), ordre d’apparition ensuite. Gardez des sélecteurs courts et à base de classes : vous n’aurez presque jamais besoin de <code>!important</code>.</div></aside>
<aside class="note convention"><div class="note-h">Convention de nommage</div><div class="note-b">Nommez les classes par leur rôle (<code>.carte</code>, <code>.btn-principal</code>, <code>.alerte</code>) et non par leur apparence (<code>.texte-bleu</code>) : le jour où le bleu devient vert, le nom reste juste.</div></aside>
`,
      exos: ['l2q1', 'l2q2', 'l2q3', 'l2a1']
    },
    {
      id: 'l3',
      titre: 'Le modèle de boîte : content, padding, border, margin',
      skill: 'Calculer la taille réelle d’un élément et centrer un bloc avec max-width et margin auto.',
      corps: `
<h2>Chaque élément est une boîte</h2>
<p>Le navigateur représente chaque élément comme une boîte rectangulaire composée de quatre couches concentriques. Au centre, le <strong>contenu</strong> (<code>content</code>) : texte, image, enfants. Autour, le <strong>padding</strong> est l’espace intérieur, entre le contenu et le bord ; il prend la couleur de fond de l’élément. Puis vient la <strong>bordure</strong> (<code>border</code>), visible ou non. Enfin la <strong>marge</strong> (<code>margin</code>) est l’espace extérieur qui sépare la boîte de ses voisines ; elle est toujours transparente. Retenir l’ordre de l’intérieur vers l’extérieur — contenu, padding, bordure, marge — suffit à comprendre la plupart des problèmes d’espacement : si le texte colle au bord, c’est le padding ; si deux blocs se touchent, ce sont les marges.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">CSS</span></div><pre class="cb-code">.carte {
  width: 320px;
  padding: 24px;
  border: 2px solid #cbd5e1;
  margin: 16px;
}</pre></div>
<h2>Le calcul de largeur et le piège du content-box</h2>
<p>Par défaut, <code>width</code> ne désigne que la largeur du <em>contenu</em>. La carte ci-dessus occupe donc en réalité 320 + 24 + 24 (paddings) + 2 + 2 (bordures) = 372 pixels, plus les marges. Ce comportement historique, appelé <code>box-sizing: content-box</code>, rend les calculs pénibles : ajouter du padding « gonfle » l’élément et peut faire déborder une mise en page prévue au pixel près. La solution moderne, quasi universelle, consiste à passer en <code>border-box</code> : <code>width</code> désigne alors la largeur totale, padding et bordure inclus, et le contenu s’ajuste. On l’applique à tout, une fois, en haut de la feuille de style.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">CSS</span></div><pre class="cb-code">*, *::before, *::after {
  box-sizing: border-box;
}</pre></div>
<p>Avec cette règle, une carte de <code>width: 320px; padding: 24px; border: 2px solid</code> mesure exactement 320 pixels de large, et son contenu dispose de 320 − 48 − 4 = 268 pixels. Les largeurs deviennent prévisibles, ce qui simplifie aussi Flexbox plus tard : un enfant à <code>width: 50%</code> avec du padding reste à 50 %.</p>
<h2>width, max-width et le centrage horizontal</h2>
<p>Fixer une largeur en pixels est rarement une bonne idée pour un conteneur de texte : sur un écran plus étroit, il déborde et impose un défilement horizontal. On préfère <code>max-width</code>, qui plafonne la largeur tout en laissant l’élément rétrécir sur petit écran. Une colonne de lecture confortable fait environ 65 à 75 caractères, soit souvent <code>max-width: 42rem</code> ou <code>720px</code>. Pour centrer ce bloc horizontalement, on met ses marges gauche et droite à <code>auto</code> : le navigateur répartit l’espace restant à parts égales. Le raccourci <code>margin: 0 auto</code> combine marge verticale nulle et centrage horizontal. Deux conditions sont nécessaires : l’élément doit être de type bloc (ou assimilé) et avoir une largeur définie ou plafonnée inférieure à celle du parent ; sinon il occupe toute la place et il n’y a rien à répartir.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">CSS</span></div><pre class="cb-code">.conteneur {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 16px; /* respiration sur les bords en mobile */
}</pre></div>
<h2>Marges verticales : la fusion</h2>
<p>Les marges verticales de deux blocs voisins ne s’additionnent pas : elles <strong>fusionnent</strong> et seule la plus grande subsiste. Un paragraphe avec <code>margin-bottom: 24px</code> suivi d’un titre avec <code>margin-top: 16px</code> produit un écart de 24 pixels, pas 40. Ce comportement surprend au début, mais il rend les rythmes verticaux réguliers. La fusion concerne aussi parent et premier enfant : la marge haute de l’enfant peut « traverser » le parent si celui-ci n’a ni padding ni bordure en haut, décalant tout le bloc. Les remèdes sont connus : un peu de padding sur le parent, ou mieux, gérer l’espacement avec <code>gap</code> dans un conteneur flex, où aucune fusion n’a lieu. Notez enfin que les marges horizontales, elles, ne fusionnent jamais.</p>
<h2>display : block, inline, inline-block, none</h2>
<p>Le type d’affichage décide du comportement de la boîte. Un élément <code>block</code> (div, p, h1, section) occupe toute la largeur disponible et commence sur une nouvelle ligne ; on peut lui donner largeur, hauteur et marges verticales. Un élément <code>inline</code> (a, span, strong) se place dans le flux du texte : sa largeur est celle de son contenu, et <code>width</code>, <code>height</code> et les marges verticales sont ignorées — c’est pourquoi un lien avec <code>padding</code> vertical semble déborder sur les lignes voisines sans les écarter. <code>inline-block</code> combine les deux : dans le flux, mais avec des dimensions respectées, pratique pour des boutons ou des étiquettes. Enfin <code>display: none</code> retire complètement l’élément de la mise en page, y compris pour les lecteurs d’écran : à réserver aux contenus réellement masqués, pas à ce qu’on veut cacher visuellement tout en le gardant accessible.</p>
<aside class="note attention"><div class="note-h">Piège fréquent</div><div class="note-b">Donner <code>width</code> et <code>height</code> à un <code>&lt;span&gt;</code> ou un <code>&lt;a&gt;</code> sans changer son <code>display</code> ne produit aucun effet visible. Passez-le en <code>inline-block</code> ou <code>block</code> d’abord.</div></aside>
<aside class="note retenir"><div class="note-h">À retenir</div><div class="note-b"><code>box-sizing: border-box</code> partout, <code>max-width</code> plutôt que <code>width</code> pour les conteneurs, <code>margin: 0 auto</code> pour centrer, et méfiance envers la fusion des marges verticales.</div></aside>
`,
      exos: ['l3q1', 'l3q2', 'l3q3', 'l3a1']
    },
    {
      id: 'l4',
      titre: 'DevTools et méthode de débogage',
      skill: 'Observer, localiser et corriger un défaut d’affichage avec l’inspecteur, sans modifier le code au hasard.',
      corps: `
<h2>Le réflexe avant tout : observer, localiser, corriger</h2>
<p>Devant un affichage inattendu, la tentation est de modifier le CSS au hasard jusqu’à ce que « ça marche ». Cette méthode coûte cher : on ne sait pas ce qui a corrigé le problème, et on casse souvent autre chose. La démarche professionnelle tient en trois verbes. <strong>Observer</strong> : décrire précisément le symptôme (« le titre est collé au bord gauche », « le bouton est invisible ») et vérifier s’il se produit partout ou dans un cas précis. <strong>Localiser</strong> : identifier l’élément concerné et la règle responsable, avec l’inspecteur. <strong>Corriger</strong> : changer une seule chose, vérifier l’effet, puis seulement passer à la suite. Un correctif à la fois, c’est ce qui permet d’attribuer chaque effet à sa cause.</p>
<h2>Ouvrir et utiliser l’inspecteur</h2>
<p>Les outils de développement s’ouvrent avec F12, ou par clic droit sur un élément puis « Inspecter ». Le panneau Éléments montre l’arbre HTML tel que le navigateur l’a construit — parfois différent du fichier source si le HTML était invalide et a été « réparé » automatiquement. En survolant une ligne de l’arbre, la page surligne la boîte correspondante avec ses marges en orange et son padding en vert : c’est la visualisation directe du modèle de boîte de la leçon précédente. Le raccourci Ctrl+Maj+C (Cmd+Maj+C sur macOS) active le mode sélection : on clique directement l’élément fautif dans la page.</p>
<h2>Lire le panneau Styles</h2>
<p>À droite de l’arbre, le panneau Styles liste toutes les règles qui visent l’élément sélectionné, de la plus spécifique à la moins spécifique. Trois lectures y sont essentielles. D’abord, les déclarations <strong>barrées</strong> sont celles qui perdent l’arbitrage de la cascade : si votre <code>color</code> est barrée, une autre règle gagne, et elle se trouve plus haut dans le panneau. Ensuite, chaque règle indique son fichier et son numéro de ligne, cliquables pour retrouver la source. Enfin, les cases à cocher permettent de désactiver une déclaration temporairement pour tester son rôle, et les valeurs sont éditables en direct : on peut essayer <code>padding: 32px</code> dans le panneau avant de l’écrire dans le fichier. Attention, ces modifications sont volatiles : recharger la page les efface, il faut reporter la correction dans le code source.</p>
<div class="tbl-wrap"><table class="tbl">
<thead><tr><th>Symptôme</th><th>Causes fréquentes</th><th>Où regarder</th></tr></thead>
<tbody>
<tr><td>Le style ne s’applique pas du tout</td><td>faute dans le sélecteur, classe mal orthographiée, fichier CSS non chargé</td><td>panneau Styles vide, onglet Réseau</td></tr>
<tr><td>Le style est barré</td><td>règle plus spécifique ou plus tardive</td><td>panneau Styles, de haut en bas</td></tr>
<tr><td>L’élément déborde</td><td>largeur fixe, padding en content-box, mot très long</td><td>schéma de boîte, onglet Calculé</td></tr>
<tr><td>Texte illisible</td><td>contraste insuffisant</td><td>sélecteur de couleur, ratio affiché</td></tr>
</tbody></table></div>
<h2>L’onglet Calculé et le schéma de boîte</h2>
<p>L’onglet « Calculé » (Computed) montre la valeur finale de chaque propriété après cascade, héritage et conversion d’unités : un <code>font-size: 1.25rem</code> y apparaît en pixels, une couleur hexadécimale en <code>rgb()</code>. C’est l’endroit où vérifier ce que le navigateur a réellement retenu, plutôt que ce qu’on croit avoir écrit. Le schéma de boîte interactif y affiche contenu, padding, bordure et marges avec leurs valeurs : parfait pour comprendre pourquoi un élément fait 372 pixels alors qu’on attendait 320. En filtrant par nom de propriété, on retrouve vite <code>display</code>, <code>position</code> ou <code>box-sizing</code>, les trois suspects habituels des mises en page cassées.</p>
<h2>Les autres panneaux utiles dès maintenant</h2>
<p>L’onglet Réseau liste les fichiers chargés : si la feuille de style y apparaît en erreur 404, le chemin du <code>&lt;link&gt;</code> est faux et aucun style ne s’appliquera, ce qui explique d’un coup une page « toute nue ». La Console affiche les erreurs et avertissements ; même sans JavaScript, elle signale les ressources introuvables. Le mode responsive (icône téléphone/tablette) simule des largeurs d’écran variées : on y vérifie qu’aucun défilement horizontal n’apparaît et que le texte reste lisible. Enfin, l’arbre d’accessibilité, dans le panneau Éléments, montre les repères et le plan des titres tels qu’un lecteur d’écran les perçoit.</p>
<aside class="note retenir"><div class="note-h">Méthode en quatre questions</div><div class="note-b">1. Quel élément exactement ? (inspecter) 2. Quelles règles le visent ? (panneau Styles) 3. Laquelle gagne et pourquoi ? (barrées, spécificité) 4. Quelle est la valeur finale ? (onglet Calculé). Répondre dans l’ordre évite 90 % des tâtonnements.</div></aside>
<aside class="note attention"><div class="note-h">Piège fréquent</div><div class="note-b">Corriger dans le panneau Styles puis recharger sans reporter la modification dans le fichier : le correctif disparaît. L’inspecteur sert à expérimenter, le fichier source reste la vérité.</div></aside>
<p>Avec cette méthode, un défaut devient une enquête courte plutôt qu’un mystère. L’exercice de fin de leçon vous met dans la situation la plus fréquente : un style qui ne s’applique pas, pour une cause unique et minuscule.</p>
`,
      exos: ['l4q1', 'l4q2', 'l4q3', 'l4d1']
    }
  ],
  exercices: {
    l1q1: { type: 'qcm', q: 'Une page affiche les accents en caractères illisibles et paraît minuscule sur téléphone. Quelles deux balises du `head` sont probablement absentes ou fausses ?', choix: ['`<meta charset="utf-8">` et `<meta name="viewport" ...>`', '`<title>` et `<link rel="stylesheet">`', '`<meta name="description">` et `<title>`', '`<base>` et `<meta name="author">`'], bonne: 0, indice: 'L’une concerne l’encodage, l’autre la largeur d’écran mobile.', expl: 'Sans charset utf-8, le navigateur devine l’encodage et casse les accents ; sans viewport, le mobile utilise une largeur virtuelle de bureau et réduit tout. Le title et la description ne changent ni l’encodage ni l’échelle, et le link ne concerne que le CSS.' },
    l1q2: { type: 'qcm', q: 'Dans une page, un bloc regroupe trois cartes produits uniquement pour les aligner en ligne, sans thème propre. Quelle balise est la plus juste ?', choix: ['`<article>`', '`<div>`', '`<main>`', '`<section>` avec un `h2` caché'], bonne: 1, indice: 'Le regroupement ne sert qu’à la mise en page.', expl: 'Un regroupement purement visuel relève de div. Section suppose un thème titrable, article un contenu autonome, et main est unique et réservé au contenu principal.' },
    l1q3: { type: 'qcm', q: 'Quel texte alternatif convient pour une photo montrant la file d’attente devant la bibliothèque un lundi matin, dans un article sur l’affluence ?', choix: ['`alt="photo-biblio-2024.jpg"`', '`alt="image"`', '`alt="File d’attente devant la bibliothèque un lundi matin"`', '`alt=""` car la légende suffit toujours'], bonne: 2, indice: 'Le alt remplace l’image quand elle n’est pas vue.', expl: 'Le alt doit transmettre l’information de l’image. « image » et le nom de fichier n’apprennent rien ; alt vide est réservé au décoratif, or ici la photo illustre le propos.' },
    l1a1: { type: 'atelier', titre: 'Transformer une soupe de div en page sémantique', consigne: 'Le HTML de départ n’utilise que des div. Remplacez-les par les balises sémantiques adaptées : un en-tête contenant une navigation de deux liens, un contenu principal avec un seul titre h1 et une image dotée d’un texte alternatif, puis un pied de page. Gardez les textes existants.', html: '<div class="haut">\n  <p>Recettes du campus</p>\n  <div>\n    <a href="#">Accueil</a>\n    <a href="#">Recettes</a>\n  </div>\n</div>\n<div>\n  <h1>Manger bien sans se ruiner</h1>\n  <p>Des idées simples pour la semaine.</p>\n  <img src="plat.jpg">\n</div>\n<div><p>Projet étudiant</p></div>', css: 'body { font-family: sans-serif; }\na { margin-right: 12px; }', hauteur: 260, verifs: [
      { sel: 'header', msg: 'La page contient un en-tête <header>' },
      { sel: 'nav a', nombre: 2, msg: 'La navigation contient au moins deux liens' },
      { sel: 'main', msg: 'Le contenu principal est dans <main>' },
      { sel: 'h1', nombre: 1, msg: 'Il y a exactement un titre h1' },
      { sel: 'main img', attr: 'alt', msg: 'L’image du contenu principal a un texte alternatif non vide' },
      { sel: 'footer', msg: 'La page se termine par un <footer>' }
    ], indice: 'Haut de page = header, menu = nav, centre = main, bas = footer. Pensez à l’attribut alt de l’image.', solution: { html: '<header>\n  <p>Recettes du campus</p>\n  <nav aria-label="Navigation principale">\n    <a href="#">Accueil</a>\n    <a href="#">Recettes</a>\n  </nav>\n</header>\n<main>\n  <h1>Manger bien sans se ruiner</h1>\n  <p>Des idées simples pour la semaine.</p>\n  <img src="plat.jpg" alt="Assiette de pâtes au citron">\n</main>\n<footer><p>Projet étudiant</p></footer>', css: 'body { font-family: sans-serif; }\na { margin-right: 12px; }' }, expl: 'Chaque zone reçoit la balise de son rôle : header, nav, main unique, footer. L’image informative reçoit un alt descriptif. Le rendu visuel ne change presque pas, mais la page devient navigable au lecteur d’écran.' },

    l2q1: { type: 'qcm', q: 'Avec les règles `p { color: gray; }`, `.intro { color: teal; }` et `.carte p { color: navy; }`, de quelle couleur est un `<p class="intro">` dans une `.carte` ?', choix: ['La dernière règle du fichier, quelle qu’elle soit', 'gray, car p est la règle la plus générale', 'teal, car la classe est sur l’élément lui-même', 'navy, car `.carte p` a la spécificité la plus élevée'], bonne: 3, indice: 'Comptez classes et balises de chaque sélecteur.', expl: 'Spécificités : p = (0,0,1), .intro = (0,1,0), .carte p = (0,1,1). À nombre de classes égal, la balise supplémentaire fait gagner .carte p. L’ordre ne départage qu’à spécificité égale.' },
    l2q2: { type: 'qcm', q: 'On définit `body { font-family: Georgia, serif; color: #222; }`. Que se passe-t-il pour un paragraphe et pour un lien dans ce paragraphe ?', choix: ['Le paragraphe hérite des deux ; le lien garde la couleur du navigateur sauf règle contraire', 'Aucun n’hérite : il faut répéter les règles partout', 'Le lien hérite, mais pas le paragraphe', 'Les deux héritent de la police et de la couleur'], bonne: 0, indice: 'La feuille du navigateur donne déjà une couleur aux liens.', expl: 'font-family et color s’héritent, donc le paragraphe en profite. Mais le navigateur stylise les liens avec sa propre couleur, qui bat l’héritage ; il faut a { color: inherit; } pour aligner le lien.' },
    l2q3: { type: 'qcm', q: 'Un texte gris #9ca3af sur fond blanc donne un contraste d’environ 2,5 pour 1. Quelle est la conclusion correcte ?', choix: ['C’est acceptable pour du texte secondaire', 'Il faut au moins 4,5 pour 1 pour du texte courant : ce gris est trop clair', 'Le contraste ne concerne que les titres', 'Il suffit d’augmenter la taille de police pour compenser'], bonne: 1, indice: 'Le critère WCAG pour le texte courant est un nombre à retenir.', expl: 'Le minimum est 4,5:1 pour le texte courant (3:1 pour les très grands titres). Un gris à 2,5:1 est illisible pour beaucoup de lecteurs, même en « secondaire » ; agrandir ne dispense pas du ratio.' },
    l2a1: { type: 'atelier', titre: 'Styliser une carte avec une classe', consigne: 'Stylisez la carte en ciblant sa classe : fond #eef2ff, texte #1f2937, et le paragraphe de la carte en 18px. N’utilisez ni identifiant ni style en ligne.', html: '<article class="carte">\n  <h3>Pâtes au citron</h3>\n  <p>Quinze minutes, trois ingrédients.</p>\n</article>', css: 'body { font-family: sans-serif; }\n/* À vous : .carte et son paragraphe */', hauteur: 220, verifs: [
      { css: '\\.carte\\s*\\{', msg: 'Une règle cible la classe .carte' },
      { sel: '.carte', style: { 'background-color': 'rgb(238, 242, 255)', 'color': 'rgb(31, 41, 55)' }, msg: 'La carte a le fond #eef2ff et le texte #1f2937' },
      { sel: '.carte p', style: { 'font-size': '18px' }, msg: 'Le paragraphe de la carte est en 18px' },
      { html: '^(?![\\s\\S]*style=)[\\s\\S]*$', msg: 'Aucun style en ligne dans le HTML' }
    ], indice: 'Deux règles suffisent : .carte pour les couleurs, .carte p pour la taille du paragraphe.', solution: { html: '<article class="carte">\n  <h3>Pâtes au citron</h3>\n  <p>Quinze minutes, trois ingrédients.</p>\n</article>', css: 'body { font-family: sans-serif; }\n.carte {\n  background-color: #eef2ff;\n  color: #1f2937;\n}\n.carte p {\n  font-size: 18px;\n}' }, expl: 'La classe cible le composant sans dépendre de sa position ; le sélecteur descendant .carte p limite la taille de texte à l’intérieur des cartes.' },

    l3q1: { type: 'qcm', q: 'En `content-box` (défaut), un bloc a `width: 200px; padding: 20px; border: 5px solid; margin: 10px;`. Quelle est sa largeur totale bordures incluses, marges exclues ?', choix: ['200px', '240px', '250px', '270px'], bonne: 2, indice: 'En content-box, width ne compte que le contenu.', expl: '200 (contenu) + 20 + 20 (paddings) + 5 + 5 (bordures) = 250px. Les marges s’ajouteraient pour l’encombrement total (270px), mais elles sont hors de la boîte.' },
    l3q2: { type: 'qcm', q: 'Pourquoi `margin: 0 auto` ne centre-t-il pas un `<span>` auquel on a donné `width: 200px` ?', choix: ['Parce qu’il faut aussi `text-align: center` sur le span', 'Parce que la marge verticale doit être auto aussi', 'Parce que auto ne fonctionne qu’avec des pourcentages', 'Parce qu’un span est inline : width et marges auto sont ignorées sans changement de display'], bonne: 3, indice: 'Quel est le display par défaut d’un span ?', expl: 'Un élément inline ignore width et le centrage par marges auto. Il faut le passer en block ou inline-block, avec une largeur définie ou plafonnée.' },
    l3q3: { type: 'qcm', q: 'Un paragraphe a `margin-bottom: 24px` et le titre suivant `margin-top: 16px`. Quel écart vertical observe-t-on entre les deux ?', choix: ['24px, la plus grande des deux', '0px, elles s’annulent', '40px, les marges s’additionnent', '8px, la différence'], bonne: 0, indice: 'Les marges verticales voisines fusionnent.', expl: 'Les marges verticales adjacentes fusionnent : seule la plus grande compte, soit 24px. C’est aussi pourquoi gap en flex est plus prévisible pour espacer des enfants.' },
    l3a1: { type: 'atelier', titre: 'Une carte aux dimensions prévisibles', consigne: 'Donnez à la carte une largeur totale de 320px padding et bordure inclus, un padding de 24px, une bordure de 2px, et centrez-la horizontalement avec des marges automatiques. Pensez au box-sizing.', html: '<article class="carte">\n  <h3>Atelier vélo</h3>\n  <p>Réparation et entretien, le jeudi soir.</p>\n</article>', css: 'body { font-family: sans-serif; }\n.carte { background: #f8fafc; }', hauteur: 240, verifs: [
      { sel: '.carte', style: { 'box-sizing': 'border-box', 'width': '320px' }, msg: 'La carte fait 320px au total, en border-box' },
      { sel: '.carte', style: { 'padding-top': '24px', 'border-top-width': '2px' }, msg: 'Padding de 24px et bordure de 2px' },
      { css: 'margin[^;]*auto', msg: 'Le centrage utilise des marges automatiques' }
    ], indice: 'box-sizing: border-box rend width égal à la largeur totale. Centrage : margin: 0 auto.', solution: { html: '<article class="carte">\n  <h3>Atelier vélo</h3>\n  <p>Réparation et entretien, le jeudi soir.</p>\n</article>', css: 'body { font-family: sans-serif; }\n.carte {\n  background: #f8fafc;\n  box-sizing: border-box;\n  width: 320px;\n  padding: 24px;\n  border: 2px solid #cbd5e1;\n  margin: 0 auto;\n}' }, expl: 'En border-box, les 320px incluent padding et bordure : le contenu dispose de 268px. Les marges auto répartissent l’espace restant et centrent le bloc.' },

    l4q1: { type: 'qcm', q: 'Dans le panneau Styles, votre déclaration `color: teal` apparaît barrée. Qu’est-ce que cela signifie ?', choix: ['La propriété color n’existe pas', 'Une autre règle gagne l’arbitrage pour cette propriété', 'Le fichier CSS n’est pas chargé', 'La valeur teal est invalide'], bonne: 1, indice: 'Barré = perdant de la cascade, pas erreur de syntaxe.', expl: 'Une déclaration barrée est valide mais battue par une règle plus spécifique ou plus tardive, visible plus haut dans le panneau. Si le fichier n’était pas chargé, aucune règle n’apparaîtrait.' },
    l4q2: { type: 'qcm', q: 'La page s’affiche sans aucun style. Quel est le premier contrôle le plus rentable ?', choix: ['Changer de navigateur', 'Réécrire toutes les règles CSS', 'Vérifier dans l’onglet Réseau si la feuille de style se charge (pas de 404)', 'Ajouter !important partout'], bonne: 2, indice: 'Observer avant de corriger : le fichier arrive-t-il seulement ?', expl: 'Un chemin faux dans le link donne un 404 et une page nue. L’onglet Réseau le montre en une seconde, avant toute réécriture inutile.' },
    l4q3: { type: 'qcm', q: 'Vous avez corrigé un padding directement dans le panneau Styles et le rendu est parfait. Que reste-t-il à faire ?', choix: ['Vider le cache', 'Recharger la page pour valider', 'Rien, le navigateur enregistre la correction', 'Reporter la modification dans le fichier CSS source'], bonne: 3, indice: 'Les modifications des DevTools sont volatiles.', expl: 'L’inspecteur ne modifie que la copie en mémoire : un rechargement efface tout. La correction doit être reportée dans le fichier source pour durer.' },
    l4d1: { type: 'defaut', titre: 'L’alerte qui ne s’affiche pas en couleur', consigne: 'Symptôme : le bandeau d’alerte devrait avoir un fond jaune pâle et du texte brun, mais il s’affiche sans aucun style, comme du texte ordinaire. Trouvez le défaut unique et corrigez-le en une ligne.', html: '<p class="alerte">La bibliothèque ferme à 18 h ce vendredi.</p>', css: 'body { font-family: sans-serif; }\n.alert {\n  background-color: #fef9c3;\n  color: #713f12;\n  padding: 12px;\n}', hauteur: 200, verifs: [
      { sel: '.alerte', style: { 'background-color': 'rgb(254, 249, 195)', 'color': 'rgb(113, 63, 18)' }, msg: 'L’alerte a le fond jaune pâle et le texte brun attendus' },
      { sel: '.alerte', style: { 'padding-top': '12px' }, msg: 'L’alerte a son padding de 12px' },
      { css: '\\.alerte\\s*\\{', msg: 'Le sélecteur CSS correspond à la classe du HTML' }
    ], indice: 'Comparez caractère par caractère la classe dans le HTML et le sélecteur dans le CSS.', solution: { html: '<p class="alerte">La bibliothèque ferme à 18 h ce vendredi.</p>', css: 'body { font-family: sans-serif; }\n.alerte {\n  background-color: #fef9c3;\n  color: #713f12;\n  padding: 12px;\n}' }, expl: 'Le sélecteur visait .alert alors que la classe s’appelle alerte : aucune règle ne correspondait, d’où l’absence totale de style. Dans les DevTools, le panneau Styles de l’élément aurait été vide, signe classique d’un sélecteur qui ne matche pas.' }
  }
};
