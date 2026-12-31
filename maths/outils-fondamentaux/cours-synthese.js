/* Contenu du cours — synthèse et préparation au DS (TD 8 de R1.07). Écrit avec les outils de maths/lib.js.
   Cette partie porte l’identifiant « revision » : c’est celle que la page de révisions utilise pour mélanger tous les chapitres. */
COURS.revision = {
id: 'revision', nom: 'Synthèse et DS', page: 'revision.html', partie: 'Chapitre 2 · Synthèse', titre: 'Synthèse et préparation au Devoir Surveillé',
hero: 'Tout le module, mélangé : méthodes-types, exercices de DS et interro blanche',
lead: 'Une fiche « que faire quand… », des exercices de synthèse dans le style du DS (systèmes à paramètre, inversion, polynôme annulateur, puissances) et un sujet d’interrogation avec un chronomètre. Les QCM, cartes, exercices et calculateurs couvrent ici <b>tous</b> les chapitres.',
outils: ['gauss', 'prod', 'puiss', 'inv', 'binom'],
pieges: [
  ['Refaire un pivot inutile', 'Si $A^{-1}$ a été calculée à la question 1, la question 2 se fait par $X = A^{-1}B$, sans nouveau pivot.'],
  ['L’ordre de la multiplication', '$AX = B ⇒ X = A^{-1}B$ (jamais $BA^{-1}$).'],
  ['Le facteur 1/(ad − bc)', 'Dans la formule $2 × 2$, penser à diviser chaque coefficient ou à laisser la fraction en facteur global.'],
  ['Binôme sans commutation', 'Écrire « $AB = BA$ » avant d’appliquer la formule du binôme.']
],
chapitres: [
{
id: 'v1', court: 'Que faire quand… (méthodes)', titre: 'Les méthodes-types : que faire quand… ?', duree: '45 min',
resume: 'Un mémento : à chaque type d’énoncé, l’outil du cours à sortir, et les trois pièges d’examen les plus coûteux.',
intro: 'Réviser, ce n’est pas relire : c’est <b>reconnaître le type d’exercice</b> et savoir quel outil sortir. Ce mémento relie chaque énoncé typique à la méthode du cours — et au chapitre où la retrouver.',
objectifs: [
  'associer un <b>type d’énoncé</b> à l’<b>outil</b> adapté ;',
  'suivre la <b>checklist du binôme de Newton</b> ;',
  'éviter les <b>3 pièges d’examen</b> les plus coûteux en points.'
],
prerequis: ['Avoir vu au moins une fois les chapitres 1 à 12.'],
sections: [
{ t: 'Systèmes linéaires : que faire quand…', h: `
${tt(['L’énoncé demande de…', 'Pense à…', 'Chapitre'], [
  ['résoudre un petit système $2 × 2$', 'substitution (coefficient ±1) ou combinaison linéaire', 'Systèmes 1'],
  ['décrire une droite d’intersection de deux plans', 'variable libre $t$, exprimer les autres en fonction de $t$', 'Systèmes 2'],
  ['résoudre un système échelonné', 'remontée de bas en haut', 'Systèmes 2'],
  ['résoudre un système quelconque sans paramètre', 'pivot de Gauss ; permuter pour un pivot ±1 ; chercher $0 = c$', 'Systèmes 3'],
  ['conclure « pas de solution »', 'une ligne $0 = c$ avec $c ≠ 0$', 'Systèmes 3'],
  ['résoudre avec un paramètre $m$', 'équations sans $m$ en haut, factoriser, valeurs critiques, disjonction de cas', 'Systèmes 4'],
  ['donner une condition sur $a$ ou $b$', 'compatibilité : la ligne $0 = text{une expression}$ doit être nulle', 'Systèmes 4']], { raw: true, plain: true })}` },

{ t: 'Matrices et inverses : que faire quand…', h: `
${tt(['L’énoncé demande de…', 'Pense à…', 'Chapitre'], [
  ['dire si $AB$ existe', 'colonnes de $A$ = lignes de $B$ ; $(n×p)(p×q) → (n×q)$', 'Matrices 2'],
  ['calculer $AB$', 'ligne $i$ de $A$ × colonne $j$ de $B$, additionner', 'Matrices 2'],
  ['simplifier $AB = AC$ ou développer $(A + B)^2$', 'jamais barrer ; $AB ≠ BA$ ; $A^2 + AB + BA + B^2$', 'Matrices 2'],
  ['inverser une matrice $2 × 2$', '$ad - bc ≠ 0$ et $frac{1}{ad - bc}mat{d,-b;-c,a}$', 'Inversion 1'],
  ['inverser une matrice diagonale', 'inverser chaque terme diagonal', 'Inversion 2'],
  ['inverser sans pivot grâce à une relation', 'polynôme annulateur $A^2 + αA + βI = 0$ avec $β ≠ 0$', 'Inversion 2'],
  ['inverser une matrice $3 × 3$ ou plus', 'Gauss-Jordan $(A | I) → (I | A^{-1})$ ; contrôler $A × A^{-1}$', 'Inversion 3'],
  ['résoudre $AX = B$ avec $A^{-1}$ déjà connue', '$X = A^{-1}B$, <b>sans refaire de pivot</b>', 'Inversion 4'],
  ['tester si $A$ dépendant de $α$ est inversible', '$ad - bc$ factorisé, valeurs critiques', 'Inversion 2']], { raw: true, plain: true })}` },

{ t: 'Binôme de Newton et puissances : checklist', h: `
${bMeth('Checklist avant d’appliquer la formule du binôme de Newton', `${steps(['<b>Vérifier</b> que les deux matrices commutent ($AB = BA$). Rappel : $I_n$ et les matrices scalaires $λI_n$ commutent avec toutes les matrices.', '<b>Calculer</b> les premières puissances de la matrice nilpotente ($N^2$, $N^3$…) jusqu’à trouver $N^k = 0$.', '<b>Tronquer</b> la somme à l’indice $k - 1$ et ne pas oublier les coefficients binomiaux $binom{n}{j}$ <b>ni le facteur $λ^{n-j}$</b>.'])}`)}
${tt(['L’énoncé demande…', 'Pense à…'], [
  ['$A^p$ pour toute valeur de $p$', 'conjecture sur $A^2, A^3$ puis récurrence ; ou $A = λI + N$ et binôme'],
  ['$A^p$ avec une relation $A^2 = 2A$', 'récurrence : $A^p = 2^{p-1}A$'],
  ['développer $(a + b)^n$', 'ligne $n$ du triangle de Pascal, signes alternés pour $(a - b)^n$'],
  ['simplifier $frac{n!}{(n-2)!}$', '$n(n - 1)$ : dérouler la plus grande factorielle']], { raw: true, plain: true })}` },

{ t: 'Les pièges d’examen les plus coûteux', h: `
${bTrap('Piège n° 1 : refaire un pivot complet inutilement', '<p>Si l’énoncé demande d’inverser $A$ à la question 1, puis de résoudre $AX = B$ à la question 2, <b>ne refais pas de pivot de Gauss</b> : calcule simplement le produit $X = A^{-1}B$.</p>')}
${bTrap('Piège n° 2 : inverser l’ordre de la multiplication', '<p>$AX = B ⇒ X = A^{-1}B$, et non $BA^{-1}$ ! La multiplication matricielle n’étant pas commutative, multiplier <b>à gauche</b> par $A^{-1}$ conserve impérativement l’ordre.</p>')}
${bTrap('Piège n° 3 : oublier le facteur 1/(ad − bc)', '<p>En appliquant la formule $2 × 2$, penser à diviser chaque coefficient par $ad - bc$ (ou laisser la fraction en facteur global).</p>')}
${bInfo('Présenter une copie', '<ul><li><b>Justifie</b> chaque étape clé (commutation, valeur critique, pivot non nul).</li><li><b>Écris les formats</b> avant de multiplier des matrices.</li><li><b>Vérifie</b> : remplace dans le système, ou calcule $A × A^{-1}$.</li><li>Dans une discussion, <b>liste tous les cas</b> (régulier et singuliers) et donne $S$ dans chacun.</li></ul>')}
${quick('Tu viens de calculer $A^{-1}$ et on te demande de résoudre $AX = B$. Quelle est la formule ? (écris X=A^-1B)', 'X=A^-1B|X=A^{-1}B|A^-1B|X=A-1B', 'On multiplie à gauche : $X = A^{-1}B$. Refaire un pivot serait une perte de temps.')}` }
],
retenir: [
  'Systèmes sans paramètre : Gauss, permuter pour un pivot ±1, repérer $0 = c$ (impossible) ou colonne sans pivot (variable libre).',
  'Avec paramètre : factoriser, valeurs critiques, cas régulier + cas singuliers.',
  'Produit : formats puis ligne × colonne ; jamais de simplification ; $AB ≠ BA$.',
  'Inverse $2 × 2$ : $ad - bc$ ; $3 × 3$ : Gauss-Jordan ; avec relation : polynôme annulateur ($β ≠ 0$).',
  '$AX = B$ : $X = A^{-1}B$ sans pivot ; binôme : <b>commutation</b>, nilpotence, troncature, $λ^{p-j}$.'
],
quiz: [
  Q('Un système a une ligne 0 = 7 après échelonnement. Il est…', ['impossible', 'à solution unique', 'à infinité de solutions', 'échelonné réduit'], 'Contradiction : S = ∅.'),
  Q('Dans une discussion avec paramètre m, on ne divise jamais par…', ['une expression en m sans discussion préalable', 'un nombre entier', 'le pivot 1', 'm quand m = 5'], 'Si elle peut s’annuler, il faut traiter ce cas à part.'),
  Q('Le produit AB existe pour A de format 4×3 et B de format…', ['3 × 2', '4 × 3', '2 × 4', '4 × 4'], 'Colonnes de A (3) = lignes de B (3).'),
  Q('(A+B)² = A² + 2AB + B² si…', ['AB = BA', 'toujours', 'A = 0', 'A est inversible'], 'La commutation est nécessaire.'),
  Q('L’inverse de (a b ; c d) existe si…', ['ad − bc ≠ 0', 'a ≠ d', 'bc ≠ 0', 'a + d ≠ 0'], 'Le déterminant ad − bc doit être non nul.'),
  Q('Si A² − 2A + I = 0, alors A⁻¹ =', ['2I − A', 'A − 2I', 'I − A', '2A'], 'A(2I − A) = I.'),
  Q('Avec A⁻¹ connue, pour AX = B on…', ['calcule X = A⁻¹B', 'refait un pivot de Gauss', 'calcule BA⁻¹', 'transpose A'], 'Aucun nouveau pivot.'),
  Q('Dans (A | I), on obtient A⁻¹…', ['dans le bloc de droite à la fin', 'dans le bloc de gauche', 'au milieu', 'à la première ligne'], 'On arrive à (I | A⁻¹).'),
  Q('Pour A = 2I + N avec N² = 0, Aⁿ =', ['2ⁿI + n 2ⁿ⁻¹N', 'I + nN', '2ⁿ N', '2I + nN'], 'Binôme tronqué : λⁿ I + n λⁿ⁻¹ N.'),
  Q('C(n,2) =', ['n(n−1)/2', 'n²', 'n!/2', '2n'], 'n!/(2!(n−2)!) = n(n−1)/2.')
],
cartes: [
  C('Résoudre AX = B quand A⁻¹ est connue', 'X = A⁻¹B, sans nouveau pivot.'),
  C('Condition du binôme matriciel', 'AB = BA.'),
  C('Inverse 2×2', '1/(ad−bc) × (d −b ; −c a).'),
  C('Que faire avec un paramètre m ?', 'Factoriser, valeurs critiques, cas régulier + cas singuliers.'),
  C('Polynôme annulateur', 'A² + αA + βI = 0, β ≠ 0 ⟹ A⁻¹ = −(A + αI)/β.'),
  C('Trois pièges d’examen', 'Pivot inutile ; ordre de A⁻¹B ; facteur 1/(ad−bc).')
],
exos: []
},

{
id: 'v2', court: 'Exercices de synthèse (DS)', titre: 'Exercices de synthèse dans le style du DS', duree: '2 h',
resume: 'Les exercices 2 à 4 du TD 8 et trois exercices d’entraînement : système à paramètre, inversion et résolution matricielle, équation matricielle, puissances par relation.',
intro: 'Voici des exercices de <b>niveau DS</b>. Fais-les <b>sur papier d’abord</b>, en rédigeant tout. L’exercice 1 du TD 8 (coefficients binomiaux, $(a + b)^5$ et $T = 2I_3 + N$) est dans les chapitres 7 et 8 ; ici, les quatre autres thèmes.',
objectifs: ['résoudre un <b>système à paramètre</b> dans le style DS ;', 'enchaîner <b>inversion puis résolution</b> ;', 'exploiter une <b>relation matricielle</b> ;', 'rédiger des solutions <b>rigoureuses et vérifiées</b>.'],
prerequis: ['Tous les chapitres précédents.'],
sections: [
{ t: 'Comment aborder un exercice de DS', h: `
${bMeth('Un plan en quatre temps', `${steps(['<b>Lire</b> tout l’énoncé : repérer les liens entre les questions (la question 3 réutilise souvent la 1).', '<b>Identifier</b> le type (système, produit, inverse, puissance) avec le mémento.', '<b>Rédiger</b> : opérations notées ($L_2 ← L_2 - L_1$), formats, justification de la commutation.', '<b>Vérifier</b> : remplacer dans l’énoncé, ou refaire un produit de contrôle.'])}`)}
${bRem('Un indice sur les enchaînements', '<p>Quand un énoncé dit « <i>en déduire</i> », c’est que la question précédente donne l’outil (une inverse, une relation $A^2 - 10A + I = 0$…). Utilise-le : tout refaire à la main est une perte de temps, et la question perd son sens.</p>')}` }
],
retenir: [
  '« En déduire » : on <b>réutilise</b> le résultat précédent (inverse, relation, formule).',
  'Toujours vérifier dans l’énoncé de départ.',
  'Penser aux pièges : ordre de $A^{-1}B$, facteur $frac{1}{ad - bc}$, commutation avant le binôme.'
],
quiz: [
  Q('Un exercice demande A⁻¹ puis « en déduire la solution de AX = B ». Il faut…', ['calculer A⁻¹B', 'refaire un pivot', 'calculer BA⁻¹', 'transposer'], 'On réutilise A⁻¹.'),
  Q('Dans le système S_m (TD 8 ex. 2), les valeurs critiques sont…', ['m = 3 et m = −2', 'm = 1 et m = 2', 'm = 0', 'm = 5'], '(m − 3)(m + 2) z = (m − 3).'),
  Q('Pour m = −2 dans S_m, le système est…', ['impossible', 'à solution unique', 'à infinité de solutions', 'échelonné'], '0 × z = −5 : contradiction.'),
  Q('A = (7 5 ; 4 3) a pour inverse…', ['(3 −5 ; −4 7)', '(3 5 ; 4 7)', '(−3 5 ; 4 −7)', '(7 −5 ; −4 3)'], 'δ = 21 − 20 = 1 ; on échange 7 et 3, on change le signe de 5 et 4.'),
  Q('Si A² − 10A + I = 0, alors A⁻¹ =', ['10I − A', 'A − 10I', '10A − I', 'I − 10A'], 'A(10I − A) = I.'),
  Q('Avec A² = 10A − I, A³ s’écrit…', ['99A − 10I', '10A − I', '100A − I', 'A − 10I'], 'A³ = 10A² − A = 10(10A − I) − A = 99A − 10I.')
],
cartes: [
  C('« En déduire » dans un énoncé', 'Réutiliser un résultat précédent plutôt que tout refaire.'),
  C('S_m du TD 8 : valeurs critiques', 'm = 3 (infinité de solutions) et m = −2 (impossible).'),
  C('Si A² − 10A + I = 0', 'A⁻¹ = 10I − A.'),
  C('A³ si A² = 10A − I', 'A³ = 99A − 10I.')
],
exos: [
  X('Exercice 2 (type DS1)', { id: 'v2-1', niv: 3, src: 'TD 8 · ex. 2', q: `<p>On considère le système linéaire suivant où $m ∈ ℝ$ désigne un paramètre réel :</p>${ls([['x', '+ y', '- z', '= 1'], ['x', '+ 2y', '+ mz', '= 2'], ['2x', '+ my', '+ 2z', '= 3']], ['(L_1)', '(L_2)', '(L_3)'])}<ol><li>Appliquer l’algorithme du pivot de Gauss en conservant $L_1$ intacte.</li><li>Déterminer les valeurs critiques de $m$ pour lesquelles le système change de nature.</li><li>Discuter, selon les valeurs du paramètre $m$, le nombre de solutions et préciser l’ensemble $S$ dans chaque cas.</li></ol>`,
    indice: 'Après $L_2 - L_1$ et $L_3 - 2L_1$, utilise $L_2$ comme pivot (coefficient de $y$ égal à 1).',
    meth: 'Éliminer $x$, puis éliminer $y$ de $L_3$ avec $L_3 - (m - 2)L_2$ ; factoriser le coefficient de $z$.',
    s: `<ol><li>$L_1$ reste inchangée. $L_2 ← L_2 - L_1$ : $y + (m + 1)z = 1$. $L_3 ← L_3 - 2L_1$ : $(m - 2)y + 4z = 1$. Puis $L_3 ← L_3 - (m - 2)L_2$ :
$$[4 - (m - 2)(m + 1)]z = 1 - (m - 2)$$
Or $4 - (m - 2)(m + 1) = 4 - m^2 + m + 2 = -m^2 + m + 6 = -(m - 3)(m + 2)$ et $1 - (m - 2) = 3 - m = -(m - 3)$. On obtient <b>$(m - 3)(m + 2)z = m - 3$</b>.</li>
<li><b>Valeurs critiques</b> : $m = 3$ et $m = -2$.</li>
<li><ul><li><b>$m ∉ \\{3, -2\\}$</b> : $z = frac{m - 3}{(m - 3)(m + 2)} = frac{1}{m + 2}$, puis $y = 1 - (m + 1)z = frac{1}{m + 2}$ et $x = 1 - y + z = 1$. Solution unique : $S = \\{(1, frac{1}{m + 2}, frac{1}{m + 2})\\}$.</li>
<li><b>$m = 3$</b> : l’équation devient $0 = 0$ : il reste $y + 4z = 1$ avec $z$ libre : $y = 1 - 4z$ et $x = 1 - y + z = 5z$. $S = \\{(5z, 1 - 4z, z) | z ∈ ℝ\\}$ : infinité de solutions (une droite).</li>
<li><b>$m = -2$</b> : l’équation devient $0 × z = -5$ : impossible, $S = ∅$.</li></ul></li></ol>
<p><b>Vérification</b> avec $m = 0$ : $(1, frac{1}{2}, frac{1}{2})$ vérifie $L_2 : 1 + 1 + 0 = 2$ ✓ et $L_3 : 2 + 0 + 1 = 3$ ✓.</p>` }),
  X('Exercice 3 (type DS2)', { id: 'v2-2', niv: 3, src: 'TD 8 · ex. 3', q: `<p>Soit $A = mat{1,2,1;2,5,4;1,1,0}$.</p><ol><li>À l’aide de Gauss-Jordan sur $(A | I_3)$, prouver que $A$ est inversible et déterminer $A^{-1}$.</li><li>Exprimer sous forme matricielle le système : $x + 2y + z = 1$ ; $2x + 5y + 4z = -2$ ; $x + y = 3$.</li><li>En déduire la solution unique de ce système <b>sans refaire de pivot</b>, uniquement à l’aide de $A^{-1}$.</li></ol>`,
    indice: 'Après $L_2 - 2L_1$ et $L_3 - L_1$, un pivot égal à 1 se trouve en $L_2$.',
    meth: 'Gauss-Jordan puis $X = A^{-1}B$.',
    s: `<ol><li>$(A | I) = mat{1,2,1|1,0,0;2,5,4|0,1,0;1,1,0|0,0,1}$.
<br>$L_2 ← L_2 - 2L_1$ et $L_3 ← L_3 - L_1$ : $mat{1,2,1|1,0,0;0,1,2|-2,1,0;0,-1,-1|-1,0,1}$.
<br>$L_3 ← L_3 + L_2$ : $mat{1,2,1|1,0,0;0,1,2|-2,1,0;0,0,1|-3,1,1}$ : les trois pivots valent 1, <b>$A$ est inversible</b>.
<br>$L_2 ← L_2 - 2L_3$ : $0, 1, 0 | 4, -1, -2$ ; $L_1 ← L_1 - L_3$ : $1, 2, 0 | 4, -1, -1$ ; $L_1 ← L_1 - 2L_2$ : $1, 0, 0 | -4, 1, 3$. Donc $$A^{-1} = mat{-4,1,3;4,-1,-2;-3,1,1}$$
Contrôle : première ligne de $A$ fois $A^{-1}$ : $(-4 + 8 - 3, 1 - 2 + 1, 3 - 4 + 1) = (1, 0, 0)$ ✓.</li>
<li>$AX = B$ avec $X = mat{x;y;z}$ et $B = mat{1;-2;3}$.</li>
<li>Comme $A$ est inversible, $$X = A^{-1}B = mat{-4,1,3;4,-1,-2;-3,1,1}mat{1;-2;3} = mat{-4 - 2 + 9;4 + 2 - 6;-3 - 2 + 3} = mat{3;0;-2}$$ Solution unique : $(x, y, z) = (3, 0, -2)$. Vérification : $3 + 0 - 2 = 1$ ✓ ; $6 + 0 - 8 = -2$ ✓ ; $3 + 0 = 3$ ✓.</li></ol>` }),
  X('Exercice 4 (type DS2)', { id: 'v2-3', niv: 2, src: 'TD 8 · ex. 4', q: `<p>On considère $A = mat{7,5;4,3}$.</p><ol><li>Donner directement $A^{-1}$ avec la formule du cours pour les matrices d’ordre 2.</li><li>Vérifier par le calcul direct que $A$ satisfait $A^2 - 10A + I_2 = 0$.</li><li>En isolant $I_2$ dans l’équation précédente, retrouver $A^{-1}$ par factorisation.</li><li>Exprimer $A^3$ sous la forme $αA + βI_2$ où $α, β ∈ ℝ$, puis expliciter tous les coefficients de $A^3$.</li></ol>`,
    indice: 'Question 4 : $A^2 = 10A - I$, donc $A^3 = A × A^2$.',
    meth: 'Formule $2 × 2$ ; calcul de $A^2$ ; polynôme annulateur ; réduction des puissances.',
    s: `<ol><li>$ad - bc = 21 - 20 = 1$, donc $A^{-1} = mat{3,-5;-4,7}$.</li>
<li>$A^2 = mat{49 + 20,35 + 15;28 + 12,20 + 9} = mat{69,50;40,29}$. Alors $A^2 - 10A + I = mat{69 - 70 + 1,50 - 50;40 - 40,29 - 30 + 1} = mat{0,0;0,0}$ ✓.</li>
<li>De $A^2 - 10A + I = 0$ : $I = 10A - A^2 = A(10I - A)$, donc $A^{-1} = 10I - A = mat{10 - 7,-5;-4,10 - 3} = mat{3,-5;-4,7}$ ✓ (comme à la question 1).</li>
<li>$A^2 = 10A - I$, donc $A^3 = A × A^2 = 10A^2 - A = 10(10A - I) - A = 99A - 10I$. Explicitement : $$A^3 = mat{693 - 10,495;396,297 - 10} = mat{683,495;396,287}$$ Contrôle : $A × A^2 = mat{7×69 + 5×40,7×50 + 5×29;4×69 + 3×40,4×50 + 3×29} = mat{683,495;396,287}$ ✓.</li></ol>` }),
  X('Exercice 5', { id: 'v2-4', niv: 2, src: 'Entraînement', q: `<p>Soit $A_m = mat{1,m;m,1}$ avec $m ∈ ℝ$.</p><ol><li>Pour quelles valeurs de $m$ la matrice $A_m$ est-elle inversible ? Calculer $A_m^{-1}$.</li><li>Résoudre $A_mX = mat{1;1}$ pour $m ∉ \\{-1, 1\\}$.</li></ol>`,
    indice: '$ad - bc = 1 - m^2$.',
    meth: 'Déterminant factorisé ; $X = A^{-1}B$.',
    s: `<ol><li>$ad - bc = 1 - m^2 = (1 - m)(1 + m)$. $A_m$ est inversible si, et seulement si, $m ∉ \\{-1, 1\\}$, et $$A_m^{-1} = frac{1}{1 - m^2}mat{1,-m;-m,1}$$</li>
<li>$X = A_m^{-1}mat{1;1} = frac{1}{1 - m^2}mat{1 - m;1 - m} = frac{1}{1 + m}mat{1;1}$ (on simplifie par $1 - m ≠ 0$). C’est le résultat de l’exercice 5 du chapitre 4, retrouvé ici avec l’inverse.</li></ol>` }),
  X('Exercice 6', { id: 'v2-5', niv: 3, src: 'Entraînement', q: `<p>Soit $A = mat{1,-1;-1,1}$.</p><ol><li>Calculer $A^2$ et la comparer à $A$. $A$ est-elle inversible ?</li><li>Démontrer par récurrence que $A^p = 2^{p-1}A$ pour tout $p ∈ ℕ^*$.</li></ol>`,
    indice: '$A^2 = 2A$ : un multiple de $A$.',
    meth: 'Calcul direct, puis récurrence avec $A^{p+1} = A^pA$.',
    s: `<ol><li>$A^2 = mat{2,-2;-2,2} = 2A$. Donc $A(A - 2I) = 0$ avec $A ≠ 0$ et $A - 2I = mat{-1,-1;-1,-1} ≠ 0$ : $A$ est un diviseur de zéro, donc <b>non inversible</b> (aussi : $ad - bc = 1 - 1 = 0$).</li>
<li><b>Initialisation</b> ($p = 1$) : $2^0A = A$ ✓. <b>Hérédité</b> : si $A^p = 2^{p-1}A$, alors $A^{p+1} = A^pA = 2^{p-1}A^2 = 2^{p-1} × 2A = 2^pA$. <b>Conclusion</b> : vraie pour tout $p ≥ 1$. (Par exemple $A^3 = 4A$.)</li></ol>` })
]
},

{
id: 'v3', court: 'Interro blanche', titre: 'Sujet d’interrogation blanche', duree: '45 min',
resume: 'Un sujet complet couvrant systèmes à paramètre, puissances par le binôme, inversion et polynôme annulateur, à faire en temps limité.',
intro: 'Mets-toi en <b>conditions d’examen</b> : un brouillon, un stylo, aucun cours, et le chronomètre ci-dessous. Chaque exercice est donné avec sa correction détaillée (indice, méthode, correction). Compte tes points honnêtement.',
objectifs: ['gérer son <b>temps</b> sur un sujet complet ;', 'rédiger de façon <b>rigoureuse</b> ;', 'repérer ses <b>points faibles</b>.'],
prerequis: ['Avoir révisé les chapitres 1 à 12.'],
sections: [
{ t: 'Conditions de l’épreuve', h: `
<p><b>Durée : 45 minutes</b> · barème indicatif sur 20 points : exercice 1 (6 pts), exercice 2 (5 pts), exercice 3 (6 pts), exercice 4 (3 pts). Calculatrice autorisée seulement pour vérifier (comme l’outil « Calculateurs »), jamais pour remplacer les étapes.</p>
${demo('timer', {}, 'Chronomètre d’entraînement : 45 minutes')}
${bInfo('Après le temps imparti', '<p>Compare avec la correction, note chaque erreur, classe-la : <b>calcul</b> (signe, fraction), <b>méthode</b> (mauvais outil), <b>rédaction</b> (commutation oubliée, cas non traités). Refais les exercices ratés une semaine plus tard.</p>')}` }
],
retenir: ['Gérer le temps : commencer par ce qui est sûr, ne pas rester bloqué plus de 10 minutes.', 'Rédiger : opérations notées, justification, vérification.'],
quiz: [],
cartes: [],
exos: [
  X('Exercice 1 (6 pts)', { id: 'v3-1', niv: 3, src: 'Interro blanche', q: `<p>Discuter selon les valeurs des réels $a$ et $b$ le système :</p>${ls([['x', '+ y', '+ z', '= 2'], ['x', '- y', '+ 2z', '= 1'], ['2x', '', '+ az', '= b']], ['(L_1)', '(L_2)', '(L_3)'])}`,
    indice: 'Après $L_2 - L_1$ et $L_3 - 2L_1$, compare les deux dernières lignes en $y$ et $z$.',
    meth: 'Le paramètre $a$ est dans le coefficient de $z$ ; $b$ dans le second membre : condition de compatibilité si $a = 3$.',
    s: `<ol><li>$L_2 ← L_2 - L_1$ : $-2y + z = -1$.</li><li>$L_3 ← L_3 - 2L_1$ : $-2y + (a - 2)z = b - 4$.</li><li>$L_3 ← L_3 - L_2$ : $(a - 3)z = b - 3$.</li></ol>
<ul><li><b>$a ≠ 3$</b> : $z = frac{b - 3}{a - 3}$, puis $y = frac{1 + z}{2}$ (de $L_2$) et $x = 2 - y - z = frac{3(1 - z)}{2}$. Solution unique.</li>
<li><b>$a = 3$ et $b ≠ 3$</b> : $0 = b - 3 ≠ 0$ : $S = ∅$.</li>
<li><b>$a = 3$ et $b = 3$</b> : $0 = 0$ ; $z = t$ libre : $y = frac{1 + t}{2}$, $x = frac{3(1 - t)}{2}$. $S = \\{(frac{3(1 - t)}{2}, frac{1 + t}{2}, t) | t ∈ ℝ\\}$ : infinité de solutions.</li></ul>
<p>Contrôle pour $a = 0$, $b = 0$ : $z = 1$, $y = 1$, $x = 0$ : $0 + 1 + 1 = 2$ ✓, $0 - 1 + 2 = 1$ ✓, $0 + 0 = 0$ ✓.</p>` }),
  X('Exercice 2 (5 pts)', { id: 'v3-2', niv: 3, src: 'Interro blanche', q: `<p>Soit $M = mat{1,1,0;0,1,1;0,0,1}$.</p><ol><li>Écrire $M = I_3 + N$ et calculer $N^2$, $N^3$.</li><li>Justifier que le binôme de Newton s’applique.</li><li>En déduire $M^p$ pour tout $p ∈ ℕ^*$.</li></ol>`,
    indice: '$N = mat{0,1,0;0,0,1;0,0,0}$ : $N^2$ n’a qu’un coefficient non nul.',
    meth: 'Nilpotence d’indice 3 ⇒ binôme tronqué à 3 termes.',
    s: `<ol><li>$N = M - I_3 = mat{0,1,0;0,0,1;0,0,0}$, $N^2 = mat{0,0,1;0,0,0;0,0,0}$, $N^3 = 0$ : $N$ est nilpotente d’indice 3.</li>
<li>$I_3$ commute avec toute matrice : $I_3N = N = NI_3$. La formule du binôme est applicable.</li>
<li>$M^p = ∑_{k=0}^{2} binom{p}{k}N^k = I + pN + frac{p(p - 1)}{2}N^2 = mat{1,p,frac{p(p-1)}{2};0,1,p;0,0,1}$ (pour $p ≥ 2$, et la formule reste vraie pour $p = 1$). Contrôle $p = 2$ : $M^2 = mat{1,2,1;0,1,2;0,0,1}$ ✓.</li></ol>` }),
  X('Exercice 3 (6 pts)', { id: 'v3-3', niv: 3, src: 'Interro blanche', q: `<p>Soit $A = mat{1,2,3;0,1,4;5,6,0}$.</p><ol><li>Calculer $A^{-1}$ par Gauss-Jordan.</li><li>En déduire la solution du système $x + 2y + 3z = 1$ ; $y + 4z = 0$ ; $5x + 6y = 2$.</li></ol>`,
    indice: 'Commence par $L_3 ← L_3 - 5L_1$ puis $L_3 ← L_3 + 4L_2$ : le pivot vaut 1.',
    meth: 'Gauss-Jordan puis $X = A^{-1}B$.',
    s: `<ol><li>$(A | I) = mat{1,2,3|1,0,0;0,1,4|0,1,0;5,6,0|0,0,1}$. $L_3 ← L_3 - 5L_1$ : $0, -4, -15 | -5, 0, 1$. $L_3 ← L_3 + 4L_2$ : $0, 0, 1 | -5, 4, 1$. $L_2 ← L_2 - 4L_3$ : $0, 1, 0 | 20, -15, -4$. $L_1 ← L_1 - 3L_3$ : $1, 2, 0 | 16, -12, -3$. $L_1 ← L_1 - 2L_2$ : $1, 0, 0 | -24, 18, 5$. $$A^{-1} = mat{-24,18,5;20,-15,-4;-5,4,1}$$</li>
<li>$AX = B$ avec $B = mat{1;0;2}$ : $X = A^{-1}B = mat{-24 + 10;20 - 8;-5 + 2} = mat{-14;12;-3}$. Vérification : $-14 + 24 - 9 = 1$ ✓ ; $12 - 12 = 0$ ✓ ; $-70 + 72 = 2$ ✓.</li></ol>` }),
  X('Exercice 4 (3 pts)', { id: 'v3-4', niv: 2, src: 'Interro blanche', q: `<p>Soit $A = mat{3,2;-1,0}$. Montrer que $A^2 - 3A + 2I_2 = 0$. En déduire que $A$ est inversible, donner $A^{-1}$ puis exprimer $A^3$ sous la forme $αA + βI_2$.</p>`,
    indice: '$A^2 = mat{7,6;-3,-2}$.',
    meth: 'Polynôme annulateur avec $β = 2 ≠ 0$.',
    s: `<p>$A^2 = mat{9 - 2,6;-3,-2} = mat{7,6;-3,-2}$ et $A^2 - 3A + 2I = mat{7 - 9 + 2,6 - 6;-3 + 3,-2 + 2} = 0$ ✓.</p><p>Alors $A(3I - A) = 2I$ et $β = 2 ≠ 0$ : $A$ est inversible, $$A^{-1} = frac{1}{2}(3I - A) = frac{1}{2}mat{0,-2;1,3} = mat{0,-1;frac{1}{2},frac{3}{2}}$$ (même valeur avec la formule : $ad - bc = 2$ ✓).</p><p>$A^2 = 3A - 2I$ donc $A^3 = 3A^2 - 2A = 3(3A - 2I) - 2A = 7A - 6I = mat{15,14;-7,-6}$.</p>` })
]
}
]
};
