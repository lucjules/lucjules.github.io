/* Contenu du cours — inversion de matrices (TD 6 et 7 de R1.07). Écrit avec les outils de maths/lib.js. */
COURS.inversion = {
id: 'inversion', nom: 'Inversion de matrices', page: 'inversion.html', partie: 'Sous-chapitre 2.3', titre: 'Inverse d’une matrice, Gauss-Jordan et systèmes AX = B',
hero: 'Diviser… par une matrice : inverse, polynôme annulateur et Gauss-Jordan',
lead: 'Cinq leçons : la notion d’inverse et ses règles de calcul, les cas particuliers (diagonale, triangulaire, polynôme annulateur), l’algorithme de Gauss-Jordan pour inverser n’importe quelle matrice, la résolution d’un système $AX = B$ avec l’inverse, puis les déterminants, la règle de Cramer et la comatrice.',
outils: ['inv', 'gauss', 'prod', 'det'],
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
${bProof('pourquoi la formule marche', `<p>Posons $M = mat{d,-b;-c,a}$ et $δ = ad - bc$. Un calcul direct donne, dans les deux sens : $$AM = mat{ad - bc,-ab + ba;cd - dc,-cb + da} = δI_2, MA = mat{da - bc,db - bd;-ca + ac,-cb + ad} = δI_2$$</p>
<p><b>Si $δ ≠ 0$</b> : en divisant par $δ$, $A(frac{1}{δ}M) = (frac{1}{δ}M)A = I_2$ : $A$ est inversible et $A^{-1} = frac{1}{δ}M$.</p>
<p><b>Si $δ = 0$</b> : alors $AM = 0$. Supposons par l’absurde que $A$ soit inversible ; en multipliant $AM = 0$ à gauche par $A^{-1}$, on obtient $M = A^{-1} × 0 = 0$. Or $M = 0$ signifie $d = 0$, $b = 0$, $c = 0$ et $a = 0$, c’est-à-dire $A = 0$ — mais la matrice nulle n’est pas inversible ($0 × B = 0 ≠ I_2$ pour toute $B$) : contradiction. Donc $A$ n’est pas inversible. (Attention : conclure directement « $AM = 0$ donc $A$ est un diviseur de zéro » serait fautif si $M$ était nulle ; c’est le passage par $M = 0 ⇒ A = 0$ qui rend l’argument correct dans tous les cas.)</p>`)}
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
},

