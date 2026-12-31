/* Contenu du cours — systèmes linéaires (TD 1 à 3 de R1.07). Écrit avec les outils de maths/lib.js (formules $…$, boîtes bDef/bThm/…, ls, quick, demo, Q, C, X). */
COURS.systemes = {
id: 'systemes', nom: 'Systèmes linéaires', page: 'systemes.html', partie: 'Sous-chapitre 2.1', titre: 'Systèmes linéaires et pivot de Gauss',
hero: 'Résoudre n’importe quel système : droites, plans, pivot de Gauss et paramètres',
lead: 'Quatre chapitres pour passer de la résolution d’un petit système 2 × 2 à une méthode qui marche toujours : le pivot de Gauss, puis la discussion d’un système selon un paramètre. Chaque notion est reliée à sa géométrie : droites, plans, intersections.',
outils: ['gauss', 'prod'],
pieges: [
  ['Fractions prématurées', 'Isoler une inconnue dont le coefficient n’est pas ±1 fait apparaître des fractions tout de suite. Préfère une combinaison de lignes, ou permute pour avoir un pivot égal à 1.'],
  ['Le signe oublié', 'Dans $L_2 ← L_2 - 2L_1$, le « − » s’applique à <b>toute</b> la ligne, second membre compris.'],
  ['Diviser par une expression en m', 'On ne divise jamais par $4 - m^2$ sans avoir traité à part $m = 2$ et $m = -2$.']
],
chapitres: [
{
id: 's1', court: 'Droites, substitution, combinaisons', titre: 'Systèmes 2 × 2 : droites, substitution et combinaisons', duree: '1 h',
resume: 'Une équation à deux inconnues est une droite ; résoudre un système, c’est trouver leur intersection. Deux méthodes de calcul : substitution et combinaison linéaire.',
intro: 'Dans un jeu vidéo, deux faisceaux se croisent-ils ? Dans un tableur, quelles quantités vérifient deux contraintes à la fois ? Un <b>système linéaire</b> répond à ces questions. Avant la méthode générale (le pivot de Gauss), on comprend le cas le plus simple : <b>deux équations, deux inconnues</b>, avec l’image géométrique de deux droites.',
objectifs: [
  'reconnaître l’<b>équation d’une droite</b> $ax + by = e$ et traduire « intersection de deux droites » en système ;',
  'distinguer les <b>trois situations</b> : une solution, aucune, une infinité ;',
  'résoudre par <b>substitution</b> et par <b>combinaisons linéaires</b>, et choisir la plus adaptée ;',
  'éviter le piège des <b>fractions prématurées</b> et <b>vérifier</b> sa solution.'
],
prerequis: ['Résoudre une équation du premier degré.', 'Développer avec des parenthèses et des signes −.'],
sections: [
{ t: 'Une équation, une droite', h: `
${bDef('Équation cartésienne d’une droite', `<p>Dans le plan muni d’un repère $(Oxy)$, l’ensemble des points $(x, y)$ qui vérifient $$ax + by = e$$ où $a, b, e ∈ ℝ$ avec $(a, b) ≠ (0, 0)$, est une <b>droite</b>.</p>`)}
<p>Un point $(x_0, y_0)$ est sur la droite <b>si et seulement si</b> ses coordonnées vérifient l’équation. Pour trouver l’intersection de deux droites $D_1 : ax + by = e$ et $D_2 : cx + dy = f$, on cherche les points qui sont sur les deux : ce sont les solutions du <b>système linéaire</b>
${ls([['ax', '+ by', '= e'], ['cx', '+ dy', '= f']], ['(L_1)', '(L_2)'])}</p>
${bInfo('Pourquoi « linéaire » ?', '<p>Parce que chaque inconnue apparaît seule, à la puissance 1, multipliée par un nombre : pas de $xy$, pas de $x^2$, pas de $sqrt{x}$. Ces systèmes ont toujours la même structure de solutions, et c’est ce qui rend la méthode de Gauss possible.</p>')}
${demo('droites', { drA: '1', drB: '-2', drE: '3', drC: '2', drD: '-1', drF: '3' }, 'Explore : change les coefficients, observe l’intersection des deux droites')}` },

{ t: 'Trois situations, et seulement trois', h: `
${bProp('Configurations de deux droites', `<p>Deux droites du plan sont dans <b>une et une seule</b> de ces situations :</p><ol>
<li><b>sécantes</b> en un unique point : le système a une <b>solution unique</b> ;</li>
<li><b>strictement parallèles</b> : aucun point commun, $S = ∅$ ;</li>
<li><b>confondues</b> : tous leurs points sont communs, il y a une <b>infinité</b> de solutions (elles forment une droite).</li></ol>`)}
${tt(['Système', 'Géométrie', 'Ensemble des solutions'], [
  ['$x + y = 3$ et $x - y = 1$', 'sécantes', '$S = \\{(2, 1)\\}$'],
  ['$x + y = 3$ et $2x + 2y = 10$', 'parallèles', '$S = ∅$'],
  ['$x + y = 3$ et $2x + 2y = 6$', 'confondues', 'tous les $(x, 3 - x)$']], { plain: true, raw: true })}
${bMeth('Reconnaître la situation sans tout résoudre', `<p>Compare les <b>directions</b> : les droites $ax + by = e$ et $cx + dy = f$ ont la même direction exactement quand $ad - bc = 0$ (coefficients proportionnels).</p><ul>
<li>$ad - bc ≠ 0$ : sécantes, solution unique ;</li>
<li>$ad - bc = 0$ : parallèles ou confondues. On regarde les seconds membres : proportionnels aussi ⇒ confondues, sinon parallèles.</li></ul>
<p>Le nombre $ad - bc$ reviendra : c’est le <b>déterminant</b> qui décide si une matrice $2 × 2$ est inversible (chapitre 9).</p>`)}
${quick('Les droites $2x + y = 3$ et $4x + 2y = 7$ sont… (écris : secantes, paralleles ou confondues)', 'paralleles|parallèles|strictement paralleles', '$ad - bc = 2 × 2 - 1 × 4 = 0$ : même direction. Et $7 ≠ 2 × 3$ : pas confondues, donc strictement parallèles.', 'Calcule $ad - bc$ d’abord.')}` },

{ t: 'Méthode 1 : la substitution', h: `
${bMeth('Résolution par substitution', `${steps(['<b>Isole</b> une inconnue dans une équation (de préférence une dont le coefficient vaut 1 ou −1).', '<b>Remplace</b> cette inconnue dans l’autre équation : il ne reste qu’une inconnue.', '<b>Résous</b> cette équation, puis <b>remonte</b> pour trouver la seconde inconnue.', '<b>Vérifie</b> dans les deux équations de départ.'])}`)}
${bEx('Un système où un coefficient vaut 1', `<p>${'$'}x - 2y = 3${'$'} et ${'$'}2x - y = 3${'$'}. De la première : $x = 3 + 2y$. On substitue : $2(3 + 2y) - y = 3 ⇔ 6 + 3y = 3 ⇔ y = -1$. Puis $x = 3 + 2 × (-1) = 1$. Solution : $S = \\{(1, -1)\\}$.</p><p>Vérification : $1 - 2(-1) = 3$ ✓ et $2 × 1 - (-1) = 3$ ✓.</p>`)}
${bEx('Quand les fractions surgissent', `<p>${'$'}3x + 2y = 1${'$'} et ${'$'}2x - 7y = -2${'$'}. Aucun coefficient ne vaut ±1. Si on isole $y = frac{1}{2} - frac{3}{2}x$, on doit substituer dans $2x - 7(frac{1}{2} - frac{3}{2}x) = -2$ :</p>
$$2x - frac{7}{2} + frac{21}{2}x = -2 ⇔ frac{25}{2}x = frac{3}{2} ⇔ x = frac{3}{25}$$
<p>puis $y = frac{1}{2} - frac{3}{2} × frac{3}{25} = frac{8}{25}$. Ça marche, mais chaque étape est un risque d’erreur de signe ou de dénominateur.</p>`)}
${bTrap('Le piège des fractions prématurées', '<p>Isoler $y$ quand son coefficient n’est ni 1 ni −1 introduit tout de suite des dénominateurs, et développer $-7(frac{1}{2} - frac{3}{2}x)$ est une source classique d’erreurs de signe. <b>Bonne pratique</b> : si aucun coefficient ne vaut ±1, passe par les combinaisons linéaires, qui repoussent les fractions à la toute dernière étape.</p>')}
${quick('Résous $x + 2y = 5$ et $3x - y = 1$ : quelle est la valeur de $y$ ?', '2', 'De la première, $x = 5 - 2y$. Alors $3(5 - 2y) - y = 1 ⇔ 15 - 7y = 1 ⇔ y = 2$ (et $x = 1$).', 'Isole $x$ dans la première équation : son coefficient vaut 1.')}` },

{ t: 'Méthode 2 : les combinaisons linéaires', h: `
${bMeth('Résolution par combinaisons linéaires', `<p>On multiplie chaque équation par un nombre bien choisi, puis on <b>additionne ou soustrait membre à membre</b> pour <b>éliminer</b> une inconnue.</p>${steps(['Choisis l’inconnue à éliminer et multiplie $L_1$ et $L_2$ pour que ses coefficients soient égaux (ou opposés).', 'Soustrais (ou additionne) les deux lignes : il reste une équation à une inconnue.', 'Résous-la, puis remplace dans une équation de départ (ou élimine l’autre inconnue de la même façon).'])}`)}
${bEx('Le système de tout à l’heure, sans fraction avant la fin', `<p>${'$'}L_1 : 3x + 2y = 1${'$'} et ${'$'}L_2 : 2x - 7y = -2${'$'}. On élimine $x$ : $L_1' ← 2L_1$ et $L_2' ← 3L_2$ donnent $6x + 4y = 2$ et $6x - 21y = -6$. Alors $L_1' - L_2'$ :</p>
$$25y = 8 ⇔ y = frac{8}{25} ;; les x ont disparu$$
<p>Puis $3x = 1 - 2 × frac{8}{25} = frac{9}{25}$, donc $x = frac{3}{25}$. Même résultat, avec un seul quotient, tout à la fin.</p>`)}
${bRem('Substitution ou combinaison ?', '<p>Un coefficient égal à ±1 : la <b>substitution</b> est rapide. Des coefficients « laids » : la <b>combinaison</b> évite les fractions. Dans les deux cas le résultat est le même ; et la combinaison est exactement ce que fera le pivot de Gauss, en grand.</p>')}
${quick('Avec $2x + 3y = 7$ et $3x - 7y = -1$, quel est $y$ ? (combine $3L_1 - 2L_2$)', '1', '$3L_1 - 2L_2$ : $(9y + 14y) = 21 + 2$, soit $23y = 23$, donc $y = 1$ (puis $x = 2$).', 'Pour éliminer $x$ : $3L_1$ donne $6x$ ; $2L_2$ donne aussi $6x$.')}` }
],
retenir: [
  '$ax + by = e$ est l’équation d’une <b>droite</b> ; résoudre un système $2 × 2$, c’est <b>intersecter deux droites</b>.',
  'Trois cas, pas un de plus : <b>une solution</b> (sécantes), <b>aucune</b> (parallèles), <b>une infinité</b> (confondues).',
  '$ad - bc ≠ 0$ ⇔ solution unique pour $ax + by = e$ et $cx + dy = f$.',
  '<b>Substitution</b> : isoler une inconnue (coefficient ±1), remplacer, remonter.',
  '<b>Combinaison</b> : multiplier les lignes puis soustraire pour éliminer ; elle repousse les fractions à la fin.',
  'Toujours <b>vérifier</b> la solution dans les équations de départ.'
],
quiz: [
  Q('Un système de deux équations linéaires à deux inconnues peut avoir…', ['0, 1 ou une infinité de solutions', 'exactement 2 solutions', '1 ou 2 solutions', 'toujours une solution'], 'Deux droites sont sécantes (1 point), strictement parallèles (0) ou confondues (une infinité). Jamais 2 points exactement.'),
  Q('Deux droites strictement parallèles correspondent à…', ['un système sans solution', 'une solution unique', 'une infinité de solutions', 'une solution double'], 'Elles n’ont aucun point commun : S = ∅.'),
  Q('Deux droites confondues correspondent à…', ['une infinité de solutions', 'une solution unique', 'aucune solution', 'deux solutions'], 'Tous les points de la droite sont communs : une infinité de solutions, qui forment une droite.'),
  Q('Le système x + y = 3 ; 2x + 2y = 6 a pour ensemble de solutions…', ['une droite entière (infinité)', 'le seul point (3, 0)', 'l’ensemble vide', 'le point (1, 2)'], 'La seconde équation est 2 × la première : même droite, donc une infinité de solutions.'),
  Q('Pour 3x + 2y = 1 et 2x − 7y = −2, la meilleure méthode est…', ['les combinaisons linéaires (pas de coefficient ±1)', 'la substitution en isolant y tout de suite', 'deviner les valeurs', 'multiplier les deux équations entre elles'], 'Aucun coefficient ne vaut ±1 : la combinaison évite les fractions prématurées.'),
  Q('La solution de x − 2y = 3 ; 2x − y = 3 est…', ['(1, −1)', '(−1, 1)', '(3, 0)', '(1, 1)'], 'x = 3 + 2y ; 2(3 + 2y) − y = 3 donne y = −1 puis x = 1.'),
  Q('Dans L₂ ← L₂ − 2L₁, le signe « − » s’applique…', ['à toute la ligne, second membre compris', 'seulement aux inconnues', 'seulement au second membre', 'à la première inconnue'], 'Une erreur classique est d’oublier le second membre : tout membre de L₁ est multiplié par 2 puis soustrait.'),
  Q('Les droites 2x + y = 3 et 4x + 2y = 7 sont…', ['strictement parallèles', 'sécantes', 'confondues', 'perpendiculaires'], 'ad − bc = 4 − 4 = 0, mais 7 ≠ 2 × 3 : parallèles non confondues.')
],
cartes: [
  C('Équation cartésienne d’une droite', 'ax + by = e, avec (a, b) ≠ (0, 0).'),
  C('Trois configurations de deux droites du plan', 'Sécantes (1 solution), strictement parallèles (aucune), confondues (infinité).'),
  C('Critère pour deux droites ax+by=e et cx+dy=f', 'Sécantes si ad − bc ≠ 0 ; sinon parallèles ou confondues.'),
  C('Méthode par substitution', 'Isoler une inconnue (coefficient ±1), la remplacer dans l’autre équation, résoudre, remonter.'),
  C('Méthode par combinaisons linéaires', 'Multiplier les lignes pour égaliser un coefficient, soustraire pour éliminer une inconnue.'),
  C('Piège des fractions prématurées', 'Isoler une inconnue de coefficient ≠ ±1 crée des dénominateurs : préférer les combinaisons.')
],
exos: [
  X('Exercice 1', { id: 's1-1', niv: 1, src: 'TD 1 · ex. 1', q: `<p>Résoudre dans $ℝ^2$ par la <b>méthode de substitution</b> :</p>${ls([['x', '- 2y', '= 3'], ['2x', '- y', '= 3']])}`,
    indice: 'Dans la première équation, le coefficient de $x$ vaut 1 : isole $x$.',
    meth: 'Isoler → substituer → résoudre l’équation à une inconnue → remonter → vérifier.',
    s: `<p>De $x - 2y = 3$, on tire $x = 3 + 2y$. On remplace dans la seconde équation :</p>
$$2(3 + 2y) - y = 3 ⇔ 6 + 4y - y = 3 ⇔ 3y = -3 ⇔ y = -1$$
<p>Puis $x = 3 + 2 × (-1) = 1$.</p>
<p><b>Vérification</b> : $1 - 2 × (-1) = 3$ ✓ et $2 × 1 - (-1) = 3$ ✓. Les droites sont sécantes en un point : $S = \\{(1, -1)\\}$.</p>` }),
  X('Exercice 2', { id: 's1-2', niv: 1, src: 'TD 1 · ex. 2', q: `<p>Résoudre dans $ℝ^2$ par <b>combinaisons linéaires</b> :</p>${ls([['2x', '+ 3y', '= 7'], ['3x', '- 7y', '= -1']])}`,
    indice: 'Pour éliminer $x$, multiplie $L_1$ par 3 et $L_2$ par 2.',
    meth: 'Égalise les coefficients de $x$ (le PPCM de 2 et 3 est 6), soustrais, puis remonte.',
    s: `<p>On élimine $x$ : $L_1' ← 3L_1$ et $L_2' ← 2L_2$ donnent
${ls([['6x', '+ 9y', '= 21'], ['6x', '- 14y', '= -2']], ['(3L_1)', '(2L_2)'])}
En soustrayant, $L_1' - L_2'$ : $(9 + 14)y = 21 + 2$, soit $23y = 23$, donc $y = 1$.</p>
<p>Dans $L_1$ : $2x + 3 = 7$, donc $x = 2$.</p>
<p><b>Vérification</b> avec $L_2$ : $3 × 2 - 7 × 1 = -1$ ✓. $S = \\{(2, 1)\\}$.</p>` }),
  X('Exercice 3', { id: 's1-3', niv: 1, src: 'Entraînement', q: `<p>Pour chaque couple de droites, dire si elles sont sécantes, strictement parallèles ou confondues, puis donner l’ensemble des solutions.</p><ol type="a"><li>$2x + y = 3$ et $4x + 2y = 6$</li><li>$x - y = 1$ et $2x - 2y = 5$</li><li>$3x + y = 5$ et $x - y = 3$</li></ol>`,
    indice: 'Calcule $ad - bc$ pour chaque couple. Si c’est 0, compare les seconds membres.',
    meth: 'Critère $ad - bc$, puis résolution si le système est de Cramer (une solution).',
    s: `<ol type="a"><li>$ad - bc = 2 × 2 - 1 × 4 = 0$, et $4x + 2y = 6$ est exactement $2 × (2x + y = 3)$ : <b>confondues</b>. Solutions : tous les $(x, 3 - 2x)$ avec $x ∈ ℝ$.</li>
<li>$ad - bc = 1 × (-2) - (-1) × 2 = 0$. Mais $5 ≠ 2 × 1$ : <b>strictement parallèles</b>, $S = ∅$.</li>
<li>$ad - bc = 3 × (-1) - 1 × 1 = -4 ≠ 0$ : <b>sécantes</b>. En additionnant : $4x = 8$, donc $x = 2$, puis $y = x - 3 = -1$. $S = \\{(2, -1)\\}$.</li></ol>` }),
  X('Exercice 4', { id: 's1-4', niv: 2, src: 'Entraînement', q: `<p>Au cinéma, 3 places adultes et 2 places enfants coûtent 29 €. 2 places adultes et 3 places enfants coûtent 26 €. Quel est le prix d’une place adulte et d’une place enfant ?</p>`,
    indice: 'Pose $a$ = prix adulte et $e$ = prix enfant, et écris deux équations.',
    meth: 'Mise en équation, puis combinaison linéaire ($3L_1 - 2L_2$ élimine $e$ car $3 × 2 = 2 × 3$).',
    s: `<p>Avec $a$ le prix adulte et $e$ le prix enfant :
${ls([['3a', '+ 2e', '= 29'], ['2a', '+ 3e', '= 26']], ['(L_1)', '(L_2)'])}</p>
<p>On élimine $e$ : $3L_1 - 2L_2$ donne $(9 - 4)a = 87 - 52$, soit $5a = 35$, donc $a = 7$. Puis $2 × 7 + 3e = 26$ donne $e = 4$.</p>
<p><b>Vérification</b> : $3 × 7 + 2 × 4 = 29$ ✓. Une place adulte coûte <b>7 €</b>, une place enfant <b>4 €</b>.</p>` })
]
},

{
id: 's2', court: 'Plans, variables libres, échelonnés', titre: 'Plans dans l’espace, variables libres et systèmes échelonnés', duree: '1 h 15',
resume: 'Deux plans se coupent selon une droite : un système sous-déterminé a une variable libre. Les systèmes échelonnés se résolvent de bas en haut.',
intro: 'Avec trois inconnues, une équation $ax + by + cz = d$ décrit un <b>plan</b>. Deux équations ne suffisent plus à fixer un point : il reste de la liberté. Il faut alors apprendre à <b>décrire une infinité de solutions</b> avec un paramètre. Et comme on aimerait pouvoir résoudre « en un coup d’œil », on découvre les systèmes <b>échelonnés</b>, qu’on résout de bas en haut.',
objectifs: [
  'interpréter deux équations à trois inconnues comme l’<b>intersection de deux plans</b> ;',
  'choisir une <b>variable libre</b> et exprimer les autres en fonction de ce paramètre (droite paramétrique) ;',
  'reconnaître un <b>système échelonné</b> et le résoudre par <b>remontée</b> ;',
  'savoir pourquoi un système « sous-déterminé » n’a jamais de solution unique.'
],
prerequis: ['Chapitre 1 : droites, substitution, combinaisons.'],
sections: [
{ t: 'Plans et intersections', h: `
${bDef('Équation d’un plan', '<p>Dans l’espace $(Oxyz)$, l’équation $$ax + by + cz = d, (a, b, c) ≠ (0, 0, 0)$$ décrit un <b>plan</b>.</p>')}
<p>Résoudre un système de deux équations à trois inconnues, c’est chercher l’<b>intersection de deux plans</b> :</p>
${ls([['ax', '+ by', '+ cz', '= d'], ['a\'x', '+ b\'y', '+ c\'z', '= d\'']])}
${bProp('Intersection de deux plans', `<ul>
<li><b>Plans sécants</b> : l’intersection est une <b>droite</b>. Le système a une infinité de solutions, dépendant d’<b>un</b> paramètre (une variable libre).</li>
<li><b>Plans strictement parallèles</b> : aucune solution, $S = ∅$.</li>
<li><b>Plans confondus</b> : toutes les solutions du plan, soit <b>deux</b> variables libres.</li></ul>`)}
${bInfo('Pense aux trois murs d’un coin de pièce', '<p>Deux murs voisins se coupent selon une arête (une droite) : c’est le cas des plans sécants. Le sol et le plafond sont parallèles : aucun point commun. Une affiche collée sur le mur est « confondue » avec lui.</p>')}` },

{ t: 'Sous-déterminé : la variable libre', h: `
${bThm('Pas de solution unique avec moins d’équations que d’inconnues', '<p>Un système de <b>2 équations à 3 inconnues</b> ne peut jamais avoir une solution unique : s’il a une solution, il en a une infinité. On dit qu’il est <b>sous-déterminé</b>.</p>')}
${bMeth('Décrire une infinité de solutions', `${steps(['Échelonne le système (ici : une combinaison suffit).', 'Choisis comme <b>variable libre</b> une inconnue sans pivot (souvent $z = t$).', 'Exprime les autres inconnues <b>en fonction de $t$</b>.', 'Écris l’ensemble des solutions avec le paramètre, et interprète : c’est une <b>droite</b> de l’espace.'])}`)}
${bEx('Deux plans qui se coupent', `${ls([['x', '+ 2y', '+ z', '= 4'], ['x', '+ y', '- z', '= 3']], ['(L_1)', '(L_2)'])}
<p>$L_1 - L_2$ : $y + 2z = 1$, donc $y = 1 - 2z$. Puis $x = 3 - y + z = 3 - (1 - 2z) + z = 2 + 3z$. Avec $z = t$ :</p>
$$S = \\{(2 + 3t, 1 - 2t, t) | t ∈ ℝ\\}$$
<p>C’est la <b>droite</b> passant par $(2, 1, 0)$ de direction $(3, -2, 1)$.</p>
<p>Vérification pour $t = 1$ : $(5, -1, 1)$ : $5 - 2 + 1 = 4$ ✓ et $5 - 1 - 1 = 3$ ✓.</p>`)}
${bTrap('Ne cherche pas une valeur numérique pour z !', '<p>L’erreur classique est de vouloir à tout prix « trouver $z$ ». Il n’y a pas assez d’équations : $z$ est libre. Il faut <b>le garder comme paramètre</b> et exprimer $x$ et $y$ en fonction de $z$. Un résultat comme « $x = 2 + 3z$ » est une vraie réponse, pas un échec.</p>')}
${demo('gauss', { gsSys: 'x + 2y + z = 4\nx + y - z = 3' }, 'Le pivot de Gauss sur ce système : repère la colonne sans pivot (la variable libre)')}
${quick('Dans l’exemple, si $z = 0$, quelle est la valeur de $x$ ?', '2', '$x = 2 + 3z = 2 + 3 × 0 = 2$.', 'Utilise $x = 2 + 3z$.')}` },

{ t: 'Systèmes échelonnés', h: `
${bDef('Système échelonné', '<p>Un système est <b>échelonné</b> si le nombre de coefficients nuls qui précèdent la première inconnue non nulle de chaque ligne <b>augmente strictement</b> d’une ligne à la suivante.</p>')}
${bEx('Un système échelonné : la marche d’escalier', `${ls([['2x_1', '- x_2', '', '+ x_4', '= 4'], ['', 'x_2', '+ x_3', '- 2x_4', '= 3'], ['', '', '2x_3', '+ x_4', '= 4'], ['', '', '', 'x_4', '= -2']])}
<p>Les premiers termes non nuls décalent d’une colonne à chaque ligne : on voit un « escalier ».</p>`)}
${bMeth('Résolution par remontée', '<p>On résout <b>de bas en haut</b> : la dernière équation donne une inconnue, qu’on reporte dans la précédente, etc.</p>')}
${bEx('Remontée complète', `<p>Pour le système ci-dessus :</p><ol>
<li>$L_4$ : $x_4 = -2$.</li>
<li>$L_3$ : $2x_3 = 4 - x_4 = 6$, donc $x_3 = 3$.</li>
<li>$L_2$ : $x_2 = 3 - x_3 + 2x_4 = 3 - 3 - 4 = -4$.</li>
<li>$L_1$ : $2x_1 = 4 + x_2 - x_4 = 4 - 4 + 2 = 2$, donc $x_1 = 1$.</li></ol>
<p>$S = \\{(1, -4, 3, -2)\\}$ : solution unique.</p>`)}
${bRem('Et s’il y a moins de lignes que d’inconnues ?', '<p>Dans un système échelonné, une inconnue qui n’est <b>premier terme d’aucune ligne</b> est une <b>variable libre</b> : on l’appelle $t$ et on remonte en fonction de $t$. Le système $x_1 + x_2 + x_4 = 0$ ; $x_2 + x_3 = 0$ ; $x_3 + 2x_4 = 0$ a 4 inconnues et 3 équations : $x_4$ est libre.</p>')}
${quick('Dans le système échelonné $x + y = 3$ ; $y = 1$, que vaut $x$ ?', '2', 'La dernière ligne donne $y = 1$ ; puis $x = 3 - 1 = 2$.')}` }
],
retenir: [
  '$ax + by + cz = d$ est un <b>plan</b> ; deux plans <b>sécants</b> se coupent selon une <b>droite</b>.',
  '2 équations, 3 inconnues : jamais de solution unique ; <b>variable libre</b> = paramètre $t$.',
  'On garde la variable libre comme paramètre et on exprime les autres en fonction d’elle.',
  'Système <b>échelonné</b> : de plus en plus de zéros au début des lignes (escalier).',
  'Un échelonné se résout par <b>remontée</b>, de la dernière ligne à la première.'
],
quiz: [
  Q('L’intersection de deux plans sécants de l’espace est…', ['une droite', 'un point', 'un plan', 'l’ensemble vide'], 'Deux plans sécants se coupent selon une droite : le système a une variable libre.'),
  Q('Un système de 2 équations à 3 inconnues peut avoir…', ['aucune ou une infinité de solutions', 'exactement une solution', 'exactement 3 solutions', 'toujours une infinité'], 'Il est sous-déterminé : jamais de solution unique. Il peut être incompatible (plans parallèles) ou avoir une infinité de solutions.'),
  Q('Pour x + 2y + z = 4 ; x + y − z = 3, avec z = t, on trouve…', ['x = 2 + 3t ; y = 1 − 2t', 'x = 2 − 3t ; y = 1 + 2t', 'x = 4 ; y = 3', 'x = t ; y = 2t'], 'L₁ − L₂ : y + 2z = 1, y = 1 − 2t ; x = 3 − y + z = 2 + 3t.'),
  Q('Deux plans strictement parallèles ont…', ['aucun point commun', 'une droite commune', 'un point commun', 'tous leurs points communs'], 'Aucune solution : S = ∅.'),
  Q('Un système échelonné se résout…', ['de bas en haut (remontée)', 'de haut en bas uniquement', 'seulement avec des fractions', 'en multipliant toutes les lignes'], 'La dernière ligne ne contient qu’une ou deux inconnues : on remonte.'),
  Q('Dans x₁+x₂+x₄=0 ; x₂+x₃=0 ; x₃+2x₄=0, la variable libre est…', ['x₄', 'x₁', 'x₂', 'il n’y en a pas'], '4 inconnues, 3 équations, et x₄ n’est le premier terme d’aucune ligne.'),
  Q('La solution de 2x₁ − x₂ + x₄ = 4 ; x₂ + x₃ − 2x₄ = 3 ; 2x₃ + x₄ = 4 ; x₄ = −2 est…', ['(1, −4, 3, −2)', '(1, 4, 3, −2)', '(−1, −4, 3, 2)', '(2, 0, 3, −2)'], 'Remontée : x₄ = −2, x₃ = 3, x₂ = −4, x₁ = 1.')
],
cartes: [
  C('Intersection de deux plans sécants', 'Une droite : le système a une variable libre.'),
  C('Système sous-déterminé', 'Moins d’équations que d’inconnues : jamais de solution unique.'),
  C('Variable libre', 'Inconnue sans pivot, gardée comme paramètre t ; les autres s’expriment en fonction de t.'),
  C('Système échelonné', 'Nombre de zéros en début de ligne qui croît strictement de ligne en ligne.'),
  C('Résolution par remontée', 'On résout de la dernière ligne vers la première en reportant les valeurs trouvées.'),
  C('Plans confondus', 'Tout le plan est solution : deux variables libres.')
],
exos: [
  X('Exercice 3', { id: 's2-1', niv: 2, src: 'TD 1 · ex. 3', q: `<p>Résoudre dans $ℝ^3$ le système suivant et donner une interprétation géométrique de l’ensemble des solutions, en prenant $z$ comme paramètre :</p>${ls([['x', '+ 2y', '+ z', '= 4'], ['x', '+ y', '- z', '= 3']], ['(L_1)', '(L_2)'])}`,
    indice: 'Fais $L_1 - L_2$ pour éliminer $x$ et obtenir $y$ en fonction de $z$.',
    meth: 'Éliminer, exprimer $y$ puis $x$ en fonction de $z = t$, conclure par une droite paramétrique.',
    s: `<p>$L_1 - L_2$ : $y + 2z = 1$, donc $y = 1 - 2z$.</p>
<p>Dans $L_2$ : $x = 3 - y + z = 3 - (1 - 2z) + z = 2 + 3z$.</p>
<p>En posant $z = t$ :</p>
$$S = \\{(2 + 3t, 1 - 2t, t) | t ∈ ℝ\\}$$
<p><b>Interprétation</b> : les deux plans sont <b>sécants selon une droite</b>, qui passe par $A(2, 1, 0)$ et a pour vecteur directeur $(3, -2, 1)$.</p>
<p><b>Vérification</b> avec $t = 1$ : $(5, -1, 1)$ ; $5 - 2 + 1 = 4$ ✓ et $5 - 1 - 1 = 3$ ✓.</p>` }),
  X('Exercice 4 (S₁)', { id: 's2-2', niv: 1, src: 'TD 1 · ex. 4.1', q: `<p>Résoudre dans $ℝ^4$ le système échelonné :</p>${ls([['2x_1', '- x_2', '', '+ x_4', '= 4'], ['', 'x_2', '+ x_3', '- 2x_4', '= 3'], ['', '', '2x_3', '+ x_4', '= 4'], ['', '', '', 'x_4', '= -2']])}`,
    indice: 'Commence par la dernière ligne.',
    meth: 'Remontée : $x_4$, puis $x_3$, puis $x_2$, puis $x_1$.',
    s: `<ol><li>$x_4 = -2$.</li><li>$2x_3 = 4 - x_4 = 6$, donc $x_3 = 3$.</li><li>$x_2 = 3 - x_3 + 2x_4 = 3 - 3 - 4 = -4$.</li><li>$2x_1 = 4 + x_2 - x_4 = 4 - 4 + 2 = 2$, donc $x_1 = 1$.</li></ol><p>$S = \\{(1, -4, 3, -2)\\}$. Quatre pivots pour quatre inconnues : solution unique.</p>` }),
  X('Exercice 4 (S₂)', { id: 's2-3', niv: 2, src: 'TD 1 · ex. 4.2', q: `<p>Résoudre dans $ℝ^4$ le système échelonné (indication : exprimer les inconnues en fonction de la variable libre $x_4$) :</p>${ls([['x_1', '+ x_2', '', '+ x_4', '= 0'], ['', 'x_2', '+ x_3', '', '= 0'], ['', '', 'x_3', '+ 2x_4', '= 0']])}`,
    indice: '$x_4$ n’est le premier terme d’aucune ligne : pose $x_4 = t$.',
    meth: 'Variable libre $x_4 = t$, puis remontée en fonction de $t$.',
    s: `<p>3 équations, 4 inconnues : $x_4 = t$ est libre.</p>
<ol><li>$L_3$ : $x_3 = -2t$.</li><li>$L_2$ : $x_2 = -x_3 = 2t$.</li><li>$L_1$ : $x_1 = -x_2 - x_4 = -2t - t = -3t$.</li></ol>
$$S = \\{(-3t, 2t, -2t, t) | t ∈ ℝ\\}$$
<p>C’est une droite de $ℝ^4$ passant par l’origine, de direction $(-3, 2, -2, 1)$. <b>Vérification</b> pour $t = 1$ : $-3 + 2 + 1 = 0$ ✓ ; $2 - 2 = 0$ ✓ ; $-2 + 2 = 0$ ✓.</p>` }),
  X('Exercice 5', { id: 's2-4', niv: 1, src: 'Entraînement', q: `<p>Résoudre dans $ℝ^3$ : ${'$'}x + y + z = 3${'$'} et ${'$'}y - z = 1${'$'} (système échelonné).</p>`,
    indice: 'La colonne de $z$ n’a pas de pivot : $z = t$.',
    meth: 'Variable libre, remontée.',
    s: `<p>$z = t$. $L_2$ : $y = 1 + t$. $L_1$ : $x = 3 - y - z = 3 - (1 + t) - t = 2 - 2t$.</p><p>$S = \\{(2 - 2t, 1 + t, t) | t ∈ ℝ\\}$ : une droite de l’espace.</p>` }),
  X('Exercice 6', { id: 's2-5', niv: 2, src: 'Entraînement', q: `<p>Dans l’espace, étudier l’intersection des plans : (a) $x + y + z = 1$ et $2x + 2y + 2z = 5$ ; (b) $x + y + z = 1$ et $2x + 2y + 2z = 2$.</p>`,
    indice: 'Compare les deux équations : l’une est-elle un multiple de l’autre ?',
    meth: 'Calcule $L_2 - 2L_1$ et regarde si tu obtiens $0 = 0$ ou $0 = c$ avec $c ≠ 0$.',
    s: `<p>(a) $L_2 - 2L_1$ : $0 = 5 - 2 = 3$ : contradiction. Les plans sont <b>strictement parallèles</b>, $S = ∅$.</p><p>(b) $L_2 - 2L_1$ : $0 = 0$. Les plans sont <b>confondus</b> : $S$ est le plan d’équation $x + y + z = 1$, avec <b>deux</b> variables libres : $\\{(1 - s - t, s, t) | s, t ∈ ℝ\\}$.</p>` })
]
},

{
id: 's3', court: 'Le pivot de Gauss', titre: 'L’algorithme du pivot de Gauss', duree: '1 h 30',
resume: 'Les trois opérations élémentaires, l’échelonnement par pivot, la remontée, et la détection immédiate des systèmes impossibles ou à infinité de solutions.',
intro: 'Substitution et combinaisons marchent bien en taille 2 ou 3. Pour un système de 4, 10 ou 1000 équations, il faut une <b>méthode mécanique qui ne rate jamais</b>. C’est le <b>pivot de Gauss</b> : on transforme le système, ligne par ligne, en un système échelonné équivalent, qu’on sait résoudre. C’est aussi l’algorithme que les ordinateurs appliquent.',
objectifs: [
  'écrire les <b>trois opérations élémentaires</b> sur les lignes et savoir qu’elles conservent les solutions ;',
  'dérouler le <b>pivot de Gauss</b> : choix du pivot, élimination, itération, remontée ;',
  'choisir un pivot astucieux (<b>±1</b>) pour éviter les fractions ;',
  '<b>détecter</b> un système impossible ($0 = c$) ou à variables libres.'
],
prerequis: ['Chapitres 1 et 2 : combinaisons, échelonné, remontée.'],
sections: [
{ t: 'Les opérations élémentaires', h: `
${bProp('Trois opérations qui conservent les solutions', `<ol>
<li><b>Dilatation</b> : $L_i ← λL_i$ avec $λ ≠ 0$ (multiplier une ligne par un réel non nul).</li>
<li><b>Transvection</b> : $L_i ← L_i + λL_j$ avec $j ≠ i$ (ajouter à une ligne un multiple d’une autre).</li>
<li><b>Permutation</b> : $L_i ↔ L_j$ (échanger deux lignes).</li></ol><p>Le système obtenu est <b>équivalent</b> : il a exactement le même ensemble de solutions.</p>`)}
${bProof('pourquoi on ne perd aucune solution', '<p>Si $(x, y, z)$ vérifie $L_1$ et $L_2$, il vérifie aussi $L_2 - 2L_1$ (même calcul des deux côtés). Réciproquement, de $L_2 - 2L_1$ et $L_1$ on retrouve $L_2 = (L_2 - 2L_1) + 2L_1$. Les deux systèmes ont donc les mêmes solutions. Une dilatation par $λ ≠ 0$ est inversible par $frac{1}{λ}$ ; une permutation par elle-même. <b>Le « $≠ 0$ » est essentiel</b> : multiplier par 0 efface une équation.</p>')}
${bTrap('Le signe de la transvection', '<p>Dans $L_i ← L_i - λL_j$, le signe − s’applique à <b>tous</b> les termes de $L_j$, second membre compris. Oublier de soustraire le second membre fausse toute la suite. Conseil : écris les calculs terme à terme, au brouillon.</p>')}` },

{ t: 'Pivot, forme échelonnée et algorithme', h: `
${bDef('Pivot, échelonné, échelonné réduit', `<ul><li>Le <b>pivot</b> d’une ligne est son premier coefficient non nul.</li>
<li>Le système est <b>échelonné</b> si le nombre de zéros en début de ligne croît strictement.</li>
<li>Il est <b>échelonné réduit</b> si, en plus, chaque pivot vaut 1 et est le seul terme non nul de sa colonne.</li></ul>`)}
${bAlgo('Pivot de Gauss', `${steps(['<b>Choisir le pivot</b> : le coefficient en haut à gauche doit être non nul (échange deux lignes si besoin ; préfère un pivot égal à ±1).', '<b>Éliminer vers le bas</b> : annule tout ce qui est sous le pivot avec $L_i ← L_i - λL_1$.', '<b>Itérer</b> sur le sous-système (on oublie la première ligne et la première colonne).', '<b>Remonter</b> : résoudre de bas en haut (ou éliminer vers le haut pour obtenir la forme réduite).'])}`)}
${bEx('Un système 3 × 3 résolu pas à pas', `${ls([['x', '+ y', '+ z', '= 6'], ['2x', '- y', '+ z', '= 3'], ['x', '+ 2y', '- z', '= 2']], ['(L_1)', '(L_2)', '(L_3)'])}
<p>Le pivot de $L_1$ vaut 1 : pas de permutation nécessaire.</p>
<ol><li>$L_2 ← L_2 - 2L_1$ : $-3y - z = -9$.</li><li>$L_3 ← L_3 - L_1$ : $y - 2z = -4$.</li><li>Pivot suivant : $L_3$ contient $y$ avec le coefficient 1 : on permute $L_2 ↔ L_3$ (pour éviter de diviser par −3).</li>
<li>Nouveau $L_2$ : $y - 2z = -4$ ; nouveau $L_3$ : $-3y - z = -9$. $L_3 ← L_3 + 3L_2$ : $-7z = -21$.</li></ol>
${ls([['x', '+ y', '+ z', '= 6'], ['', 'y', '- 2z', '= -4'], ['', '', '-7z', '= -21']])}
<p>Remontée : $z = 3$, puis $y = -4 + 2 × 3 = 2$, puis $x = 6 - 2 - 3 = 1$. $S = \\{(1, 2, 3)\\}$.</p>
<p>Vérification dans $L_2$ : $2 × 1 - 2 + 3 = 3$ ✓.</p>`)}
${bRem('Astuce : permuter pour éviter les fractions', '<p>Si la première ligne commence par $2x$ et la deuxième par $x$, <b>permute</b> $L_1 ↔ L_2$ pour opérer avec un pivot égal à 1. Ne commence jamais un pivot par une fraction si tu peux l’éviter.</p>')}
${demo('gauss', { gsSys: 'x + y + z = 6\n2x - y + z = 3\nx + 2y - z = 2' }, 'Refais l’exemple avec l’outil, puis change les nombres')}
${quick('Dans l’exemple, quelle est la valeur de $z$ après la remontée ?', '3', '$-7z = -21$ donne $z = 3$.')}` },

{ t: 'Les cas singuliers : impossible ou infini', h: `
${bProp('Lire le résultat du pivot', `<ul>
<li><b>Impossible</b> ($S = ∅$) : une ligne de la forme $0x + 0y + 0z = c$ avec $c ≠ 0$ apparaît (par exemple $0 = 10$).</li>
<li><b>Infinité de solutions</b> : une ou plusieurs inconnues n’ont pas de pivot ; ce sont les <b>variables libres</b>. Les lignes $0 = 0$ ne servent à rien : on les barre.</li>
<li><b>Solution unique</b> : il y a autant de pivots que d’inconnues.</li></ul>`)}
${bEx('Un système impossible', `${ls([['x', '- 3y', '+ z', '= 1'], ['2x', '+ y', '- z', '= -1'], ['x', '+ 11y', '- 5z', '= 5']])}
<p>$L_2 ← L_2 - 2L_1$ : $7y - 3z = -3$. $L_3 ← L_3 - L_1$ : $14y - 6z = 4$. Puis $L_3 ← L_3 - 2L_2$ : $0 = 4 - 2 × (-3) = 10$. <b>Contradiction</b> : $S = ∅$. Géométriquement, les trois plans n’ont aucun point commun.</p>`)}
${bEx('Une infinité de solutions', `${ls([['x', '+ y', '+ 2z', '= 3'], ['x', '+ 2y', '+ z', '= 1'], ['2x', '+ 3y', '+ 3z', '= 4']])}
<p>$L_2 - L_1$ : $y - z = -2$. $L_3 - 2L_1$ : $y - z = -2$. Puis $L_3 - L_2$ : $0 = 0$. Il reste deux équations pour trois inconnues : $z = t$ est libre, $y = -2 + t$, $x = 3 - y - 2z = 5 - 3t$.</p>`)}
${bInfo('La matrice augmentée, une écriture plus rapide', '<p>Pour aller plus vite, on n’écrit que les coefficients : le système ci-dessus devient $mat{1,1,2|3;1,2,1|1;2,3,3|4}$ (le trait sépare les inconnues des seconds membres). Les opérations $L_i ← …$ se font sur les <b>lignes de ce tableau</b>. Cette écriture est celle des <b>matrices</b>, que tu découvres au chapitre 5.</p>')}
${quick('Un pivot de Gauss aboutit à la ligne $0 = 7$. Que vaut $S$ ? (écris : vide, unique ou infini)', 'vide|vide.|aucune|∅', 'Une ligne $0 = c$ avec $c ≠ 0$ est une contradiction : le système est impossible, $S = ∅$.')}` }
],
retenir: [
  '<b>Trois opérations</b> : dilatation $L_i ← λL_i$ ($λ ≠ 0$), transvection $L_i ← L_i + λL_j$, permutation $L_i ↔ L_j$. Elles gardent les solutions.',
  'Le <b>pivot</b> est le premier coefficient non nul d’une ligne ; préfère un pivot égal à ±1.',
  'Gauss : choisir le pivot, éliminer vers le bas, recommencer, <b>remonter</b>.',
  'Ligne $0 = c$, $c ≠ 0$ : <b>impossible</b>. Inconnue sans pivot : <b>variable libre</b>. Autant de pivots que d’inconnues : <b>solution unique</b>.',
  'Soustraire une ligne, c’est soustraire <b>tous</b> ses termes (second membre inclus).'
],
pieges: [
  ['Pivot fractionnaire', 'Permute pour avoir un pivot égal à 1 plutôt que de diviser par 2 ou 3 dès le début.'],
  ['Le second membre oublié', 'Une transvection s’applique aussi au second membre.'],
  ['Barrer une ligne utile', 'Seule une ligne $0 = 0$ se supprime ; une ligne $0 = c$ avec $c ≠ 0$ est une contradiction.']
],
quiz: [
  Q('Laquelle de ces opérations n’est PAS autorisée ?', ['L₁ ← 0 × L₁', 'L₂ ← L₂ − 3L₁', 'L₁ ↔ L₃', 'L₂ ← −L₂'], 'La dilatation exige un coefficient λ non nul : multiplier par 0 efface l’équation.'),
  Q('Le pivot d’une ligne est…', ['son premier coefficient non nul', 'son dernier coefficient', 'sa plus grande valeur', 'son second membre'], 'On échelonne en annulant les coefficients sous chaque pivot.'),
  Q('Une ligne 0x + 0y + 0z = 10 signifie que le système est…', ['impossible', 'à solution unique', 'à infinité de solutions', 'échelonné réduit'], '0 = 10 est faux : aucune solution.'),
  Q('Une ligne 0 = 0 signifie…', ['qu’on peut la supprimer', 'que le système est impossible', 'que la solution est 0', 'qu’il faut recommencer'], 'Elle est toujours vraie : elle n’apporte aucune contrainte.'),
  Q('Un système 3×3 avec 3 pivots a…', ['une solution unique', 'aucune solution', 'une infinité de solutions', 'deux solutions'], 'Autant de pivots que d’inconnues : solution unique.'),
  Q('Pourquoi permuter L₁ ↔ L₂ quand L₁ commence par 2x et L₂ par x ?', ['pour avoir un pivot égal à 1 (pas de fraction)', 'pour changer la solution', 'parce que c’est obligatoire', 'pour doubler le nombre d’équations'], 'Un pivot entier égal à 1 évite les fractions prématurées. La permutation conserve les solutions.'),
  Q('La solution de 2x+3y+z=4 ; x+y−2z=1 ; x+4y+z=−5 est…', ['(6, −3, 1)', '(1, 1, 1)', '(−6, 3, −1)', '(6, 3, 1)'], 'Après permutation et élimination : −12z = −12, z = 1, y = −3, x = 6.'),
  Q('Après échelonnement, une colonne sans pivot correspond à…', ['une variable libre', 'une erreur de calcul', 'une équation inutile', 'une inconnue nulle'], 'L’inconnue correspondante devient un paramètre t.')
],
cartes: [
  C('Les trois opérations élémentaires', 'Dilatation Lᵢ ← λLᵢ (λ ≠ 0), transvection Lᵢ ← Lᵢ + λLⱼ, permutation Lᵢ ↔ Lⱼ.'),
  C('Pivot', 'Premier coefficient non nul d’une ligne.'),
  C('Étapes du pivot de Gauss', 'Choisir le pivot, éliminer en dessous, recommencer sur le sous-système, remonter.'),
  C('Comment lit-on un système impossible ?', 'Une ligne 0 = c avec c ≠ 0 apparaît.'),
  C('Comment lit-on une infinité de solutions ?', 'Une colonne sans pivot : la variable libre devient un paramètre.'),
  C('Échelonné réduit', 'Chaque pivot vaut 1 et est le seul terme non nul de sa colonne.')
],
exos: [
  X('Exercice 1 (S₁)', { id: 's3-1', niv: 1, src: 'TD 2 · ex. 1.1', q: `<p>Résoudre dans $ℝ^4$ :</p>${ls([['x_1', '+ 2x_2', '+ 3x_3', '+ 4x_4', '= 0'], ['', 'x_2', '+ 2x_3', '+ 3x_4', '= 9'], ['', '', 'x_3', '+ 2x_4', '= 0']])}`,
    indice: 'Le système est déjà échelonné : 3 équations, 4 inconnues. Quelle est la variable libre ?',
    meth: '$x_4 = t$ libre, puis remontée.',
    s: `<p>$x_4 = t$. $L_3$ : $x_3 = -2t$. $L_2$ : $x_2 = 9 - 2x_3 - 3x_4 = 9 + 4t - 3t = 9 + t$. $L_1$ : $x_1 = -2x_2 - 3x_3 - 4x_4 = -18 - 2t + 6t - 4t = -18$.</p><p>$S = \\{(-18, 9 + t, -2t, t) | t ∈ ℝ\\}$. Remarque : $x_1$ est constant.</p>` }),
  X('Exercice 1 (S₂)', { id: 's3-2', niv: 1, src: 'TD 2 · ex. 1.2', q: `<p>Résoudre dans $ℝ^3$ :</p>${ls([['x_1', '+ 2x_2', '+ 3x_3', '= 1'], ['x_1', '+ x_2', '+ x_3', '= 2'], ['x_1', '- x_2', '+ x_3', '= 8']])}`,
    indice: '$L_2 - L_3$ élimine $x_1$ et $x_3$ d’un coup.',
    meth: 'Pivot de Gauss (le pivot 1 est déjà là), puis remontée.',
    s: `<p>$L_2 ← L_2 - L_1$ : $-x_2 - 2x_3 = 1$. $L_3 ← L_3 - L_1$ : $-3x_2 - 2x_3 = 7$. $L_3 ← L_3 - 3L_2$ : $4x_3 = 4$, donc $x_3 = 1$.</p><p>Puis $-x_2 - 2 = 1$ donne $x_2 = -3$ et $x_1 = 1 - 2x_2 - 3x_3 = 1 + 6 - 3 = 4$.</p><p>$S = \\{(4, -3, 1)\\}$. Vérification dans $L_3$ : $4 + 3 + 1 = 8$ ✓.</p>` }),
  X('Exercice 1 (S₃)', { id: 's3-3', niv: 2, src: 'TD 2 · ex. 1.3', q: `<p>Résoudre dans $ℝ^4$ :</p>${ls([['x_1', '+ x_2', '', '', '= 1'], ['', 'x_2', '+ x_3', '', '= 2'], ['', '', 'x_3', '+ x_4', '= 3'], ['x_1', '+ 2x_2', '+ 2x_3', '+ x_4', '= 0']])}`,
    indice: 'Exprime tout en fonction de $x_2$ à l’aide des trois premières lignes, puis remplace dans la quatrième.',
    meth: 'Élimination de $x_1$ dans $L_4$, puis combinaisons : cherche une contradiction.',
    s: `<p>$L_4 ← L_4 - L_1$ : $x_2 + 2x_3 + x_4 = -1$. $L_4 ← L_4 - L_2$ : $x_3 + x_4 = -3$. Or $L_3$ dit $x_3 + x_4 = 3$. Donc $L_4 ← L_4 - L_3$ : $0 = -6$.</p><p><b>Contradiction</b> : le système est <b>impossible</b>, $S = ∅$.</p>` }),
  X('Exercice 2.1', { id: 's3-4', niv: 2, src: 'TD 2 · ex. 2.1', q: `<p>Résoudre par le pivot de Gauss :</p>${ls([['2x', '+ 3y', '+ z', '= 4'], ['x', '+ y', '- 2z', '= 1'], ['x', '+ 4y', '+ z', '= -5']], ['(L_1)', '(L_2)', '(L_3)'])}`,
    indice: '$L_2$ commence par $x$ : permute $L_1 ↔ L_2$ pour avoir un pivot égal à 1.',
    meth: 'Permuter, éliminer sous le pivot, puis éliminer le second pivot.',
    s: `<p>$L_1 ↔ L_2$ : on obtient $x + y - 2z = 1$, $2x + 3y + z = 4$, $x + 4y + z = -5$.</p>
<ol><li>$L_2 ← L_2 - 2L_1$ : $y + 5z = 2$.</li><li>$L_3 ← L_3 - L_1$ : $3y + 3z = -6$.</li><li>$L_3 ← L_3 - 3L_2$ : $-12z = -12$.</li></ol>
<p>Remontée : $z = 1$, $y = 2 - 5 = -3$, $x = 1 - y + 2z = 1 + 3 + 2 = 6$. $S = \\{(6, -3, 1)\\}$.</p>` }),
  X('Exercice 2.2', { id: 's3-5', niv: 2, src: 'TD 2 · ex. 2.2', q: `<p>Résoudre par le pivot de Gauss :</p>${ls([['2x', '+ 4y', '+ 4z', '= 22'], ['x', '+ 3y', '', '= 7'], ['frac{3}{2}x', '', '+ z', '= frac{9}{2}']], ['(L_1)', '(L_2)', '(L_3)'])}`,
    indice: 'Fais disparaître les fractions : $L_1 ← frac{1}{2}L_1$ et $L_3 ← 2L_3$.',
    meth: 'Dilatations pour des coefficients entiers, puis pivot classique.',
    s: `<p>Dilatations : $L_1 ← frac{1}{2}L_1$ donne $x + 2y + 2z = 11$ ; $L_3 ← 2L_3$ donne $3x + 2z = 9$. Le système devient :</p>
${ls([['x', '+ 2y', '+ 2z', '= 11'], ['x', '+ 3y', '', '= 7'], ['3x', '', '+ 2z', '= 9']])}
<ol><li>$L_2 ← L_2 - L_1$ : $y - 2z = -4$.</li><li>$L_3 ← L_3 - 3L_1$ : $-6y - 4z = -24$, soit $3y + 2z = 12$ après division par −2.</li><li>$L_3 ← L_3 - 3L_2$ : $8z = 24$.</li></ol>
<p>$z = 3$, $y = -4 + 6 = 2$, $x = 11 - 4 - 6 = 1$. $S = \\{(1, 2, 3)\\}$.</p>` }),
  X('Exercice 3', { id: 's3-6', niv: 2, src: 'TD 2 · ex. 3', q: `<p>Appliquer le pivot de Gauss et conclure sur l’ensemble des solutions $S$ :</p>${ls([['x', '- 3y', '+ z', '= 1'], ['2x', '+ y', '- z', '= -1'], ['x', '+ 11y', '- 5z', '= 5']], ['(L_1)', '(L_2)', '(L_3)'])}`,
    indice: 'Après avoir éliminé $x$ de $L_2$ et $L_3$, compare les deux lignes obtenues.',
    meth: 'Rechercher une ligne $0 = c$ avec $c ≠ 0$.',
    s: `<ol><li>$L_2 ← L_2 - 2L_1$ : $7y - 3z = -3$.</li><li>$L_3 ← L_3 - L_1$ : $14y - 6z = 4$.</li><li>$L_3 ← L_3 - 2L_2$ : $0y + 0z = 4 + 6$, soit <b>$0 = 10$</b>.</li></ol>
<p>C’est impossible : $S = ∅$. Géométriquement, les trois plans n’ont aucun point commun (sans être deux à deux parallèles).</p>` }),
  X('Exercice 4', { id: 's3-7', niv: 2, src: 'TD 2 · ex. 4', q: `<p>Résoudre par le pivot de Gauss :</p>${ls([['2x', '+ y', '+ z', '= 3'], ['x', '- y', '+ 3z', '= 8'], ['x', '+ 2y', '- z', '= -3']])}`,
    indice: 'Permute pour mettre $x - y + 3z = 8$ en première ligne.',
    meth: 'Permutation, deux éliminations, remontée.',
    s: `<p>$L_1 ↔ L_2$ : $x - y + 3z = 8$ ; $2x + y + z = 3$ ; $x + 2y - z = -3$.</p>
<ol><li>$L_2 ← L_2 - 2L_1$ : $3y - 5z = -13$.</li><li>$L_3 ← L_3 - L_1$ : $3y - 4z = -11$.</li><li>$L_3 ← L_3 - L_2$ : $z = 2$.</li></ol>
<p>$3y = -13 + 10 = -3$, donc $y = -1$ ; $x = 8 + y - 3z = 8 - 1 - 6 = 1$. $S = \\{(1, -1, 2)\\}$ : un système 3 × 3 <b>régulier</b>, à solution unique.</p>` }),
  X('Exercice 5', { id: 's3-8', niv: 3, src: 'TD 2 · ex. 5', q: `<p>Résoudre dans $ℝ^4$ par le pivot de Gauss :</p>${ls([['2x', '- y', '+ 3z', '+ 2t', '= 4'], ['3x', '+ 3y', '+ 3z', '+ 2t', '= 6'], ['3x', '- y', '- z', '+ 2t', '= 6'], ['3x', '- y', '+ 3z', '- 2t', '= 6']], ['(L_1)', '(L_2)', '(L_3)', '(L_4)'])}`,
    indice: 'Élimine $x$ avec $2L_i - 3L_1$ pour $i = 2, 3, 4$ (pas de fraction).',
    meth: 'Trois lignes à trois inconnues restent après la première étape ; cherche un pivot égal à 1.',
    s: `<ol><li>$2L_2 - 3L_1$ : $9y - 3z - 2t = 0$. $2L_3 - 3L_1$ : $y - 11z - 2t = 0$. $2L_4 - 3L_1$ : $y - 3z - 10t = 0$.</li>
<li>On prend comme pivot la ligne $y - 11z - 2t = 0$ (notée $B$), car $y$ y a le coefficient 1. Avec $A : 9y - 3z - 2t = 0$ : $A - 9B$ donne $96z + 16t = 0$, soit $6z + t = 0$.</li>
<li>Avec $C : y - 3z - 10t = 0$ : $C - B$ donne $8z - 8t = 0$, soit $z = t$.</li></ol>
<p>Alors $6z + z = 0$ donne $z = 0$, donc $t = 0$, $y = 0$ et, dans $L_1$ : $2x = 4$, $x = 2$.</p>
<p>$S = \\{(2, 0, 0, 0)\\}$. Vérification dans $L_4$ : $3 × 2 = 6$ ✓.</p>` })
]
},

{
id: 's4', court: 'Systèmes avec paramètres', titre: 'Systèmes avec paramètres réels : discuter', duree: '1 h 30',
resume: 'Un paramètre change la nature des solutions. On mène le pivot sans jamais diviser par une expression qui peut s’annuler, puis on sépare le cas général et les cas singuliers.',
intro: 'Un système dont les coefficients dépendent d’un paramètre $m$ n’a pas une solution, mais une <b>famille</b> de situations : pour presque toutes les valeurs de $m$ il y a une solution unique, mais pour quelques valeurs critiques, tout change. <b>Discuter</b> le système, c’est décrire toutes ces situations. La règle d’or : <b>ne jamais diviser par une expression qui peut être nulle</b>.',
objectifs: [
  'conduire un pivot <b>sans diviser par une expression en $m$</b> ;',
  'trouver les <b>valeurs critiques</b> du paramètre (celles qui annulent un pivot) ;',
  'traiter à part le <b>cas régulier</b> et chaque <b>cas singulier</b> ;',
  'obtenir des <b>conditions de compatibilité</b> sur les seconds membres et interpréter géométriquement.'
],
prerequis: ['Chapitre 3 : le pivot de Gauss et ses cas singuliers.', 'Factoriser $4 - m^2 = (2 - m)(2 + m)$.'],
sections: [
{ t: 'La règle d’or du pivot avec paramètres', h: `
${bMeth('Conduite du pivot avec paramètres', `${steps(['<b>Priorité aux lignes sans paramètre</b> : choisis si possible un pivot constant (1 ou −1).', '<b>Échelonne en gardant les lettres</b> : opérations élémentaires avec des expressions littérales.', '<b>Repère les valeurs critiques</b> : celles qui annulent le coefficient de tête d’une ligne ou un pivot.', '<b>Disjonction de cas</b> : cas régulier (coefficient non nul, division autorisée) ; puis chaque valeur critique, où l’on remplace $m$ par sa valeur et où l’on résout le système particulier.'])}`)}
${bTrap('L’erreur capitale : la division sauvage', `<p>Dans $(4 - m^2)y = 3(m + 2)$, écrire directement $y = frac{3(m + 2)}{4 - m^2}$ sans discussion est une <b>faute éliminatoire</b> : si $m = 2$ ou $m = -2$, la division n’a aucun sens.</p>
<p><b>Règle</b> : on <b>factorise</b> d’abord complètement ($(2 - m)(2 + m)y = …$), on repère $m = 2$ et $m = -2$, et on traite à part $m ∉ \\{-2, 2\\}$ et chaque valeur critique.</p>`)}
${bInfo('Pourquoi la lettre change tout ?', '<p>Pour $m$ différent de 2 et −2, les deux droites de l’exemple suivant se coupent en un point qui <b>se déplace</b> quand $m$ varie. Pour $m = 2$ elles deviennent parallèles, pour $m = -2$ confondues. Le paramètre déclenche des changements de nature : c’est ce qu’on cherche.</p>')}` },

{ t: 'Exemple guidé : un système 2 × 2 avec m', h: `
<p>Soit $m ∈ ℝ$ et le système
${ls([['x', '+ my', '= -3'], ['mx', '+ 4y', '= 6']], ['(L_1)', '(L_2)'])}</p>
<p>Comme le pivot de $L_1$ vaut 1, on fait $L_2 ← L_2 - mL_1$ :</p>
${ls([['x', '+ my', '= -3'], ['', '(4 - m^2)y', '= 6 + 3m = 3(m + 2)']])}
<p>Le coefficient $4 - m^2 = (2 - m)(2 + m)$ s’annule pour $m = 2$ et $m = -2$.</p>
${bProp('Discussion complète', `<ul>
<li><b>Cas $m ∉ \\{-2, 2\\}$</b> : $4 - m^2 ≠ 0$. Alors $y = frac{3(m + 2)}{(2 - m)(2 + m)} = frac{3}{2 - m} = -frac{3}{m - 2}$, puis $x = -3 - my = frac{6}{m - 2}$. Solution unique : $S = \\{(frac{6}{m - 2}, frac{-3}{m - 2})\\}$ : droites <b>sécantes</b>.</li>
<li><b>Cas $m = 2$</b> : la seconde ligne devient $0y = 12$ : impossible. $S = ∅$ : droites <b>strictement parallèles</b>.</li>
<li><b>Cas $m = -2$</b> : la seconde ligne devient $0y = 0$ : toujours vraie. Il reste $x - 2y = -3$, soit $x = 2y - 3$ : $S = \\{(2y - 3, y) | y ∈ ℝ\\}$ : droites <b>confondues</b>.</li></ul>`)}
${demo('param', {}, 'Fais varier m : les deux droites se coupent, deviennent parallèles (m = 2) ou confondues (m = −2)')}
${quick('Pour quelle valeur de $m$ le système est-il impossible ? (dans l’exemple)', '2', 'Seule $m = 2$ donne $0y = 12$, une contradiction. Pour $m = -2$ la ligne devient $0 = 0$ : infinité de solutions.')}` },

{ t: 'Un exemple 3 × 3 avec paramètre', h: `
${bEx('Un système à trois inconnues', `${ls([['x', '+ y', '+ z', '= 1'], ['x', '+ 2y', '+ 3z', '= 2'], ['x', '+ 3y', '+ az', '= 3']], ['(L_1)', '(L_2)', '(L_3)'])}
<ol><li>$L_2 ← L_2 - L_1$ : $y + 2z = 1$.</li><li>$L_3 ← L_3 - L_1$ : $2y + (a - 1)z = 2$.</li><li>$L_3 ← L_3 - 2L_2$ : $(a - 5)z = 0$.</li></ol>
<p><b>Valeur critique</b> : $a = 5$ (elle annule le coefficient de $z$).</p><ul>
<li>Si $a ≠ 5$ : on peut diviser par $a - 5$ : $z = 0$, puis $y = 1$, $x = 0$. $S = \\{(0, 1, 0)\\}$.</li>
<li>Si $a = 5$ : la dernière ligne est $0 = 0$ ; il reste $y + 2z = 1$ avec $z$ libre : $y = 1 - 2z$, $x = 1 - y - z = z$. $S = \\{(z, 1 - 2z, z) | z ∈ ℝ\\}$ : infinité de solutions.</li></ul>`)}
${bRem('Remarque', '<p>Ici le paramètre n’a produit que deux situations (une solution, ou une droite de solutions). Il peut aussi produire un cas impossible, quand le second membre ne s’annule pas : voir la section suivante.</p>')}
${demo('gauss', { gsSys: 'x + y + z = 1\nx + 2y + 3z = 2\nx + 3y + 5z = 3' }, 'La valeur a = 5 : le pivot de Gauss ci-dessous montre une ligne 0 = 0 (variable libre)')}` },

{ t: 'Conditions de compatibilité', h: `
<p>Quand le paramètre est dans le <b>second membre</b>, l’échelonnement fait apparaître des lignes $0 = text{une expression}$ : le système n’a de solution <b>que si</b> l’expression est nulle. C’est une <b>condition de compatibilité</b>.</p>
${bEx('Exemple', `${ls([['x', '+ y', '+ z', '= 1'], ['x', '+ 2y', '+ 3z', '= 4'], ['3x', '+ 4y', '+ 5z', '= a']])}
<p>$L_2 - L_1$ : $y + 2z = 3$. $L_3 - 3L_1$ : $y + 2z = a - 3$. $L_3 - L_2$ : $0 = a - 6$.</p><ul>
<li>$a ≠ 6$ : <b>impossible</b>, $S = ∅$ ;</li>
<li>$a = 6$ : <b>compatible</b>. $z = t$, $y = 3 - 2t$, $x = 1 - y - z = -2 + t$. $S = \\{(-2 + t, 3 - 2t, t) | t ∈ ℝ\\}$.</li></ul>`)}
${bMeth('Lire une discussion', `<ul><li>Coefficient de tête qui s’annule ⇒ <b>valeurs critiques</b>.</li><li>Pour chacune, la ligne obtenue est $0 = 0$ (infinité) ou $0 = c$ avec $c ≠ 0$ (impossible).</li><li>Si deux paramètres $a$ et $b$ interviennent, la <b>condition de compatibilité</b> est une relation entre eux (par exemple $a + b = 2$).</li></ul>`)}
${quick('Pour quelle valeur de $a$ l’exemple précédent est-il compatible ?', '6', 'La dernière ligne est $0 = a - 6$ : compatible si, et seulement si, $a = 6$.')}` }
],
retenir: [
  'Avec un paramètre : <b>ne jamais diviser</b> par une expression qui peut s’annuler sans disjonction de cas.',
  'Priorité aux lignes <b>sans paramètre</b> ; pivot constant (±1) si possible.',
  'Factoriser le coefficient de tête, repérer les <b>valeurs critiques</b>.',
  'Cas régulier : division autorisée, solution unique. Cas singuliers : on remplace $m$ par sa valeur et on résout le système obtenu ($0 = 0$ ⇒ infinité ; $0 = c$ ⇒ ∅).',
  '$0 = a - 6$ : <b>condition de compatibilité</b> $a = 6$.',
  'Interprétation : sécantes / parallèles / confondues (en 2D) ; plans en 3D.'
],
pieges: [
  ['Division sauvage', 'Ne divise pas par $4 - m^2$ avant d’avoir traité $m = 2$ et $m = -2$.'],
  ['Oublier un cas', 'Écris explicitement le cas régulier ET chaque cas singulier.'],
  ['Valeur critique = pas de solution ?', 'Non : une valeur critique donne soit ∅ (ligne $0 = c$), soit une infinité (ligne $0 = 0$). Il faut regarder le second membre.']
],
quiz: [
  Q('Dans (4 − m²)y = 3(m + 2), les valeurs critiques de m sont…', ['2 et −2', '4', '0', '3'], '4 − m² = (2 − m)(2 + m) s’annule pour m = 2 ou m = −2.'),
  Q('Écrire y = 3(m + 2)/(4 − m²) sans discussion est…', ['une faute grave', 'toujours correct', 'correct si m > 0', 'une simplification utile'], 'Si m = ±2 on divise par zéro : il faut traiter ces cas à part.'),
  Q('Pour m = 2 dans le système x+my=−3 ; mx+4y=6, la seconde ligne devient…', ['0y = 12 (impossible)', '0y = 0', 'y = 12', 'x = 0'], '4 − 4 = 0 et 6 + 3×2 = 12 : contradiction, donc S = ∅.'),
  Q('Pour m = −2 dans le même système, on obtient…', ['une infinité de solutions (droites confondues)', 'aucune solution', 'une solution unique', 'deux solutions'], 'La ligne devient 0y = 0 : il reste x − 2y = −3, une droite.'),
  Q('Dans (a − 5)z = 0, si a ≠ 5…', ['z = 0', 'z est libre', 'le système est impossible', 'z = 5'], 'On peut diviser par a − 5 ≠ 0.'),
  Q('Une ligne « 0 = a − 6 » impose…', ['a = 6 pour avoir des solutions', 'a = 0', 'a ≠ 6 pour avoir des solutions', 'aucune condition'], 'Pour a ≠ 6 c’est une contradiction ; pour a = 6, c’est 0 = 0.'),
  Q('Pour quelle disposition choisit-on le pivot ?', ['une ligne sans paramètre, de coefficient ±1', 'toujours la ligne avec m', 'la ligne la plus longue', 'au hasard'], 'On évite les divisions prématurées par une expression littérale.'),
  Q('Dans la discussion, le « cas régulier » est celui où…', ['le coefficient de tête est non nul', 'le paramètre est nul', 'le système est impossible', 'toutes les inconnues sont libres'], 'On peut alors diviser et obtenir la solution unique.')
],
cartes: [
  C('Règle d’or avec paramètre', 'Ne jamais diviser par une expression en m sans disjonction de cas.'),
  C('Valeur critique', 'Valeur du paramètre qui annule un pivot ou un coefficient de tête.'),
  C('Cas régulier', 'Le coefficient de tête est non nul : division autorisée, solution unique.'),
  C('Cas singulier : 0 = 0', 'Infinité de solutions (variable libre).'),
  C('Cas singulier : 0 = c, c ≠ 0', 'Système impossible, S = ∅.'),
  C('Condition de compatibilité', 'Relation sur les paramètres de second membre pour que le système ait des solutions.')
],
exos: [
  X('Exercice 1', { id: 's4-1', niv: 2, src: 'TD 3 · ex. 1', q: `<p>Discuter selon les valeurs du paramètre réel $a$ l’ensemble des solutions :</p>${ls([['x', '+ y', '+ z', '= 1'], ['x', '+ 2y', '+ 3z', '= 4'], ['3x', '+ 4y', '+ 5z', '= a']], ['(L_1)', '(L_2)', '(L_3)'])}`,
    indice: 'Après $L_3 - 3L_1$ puis $L_3 - L_2$, regarde la dernière ligne.',
    meth: 'Le paramètre est dans le second membre : cherche la condition de compatibilité.',
    s: `<ol><li>$L_2 ← L_2 - L_1$ : $y + 2z = 3$.</li><li>$L_3 ← L_3 - 3L_1$ : $y + 2z = a - 3$.</li><li>$L_3 ← L_3 - L_2$ : $0 = a - 6$.</li></ol>
<ul><li><b>$a ≠ 6$</b> : contradiction, $S = ∅$.</li>
<li><b>$a = 6$</b> : il reste $y + 2z = 3$ ; $z = t$ libre : $y = 3 - 2t$, $x = 1 - y - z = -2 + t$. $S = \\{(-2 + t, 3 - 2t, t) | t ∈ ℝ\\}$ (une droite).</li></ul>` }),
  X('Exercice 2', { id: 's4-2', niv: 3, src: 'TD 3 · ex. 2', q: `<p>Résoudre dans $ℝ^3$ en discutant selon les réels $a$ et $b$ :</p>${ls([['x', '+ y', '- z', '= a'], ['-x', '', '+ 2z', '= b'], ['', '2y', '+ 2z', '= 4']])}`,
    indice: 'Additionne $L_1$ et $L_2$ pour faire disparaître $x$ : tu obtiens une équation en $y$ et $z$ à comparer avec $L_3$.',
    meth: '$L_2 ← L_2 + L_1$, puis comparer avec $L_3$ : condition de compatibilité sur $a + b$.',
    s: `<ol><li>$L_2 ← L_2 + L_1$ : $y + z = a + b$.</li><li>$L_3$ : $2y + 2z = 4$, soit $y + z = 2$.</li><li>$L_3 ← L_3 - 2L_2$ : $0 = 4 - 2(a + b)$.</li></ol>
<ul><li><b>$a + b ≠ 2$</b> : impossible, $S = ∅$.</li>
<li><b>$a + b = 2$</b> : une seule équation utile pour $y, z$ : $z = t$, $y = 2 - t$, puis $x = a - y + z = a - 2 + 2t$. $S = \\{(a - 2 + 2t, 2 - t, t) | t ∈ ℝ\\}$.</li></ul>
<p>Vérification de $L_2$ : $-x + 2z = -a + 2 - 2t + 2t = 2 - a = b$ ✓ (car $a + b = 2$).</p>` }),
  X('Exercice 3', { id: 's4-3', niv: 3, src: 'TD 3 · ex. 3', q: `<p>Discuter suivant les valeurs des paramètres réels $a$ et $b$ :</p>${ls([['x', '+ 2y', '+ az', '= 4'], ['2x', '- y', '+ 3z', '= b'], ['3x', '- 4y', '+ 2z', '= 2']], ['(L_1)', '(L_2)', '(L_3)'])}`,
    indice: 'Le paramètre $a$ est dans un coefficient : la valeur critique est celle qui annule le pivot de $z$ à la fin.',
    meth: '$L_2 - 2L_1$ et $L_3 - 3L_1$, puis combinaison pour faire apparaître $(a - 4)z$.',
    s: `<ol><li>$L_2 ← L_2 - 2L_1$ : $-5y + (3 - 2a)z = b - 8$.</li><li>$L_3 ← L_3 - 3L_1$ : $-10y + (2 - 3a)z = -10$.</li><li>$L_3 ← L_3 - 2L_2$ : $(a - 4)z = 6 - 2b$.</li></ol>
<ul><li><b>$a ≠ 4$</b> : solution unique. $z = frac{2(3 - b)}{a - 4}$, $y = frac{3ab - 4a - 2b - 14}{5(a - 4)}$ et $x = frac{4ab - 2a + 4b - 52}{5(a - 4)}$.</li>
<li><b>$a = 4$</b> : la dernière ligne est $0 = 6 - 2b$.
<ul><li>$b ≠ 3$ : <b>impossible</b>, $S = ∅$.</li>
<li>$b = 3$ : infinité de solutions : $z = t$, $y = 1 - t$ (de $-5y - 5z = -5$), $x = 4 - 2y - 4z = 2 - 2t$. $S = \\{(2 - 2t, 1 - t, t) | t ∈ ℝ\\}$.</li></ul></li></ul>
<p>Contrôle de la solution générale avec $a = 0$, $b = 0$ : $(x, y, z) = (frac{13}{5}, frac{7}{10}, -frac{3}{2})$ vérifie bien les trois équations.</p>` }),
  X('Exercice 4.1', { id: 's4-4', niv: 1, src: 'TD 3 · ex. 4.1', q: `<p>Résoudre :</p>${ls([['x', '+ y', '+ 2z', '= 3'], ['x', '+ 2y', '+ z', '= 1'], ['2x', '+ y', '+ z', '= 0']])}`,
    indice: '$L_2 - L_1$ et $L_3 - 2L_1$ donnent deux équations en $y, z$.',
    meth: 'Pivot de Gauss classique.',
    s: `<ol><li>$L_2 ← L_2 - L_1$ : $y - z = -2$.</li><li>$L_3 ← L_3 - 2L_1$ : $-y - 3z = -6$.</li><li>$L_3 ← L_3 + L_2$ : $-4z = -8$, donc $z = 2$.</li></ol><p>$y = -2 + z = 0$ ; $x = 3 - y - 2z = -1$. $S = \\{(-1, 0, 2)\\}$.</p>` }),
  X('Exercice 4.2', { id: 's4-5', niv: 1, src: 'TD 3 · ex. 4.2', q: `<p>Résoudre dans $ℝ^3$ :</p>${ls([['x', '+ y', '+ 2z', '= 3'], ['x', '+ 2y', '+ z', '= 1']])}`,
    indice: '2 équations, 3 inconnues : variable libre.',
    meth: '$L_2 - L_1$ puis paramétrer par $z = t$.',
    s: `<p>$L_2 ← L_2 - L_1$ : $y - z = -2$, donc $y = -2 + z$. Puis $x = 3 - y - 2z = 5 - 3z$.</p><p>$S = \\{(5 - 3t, -2 + t, t) | t ∈ ℝ\\}$ : une droite de l’espace.</p>` }),
  X('Exercice 4.3', { id: 's4-6', niv: 2, src: 'TD 3 · ex. 4.3', q: `<p>Discuter selon le paramètre réel $m$ :</p>${ls([['3x', '+ y', '- z', '= 1'], ['x', '- 2y', '+ 2z', '= m'], ['x', '+ y', '- z', '= 1']])}`,
    indice: '$L_1 - L_3$ élimine presque tout.',
    meth: 'Chercher la ligne qui impose une condition sur $m$.',
    s: `<p>$L_1 - L_3$ : $2x = 0$, donc $x = 0$. Il reste $y - z = 1$ (par $L_3$) et, par $L_2$, $-2y + 2z = m$, soit $y - z = -frac{m}{2}$.</p>
<p>Les deux conditions sur $y - z$ sont compatibles si, et seulement si, $1 = -frac{m}{2}$, c’est-à-dire $m = -2$.</p><ul>
<li><b>$m ≠ -2$</b> : $S = ∅$.</li>
<li><b>$m = -2$</b> : $x = 0$, $y = 1 + z$, $z$ libre. $S = \\{(0, 1 + t, t) | t ∈ ℝ\\}$.</li></ul>` }),
  X('Exercice 5', { id: 's4-7', niv: 2, src: 'Entraînement', q: `<p>Pour quelles valeurs du réel $m$ le système suivant a-t-il une solution unique ? ${'$'}x + my = 1${'$'} ; ${'$'}mx + y = 1${'$'}. Donner la solution dans ce cas.</p>`,
    indice: '$L_2 ← L_2 - mL_1$ donne un coefficient $1 - m^2$.',
    meth: 'Factoriser $1 - m^2 = (1 - m)(1 + m)$ et discuter.',
    s: `<p>$L_2 ← L_2 - mL_1$ : $(1 - m^2)y = 1 - m$, soit $(1 - m)(1 + m)y = 1 - m$.</p><ul>
<li><b>$m ∉ \\{-1, 1\\}$</b> : $y = frac{1}{1 + m}$, puis $x = 1 - my = frac{1}{1 + m}$ : solution unique $(frac{1}{1 + m}, frac{1}{1 + m})$.</li>
<li><b>$m = 1$</b> : $0 = 0$ ; les deux équations sont identiques : $x + y = 1$, une infinité de solutions.</li>
<li><b>$m = -1$</b> : $0 × y = 2$ : impossible, $S = ∅$.</li></ul>` })
]
}
]
};
