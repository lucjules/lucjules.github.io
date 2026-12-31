/* Vérifie le noyau de calcul du cours Outils fondamentaux (maths/outils-fondamentaux/outils-algebre.js) et les résultats
   donnés dans les corrections des TD 1 à 8 :
     node outils/tester-algebre.js        (depuis la racine du site ; aucun navigateur nécessaire)
   Les calculs sont exacts (fractions d'entiers). Chaque ligne « ok » compare le calcul au résultat écrit dans le cours. */
const A = require('../maths/outils-fondamentaux/outils-algebre.js');
let echecs = 0, n = 0;
const verifier = (nom, obtenu, attendu) => { n++; if (obtenu !== attendu) { echecs++; console.log('  ✗ ' + nom + '\n      obtenu  : ' + obtenu + '\n      attendu : ' + attendu); } };
const M = t => A.parseMat(t);
const S = X => X.map(l => l.map(A.txt).join(' ')).join(' ; ');
const sys = t => { const { vars, M: m } = A.parseSysteme(t); const r = A.gauss(m, vars.length); return r.statut === 'impossible' ? 'vide' : r.statut + ' ' + A.solutionSrc(r, vars).join(' ; ').replace(/frac\{(-?\d+)\}\{(\d+)\}/g, '$1/$2'); };
const inv = t => { const r = A.inverseJordan(M(t)); return r.inversible ? (r.verif ? S(r.inv) : 'inverse faux') : 'non inversible'; };

// --- Systèmes (TD 1 à 3)
verifier('TD1 ex1', sys('x-2y=3\n2x-y=3'), 'unique x = 1 ; y = -1');
verifier('TD1 ex2', sys('2x+3y=7\n3x-7y=-1'), 'unique x = 2 ; y = 1');
verifier('TD1 ex3', sys('x+2y+z=4\nx+y-z=3'), 'infini x = 2 + 3z ; y = 1 - 2z ; z ∈ ℝ');
verifier('TD1 ex4 S1', sys('2x-y+t=4\ny+z-2t=3\n2z+t=4\nt=-2'), 'unique x = 1 ; y = -4 ; z = 3 ; t = -2');
verifier('TD2 ex1 S2', sys('x+2y+3z=1\nx+y+z=2\nx-y+z=8'), 'unique x = 4 ; y = -3 ; z = 1');
verifier('TD2 ex1 S3', sys('x+y=1\ny+z=2\nz+t=3\nx+2y+2z+t=0'), 'vide');
verifier('TD2 ex2.1', sys('2x+3y+z=4\nx+y-2z=1\nx+4y+z=-5'), 'unique x = 6 ; y = -3 ; z = 1');
verifier('TD2 ex2.2', sys('2x+4y+4z=22\nx+3y=7\n3/2x+z=9/2'), 'unique x = 1 ; y = 2 ; z = 3');
verifier('TD2 ex3', sys('x-3y+z=1\n2x+y-z=-1\nx+11y-5z=5'), 'vide');
verifier('TD2 ex4', sys('2x+y+z=3\nx-y+3z=8\nx+2y-z=-3'), 'unique x = 1 ; y = -1 ; z = 2');
verifier('TD2 ex5', sys('2x-y+3z+2t=4\n3x+3y+3z+2t=6\n3x-y-z+2t=6\n3x-y+3z-2t=6'), 'unique x = 2 ; y = 0 ; z = 0 ; t = 0');
verifier('TD3 ex1 a=6', sys('x+y+z=1\nx+2y+3z=4\n3x+4y+5z=6'), 'infini x = -2 + z ; y = 3 - 2z ; z ∈ ℝ');
verifier('TD3 ex1 a=5', sys('x+y+z=1\nx+2y+3z=4\n3x+4y+5z=5'), 'vide');
verifier('TD3 ex2 a+b=2', sys('x+y-z=1\n-x+2z=1\n2y+2z=4'), 'infini x = -1 + 2z ; y = 2 - z ; z ∈ ℝ');
verifier('TD3 ex2 a+b≠2', sys('x+y-z=1\n-x+2z=2\n2y+2z=4'), 'vide');
verifier('TD3 ex3 a=4,b=3', sys('x+2y+4z=4\n2x-y+3z=3\n3x-4y+2z=2'), 'infini x = 2 - 2z ; y = 1 - z ; z ∈ ℝ');
verifier('TD3 ex3 a=4,b=5', sys('x+2y+4z=4\n2x-y+3z=5\n3x-4y+2z=2'), 'vide');
for (const [a, b] of [[0, 0], [1, 2], [6, -1], [-3, 5]]) {   // formules générales de l'exercice 3 du TD 3
  const z = `${2 * (3 - b)}/${a - 4}`, calc = (num, den) => A.txt(A.Fr(num, den));
  const attendu = `unique x = ${calc(4 * a * b - 2 * a + 4 * b - 52, 5 * (a - 4))} ; y = ${calc(3 * a * b - 4 * a - 2 * b - 14, 5 * (a - 4))} ; z = ${calc(2 * (3 - b), a - 4)}`;
  verifier('TD3 ex3 formules a=' + a + ' b=' + b, sys(`x+2y+${a}z=4\n2x-y+3z=${b}\n3x-4y+2z=2`), attendu);
}
verifier('TD3 ex4.1', sys('x+y+2z=3\nx+2y+z=1\n2x+y+z=0'), 'unique x = -1 ; y = 0 ; z = 2');
verifier('TD3 ex4.3 m=-2', sys('3x+y-z=1\nx-2y+2z=-2\nx+y-z=1'), 'infini x = 0 ; y = 1 + z ; z ∈ ℝ');
verifier('TD3 ex4.3 m=0', sys('3x+y-z=1\nx-2y+2z=0\nx+y-z=1'), 'vide');
verifier('TD8 ex2 m=0', sys('x+y-z=1\nx+2y=2\n2x+2z=3'), 'unique x = 1 ; y = 1/2 ; z = 1/2');
verifier('TD8 ex2 m=3 (vrai S_3)', sys('x+y-z=1\nx+2y+3z=2\n2x+3y+2z=3'), 'infini x = 5z ; y = 1 - 4z ; z ∈ ℝ');
verifier('TD8 ex2 m=-2', sys('x+y-z=1\nx+2y-2z=2\n2x-2y+2z=3'), 'vide');
verifier('Interro ex1 a=0,b=0', sys('x+y+z=2\nx-y+2z=1\n2x=0'), 'unique x = 0 ; y = 1 ; z = 1');
verifier('Interro ex1 a=3,b=3', sys('x+y+z=2\nx-y+2z=1\n2x+3z=3'), 'infini x = 3/2 - 3/2z ; y = 1/2 + 1/2z ; z ∈ ℝ');