{
id: 'i5', court: 'Déterminants et règle de Cramer', titre: 'Déterminants, cofacteurs, règle de Cramer et comatrice', duree: '1 h 45',
resume: 'Le déterminant généralise $ad - bc$ : aire signée en dimension 2, règle de Sarrus en dimension 3, développement par cofacteurs, propriétés de calcul, déterminant $4 × 4$ par opérations sur les lignes, règle de Cramer et inverse par la comatrice.',
intro: 'Depuis le début, le nombre $ad - bc$ décide de tout en dimension 2 : système de Cramer ou non, matrice inversible ou non. Ce chapitre lui donne son vrai nom — le <b>déterminant</b> — et l’étend aux matrices carrées de toute taille. Un seul nombre qui dit si une matrice est inversible, comment les aires et les volumes sont déformés, et qui permet même de lire une inconnue d’un système sans le résoudre entièrement (<b>règle de Cramer</b>) ou de construire l’inverse (<b>comatrice</b>).',
objectifs: [
  'calculer un déterminant $2 × 2$ et $3 × 3$ (Sarrus) et l’interpréter comme une <b>aire signée</b> ;',
  '<b>développer par cofacteurs</b> le long d’une ligne ou d’une colonne bien choisie ;',
  'utiliser les <b>propriétés</b> : échange de lignes, factorisation, $L_i ← L_i + λL_j$, triangulaire, $det(AB)$, $det(A^{-1})$ ;',
  'calculer un déterminant $4 × 4$ en combinant <b>opérations sur les lignes</b> et développement ;',
  'simplifier un <b>déterminant paramétré</b> et discuter l’inversibilité selon le paramètre ;',
  'appliquer la <b>règle de Cramer</b> pour obtenir une inconnue, et la formule $A^{-1} = frac{1}{det(A)} ᵗ(com(A))$.'
],
prerequis: ['Formule de l’inverse $2 × 2$ et test $ad - bc ≠ 0$ (premier chapitre de cette partie).', 'Gauss-Jordan et résolution de $AX = B$ (chapitres précédents).', 'Produit matriciel et matrice transposée (échange lignes/colonnes).'],
sections: [
{ t: 'Le déterminant 2 × 2 : une aire signée', h: `
${bDef('Déterminant d’une matrice $2 × 2$', `<p>Pour $A = mat{a,b;c,d}$, le <b>déterminant</b> de $A$ est $$det(A) = ad - bc$$ On le note aussi avec des barres verticales à la place des parenthèses de la matrice.</p>`)}
<p><b>Interprétation géométrique.</b> Les colonnes de $A$ sont deux vecteurs $u = (a, c)$ et $v = (b, d)$ du plan. Ils engendrent un <b>parallélogramme</b> dont l’aire vaut $|det(A)|$. Le <b>signe</b> dit l’orientation : positif si on tourne de $u$ vers $v$ dans le sens direct (trigonométrique), négatif sinon. Échanger les deux colonnes échange $u$ et $v$ : l’aire reste la même, le signe change.</p>
${bEx('Aire et orientation', `<ul><li>$A = mat{3,1;0,2}$ : $det(A) = 3 × 2 - 1 × 0 = 6$. Le parallélogramme engendré par $(3, 0)$ et $(1, 2)$ a pour aire 6, orientation directe.</li>
<li>$B = mat{1,3;2,0}$ (colonnes échangées) : $det(B) = 1 × 0 - 3 × 2 = -6$ : même aire, orientation renversée.</li>
<li>$C = mat{2,4;1,2}$ : $det(C) = 4 - 4 = 0$. Les colonnes $(2, 1)$ et $(4, 2)$ sont <b>colinéaires</b> : le parallélogramme est aplati, d’aire nulle.</li></ul>`)}
${bThm('Déterminant et inversibilité', `<p>Une matrice carrée $A$ est <b>inversible si et seulement si $det(A) ≠ 0$</b>. En dimension 2, c’est le test $ad - bc ≠ 0$ déjà connu ; il reste vrai en toute dimension : déterminant nul ⇔ colonnes « liées » (l’une est combinaison des autres) ⇔ pas d’inverse.</p>`)}
${bRem('En dimension 3 : un volume', '<p>Pour une matrice $3 × 3$, $|det(A)|$ est le <b>volume</b> du parallélépipède engendré par les trois colonnes, et le signe donne l’orientation de l’espace. Déterminant nul : les trois vecteurs sont dans un même plan, le volume est écrasé à 0.</p>')}
${quick('Calcule $det(mat{2,3;1,4})$.', '5', '$det = 2 × 4 - 3 × 1 = 8 - 3 = 5 ≠ 0$ : la matrice est inversible, et l’aire du parallélogramme vaut 5.')}` },

{ t: 'Dimension 3 : la règle de Sarrus', h: `
${bMeth('Règle de Sarrus (uniquement en $3 × 3$)', `<p>On recopie les deux premières colonnes à droite de la matrice. On additionne les produits des trois diagonales « descendantes », on soustrait ceux des trois diagonales « montantes » :</p>
$$det(A) = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33}$$`)}
${bEx('Un calcul complet', `<p>$A = mat{1,2,3;0,1,4;5,6,0}$.</p>
<ul><li>Diagonales descendantes : $1 × 1 × 0 = 0$, $2 × 4 × 5 = 40$, $3 × 0 × 6 = 0$ : somme $40$.</li>
<li>Diagonales montantes : $3 × 1 × 5 = 15$, $1 × 4 × 6 = 24$, $2 × 0 × 0 = 0$ : somme $39$.</li></ul>
<p>$det(A) = 40 - 39 = 1 ≠ 0$ : $A$ est inversible (c’est la matrice dont l’inverse à coefficients entiers a déjà été rencontré).</p>`)}
${bTrap('Sarrus ne marche QUE en 3 × 3', '<p>La règle de Sarrus est un moyen mnémotechnique propre à la dimension 3. En dimension 4, recopier des colonnes et faire des diagonales donne un résultat <b>faux</b> : il faut développer par cofacteurs (section suivante), éventuellement après des opérations sur les lignes.</p>')}
${quick('Calcule par Sarrus $det(mat{1,0,2;2,1,1;0,3,1})$.', '10', 'Descendantes : $1×1×1 + 0×1×0 + 2×2×3 = 1 + 0 + 12 = 13$. Montantes : $2×1×0 + 1×1×3 + 0×2×1 = 3$. Déterminant : $13 - 3 = 10$.')}` },

{ t: 'Développement par cofacteurs', h: `
${bDef('Mineur et cofacteur', `<p>Pour une matrice carrée $A$ d’ordre $n$ et un coefficient $a_{ij}$, le <b>mineur</b> $M_{ij}$ est le déterminant de la matrice obtenue en <b>supprimant la ligne $i$ et la colonne $j$</b>. Le <b>cofacteur</b> est le mineur muni du signe en damier : $$C_{ij} = (-1)^{i+j}M_{ij}$$ Le damier des signes commence par $+$ en haut à gauche : $mat{+,-,+,-;- ,+,-,+;+,-,+,-}$…</p>`)}
${bThm('Développement le long d’une ligne ou d’une colonne', `<p>Le déterminant s’obtient en développant le long de <b>n’importe quelle</b> ligne $i$ ou colonne $j$ : $$det(A) = ∑_{j} a_{ij}C_{ij} = ∑_{i} a_{ij}C_{ij}$$ On choisit donc la ligne ou la colonne qui contient <b>le plus de zéros</b> : chaque zéro annule un terme.</p>`)}
${bEx('Choisir la bonne colonne', `<p>$A = mat{2,0,1;3,1,2;1,0,1}$. La colonne 2 ne contient qu’un coefficient non nul, $a_{22} = 1$, de cofacteur $C_{22} = (+1)det(mat{2,1;1,1}) = 2 - 1 = 1$. Donc $$det(A) = 0 × C_{12} + 1 × 1 + 0 × C_{32} = 1$$ Un seul déterminant $2 × 2$ au lieu de trois !</p>`)}
${bEx('Retrouver Sarrus', `<p>Développer $mat{1,2,3;0,1,4;5,6,0}$ le long de la première ligne donne $1 × det(mat{1,4;6,0}) - 2 × det(mat{0,4;5,0}) + 3 × det(mat{0,1;5,6}) = (0 - 24) - 2(0 - 20) + 3(0 - 5) = -24 + 40 - 15 = 1$ : le même résultat que Sarrus, ce qui est rassurant.</p>`)}
${bMeth('Stratégie de calcul', `${steps(['Cherche une ligne ou une colonne avec <b>beaucoup de zéros</b> et développe le long d’elle.', 'S’il n’y en a pas, <b>crée des zéros</b> par des opérations $L_i ← L_i + λL_j$ (qui ne changent pas le déterminant, section suivante), puis développe.', 'En $3 × 3$ sans zéro, Sarrus est souvent le plus rapide ; en $2 × 2$, c’est $ad - bc$.'])}`)}
${demo('det', { dtA: '1 2 3 ; 0 1 4 ; 5 6 0' }, 'Développement par cofacteurs terme à terme, et Sarrus en 3 × 3 : change la matrice')}
${quick('Dans le damier des cofacteurs, quel est le signe de $C_{23}$ ? (écris + ou -)', '-|−|moins', '$(-1)^{2+3} = (-1)^5 = -1$ : le cofacteur $C_{23}$ est l’opposé du mineur $M_{23}$.')}` },

{ t: 'Les propriétés qui font gagner du temps', h: `
${bProp('Effet des opérations sur les lignes (idem pour les colonnes)', `<ol>
<li><b>Échange</b> de deux lignes : le déterminant <b>change de signe</b>.</li>
<li><b>Factorisation</b> : multiplier une ligne par $λ$ multiplie le déterminant par $λ$. On peut donc « sortir » un facteur commun d’une ligne.</li>
<li><b>Combinaison</b> : $L_i ← L_i + λL_j$ (avec $i ≠ j$) <b>ne change pas</b> le déterminant. C’est l’opération clé pour créer des zéros avant de développer.</li>
<li>Deux lignes <b>égales ou proportionnelles</b>, ou une ligne <b>nulle</b> : déterminant <b>nul</b> (conséquence des points précédents).</li>
<li><b>Transposée</b> : $det(ᵗA) = det(A)$ ; tout ce qui vaut pour les lignes vaut pour les colonnes.</li></ol>`)}
${bProp('Matrices particulières et produits', `<ol>
<li><b>Triangulaire</b> (ou diagonale) : le déterminant est le <b>produit des termes diagonaux</b>. Exemple : $det(mat{1,2,3;0,4,5;0,0,6}) = 1 × 4 × 6 = 24$.</li>
<li><b>Produit</b> : $det(AB) = det(A)det(B)$.</li>
<li><b>Inverse</b> : si $A$ est inversible, $det(A^{-1}) = frac{1}{det(A)}$ (car $det(A)det(A^{-1}) = det(I) = 1$).</li>
<li><b>Multiple scalaire</b> : pour $A$ d’ordre $n$, $det(λA) = λ^n det(A)$ : le facteur $λ$ sort de <b>chacune</b> des $n$ lignes.</li></ol>`)}
${bTrap('det(λA) ≠ λ det(A) en général', '<p>Multiplier <b>une ligne</b> par $λ$ multiplie le déterminant par $λ$, mais multiplier <b>toute la matrice</b> par $λ$ multiplie chacune des $n$ lignes : $det(λA) = λ^n det(A)$. Pour $A$ d’ordre 3 et $λ = 2$ : facteur $2^3 = 8$, pas 2. Même piège : $det(A + B) ≠ det(A) + det(B)$ en général.</p>')}
${bEx('Enchaîner les propriétés', `<p>On sait que $det(A) = -3$ pour une matrice $A$ d’ordre 3. Alors : échanger deux lignes donne $3$ ; multiplier une ligne par 2 donne $-6$ ; $L_1 ← L_1 + 5L_2$ laisse $-3$ ; $det(ᵗA) = -3$ ; $det(2A) = 2^3 × (-3) = -24$ ; $det(A^{-1}) = -frac{1}{3}$ ; et si $det(B) = 4$, $det(AB) = -12$.</p>`)}
${quick('Si $A$ est d’ordre 3 et $det(A) = 2$, que vaut $det(-A)$ ?', '-2|−2', '$det(-A) = (-1)^3 det(A) = -det(A) = -2$ : en ordre impair, changer le signe de toute la matrice change le signe du déterminant.')}` },

{ t: 'Déterminant 4 × 4 et déterminant paramétré', h: `
<p>En dimension 4, développer directement donne quatre déterminants $3 × 3$ : c’est long et source d’erreurs. La bonne méthode : <b>créer des zéros</b> dans une colonne par des combinaisons $L_i ← L_i + λL_j$ (déterminant inchangé), puis développer le long de cette colonne : il ne reste qu’<b>un seul</b> déterminant $3 × 3$.</p>
${bEx('Un déterminant $4 × 4$ pas à pas', `<p>$A = mat{1,2,0,1;2,1,3,0;0,1,1,2;1,0,2,1}$. On annule la première colonne sous le pivot : $L_2 ← L_2 - 2L_1$ et $L_4 ← L_4 - L_1$ (déterminant inchangé) :</p>
$$det(A) = det(mat{1,2,0,1;0,-3,3,-2;0,1,1,2;0,-2,2,0})$$
<p>Développement le long de la première colonne : seul $a_{11} = 1$ survit, avec le signe $+$ :</p>
$$det(A) = det(mat{-3,3,-2;1,1,2;-2,2,0})$$
<p>On développe ce $3 × 3$ le long de sa dernière ligne $(-2, 2, 0)$ : cofacteurs $(-1)^{3+1}det(mat{3,-2;1,2}) = 8$ et $(-1)^{3+2}det(mat{-3,-2;1,2}) = -(-6 + 2) = 4$, d’où $det(A) = (-2) × 8 + 2 × 4 + 0 = -16 + 8 = -8 ≠ 0$ : $A$ est inversible.</p>`)}
${bMeth('Déterminant paramétré : simplifier avant de développer', `${steps(['Repère les <b>opérations qui simplifient</b> : soustraire une colonne (ou une ligne) aux autres fait apparaître des facteurs communs.', '<b>Factorise</b> dans chaque ligne ou colonne dès que possible : chaque facteur sorti multiplie le déterminant.', 'Développe seulement à la fin, quand la matrice est devenue simple (souvent triangulaire ou avec une ligne de zéros).', 'Factorise le résultat : les valeurs du paramètre qui l’annulent sont celles où la matrice <b>n’est pas inversible</b>.'])}`)}
${bEx('Le déterminant de Vandermonde $3 × 3$', `<p>Pour des réels $x, y, z$ : $$D = det(mat{1,1,1;x,y,z;x^2,y^2,z^2})$$ On fait $C_2 ← C_2 - C_1$ et $C_3 ← C_3 - C_1$ (déterminant inchangé) : $$D = det(mat{1,0,0;x,y - x,z - x;x^2,y^2 - x^2,z^2 - x^2})$$ Développement le long de la première ligne : $D = det(mat{y - x,z - x;y^2 - x^2,z^2 - x^2})$. On factorise $y - x$ dans la première colonne et $z - x$ dans la seconde (avec $y^2 - x^2 = (y - x)(y + x)$) : $$D = (y - x)(z - x)det(mat{1,1;y + x,z + x}) = (y - x)(z - x)(z - y)$$ Le déterminant est nul si et seulement si deux des nombres $x, y, z$ sont égaux : deux colonnes deviennent alors identiques.</p>`)}
${bRem('Lire l’inversibilité sur la forme factorisée', '<p>Pour une matrice qui dépend d’un paramètre $m$, on calcule $det$ comme un polynôme en $m$, on le <b>factorise</b>, et ses racines sont exactement les valeurs critiques où la matrice n’est pas inversible — le même réflexe qu’avec $ad - bc$ factorisé en dimension 2.</p>')}
${quick('Que vaut $det(mat{2,5,9;0,-3,7;0,0,4})$ ?', '-24|−24', 'Matrice triangulaire supérieure : produit de la diagonale, $2 × (-3) × 4 = -24$.')}` },

{ t: 'Règle de Cramer et comatrice', h: `
${bThm('Règle de Cramer', `<p>Si $A$ est inversible ($det(A) ≠ 0$) et $AX = B$, alors chaque inconnue s’obtient par un quotient de déterminants : $$x_j = frac{det(A_j)}{det(A)}$$ où $A_j$ est la matrice $A$ dans laquelle on a <b>remplacé la colonne $j$ par le second membre $B$</b>. Un système avec $det(A) ≠ 0$ est dit <b>de Cramer</b> : il a une solution unique.</p>`)}
${bEx('Une seule inconnue, sans tout résoudre', `<p>Système $2x + 3y = 7$, $x + 2y = 4$ : $A = mat{2,3;1,2}$, $det(A) = 1$. Alors $$x = frac{det(mat{7,3;4,2})}{1} = 14 - 12 = 2, y = frac{det(mat{2,7;1,4})}{1} = 8 - 7 = 1$$ On retrouve la solution $(2, 1)$. L’intérêt de Cramer : si on ne veut qu’<b>une</b> inconnue (par exemple $y$ seulement), deux déterminants suffisent, sans pivot complet.</p>`)}
${bTrap('Cramer seulement si det(A) ≠ 0', '<p>Si $det(A) = 0$, la règle de Cramer ne s’applique pas : le système a zéro ou une infinité de solutions, et il faut revenir au pivot de Gauss pour trancher. Et en grande dimension, Cramer demande $n + 1$ déterminants : c’est une formule théorique, pas un algorithme de calcul numérique.</p>')}
${bDef('Comatrice', `<p>La <b>comatrice</b> de $A$, notée $com(A)$, est la matrice des cofacteurs : son coefficient $(i, j)$ est $C_{ij} = (-1)^{i+j}M_{ij}$.</p>`)}
${bThm('Inverse par la comatrice', `<p>Si $det(A) ≠ 0$ : $$A^{-1} = frac{1}{det(A)} ᵗ(com(A))$$ <b>Attention à la transposée</b> : on transpose la comatrice avant de diviser par le déterminant. En dimension 2, on retrouve la formule connue : $com(mat{a,b;c,d}) = mat{d,-c;-b,a}$, sa transposée est $mat{d,-b;-c,a}$, et $A^{-1} = frac{1}{ad - bc}mat{d,-b;-c,a}$.</p>`)}
${bEx('Comatrice d’une triangulaire', `<p>$A = mat{1,2,0;0,1,3;0,0,2}$, $det(A) = 2$. Les cofacteurs : $C_{11} = det(mat{1,3;0,2}) = 2$, $C_{12} = -det(mat{0,3;0,2}) = 0$, $C_{13} = det(mat{0,1;0,0}) = 0$, $C_{21} = -det(mat{2,0;0,2}) = -4$, $C_{22} = det(mat{1,0;0,2}) = 2$, $C_{23} = -det(mat{1,2;0,0}) = 0$, $C_{31} = det(mat{2,0;1,3}) = 6$, $C_{32} = -det(mat{1,0;0,3}) = -3$, $C_{33} = det(mat{1,2;0,1}) = 1$. Donc $$com(A) = mat{2,0,0;-4,2,0;6,-3,1}, A^{-1} = frac{1}{2}mat{2,-4,6;0,2,-3;0,0,1} = mat{1,-2,3;0,1,-frac{3}{2};0,0,frac{1}{2}}$$ Contrôle : première ligne de $A$ fois $A^{-1}$ : $(1, -2 + 2, 3 - 3) = (1, 0, 0)$ ✓. En pratique, Gauss-Jordan reste plus rapide dès la dimension 3 ; la comatrice sert surtout en théorie et pour les petites matrices à paramètre.</p>`)}
${demo('det', { dtA: '2 1 ; 5 3' }, 'Teste un déterminant 2 × 2, puis une matrice 4 × 4 de ton choix')}
${quick('Pour $AX = B$ avec $det(A) = 4$ et $det(A_2) = -8$ (colonne 2 remplacée par $B$), que vaut $x_2$ ?', '-2|−2', 'Règle de Cramer : $x_2 = frac{-8}{4} = -2$.')}` }
],
retenir: [
  '$det(mat{a,b;c,d}) = ad - bc$ : <b>aire signée</b> du parallélogramme des colonnes ; nul ⇔ colonnes colinéaires.',
  '$A$ inversible ⇔ $det(A) ≠ 0$, en toute dimension.',
  '<b>Sarrus</b> : uniquement en $3 × 3$ (diagonales descendantes moins montantes).',
  '<b>Cofacteur</b> $C_{ij} = (-1)^{i+j}M_{ij}$ ; développement le long de la ligne/colonne avec le plus de zéros.',
  'Échange de lignes : signe $-$ ; ligne multipliée par $λ$ : déterminant multiplié par $λ$ ; $L_i ← L_i + λL_j$ : <b>inchangé</b>.',
  'Triangulaire : produit de la diagonale. $det(AB) = det(A)det(B)$ ; $det(A^{-1}) = frac{1}{det(A)}$ ; $det(λA) = λ^n det(A)$.',
  '$4 × 4$ : créer des zéros par combinaisons, puis développer. Paramétré : simplifier, factoriser, lire les valeurs critiques.',
  '<b>Cramer</b> : $x_j = frac{det(A_j)}{det(A)}$ (colonne $j$ remplacée par $B$), si $det(A) ≠ 0$.',
  '$A^{-1} = frac{1}{det(A)} ᵗ(com(A))$ : ne pas oublier la <b>transposée</b> de la comatrice.'
],
pieges: [
  ['Sarrus en 4 × 4', 'La règle de Sarrus est fausse hors dimension 3 : cofacteurs ou opérations.'],
  ['det(λA)', '$det(λA) = λ^n det(A)$ : le facteur sort de chaque ligne.'],
  ['Oubli de la transposée', '$A^{-1} = frac{1}{det(A)} ᵗ(com(A))$, pas $frac{1}{det(A)}com(A)$.'],
  ['Cramer avec det nul', 'Si $det(A) = 0$ : pas de Cramer, retour au pivot de Gauss.']
],
quiz: [
  Q('Le déterminant de (3 1 ; 2 4) vaut…', ['10', '14', '5', '−10'], '3 × 4 − 1 × 2 = 10.'),
  Q('Une matrice carrée est inversible si et seulement si…', ['son déterminant est non nul', 'son déterminant vaut 1', 'elle est triangulaire', 'elle est symétrique'], 'det(A) ≠ 0 ⇔ A inversible.'),
  Q('La règle de Sarrus s’applique…', ['uniquement en dimension 3', 'en toute dimension', 'uniquement en dimension 2', 'uniquement aux triangulaires'], 'En 4 × 4, elle donne un résultat faux.'),
  Q('Échanger deux lignes d’une matrice…', ['change le signe du déterminant', 'ne change rien', 'double le déterminant', 'annule le déterminant'], 'L’orientation est renversée : signe opposé.'),
  Q('L’opération L₁ ← L₁ + 5L₂…', ['ne change pas le déterminant', 'multiplie le déterminant par 5', 'change le signe', 'annule le déterminant'], 'Ajouter un multiple d’une autre ligne laisse le déterminant inchangé.'),
  Q('Si A est d’ordre 3 et det(A) = 5, det(2A) vaut…', ['40', '10', '25', '5'], 'det(2A) = 2³ × 5 = 40.'),
  Q('Si det(A) = −2 et det(B) = 3, det(AB) vaut…', ['−6', '1', '6', '−5'], 'det(AB) = det(A)det(B) = −6.'),
  Q('Dans la règle de Cramer, x₂ s’obtient en remplaçant…', ['la colonne 2 de A par B, puis en divisant par det(A)', 'la ligne 2 de A par B', 'B par la colonne 2 de A', 'A par son inverse'], 'xⱼ = det(Aⱼ)/det(A), colonne j remplacée par le second membre.')
],
cartes: [
  C('Déterminant 2 × 2 et géométrie', 'det = ad − bc ; |det| = aire du parallélogramme des colonnes, signe = orientation.'),
  C('Critère d’inversibilité par le déterminant', 'A inversible ⇔ det(A) ≠ 0.'),
  C('Cofacteur Cᵢⱼ', '(−1)ⁱ⁺ʲ fois le mineur (déterminant sans la ligne i ni la colonne j).'),
  C('Effet de Lᵢ ← Lᵢ + λLⱼ sur le déterminant', 'Aucun : il est inchangé (échange de lignes : signe opposé).'),
  C('det(AB), det(A⁻¹), det(λA)', 'det(A)det(B) ; 1/det(A) ; λⁿdet(A) si A est d’ordre n.'),
  C('Règle de Cramer et comatrice', 'xⱼ = det(Aⱼ)/det(A) ; A⁻¹ = (1/det(A)) ᵗ(com(A)).')
],
exos: [
  X('Exercice 1', { id: 'i5-1', niv: 1, src: 'Entraînement', q: `<p>Calculer par la règle de Sarrus : $det(mat{2,-1,3;1,4,0;3,2,1})$ et $det(mat{0,2,1;3,-1,2;4,0,5})$. Que peut-on dire de l’inversibilité de ces deux matrices ?</p>`,
    indice: 'Diagonales descendantes moins diagonales montantes.',
    meth: 'Sarrus, puis test $det ≠ 0$.',
    s: `<ul><li>Première matrice : descendantes $2×4×1 + (-1)×0×3 + 3×1×2 = 8 + 0 + 6 = 14$ ; montantes $3×4×3 + 2×0×2 + (-1)×1×1 = 36 + 0 - 1 = 35$. Déterminant : $14 - 35 = -21 ≠ 0$ : inversible.</li>
<li>Deuxième matrice : descendantes $0×(-1)×5 + 2×2×4 + 1×3×0 = 16$ ; montantes $1×(-1)×4 + 0×2×0 + 2×3×5 = -4 + 30 = 26$. Déterminant : $16 - 26 = -10 ≠ 0$ : inversible.</li></ul>` }),
  X('Exercice 2', { id: 'i5-2', niv: 2, src: 'Entraînement', q: `<p>Calculer par développement par cofacteurs, en choisissant à chaque fois la ligne ou la colonne la plus favorable : $det(mat{4,1,0;2,0,3;1,2,1})$ et $det(mat{2,0,1,3;1,1,0,2;0,3,2,1;4,0,0,1})$.</p>`,
    indice: 'Première matrice : la colonne 3 contient un zéro. Deuxième : crée des zéros dans la première colonne, ou développe le long de la dernière ligne $(4, 0, 0, 1)$.',
    meth: 'Développement le long de la ligne/colonne avec le plus de zéros.',
    s: `<p><b>Première matrice</b>, développement le long de la colonne 3 $(0, 3, 1)$ : $$det = 0 - 3 × det(mat{4,1;1,2}) + 1 × det(mat{4,1;2,0}) = -3 × 7 + (-2) = -23$$ (signes du damier : $C_{23}$ négatif, $C_{33}$ positif).</p>
<p><b>Deuxième matrice</b>, développement le long de la dernière ligne $(4, 0, 0, 1)$ : $$det = -4 × det(mat{0,1,3;1,0,2;3,2,1}) + 1 × det(mat{2,0,1;1,1,0;0,3,2})$$ Le premier $3 × 3$ vaut, par Sarrus, $(0 + 6 + 6) - (0 + 0 + 1) = 11$ ; le second vaut $2 × det(mat{1,0;3,2}) + 1 × det(mat{1,1;0,3}) = 4 + 3 = 7$. Donc $det = -44 + 7 = -37$.</p>` }),
  X('Exercice 3', { id: 'i5-3', niv: 2, src: 'Entraînement', q: `<p>Soient $A$ et $B$ deux matrices d’ordre 3 avec $det(A) = -3$ et $det(B) = 4$. Calculer, sans connaître $A$ ni $B$ : le déterminant de $A$ après échange de ses deux premières lignes ; après multiplication de sa première ligne par 2 ; après $L_1 ← L_1 + 5L_2$ ; $det(ᵗA)$ ; $det(2A)$ ; $det(A^{-1})$ ; $det(AB)$ ; $det(A^2)$.</p>`,
    indice: 'Applique les propriétés une par une ; attention à $det(2A)$ en ordre 3.',
    meth: 'Propriétés du déterminant.',
    s: `<ul><li>Échange de lignes : $3$.</li><li>Première ligne multipliée par 2 : $2 × (-3) = -6$.</li><li>$L_1 ← L_1 + 5L_2$ : inchangé, $-3$.</li><li>$det(ᵗA) = -3$.</li><li>$det(2A) = 2^3 × (-3) = -24$.</li><li>$det(A^{-1}) = frac{1}{-3} = -frac{1}{3}$.</li><li>$det(AB) = (-3) × 4 = -12$.</li><li>$det(A^2) = det(A)^2 = 9$.</li></ul>` }),
  X('Exercice 4', { id: 'i5-4', niv: 2, src: 'Entraînement', q: `<p>Calculer $det(mat{2,1,3,0;1,0,2,1;3,2,1,1;0,1,0,2})$ par opérations sur les lignes puis développement. Préciser chaque opération et son effet sur le déterminant.</p>`,
    indice: 'Échange $L_1 ↔ L_2$ pour avoir un pivot 1 en haut à gauche (attention au signe), puis annule le reste de la première colonne.',
    meth: 'Créer des zéros dans la première colonne, développer le long d’elle.',
    s: `<p>$L_1 ↔ L_2$ change le signe : $$det = -det(mat{1,0,2,1;2,1,3,0;3,2,1,1;0,1,0,2})$$ Puis $L_2 ← L_2 - 2L_1$ et $L_3 ← L_3 - 3L_1$ (déterminant inchangé) : $$det = -det(mat{1,0,2,1;0,1,-1,-2;0,2,-5,-2;0,1,0,2})$$ Développement le long de la première colonne : $$det = -det(mat{1,-1,-2;2,-5,-2;1,0,2})$$ Sarrus : descendantes $1×(-5)×2 + (-1)×(-2)×1 + (-2)×2×0 = -10 + 2 = -8$ ; montantes $(-2)×(-5)×1 + 1×(-2)×0 + (-1)×2×2 = 10 - 4 = 6$. Le $3 × 3$ vaut $-8 - 6 = -14$, donc le déterminant cherché vaut $-(-14) = 14 ≠ 0$ : la matrice est inversible.</p>` }),
  X('Exercice 5', { id: 'i5-5', niv: 3, src: 'Entraînement', q: `<p>Pour $x ∈ ℝ$, calculer sous forme factorisée $D(x) = det(mat{x,1,1;1,x,1;1,1,x})$. Pour quelles valeurs de $x$ la matrice est-elle inversible ?</p>`,
    indice: 'Soustrais la première colonne aux deux autres, ou la première ligne aux deux autres, pour faire apparaître le facteur $x - 1$.',
    meth: 'Opérations sur les colonnes, factorisation, développement.',
    s: `<p>$C_2 ← C_2 - C_1$ et $C_3 ← C_3 - C_1$ (déterminant inchangé) : $$D(x) = det(mat{x,1 - x,1 - x;1,x - 1,0;1,0,x - 1})$$ On factorise $x - 1$ dans la colonne 2 (avec $1 - x = -(x - 1)$) et dans la colonne 3 : $$D(x) = (x - 1)^2 det(mat{x,-1,-1;1,1,0;1,0,1})$$ Le dernier déterminant vaut, par Sarrus : descendantes $x×1×1 + (-1)×0×1 + (-1)×1×0 = x$ ; montantes $(-1)×1×1 + x×0×0 + (-1)×1×1 = -2$ ; différence $x - (-2) = x + 2$. Donc $$D(x) = (x - 1)^2(x + 2)$$ La matrice est inversible si et seulement si $x ≠ 1$ et $x ≠ -2$. (Pour $x = 1$, les trois lignes sont égales ; pour $x = -2$, la somme des trois lignes est nulle.)</p>` }),
  X('Exercice 6', { id: 'i5-6', niv: 2, src: 'Entraînement', q: `<p>On considère le système $2x + y - z = 2$, $x + 3y + 2z = 1$, $3x + z = 7$. Montrer que c’est un système de Cramer, puis calculer <b>uniquement $y$</b> par la règle de Cramer. Vérifier ensuite en résolvant complètement par la méthode de ton choix.</p>`,
    indice: '$A = mat{2,1,-1;1,3,2;3,0,1}$ ; pour $y$, remplace la colonne 2 par le second membre $(2, 1, 7)$.',
    meth: 'Déterminant de $A$, déterminant avec colonne remplacée, quotient.',
    s: `<p>$det(A)$ par Sarrus : descendantes $2×3×1 + 1×2×3 + (-1)×1×0 = 6 + 6 = 12$ ; montantes $(-1)×3×3 + 2×2×0 + 1×1×1 = -9 + 1 = -8$ ; $det(A) = 12 - (-8) = 20 ≠ 0$ : système de Cramer, solution unique.</p>
<p>Pour $y$ : $$y = frac{det(mat{2,2,-1;1,1,2;3,7,1})}{20}$$ Numérateur par Sarrus : descendantes $2×1×1 + 2×2×3 + (-1)×1×7 = 2 + 12 - 7 = 7$ ; montantes $(-1)×1×3 + 2×2×7 + 2×1×1 = -3 + 28 + 2 = 27$ ; numérateur $7 - 27 = -20$. Donc $y = frac{-20}{20} = -1$.</p>
<p>Vérification : avec $y = -1$, les équations donnent $2x - z = 3$, $x + 2z = 4$, $3x + z = 7$, d’où $x = 2$ et $z = 1$ : solution $(2, -1, 1)$, qui satisfait bien les trois équations.</p>` }),
  X('Exercice 7', { id: 'i5-7', niv: 1, src: 'Entraînement', q: `<p>Résoudre par la règle de Cramer le système $x + 2y = 5$, $3x + 4y = 11$. Que se passerait-il si la deuxième équation était $2x + 4y = 11$ ?</p>`,
    indice: 'Calcule d’abord $det(A)$, puis les deux numérateurs.',
    meth: 'Cramer en dimension 2 ; cas $det = 0$.',
    s: `<p>$A = mat{1,2;3,4}$, $det(A) = 4 - 6 = -2 ≠ 0$ : système de Cramer. $$x = frac{det(mat{5,2;11,4})}{-2} = frac{20 - 22}{-2} = 1, y = frac{det(mat{1,5;3,11})}{-2} = frac{11 - 15}{-2} = 2$$ Solution $(1, 2)$ ; vérification : $1 + 4 = 5$ et $3 + 8 = 11$ ✓.</p>
<p>Avec $2x + 4y = 11$ : $det(mat{1,2;2,4}) = 0$, Cramer ne s’applique pas. Les deux droites sont parallèles distinctes ($x + 2y = 5$ contre $x + 2y = frac{11}{2}$) : aucune solution.</p>` }),
  X('Exercice 8', { id: 'i5-8', niv: 3, src: 'Entraînement', q: `<p>Pour $m ∈ ℝ$, on pose $M_m = mat{m,1,0;0,m,1;1,0,m}$. Calculer $det(M_m)$ sous forme factorisée et discuter l’inversibilité de $M_m$ selon $m$. Pour $m = 0$, donner $M_0^{-1}$.</p>`,
    indice: 'Développe le long de la première ligne : il n’y a que deux termes non nuls.',
    meth: 'Développement par cofacteurs, factorisation de $m^3 + 1$.',
    s: `<p>Développement le long de la première ligne : $$det(M_m) = m × det(mat{m,1;0,m}) - 1 × det(mat{0,1;1,m}) + 0 = m × m^2 - (0 - 1) = m^3 + 1 = (m + 1)(m^2 - m + 1)$$ Le facteur $m^2 - m + 1$ a pour discriminant $1 - 4 = -3 < 0$ : il ne s’annule jamais sur $ℝ$. Donc $M_m$ est inversible si et seulement si $m ≠ -1$.</p>
<p>Pour $m = 0$ : $M_0 = mat{0,1,0;0,0,1;1,0,0}$ envoie $(x, y, z)$ sur $(y, z, x)$ ; son inverse envoie $(x, y, z)$ sur $(z, x, y)$, soit $M_0^{-1} = mat{0,0,1;1,0,0;0,1,0}$ (on vérifie $M_0M_0^{-1} = I_3$).</p>` }),
  X('Exercice 9', { id: 'i5-9', niv: 2, src: 'Entraînement', q: `<p>Calculer la comatrice de $A = mat{2,0,1;1,3,2;0,1,1}$, puis $A^{-1}$ par la formule $A^{-1} = frac{1}{det(A)} ᵗ(com(A))$. Contrôler le résultat.</p>`,
    indice: 'Neuf cofacteurs, avec le damier des signes $+ - + / - + - / + - +$. N’oublie pas la transposée à la fin.',
    meth: 'Cofacteurs un par un, transposée, division par le déterminant.',
    s: `<p>Les cofacteurs : $C_{11} = det(mat{3,2;1,1}) = 1$, $C_{12} = -det(mat{1,2;0,1}) = -1$, $C_{13} = det(mat{1,3;0,1}) = 1$, $C_{21} = -det(mat{0,1;1,1}) = 1$, $C_{22} = det(mat{2,1;0,1}) = 2$, $C_{23} = -det(mat{2,0;0,1}) = -2$, $C_{31} = det(mat{0,1;3,2}) = -3$, $C_{32} = -det(mat{2,1;1,2}) = -3$, $C_{33} = det(mat{2,0;1,3}) = 6$. Donc $$com(A) = mat{1,-1,1;1,2,-2;-3,-3,6}$$ Le déterminant, par développement le long de la première ligne : $det(A) = 2 × 1 + 0 × (-1) + 1 × 1 = 3$. D’où $$A^{-1} = frac{1}{3}mat{1,1,-3;-1,2,-3;1,-2,6} = mat{frac{1}{3},frac{1}{3},-1;-frac{1}{3},frac{2}{3},-1;frac{1}{3},-frac{2}{3},2}$$ Contrôle : première ligne de $A$ fois $A^{-1}$ : $(frac{2}{3} + frac{1}{3}, frac{2}{3} - frac{2}{3}, -2 + 2) = (1, 0, 0)$ ✓.</p>` }),
  X('Exercice 10', { id: 'i5-10', niv: 2, src: 'Entraînement', q: `<p>Sans développer complètement, calculer $det(mat{1,2,3;4,5,6;7,8,10})$ en commençant par des opérations sur les lignes. La matrice est-elle inversible ? Comparer avec $det(mat{1,2,3;4,5,6;7,8,9})$.</p>`,
    indice: '$L_2 ← L_2 - 4L_1$ et $L_3 ← L_3 - 7L_1$ créent des zéros dans la première colonne.',
    meth: 'Combinaisons (déterminant inchangé), puis développement.',
    s: `<p>$L_2 ← L_2 - 4L_1$ donne $(0, -3, -6)$ et $L_3 ← L_3 - 7L_1$ donne $(0, -6, -11)$ : $$det = det(mat{1,2,3;0,-3,-6;0,-6,-11}) = 1 × det(mat{-3,-6;-6,-11}) = 33 - 36 = -3 ≠ 0$$ La matrice est inversible. En revanche $det(mat{1,2,3;4,5,6;7,8,9}) = 0$ (même calcul : la dernière ligne devient $(0, -6, -12)$, proportionnelle à $(0, -3, -6)$) : c’est la matrice non inversible déjà rencontrée avec Gauss-Jordan, et le déterminant nul le confirme d’un coup d’œil.</p>` })
]
}
]
};
