/* Contenu du cours — inversion de matrices (TD 6 et 7 de R1.07). Écrit avec les outils de maths/lib.js. */
COURS.inversion = {
id: 'inversion', nom: 'Inversion de matrices', page: 'inversion.html', partie: 'Sous-chapitre 2.3', titre: 'Inverse d’une matrice, Gauss-Jordan et systèmes AX = B',
hero: 'Diviser… par une matrice : inverse, polynôme annulateur et Gauss-Jordan',
lead: 'Quatre chapitres : la notion d’inverse et ses règles de calcul, les cas particuliers (diagonale, triangulaire, polynôme annulateur), l’algorithme de Gauss-Jordan pour inverser n’importe quelle matrice, puis la résolution d’un système $AX = B$ avec l’inverse.',
outils: ['inv', 'gauss', 'prod'],
pieges: [
  ['L’ordre dans (AB)⁻¹', '$(AB)^{-1} = B^{-1}A^{-1}$ : l’ordre s’inverse (on défait d’abord $B$).'],
  ['La formule 2 × 2', 'On échange les termes diagonaux $a$ et $d$ ; on change le signe des termes $b$ et $c$ ; on divise par $ad - bc$.'],
  ['AX = B', '$X = A^{-1}B$ (inverse à gauche), jamais $BA^{-1}$.']
],
chapitres: [
{
id: 'i1', court: 'Matrice inversible, formule 2 × 2', titre: 'Matrice inversible, propriétés et formule en dimension 2', duree: '1 h 15',
resume: 'Définition de l’inverse, unicité, règles de calcul ($(AB)^{-1} = B^{-1}A^{-1}$, puissances, simplification) et formule explicite pour les matrices $2 × 2$.',
intro: 'Pour résoudre $ax = b$ avec des nombres, on divise : $x = a^{-1}b$. Pour des matrices, on ne « divise » pas, mais on peut parfois <b>multiplier par un inverse</b>. Une matrice qui admet un inverse est dite <b>inversible</b>. Ce chapitre donne la définition, les règles de calcul, et la formule qui permet d’inverser une matrice $2 × 2$ en une ligne.',
objectifs: [
  'donner la <b>définition</b> d’une matrice inversible et reconnaître $A^{-1}$ ;',
  'appliquer les <b>règles</b> : $(A^{-1})^{-1} = A$, $(AB)^{-1} = B^{-1}A^{-1}$, $(A^k)^{-1} = A^{-k}$ ;',
  'utiliser la <b>formule $2 × 2$</b> et le test $ad - bc ≠ 0$ ;',
  'savoir qu’on peut <b>simplifier</b> par une matrice inversible.'
],
prerequis: ['Chapitres 5 et 6 : matrices, produit, non-commutativité.', 'Le déterminant des systèmes $2 × 2$ : $ad - bc$ (chapitre 1).'],
sections: [
{ t: 'Définition et premières remarques', h: `
${bDef('Matrice inversible, inverse', `<p>Soit $A ∈ ℳ_n(ℝ)$ une matrice <b>carrée</b>. On dit que $A$ est <b>inversible</b> s’il existe une matrice carrée $B ∈ ℳ_n(ℝ)$ telle que $$AB = I_n et BA = I_n$$ Si une telle $B$ existe, elle est <b>unique</b> : on l’appelle l’<b>inverse</b> de $A$ et on la note $A^{-1}$. L’ensemble des matrices inversibles d’ordre $n$ est noté $GL_n(ℝ)$ (groupe linéaire).</p>`)}
${bRem('Remarques', `<ul><li>$I_n$ est inversible et $I_n^{-1} = I_n$.</li><li>La matrice nulle n’est <b>jamais</b> inversible : $0_n × B = 0_n ≠ I_n$.</li><li>Pour $p ∈ ℕ^*$, on note $A^{-p} = (A^{-1})^p$.</li><li>Seules les matrices <b>carrées</b> peuvent être inversibles.</li></ul>`)}
${bEx('Vérifier un inverse', `<p>$A = mat{2,1;5,3}$ et $B = mat{3,-1;-5,2}$. Alors $AB = mat{6-5,-2+2;15-15,-5+6} = mat{1,0;0,1}$ et de même $BA = I_2$. Donc $A$ est inversible et $A^{-1} = B$.</p>`)}
${quick('Si $A$ est inversible d’inverse $B$, que vaut $AB$ ? (écris I ou 0)', 'I|i', 'Par définition $AB = BA = I_n$, la matrice identité.')}` },

{ t: 'La formule pour les matrices 2 × 2', h: `
${bThm('Inverse d’une matrice $2 × 2$', `<p>Soit $A = mat{a,b;c,d}$ et $δ = ad - bc$ (<b>déterminant</b>).</p><ul>
<li>$A$ est inversible <b>si et seulement si</b> $ad - bc ≠ 0$ ;</li>
<li>dans ce cas, $$A^{-1} = frac{1}{ad - bc}mat{d,-b;-c,a}$$</li></ul>`)}
${bMeth('Retenir la formule', `<p>« On <b>échange</b> les deux termes de la diagonale ($a ↔ d$), on <b>change le signe</b> des deux autres ($b → -b$ et $c → -c$), et on divise par $ad - bc$. »</p>`)}
${bEx('Deux calculs', `<ul><li>$A = mat{-1,-2;3,5}$ : $ad - bc = -5 + 6 = 1 ≠ 0$ ; $A^{-1} = frac{1}{1}mat{5,2;-3,-1}$.</li>
<li>$B = mat{2,1;5,3}$ : $ad - bc = 6 - 5 = 1$ ; $B^{-1} = mat{3,-1;-5,2}$.</li>
<li>$C = mat{1,2;3,6}$ : $ad - bc = 6 - 6 = 0$ : <b>non inversible</b> (la 2e ligne est le triple de la 1re).</li></ul>`)}
${bTrap('Les deux confusions de la formule', '<p>(1) Échanger $a$ et $d$ mais changer le signe de $b$ et $c$ seulement : ne pas mélanger les deux opérations ! (2) Oublier le facteur $frac{1}{ad - bc}$ (voir le piège n° 3 du DS) : à écrire en facteur global ou à distribuer sur chaque coefficient.</p>')}
${bProof('pourquoi la formule marche', `<p>$mat{a,b;c,d}mat{d,-b;-c,a} = mat{ad - bc,-ab + ba;cd - dc,-cb + da} = (ad - bc)I_2$. Si $ad - bc ≠ 0$, on divise : on obtient $I_2$, donc $mat{d,-b;-c,a}/(ad - bc)$ est un inverse. Si $ad - bc = 0$, le produit vaut $0$ : $A$ est un diviseur de zéro, donc non inversible.</p>`)}
${demo('inv', { ivA: '2 1 ; 5 3', ivB: '' }, 'Teste l’inversion d’une matrice 2 × 2 : l’outil affiche le déterminant puis les étapes')}
${quick('Calcule $ad - bc$ pour $mat{3,1;7,2}$.', '-1|−1', '$ad - bc = 3 × 2 - 1 × 7 = 6 - 7 = -1$.')}` },

{ t: 'Règles de calcul avec les inverses', h: `
${bProp('Règles pour $A, B ∈ GL_n(ℝ)$', `<ol>
<li><b>Involution</b> : $A^{-1}$ est inversible et $(A^{-1})^{-1} = A$.</li>
<li><b>Inverse d’un produit</b> : $AB$ est inversible et $$(AB)^{-1} = B^{-1}A^{-1}$$ (<b>l’ordre est inversé</b>).</li>
<li><b>Puissances</b> : pour tout $k ∈ ℤ$, $(A^k)^{-1} = (A^{-1})^k = A^{-k}$.</li>
<li><b>Simplification</b> : si $C$ est inversible, $AC = BC ⇔ A = B$ et $CA = CB ⇔ A = B$.</li></ol>`)}
${bProof('l’inverse d’un produit', `<p>$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I$. (Et de même dans l’autre sens.) Image : pour défaire « on enfile des chaussettes, puis des chaussures », on retire d’abord les chaussures — la <b>dernière</b> opération faite est la <b>première</b> défaite.</p>`)}
${bTrap('(AB)⁻¹ n’est pas A⁻¹B⁻¹', '<p>Écrire $(AB)^{-1} = A^{-1}B^{-1}$ est faux en général, car $A$ et $B$ ne commutent pas. Le bon ordre est $B^{-1}A^{-1}$.</p>')}
${bRem('La simplification est possible… avec un inverse', '<p>Rappel du chapitre 6 : $AB = AC$ n’autorise pas à conclure $B = C$. Mais si $A$ est <b>inversible</b>, on multiplie à gauche par $A^{-1}$ : $A^{-1}AB = A^{-1}AC$, soit $B = C$. C’est exactement ce qui était impossible pour $A = mat{0,-1;0,3}$ (de déterminant 0, donc non inversible).</p>')}
${quick('Si $A$ et $B$ sont inversibles, $(AB)^{-1} = $ ? (écris BA ou AB sous forme B^-1 A^-1)', 'B^-1A^-1|B^{-1}A^{-1}|B-1A-1|b^-1a^-1', 'L’ordre est inversé : $(AB)^{-1} = B^{-1}A^{-1}$.')}` }
],
retenir: [
  '$A$ <b>carrée</b> est inversible si $∃B$ : $AB = BA = I_n$ ; $B$ est unique, notée $A^{-1}$. La matrice nulle n’est jamais inversible.',
  '$2 × 2$ : $A = mat{a,b;c,d}$ est inversible ⇔ $ad - bc ≠ 0$ et $A^{-1} = frac{1}{ad - bc}mat{d,-b;-c,a}$.',
  '$(A^{-1})^{-1} = A$ ; $(AB)^{-1} = B^{-1}A^{-1}$ (<b>ordre inversé</b>) ; $(A^k)^{-1} = A^{-k}$.',
  'Si $C$ est inversible : $AC = BC ⇒ A = B$ (simplification possible).'
],
quiz: [
  Q('Une matrice A est inversible si…', ['il existe B avec AB = BA = I', 'A est symétrique', 'A est nulle', 'A a des coefficients entiers'], 'La définition exige AB = BA = Iₙ avec B carrée de même ordre.'),
  Q('La matrice nulle est-elle inversible ?', ['non, jamais', 'oui', 'oui si n = 1', 'oui si elle est carrée'], '0 × B = 0 ≠ I.'),
  Q('Pour (a b ; c d), l’inverse existe si et seulement si…', ['ad − bc ≠ 0', 'ad + bc ≠ 0', 'a ≠ d', 'b ≠ c'], 'δ = ad − bc est le déterminant.'),
  Q('L’inverse de (2 1 ; 5 3) est…', ['(3 −1 ; −5 2)', '(3 1 ; 5 2)', '(2 −1 ; −5 3)', '(−3 1 ; 5 −2)'], 'δ = 1 : on échange 2 et 3, on change le signe de 1 et 5.'),
  Q('(AB)⁻¹ est égal à…', ['B⁻¹A⁻¹', 'A⁻¹B⁻¹', 'A⁻¹ + B⁻¹', 'AB'], 'L’ordre est inversé.'),
  Q('La matrice (1 2 ; 3 6) est…', ['non inversible', 'inversible', 'l’identité', 'diagonale'], '1×6 − 2×3 = 0.'),
  Q('Si A est inversible, de AB = AC on déduit…', ['B = C', 'rien', 'A = 0', 'B = 0'], 'On multiplie à gauche par A⁻¹.'),
  Q('(A⁻¹)⁻¹ vaut…', ['A', 'A⁻¹', 'Iₙ', 'A²'], 'L’inverse de l’inverse est la matrice de départ.')
],
cartes: [
  C('Définition de matrice inversible', 'Matrice carrée A telle qu’il existe B avec AB = BA = Iₙ.'),
  C('Formule de l’inverse 2×2', '1/(ad−bc) × (d −b ; −c a).'),
  C('Test d’inversibilité 2×2', 'ad − bc ≠ 0.'),
  C('Inverse d’un produit', '(AB)⁻¹ = B⁻¹A⁻¹.'),
  C('Peut-on simplifier AC = BC ?', 'Oui si C est inversible (on multiplie par C⁻¹).'),
  C('Notation GLₙ(ℝ)', 'Ensemble des matrices carrées inversibles d’ordre n.')
],
exos: [
  X('Exercice 1', { id: 'i1-1', niv: 2, src: 'TD 6 · ex. 1', q: `<p>On considère $A = mat{-1,-2;3,5}$ et $B = mat{2,1;5,3}$.</p><ol><li>Vérifier que $A$ et $B$ sont inversibles et calculer $A^{-1}$ et $B^{-1}$.</li><li>Calculer $AB$, puis $(AB)^{-1}$.</li><li>Vérifier que $(AB)^{-1} = B^{-1}A^{-1}$. Calculer aussi $(BA)^{-1}$.</li><li>Déterminer $A^{-2} = (A^{-1})^2$.</li></ol>`,
    indice: 'Pour chaque matrice, calcule d’abord $ad - bc$.',
    meth: 'Formule $2 × 2$ ; produit ; $(AB)^{-1} = B^{-1}A^{-1}$.',
    s: `<ol><li>$ad - bc = (-1)×5 - (-2)×3 = 1 ≠ 0$ pour $A$ ; $2×3 - 1×5 = 1 ≠ 0$ pour $B$. Donc $$A^{-1} = mat{5,2;-3,-1}, B^{-1} = mat{3,-1;-5,2}$$</li>
<li>$AB = mat{-1×2 + (-2)×5, -1×1 + (-2)×3; 3×2 + 5×5, 3×1 + 5×3} = mat{-12,-7;31,18}$. Son déterminant : $-12×18 - (-7)×31 = -216 + 217 = 1$, donc $$(AB)^{-1} = mat{18,7;-31,-12}$$</li>
<li>$B^{-1}A^{-1} = mat{3,-1;-5,2}mat{5,2;-3,-1} = mat{15+3,6+1;-25-6,-10-2} = mat{18,7;-31,-12}$ ✓ : l’égalité est vérifiée. Puis $(BA)^{-1} = A^{-1}B^{-1} = mat{5,2;-3,-1}mat{3,-1;-5,2} = mat{5,-1;-4,1}$ (l’ordre est donc différent, et $(BA)^{-1} ≠ (AB)^{-1}$).</li>
<li>$A^{-2} = (A^{-1})^2 = mat{5,2;-3,-1}mat{5,2;-3,-1} = mat{19,8;-12,-5}$.</li></ol>` }),
  X('Exercice 2', { id: 'i1-2', niv: 1, src: 'Entraînement', q: `<p>Parmi $M_1 = mat{3,1;7,2}$, $M_2 = mat{1,2;3,6}$, $M_3 = mat{4,-2;-6,3}$, lesquelles sont inversibles ? Donner l’inverse quand il existe.</p>`,
    indice: 'Calcule $ad - bc$ pour chacune.',
    meth: 'Test du déterminant, puis formule.',
    s: `<ul><li>$M_1$ : $ad - bc = 6 - 7 = -1 ≠ 0$ ; $M_1^{-1} = frac{1}{-1}mat{2,-1;-7,3} = mat{-2,1;7,-3}$.</li>
<li>$M_2$ : $6 - 6 = 0$ : non inversible.</li>
<li>$M_3$ : $12 - 12 = 0$ : non inversible (deuxième ligne $= -frac{3}{2}$ fois la première).</li></ul>` }),
  X('Exercice 3', { id: 'i1-3', niv: 2, src: 'Entraînement', q: `<p>Pour quelle(s) valeur(s) du réel $a$ la matrice $M = mat{a,2;3,6}$ est-elle inversible ? Donner alors $M^{-1}$.</p>`,
    indice: '$ad - bc = 6a - 6$.',
    meth: 'Résoudre $ad - bc ≠ 0$.',
    s: `<p>$ad - bc = 6a - 6 = 6(a - 1)$. Elle est non nulle si $a ≠ 1$. Pour $a ≠ 1$ : $$M^{-1} = frac{1}{6(a - 1)}mat{6,-2;-3,a}$$ Pour $a = 1$ : $M$ n’est pas inversible (deuxième ligne $= 3 ×$ première).</p>` }),
  X('Exercice 4', { id: 'i1-4', niv: 2, src: 'Entraînement', q: `<p>Soit $A = mat{1,1;0,1}$ et $B = mat{2,3;1,4}$. Résoudre $AX = B$ puis $XA = B$ (inconnue $X ∈ ℳ_2(ℝ)$). Les deux solutions sont-elles égales ?</p>`,
    indice: '$A^{-1} = mat{1,-1;0,1}$. Attention à l’ordre !',
    meth: '$AX = B ⇒ X = A^{-1}B$ ; $XA = B ⇒ X = BA^{-1}$.',
    s: `<p>$A$ est inversible ($1 - 0 = 1$) et $A^{-1} = mat{1,-1;0,1}$.</p><ul><li>$AX = B$ : on multiplie <b>à gauche</b> par $A^{-1}$ : $X = A^{-1}B = mat{1,-1;1,4}$.</li><li>$XA = B$ : on multiplie <b>à droite</b> par $A^{-1}$ : $X = BA^{-1} = mat{2,1;1,3}$.</li></ul><p>Les deux solutions sont <b>différentes</b> : l’ordre compte.</p>` })
]
},

{
id: 'i2', court: 'Cas particuliers et polynôme annulateur', titre: 'Inverses particuliers et polynôme annulateur', duree: '1 h 15',
resume: 'Inverse d’une matrice diagonale ou triangulaire, inverse par identification, et la méthode « polynôme annulateur » qui donne $A^{-1}$ sans pivot ; inversibilité selon un paramètre.',
intro: 'Pas besoin de grosse machinerie pour toutes les matrices : une <b>diagonale</b> s’inverse en un clin d’œil, une <b>triangulaire</b> se reconnaît tout de suite, et une matrice qui vérifie une relation comme $A^2 - 2A + I = 0$ <b>s’inverse sans calcul de pivot</b>. Ce sont des astuces fréquentes en DS.',
objectifs: [
  'inverser une matrice <b>diagonale</b> et reconnaître l’inversibilité d’une <b>triangulaire</b> ;',
  'trouver un inverse par <b>identification</b> ($TB = I$) ;',
  'utiliser un <b>polynôme annulateur</b> : $A^2 + αA + βI = 0$ avec $β ≠ 0$ ;',
  '<b>discuter</b> l’inversibilité d’une matrice $2 × 2$ selon un paramètre.'
],
prerequis: ['Chapitre 9 : définition de l’inverse et formule $2 × 2$.'],
sections: [
{ t: 'Diagonales et triangulaires', h: `
${bMeth('Inverse d’une matrice diagonale ou triangulaire', `<ul>
<li>Si $D = diag(d_1, d_2, …, d_n)$ avec tous les $d_i ≠ 0$, alors $D$ est inversible et $$D^{-1} = diag(frac{1}{d_1}, frac{1}{d_2}, …, frac{1}{d_n})$$</li>
<li>Une matrice <b>triangulaire</b> est inversible <b>si et seulement si</b> tous ses termes diagonaux sont non nuls.</li></ul>`)}
${bEx('Une diagonale', `<p>$D = mat{2,0,0;0,-4,0;0,0,5}$ : $D^{-1} = mat{frac{1}{2},0,0;0,-frac{1}{4},0;0,0,frac{1}{5}}$.</p>`)}
${bTrap('Un seul 0 sur la diagonale suffit', '<p>$mat{1,0,0;0,0,0;0,0,3}$ n’est pas inversible : la 2e ligne est nulle. Pour une diagonale, il suffit qu’un seul $d_i$ soit nul.</p>')}
${quick('L’inverse de $diag(2, 5)$ a pour premier terme diagonal ?', '1/2|0.5|0,5', '$frac{1}{d_1} = frac{1}{2}$.')}` },

{ t: 'Inverse par identification', h: `
${bMeth('Poser $TB = I$ et résoudre', `<p>On cherche $B = mat{a,b,c;d,e,f;g,h,i}$ telle que $TB = I_3$ : cela donne <b>des systèmes d’équations</b>, un par colonne de $B$.</p>`)}
${bEx('Une matrice triangulaire $3 × 3$', `<p>$T = mat{1,0,0;0,2,0;1,0,3}$ (triangulaire inférieure, diagonale 1, 2, 3 : inversible).</p>
<p>Pour $B = mat{a,b,c;d,e,f;g,h,i}$, la première colonne de $TB$ est $(a, 2d, a + 3g)$. On veut $(1, 0, 0)$ : $a = 1$, $d = 0$, $1 + 3g = 0$ donc $g = -frac{1}{3}$. Les autres colonnes donnent de même : $$T^{-1} = mat{1,0,0;0,frac{1}{2},0;-frac{1}{3},0,frac{1}{3}}$$</p>
<p>Contrôle : $TT^{-1} = mat{1,0,0;0,1,0;1 - 1,0,1} = I_3$ ✓.</p>`)}
${bRem('Quand utiliser cette méthode ?', '<p>Pour des petites matrices avec beaucoup de zéros. Dès que la matrice est « pleine » ou plus grande, préfère Gauss-Jordan (chapitre 11), qui organise exactement ces mêmes calculs sans écrire d’inconnues.</p>')}` },

{ t: 'Polynôme annulateur : inverser sans pivot', h: `
${bMeth('Inversion via une relation polynomiale', `<p>Si $A^2 + αA + βI_n = 0$ avec <b>$β ≠ 0$</b>, on factorise par $A$ : $A(A + αI_n) = -βI_n$, d’où $$A × [-frac{1}{β}(A + αI_n)] = I_n$$ Donc $A$ est <b>inversible</b> et $$A^{-1} = -frac{1}{β}(A + αI_n)$$ sans aucun pivot ni division de lignes.</p>`)}
${bTrap('Si β = 0, on ne peut rien conclure', '<p>Avec $A^2 + αA = 0$ (terme constant nul), on ne peut pas isoler $I_n$ : $A(A + αI) = 0$ montre au contraire que $A$ est <b>diviseur de zéro</b> (si $A + αI ≠ 0$), donc <b>non inversible</b>.</p>')}
${bEx('Exemple guidé', `<p>$A = mat{2,1;0,1}$. On calcule $A^2 = mat{4,3;0,1}$, puis $A^2 - 3A + 2I = mat{4-6+2,3-3;0,1-3+2} = 0$.</p>
<p>Donc $A^2 - 3A + 2I = 0$, soit $A(3I - A) = 2I$, d’où $A^{-1} = frac{1}{2}(3I - A) = frac{1}{2}mat{1,-1;0,2} = mat{frac{1}{2},-frac{1}{2};0,1}$.</p>
<p>Vérification : $A A^{-1} = mat{2,1;0,1}mat{frac{1}{2},-frac{1}{2};0,1} = mat{1,-1+1;0,1} = I$ ✓.</p>`)}
${bRem('Bonus : calculer $A^3$ sans multiplier', '<p>De $A^2 = 3A - 2I$ on tire $A^3 = 3A^2 - 2A = 3(3A - 2I) - 2A = 7A - 6I = mat{8,7;0,1}$. Un polynôme annulateur réduit toutes les puissances à une combinaison $αA + βI$.</p>')}
${quick('Si $A^2 - 4A + 3I = 0$, que vaut $A^{-1}$ ? (écris 1/3 (4I - A) en tapant 4I-A)', '(4I-A)/3|1/3(4I-A)|1/3*(4I-A)|(1/3)(4I-A)', '$A^2 - 4A = -3I$ donc $A(A - 4I) = -3I$, soit $A × frac{1}{3}(4I - A) = I$ : $A^{-1} = frac{1}{3}(4I - A)$.')}` },

{ t: 'Inversibilité avec un paramètre', h: `
<p>Pour une matrice $2 × 2$ qui dépend d’un paramètre, on calcule $ad - bc$ <b>comme expression du paramètre</b>, on le <b>factorise</b>, puis on repère les valeurs qui l’annulent (exactement comme dans les systèmes à paramètre).</p>
${bEx('$M_α = mat{α+1,1;2,α}$', `<p>$ad - bc = α(α + 1) - 2 = α^2 + α - 2 = (α + 2)(α - 1)$.</p><ul>
<li>$α ∉ \\{-2, 1\\}$ : inversible, $$M_α^{-1} = frac{1}{(α + 2)(α - 1)}mat{α,-1;-2,α+1}$$</li>
<li>$α = 1$ ou $α = -2$ : $ad - bc = 0$, <b>non inversible</b>.</li></ul>`)}
${quick('Pour quelles valeurs de $α$ la matrice précédente n’est-elle PAS inversible ? (écris les deux valeurs séparées par une virgule, ex. 3,4)', '1,-2|-2,1|1 et -2|-2 et 1', '$(α + 2)(α - 1) = 0$ donne $α = -2$ ou $α = 1$.')}` }
],
retenir: [
  'Diagonale inversible ⇔ aucun $d_i$ nul ; $D^{-1} = diag(1/d_i)$. Triangulaire inversible ⇔ diagonale sans 0.',
  '<b>Identification</b> : poser $TB = I$ et résoudre (petites matrices).',
  '$A^2 + αA + βI = 0$ avec $β ≠ 0$ ⇒ $A^{-1} = -frac{1}{β}(A + αI)$.',
  'Si $β = 0$ : on ne peut pas conclure l’inversibilité (au contraire, diviseur de zéro).',
  'Avec paramètre : $ad - bc$ factorisé, valeurs critiques, disjonction de cas.'
],
quiz: [
  Q('Une matrice diagonale est inversible si…', ['tous ses termes diagonaux sont non nuls', 'un terme diagonal est non nul', 'elle est symétrique', 'elle est nulle'], 'Un seul zéro rend la matrice non inversible.'),
  Q('L’inverse de diag(2, 5) est…', ['diag(1/2, 1/5)', 'diag(−2, −5)', 'diag(5, 2)', 'diag(2, 5)'], 'On inverse chaque terme diagonal.'),
  Q('Une triangulaire est inversible si…', ['sa diagonale ne contient aucun 0', 'elle est carrée', 'elle a des 1 sur la diagonale', 'elle est supérieure'], 'Condition : tous les termes diagonaux non nuls.'),
  Q('Si A² − 3A + 2I = 0, alors A⁻¹ =', ['(3I − A)/2', '3I − A', 'A − 3I', '(A − 3I)/2'], 'A(3I − A) = 2I donc A⁻¹ = (3I − A)/2.'),
  Q('Si A² + 5A = 0 (β = 0), peut-on conclure que A est inversible ?', ['non (en général non inversible)', 'oui', 'oui si A est carrée', 'oui si A ≠ 0'], 'On ne peut pas isoler I ; A(A + 5I) = 0 suggère un diviseur de zéro.'),
  Q('(α+2)(α−1) = 0 pour…', ['α = −2 ou α = 1', 'α = 2 ou α = −1', 'α = 0', 'aucune valeur'], 'Produit nul : l’un des facteurs est nul.'),
  Q('Pour A = (2 1 ; 0 1), A² − 3A + 2I vaut…', ['la matrice nulle', 'I', 'A', '2A'], '(4 3 ; 0 1) − (6 3 ; 0 3) + (2 0 ; 0 2) = 0.'),
  Q('L’avantage du polynôme annulateur est…', ['trouver A⁻¹ sans pivot', 'trouver les valeurs propres', 'calculer le rang', 'transposer A'], 'On exprime A⁻¹ comme combinaison de A et I.')
],
cartes: [
  C('Inverse de diag(d₁,…,dₙ)', 'diag(1/d₁, …, 1/dₙ) si aucun dᵢ n’est nul.'),
  C('Triangulaire inversible ?', 'Si et seulement si tous ses termes diagonaux sont non nuls.'),
  C('Polynôme annulateur A² + αA + βI = 0 (β ≠ 0)', 'A⁻¹ = −(1/β)(A + αI).'),
  C('Que dire si A² + αA = 0 ?', 'Pas d’inversibilité : A(A + αI) = 0 (diviseur de zéro).'),
  C('Inversibilité avec paramètre', 'Factoriser ad − bc, trouver les valeurs critiques.'),
  C('A² = 3A − 2I implique A³ =', '7A − 6I.')
],
exos: [
  X('Exercice 2', { id: 'i2-1', niv: 2, src: 'TD 6 · ex. 2', q: `<p>Soit la matrice triangulaire inférieure $T = mat{1,0,0;0,2,0;1,0,3}$. Par identification en posant $TB = I_3$, ou par résolution directe de système, déterminer $T^{-1}$.</p>`,
    indice: 'La diagonale (1, 2, 3) ne contient pas 0 : $T$ est inversible.',
    meth: 'Poser $B = (b_{ij})$ et résoudre $TB = I$ colonne par colonne.',
    s: `<p>Les termes diagonaux sont non nuls : $T$ est inversible. Avec $B = mat{a,b,c;d,e,f;g,h,i}$ : $$TB = mat{a,b,c;2d,2e,2f;a + 3g,b + 3h,c + 3i}$$ On veut $TB = I_3$ :</p><ul>
<li>ligne 1 : $a = 1$, $b = 0$, $c = 0$ ;</li><li>ligne 2 : $2d = 0$, $2e = 1$, $2f = 0$ : $d = 0$, $e = frac{1}{2}$, $f = 0$ ;</li><li>ligne 3 : $a + 3g = 0$, $b + 3h = 0$, $c + 3i = 1$ : $g = -frac{1}{3}$, $h = 0$, $i = frac{1}{3}$.</li></ul>
$$T^{-1} = mat{1,0,0;0,frac{1}{2},0;-frac{1}{3},0,frac{1}{3}}$$` }),
  X('Exercice 3', { id: 'i2-2', niv: 2, src: 'TD 6 · ex. 3', q: `<p>On considère $A = mat{-1,-2,0;2,3,0;0,0,1}$.</p><ol><li>Calculer $A^2$.</li><li>Calculer $2A - A^2$. Que remarque-t-on ?</li><li>En déduire l’expression de $A^{-1}$ sans résoudre de système ni faire de pivot.</li></ol>`,
    indice: '$A^2 = 2A - I$ ?',
    meth: 'Polynôme annulateur : $A^2 - 2A + I = 0$.',
    s: `<ol><li>$A^2 = mat{1-4,2-6,0;-2+6,-4+9,0;0,0,1} = mat{-3,-4,0;4,5,0;0,0,1}$.</li>
<li>$2A - A^2 = mat{-2+3,-4+4,0;4-4,6-5,0;0,0,2-1} = mat{1,0,0;0,1,0;0,0,1} = I_3$.</li>
<li>Donc $2A - A^2 = I$, soit $A(2I - A) = I$ : $A$ est <b>inversible</b> et $$A^{-1} = 2I - A = mat{3,2,0;-2,-1,0;0,0,1}$$ Vérification : première ligne de $AA^{-1}$ : $(-1)×3 + (-2)(-2) = 1$, $(-1)×2 + (-2)(-1) = 0$ : on retrouve $(1, 0, 0)$ ✓.</li></ol>` }),
  X('Exercice 4.1 à 4.3', { id: 'i2-3', niv: 1, src: 'TD 6 · ex. 4', q: `<p>Déterminer si les matrices suivantes sont inversibles et, le cas échéant, calculer leur inverse : $M_1 = mat{3,1;7,2}$, $M_2 = mat{2,-3;-3,4}$, $M_3 = mat{0,1;-1,0}$.</p>`,
    indice: 'Calcule $ad - bc$ pour chaque matrice.',
    meth: 'Formule $2 × 2$.',
    s: `<ul><li>$M_1$ : $ad - bc = 6 - 7 = -1 ≠ 0$ ; $M_1^{-1} = frac{1}{-1}mat{2,-1;-7,3} = mat{-2,1;7,-3}$.</li>
<li>$M_2$ : $ad - bc = 8 - 9 = -1 ≠ 0$ ; $M_2^{-1} = frac{1}{-1}mat{4,3;3,2} = mat{-4,-3;-3,-2}$.</li>
<li>$M_3$ : $ad - bc = 0×0 - 1×(-1) = 1 ≠ 0$ ; $M_3^{-1} = mat{0,-1;1,0}$ (c’est une rotation d’un quart de tour et son inverse la rotation inverse).</li></ul>` }),
  X('Exercice 4.4', { id: 'i2-4', niv: 3, src: 'TD 6 · ex. 4', q: `<p>Étudier l’inversibilité de $M_α = mat{α+1,1;2,α}$ en fonction du paramètre réel $α$, et calculer $M_α^{-1}$ quand elle existe.</p>`,
    indice: 'Factorise $α^2 + α - 2$.',
    meth: 'Déterminant factorisé, valeurs critiques, formule $2 × 2$.',
    s: `<p>$ad - bc = α(α + 1) - 2 = α^2 + α - 2 = (α + 2)(α - 1)$.</p><ul>
<li><b>$α ≠ -2$ et $α ≠ 1$</b> : $M_α$ est inversible, avec $$M_α^{-1} = frac{1}{(α + 2)(α - 1)}mat{α,-1;-2,α+1}$$</li>
<li><b>$α = 1$</b> : $M_1 = mat{2,1;2,1}$ (deux lignes égales), non inversible.</li>
<li><b>$α = -2$</b> : $M_{-2} = mat{-1,1;2,-2}$ (la 2e ligne vaut $-2$ fois la 1re), non inversible.</li></ul>` }),
  X('Exercice 5', { id: 'i2-5', niv: 2, src: 'Entraînement', q: `<p>Soit $B = mat{1,0;0,0}$. Montrer que $B^2 - B = 0$. Peut-on en déduire que $B$ est inversible ? Que dire de $B$ ?</p>`,
    indice: 'Le terme constant du polynôme $X^2 - X$ est nul.',
    meth: 'Cas $β = 0$ : on ne peut pas isoler $I$.',
    s: `<p>$B^2 = mat{1,0;0,0} = B$, donc $B^2 - B = 0$. Ici $β = 0$ : on ne peut pas écrire $B × (…) = I$. Au contraire, $ad - bc = 0$ : $B$ est <b>non inversible</b> (c’est un projecteur). Le polynôme annulateur ne permet de conclure à l’inversibilité que si le terme constant est non nul.</p>` })
]
},

{
id: 'i3', court: 'Gauss-Jordan', titre: 'La méthode de Gauss-Jordan pour inverser une matrice', duree: '1 h 30',
resume: 'On accole l’identité à droite de $A$, on échelonne, on normalise les pivots, on remonte : $(A | I_n) ⟹ (I_n | A^{-1})$. Détection d’une matrice non inversible.',
intro: 'Pour une matrice $3 × 3$ ou plus grande, ni la formule $2 × 2$ ni l’identification ne sont pratiques. <b>Gauss-Jordan</b> est l’algorithme universel : on applique à $A$ <b>le pivot de Gauss</b> tout en recopiant chaque opération sur l’identité accolée. Quand $A$ est devenue $I_n$, ce qu’est devenue l’identité est $A^{-1}$.',
objectifs: [
  'dérouler l’algorithme sur la <b>matrice augmentée $(A | I_n)$</b> ;',
  'distinguer la <b>descente</b>, la <b>normalisation des pivots</b> et la <b>remontée</b> ;',
  '<b>détecter</b> une matrice non inversible (ligne de zéros à gauche) ;',
  '<b>contrôler</b> son résultat avec $A × A^{-1}$.'
],
prerequis: ['Chapitre 3 : le pivot de Gauss.', 'Chapitre 9 : inverse, définition.'],
sections: [
{ t: 'L’algorithme', h: `
${bAlgo('Inversion par matrice augmentée', `${steps(['<b>Construire</b> $(A | I_n)$ : on accole l’identité à droite de $A$ ($n × 2n$).', '<b>Descente</b> : avec des opérations $L_i ← L_i - λL_j$, faire apparaître des zéros <b>sous</b> la diagonale du bloc de gauche (ou permuter si le pivot est nul).', '<b>Normaliser</b> les pivots : multiplier chaque ligne pour que les pivots diagonaux valent 1.', '<b>Remontée</b> : en partant du bas, annuler les termes <b>au-dessus</b> de la diagonale.', '<b>Conclure</b> : $(A | I_n) ⟹ (I_n | A^{-1})$.'])}`)}
${bTrap('Les trois erreurs qui coûtent cher', '<ul><li><b>L’oubli du bloc droit</b> : chaque opération sur une ligne de gauche doit être appliquée <b>en même temps</b> à toute la ligne, bloc de droite compris.</li><li><b>La remontée prématurée</b> : ne remonte jamais avant d’avoir fini la descente.</li><li><b>L’absence de contrôle</b> : refais le produit de la 1re ligne de $A$ par $A^{-1}$ : tu dois retrouver $(1, 0, 0)$.</li></ul>')}
${bRem('Test d’inversibilité', '<p>Si, pendant l’échelonnement, une ligne <b>entière de zéros</b> apparaît dans le bloc de gauche, alors $A$ <b>n’est pas inversible</b> (et on s’arrête).</p>')}` },

{ t: 'Exemple pas à pas : une matrice 3 × 3', h: `
<p>Inversons $A = mat{1,1,1;2,3,2;1,2,2}$.</p>
$$(A | I_3) = mat{1,1,1|1,0,0;2,3,2|0,1,0;1,2,2|0,0,1}$$
${bEx('Descente', `<p>$L_2 ← L_2 - 2L_1$ et $L_3 ← L_3 - L_1$ :</p>$$mat{1,1,1|1,0,0;0,1,0|-2,1,0;0,1,1|-1,0,1}$$<p>Puis $L_3 ← L_3 - L_2$ :</p>$$mat{1,1,1|1,0,0;0,1,0|-2,1,0;0,0,1|1,-1,1}$$<p>Les pivots valent déjà 1 : la <b>normalisation</b> est inutile ici.</p>`)}
${bEx('Remontée', `<p>$L_1 ← L_1 - L_3$ :</p>$$mat{1,1,0|0,1,-1;0,1,0|-2,1,0;0,0,1|1,-1,1}$$<p>Puis $L_1 ← L_1 - L_2$ :</p>$$mat{1,0,0|2,0,-1;0,1,0|-2,1,0;0,0,1|1,-1,1}$$`)}
<p>Donc $$A^{-1} = mat{2,0,-1;-2,1,0;1,-1,1}$$</p>
${bMeth('Contrôle rapide', '<p>Première ligne de $A$ fois $A^{-1}$ : $(1,1,1) × A^{-1} = (2 - 2 + 1, 0 + 1 - 1, -1 + 0 + 1) = (1, 0, 0)$ ✓.</p>')}
${demo('inv', { ivA: '1 1 1 ; 2 3 2 ; 1 2 2', ivB: '' }, 'Refais l’exemple et compare chaque étape avec l’outil')}
${quick('Dans l’exemple, que vaut le coefficient en ligne 2, colonne 1 de $A^{-1}$ ?', '-2|−2', 'Le bloc de droite final est $mat{2,0,-1;-2,1,0;1,-1,1}$ : son coefficient $(2,1)$ vaut $-2$.')}` },

{ t: 'Quand le pivot disparaît : matrice non inversible', h: `
${bEx('Une matrice non inversible', `<p>$M = mat{1,2,3;4,5,6;7,8,9}$.</p>
$$(M | I) → L_2 ← L_2 - 4L_1, L_3 ← L_3 - 7L_1 : mat{1,2,3|1,0,0;0,-3,-6|-4,1,0;0,-6,-12|-7,0,1}$$
<p>Puis $L_3 ← L_3 - 2L_2$ :</p>$$mat{1,2,3|1,0,0;0,-3,-6|-4,1,0;0,0,0|1,-2,1}$$
<p>La troisième ligne du bloc de gauche est <b>entièrement nulle</b> : $M$ n’est pas inversible. (Les lignes de $M$ sont en progression arithmétique : $L_3 - 2L_2 + L_1 = 0$.)</p>`)}
${bInfo('Pourquoi ça suffit', '<p>Une ligne nulle à gauche signifie qu’une ligne de $A$ est combinaison des autres : les équations sont redondantes ; on ne pourra jamais transformer $A$ en $I_n$ par des opérations élémentaires inversibles.</p>')}
${bProp('Matrices diagonales par blocs', `<p>Si $B = mat{B_1,0;0,B_2}$ (deux blocs carrés sur la diagonale, des zéros ailleurs), alors $B$ est inversible si, et seulement si, $B_1$ et $B_2$ le sont, et $$B^{-1} = mat{B_1^{-1},0;0,B_2^{-1}}$$ On inverse chaque bloc séparément : un gain de temps énorme.</p>`)}
${demo('inv', { ivA: '1 2 3 ; 4 5 6 ; 7 8 9', ivB: '' }, 'L’outil détecte la ligne de zéros')}
${quick('Si une ligne de zéros apparaît dans le bloc de gauche de $(A | I)$, que dire de $A$ ? (écris : inversible ou non)', 'non|non inversible|pas inversible|non-inversible', 'Une ligne de zéros à gauche : $A$ n’est pas inversible.')}` }
],
retenir: [
  '$(A | I_n)$ : on applique à <b>toute la ligne</b> (gauche et droite) chaque opération.',
  '<b>Descente</b> (zéros sous la diagonale) → <b>normalisation</b> (pivots = 1) → <b>remontée</b> (zéros au-dessus).',
  '$(A | I_n) ⟹ (I_n | A^{-1})$.',
  'Ligne de zéros à gauche ⇒ $A$ <b>non inversible</b>.',
  '<b>Contrôle</b> : $A × A^{-1}$ (au moins la 1re ligne = $(1, 0, 0)$).',
  'Matrice diagonale par blocs : inverser chaque bloc.'
],
pieges: [
  ['Oubli du bloc droit', 'Chaque opération doit aussi toucher l’identité accolée.'],
  ['Remontée prématurée', 'Termine d’abord la descente.'],
  ['Cascade de fractions', 'Permute pour avoir des pivots ±1 ; normalise en dernier.']
],
quiz: [
  Q('L’algorithme de Gauss-Jordan transforme…', ['(A | I) en (I | A⁻¹)', '(A | I) en (A⁻¹ | I)', 'A en Aᵀ', 'I en A'], 'Quand A devient I, la partie droite devient A⁻¹.'),
  Q('Chaque opération sur une ligne doit être appliquée…', ['à toute la ligne, bloc de droite compris', 'seulement à gauche', 'seulement à droite', 'à la diagonale'], 'Sinon le bloc de droite ne contient pas A⁻¹.'),
  Q('Si une ligne de zéros apparaît à gauche…', ['A n’est pas inversible', 'A est inversible', 'on a fini', 'A est l’identité'], 'Ligne nulle : redondance, pas d’inverse.'),
  Q('La remontée se fait…', ['après la descente', 'avant la descente', 'à la place de la descente', 'jamais'], 'D’abord zéros sous la diagonale, puis au-dessus.'),
  Q('Pour une matrice diagonale par blocs…', ['on inverse chaque bloc', 'on inverse le premier bloc seulement', 'elle n’est jamais inversible', 'on multiplie les blocs'], 'B⁻¹ est diagonale par blocs avec B₁⁻¹ et B₂⁻¹.'),
  Q('Le contrôle conseillé en fin de calcul est…', ['calculer A × A⁻¹', 'calculer A + A⁻¹', 'transposer A⁻¹', 'multiplier par 2'], 'Le produit doit redonner I (au moins la 1re ligne).'),
  Q('Dans (A | I₃), la taille du tableau est…', ['3 × 6', '3 × 3', '6 × 6', '6 × 3'], 'n lignes, 2n colonnes.'),
  Q('Normaliser un pivot, c’est…', ['multiplier la ligne pour qu’il vaille 1', 'le mettre à 0', 'le changer de colonne', 'le doubler'], 'Dilatation Lᵢ ← Lᵢ/pivot.')
],
cartes: [
  C('Matrice augmentée pour l’inverse', '(A | Iₙ), de taille n × 2n.'),
  C('Trois temps de Gauss-Jordan', 'Descente, normalisation des pivots, remontée.'),
  C('Conclusion de l’algorithme', '(A | I) ⟹ (I | A⁻¹).'),
  C('Test de non-inversibilité', 'Une ligne entière de zéros dans le bloc de gauche.'),
  C('Erreur n°1 de Gauss-Jordan', 'Oublier d’appliquer l’opération au bloc de droite.'),
  C('Inverse d’une matrice par blocs', 'On inverse chaque bloc diagonal séparément.')
],
exos: [
  X('Exercice 1.1', { id: 'i3-1', niv: 2, src: 'TD 7 · ex. 1.1', q: `<p>Calculer l’inverse de $A = mat{1,3,0;2,1,-2;-2,1,3}$ par la méthode de Gauss-Jordan.</p>`,
    indice: 'Après $L_2 ← L_2 - 2L_1$ et $L_3 ← L_3 + 2L_1$, combine $5L_3 + 7L_2$ : le pivot devient 1.',
    meth: 'Matrice augmentée, descente, normalisation, remontée, contrôle.',
    s: `$$(A | I) = mat{1,3,0|1,0,0;2,1,-2|0,1,0;-2,1,3|0,0,1}$$
<ol><li>$L_2 ← L_2 - 2L_1$ et $L_3 ← L_3 + 2L_1$ : $mat{1,3,0|1,0,0;0,-5,-2|-2,1,0;0,7,3|2,0,1}$.</li>
<li>$L_3 ← 5L_3 + 7L_2$ : $mat{1,3,0|1,0,0;0,-5,-2|-2,1,0;0,0,1|-4,7,5}$ (le pivot vaut $15 - 14 = 1$).</li>
<li>$L_2 ← L_2 + 2L_3$ : $0, -5, 0 | -10, 15, 10$ ; puis $L_2 ← -frac{1}{5}L_2$ : $mat{1,3,0|1,0,0;0,1,0|2,-3,-2;0,0,1|-4,7,5}$.</li>
<li>$L_1 ← L_1 - 3L_2$ : $mat{1,0,0|-5,9,6;0,1,0|2,-3,-2;0,0,1|-4,7,5}$.</li></ol>
$$A^{-1} = mat{-5,9,6;2,-3,-2;-4,7,5}$$
<p>Contrôle : première ligne de $A$ fois $A^{-1}$ : $(-5 + 6, 9 - 9, 6 - 6) = (1, 0, 0)$ ✓.</p>` }),
  X('Exercice 1.2', { id: 'i3-2', niv: 3, src: 'TD 7 · ex. 1.2', q: `<p>Calculer l’inverse de la matrice diagonale par blocs $5 × 5$ (indication : deux blocs indépendants $3 × 3$ et $2 × 2$) :</p>$$B = mat{1,1,1,0,0;0,1,2,0,0;-1,1,2,0,0;0,0,0,2,1;0,0,0,5,3}$$`,
    indice: '$B = diag(B_1, B_2)$ avec $B_1 = mat{1,1,1;0,1,2;-1,1,2}$ et $B_2 = mat{2,1;5,3}$.',
    meth: 'Inverser chaque bloc ($B_2$ par la formule, $B_1$ par Gauss-Jordan), puis recoller.',
    s: `<p><b>Bloc $B_2$</b> : $ad - bc = 6 - 5 = 1$, donc $B_2^{-1} = mat{3,-1;-5,2}$.</p>
<p><b>Bloc $B_1$</b> : $(B_1 | I)$ ; $L_3 ← L_3 + L_1$ puis $L_3 ← L_3 - 2L_2$ donnent $0, 0, -1 | 1, -2, 1$ ; $L_3 ← -L_3$ : $0, 0, 1 | -1, 2, -1$. Puis $L_2 ← L_2 - 2L_3$ : $0, 1, 0 | 2, -3, 2$ ; $L_1 ← L_1 - L_3$ puis $L_1 ← L_1 - L_2$ : $1, 0, 0 | 0, 1, -1$.</p>
$$B_1^{-1} = mat{0,1,-1;2,-3,2;-1,2,-1}$$
<p>Comme $B$ est diagonale par blocs : $$B^{-1} = mat{0,1,-1,0,0;2,-3,2,0,0;-1,2,-1,0,0;0,0,0,3,-1;0,0,0,-5,2}$$ Contrôle de l’inverse du premier bloc : $B_1B_1^{-1}$, première ligne : $(0 + 2 - 1, 1 - 3 + 2, -1 + 2 - 1) = (1, 0, 0)$ ✓.</p>` }),
  X('Exercice 2', { id: 'i3-3', niv: 1, src: 'Entraînement', q: `<p>Inverser $A = mat{2,3;1,2}$ par la méthode de Gauss-Jordan, puis vérifier avec la formule $2 × 2$.</p>`,
    indice: 'Permute $L_1 ↔ L_2$ pour avoir un pivot égal à 1.',
    meth: 'Matrice augmentée $2 × 4$.',
    s: `<p>$(A | I) = mat{2,3|1,0;1,2|0,1}$. $L_1 ↔ L_2$ : $mat{1,2|0,1;2,3|1,0}$. $L_2 ← L_2 - 2L_1$ : $mat{1,2|0,1;0,-1|1,-2}$. $L_2 ← -L_2$ : $mat{1,2|0,1;0,1|-1,2}$. $L_1 ← L_1 - 2L_2$ : $mat{1,0|2,-3;0,1|-1,2}$.</p><p>$A^{-1} = mat{2,-3;-1,2}$. Formule : $ad - bc = 4 - 3 = 1$, $A^{-1} = mat{2,-3;-1,2}$ ✓.</p>` }),
  X('Exercice 3', { id: 'i3-4', niv: 2, src: 'Entraînement', q: `<p>La matrice $M = mat{1,2,3;4,5,6;7,8,9}$ est-elle inversible ? Justifier avec Gauss-Jordan.</p>`,
    indice: '$L_2 ← L_2 - 4L_1$ et $L_3 ← L_3 - 7L_1$.',
    meth: 'Chercher une ligne de zéros dans le bloc de gauche.',
    s: `<p>$L_2 ← L_2 - 4L_1$ : $0, -3, -6$ ; $L_3 ← L_3 - 7L_1$ : $0, -6, -12$. Puis $L_3 ← L_3 - 2L_2$ : $0, 0, 0$. Une ligne nulle apparaît à gauche : <b>$M$ n’est pas inversible</b>.</p>` })
]
},

{
id: 'i4', court: 'Résoudre AX = B', titre: 'Écriture matricielle d’un système et résolution par l’inverse', duree: '1 h',
resume: 'Un système s’écrit $AX = B$ ; si $A$ est inversible, $X = A^{-1}B$ (dans cet ordre !). Réutiliser $A^{-1}$ pour plusieurs seconds membres, équations matricielles, et quoi faire quand $A$ n’est pas carrée.',
intro: 'On boucle la boucle : les <b>matrices</b> ont été inventées pour écrire les systèmes de façon compacte. Un système carré s’écrit $AX = B$, comme $ax = b$. Si $A$ est inversible, la solution est <b>$X = A^{-1}B$</b>, immédiatement, et on peut changer le second membre sans recommencer le pivot. Attention à l’<b>ordre</b> de la multiplication.',
objectifs: [
  'écrire un système sous la forme <b>$AX = B$</b> ;',
  'appliquer <b>$X = A^{-1}B$</b> quand $A$ est inversible (et connaître la <b>condition</b>) ;',
  'réutiliser $A^{-1}$ pour <b>plusieurs seconds membres</b> ;',
  'résoudre $AX = B$ et $XA = B$ (inconnue matricielle) sans se tromper d’ordre.'
],
prerequis: ['Chapitres 5 et 6 : matrices et produit.', 'Chapitres 9 à 11 : inverse et Gauss-Jordan.'],
sections: [
{ t: 'Écrire un système avec des matrices', h: `
<p>Le système carré à $n$ équations et $n$ inconnues
${ls([['a_{11}x_1', '+ a_{12}x_2', '+ ⋯', '+ a_{1n}x_n', '= b_1'], ['a_{21}x_1', '+ a_{22}x_2', '+ ⋯', '+ a_{2n}x_n', '= b_2'], ['⋮', '', '', '', '⋮'], ['a_{n1}x_1', '+ a_{n2}x_2', '+ ⋯', '+ a_{nn}x_n', '= b_n']])}
s’écrit $AX = B$ avec $$A = (a_{ij}) ∈ ℳ_n(ℝ), X = mat{x_1;⋮;x_n}, B = mat{b_1;⋮;b_n}$$</p>
${bEx('Mise en forme', `<p>$2x + 3y = 7$ et $x + 2y = 4$ s’écrivent $$mat{2,3;1,2}mat{x;y} = mat{7;4}$$ (pour le vérifier, effectue le produit : tu retrouves les deux équations).</p>`)}
${bProp('Résolution directe par la matrice inverse', `<p>Si $A$ est <b>inversible</b>, le système $AX = B$ admet une <b>solution unique</b> : $$X = A^{-1}B$$</p>`)}
${bProof('pourquoi', '<p>On multiplie les deux membres <b>à gauche</b> par $A^{-1}$ : $A^{-1}(AX) = A^{-1}B$, soit $(A^{-1}A)X = IX = X = A^{-1}B$. Réciproquement $A(A^{-1}B) = B$ : c’est bien une solution.</p>')}` },

{ t: 'Exemples et ordre des facteurs', h: `
${bEx('Un système 2 × 2', `<p>$A = mat{2,3;1,2}$ avec $ad - bc = 4 - 3 = 1$ donc $A^{-1} = mat{2,-3;-1,2}$. Alors $$X = A^{-1}B = mat{2,-3;-1,2}mat{7;4} = mat{14 - 12;-7 + 8} = mat{2;1}$$ Solution : $x = 2$, $y = 1$.</p>`)}
${bTrap('L’ordre : à gauche, toujours', '<p>De $AX = B$ on déduit $X = A^{-1}B$, <b>et non $BA^{-1}$</b>. La multiplication matricielle n’étant pas commutative, multiplier à gauche par $A^{-1}$ garde l’ordre. (Le produit $BA^{-1}$ n’a même pas de sens en général : $B$ est une colonne !) De même, de $XA = B$ on tire $X = BA^{-1}$.</p>')}
${bMeth('Un même $A$, plusieurs seconds membres', '<p>Si on doit résoudre $AX = B_1$, $AX = B_2$, $AX = B_3$…, on calcule $A^{-1}$ <b>une seule fois</b>, puis on multiplie chaque $B_i$. Faire un nouveau pivot à chaque fois serait une perte de temps ; c’est le premier piège d’examen.</p>')}
${demo('inv', { ivA: '2 3 ; 1 2', ivB: '7 ; 4' }, 'Résous AX = B avec l’outil : change B sans changer A')}
${quick('Avec $A^{-1} = mat{2,-3;-1,2}$ et $B = mat{1;1}$, que vaut la première composante de $X = A^{-1}B$ ?', '-1|−1', '$2 × 1 - 3 × 1 = -1$.')}` },

{ t: 'Cas où A n’est pas inversible ou pas carrée', h: `
${bRem('Quand l’inverse n’existe pas', '<p>Si $A$ n’est pas carrée (par exemple 4 équations, 3 inconnues) ou si elle n’est pas inversible, on ne peut pas écrire $X = A^{-1}B$. On revient au <b>pivot de Gauss</b> du chapitre 3 : il dit s’il y a 0, 1 ou une infinité de solutions, et sous quelles conditions sur $B$.</p>')}
${bEx('Une astuce hybride', `<p>Pour 4 équations en 3 inconnues, on peut prendre 3 équations qui forment une matrice $3 × 3$ inversible, résoudre avec l’inverse, puis vérifier que la solution trouvée satisfait la 4e équation : cela donne la <b>condition de compatibilité</b>.</p>`)}
${bInfo('Que dit-on d’un système AX = B inversible ?', '<p>« $A$ inversible » ⇔ « le système homogène $AX = 0$ n’a que la solution nulle » ⇔ « $AX = B$ a une solution unique pour tout $B$ ». Ce sont trois façons de dire que le pivot de Gauss donne autant de pivots que d’inconnues.</p>')}
${quick('Un système a 4 équations et 3 inconnues. Peut-on utiliser $X = A^{-1}B$ ? (oui/non)', 'non', '$A$ est $4 × 3$ : non carrée, donc non inversible. On utilise le pivot de Gauss.')}` }
],
retenir: [
  'Système carré ⇔ $AX = B$ avec $A$ la matrice des coefficients, $X$ la colonne des inconnues, $B$ la colonne des seconds membres.',
  '$A$ inversible ⇒ solution <b>unique</b> $X = A^{-1}B$ (multiplication à <b>gauche</b>).',
  'Un seul calcul de $A^{-1}$ suffit pour <b>tous</b> les seconds membres.',
  '$AX = B ⇒ X = A^{-1}B$ ; $XA = B ⇒ X = BA^{-1}$.',
  '$A$ non carrée ou non inversible : revenir au pivot de Gauss.'
],
quiz: [
  Q('Le système 2x+3y=7 ; x+2y=4 s’écrit…', ['(2 3 ; 1 2)(x ; y) = (7 ; 4)', '(2 1 ; 3 2)(x ; y) = (7 ; 4)', '(7 4)(x y) = (2 3)', '(x y)(2 3 ; 1 2) = (7 4)'], 'Chaque ligne de A contient les coefficients d’une équation.'),
  Q('Si A est inversible, AX = B a pour solution…', ['X = A⁻¹B', 'X = BA⁻¹', 'X = A + B', 'X = B/A'], 'On multiplie à gauche par A⁻¹.'),
  Q('Pourquoi ne peut-on pas écrire X = BA⁻¹ pour AX = B ?', ['le produit est non commutatif', 'A⁻¹ n’existe pas', 'B est nulle', 'A est diagonale'], 'Il faut respecter l’ordre : A⁻¹ est à gauche.'),
  Q('Pour résoudre AX = B₁ puis AX = B₂, on…', ['calcule A⁻¹ une fois', 'refait un pivot complet', 'transpose', 'ajoute B₁ et B₂'], 'X₁ = A⁻¹B₁ et X₂ = A⁻¹B₂.'),
  Q('Le système 2x+3y=7 ; x+2y=4 a pour solution…', ['(2, 1)', '(1, 2)', '(−2, 1)', '(7, 4)'], 'X = (2 −3 ; −1 2)(7 ; 4) = (2 ; 1).'),
  Q('Un système 4 équations, 3 inconnues :', ['A n’est pas carrée : pas d’inverse', 'A est inversible', 'A est l’identité', 'on calcule A⁻¹'], 'Une matrice 4×3 ne peut pas être inversible.'),
  Q('Si XA = B avec A inversible, X vaut…', ['BA⁻¹', 'A⁻¹B', 'AB', 'B − A'], 'On multiplie à droite par A⁻¹.'),
  Q('A inversible équivaut à…', ['AX = B a une solution unique pour tout B', 'A est symétrique', 'A est diagonale', 'A a un coefficient nul'], 'C’est la caractérisation de l’inversibilité par les systèmes.')
],
cartes: [
  C('Forme matricielle d’un système', 'AX = B.'),
  C('Solution si A est inversible', 'X = A⁻¹B (unique).'),
  C('Équation XA = B', 'X = BA⁻¹ (multiplier à droite).'),
  C('Un même A, plusieurs B', 'Calculer A⁻¹ une seule fois.'),
  C('Si A n’est pas carrée', 'Pas d’inverse : retour au pivot de Gauss.'),
  C('A inversible ⇔ ?', 'AX = 0 n’a que la solution nulle ; AX = B a une solution unique pour tout B.')
],
exos: [
  X('Exercice 2.1', { id: 'i4-1', niv: 1, src: 'TD 7 · ex. 2.1', q: `<p>Exprimer le système sous forme matricielle $AX = B$ et le résoudre avec l’inverse de $A$ :</p>${ls([['2x', '+ 3y', '= 7'], ['x', '+ 2y', '= 4']])}`,
    indice: '$ad - bc = 1$.',
    meth: 'Écriture matricielle, $A^{-1}$ par la formule $2 × 2$, $X = A^{-1}B$.',
    s: `<p>$A = mat{2,3;1,2}$, $X = mat{x;y}$, $B = mat{7;4}$.</p><p>$ad - bc = 4 - 3 = 1$, donc $A^{-1} = mat{2,-3;-1,2}$ et $$X = A^{-1}B = mat{2,-3;-1,2}mat{7;4} = mat{14 - 12;-7 + 8} = mat{2;1}$$ Solution : $(x, y) = (2, 1)$. Vérification : $2×2 + 3×1 = 7$ ✓, $2 + 2 = 4$ ✓.</p>` }),
  X('Exercice 2.2', { id: 'i4-2', niv: 3, src: 'TD 7 · ex. 2.2', q: `<p>Exprimer sous forme matricielle puis résoudre (avec $α, β ∈ ℝ$ constants) :</p>${ls([['x', '+ 2y', '+ 2t', '= α'], ['x', '- 2y', '- t', '= β'], ['x', '+ y', '+ t', '= 2'], ['', 'y', '+ t', '= 4']])}`,
    indice: 'Attention : cet énoncé a 4 équations pour 3 inconnues $(x, y, t)$, donc $A$ n’est pas carrée. Prends les équations 2, 3, 4 pour former une matrice $3 × 3$.',
    meth: 'Inverse du sous-système $3 × 3$, puis condition de compatibilité avec la 1re équation.',
    s: `<p><b>Remarque sur l’énoncé.</b> Tel qu’il est écrit, le système compte 4 équations et 3 inconnues $(x, y, t)$ : $A$ est $4 × 3$ et n’a donc pas d’inverse. On procède en deux temps.</p>
<p><b>1. Sous-système carré</b> (équations 2, 3, 4) : $A' = mat{1,-2,-1;1,1,1;0,1,1}$ et $B' = mat{β;2;4}$. Par Gauss-Jordan, $A'^{-1} = mat{0,1,-1;-1,1,-2;1,-1,3}$ (contrôle : première ligne de $A'$ fois première colonne de $A'^{-1}$ : $0 + 2 - 1 = 1$ ✓ ; l’outil « Inverse » vérifie tout le produit). Alors $$X = A'^{-1}B' = mat{0 + 2 - 4;-β + 2 - 8;β - 2 + 12} = mat{-2;-β - 6;β + 10}$$ soit $x = -2$, $y = -β - 6$, $t = β + 10$.</p>
<p><b>2. Équation restante</b> : $x + 2y + 2t = -2 - 2β - 12 + 2β + 20 = 6$. Elle est donc vérifiée <b>si, et seulement si, $α = 6$</b>. Conclusion : si $α ≠ 6$, $S = ∅$ ; si $α = 6$, la solution unique est $(-2, -β - 6, β + 10)$.</p>` }),
  X('Exercice 3', { id: 'i4-3', niv: 2, src: 'Entraînement', q: `<p>Soit $A = mat{1,2,3;0,1,4;5,6,0}$ dont l’inverse est $A^{-1} = mat{-24,18,5;20,-15,-4;-5,4,1}$ (à vérifier avec l’outil). Résoudre $AX = B$ pour $B = mat{1;0;2}$, puis pour $B' = mat{0;1;0}$, sans refaire de pivot.</p>`,
    indice: 'Deux produits matrice × colonne.',
    meth: '$X = A^{-1}B$ pour chaque second membre.',
    s: `<p>Pour $B = mat{1;0;2}$ : $$X = mat{-24 + 0 + 10;20 + 0 - 8;-5 + 0 + 2} = mat{-14;12;-3}$$ Vérification dans la 1re équation : $-14 + 2×12 + 3×(-3) = -14 + 24 - 9 = 1$ ✓.</p><p>Pour $B' = mat{0;1;0}$ : $X' = $ la 2e colonne de $A^{-1}$ $= mat{18;-15;4}$.</p>` }),
  X('Exercice 4', { id: 'i4-4', niv: 2, src: 'Entraînement', q: `<p>Résoudre l’équation matricielle $XA = B$ avec $A = mat{1,1;0,1}$ et $B = mat{2,3;1,4}$, puis $AX = B$. Comparer.</p>`,
    indice: '$A^{-1} = mat{1,-1;0,1}$.',
    meth: 'À droite pour $XA = B$, à gauche pour $AX = B$.',
    s: `<p>$XA = B ⇒ X = BA^{-1} = mat{2,3;1,4}mat{1,-1;0,1} = mat{2,1;1,3}$.</p><p>$AX = B ⇒ X = A^{-1}B = mat{1,-1;0,1}mat{2,3;1,4} = mat{1,-1;1,4}$. Les deux résultats sont différents.</p>` })
]
}
]
};