// --- Produits et puissances (TD 4 et 5)
verifier('TD4 ex2 AB', S(A.mmul(M('1 2 -1 2;2 -2 0 1;3 4 2 1'), M('1 2;2 1;0 4;-1 3'))), '3 6 ; -3 5 ; 10 21');
verifier('TD4 ex2 CA', S(A.mmul(M('0 1 0;-1 0 -1'), M('1 2 -1 2;2 -2 0 1;3 4 2 1'))), '2 -2 0 1 ; -4 -6 -1 -3');
verifier('TD4 ex2 BC', S(A.mmul(M('1 2;2 1;0 4;-1 3'), M('0 1 0;-1 0 -1'))), '-2 1 -2 ; -1 2 -1 ; -4 0 -4 ; -3 -1 -3');
verifier('TD4 ex3 BA', S(A.mmul(M('2;1;5'), M('1 3 -2'))), '2 6 -4 ; 1 3 -2 ; 5 15 -10');
verifier('TD4 ex4 AB = AC', S(A.mmul(M('0 -1;0 3'), M('4 -1;5 4'))) + '|' + S(A.mmul(M('0 -1;0 3'), M('2 5;5 4'))), '-5 -4 ; 15 12|-5 -4 ; 15 12');
verifier('TD4 ex5 A^5', S(A.puissance(M('1 0 1;0 -1 0;0 0 2'), 5)), '1 0 31 ; 0 -1 0 ; 0 0 32');
verifier('TD5 ex3 A^5', S(A.puissance(M('1 1 1 1;0 1 2 1;0 0 1 3;0 0 0 1'), 5)), '1 5 25 105 ; 0 1 10 65 ; 0 0 1 15 ; 0 0 0 1');
verifier('TD5 ex3 A^7 (formule)', S(A.puissance(M('1 1 1 1;0 1 2 1;0 0 1 3;0 0 0 1'), 7)), `1 7 49 ${343 - 49 + 7} ; 0 1 14 ${3 * 49 - 14} ; 0 0 1 21 ; 0 0 0 1`);
verifier('TD5 ex4 (A+B)^6', S(A.puissance(M('2 0 0;2 2 0;3 1 2'), 6)), `64 0 0 ; 384 64 0 ; ${6 * 11 * 16} 192 64`);
verifier('Cours m4 A^p (2I+N), p = 4', S(A.puissance(M('2 1 0;0 2 1;0 0 2'), 4)), '16 32 24 ; 0 16 32 ; 0 0 16');
verifier('TD8 ex1.3 T^5', S(A.puissance(M('2 0 1;0 2 1;0 0 2'), 5)), '32 0 80 ; 0 32 80 ; 0 0 32');
verifier('Interro ex2 M^5', S(A.puissance(M('1 1 0;0 1 1;0 0 1'), 5)), '1 5 10 ; 0 1 5 ; 0 0 1');
verifier('Ex6 A^4 = 8A', S(A.puissance(M('1 -1;-1 1'), 4)), '8 -8 ; -8 8');
verifier('TD5 ex1', [A.fact(6), A.fact(15) / A.fact(12), A.fact(10) / (A.fact(3) * A.fact(5) * A.fact(2)), A.fact(300) / (A.fact(3) * A.fact(297))].join(' '), '720 2730 2520 4455100');
verifier('binomial', [A.binom(3, 2), A.binom(5, 2), A.binom(10, 0), A.binom(6, 3)].join(' '), '3 10 1 20');

