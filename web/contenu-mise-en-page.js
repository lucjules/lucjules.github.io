window.WEB_CONTENUS = window.WEB_CONTENUS || {};
window.WEB_CONTENUS['mise-en-page'] = {
  id: 'mise-en-page',
  titre: 'Mise en page et effets CSS',
  code: 'R1.02 · Chapitre 2',
  lead: 'Aligner avec Flexbox, positionner sans casser le flux, choisir des unités qui s’adaptent, factoriser avec des variables et animer avec mesure : la boîte à outils de la mise en page moderne.',
  lecons: [
    {
      id: 'l1',
      titre: 'Flexbox : aligner et répartir en une dimension',
      skill: 'Construire une barre de navigation et une rangée de cartes avec Flexbox, en contrôlant axes, alignement et espacements.',
      corps: `
<h2>Le principe : un conteneur, des enfants, un axe</h2>
<p>Flexbox organise les enfants d’un conteneur le long d’un axe principal. On active le modèle avec <code>display: flex</code> sur le parent ; les enfants deviennent des <em>items</em> flexibles. Par défaut, l’axe principal est horizontal : les items se placent en rangée, de gauche à droite, et l’axe transversal est vertical. <code>flex-direction: column</code> inverse les rôles : l’axe principal devient vertical. Toute la difficulté initiale de Flexbox tient dans cette phrase : <code>justify-content</code> répartit le long de l’axe principal, <code>align-items</code> aligne le long de l’axe transversal. En rangée, <code>justify-content</code> gère donc l’horizontal et <code>align-items</code> le vertical ; en colonne, c’est l’inverse. Gardez ce schéma en tête et les propriétés cessent d’être interchangeables au hasard.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">CSS</span></div><pre class="cb-code">.barre {
  display: flex;
  justify-content: space-between; /* axe principal : horizontal */
  align-items: center;            /* axe transversal : vertical */
  gap: 16px;
}</pre></div>
<h2>justify-content : répartir l’espace libre</h2>
<p>Quand les items n’occupent pas toute la largeur, <code>justify-content</code> décide où va l’espace restant. <code>flex-start</code> (défaut) colle au début, <code>flex-end</code> à la fin, <code>center</code> au milieu. <code>space-between</code> pousse le premier item au début, le dernier à la fin, et répartit le reste entre eux : c’est le réglage typique d’une barre de navigation avec logo à gauche et liens à droite. <code>space-around</code> et <code>space-evenly</code> distribuent l’espace autour des items, avec des demi-espaces ou des espaces égaux aux extrémités. Point important : si les items remplissent déjà tout l’espace, ces valeurs n’ont aucun effet visible — un symptôme fréquent quand on « teste space-between et rien ne bouge ».</p>
<h2>align-items : aligner sur l’autre axe</h2>
<p><code>align-items</code> règle l’alignement transversal de tous les items. <code>stretch</code> (défaut) les étire à la hauteur du conteneur, ce qui donne des cartes de même hauteur sans effort. <code>center</code> les centre verticalement : indispensable pour aligner un logo et des liens de hauteurs différentes. <code>flex-start</code> et <code>flex-end</code> les alignent en haut ou en bas, <code>baseline</code> aligne les lignes de texte. Un item individuel peut déroger avec <code>align-self</code>. Attention au piège symétrique : centrer verticalement avec <code>align-items: center</code> suppose que le conteneur a une hauteur supérieure à celle des items ; si le conteneur épouse leur hauteur, le centrage est invisible.</p>
<h2>gap et flex-wrap : espacer et passer à la ligne</h2>
<p><code>gap</code> fixe l’espacement entre items, et uniquement entre eux : pas de marge parasite aux extrémités, pas de fusion de marges. C’est la manière moderne d’espacer une rangée, à préférer aux <code>margin-right</code> sur chaque enfant qu’il fallait ensuite retirer au dernier. Par défaut, les items restent sur une seule ligne et rétrécissent si nécessaire. <code>flex-wrap: wrap</code> autorise le passage à la ligne quand la place manque : combiné à une largeur de base pour les cartes, on obtient une grille fluide qui s’adapte à la largeur sans requête média. <code>align-content</code> répartit alors les lignes entre elles sur l’axe transversal.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">CSS</span></div><pre class="cb-code">.cartes {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.carte {
  flex: 1 1 240px; /* grandit, rétrécit, base 240px */
}</pre></div>
<h2>La propriété flex des enfants</h2>
<p>Chaque item peut déclarer comment il occupe l’espace avec le raccourci <code>flex: grow shrink basis</code>. <code>flex-grow</code> distribue l’espace libre : un item à <code>flex: 1</code> prend toute la place restante, deux items à 1 et 2 se la partagent en tiers. <code>flex-shrink</code> autorise le rétrécissement quand la place manque. <code>flex-basis</code> donne la taille de départ avant répartition. Les formes courantes à connaître : <code>flex: 1</code> pour « prends le reste », <code>flex: 0 0 auto</code> pour « garde ta taille naturelle », et <code>flex: 1 1 240px</code> pour des cartes fluides. Enfin <code>order</code> peut changer l’ordre visuel sans toucher au HTML, mais attention : l’ordre de lecture au clavier et au lecteur d’écran reste celui du document ; un ordre visuel différent crée une navigation déroutante, à éviter sauf cas très contrôlés.</p>
<aside class="note retenir"><div class="note-h">À retenir</div><div class="note-b"><code>display: flex</code> sur le parent, <code>justify-content</code> sur l’axe principal, <code>align-items</code> sur l’axe transversal, <code>gap</code> pour espacer, <code>flex-wrap: wrap</code> pour passer à la ligne.</div></aside>
<aside class="note attention"><div class="note-h">Piège fréquent</div><div class="note-b">Appliquer <code>justify-content</code> aux enfants au lieu du conteneur. Les propriétés de répartition vivent sur le parent ; seuls <code>flex</code>, <code>align-self</code> et <code>order</code> vivent sur les items.</div></aside>
`,
      exos: ['l1q1', 'l1q2', 'l1q3', 'l1a1']
    },
    {
      id: 'l2',
      titre: 'Positionnement : relative, absolute, fixed, sticky',
      skill: 'Placer un badge sur une carte et une barre collante, en gardant le reste du flux intact.',
      corps: `
<h2>Le flux normal et static</h2>
<p>Par défaut, chaque élément est en <code>position: static</code> : il occupe sa place dans le flux du document, les blocs s’empilent, le texte s’écoule. Les autres valeurs de <code>position</code> modifient ce comportement de manière plus ou moins radicale, et les propriétés <code>top</code>, <code>right</code>, <code>bottom</code>, <code>left</code> ne prennent effet que sur les éléments positionnés (tout sauf <code>static</code>). Comprendre ce que chaque valeur retire ou conserve du flux évite la plupart des surprises : un élément retiré du flux ne réserve plus sa place, ses voisins se referment comme s’il n’existait pas.</p>
<div class="tbl-wrap"><table class="tbl">
<thead><tr><th>Valeur</th><th>Dans le flux ?</th><th>Référence des coordonnées</th><th>Usage typique</th></tr></thead>
<tbody>
<tr><td><code>static</code></td><td>oui</td><td>—</td><td>défaut, mise en page normale</td></tr>
<tr><td><code>relative</code></td><td>oui</td><td>sa position normale</td><td>décalage fin, ancre pour absolute</td></tr>
<tr><td><code>absolute</code></td><td>non</td><td>ancêtre positionné le plus proche</td><td>badge, étiquette, menu déroulant</td></tr>
<tr><td><code>fixed</code></td><td>non</td><td>la fenêtre</td><td>barre toujours visible, bouton retour</td></tr>
<tr><td><code>sticky</code></td><td>oui, puis collé</td><td>son conteneur de défilement</td><td>en-tête de section, barre collante</td></tr>
</tbody></table></div>
<h2>relative : décaler et surtout ancrer</h2>
<p><code>position: relative</code> déplace l’élément par rapport à sa place normale, sans affecter ses voisins : <code>top: 4px</code> le descend visuellement de 4 pixels, mais l’espace qu’il occupait reste réservé. Cet usage de décalage est secondaire. Le rôle principal de <code>relative</code> est de servir d’<strong>ancre</strong> : il fait de l’élément la référence des descendants en <code>absolute</code>. C’est le couple à retenir : parent en <code>relative</code>, enfant décoratif en <code>absolute</code>.</p>
<h2>absolute : le badge sur la carte</h2>
<p>Un élément en <code>position: absolute</code> sort du flux et se place par rapport à son ancêtre positionné le plus proche — c’est-à-dire le premier ancêtre dont la position n’est pas <code>static</code>. S’il n’y en a aucun, la référence devient la page entière, et le badge « Nouveau » finit dans un coin de l’écran au lieu du coin de la carte : c’est le défaut classique de cette leçon. Les coordonnées se donnent avec <code>top</code>/<code>bottom</code> et <code>left</code>/<code>right</code> ; en donner une de chaque axe suffit, en donner deux opposées étire l’élément.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">CSS</span></div><pre class="cb-code">.carte {
  position: relative; /* ancre */
}
.badge {
  position: absolute;
  top: 8px;
  right: 8px;
}</pre></div>
<p>Réservez <code>absolute</code> aux éléments décoratifs ou superposés : badge, icône dans un champ, menu déroulant. Construire toute une mise en page en absolu la rend fragile, car les éléments ne se « voient » plus et se recouvrent dès que le contenu change de taille.</p>
<h2>fixed et sticky</h2>
<p><code>position: fixed</code> place l’élément par rapport à la fenêtre : il reste visible pendant le défilement. Utile pour une barre d’actions ou un bouton « retour en haut », mais il peut masquer le contenu dessous ; on compense souvent par un padding sur le corps de page. <code>position: sticky</code> est l’hybride moderne : l’élément se comporte normalement jusqu’à atteindre un seuil (<code>top: 0</code>), puis « colle » et suit le défilement, sans jamais sortir de son parent. C’est l’outil des en-têtes de section et des barres de navigation collantes. Deux conditions : donner le seuil (<code>top</code>), et vérifier qu’aucun ancêtre avec <code>overflow: hidden</code> ne casse le mécanisme — cause fréquente de sticky « qui ne marche pas ».</p>
<h2>z-index et débordement</h2>
<p>Quand des éléments positionnés se recouvrent, <code>z-index</code> décide lequel passe devant, à condition que les éléments soient positionnés (ou items flex). Les valeurs sont relatives au contexte d’empilement : un <code>z-index: 9999</code> ne sert à rien si un ancêtre crée un contexte inférieur à celui du voisin. Mieux vaut une petite échelle documentée (1 pour les badges, 10 pour les menus, 100 pour les fenêtres modales) qu’une surenchère de grands nombres. Enfin, surveillez le débordement horizontal : un élément de 400 pixels de large dans un écran de 360, ou un absolu placé hors cadre, crée une barre de défilement horizontale très désagréable. Le mode responsive des DevTools, réglé sur une petite largeur, révèle immédiatement le coupable ; les remèdes sont <code>max-width: 100%</code>, des unités relatives et <code>box-sizing: border-box</code>.</p>
<aside class="note retenir"><div class="note-h">À retenir</div><div class="note-b">Parent <code>relative</code> + enfant <code>absolute</code> pour les superpositions ; <code>sticky</code> pour coller sans sortir du flux ; <code>fixed</code> avec parcimonie ; petite échelle de <code>z-index</code>.</div></aside>
<aside class="note attention"><div class="note-h">Piège fréquent</div><div class="note-b">Un badge en <code>absolute</code> sans ancêtre positionné se place par rapport à la page. Si un élément absolu « part dans un coin », cherchez d’abord l’ancre manquante.</div></aside>
`,
      exos: ['l2q1', 'l2q2', 'l2q3', 'l2d1']
    },
    {
      id: 'l3',
      titre: 'Unités : px, %, rem, em, vh et vw',
      skill: 'Choisir l’unité adaptée à chaque usage pour des pages qui respectent les réglages de l’utilisateur.',
      corps: `
<h2>Les unités absolues et relatives</h2>
<p>Le pixel CSS (<code>px</code>) est une unité absolue de référence : 1px vaut 1/96 de pouce, indépendamment de la densité réelle de l’écran. Il convient aux bordures fines, aux ombres, aux détails qui ne doivent pas grandir. Mais pour le texte et les espacements, les unités relatives sont préférables, car elles s’adaptent aux préférences de l’utilisateur : quelqu’un qui a augmenté la taille de police de son navigateur pour mieux lire doit voir la page suivre. Une page entièrement en pixels ignore ce réglage et peut devenir illisible pour cette personne.</p>
<h2>rem et em : relatifs à la police</h2>
<p><code>rem</code> est relatif à la taille de police de l’élément racine (<code>html</code>), qui vaut 16px par défaut dans les navigateurs. Ainsi <code>1rem = 16px</code>, <code>1.5rem = 24px</code>, <code>0.875rem = 14px</code>. Si l’utilisateur règle sa police à 20px, toutes les dimensions en rem grandissent proportionnellement : c’est le comportement souhaité. <code>em</code>, lui, est relatif à la taille de police de l’élément parent (ou de l’élément lui-même pour certaines propriétés). Cette relativité locale est utile pour un padding proportionnel au texte du composant, mais elle se compose en cascade : des <code>font-size: 1.2em</code> imbriqués se multiplient et produisent des tailles imprévues. La convention moderne est donc simple : <code>rem</code> pour les tailles de texte, espacements et largeurs de conteneurs ; <code>em</code> avec parcimonie, pour des ajustements internes à un composant ; <code>px</code> pour les bordures et micro-détails.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">CSS</span></div><pre class="cb-code">body { font-size: 1rem; line-height: 1.5; }
h1 { font-size: 2rem; }          /* 32px par défaut */
.carte { padding: 1.5rem; max-width: 40rem; }</pre></div>
<h2>L’astuce des 62,5 % et ses limites</h2>
<p>On croise souvent <code>html { font-size: 62.5%; }</code>, qui ramène la racine à 10px et rend les conversions mentales faciles : <code>1.6rem = 16px</code>. L’astuce a des limites réelles. Elle écrase le réglage de l’utilisateur de manière détournée — 62,5 % de sa préférence, ce qui reste proportionnel, mais les tailles par défaut des éléments non stylés deviennent minuscules et doivent toutes être redéfinies. Elle complique aussi la lecture du code pour qui ne connaît pas la convention. La plupart des guides actuels recommandent de laisser la racine tranquille et d’écrire directement en rem, quitte à calculer de tête avec la base 16.</p>
<h2>Pourcentages et unités de fenêtre</h2>
<p>Le pourcentage est relatif à une référence qui dépend de la propriété : <code>width: 80%</code> vise la largeur du parent, <code>font-size: 120%</code> la police du parent, et — piège connu — <code>padding</code> et <code>margin</code> en pourcentage se calculent toujours par rapport à la <em>largeur</em> du parent, même verticalement. Les unités de fenêtre <code>vw</code> et <code>vh</code> valent 1 % de la largeur et de la hauteur de la fenêtre : <code>height: 100vh</code> crée une section plein écran, <code>font-size: 5vw</code> un titre qui grandit avec l’écran (à borner pour éviter les extrêmes sur très grand ou très petit écran). Sur mobile, la barre d’adresse qui apparaît et disparaît fait varier <code>100vh</code> et provoque des sauts ; les unités récentes <code>svh</code> et <code>dvh</code> corrigent ce comportement et sont à préférer quand le support le permet.</p>
<div class="tbl-wrap"><table class="tbl">
<thead><tr><th>Unité</th><th>Référence</th><th>Usages conseillés</th></tr></thead>
<tbody>
<tr><td><code>px</code></td><td>absolue</td><td>bordures, ombres, micro-détails</td></tr>
<tr><td><code>rem</code></td><td>police racine (16px par défaut)</td><td>texte, espacements, conteneurs</td></tr>
<tr><td><code>em</code></td><td>police du parent / de l’élément</td><td>ajustements internes à un composant</td></tr>
<tr><td><code>%</code></td><td>parent (selon la propriété)</td><td>largeurs fluides</td></tr>
<tr><td><code>vw</code> / <code>vh</code></td><td>fenêtre</td><td>sections plein écran, titres fluides bornés</td></tr>
</tbody></table></div>
<aside class="note retenir"><div class="note-h">À retenir</div><div class="note-b"><code>rem</code> par défaut pour texte et espacements, <code>px</code> pour les bordures, <code>%</code> pour les largeurs fluides, <code>vh/vw</code> avec modération. Laissez la taille racine à sa valeur par défaut.</div></aside>
<aside class="note attention"><div class="note-h">Piège fréquent</div><div class="note-b"><code>height: 100%</code> sur un enfant ne fonctionne que si le parent a une hauteur définie. Sans elle, le pourcentage vaut « auto » et l’élément s’effondre sur son contenu.</div></aside>
`,
      exos: ['l3q1', 'l3q2', 'l3q3', 'l3a1']
    },
    {
      id: 'l4',
      titre: 'Variables CSS, pseudo-classes et pseudo-éléments',
      skill: 'Factoriser les couleurs dans :root et styler les états interactifs sans ajouter de classes.',
      corps: `
<h2>Déclarer et utiliser des variables</h2>
<p>Une variable CSS (propriété personnalisée) stocke une valeur réutilisable : couleur de marque, espacement de base, rayon d’arrondi. On la déclare avec un nom préfixé de deux tirets, le plus souvent sur <code>:root</code> — la pseudo-classe qui désigne l’élément racine — pour la rendre disponible partout. On l’utilise avec <code>var()</code>. Le bénéfice est la maintenance : changer la couleur principale du site devient une modification d’une ligne, au lieu d’une recherche-remplacement risquée dans toute la feuille.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">CSS</span></div><pre class="cb-code">:root {
  --couleur-principale: #2563eb;
  --couleur-texte: #1f2937;
  --espace: 1rem;
  --rayon: 12px;
}
.btn {
  background-color: var(--couleur-principale);
  color: white;
  padding: var(--espace);
  border-radius: var(--rayon);
}</pre></div>
<p>Trois subtilités à connaître. D’abord, <code>var()</code> accepte une valeur de repli : <code>var(--couleur-accent, teal)</code> utilise teal si la variable n’existe pas. Sans repli, une variable inconnue rend la déclaration invalide au moment du calcul : la propriété retombe sur sa valeur héritée ou initiale, ce qui produit par exemple un fond transparent — symptôme typique d’une faute de frappe dans le nom. Ensuite, les variables suivent la cascade et l’héritage : redéfinir <code>--couleur-principale</code> dans une section ne change que cette section, ce qui permet des thèmes locaux. Enfin, les noms sont sensibles à la casse et doivent être copiés exactement.</p>
<h2>Pseudo-classes : styler un état</h2>
<p>Une pseudo-classe, écrite avec un seul deux-points, vise un élément dans un état ou une position particulière, sans classe supplémentaire dans le HTML. Les états interactifs sont les plus utilisés : <code>:hover</code> au survol de la souris, <code>:focus</code> quand l’élément reçoit le focus clavier, <code>:active</code> pendant le clic, <code>:visited</code> pour les liens déjà visités. Le couple <code>:hover</code>/<code>:focus</code> mérite une attention particulière : tout retour visuel offert à la souris doit l’être aussi au clavier, sinon la navigation au clavier devient aveugle. Ne supprimez jamais l’indicateur de focus (<code>outline: none</code>) sans le remplacer par un style visible au moins aussi clair.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">CSS</span></div><pre class="cb-code">.btn:hover { background-color: #1d4ed8; }
.btn:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
}
li:first-child { font-weight: bold; }
tr:nth-child(even) { background-color: #f1f5f9; }</pre></div>
<p>Les pseudo-classes de position décrivent la place parmi les frères : <code>:first-child</code>, <code>:last-child</code>, et <code>:nth-child()</code> qui accepte des motifs comme <code>even</code>/<code>odd</code> (lignes de tableau alternées) ou <code>3n</code> (un élément sur trois). Elles évitent d’ajouter des classes « premier », « pair » dans le HTML, qui deviendraient fausses dès que la liste change.</p>
<h2>Pseudo-éléments : créer du décor en CSS</h2>
<p>Un pseudo-élément, écrit avec deux deux-points, crée une boîte virtuelle qui n’existe pas dans le HTML. <code>::before</code> et <code>::after</code> insèrent un contenu avant ou après celui de l’élément ; la propriété <code>content</code> est obligatoire, même vide (<code>content: ""</code>). Usages classiques : une flèche décorative après un lien externe, un guillemet ornemental, une pastille colorée avant un titre, un soulignement animé. La limite à respecter : le contenu porteur de sens ne doit pas vivre dans <code>content</code>, car il est mal ou pas du tout restitué par les lecteurs d’écran et impossible à sélectionner ou traduire. Décoration en pseudo-élément, information dans le HTML.</p>
<aside class="note convention"><div class="note-h">Convention</div><div class="note-b">Regroupez toutes les variables dans un bloc <code>:root</code> en tête de feuille, avec des noms par rôle (<code>--couleur-principale</code>) plutôt que par valeur (<code>--bleu</code>). Le jour du changement de charte, les noms restent justes.</div></aside>
<aside class="note attention"><div class="note-h">Piège fréquent</div><div class="note-b">Une variable mal orthographiée dans <code>var()</code> ne produit aucune erreur visible dans la console : la propriété retombe silencieusement sur sa valeur par défaut. Devant un fond transparent inattendu, vérifiez le nom caractère par caractère.</div></aside>
<p>En résumé, variables, pseudo-classes et pseudo-éléments partagent la même philosophie : décrire une fois, dans la feuille de style, ce qui relève de la présentation et des états, pour garder un HTML centré sur le contenu. Le HTML dit « ceci est un bouton d’inscription », le CSS décide de sa couleur, de son aspect au survol et au focus, et de la petite flèche décorative qui l’accompagne. Quand un de ces éléments doit changer, un seul fichier est concerné.</p>
`,
      exos: ['l4q1', 'l4q2', 'l4q3', 'l4d1']
    },
    {
      id: 'l5',
      titre: 'Transitions et transformations',
      skill: 'Animer un survol en douceur avec transition et transform, en respectant prefers-reduced-motion.',
      corps: `
<h2>Transition : interpoler entre deux états</h2>
<p>Sans transition, un changement d’état est instantané : le bouton change de couleur d’un coup au survol. La propriété <code>transition</code> demande au navigateur d’interpoler progressivement entre l’ancienne et la nouvelle valeur. Sa syntaxe de base associe les propriétés concernées, une durée et éventuellement une courbe d’accélération : <code>transition: background-color 0.3s ease, transform 0.3s ease;</code>. On la déclare sur l’état de base de l’élément, pas dans le <code>:hover</code>, sinon l’animation ne joue qu’à l’aller et le retour est brutal. Les durées d’interface se situent entre 150 et 400 millisecondes : en dessous, on ne perçoit rien ; au-dessus, l’interface paraît lente. La courbe <code>ease</code> démarre et finit en douceur, <code>linear</code> avance à vitesse constante, <code>ease-out</code> démarre vite puis ralentit, souvent le plus naturel pour une entrée.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">CSS</span></div><pre class="cb-code">.btn {
  background-color: #2563eb;
  transition: background-color 0.3s ease, transform 0.3s ease;
}
.btn:hover {
  background-color: #1d4ed8;
  transform: translateY(-2px);
}</pre></div>
<h2>Transform : déplacer, agrandir, pivoter</h2>
<p><code>transform</code> applique une transformation géométrique sans affecter la mise en page : les voisins ne bougent pas, l’élément est dessiné décalé, agrandi ou pivoté par-dessus le flux. Les fonctions essentielles sont <code>translate(x, y)</code> et ses variantes <code>translateX</code>/<code>translateY</code> pour déplacer, <code>scale()</code> pour agrandir ou réduire (1 = taille normale, 1.05 = +5 %), et <code>rotate()</code> en degrés pour pivoter. Elles se combinent dans une seule déclaration, appliquées de gauche à droite : <code>transform: translateY(-4px) scale(1.02);</code>. Par défaut, la transformation se fait autour du centre de l’élément ; <code>transform-origin</code> déplace ce point pivot, par exemple <code>left center</code> pour un soulignement qui grandit depuis la gauche.</p>
<h2>Quelles propriétés animer</h2>
<p>Toutes les propriétés ne coûtent pas le même prix. Animer <code>transform</code> et <code>opacity</code> est bon marché : le navigateur peut le faire sur la carte graphique sans recalculer la mise en page. Animer <code>width</code>, <code>height</code>, <code>margin</code> ou <code>top</code> force un recalcul du flux à chaque image et peut produire des saccades, surtout sur mobile. La règle pratique : pour déplacer, <code>translate</code> plutôt que <code>margin</code> ou <code>left</code> ; pour agrandir, <code>scale</code> plutôt que <code>width</code> ; pour faire apparaître, <code>opacity</code>. Les couleurs (<code>background-color</code>) s’animent sans problème notable à l’échelle d’un bouton.</p>
<h2>Respecter prefers-reduced-motion</h2>
<p>Les animations ne sont pas neutres pour tout le monde : chez certaines personnes, les mouvements à l’écran provoquent vertiges ou nausées. Le système d’exploitation propose un réglage « réduire les animations », que le CSS peut détecter avec la requête média <code>prefers-reduced-motion</code>. La bonne pratique consiste à neutraliser ou fortement réduire les transitions et transformations non essentielles quand l’utilisateur a exprimé cette préférence. Ce n’est pas une option de confort : c’est un critère d’accessibilité, et il coûte quelques lignes.</p>
<div class="cb"><div class="cb-bar"><span class="cb-lang">CSS</span></div><pre class="cb-code">@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}</pre></div>
<p>Notez la logique : on ne supprime pas les changements d’état, on supprime le mouvement qui les accompagne. Le bouton change toujours de couleur au survol, mais instantanément. L’information reste, l’inconfort disparaît.</p>
<aside class="note retenir"><div class="note-h">À retenir</div><div class="note-b"><code>transition</code> sur l’état de base, durées de 150 à 400 ms, animer <code>transform</code> et <code>opacity</code> plutôt que les dimensions, et toujours prévoir <code>prefers-reduced-motion</code>.</div></aside>
<aside class="note attention"><div class="note-h">Piège fréquent</div><div class="note-b">Déclarer la transition uniquement dans <code>:hover</code> : l’aller est animé, le retour est instantané. La transition appartient à la règle de base de l’élément.</div></aside>
<p>Un dernier conseil de méthode : animez peu, mais bien. Une interface où chaque élément bouge devient fatigante et donne une impression d’instabilité ; quelques transitions discrètes sur les éléments interactifs — boutons, liens, cartes cliquables — suffisent à guider l’œil et à confirmer que l’action a été prise en compte. Testez toujours le résultat au clavier autant qu’à la souris, et avec le réglage de réduction des animations activé : ce sont les deux situations où les effets mal pensés se révèlent.</p>
`,
      exos: ['l5q1', 'l5q2', 'l5q3', 'l5a1']
    }
  ],
  exercices: {
    l1q1: { type: 'qcm', q: 'Dans un conteneur `display: flex` en rangée (défaut), que règle `align-items: center` ?', choix: ['Le centrage vertical des items', 'L’ordre des items', 'La largeur des items', 'L’espacement horizontal entre les items'], bonne: 0, indice: 'En rangée, l’axe transversal est vertical.', expl: 'justify-content agit sur l’axe principal (horizontal en rangée), align-items sur l’axe transversal (vertical). L’ordre relève de order, la largeur de flex/width.' },
    l1q2: { type: 'qcm', q: 'Une barre flex contient un logo et un menu, et `justify-content: space-between` ne produit aucun écart. Cause la plus probable ?', choix: ['space-between exige flex-wrap', 'Les items remplissent déjà toute la largeur, il n’y a pas d’espace libre à répartir', 'Il manque align-items', 'space-between ne fonctionne qu’en colonne'], bonne: 1, indice: 'Que répartit space-between, exactement ?', expl: 'space-between distribue l’espace libre. Si les items occupent tout, il n’y a rien à distribuer. Ni wrap ni align-items ne sont requis, et la propriété marche en rangée comme en colonne.' },
    l1q3: { type: 'qcm', q: 'Trois cartes dans un conteneur flex ont `flex: 1`, `flex: 1` et `flex: 2`. Comment se répartit l’espace libre ?', choix: ['Selon la longueur de leur contenu uniquement', 'En trois parts égales', 'La troisième prend la moitié, les deux autres un quart chacune', 'La première prend tout, les autres leur taille naturelle'], bonne: 2, indice: 'flex-grow distribue proportionnellement.', expl: 'Total des grow = 4. Chaque part vaut un quart : 1/4, 1/4 et 2/4. Le contenu n’intervient qu’à travers la base, pas dans cette répartition.' },
    l1a1: { type: 'atelier', titre: 'Une barre de navigation en Flexbox', consigne: 'Transformez l’en-tête en barre flex : logo à gauche, navigation à droite (space-between), éléments centrés verticalement, et 16px d’espace entre les items grâce à gap.', html: '<header class="barre">\n  <p class="logo">Recettes du campus</p>\n  <nav>\n    <a href="#">Accueil</a>\n    <a href="#">Recettes</a>\n  </nav>\n</header>', css: 'body { font-family: sans-serif; }\n.barre { background: #eef2ff; padding: 12px; }\n.logo { font-weight: bold; margin: 0; }\na { margin-left: 12px; }', hauteur: 200, verifs: [
      { sel: '.barre', style: { 'display': 'flex', 'justify-content': 'space-between' }, msg: 'La barre est flex avec space-between' },
      { sel: '.barre', style: { 'align-items': 'center' }, msg: 'Les éléments sont centrés verticalement' },
      { css: 'gap\\s*:\\s*16px', msg: 'L’espacement utilise gap: 16px' }
    ], indice: 'Quatre déclarations sur .barre : display, justify-content, align-items, gap.', solution: { html: '<header class="barre">\n  <p class="logo">Recettes du campus</p>\n  <nav>\n    <a href="#">Accueil</a>\n    <a href="#">Recettes</a>\n  </nav>\n</header>', css: 'body { font-family: sans-serif; }\n.barre {\n  background: #eef2ff;\n  padding: 12px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}\n.logo { font-weight: bold; margin: 0; }\na { margin-left: 12px; }' }, expl: 'Le conteneur flex pousse logo et navigation aux extrémités avec space-between, les centre verticalement avec align-items, et gap garantit un espacement minimal.' },

    l2q1: { type: 'qcm', q: 'Un badge en `position: absolute; top: 8px; right: 8px` apparaît dans le coin de la page au lieu du coin de sa carte. Pourquoi ?', choix: ['Il manque un z-index', 'La carte doit être en display: flex', 'top et right sont incompatibles', 'Aucun ancêtre n’est positionné : la référence devient la page'], bonne: 3, indice: 'Par rapport à quoi un absolu se place-t-il ?', expl: 'L’absolu se réfère à l’ancêtre positionné le plus proche ; sans lui, c’est la page. Le remède est position: relative sur la carte. z-index gère l’empilement, pas la référence.' },
    l2q2: { type: 'qcm', q: 'Quelle différence essentielle entre `fixed` et `sticky` pour une barre de navigation ?', choix: ['fixed se réfère à la fenêtre et sort du flux ; sticky reste dans son parent et colle après un seuil', 'sticky ne fonctionne que sur les en-têtes', 'Aucune, ce sont des synonymes', 'fixed reste dans le flux, sticky en sort'], bonne: 0, indice: 'L’un sort du flux, l’autre non.', expl: 'fixed est hors flux et ancré à la fenêtre, au risque de masquer du contenu. sticky se comporte normalement puis colle à top: 0 sans quitter son parent.' },
    l2q3: { type: 'qcm', q: 'Un élément positionné a `z-index: 9999` mais passe quand même sous un menu voisin. Explication la plus plausible ?', choix: ['z-index est plafonné à 100', 'Un ancêtre crée un contexte d’empilement inférieur à celui du menu', 'Il faut aussi position: static', 'z-index ne marche que sur les images'], bonne: 1, indice: 'Les z-index se comparent à l’intérieur d’un contexte.', expl: 'Chaque contexte d’empilement est comparé comme un tout : un enfant à 9999 dans un contexte bas reste sous un voisin de contexte plus haut. D’où l’intérêt d’une petite échelle maîtrisée.' },
    l2d1: { type: 'defaut', titre: 'Le badge parti dans le coin', consigne: 'Symptôme : le badge « Nouveau » devrait se trouver dans le coin supérieur droit de la carte, mais il s’affiche dans le coin de la zone d’aperçu, loin de la carte. Trouvez le défaut unique et corrigez-le en une ligne.', html: '<article class="carte">\n  <span class="badge">Nouveau</span>\n  <h3>Pâtes au citron</h3>\n  <p>Quinze minutes, trois ingrédients.</p>\n</article>', css: 'body { font-family: sans-serif; }\n.carte {\n  background: #f8fafc;\n  border: 1px solid #cbd5e1;\n  padding: 16px;\n  max-width: 320px;\n  margin: 24px auto;\n}\n.badge {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  background: #dc2626;\n  color: white;\n  padding: 2px 8px;\n}', hauteur: 240, verifs: [
      { sel: '.carte', style: { 'position': 'relative' }, msg: 'La carte sert d’ancre au badge (position: relative)' },
      { sel: '.badge', style: { 'position': 'absolute', 'top': '8px', 'right': '8px' }, msg: 'Le badge est en absolu à 8px du haut et de la droite' },
      { sel: '.badge', style: { 'background-color': 'rgb(220, 38, 38)' }, msg: 'Le badge garde son fond rouge' }
    ], indice: 'Le badge est correct ; c’est son point de référence qui manque.', solution: { html: '<article class="carte">\n  <span class="badge">Nouveau</span>\n  <h3>Pâtes au citron</h3>\n  <p>Quinze minutes, trois ingrédients.</p>\n</article>', css: 'body { font-family: sans-serif; }\n.carte {\n  position: relative;\n  background: #f8fafc;\n  border: 1px solid #cbd5e1;\n  padding: 16px;\n  max-width: 320px;\n  margin: 24px auto;\n}\n.badge {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  background: #dc2626;\n  color: white;\n  padding: 2px 8px;\n}' }, expl: 'Sans ancêtre positionné, le badge se plaçait par rapport à la page. Ajouter position: relative sur la carte en fait l’ancre, sans déplacer la carte elle-même.' },

    l3q1: { type: 'qcm', q: 'La police racine vaut 16px. Que valent `2rem` et, dans un parent à 20px, `1.5em` pour un font-size ?', choix: ['20px et 30px', 'Les deux valent 32px', '32px et 30px', '32px et 24px'], bonne: 2, indice: 'rem vise la racine, em vise le parent.', expl: '2rem = 2 × 16 = 32px. 1.5em = 1.5 × 20 (parent) = 30px. C’est la composition des em imbriqués qui les rend moins prévisibles que les rem.' },
    l3q2: { type: 'qcm', q: 'Pourquoi préférer `rem` à `px` pour la taille du texte principal ?', choix: ['px ne fonctionne pas sur mobile', 'rem charge plus vite', 'rem est plus précis sur les écrans haute densité', 'rem suit le réglage de taille de police de l’utilisateur, px l’ignore'], bonne: 3, indice: 'Pensez à la personne qui a agrandi sa police système.', expl: 'Les rem sont proportionnels à la police racine, elle-même liée aux préférences du navigateur. Un texte en px reste figé et peut devenir illisible pour qui a besoin de plus grand.' },
    l3q3: { type: 'qcm', q: 'Un enfant a `height: 100%` mais s’effondre à la hauteur de son contenu. Cause la plus probable ?', choix: ['Le parent n’a pas de hauteur définie, le pourcentage vaut auto', 'Les pourcentages sont interdits sur height', 'Il manque box-sizing: border-box', 'Il faut height: 100vh à la place, toujours'], bonne: 0, indice: '100 % de quoi, si le parent n’a pas de hauteur ?', expl: 'Un pourcentage de hauteur exige une hauteur de référence chez le parent. Sans elle, il se comporte comme auto. 100vh est une autre référence (la fenêtre), pas un correctif universel.' },
    l3a1: { type: 'atelier', titre: 'Des tailles en rem', consigne: 'Stylez la section en unités relatives : titre en 2rem, texte en 1rem, section large de 40rem maximum avec un padding de 1.5rem. N’utilisez pas de px pour ces quatre valeurs.', html: '<section class="bloc">\n  <h2>Horaires d’ouverture</h2>\n  <p>La bibliothèque est ouverte de 8 h à 22 h en semaine.</p>\n</section>', css: 'body { font-family: sans-serif; }\n.bloc { background: #f8fafc; }', hauteur: 220, verifs: [
      { sel: '.bloc h2', style: { 'font-size': '32px' }, msg: 'Le titre fait 2rem (32px par défaut)' },
      { sel: '.bloc p', style: { 'font-size': '16px' }, msg: 'Le texte fait 1rem (16px par défaut)' },
      { sel: '.bloc', style: { 'max-width': '640px', 'padding-top': '24px' }, msg: 'Section de 40rem max et padding de 1.5rem' },
      { css: 'font-size\\s*:\\s*2rem', msg: 'Le titre est bien écrit en rem dans le CSS' }
    ], indice: 'Base 16px : 2rem = 32, 40rem = 640, 1.5rem = 24. Écrivez les valeurs en rem, pas en px.', solution: { html: '<section class="bloc">\n  <h2>Horaires d’ouverture</h2>\n  <p>La bibliothèque est ouverte de 8 h à 22 h en semaine.</p>\n</section>', css: 'body { font-family: sans-serif; }\n.bloc {\n  background: #f8fafc;\n  max-width: 40rem;\n  padding: 1.5rem;\n}\n.bloc h2 { font-size: 2rem; }\n.bloc p { font-size: 1rem; }' }, expl: 'Toutes les dimensions suivent la police racine : si l’utilisateur l’agrandit, titre, texte, largeur et espacements grandissent ensemble, en gardant les proportions.' },

    l4q1: { type: 'qcm', q: 'Avec `:root { --accent: #2563eb; }`, que produit `color: var(--acent);` (faute de frappe) sans valeur de repli ?', choix: ['Une erreur bloquante dans la console', 'La déclaration est invalide au calcul : la couleur retombe sur l’héritage ou la valeur initiale', 'Le navigateur corrige automatiquement le nom', 'La couleur devient noire dans tous les cas'], bonne: 1, indice: 'Pas d’erreur visible : un repli silencieux.', expl: 'Une variable inconnue sans repli rend la propriété « invalide au moment du calcul » : elle prend la valeur héritée (color s’hérite) ou initiale. D’où les fonds transparents mystérieux.' },
    l4q2: { type: 'qcm', q: 'Pour alterner le fond des lignes d’un tableau sans ajouter de classes, quel sélecteur convient ?', choix: ['`tr:last-child`', '`tr::before`', '`tr:nth-child(even)`', '`tr:hover`'], bonne: 2, indice: 'Une pseudo-classe de position avec un motif pair/impair.', expl: ':nth-child(even) vise une ligne sur deux et reste juste si des lignes sont ajoutées. ::before crée du décor, :hover un état, :last-child seulement la dernière ligne.' },
    l4q3: { type: 'qcm', q: 'Où doit vivre le texte « (nouvelle fenêtre) » qui informe les lecteurs d’écran sur un lien externe ?', choix: ['Dans l’attribut title uniquement', 'Nulle part, c’est inutile', 'Dans le content de ::after', 'Dans le HTML, éventuellement masqué visuellement mais accessible'], bonne: 3, indice: 'Le contenu porteur de sens ne va pas dans le CSS.', expl: 'Le contenu de ::after est mal restitué par les technologies d’assistance. L’information doit être dans le document, quitte à la masquer visuellement avec une classe adaptée.' },
    l4d1: { type: 'defaut', titre: 'Le bouton devenu transparent', consigne: 'Symptôme : le bouton devrait être bleu avec du texte blanc, mais son fond est transparent et le texte blanc est presque invisible. Le survol et la flèche décorative, eux, fonctionnent. Trouvez le défaut unique et corrigez-le en une ligne.', html: '<button class="btn" type="button">S’inscrire à l’atelier</button>', css: 'body { font-family: sans-serif; }\n:root {\n  --couleur-principale: #2563eb;\n}\n.btn {\n  background-color: var(--couleur-primaire);\n  color: white;\n  border: none;\n  padding: 12px 20px;\n  border-radius: 8px;\n}\n.btn:hover { background-color: #1d4ed8; }\n.btn::after { content: " →"; }', hauteur: 200, verifs: [
      { sel: '.btn', style: { 'background-color': 'rgb(37, 99, 235)' }, msg: 'Le bouton a le fond bleu de la variable' },
      { css: 'var\\(--couleur-principale\\)', msg: 'Le var() référence le nom exact de la variable déclarée' },
      { css: '\\.btn:hover', msg: 'Le style de survol est toujours présent' },
      { css: '::after', msg: 'La flèche décorative en ::after est toujours présente' }
    ], indice: 'Comparez le nom déclaré dans :root et le nom utilisé dans var(), mot à mot.', solution: { html: '<button class="btn" type="button">S’inscrire à l’atelier</button>', css: 'body { font-family: sans-serif; }\n:root {\n  --couleur-principale: #2563eb;\n}\n.btn {\n  background-color: var(--couleur-principale);\n  color: white;\n  border: none;\n  padding: 12px 20px;\n  border-radius: 8px;\n}\n.btn:hover { background-color: #1d4ed8; }\n.btn::after { content: " →"; }' }, expl: 'La variable déclarée s’appelle --couleur-principale, mais var() demandait --couleur-primaire : inconnue et sans repli, elle rendait le fond transparent, sans aucune erreur en console.' },

    l5q1: { type: 'qcm', q: 'Un bouton s’anime en douceur à l’entrée du survol mais revient brutalement quand la souris part. Cause la plus probable ?', choix: ['La transition est déclarée dans :hover au lieu de la règle de base', 'Il manque un z-index', 'transform ne peut pas être animé', 'La durée est trop courte'], bonne: 0, indice: 'Où la transition doit-elle vivre ?', expl: 'Déclarée dans :hover, la transition n’existe que pendant le survol : l’aller est animé, le retour instantané. Sur la règle de base, elle couvre les deux sens.' },
    l5q2: { type: 'qcm', q: 'Pour soulever une carte au survol sans saccades, quelle paire est la plus performante ?', choix: ['top animé en position relative', 'transform: translateY(-4px) avec transition sur transform', 'height animé', 'margin-top animé'], bonne: 1, indice: 'Évitez les propriétés qui recalculent la mise en page.', expl: 'transform et opacity sont animés par le compositeur sans recalcul du flux. Marges, top et height forcent un recalcul à chaque image.' },
    l5q3: { type: 'qcm', q: 'Que doit faire une page quand `prefers-reduced-motion: reduce` est actif ?', choix: ['Ralentir les animations de moitié', 'Supprimer tous les changements d’état', 'Neutraliser les mouvements non essentiels tout en gardant les changements d’état', 'Ignorer le réglage, c’est purement esthétique'], bonne: 2, indice: 'On retire le mouvement, pas l’information.', expl: 'Le réglage signale un risque d’inconfort ou de vertiges : on rend les transitions quasi instantanées, mais le bouton change toujours de couleur au survol.' },
    l5a1: { type: 'atelier', titre: 'Un bouton qui se soulève en douceur', consigne: 'Donnez au bouton des coins arrondis de 12px, une transition de 0.3s sur transform et background-color, un soulèvement translateY(-2px) au survol, et neutralisez les transitions si l’utilisateur préfère réduire les animations.', html: '<button class="btn" type="button">Réserver une salle</button>', css: 'body { font-family: sans-serif; }\n.btn {\n  background-color: #2563eb;\n  color: white;\n  border: none;\n  padding: 12px 20px;\n}', hauteur: 200, verifs: [
      { sel: '.btn', style: { 'border-radius': '12px', 'transition-duration': '0.3s, 0.3s' }, msg: 'Coins de 12px et transition de 0.3s' },
      { css: 'transition\\s*:[^;]*transform', msg: 'La transition couvre transform' },
      { css: '\\.btn:hover\\s*\\{[^}]*transform\\s*:\\s*translateY\\(-2px\\)', msg: 'Au survol, le bouton se soulève de 2px' },
      { css: 'prefers-reduced-motion', msg: 'Les animations sont neutralisées si l’utilisateur le demande' }
    ], indice: 'transition sur la règle de base, transform dans :hover, et un bloc @media (prefers-reduced-motion: reduce).', solution: { html: '<button class="btn" type="button">Réserver une salle</button>', css: 'body { font-family: sans-serif; }\n.btn {\n  background-color: #2563eb;\n  color: white;\n  border: none;\n  padding: 12px 20px;\n  border-radius: 12px;\n  transition: transform 0.3s ease, background-color 0.3s ease;\n}\n.btn:hover {\n  background-color: #1d4ed8;\n  transform: translateY(-2px);\n}\n@media (prefers-reduced-motion: reduce) {\n  .btn { transition-duration: 0.01ms; }\n}' }, expl: 'La transition déclarée sur la base anime aller et retour ; translateY déplace sans recalcul de mise en page ; le bloc reduced-motion retire le mouvement pour qui le demande.' }
  }
};
