/* Contenu du cours — calcul matriciel (TD 4 et 5 de R1.07). Écrit avec les outils de maths/lib.js. */
COURS.matrices = {
id: 'matrices', nom: 'Calcul matriciel', page: 'matrices.html', partie: 'Sous-chapitre 2.2', titre: 'Matrices, produit, factorielles, binôme et puissances',
hero: 'Le langage des matrices : produit, pièges, binôme de Newton et puissances',
lead: 'Cinq leçons : découvrir les matrices et leurs opérations, maîtriser le produit (et ses pièges), réviser les factorielles et le binôme de Newton, calculer des puissances de matrices par récurrence et par le binôme matriciel, puis passer à la pratique en Python et NumPy jusqu’au chiffrement de Hill.',
outils: ['prod', 'puiss', 'binom', 'hill', 'numpy'],
pieges: [
  ['Le produit n’est pas commutatif', 'En général $AB ≠ BA$ (et l’un des deux peut même ne pas exister).'],
  ['Barrer une matrice', '$AB = AC$ n’autorise pas à conclure $B = C$ ; et $AB = 0$ n’impose pas $A = 0$ ou $B = 0$.'],
  ['Le binôme sans commutation', '$(A + B)^2 = A^2 + AB + BA + B^2$ ; la formule du binôme n’est valable que si $AB = BA$.']
],
chapitres: [
{
id: 'm1', court: 'Matrices : types et opérations', titre: 'Matrices : définition, types remarquables, somme et produit par un réel', duree: '1 h',
resume: 'Un tableau de nombres à $n$ lignes et $p$ colonnes. On apprend à lire un format, reconnaître les matrices particulières, additionner et multiplier par un réel, et construire une matrice à partir d’une formule $a_{ij}$.',
intro: 'Une image est un tableau de pixels, une table de base de données est un tableau de valeurs, un graphe se résume à un tableau « qui est relié à qui ». Les <b>matrices</b> sont ce langage commun du « tableau de nombres ». Dans ce chapitre on se familiarise avec les <b>notations</b> : c’est le plus important pour ne pas se tromper ensuite.',
objectifs: [
  'lire le <b>format</b> $n × p$ d’une matrice et repérer un coefficient $a_{ij}$ (ligne $i$, colonne $j$) ;',
  'reconnaître les matrices <b>colonne, ligne, carrée, diagonale, identité, triangulaire, nulle</b> ;',
  'calculer une <b>somme</b> et un <b>produit par un réel</b> ;',
  'construire une matrice à partir d’une <b>formule indicée</b> $a_{ij}$.'
],
prerequis: ['Les systèmes linéaires (chapitres 1 à 4).', 'Les indices et les sommes simples.'],
sections: [
{ t: 'Qu’est-ce qu’une matrice ?', h: `
${bDef('Matrice et coefficients', `<p>Soient $n, p ∈ ℕ^*$. Une <b>matrice</b> $A$ de taille (ou format) $n × p$ à coefficients réels est un tableau rectangulaire à <b>$n$ lignes et $p$ colonnes</b> :</p>
$$A = mat{a_{11},a_{12},⋯,a_{1p};a_{21},a_{22},⋯,a_{2p};⋮,⋮,⋱,⋮;a_{n1},a_{n2},⋯,a_{np}} = (a_{ij})_{1 ≤ i ≤ n, 1 ≤ j ≤ p}$$
<p>On note $ℳ_{n,p}(ℝ)$ l’ensemble de ces matrices.</p>`)}
${bRem('Ligne d’abord, colonne ensuite', '<p>Dans $a_{ij}$, le <b>premier</b> indice est la <b>ligne</b>, le <b>second</b> la <b>colonne</b>. Une matrice $3 × 2$ a 3 lignes et 2 colonnes. Retiens : <i>« les Lignes avant les Colonnes »</i>. Une erreur d’ordre ici fausse tous les produits ensuite.</p>')}
${bEx('Lire une matrice', `<p>$A = mat{4,-1,0;2,3,5}$ est de format $2 × 3$ : $a_{12} = -1$ (ligne 1, colonne 2), $a_{23} = 5$ (ligne 2, colonne 3), $a_{21} = 2$.</p>`)}
${quick('Dans $A = mat{4,-1,0;2,3,5}$, que vaut $a_{22}$ ?', '3', '$a_{22}$ est à la ligne 2, colonne 2 : c’est 3.')}` },

{ t: 'Les familles remarquables', h: `
${bProp('Les matrices à connaître', `${tt(['Nom', 'Définition', 'Exemple'], [
  ['Matrice colonne', '$p = 1$ : $n$ lignes, 1 colonne', '$X = mat{1;-2;5}$'],
  ['Matrice ligne', '$n = 1$ : 1 ligne, $p$ colonnes', '$L = mat{3,0,-1}$'],
  ['Matrice carrée d’ordre $n$', '$n = p$', '$mat{1,2;3,4}$'],
  ['Matrice diagonale', '$a_{ij} = 0$ pour $i ≠ j$', '$mat{2,0,0;0,-1,0;0,0,5}$'],
  ['Matrice identité $I_n$', 'diagonale, tous les termes diagonaux valent 1', '$I_3 = mat{1,0,0;0,1,0;0,0,1}$'],
  ['Triangulaire supérieure', '$a_{ij} = 0$ pour $i > j$ (zéros sous la diagonale)', '$mat{1,4,-2;0,3,7;0,0,2}$'],
  ['Triangulaire inférieure', '$a_{ij} = 0$ pour $i < j$ (zéros au-dessus)', '$mat{1,0,0;5,2,0;-3,4,1}$'],
  ['Matrice nulle $0_{n,p}$', 'tous les coefficients sont nuls', '$mat{0,0;0,0}$']], { raw: true, plain: true })}`)}
${bInfo('Pourquoi ces familles ?', '<p>Elles se calculent plus facilement : le produit de deux diagonales est une diagonale, une triangulaire est inversible si et seulement si sa diagonale ne contient pas de 0 (chapitre 9). Repérer le type, c’est gagner du temps.</p>')}
${quick('La matrice $mat{1,0,0;5,2,0;-3,4,1}$ est… (écris : superieure ou inferieure)', 'inferieure|inférieure|triangulaire inferieure|triangulaire inférieure', 'Les zéros sont <b>au-dessus</b> de la diagonale : elle est triangulaire inférieure.')}` },

{ t: 'Somme et produit par un réel', h: `
${bDef('Somme et multiplication par un scalaire', `<ul><li>Si $A, B ∈ ℳ_{n,p}(ℝ)$ (<b>même format</b>), $(A + B)_{ij} = a_{ij} + b_{ij}$ : on additionne terme à terme.</li>
<li>Si $λ ∈ ℝ$, $(λA)_{ij} = λa_{ij}$ : on multiplie chaque coefficient par $λ$.</li></ul>`)}
${bEx('Un calcul complet', `<p>$A = mat{1,2;3,4}$ et $B = mat{0,1;-1,2}$.</p>
$$A + B = mat{1,3;2,6} ;; terme à terme
2A - 3B = mat{2,4;6,8} - mat{0,3;-3,6} = mat{2,1;9,2} ;; on multiplie, puis on soustrait$$`)}
${bTrap('Formats différents : impossible', '<p>On ne peut additionner que deux matrices de <b>même format</b>. $mat{1,2;3,4}$ ($2 × 2$) et $mat{1,2,3;4,5,6}$ ($2 × 3$) ne s’additionnent pas.</p>')}
${demo('prod', { pdA: '1 2 ; 3 4', pdB: '0 1 ; -1 2' }, 'Pour la suite : l’outil vérifie les formats avant de multiplier')}
${quick('Avec $A = mat{1,2;3,4}$, que vaut le coefficient de la ligne 2, colonne 2 de $2A$ ?', '8', 'Chaque coefficient est doublé : $2 × 4 = 8$.')}` },

{ t: 'Construire une matrice à partir d’une formule', h: `
${bMeth('Matrice définie par $a_{ij}$', `${steps(['Écris le <b>format</b> : combien de lignes ($i$ de 1 à $n$) et de colonnes ($j$ de 1 à $p$).', 'Prépare un tableau vide, puis remplis <b>ligne par ligne</b> en calculant $a_{ij}$ pour chaque couple $(i, j)$.', 'Si la formule dépend de cas ($i < j$, $i = j$, $i > j$), <b>teste d’abord le cas</b> avant de calculer.'])}`)}
${bEx('$a_{ij} = i - j$ avec $A ∈ ℳ_{3,2}$', `<p>Trois lignes, deux colonnes :</p>
$$A = mat{1-1,1-2;2-1,2-2;3-1,3-2} = mat{0,-1;1,0;2,1}$$`)}
${bTrap('Les cas avec accolade', '<p>Pour $b_{ij} = i$ si $i < j$, $i^2$ si $i = j$, $j - i$ si $i > j$ : ne calcule pas au hasard ! Pour chaque case, demande-toi d’abord : « est-on <b>au-dessus</b>, <b>sur</b> ou <b>sous</b> la diagonale ? ».</p>')}
${quick('Si $a_{ij} = i + j$ pour une matrice $2 × 2$, que vaut $a_{21}$ ?', '3', '$a_{21} = 2 + 1 = 3$ : i = 2 (ligne), j = 1 (colonne).')}` }
],
retenir: [
  'Une matrice $n × p$ a <b>$n$ lignes et $p$ colonnes</b> ; $a_{ij}$ : ligne $i$, colonne $j$.',
  'Colonne ($p = 1$), ligne ($n = 1$), carrée ($n = p$), diagonale, identité $I_n$, triangulaire sup. ($a_{ij} = 0$ si $i > j$), triangulaire inf. ($a_{ij} = 0$ si $i < j$), nulle.',
  'Somme : <b>même format</b>, terme à terme. Produit par un réel : chaque coefficient est multiplié.',
  'Pour une matrice définie par une formule : tester le cas ($i < j$, $=$, $>$) avant de calculer.'
],
quiz: [
  Q('Une matrice 3 × 2 possède…', ['3 lignes et 2 colonnes', '2 lignes et 3 colonnes', '6 lignes', '5 colonnes'], 'n × p : n lignes, p colonnes.'),
  Q('Dans aᵢⱼ, l’indice j désigne…', ['la colonne', 'la ligne', 'le format', 'la diagonale'], 'Premier indice : ligne ; second indice : colonne.'),
  Q('Une matrice triangulaire supérieure vérifie…', ['aᵢⱼ = 0 si i > j', 'aᵢⱼ = 0 si i < j', 'aᵢⱼ = 0 si i = j', 'aᵢⱼ = 1 si i = j'], 'Les zéros sont sous la diagonale : i > j.'),
  Q('Quelle matrice est l’identité I₂ ?', ['(1 0 ; 0 1)', '(1 1 ; 1 1)', '(0 1 ; 1 0)', '(0 0 ; 0 0)'], 'Diagonale de 1, zéros ailleurs.'),
  Q('On peut additionner deux matrices si…', ['elles ont le même format', 'elles sont carrées', 'elles ont le même nombre de lignes seulement', 'elles sont diagonales'], 'Même nombre de lignes ET de colonnes.'),
  Q('Si A = (1 2 ; 3 4), alors 2A =', ['(2 4 ; 6 8)', '(3 4 ; 5 6)', '(2 2 ; 6 6)', '(1 4 ; 9 16)'], 'Chaque coefficient est multiplié par 2.'),
  Q('La matrice A ∈ M₃,₂ avec aᵢⱼ = i − j a pour première ligne…', ['(0 −1)', '(1 0)', '(2 1)', '(0 1)'], 'a₁₁ = 0 et a₁₂ = 1 − 2 = −1.'),
  Q('Une matrice diagonale vérifie…', ['aᵢⱼ = 0 pour i ≠ j', 'aᵢᵢ = 0', 'aᵢⱼ = 1 pour tout i, j', 'aᵢⱼ = aⱼᵢ'], 'Seuls les termes diagonaux peuvent être non nuls.')
],
cartes: [
  C('Format d’une matrice', 'n × p : n lignes, p colonnes (lignes d’abord).'),
  C('Coefficient aᵢⱼ', 'Ligne i, colonne j.'),
  C('Matrice identité Iₙ', 'Matrice diagonale dont tous les termes diagonaux valent 1.'),
  C('Triangulaire supérieure', 'aᵢⱼ = 0 pour i > j (zéros sous la diagonale).'),
  C('Somme de deux matrices', 'Possible si même format ; terme à terme.'),
  C('Produit λA', 'On multiplie chaque coefficient de A par λ.')
],
exos: [
  X('Exercice 1.1', { id: 'm1-1', niv: 1, src: 'TD 4 · ex. 1.1', q: `<p>Écrire explicitement la matrice $A ∈ ℳ_{3,2}(ℝ)$ telle que $a_{ij} = i - j$.</p>`,
    indice: 'Trois lignes ($i = 1, 2, 3$), deux colonnes ($j = 1, 2$).',
    meth: 'Remplir ligne par ligne en calculant $i - j$.',
    s: `<p>$a_{11} = 0$, $a_{12} = -1$ ; $a_{21} = 1$, $a_{22} = 0$ ; $a_{31} = 2$, $a_{32} = 1$.</p>$$A = mat{0,-1;1,0;2,1}$$` }),
  X('Exercice 1.2', { id: 'm1-2', niv: 2, src: 'TD 4 · ex. 1.2', q: `<p>Écrire explicitement la matrice carrée $B ∈ ℳ_4(ℝ)$ définie par $b_{ij} = i$ si $i < j$, $b_{ij} = i^2$ si $i = j$, $b_{ij} = j - i$ si $i > j$.</p>`,
    indice: 'Sur la diagonale on a $i^2$ ; au-dessus (j plus grand), on a $i$ ; au-dessous, $j - i$ (négatif).',
    meth: 'Pour chaque case : au-dessus, sur, ou sous la diagonale ?',
    s: `<ul><li>Ligne 1 : $b_{11} = 1$, puis $b_{12} = b_{13} = b_{14} = 1$ (car $i = 1 < j$).</li>
<li>Ligne 2 : $b_{21} = 1 - 2 = -1$, $b_{22} = 4$, $b_{23} = b_{24} = 2$.</li>
<li>Ligne 3 : $b_{31} = -2$, $b_{32} = -1$, $b_{33} = 9$, $b_{34} = 3$.</li>
<li>Ligne 4 : $b_{41} = -3$, $b_{42} = -2$, $b_{43} = -1$, $b_{44} = 16$.</li></ul>
$$B = mat{1,1,1,1;-1,4,2,2;-2,-1,9,3;-3,-2,-1,16}$$` }),
  X('Exercice 2', { id: 'm1-3', niv: 1, src: 'Entraînement', q: `<p>Pour $A = mat{1,2;3,4}$ et $B = mat{0,1;-1,2}$, calculer $A + B$ et $2A - 3B$.</p>`,
    indice: 'Calcule d’abord $2A$ et $3B$ séparément.',
    meth: 'Opérations terme à terme.',
    s: `<p>$A + B = mat{1,3;2,6}$. Puis $2A = mat{2,4;6,8}$ et $3B = mat{0,3;-3,6}$, donc $2A - 3B = mat{2,1;9,2}$.</p>` }),
  X('Exercice 3', { id: 'm1-4', niv: 1, src: 'Entraînement', q: `<p>Donner le type de chaque matrice (colonne, ligne, diagonale, triangulaire supérieure ou inférieure, identité…) :</p>
<p>$D = mat{2,0,0;0,-1,0;0,0,5}$ ; $T = mat{1,4,-2;0,3,7;0,0,2}$ ; $U = mat{1,0,0;5,2,0;-3,4,1}$ ; $L = mat{4,-1,0}$ ; $I = mat{1,0;0,1}$.</p>`,
    indice: 'Regarde où sont les zéros.',
    meth: 'Position des zéros par rapport à la diagonale.',
    s: `<ul><li>$D$ : <b>diagonale</b> (carrée, ordre 3).</li><li>$T$ : <b>triangulaire supérieure</b> (zéros sous la diagonale).</li><li>$U$ : <b>triangulaire inférieure</b>.</li><li>$L$ : <b>matrice ligne</b> ($1 × 3$).</li><li>$I$ : <b>identité</b> $I_2$ (en particulier diagonale).</li></ul>` }),
  X('Exercice 4', { id: 'm1-5', niv: 2, src: 'Entraînement', q: `<p>Écrire la matrice $C ∈ ℳ_3(ℝ)$ définie par $c_{ij} = i × j$. Que remarques-tu sur sa forme ?</p>`,
    indice: 'Ligne 1 : $1 × 1, 1 × 2, 1 × 3$…',
    meth: 'Calcul direct, puis comparaison de $c_{ij}$ et $c_{ji}$.',
    s: `$$C = mat{1,2,3;2,4,6;3,6,9}$$<p>On a $c_{ij} = c_{ji}$ (car $i × j = j × i$) : la matrice est <b>symétrique</b> par rapport à la diagonale.</p>` })
]
},

{
id: 'm2', court: 'Le produit matriciel', titre: 'Le produit de deux matrices et ses pièges', duree: '1 h 30',
resume: 'Le produit « ligne par colonne », la condition sur les formats, des exemples de calculs, et les trois pièges : non-commutativité, diviseurs de zéro, non-simplifiabilité.',
intro: 'Le produit matriciel est l’opération centrale : composer des transformations, enchaîner des étapes, résoudre un système d’un coup. Il se calcule <b>ligne par colonne</b>. Et il se comporte différemment des nombres : on peut avoir $AB ≠ BA$, ou $AB = 0$ sans que $A$ ni $B$ soient nuls. Ce chapitre apprend à calculer sans se tromper, et à ne pas faire les « fausses simplifications ».',
objectifs: [
  'vérifier la <b>compatibilité des formats</b> $(n × p)(p × q) → (n × q)$ ;',
  'calculer un produit par la règle <b>ligne × colonne</b> ;',
  'énoncer et illustrer les <b>trois pièges</b> du calcul matriciel ;',
  'ne pas utiliser les identités des réels qui supposent la commutativité.'
],
prerequis: ['Chapitre 5 : matrices, format, coefficients.', 'Les sommes $∑$ avec un indice.'],
sections: [
{ t: 'La définition ligne par colonne', h: `
${bDef('Produit matriciel', `<p>Soient $A ∈ ℳ_{n,p}(ℝ)$ et $B ∈ ℳ_{p,q}(ℝ)$. Le produit $C = AB$ est la matrice de taille $n × q$ dont le coefficient est
$$c_{ij} = ∑_{k=1}^{p} a_{ik}b_{kj} = a_{i1}b_{1j} + a_{i2}b_{2j} + ⋯ + a_{ip}b_{pj}$$</p>`)}
<p>En clair : le coefficient en ligne $i$, colonne $j$ du produit s’obtient en prenant la <b>ligne $i$ de $A$</b> et la <b>colonne $j$ de $B$</b>, en multipliant les termes <b>un à un</b>, puis en <b>additionnant</b>.</p>
${bEx('Un produit 2 × 2', `<p>$A = mat{1,2;3,4}$ et $B = mat{0,1;-1,2}$.</p>
$$c_{11} = 1 × 0 + 2 × (-1) = -2 ;; ligne 1 de A, colonne 1 de B
c_{12} = 1 × 1 + 2 × 2 = 5 ;; ligne 1 de A, colonne 2 de B
c_{21} = 3 × 0 + 4 × (-1) = -4
c_{22} = 3 × 1 + 4 × 2 = 11$$
$$AB = mat{-2,5;-4,11}$$`)}
${demo('prod', { pdA: '1 2 ; 3 4', pdB: '0 1 ; -1 2' }, 'Calcule un produit et déplie « Détail des coefficients »')}` },

{ t: 'La condition sur les formats', h: `
${bThm('Compatibilité des formats', `<p>Le produit $AB$ n’existe que si le <b>nombre de colonnes de $A$</b> est égal au <b>nombre de lignes de $B$</b>. Alors :</p>
$$(n × p) × (p × q) → (n × q)$$
<p>Les deux nombres du milieu doivent être égaux et « disparaissent » ; les deux extrêmes donnent le format du résultat.</p>`)}
${bTrap('Toujours écrire les formats', '<p>Avant de calculer, écris au crayon les formats : $(3 × 4)(4 × 2) → 3 × 2$ ✓ ; $(4 × 2)(3 × 4)$ : 2 ≠ 3 ✗. Cela évite de se lancer dans un calcul impossible, et sert de <b>contrôle</b> du résultat.</p>')}
${bEx('Produits avec des formats variés', `<ul><li>$(1 × 3)(3 × 1) → 1 × 1$ : une ligne fois une colonne donne un <b>nombre</b>. Par exemple $mat{1,3,-2}mat{2;1;5} = 1×2 + 3×1 + (-2)×5 = -5$.</li>
<li>$(3 × 1)(1 × 3) → 3 × 3$ : une colonne fois une ligne donne une <b>matrice entière</b> : $mat{2;1;5}mat{1,3,-2} = mat{2,6,-4;1,3,-2;5,15,-10}$.</li></ul>
<p>Les deux produits existent, mais n’ont <b>même pas le même format</b> : $AB ≠ BA$ de façon spectaculaire.</p>`)}
${quick('Le produit $AB$ existe avec $A ∈ ℳ_{2,3}$ et $B ∈ ℳ_{3,5}$. Quel est le format de $AB$ ? (écris 2x5)', '2x5|2×5|2 x 5|2 × 5', '$(2 × 3)(3 × 5) → 2 × 5$.')}` },

{ t: 'Les trois pièges du calcul matriciel', h: `
${bProp('Ce qui ne marche plus comme avec les nombres', `<ol>
<li><b>Non-commutativité</b> : en général $AB ≠ BA$, même si les deux produits existent et ont le même format.</li>
<li><b>Absence d’intégrité</b> (diviseurs de zéro) : on peut avoir $AB = 0$ avec $A ≠ 0$ et $B ≠ 0$.</li>
<li><b>Non-simplifiabilité</b> : $AB = AC$ <b>n’implique pas</b> $B = C$.</li></ol>`)}
${bEx('Les trois pièges en un exemple', `<p>$A = mat{0,-1;0,3}$, $B = mat{4,-1;5,4}$, $C = mat{2,5;5,4}$.</p>
$$AB = mat{-5,-4;15,12} ;; = AC !
AC = mat{-5,-4;15,12}$$
<p>Pourtant $B ≠ C$ : on ne peut pas « barrer $A$ ». Et avec $D = mat{1,0;0,0}$ : $AD = mat{0,0;0,0}$, alors que $A ≠ 0$ et $D ≠ 0$ (diviseurs de zéro).</p>`)}
${bEx('Conséquence : le carré d’une somme', `<p>Comme $AB$ et $BA$ diffèrent, on ne peut pas regrouper : $$(A + B)^2 = A^2 + AB + BA + B^2 ≠ A^2 + 2AB + B^2 (en général)$$ Exemple : $A = mat{1,1;0,1}$ et $B = mat{1,0;1,1}$ donnent $AB = mat{2,1;1,1}$ mais $BA = mat{1,1;1,2}$.</p>`)}
${bTrap('Fausse simplification', '<p>Ne <b>jamais</b> « barrer » une matrice : de $AB = AC$ on ne déduit pas $B = C$. On pourra le faire seulement si $A$ est <b>inversible</b> (chapitre 9) : on multiplie alors à gauche par $A^{-1}$.</p>')}` },

{ t: 'Ce qui reste vrai', h: `
${bProp('Règles valables', `<ul><li><b>Associativité</b> : $(AB)C = A(BC)$ (on peut donc écrire $ABC$).</li><li><b>Distributivité</b> : $A(B + C) = AB + AC$ et $(A + B)C = AC + BC$.</li><li><b>Neutre</b> : $AI_p = A$ et $I_nA = A$.</li><li>$λ(AB) = (λA)B = A(λB)$ pour un réel $λ$.</li></ul>`)}
${bRem('Puissances', '<p>Pour une matrice <b>carrée</b> : $A^2 = AA$, $A^3 = AAA$, $A^0 = I_n$. Les puissances d’une même matrice commutent entre elles : $A^mA^n = A^{m+n}$.</p>')}
${quick('Avec $A = mat{1,0;0,1}$ (l’identité) et n’importe quelle $B$ de même format, que vaut $AB$ ? (écris B)', 'B|b', '$I_nB = B$ : l’identité est l’élément neutre du produit.')}` }
],
retenir: [
  '$c_{ij} = ∑_k a_{ik}b_{kj}$ : <b>ligne $i$ de $A$ × colonne $j$ de $B$</b>.',
  '$AB$ existe si colonnes de $A$ = lignes de $B$ : $(n × p)(p × q) → (n × q)$.',
  '<b>3 pièges</b> : $AB ≠ BA$ ; $AB = 0$ sans $A = 0$ ni $B = 0$ ; $AB = AC$ n’implique pas $B = C$.',
  '$(A + B)^2 = A^2 + AB + BA + B^2$ ; on retrouve $A^2 + 2AB + B^2$ <b>seulement si $AB = BA$</b>.',
  'Associativité, distributivité, $I_n$ neutre : toujours valables.'
],
quiz: [
  Q('Le produit AB est possible si…', ['colonnes de A = lignes de B', 'lignes de A = lignes de B', 'A et B sont carrées', 'A et B ont le même format'], 'Le nombre de colonnes de A doit être égal au nombre de lignes de B.'),
  Q('(3×4)(4×2) donne une matrice de format…', ['3 × 2', '4 × 4', '3 × 4', '2 × 3'], 'Les extrêmes donnent le format du résultat.'),
  Q('En général, pour deux matrices carrées A et B…', ['AB ≠ BA', 'AB = BA', 'AB = A + B', 'AB = 0'], 'Le produit n’est pas commutatif.'),
  Q('Si AB = 0, peut-on conclure A = 0 ou B = 0 ?', ['non, à cause des diviseurs de zéro', 'oui toujours', 'oui si A est carrée', 'oui si B est non nulle'], 'Contre-exemple : (0 −1 ; 0 3) × (1 0 ; 0 0) = 0.'),
  Q('Si AB = AC, a-t-on forcément B = C ?', ['non (sauf si A est inversible)', 'oui toujours', 'oui si A ≠ 0', 'oui si B ≠ 0'], 'On ne simplifie pas par une matrice, sauf inversible.'),
  Q('(A + B)² vaut en général…', ['A² + AB + BA + B²', 'A² + 2AB + B²', 'A² + B²', '2A + 2B'], 'Sans commutation, AB et BA sont distincts.'),
  Q('Une matrice ligne (1×3) fois une matrice colonne (3×1) donne…', ['un nombre (1×1)', 'une matrice 3×3', 'une matrice 1×3', 'impossible'], '(1×3)(3×1) → (1×1).'),
  Q('Le coefficient c₂₁ de AB utilise…', ['la ligne 2 de A et la colonne 1 de B', 'la colonne 2 de A et la ligne 1 de B', 'la ligne 1 de A et la colonne 2 de B', 'la diagonale de A'], 'cᵢⱼ : ligne i de A, colonne j de B.')
],
cartes: [
  C('Formule du produit', 'cᵢⱼ = Σₖ aᵢₖ bₖⱼ : ligne i de A fois colonne j de B.'),
  C('Condition d’existence de AB', 'Colonnes de A = lignes de B.'),
  C('Format du produit', '(n×p)(p×q) → (n×q).'),
  C('Trois pièges du produit', 'Non commutatif ; diviseurs de zéro ; non simplifiable.'),
  C('(A+B)² en général', 'A² + AB + BA + B² (pas 2AB sauf si AB = BA).'),
  C('Élément neutre du produit', 'La matrice identité : AIₚ = A et IₙA = A.')
],
exos: [
  X('Exercice 2', { id: 'm2-1', niv: 2, src: 'TD 4 · ex. 2', q: `<p>On considère $A = mat{1,2,-1,2;2,-2,0,1;3,4,2,1}$, $B = mat{1,2;2,1;0,4;-1,3}$ et $C = mat{0,1,0;-1,0,-1}$.</p><ol><li>Indiquer pour chaque produit $AB$, $BA$, $AC$, $CA$, $BC$, $CB$ s’il est réalisable.</li><li>Si oui, préciser la dimension du résultat et effectuer le calcul.</li></ol>`,
    indice: 'Formats : $A$ est $3 × 4$, $B$ est $4 × 2$, $C$ est $2 × 3$.',
    meth: 'Pour chaque produit : formats compatibles ? (colonnes de gauche = lignes de droite). Puis ligne × colonne.',
    s: `<p>Formats : $A ∈ ℳ_{3,4}$, $B ∈ ℳ_{4,2}$, $C ∈ ℳ_{2,3}$.</p>
${tt(['Produit', 'Formats', 'Réalisable ?', 'Résultat'], [['$AB$', '$(3×4)(4×2)$', 'oui', '$3 × 2$'], ['$BA$', '$(4×2)(3×4)$ : $2 ≠ 3$', 'non', '—'], ['$AC$', '$(3×4)(2×3)$ : $4 ≠ 2$', 'non', '—'], ['$CA$', '$(2×3)(3×4)$', 'oui', '$2 × 4$'], ['$BC$', '$(4×2)(2×3)$', 'oui', '$4 × 3$'], ['$CB$', '$(2×3)(4×2)$ : $3 ≠ 4$', 'non', '—']], { raw: true, plain: true })}
<p><b>$AB$</b> : par exemple $c_{11} = 1×1 + 2×2 + (-1)×0 + 2×(-1) = 3$ et $c_{12} = 1×2 + 2×1 + (-1)×4 + 2×3 = 6$. On trouve $$AB = mat{3,6;-3,5;10,21}$$</p>
<p><b>$CA$</b> : $$CA = mat{2,-2,0,1;-4,-6,-1,-3}$$</p>
<p><b>$BC$</b> : $$BC = mat{-2,1,-2;-1,2,-1;-4,0,-4;-3,-1,-3}$$</p>
<p>Pour contrôler : l’outil « Produit de matrices » de l’onglet Calculateurs recalcule tout et montre chaque coefficient.</p>` }),
  X('Exercice 3', { id: 'm2-2', niv: 1, src: 'TD 4 · ex. 3', q: `<p>Soient $A = mat{1,3,-2}$ et $B = mat{2;1;5}$.</p><ol><li>De quels formats sont $A$ et $B$ ?</li><li>Calculer $AB$. Quel type d’objet obtient-on ?</li><li>Calculer $BA$. Que constate-t-on ?</li></ol>`,
    indice: '$A$ a une ligne, $B$ a une colonne.',
    meth: 'Formats, puis produit ligne × colonne ; colonne × ligne.',
    s: `<ol><li>$A$ est $1 × 3$ et $B$ est $3 × 1$.</li>
<li>$AB$ est $1 × 1$ : $AB = 1×2 + 3×1 + (-2)×5 = 2 + 3 - 10 = -5$. C’est un <b>nombre</b> (matrice $1 × 1$).</li>
<li>$BA$ est $3 × 3$ : $$BA = mat{2,6,-4;1,3,-2;5,15,-10}$$ On constate que $AB$ et $BA$ n’ont <b>pas la même taille</b> : le produit est loin d’être commutatif.</li></ol>` }),
  X('Exercice 4', { id: 'm2-3', niv: 2, src: 'TD 4 · ex. 4', q: `<p>Soient $A = mat{0,-1;0,3}$, $B = mat{4,-1;5,4}$ et $C = mat{2,5;5,4}$.</p><ol><li>Calculer $AB$ et $AC$.</li><li>Que constate-t-on concernant la simplification par $A$ ?</li><li>Trouver une matrice $D ∈ ℳ_2(ℝ)$ non nulle telle que $AD = 0$.</li></ol>`,
    indice: 'Pour la question 3, pose $D = mat{a,b;c,d}$ et écris $AD$.',
    meth: 'Calcul direct des deux produits ; pour $D$, résoudre $AD = 0$.',
    s: `<ol><li>$AB = mat{0×4 + (-1)×5, 0×(-1) + (-1)×4; 0×4 + 3×5, 0×(-1) + 3×4} = mat{-5,-4;15,12}$. De même $AC = mat{-5,-4;15,12}$.</li>
<li>$AB = AC$ alors que $B ≠ C$ : on <b>ne peut pas simplifier</b> par $A$ (cette matrice n’est pas inversible).</li>
<li>Avec $D = mat{a,b;c,d}$ : $AD = mat{-c,-d;3c,3d}$. Elle est nulle si $c = d = 0$. Donc par exemple $D = mat{1,0;0,0}$ convient (ou $D = mat{0,1;0,0}$) : $A ≠ 0$, $D ≠ 0$, et pourtant $AD = 0$ : <b>diviseurs de zéro</b>.</li></ol>` }),
  X('Exercice 5', { id: 'm2-4', niv: 2, src: 'Entraînement', q: `<p>Soient $A = mat{1,1;0,1}$ et $B = mat{1,0;1,1}$. Calculer $AB$, $BA$, $(A + B)^2$ et $A^2 + 2AB + B^2$. Conclure.</p>`,
    indice: 'Calcule aussi $A^2$ et $B^2$.',
    meth: 'Comparer $(A + B)^2$ avec les deux formules possibles.',
    s: `<p>$AB = mat{2,1;1,1}$, $BA = mat{1,1;1,2}$ : $AB ≠ BA$.</p>
<p>$A + B = mat{2,1;1,2}$ donc $(A + B)^2 = mat{5,4;4,5}$. Par ailleurs $A^2 = mat{1,2;0,1}$, $B^2 = mat{1,0;2,1}$, donc $A^2 + 2AB + B^2 = mat{6,4;4,4}$.</p>
<p>On a bien $A^2 + AB + BA + B^2 = mat{5,4;4,5} ≠ A^2 + 2AB + B^2$. La formule « $2AB$ » est <b>fausse</b> sans commutation.</p>` }),
  X('Exercice 6', { id: 'm2-5', niv: 1, src: 'Entraînement', q: `<p>Sans calculer, dire si les produits suivants existent et donner le format du résultat : $(2×3)(3×3)$, $(3×2)(3×2)$, $(1×4)(4×1)$, $(4×1)(1×4)$.</p>`,
    indice: 'Compare le milieu : colonnes de la 1re = lignes de la 2e.',
    meth: '$(n × p)(p × q) → (n × q)$.',
    s: `<ul><li>$(2×3)(3×3)$ : $3 = 3$, résultat $2 × 3$.</li><li>$(3×2)(3×2)$ : $2 ≠ 3$, impossible.</li><li>$(1×4)(4×1)$ : résultat $1 × 1$ (un nombre).</li><li>$(4×1)(1×4)$ : résultat $4 × 4$.</li></ul>` })
]
},

{
id: 'm3', court: 'Factorielles et binôme de Newton', titre: 'Factorielles, coefficients binomiaux et binôme de Newton', duree: '1 h 15',
resume: 'Factorielle, coefficients binomiaux et leurs propriétés (symétrie, Pascal), puis la formule du binôme de Newton pour développer $(a + b)^n$.',
intro: 'Combien de façons de choisir $k$ objets parmi $n$ ? Comment développer $(a + b)^{12}$ sans multiplier douze fois ? Les <b>factorielles</b> et les <b>coefficients binomiaux</b> répondent aux deux. C’est aussi l’outil qui, au chapitre suivant, permettra de calculer des puissances de matrices très vite.',
objectifs: [
  'calculer et <b>simplifier des factorielles</b> ($frac{15!}{12!}$, $frac{n!}{(n-2)!}$…) ;',
  'utiliser la définition et les propriétés des <b>coefficients binomiaux</b> (symétrie, Pascal) ;',
  'développer $(a + b)^n$ et $(a - b)^n$ avec la <b>formule du binôme</b> ;',
  'repérer un coefficient précis dans un développement.'
],
prerequis: ['Développer des identités remarquables.', 'Chapitre « Récurrence et suites » (utile pour la preuve de Pascal).'],
sections: [
{ t: 'Factorielles', h: `
${bDef('Factorielle', `<p>Pour $n ∈ ℕ^*$, la <b>factorielle</b> de $n$ est le produit des entiers de 1 à $n$ : $$n! = n × (n - 1) × ⋯ × 2 × 1$$ Par convention, $0! = 1$.</p>`)}
${tt(['n', '0', '1', '2', '3', '4', '5', '6', '10'], [['n!', '1', '1', '2', '6', '24', '120', '720', '3 628 800']], { raw: true, plain: true })}
${bMeth('Simplifier un quotient de factorielles', `<p>On utilise $n! = n × (n - 1)!$ pour <b>« dérouler » la plus grande</b> jusqu’à retrouver la plus petite, puis on simplifie.</p>`)}
${bEx('Simplifications', `<ul><li>$frac{15!}{12!} = 15 × 14 × 13 = 2730$ (pas besoin de calculer $15!$ !).</li>
<li>$frac{n!}{(n - 1)!} = n$ ; $frac{n!}{(n - 2)!} = n(n - 1)$ ; $frac{(n - 1)!}{(n + 1)!} = frac{1}{n(n + 1)}$ car $(n + 1)! = (n + 1) × n × (n - 1)!$.</li></ul>`)}
${bTrap('Factorielle d’une somme', '<p>$(n + 1)! ≠ n! + 1!$ et $(2n)! ≠ 2 × n!$ : la factorielle ne se « distribue » pas. Écris toujours $(n + 1)! = (n + 1) × n!$.</p>')}
${quick('Que vaut $frac{7!}{5!}$ ?', '42', '$frac{7!}{5!} = 7 × 6 = 42$.')}` },

{ t: 'Coefficients binomiaux', h: `
${bDef('Coefficient binomial', `<p>Pour $0 ≤ k ≤ n$ entiers : $$binom{n}{k} = frac{n!}{k!(n - k)!}$$ C’est le <b>nombre de façons de choisir $k$ éléments parmi $n$</b> (« $k$ parmi $n$ »).</p>`)}
${bProp('Propriétés', `<ul><li>$binom{n}{0} = 1$, $binom{n}{1} = n$, $binom{n}{n} = 1$, $binom{n}{2} = frac{n(n - 1)}{2}$.</li>
<li><b>Symétrie</b> : $binom{n}{k} = binom{n}{n - k}$.</li>
<li><b>Pascal</b> : $binom{n}{k} + binom{n}{k + 1} = binom{n + 1}{k + 1}$.</li></ul>`)}
${bProof('la formule de Pascal', `<p>$binom{n}{k} + binom{n}{k + 1} = frac{n!}{k!(n - k)!} + frac{n!}{(k + 1)!(n - k - 1)!}$. On met au même dénominateur $(k + 1)!(n - k)!$ :</p>$$= frac{n!(k + 1) + n!(n - k)}{(k + 1)!(n - k)!} = frac{n!(n + 1)}{(k + 1)!(n - k)!} = frac{(n + 1)!}{(k + 1)!(n - k)!} = binom{n + 1}{k + 1}$$`)}
<p>La formule de Pascal permet de construire le <b>triangle de Pascal</b> : chaque nombre est la somme des deux au-dessus de lui. La ligne $n$ contient $binom{n}{0}, binom{n}{1}, …, binom{n}{n}$.</p>
${demo('binom', { bnN: '6', bnK: '2' }, 'Triangle de Pascal : change n et k, le coefficient choisi est surligné')}
${quick('Calcule $binom{5}{2}$.', '10', '$binom{5}{2} = frac{5!}{2!3!} = frac{5 × 4}{2} = 10$.')}` },

{ t: 'La formule du binôme de Newton', h: `
${bThm('Binôme de Newton', `<p>Pour tous réels $a, b$ et tout $n ∈ ℕ$ : $$(a + b)^n = ∑_{k=0}^{n} binom{n}{k}a^{n-k}b^k = binom{n}{0}a^n + binom{n}{1}a^{n-1}b + ⋯ + binom{n}{n}b^n$$</p>`)}
${bEx('Développement de $(a + b)^4$', `<p>Ligne 4 du triangle : 1, 4, 6, 4, 1.</p>$$(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$$
<p>Pour $(a - b)^4$, on remplace $b$ par $-b$ : les puissances impaires de $b$ changent de signe :</p>$$(a - b)^4 = a^4 - 4a^3b + 6a^2b^2 - 4ab^3 + b^4$$`)}
${bMeth('Trouver un coefficient précis', '<p>Dans $(x + 2)^5$, le terme en $x^3$ correspond à $k = 2$ (puisque $a^{n-k} = x^{5-k}$ avec $5 - k = 3$) : $binom{5}{2}x^3 × 2^2 = 10 × 4x^3 = 40x^3$.</p>')}
${bRem('Somme des coefficients', '<p>En posant $a = b = 1$ : $∑_k binom{n}{k} = 2^n$. Exemple : $1 + 4 + 6 + 4 + 1 = 16 = 2^4$.</p>')}
${quick('Quel est le coefficient de $a^2b^2$ dans $(a + b)^4$ ?', '6', '$binom{4}{2} = 6$.')}` }
],
retenir: [
  '$n! = n(n - 1)⋯2 × 1$ ; $0! = 1$ ; $n! = n × (n - 1)!$.',
  '$binom{n}{k} = frac{n!}{k!(n - k)!}$ ; $binom{n}{0} = binom{n}{n} = 1$ ; $binom{n}{1} = n$ ; $binom{n}{2} = frac{n(n - 1)}{2}$.',
  '<b>Symétrie</b> $binom{n}{k} = binom{n}{n-k}$ ; <b>Pascal</b> $binom{n}{k} + binom{n}{k+1} = binom{n+1}{k+1}$.',
  '$(a + b)^n = ∑_{k=0}^{n} binom{n}{k}a^{n-k}b^k$ ; pour $(a - b)^n$ : signes alternés.',
  'La somme de la ligne $n$ du triangle de Pascal vaut $2^n$.'
],
quiz: [
  Q('Que vaut 0! ?', ['1', '0', 'indéfini', '−1'], 'Par convention 0! = 1 (produit vide).'),
  Q('15!/12! vaut…', ['2730', '3', '15 × 12', '15!/12'], '15 × 14 × 13 = 2730.'),
  Q('(n+1)! est égal à…', ['(n+1) × n!', 'n! + 1', '(n+1) + n!', '2 × n!'], 'On « déroule » : (n+1)! = (n+1) × n × (n−1)!…'),
  Q('Le coefficient binomial (5 parmi 2) vaut…', ['10', '20', '5', '25'], '5! / (2! × 3!) = 120 / 12 = 10.'),
  Q('La symétrie des coefficients binomiaux s’écrit…', ['C(n,k) = C(n,n−k)', 'C(n,k) = C(k,n)', 'C(n,k) = n − k', 'C(n,k) = 2C(n,k/2)'], 'Choisir k éléments revient à choisir les n−k qu’on laisse.'),
  Q('Dans (a+b)⁴, le coefficient de a³b est…', ['4', '6', '3', '1'], 'C(4,1) = 4.'),
  Q('(a − b)⁴ vaut…', ['a⁴ − 4a³b + 6a²b² − 4ab³ + b⁴', 'a⁴ − b⁴', 'a⁴ + 4a³b + 6a²b² + 4ab³ + b⁴', 'a⁴ − 4a³b − 6a²b² − 4ab³ + b⁴'], 'On remplace b par −b : les puissances impaires de b changent de signe.'),
  Q('La somme des coefficients de (a+b)⁵ vaut…', ['32', '25', '10', '5'], '2⁵ = 32 : 1+5+10+10+5+1.')
],
cartes: [
  C('n! (définition)', 'Produit des entiers de 1 à n ; 0! = 1.'),
  C('C(n,k) en formule', 'n! / (k!(n − k)!).'),
  C('Symétrie', 'C(n,k) = C(n, n − k).'),
  C('Formule de Pascal', 'C(n,k) + C(n,k+1) = C(n+1,k+1).'),
  C('Binôme de Newton', '(a+b)ⁿ = Σ C(n,k) aⁿ⁻ᵏ bᵏ.'),
  C('Somme des C(n,k)', '2ⁿ.')
],
exos: [
  X('Exercice 1.1', { id: 'm3-1', niv: 1, src: 'TD 5 · ex. 1', q: `<p>Calculer ou simplifier : $A = 6!$, $B = frac{15!}{12!}$, $C = frac{10!}{3! × 5! × 2!}$, $D = frac{300!}{3! × 297!}$.</p>`,
    indice: 'Pour $B$ et $D$, ne calcule jamais les grandes factorielles : simplifie.',
    meth: '$n! = n × (n - 1)!$ ; réduire avant de multiplier.',
    s: `<ul><li>$A = 6 × 5 × 4 × 3 × 2 × 1 = 720$.</li><li>$B = 15 × 14 × 13 = 2730$.</li><li>$C = frac{3 628 800}{6 × 120 × 2} = frac{3 628 800}{1440} = 2520$.</li><li>$D = frac{300 × 299 × 298}{6} = 50 × 299 × 298 = 4 455 100$ (c’est $binom{300}{3}$).</li></ul>` }),
  X('Exercice 1.2', { id: 'm3-2', niv: 2, src: 'TD 5 · ex. 1', q: `<p>Pour $n ≥ 2$, simplifier : $E = frac{n!}{(n - 1)!}$, $F = frac{n!}{(n - 2)!}$, $G = frac{(n - 1)!}{(n + 1)!}$.</p>`,
    indice: 'Écris $n! = n × (n - 1)!$, $(n - 1)! = (n - 1) × (n - 2)!$, $(n + 1)! = (n + 1) × n × (n - 1)!$.',
    meth: 'Dérouler la plus grande factorielle jusqu’à celle du dénominateur.',
    s: `<ul><li>$E = frac{n × (n - 1)!}{(n - 1)!} = n$.</li><li>$F = frac{n × (n - 1) × (n - 2)!}{(n - 2)!} = n(n - 1)$.</li><li>$G = frac{(n - 1)!}{(n + 1) × n × (n - 1)!} = frac{1}{n(n + 1)}$.</li></ul>` }),
  X('Exercice 2.1', { id: 'm3-3', niv: 1, src: 'TD 5 · ex. 2.1', q: `<p>Calculer : $binom{3}{2}$, $binom{n}{0}$, $binom{n}{1}$, $binom{n}{2}$, $binom{n}{n}$.</p>`,
    indice: 'Utilise la définition avec les factorielles.',
    meth: '$binom{n}{k} = frac{n!}{k!(n - k)!}$.',
    s: `<ul><li>$binom{3}{2} = frac{3!}{2! × 1!} = 3$.</li><li>$binom{n}{0} = frac{n!}{0! n!} = 1$.</li><li>$binom{n}{1} = frac{n!}{1!(n - 1)!} = n$.</li><li>$binom{n}{2} = frac{n!}{2!(n - 2)!} = frac{n(n - 1)}{2}$.</li><li>$binom{n}{n} = frac{n!}{n! 0!} = 1$.</li></ul>` }),
  X('Exercice 2.2', { id: 'm3-4', niv: 1, src: 'TD 5 · ex. 2.2-2.3', q: `<p>Développer $(a + b)^4$ pour $a, b ∈ ℝ$. En déduire le développement de $(a - b)^4$.</p>`,
    indice: 'Ligne 4 du triangle de Pascal : 1, 4, 6, 4, 1.',
    meth: 'Binôme de Newton, puis remplacer $b$ par $-b$.',
    s: `$$(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$$<p>En remplaçant $b$ par $-b$ (puissances impaires : signe −) :</p>$$(a - b)^4 = a^4 - 4a^3b + 6a^2b^2 - 4ab^3 + b^4$$` }),
  X('Exercice 3', { id: 'm3-5', niv: 2, src: 'Entraînement', q: `<p>Déterminer le coefficient de $x^3$ dans le développement de $(x + 2)^5$, puis développer $(x + 2)^3$.</p>`,
    indice: 'Dans $(a + b)^n$, le terme général est $binom{n}{k}a^{n-k}b^k$ avec $a = x$, $b = 2$.',
    meth: 'Repérer $k$ avec $5 - k = 3$.',
    s: `<p>Terme en $x^3$ : $5 - k = 3$, donc $k = 2$ : $binom{5}{2}x^3 × 2^2 = 10 × 4 x^3 = 40x^3$ : le coefficient est <b>40</b>.</p><p>$(x + 2)^3 = x^3 + 3x^2 × 2 + 3x × 4 + 8 = x^3 + 6x^2 + 12x + 8$.</p>` }),
  X('Exercice 4', { id: 'm3-6', niv: 2, src: 'TD 8 · ex. 1', q: `<p>Calculer $binom{3}{3}$, $binom{3}{2}$, $binom{n}{0}$, $binom{n}{1}$, $binom{n}{2}$, $binom{n}{n - 1}$ (pour $n ≥ 1$). Développer ensuite $(a + b)^5$ et en déduire $(a - b)^5$.</p>`,
    indice: 'Ligne 5 du triangle de Pascal : 1, 5, 10, 10, 5, 1. Et $binom{n}{n-1} = binom{n}{1}$ par symétrie.',
    meth: 'Définition, symétrie, puis binôme.',
    s: `<p>$binom{3}{3} = 1$, $binom{3}{2} = 3$, $binom{n}{0} = 1$, $binom{n}{1} = n$, $binom{n}{2} = frac{n(n - 1)}{2}$, $binom{n}{n - 1} = binom{n}{1} = n$.</p>
$$(a + b)^5 = a^5 + 5a^4b + 10a^3b^2 + 10a^2b^3 + 5ab^4 + b^5$$
$$(a - b)^5 = a^5 - 5a^4b + 10a^3b^2 - 10a^2b^3 + 5ab^4 - b^5$$` })
]
},

{
id: 'm4', court: 'Puissances de matrices', titre: 'Puissances de matrices : conjecture, nilpotentes et binôme matriciel', duree: '1 h 45',
resume: 'Deviner une formule pour $A^p$ puis la démontrer par récurrence ; écrire $A = λI + N$ avec $N$ nilpotente et appliquer le binôme de Newton en vérifiant la commutation.',
intro: 'Calculer $A^{100}$ en multipliant 99 fois est hors de question. Deux idées : <b>conjecturer</b> une formule d’après les premières puissances et la <b>démontrer par récurrence</b>, ou écrire $A$ comme <b>somme de deux matrices simples</b> et utiliser le <b>binôme de Newton</b>. La seconde technique ne marche qu’avec une condition essentielle : la <b>commutation</b>.',
objectifs: [
  'calculer $A^2, A^3$, conjecturer $A^p$ et le <b>démontrer par récurrence</b> ;',
  'savoir quand le <b>binôme de Newton matriciel</b> est valable ($AB = BA$) et le justifier ;',
  'reconnaître une matrice <b>nilpotente</b> et son <b>indice</b> ;',
  'calculer $A^p$ avec $A = λI + N$ : <b>troncature</b> de la somme et coefficients $λ^{p-j}$.'
],
prerequis: ['Chapitres 6 et 7 : produit matriciel, binôme de Newton.', 'Chapitre « Récurrence et suites ».'],
sections: [
{ t: 'Conjecturer puis démontrer par récurrence', h: `
${bMeth('Trouver $A^p$ en deux temps', `${steps(['<b>Calcule</b> $A^2$, $A^3$ (parfois $A^4$) et observe les coefficients : diagonale, termes hors diagonale.', '<b>Conjecture</b> une formule pour $A^p$ avec $p ∈ ℕ^*$.', '<b>Démontre</b> la formule par récurrence sur $p$ : initialisation ($p = 1$), hérédité (on suppose $A^p$ connue, on calcule $A^{p+1} = A^pA$), conclusion.'])}`)}
${bEx('Une matrice triangulaire $3 × 3$', `<p>$A = mat{1,0,1;0,-1,0;0,0,2}$.</p>
$$A^2 = mat{1,0,3;0,1,0;0,0,4} , A^3 = mat{1,0,7;0,-1,0;0,0,8}$$
<p>On observe : le terme $(1,1)$ vaut 1, le terme $(2,2)$ vaut $1, -1, 1, -1, …$ soit $(-1)^p$ ; le terme $(3,3)$ vaut $2^p$ ; le terme $(1,3)$ vaut $1, 3, 7$, soit $2^p - 1$.</p>
<p><b>Conjecture</b> : $$A^p = mat{1,0,2^p - 1;0,(-1)^p,0;0,0,2^p}$$</p>
<p><b>Démonstration par récurrence.</b></p><ul>
<li><i>Initialisation</i> ($p = 1$) : $2^1 - 1 = 1$, $(-1)^1 = -1$, $2^1 = 2$ : on retrouve $A$.</li>
<li><i>Hérédité</i> : on suppose la formule vraie au rang $p$. Alors
$$A^{p+1} = A^pA = mat{1,0,2^p - 1;0,(-1)^p,0;0,0,2^p}mat{1,0,1;0,-1,0;0,0,2} = mat{1,0,1 + 2(2^p - 1);0,(-1)^{p+1},0;0,0,2^{p+1}}$$
Et $1 + 2(2^p - 1) = 2^{p+1} - 1$ : la formule est vraie au rang $p + 1$.</li>
<li><i>Conclusion</i> : elle est vraie pour tout $p ∈ ℕ^*$.</li></ul>`)}
${bRem('Cas particuliers faciles', '<p>Pour une matrice <b>diagonale</b> $D = diag(d_1, …, d_n)$, $D^p = diag(d_1^p, …, d_n^p)$ : on élève chaque terme diagonal. Pour une triangulaire, les termes diagonaux de $A^p$ sont les $p$-ièmes puissances de ceux de $A$ ; les autres termes demandent un peu plus de travail.</p>')}
${demo('puiss', { pwA: '1 0 1 ; 0 -1 0 ; 0 0 2', pwP: '5' }, 'Calcule $A^p$ pour la matrice de l’exemple et vérifie la conjecture')}
${quick('Avec $A^p$ de l’exemple, que vaut le terme $(1,3)$ de $A^4$ ?', '15', '$2^4 - 1 = 15$.')}` },

{ t: 'La condition de commutation', h: `
${bRem('Le piège du binôme', `<p>Comme $AB ≠ BA$ en général, $(A + B)^2 = A^2 + AB + BA + B^2$. Pour retrouver $A^2 + 2AB + B^2$, et plus généralement la formule du binôme, <b>il est indispensable que les matrices commutent</b> : $AB = BA$.</p>`)}
${bThm('Binôme de Newton pour des matrices qui commutent', `<p>Si $A, B ∈ ℳ_n(ℝ)$ vérifient $AB = BA$, alors pour tout $p ≥ 0$ : $$(A + B)^p = ∑_{k=0}^{p} binom{p}{k}A^{p-k}B^k$$ En particulier, comme $I_n$ commute avec toute matrice carrée : $$(λI_n + N)^p = ∑_{k=0}^{p} binom{p}{k}λ^{p-k}N^k$$</p>`)}
${bTrap('Justifier la commutation, sinon des points en moins', '<p>Il faut écrire explicitement : « $(λI)N = λN = N(λI)$, donc $λI$ et $N$ commutent : on peut appliquer le binôme ». C’est une étape que les correcteurs attendent <b>systématiquement</b>.</p>')}
${quick('Pour $A = 2I$ et une matrice $B$ quelconque de même ordre, a-t-on $AB = BA$ ? (oui/non)', 'oui', '$AB = 2IB = 2B$ et $BA = B(2I) = 2B$ : une matrice scalaire $λI$ commute avec toutes les matrices.')}` },

{ t: 'Matrices nilpotentes', h: `
${bDef('Matrice nilpotente', `<p>Une matrice carrée $N$ est <b>nilpotente</b> s’il existe $k ∈ ℕ^*$ tel que $N^k = 0$. Le plus petit tel $k$ est l’<b>indice de nilpotence</b>.</p>`)}
<p>Si $N$ est nilpotente d’indice $k$, la somme du binôme est <b>tronquée</b> : tous les termes avec $N^j$, $j ≥ k$, sont nuls. Il ne reste que $k$ termes, quelle que soit la puissance $p$.</p>
${bMeth('Calculer $A^p$ quand $A = λI + N$', `${steps(['<b>Décomposer</b> : $N = A - λI$ (on enlève $λ$ sur la diagonale).', 'Calculer $N^2$, $N^3$… jusqu’à $N^k = 0$ ; <b>lire l’indice</b> $k$.', '<b>Justifier la commutation</b> de $λI$ et $N$.', 'Appliquer le binôme <b>tronqué à $k - 1$</b> : $A^p = ∑_{j=0}^{k-1} binom{p}{j}λ^{p-j}N^j$ (pour $p ≥ k - 1$).', 'Écrire la <b>matrice explicite</b> : chaque coefficient en fonction de $p$.'])}`)}
${bTrap('Les trois oublis classiques', '<ul><li>Oublier le facteur <b>$λ^{p-j}$</b> : avec $A = 2I + N$, le premier terme est $2^pI$ (pas $I$).</li><li>Oublier que $binom{p}{1} = p$ et $binom{p}{2} = frac{p(p - 1)}{2}$.</li><li>Oublier de justifier la commutation.</li></ul>')}
${bEx('Exemple guidé : $A = mat{2,1,0;0,2,1;0,0,2}$', `<p>Ici $A = 2I_3 + N$ avec $N = mat{0,1,0;0,0,1;0,0,0}$.</p>
$$N^2 = mat{0,0,1;0,0,0;0,0,0} ;; un seul terme non nul
N^3 = 0 ;; indice de nilpotence 3$$
<p>$2I$ commute avec $N$ : $(2I)N = 2N = N(2I)$. Le binôme est donc applicable, <b>tronqué à $j ≤ 2$</b> :</p>
$$A^p = 2^pI + p 2^{p-1}N + frac{p(p - 1)}{2}2^{p-2}N^2 = mat{2^p,p2^{p-1},frac{p(p-1)}{2}2^{p-2};0,2^p,p2^{p-1};0,0,2^p}$$
<p>Contrôle : $p = 2$ donne $mat{4,4,1;0,4,4;0,0,4}$ : on retrouve bien $A^2$ ($2 × 2 + 0$ ; $2 × 1 + 1 × 2 = 4$ ; $1 × 1 = 1$ en position $(1,3)$).</p>`)}
${demo('puiss', { pwA: '2 1 0 ; 0 2 1 ; 0 0 2', pwP: '4' }, 'Vérifie la formule pour p = 4')}
${quick('Si $N^3 = 0$ mais $N^2 ≠ 0$, quel est l’indice de nilpotence de $N$ ?', '3', 'C’est le plus petit entier $k$ tel que $N^k = 0$ : ici $k = 3$.')}` }
],
retenir: [
  '<b>Conjecturer puis démontrer par récurrence</b> : $A^2, A^3$, formule, initialisation, hérédité $A^{p+1} = A^pA$, conclusion.',
  '$(A + B)^p = ∑ binom{p}{k}A^{p-k}B^k$ <b>seulement si $AB = BA$</b> ; $λI$ commute avec tout.',
  '$N$ <b>nilpotente</b> : $N^k = 0$ ; indice = plus petit $k$.',
  '$A = λI + N$ ⇒ $A^p = ∑_{j=0}^{k-1} binom{p}{j}λ^{p-j}N^j$ : somme <b>tronquée</b> à $k - 1$.',
  'Ne pas oublier $λ^{p-j}$ ; $binom{p}{1} = p$ ; $binom{p}{2} = frac{p(p-1)}{2}$.',
  'Matrice diagonale : $D^p$ = puissances des termes diagonaux.'
],
pieges: [
  ['Binôme sans commutation', 'Justifie toujours $AB = BA$ avant d’appliquer la formule.'],
  ['Le terme $λ^{p-j}$', 'Pour $A = 2I + N$, le premier terme du binôme est $2^pI$.'],
  ['Hérédité sans hypothèse', 'Dans l’hérédité, utilise explicitement la formule au rang $p$.']
],
quiz: [
  Q('Le binôme de Newton (A+B)ᵖ = Σ C(p,k) Aᵖ⁻ᵏ Bᵏ est valable si…', ['AB = BA', 'A et B sont inversibles', 'A = B', 'A et B sont symétriques'], 'La commutation est indispensable.'),
  Q('Une matrice scalaire λIₙ…', ['commute avec toute matrice carrée d’ordre n', 'ne commute avec rien', 'est nilpotente', 'est nulle'], '(λI)M = λM = M(λI).'),
  Q('N est nilpotente si…', ['Nᵏ = 0 pour un entier k ≥ 1', 'N = 0 uniquement', 'N est inversible', 'N² = N'], 'Nilpotente : une puissance finit par donner la matrice nulle.'),
  Q('Si N² = 0 et N ≠ 0, l’indice de nilpotence est…', ['2', '1', '0', 'infini'], 'Le plus petit k tel que Nᵏ = 0 est 2.'),
  Q('Pour A = 2I + N avec N² = 0, Aᵖ vaut…', ['2ᵖ I + p 2ᵖ⁻¹ N', 'I + pN', '2ᵖ I', '2ᵖ N'], 'Binôme tronqué : λᵖ I + p λᵖ⁻¹ N.'),
  Q('C(p,2) vaut…', ['p(p−1)/2', 'p²', 'p(p+1)/2', '2p'], 'C(p,2) = p!/(2!(p−2)!) = p(p−1)/2.'),
  Q('Pour la matrice diagonale D = diag(2, 3), D⁴ vaut…', ['diag(16, 81)', 'diag(8, 12)', 'diag(6, 12)', 'diag(2⁴, 3)'], 'On élève chaque terme diagonal à la puissance 4.'),
  Q('Dans une preuve par récurrence de la formule de Aᵖ, l’hérédité consiste à calculer…', ['Aᵖ⁺¹ = Aᵖ × A', 'Aᵖ + 1', 'A²ᵖ', 'A⁻ᵖ'], 'On suppose Aᵖ connue et on exprime Aᵖ⁺¹.')
],
cartes: [
  C('Binôme matriciel : condition', 'AB = BA (les matrices commutent).'),
  C('Matrice nilpotente', 'Nᵏ = 0 pour un k ≥ 1 ; indice = plus petit k.'),
  C('A = λI + N, formule de Aᵖ', 'Σⱼ C(p,j) λᵖ⁻ʲ Nʲ, tronquée à j = k − 1.'),
  C('Pourquoi λI commute avec N ?', 'Car (λI)N = λN = N(λI).'),
  C('Matrice diagonale : puissance', 'Dᵖ = diag(d₁ᵖ, …, dₙᵖ).'),
  C('Preuve de la formule de Aᵖ par récurrence', 'Initialisation (p = 1), hérédité Aᵖ⁺¹ = Aᵖ A, conclusion.')
],
exos: [
  X('Exercice 5', { id: 'm4-1', niv: 2, src: 'TD 4 · ex. 5', q: `<p>On considère $A = mat{1,0,1;0,-1,0;0,0,2}$.</p><ol><li>Calculer $A^2$ et $A^3$.</li><li>Observer les coefficients diagonaux et extradiagonaux, puis conjecturer l’expression de $A^p$ pour tout $p ∈ ℕ^*$.</li><li>Démontrer cette conjecture par récurrence sur $p$.</li></ol>`,
    indice: 'Le terme $(1,3)$ vaut $1, 3, 7$ : cherche une puissance de 2.',
    meth: 'Calcul, conjecture, récurrence avec $A^{p+1} = A^pA$.',
    s: `<ol><li>$A^2 = mat{1,0,3;0,1,0;0,0,4}$ et $A^3 = mat{1,0,7;0,-1,0;0,0,8}$.</li>
<li>Diagonale : $1$, $(-1)^p$, $2^p$. Terme $(1,3)$ : $1, 3, 7 = 2^p - 1$. Conjecture : $$A^p = mat{1,0,2^p - 1;0,(-1)^p,0;0,0,2^p}$$</li>
<li><b>Initialisation</b> ($p = 1$) : formule = $A$ ✓.<br><b>Hérédité</b> : on suppose la formule au rang $p$ ; alors $A^{p+1} = A^pA$. Seul le terme $(1,3)$ est non trivial : $1 × 1 + 0 × 0 + (2^p - 1) × 2 = 2^{p+1} - 1$. Le terme $(2,2)$ vaut $(-1)^p × (-1) = (-1)^{p+1}$ et le terme $(3,3)$ vaut $2^p × 2 = 2^{p+1}$ : la formule est vraie au rang $p + 1$.<br><b>Conclusion</b> : vraie pour tout $p ∈ ℕ^*$.</li></ol>` }),
  X('Exercice 3', { id: 'm4-2', niv: 3, src: 'TD 5 · ex. 3', q: `<p>Soit $A = mat{1,1,1,1;0,1,2,1;0,0,1,3;0,0,0,1}$.</p><ol><li>Déterminer la matrice $N$ telle que $A = I_4 + N$.</li><li>Calculer $N^2$, $N^3$ et $N^4$. Que constate-t-on ? Quel est l’indice de nilpotence de $N$ ?</li><li>Justifier que la formule du binôme de Newton est applicable à $A = I_4 + N$.</li><li>En déduire l’expression générale de $A^p$ pour tout $p ≥ 3$.</li></ol>`,
    indice: 'Calcule $N^2$ ligne par ligne : beaucoup de zéros.',
    meth: '$N = A - I$, puissances jusqu’à 0, commutation de $I$ et $N$, binôme tronqué.',
    s: `<ol><li>$N = A - I_4 = mat{0,1,1,1;0,0,2,1;0,0,0,3;0,0,0,0}$.</li>
<li>$N^2 = mat{0,0,2,4;0,0,0,6;0,0,0,0;0,0,0,0}$, $N^3 = mat{0,0,0,6;0,0,0,0;0,0,0,0;0,0,0,0}$, $N^4 = 0$. La suite se « décale » vers le coin supérieur droit, puis disparaît : $N$ est <b>nilpotente d’indice 4</b>.</li>
<li>$I_4$ commute avec toute matrice : $I_4N = N = NI_4$. Le binôme est applicable.</li>
<li>Le binôme est tronqué à $k - 1 = 3$ et $I^{p-j} = I$ : $$A^p = I + pN + binom{p}{2}N^2 + binom{p}{3}N^3$$ Avec $binom{p}{2} = frac{p(p - 1)}{2}$ et $binom{p}{3} = frac{p(p - 1)(p - 2)}{6}$, on trouve : $$A^p = mat{1,p,p^2,p^3 - p^2 + p;0,1,2p,3p^2 - 2p;0,0,1,3p;0,0,0,1}$$
Par exemple, le terme $(1,4)$ vaut $p + 4binom{p}{2} + 6binom{p}{3} = p + 2p(p - 1) + p(p - 1)(p - 2) = p^3 - p^2 + p$.<br>Contrôle pour $p = 5$ : $mat{1,5,25,105;0,1,10,65;0,0,1,15;0,0,0,1}$ : l’outil « Puissances » donne bien ce résultat.</li></ol>` }),
  X('Exercice 4', { id: 'm4-3', niv: 3, src: 'TD 5 · ex. 4', q: `<p>Soient $A = mat{2,0,0;0,2,0;0,0,2}$ et $B = mat{0,0,0;2,0,0;3,1,0}$.</p><ol><li>Exprimer $A$ à l’aide de $I_3$, puis donner $A^p$ pour tout $p ∈ ℕ$.</li><li>Calculer $B^2$ et $B^3$. Que vaut $B^p$ pour $p ≥ 3$ ?</li><li>Vérifier rigoureusement que $AB = BA$.</li><li>À l’aide du binôme de Newton, expliciter $(A + B)^p$ pour tout $p ≥ 2$.</li></ol>`,
    indice: '$A = 2I_3$ : elle commute avec tout, et $B$ est nilpotente.',
    meth: 'Décomposition, nilpotence de $B$, commutation, binôme tronqué.',
    s: `<ol><li>$A = 2I_3$, donc $A^p = 2^pI_3$ pour tout $p ∈ ℕ$.</li>
<li>$B^2 = mat{0,0,0;0,0,0;2,0,0}$ et $B^3 = 0$. Donc $B^p = 0$ pour tout $p ≥ 3$ ($B$ est nilpotente d’indice 3).</li>
<li>$AB = (2I_3)B = 2B$ et $BA = B(2I_3) = 2B$ : donc $AB = BA$.</li>
<li>Comme $AB = BA$, pour $p ≥ 2$ : $$(A + B)^p = ∑_{k=0}^{2} binom{p}{k}A^{p-k}B^k = 2^pI + p2^{p-1}B + frac{p(p-1)}{2}2^{p-2}B^2$$ (les termes en $B^k$ avec $k ≥ 3$ sont nuls), soit $$(A + B)^p = mat{2^p,0,0;p2^p,2^p,0;p(p + 5)2^{p-2},p2^{p-1},2^p}$$
Contrôle pour $p = 2$ : $(A + B)^2 = mat{4,0,0;8,4,0;14,4,4}$ : le terme $(3,1)$ vaut $2 × 7 × 1 = 14$ ✓.</li></ol>` }),
  X('Exercice 7', { id: 'm4-4', niv: 2, src: 'Entraînement', q: `<p>Soit $A = mat{3,1;0,3}$. Écrire $A = 3I_2 + N$, vérifier que $N$ est nilpotente, et en déduire $A^p$ pour tout $p ∈ ℕ^*$.</p>`,
    indice: '$N = mat{0,1;0,0}$ : calcule $N^2$.',
    meth: 'Binôme tronqué à $k - 1 = 1$.',
    s: `<p>$N = A - 3I_2 = mat{0,1;0,0}$ et $N^2 = mat{0,0;0,0}$ : nilpotente d’indice 2. $3I_2$ commute avec $N$, donc $$A^p = 3^pI + p3^{p-1}N = mat{3^p,p3^{p-1};0,3^p}$$ Contrôle : $p = 2$ donne $mat{9,6;0,9} = A^2$ ✓.</p>` }),
  X('Exercice 8', { id: 'm4-5', niv: 2, src: 'TD 8 · ex. 1.3', q: `<p>On considère $N = mat{0,0,1;0,0,1;0,0,0}$ et $T = 2I_3 + N$.</p><ul><li>Calculer $N^2$. Que vaut $N^k$ pour $k ≥ 2$ ?</li><li>Justifier rigoureusement que la formule du binôme de Newton est applicable à $T = 2I_3 + N$.</li><li>En déduire l’expression explicite de $T^n$ pour tout $n ≥ 1$.</li></ul>`,
    indice: 'Compare avec l’exemple du cours : ici $N^2 = 0$.',
    meth: 'Binôme tronqué à $k - 1 = 1$.',
    s: `<ul><li>$N^2 = mat{0,0,0;0,0,0;0,0,0} = 0$ : donc $N^k = N^2N^{k-2} = 0$ pour tout $k ≥ 2$ (nilpotente d’indice 2).</li>
<li>$(2I_3)N = 2N = N(2I_3)$ : les deux matrices commutent, le binôme s’applique.</li>
<li>$T^n = ∑_{k=0}^{n} binom{n}{k}2^{n-k}N^k = 2^nI_3 + n2^{n-1}N$ (les termes $k ≥ 2$ sont nuls), soit $$T^n = mat{2^n,0,n2^{n-1};0,2^n,n2^{n-1};0,0,2^n}$$ Contrôle $n = 1$ : on retrouve $T$ ✓.</li></ul>` })
]
},

{
id: 'm5', court: 'TP Python, NumPy et chiffrement de Hill', titre: 'TP Python et NumPy : produit, Gauss-Jordan programmé et chiffrement de Hill', duree: '2 h',
resume: 'Programmer le produit matriciel avec des boucles et des assertions, utiliser NumPy (<code>eye</code>, <code>concatenate</code>, slicing, <code>@</code>), coder Gauss-Jordan avec une fonction <code>eliminer_au_dessus</code>, puis chiffrer et déchiffrer avec le chiffrement de Hill $2 × 2$ modulo 26.',
intro: 'Les matrices ne vivent pas que sur le papier : une image, un réseau de neurones, un système de recommandation, ce sont des matrices manipulées par des programmes. Ce TP fait le pont : d’abord <b>programmer soi-même</b> le produit et l’inversion (pour comprendre ce que fait la machine), puis utiliser <b>NumPy</b>, la bibliothèque de référence, et enfin appliquer les matrices à un vrai problème : le <b>chiffrement de Hill</b>, où la clé est une matrice et où tout se joue modulo 26.',
objectifs: [
  'programmer le <b>produit matriciel</b> avec trois boucles, en protégeant les formats par des <b>assertions</b> ;',
  'utiliser NumPy : <code>np.array</code>, <code>np.eye</code>, <code>np.concatenate</code>, le <b>slicing</b> <code>A[:, 0]</code>, le produit <code>A @ B</code> (à ne pas confondre avec <code>A * B</code>) ;',
  'programmer <b>Gauss-Jordan</b> : descente, normalisation, et une fonction <code>eliminer_au_dessus</code> pour la remontée, en calcul exact avec <code>Fraction</code> ;',
  '<b>chiffrer et déchiffrer</b> avec Hill $2 × 2$ modulo 26 : nettoyage du texte, bourrage, condition $PGCD(det(K), 26) = 1$, inverse modulaire ;',
  'attaquer un cryptogramme de Hill : texte clair connu, fréquences des digrammes, score de déchiffrement.'
],
prerequis: ['Produit matriciel et condition sur les formats (chapitre « Le produit matriciel »).', 'Inverse, Gauss-Jordan et déterminant $2 × 2$ (partie inversion).', 'Python : listes de listes, boucles, fonctions, <code>assert</code>, modulo <code>%</code>.'],
sections: [
{ t: 'Le produit matriciel programmé à la main', h: `
<p>En Python, une matrice est une <b>liste de listes</b> : <code>A[i][j]</code> est le coefficient de la ligne <code>i</code>, colonne <code>j</code> (indices à partir de 0 !). Le produit $C = AB$ avec $A$ de format $n × p$ et $B$ de format $p × q$ se programme exactement comme la définition $c_{ij} = ∑_k a_{ik}b_{kj}$ : trois boucles imbriquées.</p>
${bAlgo('Produit de deux matrices (listes de listes)', `<pre class="f">def produit(A, B):
    assert len(A) &gt; 0 and len(B) &gt; 0, "matrices vides"
    n, p = len(A), len(A[0])
    assert all(len(ligne) == p for ligne in A), "A non rectangulaire"
    assert p == len(B), "formats incompatibles : colonnes de A != lignes de B"
    q = len(B[0])
    assert all(len(ligne) == q for ligne in B), "B non rectangulaire"
    C = [[0] * q for _ in range(n)]
    for i in range(n):
        for j in range(q):
            s = 0
            for k in range(p):
                s += A[i][k] * B[k][j]
            C[i][j] = s
    return C</pre>
<p>Les <b>assertions</b> vérifient les formats <i>avant</i> de calculer : si le produit est impossible, le programme s’arrête avec un message clair au lieu de produire un résultat faux ou une erreur incompréhensible. C’est l’équivalent programmé du réflexe « écrire les formats au crayon ».</p>
<p>Exemple : <code>produit([[1,2,3],[4,5,6]], [[7,8],[9,10],[11,12]])</code> renvoie <code>[[58, 64], [139, 154]]</code> (par exemple $58 = 1×7 + 2×9 + 3×11$). Le coût est de $n × p × q$ multiplications : pour des matrices $1000 × 1000$, cela fait un milliard d’opérations — d’où l’intérêt de NumPy, écrit en langage compilé.</p>`)}
${bTrap('Le piège de l’aliasing : [[0] * q] * n', `<p><code>C = [[0] * 3] * 2</code> crée <b>deux fois la même ligne</b> : après <code>C[0][1] = 7</code>, on obtient <code>[[0, 7, 0], [0, 7, 0]]</code> car les deux lignes sont le <i>même objet</i> en mémoire. La compréhension <code>[[0] * q for _ in range(n)]</code> crée au contraire $n$ lignes indépendantes. C’est le bug classique des TP matrices.</p>`)}
${quick('Avec <code>A</code> de format $2 × 3$ et <code>B</code> de format $3 × 4$, quel est le format de <code>produit(A, B)</code> ? (écris 2x4)', '2x4|2×4|2 x 4', '$(2 × 3)(3 × 4) → 2 × 4$ : l’assertion <code>p == len(B)</code> vérifie le 3 commun.')}` },

{ t: 'NumPy : eye, concatenate, slicing et le produit @', h: `
<p><b>NumPy</b> manipule des tableaux (<code>ndarray</code>) de nombres, le plus souvent en <b>flottants</b> (<code>float</code>) : les résultats sont donc approchés, pas exacts. Quatre outils suffisent pour ce TP.</p>
${bAlgo('Les réflexes NumPy du TP', `<pre class="f">import numpy as np

A = np.array([[1, 2], [3, 4]], dtype=float)
B = np.array([[2, 0], [1, 3]], dtype=float)

print(A @ B)     # produit matriciel : [[4. 6.] [10. 12.]]
print(A * B)     # coefficient par coefficient : [[2. 0.] [3. 12.]]
print(np.eye(3)) # identité 3 x 3

# matrice augmentée (A | I) : concaténation horizontale, axis=1
print(np.concatenate((A, np.eye(2)), axis=1))

print(A[:, 0])   # slicing : première colonne, [1. 3.]
print(A[0, :])   # première ligne, [1. 2.]
print(A.shape)   # (2, 2) : le format

print(np.linalg.inv(A))  # [[-2. 1.] [1.5 -0.5]]
print(np.linalg.det(A))  # -2.0 (à un arrondi près)</pre>`)}
${bProp('À retenir sur NumPy', `<ul>
<li><code>A @ B</code> est le <b>produit matriciel</b> ; <code>A * B</code> multiplie <b>coefficient par coefficient</b> (formats identiques exigés). Les confondre est l’erreur numéro un.</li>
<li><code>np.eye(n)</code> donne l’identité $I_n$ ; <code>np.concatenate((A, np.eye(n)), axis=1)</code> construit la matrice augmentée $(A | I)$ de Gauss-Jordan. Avec <code>axis=0</code>, on empile verticalement.</li>
<li><b>Slicing</b> : <code>A[:, j]</code> est la colonne $j$, <code>A[i, :]</code> la ligne $i$, <code>A[:2, :2]</code> le bloc en haut à gauche. Le deux-points seul signifie « tout ».</li>
<li><code>np.linalg.inv(A)</code> et <code>np.linalg.det(A)</code> travaillent en flottants : un déterminant « nul » peut s’afficher $10^{-16}$, et <code>inv</code> lève une erreur <code>LinAlgError</code> si la matrice est singulière. Pour résoudre $AX = B$, préférer <code>np.linalg.solve(A, B)</code>, plus stable que calculer l’inverse.</li></ul>`)}
${demo('numpy', { npA: '1 2 ; 3 4', npB: '2 0 ; 1 3' }, 'Simulateur : produit coefficient par coefficient et inverse exact, avec le code NumPy équivalent')}
${quick('En NumPy, <code>A * B</code> calcule… (écris : produit matriciel ou coefficient par coefficient)', 'coefficient par coefficient|par coefficient|terme à terme', '<code>*</code> multiplie coefficient par coefficient ; le produit matriciel s’écrit <code>A @ B</code>.')}` },

{ t: 'Gauss-Jordan programmé : eliminer_au_dessus', h: `
<p>On programme l’inversion sur la matrice augmentée $(A | I)$, exactement comme à la main : <b>descente</b> (zéros sous la diagonale), <b>normalisation</b> des pivots à 1, <b>remontée</b> (zéros au-dessus). La remontée est isolée dans une fonction <code>eliminer_au_dessus(M, ligne_pivot, colonne)</code> : elle annule, dans toutes les lignes <i>au-dessus</i> du pivot, le coefficient de la colonne du pivot, en soustrayant le bon multiple de la ligne du pivot.</p>
${bAlgo('La remontée, puis l’inverse complet en calcul exact', `<pre class="f">from fractions import Fraction

def eliminer_au_dessus(M, ligne_pivot, colonne):
    pivot = M[ligne_pivot][colonne]
    assert pivot != 0, "pivot nul"
    for i in range(ligne_pivot):
        facteur = M[i][colonne] / pivot
        if facteur != 0:
            M[i] = [x - facteur * y for x, y in zip(M[i], M[ligne_pivot])]
    return M

def inverse(A):
    n = len(A)
    assert all(len(ligne) == n for ligne in A), "matrice non carrée"
    # matrice augmentée (A | I), en fractions exactes
    M = [[Fraction(x) for x in ligne]
         + [Fraction(int(i == j)) for j in range(n)]
         for i, ligne in enumerate(A)]
    for c in range(n):                    # descente + normalisation
        ligne = next((r for r in range(c, n) if M[r][c] != 0), None)
        if ligne is None:
            raise ValueError("matrice non inversible")
        M[c], M[ligne] = M[ligne], M[c]   # permutation si pivot nul
        pivot = M[c][c]
        M[c] = [x / pivot for x in M[c]]  # le pivot devient 1
        for i in range(c + 1, n):         # zéros sous le pivot
            if M[i][c] != 0:
                facteur = M[i][c]
                M[i] = [x - facteur * y for x, y in zip(M[i], M[c])]
    for c in range(n - 1, 0, -1):         # remontée
        eliminer_au_dessus(M, c, c)
    return [ligne[n:] for ligne in M]     # le bloc de droite est l'inverse</pre>
<p>Exemple : <code>inverse([[2,1],[5,3]])</code> renvoie <code>[[Fraction(3), Fraction(-1)], [Fraction(-5), Fraction(2)]]</code>, et <code>inverse([[1,2],[2,4]])</code> lève <code>ValueError</code> : à la deuxième colonne, aucun pivot non nul ne subsiste, exactement comme la ligne de zéros du calcul à la main. L’usage de <code>Fraction</code> donne un résultat <b>exact</b>, là où NumPy donnerait des flottants approchés — mais beaucoup plus lentement.</p>`)}
${bRem('Lire eliminer_au_dessus ligne par ligne', '<p>Pour chaque ligne <code>i</code> au-dessus du pivot, <code>facteur = M[i][colonne] / pivot</code> est le coefficient à éliminer divisé par le pivot : soustraire <code>facteur</code> fois la ligne du pivot annule exactement <code>M[i][colonne]</code>. La compréhension de liste applique l’opération à <b>toute la ligne</b>, bloc de droite compris — l’erreur « oubli du bloc droit » est impossible si on remplace la ligne entière. Après normalisation, le pivot vaut 1 et <code>facteur</code> est simplement le coefficient à annuler.</p>')}
${quick('Après <code>M = [[1,2,3],[0,1,4]]</code> puis <code>eliminer_au_dessus(M, 1, 1)</code>, que vaut <code>M[0]</code> ? (écris les trois nombres séparés par des virgules)', '1,0,-5|1, 0, -5|[1,0,-5]|[1, 0, -5]', 'Facteur $2/1 = 2$ : $L_1 ← L_1 - 2L_2 = (1, 2-2, 3-8) = (1, 0, -5)$.')}` },

{ t: 'Le chiffrement de Hill 2 × 2 modulo 26', h: `
<p>Le <b>chiffrement de Hill</b> (1929) transforme le texte en nombres, le découpe en <b>blocs de 2 lettres</b>, et multiplie chaque bloc par une <b>matrice clé</b> $K$ de format $2 × 2$, le tout <b>modulo 26</b> pour rester dans l’alphabet.</p>
${bMeth('Chiffrer avec Hill', `${steps(['<b>Nettoyer</b> le texte : majuscules, accents retirés, espaces et ponctuation supprimés. Il ne reste que des lettres de A à Z.', '<b>Bourrage</b> : si le nombre de lettres est impair, ajouter un <b>X</b> final pour compléter le dernier bloc.', '<b>Numéroter</b> : A = 0, B = 1, …, Z = 25. Chaque bloc de 2 lettres devient une <b>colonne</b> $mat{x;y}$.', '<b>Multiplier</b> : bloc chiffré $= K mat{x;y}$ <b>modulo 26</b> (on prend le reste de la division par 26 de chaque coordonnée), puis reconvertir en lettres.'])}`)}
${bEx('Chiffrer BONJOUR avec $K = mat{3,3;2,5}$', `<p>Nettoyage : <code>BONJOUR</code> (7 lettres) → bourrage : <code>BONJOURX</code>, blocs <code>BO NJ OU RX</code>.</p>
<ul><li><code>BO</code> $= mat{1;14}$ : $K mat{1;14} = mat{3 + 42;2 + 70} = mat{45;72} ≡ mat{19;20}$ mod 26 → <code>TU</code>.</li>
<li><code>NJ</code> $= mat{13;9}$ : $mat{39 + 27;26 + 45} = mat{66;71} ≡ mat{14;19}$ → <code>OT</code>.</li>
<li><code>OU</code> $= mat{14;20}$ : $mat{42 + 60;28 + 100} = mat{102;128} ≡ mat{24;24}$ → <code>YY</code>.</li>
<li><code>RX</code> $= mat{17;23}$ : $mat{51 + 69;34 + 115} = mat{120;149} ≡ mat{16;19}$ → <code>QT</code>.</li></ul>
<p>Cryptogramme : <code>TUOTYYQT</code>. Remarque la <b>diffusion</b> : les deux lettres <code>O</code> du clair donnent des lettres chiffrées différentes selon leur bloc et leur position ; les fréquences des lettres simples sont aplaties, contrairement à un chiffrement par substitution.</p>`)}
${bThm('Quand une clé est-elle utilisable ?', `<p>Pour déchiffrer, il faut inverser $K$ <b>modulo 26</b>. C’est possible si et seulement si $$PGCD(det(K), 26) = 1$$ c’est-à-dire si $det(K)$ est <b>impair et non multiple de 13</b>. Un déterminant non nul ne suffit pas : $det(K) = 2$ ou $13$ rend la clé inutilisable, car 2 et 13 n’ont pas d’inverse modulo 26.</p>
<p>Si la condition est remplie, l’<b>inverse modulaire</b> $det(K)^{-1}$ est l’entier $u$ tel que $u × det(K) ≡ 1$ mod 26 (on le trouve en essayant $u = 1, 3, 5, …$ ou par Bézout), et $$K^{-1} = det(K)^{-1} mat{d,-b;-c,a} mod 26$$ exactement comme la formule $2 × 2$, mais modulo 26.</p>`)}
${bEx('Déchiffrer TUOTYYQT', `<p>$det(K) = 15 - 6 = 9$, $PGCD(9, 26) = 1$ : clé valide. Inverse de 9 modulo 26 : $9 × 3 = 27 ≡ 1$, donc $9^{-1} = 3$. Alors $$K^{-1} = 3mat{5,-3;-2,3} = mat{15,-9;-6,9} ≡ mat{15,17;20,9} mod 26$$ On applique $K^{-1}$ à chaque bloc chiffré : <code>TU</code> $= mat{19;20}$ donne $mat{15×19 + 17×20;20×19 + 9×20} = mat{625;560} ≡ mat{1;14}$ mod 26 → <code>BO</code>. De même <code>OT</code> → <code>NJ</code>, <code>YY</code> → <code>OU</code>, <code>QT</code> → <code>RX</code> : on retrouve <code>BONJOURX</code>, le X final étant le bourrage.</p>`)}
${bAlgo('Hill en Python', `<pre class="f">import unicodedata

def nettoyer(texte):
    texte = unicodedata.normalize("NFD", texte)
    texte = texte.encode("ascii", "ignore").decode("ascii")
    lettres = [c for c in texte.upper() if "A" &lt;= c &lt;= "Z"]
    if len(lettres) % 2 == 1:
        lettres.append("X")          # bourrage
    return "".join(lettres)

def appliquer(texte, K):
    sortie = []
    for i in range(0, len(texte), 2):
        x, y = ord(texte[i]) - 65, ord(texte[i + 1]) - 65
        a = (K[0][0] * x + K[0][1] * y) % 26
        b = (K[1][0] * x + K[1][1] * y) % 26
        sortie.append(chr(a + 65) + chr(b + 65))
    return "".join(sortie)

def chiffrer(texte, K):
    return appliquer(nettoyer(texte), K)

def inverse_modulaire(a, n=26):
    for u in range(n):
        if (a * u) % n == 1:
            return u
    return None                       # pas d'inverse : pgcd(a, n) != 1

def cle_inverse(K):
    det = (K[0][0] * K[1][1] - K[0][1] * K[1][0]) % 26
    d = inverse_modulaire(det)
    if d is None:
        raise ValueError("clé non inversible modulo 26")
    return [[d * K[1][1] % 26, -d * K[0][1] % 26],
            [-d * K[1][0] % 26, d * K[0][0] % 26]]

K = [[3, 3], [2, 5]]
print(chiffrer("Bonjour !", K))                 # TUOTYYQT
print(appliquer("TUOTYYQT", cle_inverse(K)))   # BONJOURX</pre>
<p><code>nettoyer("Bonjour, ça va ?")</code> donne <code>BONJOURCAVAX</code> : accents retirés (ç → C, à → A), espaces et ponctuation supprimés, X de bourrage. Le déchiffrement ne peut donc jamais restituer ni les accents, ni les espaces, ni distinguer un vrai X final du bourrage.</p>`)}
${demo('hill', { hlK: '3 3 ; 2 5', hlT: 'BONJOUR' }, 'Chiffre et déchiffre pas à pas ; essaie une clé de déterminant pair pour voir le refus')}
${bTrap('Les trois pièges de Hill', '<ul><li><b>Déterminant non nul ≠ clé valide</b> : il faut $PGCD(det(K), 26) = 1$. $K = mat{2,4;1,3}$ a pour déterminant 2 : inutilisable, bien qu’inversible sur $ℝ$.</li><li><b>Bloc en colonne</b> : on calcule $K mat{x;y}$, pas $mat{x,y}K$. Transposer la convention change tout le cryptogramme.</li><li><b>Modulo à chaque bloc</b> : on réduit modulo 26 après la multiplication, et les coefficients négatifs de $K^{-1}$ se ramènent entre 0 et 25 (par exemple $-9 ≡ 17$).</li></ul>')}
${quick('La clé $K = mat{4,1;2,3}$ est-elle utilisable pour Hill ? (oui/non)', 'non', '$det(K) = 12 - 2 = 10$ et $PGCD(10, 26) = 2 ≠ 1$ : pas d’inverse modulo 26, clé refusée.')}` },

{ t: 'Défi : attaquer un cryptogramme de Hill', h: `
<p>On intercepte un cryptogramme chiffré par Hill $2 × 2$, sans connaître la clé. Comment s’y prendre ? Il y a $26^4 = 456 976$ matrices $2 × 2$ modulo 26, dont $157 248$ sont des clés valides : trop pour les essayer à la main, mais très peu pour un programme — à condition de savoir <b>reconnaître</b> un bon déchiffrement.</p>
${bMeth('Trois angles d’attaque', `${steps(['<b>Texte clair connu ou deviné</b> : si on connaît (ou devine) deux blocs de clair $P_1, P_2$ et les blocs chiffrés correspondants $C_1, C_2$, alors avec $P = mat{P_1,P_2}$ et $C = mat{C_1,C_2}$ en colonnes, $KP = C$ donc $K = CP^{-1}$ modulo 26 — à condition que $PGCD(det(P), 26) = 1$. Sinon, choisir d’autres blocs. Un début de message prévisible (« BONJOUR », « MONSIEUR »…) suffit souvent.', '<b>Fréquences des digrammes</b> : en français, les paires <code>ES</code>, <code>EN</code>, <code>DE</code>, <code>LE</code>, <code>OU</code> sont très fréquentes. On apparie les digrammes chiffrés les plus fréquents à ces candidats et on résout comme ci-dessus, puis on teste le déchiffrement complet.', '<b>Force brute avec score</b> : pour chacune des $157 248$ clés valides, déchiffrer et noter le résultat (fréquence de la lettre E, digrammes plausibles, voyelles…). La bonne clé se détache nettement. C’est quelques secondes de programme.'])}`)}
${bRem('Pourquoi Hill résiste aux fréquences simples… mais pas à l’algèbre', '<p>Chaque lettre chiffrée dépend des <b>deux</b> lettres du bloc : compter les lettres une à une ne révèle presque rien, contrairement au chiffrement de César ou par substitution. En revanche, le chiffrement est <b>linéaire</b> : deux blocs connus suffisent à reconstruire la clé par un simple calcul matriciel. C’est la leçon du défi : la diffusion ne remplace pas la non-linéarité des chiffrements modernes.</p>')}
${bInfo('Le bourrage est un indice', '<p>Si le dernier bloc déchiffré se termine par X et que le texte « sonne » français sans lui, c’était le bourrage : le clair avait un nombre impair de lettres. À l’inverse, un déchiffrement candidat qui ne produit aucun X final plausible est suspect.</p>')}` }
],
retenir: [
  'Produit programmé : trois boucles $i, j, k$, <b>assertions</b> sur les formats avant de calculer ; créer les lignes par compréhension, jamais <code>[[0] * q] * n</code> (aliasing).',
  'NumPy : <code>A @ B</code> produit matriciel, <code>A * B</code> coefficient par coefficient ; <code>np.eye(n)</code>, <code>np.concatenate((A, I), axis=1)</code> pour $(A | I)$, slicing <code>A[:, j]</code> et <code>A[i, :]</code>.',
  'NumPy calcule en <b>flottants</b> (approché, <code>LinAlgError</code> si singulière) ; <code>Fraction</code> donne l’exact, lentement.',
  'Gauss-Jordan programmé : descente + normalisation, puis <code>eliminer_au_dessus(M, c, c)</code> pour la remontée ; appliquer chaque opération à la <b>ligne entière</b>.',
  'Hill : nettoyer, bourrer avec X, blocs en <b>colonnes</b>, $K × bloc$ modulo 26, A = 0 … Z = 25.',
  'Clé Hill valide ⇔ $PGCD(det(K), 26) = 1$ ; $K^{-1} = det(K)^{-1}mat{d,-b;-c,a}$ modulo 26.',
  'Attaque : texte clair connu ($K = CP^{-1}$ mod 26), digrammes fréquents, ou force brute scorée sur les $157 248$ clés valides.'
],
pieges: [
  ['[[0] * q] * n', 'Toutes les lignes sont le même objet : utiliser une compréhension de liste.'],
  ['A * B en NumPy', 'Coefficient par coefficient ; le produit matriciel est A @ B.'],
  ['Clé de déterminant 2 ou 13', 'Non nul ne suffit pas : il faut PGCD(det(K), 26) = 1.'],
  ['Bloc en ligne au lieu de colonne', 'Hill calcule K fois la colonne du bloc ; la convention doit être la même au chiffrement et au déchiffrement.']
],
quiz: [
  Q('Dans produit(A, B) programmé à la main, les assertions servent à…', ['vérifier les formats avant de calculer', 'accélérer les boucles', 'arrondir les résultats', 'transposer les matrices'], 'Un format incompatible arrête le programme avec un message clair.'),
  Q('Après C = [[0]*3]*2 puis C[0][1] = 7, C vaut…', ['[[0,7,0],[0,7,0]]', '[[0,7,0],[0,0,0]]', '[[7,0,0],[0,0,0]]', 'erreur'], 'Les deux lignes sont le même objet (aliasing).'),
  Q('En NumPy, le produit matriciel de A et B s’écrit…', ['A @ B', 'A * B', 'A + B', 'A ** B'], 'A * B multiplie coefficient par coefficient.'),
  Q('En NumPy, A[:, 0] désigne…', ['la première colonne de A', 'la première ligne de A', 'le coefficient A[0][0]', 'la diagonale de A'], 'Slicing : toutes les lignes, colonne 0.'),
  Q('np.concatenate((A, np.eye(n)), axis=1) construit…', ['la matrice augmentée (A | I)', 'la somme A + I', 'le produit A @ I', 'la transposée de A'], 'Concaténation horizontale : I accolée à droite de A.'),
  Q('np.linalg.inv(A) renvoie…', ['un inverse approché en flottants (erreur si A singulière)', 'un inverse exact en fractions', 'la transposée de A', 'le déterminant de A'], 'NumPy travaille en float : résultats approchés.'),
  Q('Une clé de Hill K est utilisable si et seulement si…', ['PGCD(det(K), 26) = 1', 'det(K) ≠ 0', 'det(K) = 1', 'K est symétrique'], 'Il faut inverser det(K) modulo 26 : det impair et non multiple de 13.'),
  Q('Avant de chiffrer « Salut ! » avec Hill, le nettoyage et le bourrage donnent…', ['SALUTX', 'SALUT', 'SALUT!', 'XSALUT'], 'Majuscules, ponctuation retirée, X final car 5 lettres (impair).')
],
cartes: [
  C('Produit matriciel programmé : structure', 'Trois boucles i, j, k ; assertions sur les formats ; lignes créées par compréhension.'),
  C('NumPy : @ contre *', '@ = produit matriciel ; * = coefficient par coefficient.'),
  C('NumPy : (A | I) et colonne j', 'np.concatenate((A, np.eye(n)), axis=1) ; A[:, j].'),
  C('eliminer_au_dessus(M, ligne_pivot, colonne)', 'Annule le coefficient de la colonne dans chaque ligne au-dessus du pivot, en soustrayant facteur fois la ligne du pivot.'),
  C('Hill : préparation du texte', 'Majuscules sans accents ni espaces, bourrage X si impair, A = 0 … Z = 25, blocs en colonnes.'),
  C('Hill : clé valide et inverse', 'PGCD(det(K), 26) = 1 ; K⁻¹ = det(K)⁻¹ (d −b ; −c a) modulo 26.')
],
exos: [
  X('Exercice 1', { id: 'm5-1', niv: 1, src: 'TP · lecture de code', q: `<p>Prédire l’affichage de chaque extrait, puis expliquer.</p><pre class="f">C = [[0] * 3] * 2
C[0][1] = 7
print(C)</pre><pre class="f">C = [[0] * 3 for _ in range(2)]
C[0][1] = 7
print(C)</pre>`,
    indice: 'Dans le premier cas, les deux lignes sont-elles deux objets distincts ?',
    meth: 'Aliasing des listes : une même ligne partagée contre des lignes indépendantes.',
    s: `<p>Premier extrait : <code>[[0, 7, 0], [0, 7, 0]]</code>. <code>[[0] * 3] * 2</code> répète <b>la même liste</b> deux fois : modifier <code>C[0]</code> modifie aussi <code>C[1]</code>, car ce sont deux noms pour le même objet.</p><p>Deuxième extrait : <code>[[0, 7, 0], [0, 0, 0]]</code>. La compréhension crée une <b>nouvelle ligne</b> à chaque tour : les lignes sont indépendantes. C’est pour cela que <code>produit</code> initialise <code>C = [[0] * q for _ in range(n)]</code>.</p>` }),
  X('Exercice 2', { id: 'm5-2', niv: 2, src: 'TP · écriture de code', q: `<p>On donne <code>A = [[1,0,2],[3,1,1]]</code> et <code>B = [[2,1],[0,3],[1,0]]</code>.</p><ol><li>Que renvoie <code>produit(A, B)</code> (fonction du cours) ? Détaille le coefficient $c_{21}$.</li><li>Que se passe-t-il pour <code>produit(B, A)</code>… et pour <code>produit(A, A)</code> ?</li><li>Écrire une fonction <code>transposee(A)</code> qui renvoie la transposée d’une matrice (liste de listes), avec une assertion de rectangularité.</li></ol>`,
    indice: 'Formats : $A$ est $2 × 3$, $B$ est $3 × 2$. Pour la transposée, <code>resultat[j][i] = A[i][j]</code>.',
    meth: 'Lecture du produit ligne × colonne ; assertions de formats ; double boucle pour la transposée.',
    s: `<ol><li><code>produit(A, B)</code> renvoie <code>[[4, 1], [7, 6]]</code> : par exemple $c_{21} = 3×2 + 1×0 + 1×1 = 7$ (ligne 2 de $A$, colonne 1 de $B$), et $c_{11} = 1×2 + 0×0 + 2×1 = 4$.</li>
<li><code>produit(B, A)</code> est aussi possible ($(3 × 2)(2 × 3) → 3 × 3$) et renvoie <code>[[5,1,5],[9,3,3],[1,0,2]]</code> : $AB ≠ BA$, ne serait-ce que par le format. En revanche <code>produit(A, A)</code> déclenche l’assertion « formats incompatibles » : $A$ a 3 colonnes mais 2 lignes.</li>
<li><pre class="f">def transposee(A):
    n, p = len(A), len(A[0])
    assert all(len(ligne) == p for ligne in A), "A non rectangulaire"
    return [[A[i][j] for i in range(n)] for j in range(p)]</pre>
<p>La ligne <code>j</code> du résultat est la colonne <code>j</code> de <code>A</code> : le format passe de $n × p$ à $p × n$.</p></li></ol>` }),
  X('Exercice 3', { id: 'm5-3', niv: 1, src: 'TP · lecture de code NumPy', q: `<p>Prédire chaque affichage.</p><pre class="f">import numpy as np
A = np.array([[1, 2, 3], [4, 5, 6]], dtype=float)
print(A.shape)
print(A[:, 1])
print(A[1, :])
print(A[:, :2])
print(np.concatenate((A, np.eye(2)), axis=1).shape)</pre>`,
    indice: '<code>A[:, 1]</code> : toutes les lignes, colonne d’indice 1 (la deuxième).',
    meth: 'Slicing et formes : shape donne (lignes, colonnes).',
    s: `<ul><li><code>A.shape</code> : <code>(2, 3)</code>.</li><li><code>A[:, 1]</code> : la deuxième colonne, <code>[2. 5.]</code>.</li><li><code>A[1, :]</code> : la deuxième ligne, <code>[4. 5. 6.]</code>.</li><li><code>A[:, :2]</code> : les deux premières colonnes, <code>[[1. 2.] [4. 5.]]</code>.</li><li>Concaténation horizontale de $A$ ($2 × 3$) avec $I_2$ ($2 × 2$) : forme <code>(2, 5)</code>.</li></ul><p>Rappel : les indices commencent à 0, et les valeurs sont des flottants (d’où les points).</p>` }),
  X('Exercice 4', { id: 'm5-4', niv: 2, src: 'TP · écriture de code NumPy', q: `<p>Écrire un programme NumPy qui, pour $A = mat{2,1;1,1}$ et $B = mat{5;3}$, affiche $A @ A$, l’inverse de $A$, puis la solution de $AX = B$ de deux façons (<code>inv</code> et <code>solve</code>). Prédire les résultats exacts, puis dire ce que NumPy affiche.</p>`,
    indice: '$det(A) = 1$ : l’inverse est à coefficients entiers. La solution vérifie $2x + y = 5$ et $x + y = 3$.',
    meth: 'np.array, @, np.linalg.inv, np.linalg.solve.',
    s: `<pre class="f">import numpy as np

A = np.array([[2, 1], [1, 1]], dtype=float)
B = np.array([5, 3], dtype=float)
print(A @ A)
print(np.linalg.inv(A))
print(np.linalg.inv(A) @ B)
print(np.linalg.solve(A, B))</pre>
<p>Résultats exacts : $A^2 = mat{5,3;3,2}$ ; $det(A) = 2 - 1 = 1$ donc $A^{-1} = mat{1,-1;-1,2}$ ; $X = A^{-1}B = mat{5 - 3;-5 + 6} = mat{2;1}$. NumPy affiche ces valeurs en flottants : <code>[[5. 3.] [3. 2.]]</code>, <code>[[1. -1.] [-1. 2.]]</code>, puis <code>[2. 1.]</code> deux fois (éventuellement avec des arrondis du type <code>1.9999999</code> selon les cas : c’est le prix du calcul approché, et <code>solve</code> est en général plus précis que <code>inv</code> suivi d’un produit).</p>` }),
  X('Exercice 5', { id: 'm5-5', niv: 2, src: 'TP · lecture de code', q: `<p>On reprend <code>eliminer_au_dessus</code> du cours. Prédire le résultat de l’appel suivant, en détaillant le facteur utilisé pour chaque ligne.</p><pre class="f">M = [[1, 2, 3, 1],
     [0, 1, 4, 2],
     [0, 0, 2, 6]]
eliminer_au_dessus(M, 2, 2)
print(M)</pre><p>Que faudrait-il faire ensuite pour terminer la remontée ?</p>`,
    indice: 'Le pivot est <code>M[2][2] = 2</code> ; les lignes au-dessus sont les lignes 0 et 1.',
    meth: 'facteur = coefficient à annuler / pivot, ligne par ligne.',
    s: `<p>Pivot : $M[2][2] = 2$. Ligne 0 : facteur $= 3/2$, donc $L_1 ← L_1 - frac{3}{2}L_3 = (1, 2, 3 - 3, 1 - 9) = (1, 2, 0, -8)$. Ligne 1 : facteur $= 4/2 = 2$, donc $L_2 ← L_2 - 2L_3 = (0, 1, 4 - 4, 2 - 12) = (0, 1, 0, -10)$. Résultat :</p><pre class="f">[[1, 2, 0, -8],
 [0, 1, 0, -10],
 [0, 0, 2, 6]]</pre>
<p>La colonne 2 est nettoyée au-dessus du pivot. Pour terminer la remontée : normaliser la ligne 3 si on veut un pivot 1 ($L_3 ← frac{1}{2}L_3$), puis appeler <code>eliminer_au_dessus(M, 1, 1)</code> pour annuler le 2 en position $(1, 2)$ : $L_1 ← L_1 - 2L_2 = (1, 0, 0, 12)$. On lit alors la solution $(12, -10, 3)$ si la dernière colonne est un second membre.</p>` }),
  X('Exercice 6', { id: 'm5-6', niv: 2, src: 'TP · Hill', q: `<p>Chiffrer le mot <code>MATHS</code> avec la clé $K = mat{3,3;2,5}$ du cours, bloc par bloc. Vérifier en déchiffrant le résultat avec $K^{-1} = mat{15,17;20,9}$.</p>`,
    indice: '5 lettres : bourrage X, blocs <code>MA TH SX</code>.',
    meth: 'Nettoyage, bourrage, multiplication modulo 26.',
    s: `<p><code>MATHS</code> → bourrage : <code>MATHSX</code>, blocs <code>MA</code>, <code>TH</code>, <code>SX</code>.</p>
<ul><li><code>MA</code> $= mat{12;0}$ : $mat{36;24} ≡ mat{10;24}$ → <code>KY</code>.</li>
<li><code>TH</code> $= mat{19;7}$ : $mat{57 + 21;38 + 35} = mat{78;73} ≡ mat{0;21}$ → <code>AV</code>.</li>
<li><code>SX</code> $= mat{18;23}$ : $mat{54 + 69;36 + 115} = mat{123;151} ≡ mat{19;21}$ → <code>TV</code>.</li></ul>
<p>Cryptogramme : <code>KYAVTV</code>. Vérification : <code>KY</code> $= mat{10;24}$, $K^{-1}mat{10;24} = mat{150 + 408;200 + 216} = mat{558;416} ≡ mat{12;0}$ mod 26 → <code>MA</code> ✓ (et de même pour les autres blocs : on retrouve <code>MATHSX</code>).</p>` }),
  X('Exercice 7', { id: 'm5-7', niv: 3, src: 'TP · Hill', q: `<p>On reçoit le cryptogramme <code>SYVL</code>, chiffré avec la clé $K = mat{5,8;17,3}$.</p><ol><li>Vérifier que la clé est valide et calculer $K^{-1}$ modulo 26.</li><li>Déchiffrer <code>SYVL</code>.</li><li>Pourquoi la clé $mat{2,4;1,3}$ aurait-elle été refusée, alors que son déterminant est non nul ?</li></ol>`,
    indice: '$det(K) = 15 - 136 = -121$ ; ramène-le modulo 26 avant de chercher son inverse.',
    meth: 'Condition $PGCD(det, 26) = 1$, inverse modulaire, formule $2 × 2$ modulo 26.',
    s: `<ol><li>$det(K) = 5×3 - 8×17 = 15 - 136 = -121 ≡ 9$ mod 26 (car $-121 + 130 = 9$). $PGCD(9, 26) = 1$ : clé valide. Inverse de 9 modulo 26 : $9 × 3 = 27 ≡ 1$, donc $9^{-1} = 3$. Alors $$K^{-1} = 3mat{3,-8;-17,5} = mat{9,-24;-51,15} ≡ mat{9,2;1,15} mod 26$$</li>
<li><code>SY</code> $= mat{18;24}$ : $mat{9×18 + 2×24;18 + 15×24} = mat{210;378} ≡ mat{2;14}$ → <code>CO</code>. <code>VL</code> $= mat{21;11}$ : $mat{189 + 22;21 + 165} = mat{211;186} ≡ mat{3;4}$ → <code>DE</code>. Le message est <code>CODE</code>.</li>
<li>$det(mat{2,4;1,3}) = 6 - 4 = 2$ et $PGCD(2, 26) = 2 ≠ 1$ : 2 n’a pas d’inverse modulo 26 (aucun $u$ ne vérifie $2u ≡ 1$ mod 26, car $2u$ est pair). La matrice est inversible sur $ℝ$ mais pas modulo 26 : le déchiffrement serait impossible (deux clairs différents pourraient donner le même chiffré).</li></ol>` }),
  X('Exercice 8', { id: 'm5-8', niv: 3, src: 'Défi · texte clair connu', q: `<p>Un message est chiffré par Hill $2 × 2$ avec une clé inconnue $K$. On sait que le bloc clair <code>DE</code> donne le bloc chiffré <code>VA</code>, et que <code>AB</code> donne <code>DF</code>.</p><ol><li>Écrire ces informations sous la forme $KP = C$ avec $P$ et $C$ des matrices $2 × 2$ (blocs en colonnes).</li><li>Calculer $P^{-1}$ modulo 26, puis retrouver la clé $K$.</li><li>Déchiffrer alors le début de message <code>TUOT</code>.</li></ol>`,
    indice: '<code>DE</code> $= mat{3;4}$, <code>AB</code> $= mat{0;1}$ ; $det(P) = 3$, d’inverse $9$ modulo 26.',
    meth: 'Texte clair connu : $K = CP^{-1}$ modulo 26.',
    s: `<ol><li>Blocs en colonnes : $P = mat{3,0;4,1}$ (colonnes <code>DE</code> et <code>AB</code>) et $C = mat{21,3;0,5}$ (colonnes <code>VA</code> $= mat{21;0}$ et <code>DF</code> $= mat{3;5}$). L’information « $K$ envoie chaque bloc clair sur le bloc chiffré » s’écrit $KP = C$.</li>
<li>$det(P) = 3×1 - 0×4 = 3$, $PGCD(3, 26) = 1$ : $P$ est inversible modulo 26. Inverse de 3 modulo 26 : $3 × 9 = 27 ≡ 1$, donc $$P^{-1} = 9mat{1,0;-4,3} = mat{9,0;-36,27} ≡ mat{9,0;16,1} mod 26$$ Puis $K = CP^{-1} = mat{21,3;0,5}mat{9,0;16,1} = mat{189 + 48,3;80,5} ≡ mat{3,3;2,5}$ mod 26 : c’est la clé du cours !</li>
<li>Avec $K^{-1} = mat{15,17;20,9}$ : <code>TU</code> → <code>BO</code> et <code>OT</code> → <code>NJ</code> : le message commence par <code>BONJ…</code>, sans doute « BONJOUR ». Deux blocs connus ont suffi à casser le chiffrement.</li></ol>` })
]
}
]
};