// --- Inversion (TD 6 et 7)
verifier('TD6 ex1 A', inv('-1 -2;3 5'), '5 2 ; -3 -1');
verifier('TD6 ex1 B', inv('2 1;5 3'), '3 -1 ; -5 2');
verifier('TD6 ex1 (AB)^-1', inv('-12 -7;31 18'), '18 7 ; -31 -12');
verifier('TD6 ex1 (BA)^-1', inv('1 1;4 5'), '5 -1 ; -4 1');
verifier('TD6 ex2 T', inv('1 0 0;0 2 0;1 0 3'), '1 0 0 ; 0 1/2 0 ; -1/3 0 1/3');
verifier('TD6 ex3 A^-1 = 2I - A', inv('-1 -2 0;2 3 0;0 0 1'), '3 2 0 ; -2 -1 0 ; 0 0 1');
verifier('TD6 ex4 M1', inv('3 1;7 2'), '-2 1 ; 7 -3');
verifier('TD6 ex4 M2', inv('2 -3;-3 4'), '-4 -3 ; -3 -2');
verifier('TD6 ex4 M3', inv('0 1;-1 0'), '0 -1 ; 1 0');
verifier('TD7 ex1.1', inv('1 3 0;2 1 -2;-2 1 3'), '-5 9 6 ; 2 -3 -2 ; -4 7 5');
verifier('TD7 ex1.2', inv('1 1 1 0 0;0 1 2 0 0;-1 1 2 0 0;0 0 0 2 1;0 0 0 5 3'), '0 1 -1 0 0 ; 2 -3 2 0 0 ; -1 2 -1 0 0 ; 0 0 0 3 -1 ; 0 0 0 -5 2');
verifier('TD7 exemple 3x3', inv('1 1 1;2 3 2;1 2 2'), '2 0 -1 ; -2 1 0 ; 1 -1 1');
verifier('TD7 ex2.1', S(A.mmul(M(inv('2 3;1 2')), M('7;4'))), '2 ; 1');
verifier('TD7 ex2.2 A\'^-1', inv('1 -2 -1;1 1 1;0 1 1'), '0 1 -1 ; -1 1 -2 ; 1 -1 3');
verifier('TD8 ex3', inv('1 2 1;2 5 4;1 1 0'), '-4 1 3 ; 4 -1 -2 ; -3 1 1');
verifier('TD8 ex3 X', S(A.mmul(M(inv('1 2 1;2 5 4;1 1 0')), M('1;-2;3'))), '3 ; 0 ; -2');
verifier('TD8 ex4 A^-1', inv('7 5;4 3'), '3 -5 ; -4 7');
verifier('TD8 ex4 A^3', S(A.puissance(M('7 5;4 3'), 3)), '683 495 ; 396 287');
verifier('Interro ex3', inv('1 2 3;0 1 4;5 6 0'), '-24 18 5 ; 20 -15 -4 ; -5 4 1');
verifier('Interro ex3 X', S(A.mmul(M(inv('1 2 3;0 1 4;5 6 0')), M('1;0;2'))), '-14 ; 12 ; -3');
verifier('Interro ex4 A^3', S(A.puissance(M('3 2;-1 0'), 3)), '15 14 ; -7 -6');
verifier('matrice non inversible', inv('1 2 3;4 5 6;7 8 9'), 'non inversible');
console.log(echecs ? '\n' + echecs + ' échec(s) sur ' + n + ' vérifications' : n + ' vérifications : tout est bon.');
process.exit(echecs ? 1 : 0);
