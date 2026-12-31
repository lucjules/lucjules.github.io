window.WEB_CONTENUS = window.WEB_CONTENUS || {};
window.WEB_CONTENUS.formulaires = {
  "id": "formulaires",
  "titre": "Formulaires et accessibilité",
  "code": "R1.02 · Chapitre 3",
  "lead": "Construire des formulaires qui fonctionnent pour tout le monde : structure sémantique, labels associés, validation native, style confortable et audit d’accessibilité avec le seuil de contraste de 4,5:1.",
  "lecons": [
    {
      "id": "l1",
      "titre": "Structure accessible d’un formulaire",
      "skill": "Associer labels et champs, choisir les types, placer le bouton d’envoi",
      "corps": "<h2>Un formulaire est une structure, pas un dessin</h2><p>Un formulaire sert à recueillir des informations : inscription, connexion, recherche, commande, message de contact. Visuellement, on voit des champs et un bouton. Pour le navigateur, pour un lecteur d’écran et pour le serveur qui recevra les données, c’est avant tout une structure HTML précise. Si cette structure est fausse, le formulaire peut sembler correct à l’œil tout en étant inutilisable au clavier, incompréhensible pour une personne aveugle, ou incapable d’envoyer la moindre donnée. En R1.02, on écrit donc d’abord le HTML sémantique, puis seulement le CSS.</p><p>L’élément <code>&lt;form&gt;</code> regroupe les champs qui seront envoyés ensemble. Ses attributs <code>action</code> (l’adresse qui reçoit les données) et <code>method</code> (<code>get</code> ou <code>post</code>) décrivent l’envoi. Dans les exercices de ce chapitre, il n’y a pas de serveur : on laisse souvent <code>action=\"#\"</code> ou on omet l’attribut, mais le <code>&lt;form&gt;</code> reste indispensable, car c’est lui qui déclenche la validation native et l’envoi quand on clique sur le bouton d’envoi ou qu’on appuie sur Entrée dans un champ texte.</p><div class=\"cb\"><div class=\"cb-bar\"><span class=\"cb-lang\">HTML</span></div><pre class=\"cb-code\">&lt;form action=&quot;#&quot; method=&quot;post&quot;&gt;\n  &lt;label for=&quot;nom&quot;&gt;Nom&lt;/label&gt;\n  &lt;input id=&quot;nom&quot; name=&quot;nom&quot; type=&quot;text&quot;&gt;\n  &lt;button type=&quot;submit&quot;&gt;Envoyer&lt;/button&gt;\n&lt;/form&gt;</pre></div><h2>Le trio label, id et name</h2><p>Chaque champ a besoin d’une étiquette visible : c’est le rôle de <code>&lt;label&gt;</code>. Le lien entre l’étiquette et le champ se fait par une paire d’attributs qui doivent correspondre exactement : <code>for</code> côté label, <code>id</code> côté champ. Quand ce lien existe, cliquer sur le texte de l’étiquette place le curseur dans le champ, ce qui agrandit la zone cliquable, et le lecteur d’écran annonce le libellé quand le champ reçoit le focus. Sans ce lien, l’étiquette n’est qu’un texte décoratif posé à côté.</p><p>L’attribut <code>name</code> joue un autre rôle, souvent confondu avec <code>id</code> : c’est le nom sous lequel la valeur du champ est envoyée au serveur. Un champ sans <code>name</code> n’est tout simplement pas transmis, même s’il est rempli. Retenez la répartition : <code>id</code> sert au document (label, CSS, ancres), <code>name</code> sert à l’envoi des données. Les deux ont souvent la même valeur, mais ce n’est pas une obligation, et les confondre est un défaut classique.</p><aside class=\"note retenir\"><div class=\"note-h\">À retenir</div><div class=\"note-b\"><p><code>label for</code> ↔ <code>input id</code> pour l’accessibilité et le clic ; <code>name</code> pour l’envoi. Un champ complet possède les trois.</p></div></aside><h2>Choisir le bon type de champ</h2><p>L’attribut <code>type</code> de <code>&lt;input&gt;</code> change le comportement du champ : clavier adapté sur mobile, validation automatique, masquage des caractères. Choisir un type précis n’est donc pas un raffinement, c’est une partie du fonctionnement. Voici les types à connaître dans ce module.</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Élément / type</th><th>Usage</th><th>Point de vigilance</th></tr></thead><tbody><tr><td><code>type=\"text\"</code></td><td>Texte court libre : nom, ville</td><td>Aucune validation automatique</td></tr><tr><td><code>type=\"email\"</code></td><td>Adresse électronique</td><td>Le navigateur vérifie le format de base</td></tr><tr><td><code>type=\"password\"</code></td><td>Mot de passe</td><td>Caractères masqués à l’écran, pas chiffrés pour autant</td></tr><tr><td><code>type=\"checkbox\"</code></td><td>Choix oui/non indépendants</td><td>Plusieurs cases peuvent être cochées</td></tr><tr><td><code>type=\"radio\"</code></td><td>Un seul choix parmi plusieurs</td><td>Même <code>name</code> pour tout le groupe</td></tr><tr><td><code>&lt;textarea&gt;</code></td><td>Texte long sur plusieurs lignes</td><td>Le contenu va entre les balises, pas dans <code>value</code></td></tr><tr><td><code>&lt;select&gt;</code> + <code>&lt;option&gt;</code></td><td>Liste déroulante de choix</td><td>La valeur envoyée est celle de <code>value</code> de l’option</td></tr></tbody></table></div><p>Deux pièges reviennent sans cesse. D’abord, les boutons radio d’un même groupe partagent le même <code>name</code> : c’est ce partage qui garantit qu’un seul peut être coché. Si chaque radio a un <code>name</code> différent, le navigateur les traite comme des groupes séparés et on peut tout cocher. Ensuite, pour les cases et les radios, c’est l’attribut <code>value</code> qui est envoyé quand l’option est cochée ; sans <code>value</code>, le serveur reçoit la valeur par défaut « on », qui ne dit pas quel choix a été fait.</p><div class=\"cb\"><div class=\"cb-bar\"><span class=\"cb-lang\">HTML</span></div><pre class=\"cb-code\">&lt;fieldset&gt;\n  &lt;legend&gt;Format préféré&lt;/legend&gt;\n  &lt;label&gt;&lt;input type=&quot;radio&quot; name=&quot;format&quot; value=&quot;presentiel&quot;&gt; Présentiel&lt;/label&gt;\n  &lt;label&gt;&lt;input type=&quot;radio&quot; name=&quot;format&quot; value=&quot;distanciel&quot;&gt; Distanciel&lt;/label&gt;\n&lt;/fieldset&gt;</pre></div><p>Remarquez deux choses dans cet exemple. Le <code>&lt;fieldset&gt;</code> regroupe les choix liés et <code>&lt;legend&gt;</code> donne le titre du groupe : un lecteur d’écran annonce « Format préféré » avant chaque option, sinon « Présentiel » seul ne veut rien dire. Et ici le <code>&lt;label&gt;</code> entoure le champ au lieu d’utiliser <code>for</code>/<code>id</code> : c’est la seconde façon valide d’associer une étiquette, très pratique pour les cases et les radios.</p><h2>Le bouton d’envoi et le placeholder</h2><p>Le bouton qui envoie le formulaire est un <code>&lt;button type=\"submit\"&gt;</code> placé <strong>dans</strong> le <code>&lt;form&gt;</code>. Un bouton <code>type=\"button\"</code> ne fait rien par lui-même : il attend du JavaScript, que vous ne verrez qu’au semestre suivant. Un bouton submit placé hors du formulaire ne soumet rien non plus. Quand « le bouton ne fait rien », vérifiez donc ces deux points avant tout le reste.</p><p>Enfin, le <code>placeholder</code> — le texte gris affiché dans un champ vide — n’est pas une étiquette. Il disparaît dès qu’on commence à taper, il est souvent trop peu contrasté, et les lecteurs d’écran ne le traitent pas comme un libellé. Il peut donner un exemple de format (« prenom.nom@exemple.fr »), mais il ne remplace jamais un <code>&lt;label&gt;</code>. Un formulaire dont les champs n’ont que des placeholders est un formulaire sans étiquettes.</p><aside class=\"note attention\"><div class=\"note-h\">Piège fréquent</div><div class=\"note-b\"><p>Placeholder ≠ label. Si le seul texte qui explique un champ disparaît quand on tape dedans, l’étiquette est manquante.</p></div></aside><h2>Méthode de construction</h2><ol><li>Lister les informations à recueillir et choisir le type de champ adapté à chacune.</li><li>Écrire le <code>&lt;form&gt;</code>, puis pour chaque champ le couple label + champ avec <code>for</code>/<code>id</code> assortis et un <code>name</code>.</li><li>Regrouper cases et radios dans un <code>&lt;fieldset&gt;</code> avec <code>&lt;legend&gt;</code>.</li><li>Terminer par le bouton <code>type=\"submit\"</code> à l’intérieur du formulaire.</li><li>Tester : cliquer chaque étiquette doit activer son champ ; tabuler doit parcourir les champs dans un ordre logique.</li></ol><p>Cette discipline paraît lente, mais elle évite la majorité des défauts de formulaires. Le style viendra ensuite, dans la leçon 3, sans jamais avoir à réparer la structure.</p>",
      "exos": [
        "l1q1",
        "l1q2",
        "l1q3",
        "l1a1"
      ]
    },
    {
      "id": "l2",
      "titre": "Validation native",
      "skill": "required, types, minlength, pattern lu, limites du contrôle navigateur",
      "corps": "<h2>Le navigateur sait déjà valider</h2><p>Avant même d’écrire la moindre ligne de JavaScript — ce sera pour le semestre suivant — le navigateur peut contrôler une partie des saisies. Cette validation native repose sur des attributs HTML : elle se déclenche au moment de l’envoi, bloque la soumission si un champ est invalide, affiche un message près du champ concerné et y place le focus. C’est gratuit, accessible, et traduit dans la langue du navigateur de l’utilisateur. Encore faut-il déclarer les contraintes, car le navigateur ne devine rien : un champ texte ordinaire accepte n’importe quoi, y compris du vide.</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Attribut</th><th>Effet</th><th>Exemple</th></tr></thead><tbody><tr><td><code>required</code></td><td>Le champ ne peut pas rester vide</td><td><code>&lt;input required&gt;</code></td></tr><tr><td><code>type=\"email\"</code></td><td>Format d’adresse vérifié (présence d’un @, etc.)</td><td><code>type=\"email\" required</code></td></tr><tr><td><code>minlength</code> / <code>maxlength</code></td><td>Nombre minimal / maximal de caractères</td><td><code>minlength=\"8\"</code> pour un mot de passe</td></tr><tr><td><code>min</code> / <code>max</code></td><td>Bornes pour les champs numériques et dates</td><td><code>type=\"number\" min=\"0\" max=\"20\"</code></td></tr><tr><td><code>pattern</code></td><td>Expression régulière que la valeur doit respecter</td><td><code>pattern=\"[0-9]{5}\"</code> pour un code postal</td></tr></tbody></table></div><p>Notez la combinaison du premier exemple : <code>type=\"email\"</code> seul vérifie le format <em>si</em> le champ est rempli, mais un champ vide reste valide. Pour exiger une adresse, il faut <code>type=\"email\"</code> <strong>et</strong> <code>required</code>. C’est le même principe pour <code>minlength</code> : il ne s’applique qu’aux valeurs non vides. Beaucoup de « validations qui ne marchent pas » viennent de cet oubli.</p><div class=\"cb\"><div class=\"cb-bar\"><span class=\"cb-lang\">HTML</span></div><pre class=\"cb-code\">&lt;form action=&quot;#&quot; method=&quot;post&quot;&gt;\n  &lt;label for=&quot;courriel&quot;&gt;Adresse électronique&lt;/label&gt;\n  &lt;input id=&quot;courriel&quot; name=&quot;courriel&quot; type=&quot;email&quot; required&gt;\n  &lt;label for=&quot;mdp&quot;&gt;Mot de passe (8 caractères minimum)&lt;/label&gt;\n  &lt;input id=&quot;mdp&quot; name=&quot;mdp&quot; type=&quot;password&quot; required minlength=&quot;8&quot;&gt;\n  &lt;button type=&quot;submit&quot;&gt;Créer le compte&lt;/button&gt;\n&lt;/form&gt;</pre></div><h2>Lire un pattern sans savoir l’écrire</h2><p>L’attribut <code>pattern</code> contient une expression régulière. Dans ce module, on vous demande surtout de savoir la <em>lire</em> et de reconnaître les motifs courants, pas de composer des expressions complexes. Quelques briques suffisent : <code>[0-9]</code> signifie « un chiffre », <code>[a-z]</code> « une lettre minuscule », <code>{5}</code> « exactement cinq fois », <code>{2,4}</code> « entre deux et quatre fois », <code>+</code> « une fois ou plus », <code>*</code> « zéro fois ou plus ». Ainsi <code>pattern=\"[0-9]{5}\"</code> exige exactement cinq chiffres, et <code>pattern=\"[A-Za-z]{2}[0-9]{2}\"</code> exige deux lettres suivies de deux chiffres. Le motif doit correspondre à la valeur entière, pas seulement à un morceau.</p><p>Attention à ne pas abuser des patterns : un motif trop strict rejette des saisies légitimes, par exemple un nom avec un trait d’union ou une apostrophe. La règle est simple : ne contraindre que ce qui a un format réellement fixe, comme un code postal ou un numéro de groupe, et laisser le reste libre.</p><aside class=\"note convention\"><div class=\"note-h\">Convention du module</div><div class=\"note-b\"><p>On lit les <code>pattern</code>, on ne les invente pas au hasard. Si un énoncé fournit un motif, recopiez-le exactement : un caractère de différence change ce qui est accepté.</p></div></aside><h2>Signaler l’état avec :invalid et :valid</h2><p>Le CSS peut réagir à l’état de validation grâce aux pseudo-classes <code>:invalid</code> et <code>:valid</code>. Un champ requis et vide est <code>:invalid</code> dès le chargement de la page, avant toute saisie : peindre tous les champs en rouge dès l’ouverture serait donc agressif et trompeur. La pratique courante consiste à ne signaler l’erreur qu’après une interaction, par exemple avec <code>:user-invalid</code> quand il est disponible, ou en réservant <code>:invalid</code> à un renforcement discret de la bordure. Dans tous les cas, la couleur ne doit pas être le seul signal : le message du navigateur et le texte d’aide font partie de l’information.</p><div class=\"cb\"><div class=\"cb-bar\"><span class=\"cb-lang\">CSS</span></div><pre class=\"cb-code\">input:user-invalid {\n  border-color: #b91c1c;\n}\ninput:focus {\n  outline: 3px solid #1d4ed8;\n  outline-offset: 2px;\n}</pre></div><p>Le texte d’aide mérite la même attention que le champ : indiquer le format attendu <em>avant</em> la saisie (« 8 caractères minimum » dans l’étiquette ou juste en dessous) évite la plupart des erreurs. Un message qui n’apparaît qu’après l’échec oblige l’utilisateur à deviner, puis à recommencer.</p><h2>Les limites de la validation native</h2><p>La validation native est un confort, pas une sécurité. Elle se contourne facilement : les outils de développement permettent de modifier le HTML, et rien n’oblige un attaquant à passer par votre page pour envoyer des données au serveur. Toute donnée reçue doit donc être revérifiée côté serveur, avec les mêmes règles. De même, le navigateur ne peut pas tout contrôler : il ne sait pas si une adresse existe réellement, si un identifiant est déjà pris, ou si deux champs de mot de passe concordent. Ces contrôles relèvent du serveur ou, plus tard, du JavaScript.</p><p>Il faut aussi connaître les cas où la validation ne se déclenche pas : un bouton <code>type=\"button\"</code> n’envoie rien, donc ne valide rien ; un bouton submit hors du <code>&lt;form&gt;</code> non plus ; et l’attribut <code>novalidate</code> sur le formulaire désactive tout le mécanisme. Quand un formulaire « accepte n’importe quoi », passez ces trois suspects en revue avant de douter des attributs de contrainte.</p><aside class=\"note attention\"><div class=\"note-h\">Piège fréquent</div><div class=\"note-b\"><p>« Ça passe alors que c’est faux » : vérifiez d’abord le <code>type</code> du champ et du bouton, puis la présence de <code>required</code>. La cause est presque toujours là, pas dans un réglage mystérieux.</p></div></aside><h2>Méthode de test</h2><ol><li>Envoyer le formulaire vide : chaque champ requis doit être signalé.</li><li>Saisir une valeur du mauvais format (une adresse sans @, un mot de passe trop court) : l’envoi doit être bloqué avec un message clair.</li><li>Saisir des valeurs correctes : l’envoi doit partir.</li><li>Tester au clavier seul, avec Tab puis Entrée, comme le ferait une personne qui n’utilise pas la souris.</li></ol><p>Ce protocole prend une minute et couvre l’essentiel. Un formulaire qui passe ces quatre tests est déjà au-dessus de la moyenne du web.</p>",
      "exos": [
        "l2q1",
        "l2q2",
        "l2q3",
        "l2a1"
      ]
    },
    {
      "id": "l3",
      "titre": "Styliser un formulaire",
      "skill": "Flexbox colonne, héritage de police, zones tactiles, focus visible",
      "corps": "<h2>Partir d’une structure saine</h2><p>Styliser un formulaire ne commence pas par les couleurs, mais par la disposition : les étiquettes et les champs doivent former des paires lisibles, alignées, avec des espacements réguliers. La structure de la leçon 1 — un <code>&lt;label&gt;</code> associé à chaque champ, le tout dans un <code>&lt;form&gt;</code> — se prête très bien à Flexbox en colonne. Chaque paire peut être regroupée dans un conteneur, ou le formulaire entier peut être le conteneur flex : l’essentiel est que l’ordre visuel suive l’ordre du document, car c’est cet ordre que suit la navigation au clavier.</p><div class=\"cb\"><div class=\"cb-bar\"><span class=\"cb-lang\">CSS</span></div><pre class=\"cb-code\">form {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  max-width: 28rem;\n}\n.champ {\n  display: flex;\n  flex-direction: column;\n  gap: 0.375rem;\n}</pre></div><p>Deux choix méritent d’être compris. D’abord <code>gap</code> plutôt que des marges sur chaque élément : l’espacement est déclaré une seule fois, il est régulier, et il ne crée pas d’espace parasite avant le premier élément ou après le dernier. Ensuite <code>max-width</code> en <code>rem</code> : un champ qui s’étire sur toute la largeur d’un grand écran est pénible à lire et à remplir ; limiter la largeur du formulaire à environ 28rem garde des lignes courtes. Les unités en <code>rem</code> suivent la taille de police racine, donc les préférences de l’utilisateur.</p><h2>La police ne s’hérite pas toute seule</h2><p>Surprise classique : vous définissez une belle police sur <code>body</code>, et les champs continuent d’afficher une petite police système. Les éléments de formulaire (<code>input</code>, <code>textarea</code>, <code>select</code>, <code>button</code>) n’héritent pas automatiquement de la police de leur parent ; le navigateur leur applique ses propres styles par défaut. La correction tient en une règle à placer au début de toute feuille de style de formulaire.</p><div class=\"cb\"><div class=\"cb-bar\"><span class=\"cb-lang\">CSS</span></div><pre class=\"cb-code\">input, textarea, select, button {\n  font: inherit;\n}</pre></div><p><code>font: inherit</code> fait hériter la famille, la taille et la graisse du parent. Sans elle, les champs paraissent étrangers au reste de la page, et le texte saisi est souvent trop petit — sur mobile, un champ dont la police fait moins de 16px provoque même un zoom automatique désagréable sur certains navigateurs.</p><h2>Des champs confortables à viser et à lire</h2><p>Un champ doit offrir une zone de saisie généreuse : un <code>padding</code> vertical d’environ 0.75rem et horizontal de 1rem donne une hauteur confortable, autour de 44px, qui est la cible tactile recommandée pour les doigts. La bordure doit rester visible : un gris trop clair sur fond blanc disparaît pour beaucoup d’utilisateurs. Prévoyez aussi <code>box-sizing: border-box</code> pour que <code>width: 100%</code> inclue padding et bordure, sinon le champ déborde de son conteneur — le défaut de boîte classique.</p><div class=\"cb\"><div class=\"cb-bar\"><span class=\"cb-lang\">CSS</span></div><pre class=\"cb-code\">input[type=&quot;text&quot;], input[type=&quot;email&quot;], textarea {\n  box-sizing: border-box;\n  width: 100%;\n  padding: 0.75rem 1rem;\n  border: 2px solid #6b7280;\n  border-radius: 0.5rem;\n  background: #ffffff;\n  color: #111827;\n}</pre></div><p>Pour les cases à cocher et les boutons radio, le problème est différent : il faut aligner le petit contrôle avec son texte. Un label en flex avec <code>align-items: center</code> et un <code>gap</code> de 0.5rem fait le travail, et agrandit au passage la zone cliquable à tout le libellé. Pensez aussi à donner à la case une taille suffisante, par exemple <code>width: 1.25rem; height: 1.25rem</code>, plutôt que de laisser le minuscule rendu par défaut.</p><div class=\"cb\"><div class=\"cb-bar\"><span class=\"cb-lang\">CSS</span></div><pre class=\"cb-code\">label.case {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding-block: 0.375rem;\n}\nlabel.case input {\n  width: 1.25rem;\n  height: 1.25rem;\n  accent-color: #1d4ed8;\n}</pre></div><p>La propriété <code>accent-color</code> teinte la case cochée et le radio sélectionné aux couleurs du site, sans avoir à reconstruire ces contrôles en CSS. C’est le bon niveau d’effort pour ce module : des contrôles natifs, reconnaissables, simplement harmonisés.</p><h2>Le focus doit se voir</h2><p>Quand on navigue au clavier avec Tab, le focus passe d’un champ à l’autre. L’indicateur de focus — le contour affiché par le navigateur — est le seul moyen de savoir où l’on se trouve. Le supprimer avec <code>outline: none</code> sans le remplacer rend le formulaire inutilisable au clavier : c’est une faute d’accessibilité, pas un choix esthétique. On peut en revanche le redessiner : un contour épais, contrasté, légèrement détaché du champ.</p><div class=\"cb\"><div class=\"cb-bar\"><span class=\"cb-lang\">CSS</span></div><pre class=\"cb-code\">input:focus-visible, textarea:focus-visible, button:focus-visible {\n  outline: 3px solid #1d4ed8;\n  outline-offset: 2px;\n}</pre></div><p>La pseudo-classe <code>:focus-visible</code> cible le focus « utile », principalement celui du clavier, sans afficher le contour à chaque clic de souris. Testez toujours votre formulaire en posant la souris : Tab pour avancer, Maj+Tab pour reculer, Espace pour cocher, Entrée pour envoyer. Si vous perdez la trace du focus, vos utilisateurs la perdront aussi.</p><aside class=\"note retenir\"><div class=\"note-h\">À retenir</div><div class=\"note-b\"><p>Flex colonne + <code>gap</code> pour la structure, <code>font: inherit</code> pour la typographie, padding généreux pour les zones tactiles, contour de focus visible. Quatre règles, et le formulaire est propre.</p></div></aside><h2>Le bouton d’envoi</h2><p>Le bouton submit est l’action principale : il doit se repérer d’un coup d’œil, avec un fond contrasté, un texte lisible et un padding au moins égal à celui des champs. Un léger changement au survol (<code>:hover</code>) et une transition courte rendent l’interaction plus douce, à condition de ne pas déplacer les éléments autour. Et comme les champs, le bouton a besoin de son état de focus visible : c’est souvent lui qu’on oublie, alors que c’est la dernière étape du parcours.</p><p>Enfin, vérifiez le rendu à 400px de large, la largeur de référence des épreuves de ce module : le formulaire en colonne s’y adapte naturellement, les champs en <code>width: 100%</code> remplissent l’espace sans déborder grâce à <code>border-box</code>, et les libellés restent au-dessus des champs plutôt qu’écrasés à côté. Si tout tient à 400px sans défilement horizontal, la mise en forme est saine.</p>",
      "exos": [
        "l3q1",
        "l3q2",
        "l3q3",
        "l3a1"
      ]
    },
    {
      "id": "l4",
      "titre": "Accessibilité et audit",
      "skill": "Contraste ≥ 4,5:1, clavier, alt, hiérarchie des titres, checklist",
      "corps": "<h2>Le contraste, une affaire de ratio</h2><p>Un texte lisible est d’abord un texte suffisamment contrasté par rapport à son fond. Le contraste se mesure par un ratio, calculé à partir des luminances relatives des deux couleurs : il va de 1:1 (couleurs identiques, texte invisible) à 21:1 (noir sur blanc). La règle à retenir pour ce module : le texte courant doit atteindre au moins <strong>4,5:1</strong>. Les grands titres, plus faciles à lire, peuvent descendre à 3:1, mais viser 4,5 partout reste le réflexe sûr.</p><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Texte sur fond blanc</th><th>Ratio approximatif</th><th>Verdict</th></tr></thead><tbody><tr><td>#000000 (noir)</td><td>21:1</td><td>Excellent</td></tr><tr><td>#1a1a1a (presque noir)</td><td>environ 17:1</td><td>Excellent</td></tr><tr><td>#595959 (gris foncé)</td><td>environ 7:1</td><td>Confortable</td></tr><tr><td>#767676 (gris moyen)</td><td>environ 4,5:1</td><td>Juste au seuil</td></tr><tr><td>#999999 (gris clair)</td><td>environ 2,8:1</td><td>Insuffisant pour du texte</td></tr><tr><td>#bbbbbb (gris très clair)</td><td>environ 1,9:1</td><td>Illisible pour beaucoup</td></tr></tbody></table></div><p>Le tableau montre le piège : le gris « élégant » des maquettes, autour de #999, est en dessous du seuil. Il peut servir pour une bordure décorative, pas pour un paragraphe ni pour un placeholder. Le calcul exact fait intervenir une formule de luminance non linéaire ; en pratique, on ne le fait pas à la main, on le vérifie avec les outils de développement du navigateur, qui affichent le ratio dans le sélecteur de couleur, ou avec un vérificateur de contraste en ligne. Ce qu’il faut savoir, c’est le seuil, l’ordre de grandeur des gris, et où vérifier.</p><aside class=\"note retenir\"><div class=\"note-h\">À retenir</div><div class=\"note-b\"><p>Texte courant : ratio ≥ 4,5:1. Sur fond blanc, #767676 est à peu près le gris le plus clair acceptable ; #999 échoue.</p></div></aside><h2>Navigation au clavier et ordre de tabulation</h2><p>Tout ce qui se clique doit pouvoir s’atteindre au clavier, dans un ordre qui suit la logique de lecture. Cet ordre est celui du document HTML : c’est une raison de plus pour écrire une structure dans l’ordre visuel, plutôt que de repositionner des éléments en CSS dans tous les sens. Les liens, boutons et champs sont naturellement focalisables ; un <code>&lt;div&gt;</code> cliquable ne l’est pas, et c’est pourquoi on utilise de vrais <code>&lt;button&gt;</code> et de vrais <code>&lt;a&gt;</code> plutôt que des div déguisées.</p><p>L’audit clavier est simple : cliquez dans la barre d’adresse, puis appuyez sur Tab de façon répétée et regardez le focus progresser. Trois questions : le focus est-il toujours visible ? Suit-il un ordre sensé, sans sauter d’un bout à l’autre de la page ? Peut-on activer chaque élément avec Entrée ou Espace ? Si une réponse est non, il y a un défaut à corriger, souvent un <code>outline: none</code> oublié ou un élément interactif construit avec la mauvaise balise.</p><h2>Images, titres et structure du document</h2><p>Chaque image porteuse d’information a besoin d’un attribut <code>alt</code> qui décrit ce qu’elle montre, en une phrase courte : <code>alt=\"Schéma du modèle de boîte : contenu, padding, bordure, marge\"</code>. Une image purement décorative reçoit <code>alt=\"\"</code> (vide, mais présent) pour être ignorée par les lecteurs d’écran. Le pire cas est l’absence d’attribut : le lecteur d’écran peut alors annoncer le nom du fichier, ce qui n’aide personne.</p><p>Les titres forment le sommaire de la page : un seul <code>&lt;h1&gt;</code>, puis des <code>&lt;h2&gt;</code>, puis des <code>&lt;h3&gt;</code> à l’intérieur des sections, sans sauter de niveau pour des raisons de taille. Choisir un <code>&lt;h3&gt;</code> parce qu’on veut un texte plus petit casse la hiérarchie que les lecteurs d’écran utilisent pour naviguer ; la taille se règle en CSS, le niveau exprime la structure. Même logique pour les régions de la page : <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code> et <code>&lt;footer&gt;</code> permettent de sauter directement au contenu.</p><div class=\"cb\"><div class=\"cb-bar\"><span class=\"cb-lang\">HTML</span></div><pre class=\"cb-code\">&lt;h1&gt;Réviser le modèle de boîte&lt;/h1&gt;\n&lt;h2&gt;Padding et bordure&lt;/h2&gt;\n&lt;p&gt;…&lt;/p&gt;\n&lt;h2&gt;Marge et effondrement&lt;/h2&gt;\n&lt;p&gt;…&lt;/p&gt;\n&lt;img src=&quot;schema-boite.png&quot; alt=&quot;Schéma des quatre couches du modèle de boîte&quot;&gt;</pre></div><h2>Auditer une page générée</h2><p>Les outils de génération produisent des pages qui <em>ont l’air</em> finies, mais dont le code mérite un audit avant d’être livré. L’expérience montre que les mêmes défauts reviennent : champs sans label avec seulement un placeholder, bouton submit hors du formulaire ou en <code>type=\"button\"</code>, gris trop clair, focus supprimé, titres choisis pour leur taille, images sans <code>alt</code>, valeurs en pixels là où le module demande des <code>rem</code>. Aucun de ces défauts ne se voit forcément sur une capture d’écran ; tous se voient dans le code ou au clavier.</p><p>L’audit se fait donc en trois passes. Première passe, le code source : structure sémantique, labels associés, types de champs, hiérarchie des titres, attributs <code>alt</code>. Deuxième passe, le clavier : Tab de haut en bas, focus visible, ordre logique, envoi du formulaire possible. Troisième passe, les mesures : contraste des textes, rendu à 400px de large sans défilement horizontal, zones tactiles suffisantes. Les outils de développement aident à chaque étape : inspecteur pour le code et les styles calculés, sélecteur de couleur pour le contraste, mode responsive pour la largeur.</p><aside class=\"note attention\"><div class=\"note-h\">Piège fréquent</div><div class=\"note-b\"><p>« Ça rend bien » ne prouve rien. Une page générée se juge au code, au clavier et aux ratios, pas à la capture d’écran.</p></div></aside><h2>Checklist d’accessibilité du module</h2><div class=\"tbl-wrap\"><table class=\"tbl\"><thead><tr><th>Point de contrôle</th><th>Critère</th></tr></thead><tbody><tr><td>Étiquettes</td><td>Chaque champ a un <code>&lt;label&gt;</code> associé (<code>for</code>/<code>id</code> ou label englobant)</td></tr><tr><td>Contraste</td><td>Texte courant ≥ 4,5:1, vérifié et pas deviné</td></tr><tr><td>Focus</td><td>Visible au clavier, jamais supprimé sans remplacement</td></tr><tr><td>Clavier</td><td>Tout est atteignable et activable au clavier, ordre logique</td></tr><tr><td>Images</td><td><code>alt</code> descriptif, ou <code>alt=\"\"</code> si décorative</td></tr><tr><td>Titres</td><td>Un <code>h1</code>, niveaux sans saut, tailles réglées en CSS</td></tr><tr><td>Formulaire</td><td>Submit dans le form, types adaptés, <code>required</code> là où il faut</td></tr><tr><td>Zones tactiles</td><td>Cibles d’environ 44px, libellés cliquables</td></tr><tr><td>Responsive</td><td>Lisible à 400px, sans défilement horizontal</td></tr></tbody></table></div><p>Cette checklist tient sur un écran et couvre l’essentiel des critères du module. L’utiliser systématiquement, sur vos pages comme sur des pages générées, transforme l’accessibilité en habitude plutôt qu’en corvée de fin de projet.</p>",
      "exos": [
        "l4q1",
        "l4q2",
        "l4q3",
        "l4a1"
      ]
    }
  ],
  "exercices": {
    "l1q1": {
      "type": "qcm",
      "q": "Un champ est rempli mais sa valeur n’arrive jamais au serveur. Quelle cause est la plus probable ?",
      "choix": [
        "Il manque l’attribut name sur le champ",
        "Le label n’a pas d’attribut for",
        "Le champ n’a pas de placeholder",
        "Le bouton est en type submit"
      ],
      "bonne": 0,
      "indice": "Pensez au rôle respectif de id et de name.",
      "expl": "La valeur envoyée est associée au name du champ. Sans name, le champ n’est pas transmis, même rempli. Le id sert au document (label, CSS), pas à l’envoi."
    },
    "l1q2": {
      "type": "qcm",
      "q": "On veut qu’un seul choix parmi trois formats soit possible. Quelle construction est correcte ?",
      "choix": [
        "Trois checkbox avec le même name",
        "Trois radio avec trois name différents",
        "Trois radio avec le même name et des value différentes",
        "Trois boutons type button"
      ],
      "bonne": 2,
      "indice": "Qu’est-ce qui relie les options d’un même groupe ?",
      "expl": "Les radio d’un groupe partagent le même name : c’est ce partage qui garantit un seul choix. Les value distinguent l’option envoyée."
    },
    "l1q3": {
      "type": "qcm",
      "q": "Pourquoi un placeholder ne remplace-t-il pas un label ?",
      "choix": [
        "Parce qu’il ne peut contenir que des chiffres",
        "Parce qu’il disparaît à la saisie et n’est pas annoncé comme libellé",
        "Parce qu’il empêche la validation du champ",
        "Parce qu’il ne fonctionne que sur les textarea"
      ],
      "bonne": 1,
      "indice": "Que se passe-t-il dès qu’on commence à taper ?",
      "expl": "Le placeholder disparaît à la saisie, est souvent peu contrasté et n’est pas traité comme une étiquette par les lecteurs d’écran. Il peut donner un exemple, pas nommer le champ."
    },
    "l1a1": {
      "type": "defaut",
      "titre": "L’étiquette qui ne clique pas",
      "consigne": "Symptôme : cliquer sur le texte « Adresse électronique » ne place pas le curseur dans le champ, alors que le champ fonctionne quand on clique directement dedans. Corrigez le défaut (une ligne suffit).",
      "html": "<form action=\"#\" method=\"post\">\n  <label for=\"courriel\">Adresse électronique</label>\n  <input id=\"email\" name=\"courriel\" type=\"email\" required>\n  <button type=\"submit\">Envoyer</button>\n</form>",
      "css": "body{font-family:system-ui,sans-serif;padding:1rem}label{display:block;margin-bottom:.375rem}input{padding:.5rem;font:inherit}button{padding:.5rem 1rem;font:inherit;margin-left:.5rem}",
      "hauteur": 240,
      "verifs": [
        {
          "sel": "form",
          "msg": "Le formulaire est présent"
        },
        {
          "html": "<label[^>]+for=\"([^\"]+)\"[\\s\\S]*<input[^>]+id=\"\\1\"",
          "msg": "Le for du label correspond exactement au id du champ"
        },
        {
          "sel": "input[type=\"email\"]",
          "msg": "Le champ reste un champ email"
        },
        {
          "sel": "form button[type=\"submit\"]",
          "msg": "Le bouton d’envoi est dans le formulaire"
        }
      ],
      "indice": "Comparez caractère par caractère les deux attributs qui doivent se répondre entre le label et le champ.",
      "solution": {
        "html": "<form action=\"#\" method=\"post\">\n  <label for=\"courriel\">Adresse électronique</label>\n  <input id=\"courriel\" name=\"courriel\" type=\"email\" required>\n  <button type=\"submit\">Envoyer</button>\n</form>",
        "css": "body{font-family:system-ui,sans-serif;padding:1rem}label{display:block;margin-bottom:.375rem}input{padding:.5rem;font:inherit}button{padding:.5rem 1rem;font:inherit;margin-left:.5rem}"
      },
      "expl": "Le label pointait vers for=\"courriel\" alors que le champ portait id=\"email\" : le lien n’existait pas. En alignant le id sur le for (ou l’inverse), le clic sur l’étiquette active le champ et le lecteur d’écran annonce le libellé."
    },
    "l2q1": {
      "type": "qcm",
      "q": "Un champ <input type=\"email\"> laissé vide passe la validation. Que faut-il ajouter pour exiger une adresse ?",
      "choix": [
        "pattern=\".+@.+\"",
        "required",
        "minlength=\"3\"",
        "name=\"email\""
      ],
      "bonne": 1,
      "indice": "Le type vérifie le format… de quoi, exactement ?",
      "expl": "type=email vérifie le format d’une valeur présente ; un champ vide reste valide. required rend le champ obligatoire, et la combinaison des deux exige une adresse au bon format."
    },
    "l2q2": {
      "type": "qcm",
      "q": "Que signifie pattern=\"[A-Za-z]{2}[0-9]{2}\" ?",
      "choix": [
        "Deux lettres suivies de deux chiffres, et rien d’autre",
        "Au moins deux lettres et deux chiffres dans n’importe quel ordre",
        "Deux lettres ou deux chiffres",
        "Exactement quatre caractères quelconques"
      ],
      "bonne": 0,
      "indice": "Lisez le motif de gauche à droite, brique par brique.",
      "expl": "[A-Za-z]{2} exige exactement deux lettres, puis [0-9]{2} exactement deux chiffres. Le motif doit correspondre à la valeur entière."
    },
    "l2q3": {
      "type": "qcm",
      "q": "Pourquoi la validation native ne suffit-elle pas côté sécurité ?",
      "choix": [
        "Parce qu’elle ne fonctionne que sur mobile",
        "Parce qu’elle peut être contournée et que le serveur doit revérifier les données reçues",
        "Parce qu’elle est trop lente",
        "Parce qu’elle exige JavaScript"
      ],
      "bonne": 1,
      "indice": "Qui contrôle le navigateur de l’expéditeur ?",
      "expl": "Le HTML peut être modifié dans les outils de développement et rien n’oblige à passer par la page. Le serveur doit donc revérifier toutes les données ; la validation native est un confort pour l’utilisateur."
    },
    "l2a1": {
      "type": "defaut",
      "titre": "N’importe quoi passe",
      "consigne": "Symptôme : on peut envoyer le formulaire avec « abc » comme adresse électronique, sans aucun message d’erreur, alors que le champ est obligatoire. Corrigez le défaut (une ligne suffit).",
      "html": "<form action=\"#\" method=\"post\">\n  <label for=\"courriel\">Adresse électronique</label>\n  <input id=\"courriel\" name=\"courriel\" type=\"text\" required>\n  <button type=\"submit\">S’inscrire</button>\n</form>",
      "css": "body{font-family:system-ui,sans-serif;padding:1rem}label{display:block;margin-bottom:.375rem}input{padding:.5rem;font:inherit}button{padding:.5rem 1rem;font:inherit;margin-left:.5rem}",
      "hauteur": 240,
      "verifs": [
        {
          "sel": "input[type=\"email\"][required]",
          "msg": "Le champ est un champ email obligatoire"
        },
        {
          "html": "<label[^>]+for=\"([^\"]+)\"[\\s\\S]*<input[^>]+id=\"\\1\"",
          "msg": "Le label reste associé au champ"
        },
        {
          "sel": "form button[type=\"submit\"]",
          "msg": "Le bouton d’envoi déclenche la validation"
        },
        {
          "html": "type=\"email\"",
          "msg": "Le champ déclare le type email"
        }
      ],
      "indice": "required est bien là. Qu’est-ce qui dit au navigateur quel format attendre ?",
      "solution": {
        "html": "<form action=\"#\" method=\"post\">\n  <label for=\"courriel\">Adresse électronique</label>\n  <input id=\"courriel\" name=\"courriel\" type=\"email\" required>\n  <button type=\"submit\">S’inscrire</button>\n</form>",
        "css": "body{font-family:system-ui,sans-serif;padding:1rem}label{display:block;margin-bottom:.375rem}input{padding:.5rem;font:inherit}button{padding:.5rem 1rem;font:inherit;margin-left:.5rem}"
      },
      "expl": "Le champ était en type=\"text\" : required empêchait seulement le vide, aucun format n’était vérifié. Avec type=\"email\", le navigateur contrôle le format de l’adresse avant l’envoi."
    },
    "l3q1": {
      "type": "qcm",
      "q": "La police définie sur body ne s’applique pas aux champs. Pourquoi, et quelle est la correction ?",
      "choix": [
        "Les champs n’héritent pas de la police par défaut ; ajouter font: inherit sur input, textarea, select, button",
        "Il faut répéter la police sur chaque label",
        "Les champs utilisent toujours une police monospace",
        "Il faut ajouter une classe à chaque champ"
      ],
      "bonne": 0,
      "indice": "C’est un comportement par défaut du navigateur, pas une erreur de sélecteur.",
      "expl": "Les éléments de formulaire reçoivent les styles du navigateur et n’héritent pas de la police du parent. La règle font: inherit sur les contrôles corrige le problème en une fois."
    },
    "l3q2": {
      "type": "qcm",
      "q": "Un champ en width: 100% déborde légèrement de son conteneur. Quelle propriété règle le problème ?",
      "choix": [
        "overflow: hidden sur le champ",
        "box-sizing: border-box",
        "margin: 0 sur le formulaire",
        "position: relative sur le label"
      ],
      "bonne": 1,
      "indice": "Que contient la largeur de 100% par défaut ?",
      "expl": "Par défaut, width ne couvre que le contenu : padding et bordure s’ajoutent et font déborder. border-box inclut padding et bordure dans la largeur déclarée."
    },
    "l3q3": {
      "type": "qcm",
      "q": "Quelle pratique rend un formulaire inutilisable au clavier ?",
      "choix": [
        "Un gap de 1rem entre les champs",
        "Supprimer le contour de focus avec outline: none sans le remplacer",
        "Mettre les labels au-dessus des champs",
        "Utiliser accent-color sur les cases"
      ],
      "bonne": 1,
      "indice": "Comment sait-on où se trouve le focus quand on tabule ?",
      "expl": "Le contour de focus est le seul repère de position au clavier. Le supprimer sans remplacement rend la navigation aveugle ; on peut le redessiner, pas l’effacer."
    },
    "l3a1": {
      "type": "atelier",
      "titre": "Styliser le formulaire de contact",
      "consigne": "Le HTML est correct, le CSS est à écrire. Objectifs : formulaire en flex colonne avec un gap de 1rem ; champs qui héritent de la police (font: inherit) ; padding de 0.75rem vertical et 1rem horizontal sur le champ email ; contour de focus visible avec :focus ou :focus-visible.",
      "html": "<form action=\"#\" method=\"post\">\n  <label for=\"nom\">Nom</label>\n  <input id=\"nom\" name=\"nom\" type=\"text\" required>\n  <label for=\"courriel\">Adresse électronique</label>\n  <input id=\"courriel\" name=\"courriel\" type=\"email\" required>\n  <button type=\"submit\">Envoyer</button>\n</form>",
      "css": "body{font-family:system-ui,sans-serif;padding:1rem}\n/* À compléter */",
      "hauteur": 320,
      "verifs": [
        {
          "sel": "form",
          "style": {
            "display": "flex",
            "flex-direction": "column",
            "row-gap": "16px"
          },
          "msg": "Le formulaire est en flex colonne avec un gap de 1rem"
        },
        {
          "css": "font:\\s*inherit",
          "msg": "Les champs héritent de la police (font: inherit)"
        },
        {
          "sel": "input[type=\"email\"]",
          "style": {
            "padding-top": "12px",
            "padding-left": "16px"
          },
          "msg": "Le champ email a un padding de 0.75rem / 1rem"
        },
        {
          "css": ":focus",
          "msg": "Un style de focus est défini"
        }
      ],
      "indice": "Quatre règles suffisent : le conteneur flex, l’héritage de police, le padding des champs, le focus.",
      "solution": {
        "html": "<form action=\"#\" method=\"post\">\n  <label for=\"nom\">Nom</label>\n  <input id=\"nom\" name=\"nom\" type=\"text\" required>\n  <label for=\"courriel\">Adresse électronique</label>\n  <input id=\"courriel\" name=\"courriel\" type=\"email\" required>\n  <button type=\"submit\">Envoyer</button>\n</form>",
        "css": "body{font-family:system-ui,sans-serif;padding:1rem}\nform{display:flex;flex-direction:column;gap:1rem;max-width:28rem}\ninput,button{font:inherit}\ninput{box-sizing:border-box;width:100%;padding:0.75rem 1rem;border:2px solid #6b7280;border-radius:0.5rem}\ninput:focus-visible,button:focus-visible{outline:3px solid #1d4ed8;outline-offset:2px}\nbutton{padding:0.75rem 1rem;background:#1d4ed8;color:#fff;border:none;border-radius:0.5rem;cursor:pointer}"
      },
      "expl": "Flex colonne et gap donnent un rythme régulier, font: inherit harmonise la typographie, le padding crée des zones tactiles confortables et le contour de focus garde le formulaire utilisable au clavier."
    },
    "l4q1": {
      "type": "qcm",
      "q": "Un paragraphe en #999999 sur fond blanc : quel est le problème ?",
      "choix": [
        "Aucun, le gris clair est reposant",
        "Le ratio d’environ 2,8:1 est inférieur au seuil de 4,5:1 pour le texte courant",
        "Le texte devient impossible à sélectionner",
        "Le navigateur refuse cette couleur"
      ],
      "bonne": 1,
      "indice": "Comparez au seuil à retenir et au gris limite sur fond blanc.",
      "expl": "#999 sur blanc donne environ 2,8:1, bien sous les 4,5:1 exigés pour le texte courant. Sur fond blanc, #767676 est à peu près le gris le plus clair acceptable."
    },
    "l4q2": {
      "type": "qcm",
      "q": "Une page contient un h1, puis directement des h3 parce que leur taille convient. Quel est le défaut ?",
      "choix": [
        "Aucun, les tailles sont harmonieuses",
        "La hiérarchie des titres est rompue ; la taille se règle en CSS, le niveau exprime la structure",
        "Les h3 ne peuvent pas suivre un h1 en HTML",
        "Il faut remplacer les h3 par des div"
      ],
      "bonne": 1,
      "indice": "À quoi servent les niveaux de titres pour un lecteur d’écran ?",
      "expl": "Les niveaux forment le sommaire navigable de la page. Sauter un niveau casse cette hiérarchie ; on garde h2 puis h3 et on ajuste les tailles en CSS."
    },
    "l4q3": {
      "type": "qcm",
      "q": "Quelle image doit recevoir alt=\"\" (vide mais présent) ?",
      "choix": [
        "Une image qui contient un schéma important",
        "Une image purement décorative",
        "Une image trop grande",
        "Une image sans légende"
      ],
      "bonne": 1,
      "indice": "Que doit annoncer le lecteur d’écran pour une décoration ?",
      "expl": "Une image décorative reçoit un alt vide pour être ignorée par les lecteurs d’écran. Une image porteuse d’information reçoit une description ; l’absence d’attribut est le pire cas."
    },
    "l4a1": {
      "type": "atelier",
      "titre": "Audit express : trois corrections",
      "consigne": "Cette page cumule trois défauts d’accessibilité. Corrigez-les : rétablissez la hiérarchie des titres (le titre de section doit être un h2), donnez un texte alternatif descriptif à l’image, et passez le texte du paragraphe en #1a1a1a pour un contraste suffisant.",
      "html": "<main>\n  <h1>Le modèle de boîte</h1>\n  <h3>Padding et bordure</h3>\n  <img src=\"schema.png\">\n  <p class=\"texte\">Le padding est l’espace entre le contenu et la bordure.</p>\n</main>",
      "css": "body{font-family:system-ui,sans-serif;padding:1rem}.texte{color:#999999}",
      "hauteur": 280,
      "verifs": [
        {
          "sel": "main h2",
          "msg": "Le titre de section est un h2"
        },
        {
          "sel": "h3",
          "absent": true,
          "msg": "Il ne reste pas de h3 orphelin"
        },
        {
          "sel": "img",
          "attr": "alt",
          "msg": "L’image a un texte alternatif non vide"
        },
        {
          "sel": ".texte",
          "style": {
            "color": "rgb(26, 26, 26)"
          },
          "msg": "Le texte est en #1a1a1a, contraste largement suffisant"
        }
      ],
      "indice": "Un défaut dans la hiérarchie, un sur l’image, un dans la couleur du texte.",
      "solution": {
        "html": "<main>\n  <h1>Le modèle de boîte</h1>\n  <h2>Padding et bordure</h2>\n  <img src=\"schema.png\" alt=\"Schéma des couches du modèle de boîte : contenu, padding, bordure, marge\">\n  <p class=\"texte\">Le padding est l’espace entre le contenu et la bordure.</p>\n</main>",
        "css": "body{font-family:system-ui,sans-serif;padding:1rem}.texte{color:#1a1a1a}"
      },
      "expl": "Hiérarchie rétablie (h1 puis h2), image décrite par son alt, et texte passé de #999 (environ 2,8:1) à #1a1a1a (environ 17:1) : les trois passes de l’audit sont couvertes."
    }
  }
};
