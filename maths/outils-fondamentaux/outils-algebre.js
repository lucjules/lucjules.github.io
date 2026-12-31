/* Calculateurs et démos du cours « Outils fondamentaux » (algèbre linéaire) : pivot de Gauss, produit, puissances, inverse, binôme, déterminant, chiffrement de Hill, simulateur NumPy.
   Chargé après maths/outils.js (il y ajoute ses outils à la liste TOOLS). Tous les calculs sont EXACTS (fractions d'entiers
   BigInt) et chaque outil montre les étapes comme on doit les écrire en copie.
   Le « noyau » (fractions, matrices, pivot) ne touche pas au navigateur : outils/tester-algebre.js le charge directement. */
(function () {
'use strict';

/* ================= noyau : fractions ================= */
const pgcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { [a, b] = [b, a % b]; } return a; };
function Fr(n, d) {
  n = BigInt(n); d = d === undefined ? 1n : BigInt(d);
  if (d === 0n) throw new Error('Division par zéro.');
  if (d < 0n) { n = -n; d = -d; }
  const g = pgcd(n, d) || 1n;
  return { n: n / g, d: d / g };
}
const ZERO = Fr(0), UN = Fr(1);
const add = (a, b) => Fr(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a, b) => Fr(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a, b) => Fr(a.n * b.n, a.d * b.d);
const div = (a, b) => { if (b.n === 0n) throw new Error('Division par zéro.'); return Fr(a.n * b.d, a.d * b.n); };
const neg = a => Fr(-a.n, a.d);
const isZ = a => a.n === 0n;
const isOne = a => a.n === 1n && a.d === 1n;
const isInt = a => a.d === 1n;
const eqF = (a, b) => a.n === b.n && a.d === b.d;
const absF = a => a.n < 0n ? neg(a) : a;
// source pour mj() : -3, frac{3}{25}, -frac{3}{25}
const src = a => a.d === 1n ? a.n.toString() : (a.n < 0n ? '-' : '') + 'frac{' + (a.n < 0n ? -a.n : a.n) + '}{' + a.d + '}';
// texte brut : 3/25
const txt = a => a.d === 1n ? a.n.toString() : a.n + '/' + a.d;

function parseNum(s) {
  s = String(s).trim().replace(/[−–]/g, '-').replace(/,/g, '.');
  let m = /^([+-]?)(\d+)\/(\d+)$/.exec(s);
  if (m) return Fr((m[1] === '-' ? -1n : 1n) * BigInt(m[2]), BigInt(m[3]));
  m = /^([+-]?)(\d+)(?:\.(\d+))?$/.exec(s);
  if (m) { const dec = m[3] || ''; return Fr((m[1] === '-' ? -1n : 1n) * BigInt(m[2] + dec), 10n ** BigInt(dec.length)); }
  throw new Error('Nombre non reconnu : « ' + s + ' » (entier, décimal avec un point, ou fraction a/b).');
}

/* ================= noyau : matrices (tableaux de lignes de fractions) ================= */
const clone = M => M.map(r => r.slice());
const zeros = (n, p) => Array.from({ length: n }, () => Array.from({ length: p }, () => ZERO));
const ident = n => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? UN : ZERO));
function mmul(A, B) {
  if (A[0].length !== B.length) throw new Error('Produit impossible.');
  return A.map(r => B[0].map((_, j) => r.reduce((s, x, k) => add(s, mul(x, B[k][j])), ZERO)));
}
const isNul = M => M.every(r => r.every(isZ));
const isIdent = M => M.length === M[0].length && M.every((r, i) => r.every((x, j) => i === j ? isOne(x) : isZ(x)));
function parseMat(s, nom) {
  const lignes = String(s).split(/[;\n]+/).map(l => l.trim()).filter(Boolean);
  if (!lignes.length) throw new Error('La matrice ' + (nom || '') + ' est vide.');
  const M = lignes.map(l => l.split(/[\s,]+/).filter(Boolean).map(parseNum));
  if (M.some(r => r.length !== M[0].length)) throw new Error('Les lignes de la matrice ' + (nom || '') + ' n’ont pas toutes le même nombre de coefficients.');
  if (M.length > 8 || M[0].length > 8) throw new Error('Matrice trop grande (8 × 8 au maximum).');
  return M;
}
// code source mj() d'une matrice ; `barre` = nombre de colonnes avant le trait vertical (matrice augmentée)
function matSrc(M, barre) {
  return 'mat{' + M.map(r => r.map((x, j) => src(x) + (barre && j === barre - 1 ? '|' : (j < r.length - 1 ? ',' : ''))).join('')).join(';') + '}';
}

/* ================= noyau : opérations élémentaires, pivot de Gauss ================= */
const LI = i => 'L_' + (i + 1);
// facteur « 1/v » devant une ligne : frac{1}{3}, -frac{1}{23}, -
const diviseur = v => { const inv = Fr(v.d, v.n); return isOne(inv) ? '' : (inv.n === -1n && inv.d === 1n) ? '-' : (inv.n < 0n ? '-' : '') + (inv.d === 1n ? (inv.n < 0n ? -inv.n : inv.n).toString() : 'frac{' + (inv.n < 0n ? -inv.n : inv.n) + '}{' + inv.d + '}'); };
// combinaison L_i ← p·L_i − q·L_k qui annule le coefficient de la colonne c (entiers si possible) ; renvoie {p,q,op}
function combiner(M, i, k, c) {
  const a = M[i][c], b = M[k][c];       // a à annuler, b = pivot
  const entiers = M[i].concat(M[k]).every(isInt);
  let p, q;
  if (entiers) { const g = pgcd(a.n, b.n); p = Fr(b.n / g); q = Fr(a.n / g); if (p.n < 0n) { p = neg(p); q = neg(q); } }
  else { p = UN; q = div(a, b); }
  return { p, q };
}
function opTexte(i, k, p, q) {
  const coef = (x, L) => isOne(x) ? L : (x.d === 1n ? x.n.toString() : src(x)) + L;
  let s = LI(i) + ' ← ' + coef(p, LI(i));
  s += (q.n < 0n ? ' + ' : ' - ') + coef(absF(q), LI(k));
  return s;
}
function appliquer(M, i, k, p, q) { M[i] = M[i].map((x, j) => sub(mul(p, x), mul(q, M[k][j]))); }

/* Pivot de Gauss sur la matrice augmentée [A | b] (nv = nombre d'inconnues) : descente (échelonnement) puis remontée (forme réduite).
   Renvoie { steps:[{op, M, note}], statut:'unique'|'infini'|'impossible', pivots:[col], libres:[col], M finale } */
function gauss(M0, nv, opts) {
  opts = opts || {};
  let M = clone(M0); const n = M.length, steps = [];
  const snap = (op, note) => steps.push({ op, note: note || '', M: clone(M) });
  snap('Matrice augmentée du système', '');
  let ligne = 0; const pivots = [];
  // descente
  for (let c = 0; c < nv && ligne < n; c++) {
    let cand = []; for (let r = ligne; r < n; r++) if (!isZ(M[r][c])) cand.push(r);
    if (!cand.length) continue;
    // on préfère un pivot ±1 (pas de fraction prématurée), sinon le plus petit en valeur absolue
    let r0 = cand.find(r => isOne(absF(M[r][c])));
    if (r0 === undefined) r0 = cand.reduce((m, r) => (absF(M[r][c]).n * absF(M[m][c]).d < absF(M[m][c]).n * absF(M[r][c]).d ? r : m), cand[0]);
    if (r0 !== ligne) { const t = M[r0]; M[r0] = M[ligne]; M[ligne] = t; snap(LI(r0) + ' ↔ ' + LI(ligne), 'Permutation : on place en haut une ligne dont le coefficient ' + (isOne(absF(M[ligne][c])) ? 'vaut ±1 (pivot entier).' : 'est le plus simple.')); }
    pivots.push(c);
    for (let i = ligne + 1; i < n; i++) {
      if (isZ(M[i][c])) continue;
      const { p, q } = combiner(M, i, ligne, c);
      appliquer(M, i, ligne, p, q);
      snap(opTexte(i, ligne, p, q), 'On annule le coefficient sous le pivot de la colonne ' + (c + 1) + '.');
    }
    ligne++;
  }
  // incompatibilité : une ligne 0 … 0 | c avec c ≠ 0
  const bad = M.findIndex(r => r.slice(0, nv).every(isZ) && !isZ(r[nv]));
  if (bad >= 0) {
    return { steps, statut: 'impossible', pivots, libres: [], M, bad, ligneBad: bad };
  }
  // remontée de Jordan
  if (!opts.sansRemontee) {
    for (let k = pivots.length - 1; k >= 0; k--) {
      const c = pivots[k];
      for (let i = 0; i < k; i++) {
        if (isZ(M[i][c])) continue;
        const { p, q } = combiner(M, i, k, c);
        appliquer(M, i, k, p, q);
        snap(opTexte(i, k, p, q), 'Remontée : on annule le coefficient au-dessus du pivot de la colonne ' + (c + 1) + '.');
      }
    }
    for (let k = 0; k < pivots.length; k++) {
      const c = pivots[k], v = M[k][c];
      if (!isOne(v)) { M[k] = M[k].map(x => div(x, v)); snap(LI(k) + ' ← ' + diviseur(v) + LI(k), 'On divise la ligne pour que le pivot vaille 1 (les fractions n’arrivent qu’ici).'); }
    }
  }
  const libres = []; for (let c = 0; c < nv; c++) if (pivots.indexOf(c) < 0) libres.push(c);
  return { steps, statut: libres.length ? 'infini' : 'unique', pivots, libres, M };
}

/* ================= noyau : lecture d'un système écrit à la main ================= */
function parseSysteme(texte) {
  const lignes = String(texte).split(/\n+/).map(l => l.trim()).filter(Boolean);
  if (!lignes.length) throw new Error('Écris au moins une équation.');
  const vars = [], eqs = [];
  lignes.forEach(l => {
    const m = /^(.*?)=(.*)$/.exec(l.replace(/[−–]/g, '-'));
    if (!m) throw new Error('Il manque le signe « = » dans : ' + l);
    const coefs = {}; let cst = ZERO;
    [[m[1], 1], [m[2], -1]].forEach(([membre, sg]) => {
      const s = membre.replace(/\s+/g, '').replace(/,/g, '.').replace(/\+-|-\+/g, '-').replace(/--/g, '+');
      if (!s) throw new Error('Un membre est vide dans : ' + l);
      const re = /([+-]?)(\d+(?:\.\d+)?(?:\/\d+)?)?\*?([A-Za-z]\d*)?/y; let pos = 0, vu = 0;
      while (pos < s.length) {
        re.lastIndex = pos; const t = re.exec(s);
        if (!t || t[0] === '') throw new Error('Je ne comprends pas « ' + s.slice(pos, pos + 6) + ' » dans : ' + l + ' (coefficients numériques seulement).');
        pos = re.lastIndex; vu++;
        const sign = t[1] === '-' ? -1n : 1n;
        let c = t[2] ? parseNum(t[2]) : UN;
        if (!t[2] && !t[3]) throw new Error('Terme incompris dans : ' + l);
        c = Fr(sign * c.n, c.d); c = Fr(c.n * BigInt(sg), c.d);
        if (t[3]) { if (vars.indexOf(t[3]) < 0) vars.push(t[3]); coefs[t[3]] = add(coefs[t[3]] || ZERO, c); }
        else cst = sub(cst, c);   // constante passée à droite
      }
    });
    eqs.push({ coefs, cst });
  });
  if (!vars.length) throw new Error('Aucune inconnue trouvée.');
  if (vars.length > 6) throw new Error('6 inconnues au maximum.');
  if (eqs.length > 8) throw new Error('8 équations au maximum.');
  // variables dans l'ordre alphabétique habituel si ce sont x, y, z, t
  const ordre = ['x', 'y', 'z', 't'];
  if (vars.every(v => ordre.indexOf(v) >= 0)) vars.sort((a, b) => ordre.indexOf(a) - ordre.indexOf(b));
  const M = eqs.map(e => vars.map(v => e.coefs[v] || ZERO).concat([e.cst]));
  return { vars, M };
}
const nomVar = v => /^[A-Za-z]\d+$/.test(v) ? v[0] + '_' + v.slice(1) : v;
// terme « +3z » pour l'affichage d'une solution
function termeSrc(c, v, premier) {
  if (isZ(c)) return '';
  const a = absF(c), pre = c.n < 0n ? '-' : (premier ? '' : '+');
  const co = isOne(a) ? '' : src(a);
  return (premier ? pre : ' ' + pre + ' ') + co + (v === null ? (isOne(a) ? '1' : '') : nomVar(v));
}
// solutions d'un système réduit : lignes « x = … » (variables libres en paramètres)
function solutionSrc(res, vars) {
  const M = res.M, nv = vars.length, l = [];
  res.pivots.forEach((c, k) => {
    let s = nomVar(vars[c]) + ' = ';
    let corps = ''; const cst = M[k][nv];
    if (!isZ(cst)) corps += src(cst);
    res.libres.forEach(f => { const co = neg(M[k][f]); if (!isZ(co)) { const premier = corps === ''; const a = absF(co), pre = co.n < 0n ? '-' : (premier ? '' : '+'); corps += (premier ? pre : ' ' + pre + ' ') + (isOne(a) ? '' : src(a)) + nomVar(vars[f]); } });
    l.push(s + (corps || '0'));
  });
  res.libres.forEach(f => l.push(nomVar(vars[f]) + ' ∈ ℝ'));
  return l;
}

/* ================= noyau : inverse par Gauss-Jordan ================= */
function inverseJordan(A) {
  const n = A.length; if (A[0].length !== n) throw new Error('Une matrice non carrée n’a pas d’inverse.');
  let M = A.map((r, i) => r.concat(ident(n)[i])); const steps = [];
  const snap = (op, note) => steps.push({ op, note: note || '', M: clone(M) });
  snap('Matrice augmentée (A | I)', '');
  for (let c = 0; c < n; c++) {
    let cand = []; for (let r = c; r < n; r++) if (!isZ(M[r][c])) cand.push(r);
    if (!cand.length) return { steps, inversible: false, colonne: c };
    let r0 = cand.find(r => isOne(absF(M[r][c])));
    if (r0 === undefined) r0 = cand[0];
    if (r0 !== c) { const t = M[r0]; M[r0] = M[c]; M[c] = t; snap(LI(r0) + ' ↔ ' + LI(c), 'On permute pour avoir un pivot non nul (de préférence ±1).'); }
    for (let i = c + 1; i < n; i++) {
      if (isZ(M[i][c])) continue;
      const { p, q } = combiner(M, i, c, c); appliquer(M, i, c, p, q);
      snap(opTexte(i, c, p, q), 'Descente : zéro sous le pivot de la colonne ' + (c + 1) + '. Toute la ligne change, bloc de droite compris.');
    }
  }
  // zéro sur la diagonale ? (colonne sans pivot en dessous déjà testée) ; on normalise puis on remonte
  for (let i = 0; i < n; i++) { const v = M[i][i]; if (!isOne(v)) { M[i] = M[i].map(x => div(x, v)); snap(LI(i) + ' ← ' + diviseur(v) + LI(i), 'Normalisation : le pivot devient 1.'); } }
  for (let c = n - 1; c >= 1; c--) for (let i = c - 1; i >= 0; i--) {
    if (isZ(M[i][c])) continue;
    const q = M[i][c]; M[i] = M[i].map((x, j) => sub(x, mul(q, M[c][j])));
    snap(LI(i) + ' ← ' + LI(i) + (q.n < 0n ? ' + ' : ' - ') + (isOne(absF(q)) ? '' : src(absF(q))) + LI(c), 'Remontée : zéro au-dessus du pivot de la colonne ' + (c + 1) + '.');
  }
  const Inv = M.map(r => r.slice(n));
  return { steps, inversible: true, inv: Inv, verif: isIdent(mmul(A, Inv)) };
}

/* ================= noyau : factorielle, binomial ================= */
const fact = n => { let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; return r; };
const binom = (n, k) => { n = BigInt(n); k = BigInt(k); if (k < 0n || k > n) return 0n; let r = 1n; for (let i = 1n; i <= k; i++) r = r * (n - k + i) / i; return r; };
const puissance = (A, p) => { let R = ident(A.length), B = A; p = Number(p); while (p > 0) { if (p & 1) R = mmul(R, B); B = mmul(B, B); p >>= 1; } return R; };


/* ================= noyau : déterminant, cofacteurs, comatrice ================= */
function mineurMat(M, i, j) { return M.filter((_, r) => r !== i).map(r => r.filter((_, c) => c !== j)); }
function determinant(M) {
  const n = M.length;
  if (!n || M.some(r => r.length !== n)) throw new Error('Le déterminant ne concerne que les matrices carrées.');
  if (n === 1) return M[0][0];
  if (n === 2) return sub(mul(M[0][0], M[1][1]), mul(M[0][1], M[1][0]));
  let s = ZERO;
  for (let j = 0; j < n; j++) {
    if (isZ(M[0][j])) continue;
    const terme = mul(M[0][j], determinant(mineurMat(M, 0, j)));
    s = j % 2 ? sub(s, terme) : add(s, terme);
  }
  return s;
}
// développement le long de la première ligne, terme à terme (pour l'affichage pas à pas)
function cofacteursLigne1(M) {
  const n = M.length;
  if (!n || M.some(r => r.length !== n)) throw new Error('Le déterminant ne concerne que les matrices carrées.');
  return M[0].map((a, j) => {
    const mineur = n === 1 ? [[UN]] : mineurMat(M, 0, j);
    const detMineur = n === 1 ? UN : determinant(mineur);
    const signe = j % 2 ? -1 : 1;
    const cofacteur = signe < 0 ? neg(detMineur) : detMineur;
    return { j, a, signe, mineur, detMineur, cofacteur, contribution: mul(a, cofacteur) };
  });
}
function comatrice(M) {
  const n = M.length;
  if (!n || M.some(r => r.length !== n)) throw new Error('La comatrice ne concerne que les matrices carrées.');
  if (n === 1) return [[UN]];
  return M.map((r, i) => r.map((_, j) => {
    const d = determinant(mineurMat(M, i, j));
    return (i + j) % 2 ? neg(d) : d;
  }));
}
// règle de Sarrus (3 × 3) : produits des diagonales descendantes et montantes
function sarrus(M) {
  if (M.length !== 3 || M.some(r => r.length !== 3)) throw new Error('La règle de Sarrus ne concerne que les matrices 3 × 3.');
  const diag = idx => idx.reduce((s, [i, j]) => mul(s, M[i][j]), UN);
  const descendantes = [[[0, 0], [1, 1], [2, 2]], [[0, 1], [1, 2], [2, 0]], [[0, 2], [1, 0], [2, 1]]].map(diag);
  const montantes = [[[0, 2], [1, 1], [2, 0]], [[0, 0], [1, 2], [2, 1]], [[0, 1], [1, 0], [2, 2]]].map(diag);
  const somme = l => l.reduce(add, ZERO);
  return { descendantes, montantes, sommeDesc: somme(descendantes), sommeMont: somme(montantes), valeur: sub(somme(descendantes), somme(montantes)) };
}

/* ================= noyau : chiffrement de Hill 2 × 2 modulo 26 ================= */
const mod26 = x => ((x % 26) + 26) % 26;
function nettoyerHill(texte) {
  const sansAccents = String(texte).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let lettres = sansAccents.toUpperCase().replace(/[^A-Z]/g, '');
  const bourrage = lettres.length % 2 === 1;
  if (bourrage) lettres += 'X';
  return { lettres, bourrage };
}
function cleHill(K) {
  if (!Array.isArray(K) || K.length !== 2 || K.some(r => !Array.isArray(r) || r.length !== 2 || r.some(x => !Number.isInteger(x))))
    throw new Error('La clé de Hill doit être une matrice 2 × 2 à coefficients entiers.');
  return K.map(r => r.map(mod26));
}
function inverseModulaire(a, n) {
  n = n || 26; a = ((a % n) + n) % n;
  for (let u = 1; u < n; u++) if ((a * u) % n === 1) return u;
  return null;
}
// renvoie { cle normalisée, det (avant modulo), detMod, pgcd, invDet, inverse } ; lève une erreur si pgcd(det, 26) ≠ 1
function cleHillInverse(K) {
  const cle = cleHill(K);
  const det = K[0][0] * K[1][1] - K[0][1] * K[1][0];
  const detMod = mod26(det);
  const g = Number(pgcd(BigInt(det), 26n));
  const invDet = inverseModulaire(detMod);
  if (invDet === null)
    throw new Error('Clé refusée : det(K) = ' + det + ' et PGCD(' + det + ', 26) = ' + g + ' ≠ 1, donc det(K) n’a pas d’inverse modulo 26 et le déchiffrement serait impossible. Choisis une clé de déterminant impair et non multiple de 13.');
  const inverse = [
    [mod26(invDet * cle[1][1]), mod26(-invDet * cle[0][1])],
    [mod26(-invDet * cle[1][0]), mod26(invDet * cle[0][0])]
  ];
  return { cle, det, detMod, pgcd: g, invDet, inverse };
}
function hillAppliquer(lettres, K) {
  const blocs = [];
  for (let i = 0; i < lettres.length; i += 2) {
    const v = [lettres.charCodeAt(i) - 65, lettres.charCodeAt(i + 1) - 65];
    const produit = [K[0][0] * v[0] + K[0][1] * v[1], K[1][0] * v[0] + K[1][1] * v[1]];
    const reste = produit.map(mod26);
    blocs.push({ entree: lettres.slice(i, i + 2), nombres: v, produit, reste, sortie: reste.map(x => String.fromCharCode(65 + x)).join('') });
  }
  return { blocs, texte: blocs.map(b => b.sortie).join('') };
}
function hillChiffrer(texte, K) {
  const info = cleHillInverse(K);   // refuse une clé non inversible modulo 26
  const { lettres, bourrage } = nettoyerHill(texte);
  if (!lettres) throw new Error('Écris un texte contenant au moins une lettre.');
  const r = hillAppliquer(lettres, info.cle);
  return { clair: lettres, bourrage, chiffre: r.texte, blocs: r.blocs, cle: info.cle, inverse: info.inverse, det: info.det, detMod: info.detMod, pgcd: info.pgcd, invDet: info.invDet };
}
function hillDechiffrer(texte, K) {
  const info = cleHillInverse(K);
  const { lettres, bourrage } = nettoyerHill(texte);
  if (!lettres) throw new Error('Écris un cryptogramme contenant au moins une lettre.');
  const r = hillAppliquer(lettres, info.inverse);
  return { chiffre: lettres, bourrage, clair: r.texte, blocs: r.blocs, cle: info.cle, inverse: info.inverse, det: info.det, detMod: info.detMod, pgcd: info.pgcd, invDet: info.invDet };
}

const noyau = { Fr, add, sub, mul, div, neg, isZ, isOne, eqF, src, txt, parseNum, parseMat, parseSysteme, gauss, inverseJordan, mmul, puissance, ident, matSrc, fact, binom, isNul, isIdent, solutionSrc, nomVar, determinant, cofacteursLigne1, comatrice, sarrus, nettoyerHill, cleHillInverse, inverseModulaire, hillChiffrer, hillDechiffrer };
if (typeof module !== 'undefined' && module.exports) module.exports = noyau;
if (typeof TOOLS === 'undefined' || typeof window === 'undefined') return;
window.ALG = noyau;

/* ================= interface : calculateurs ================= */
const M_ = s => '<span class="m">' + mj(s) + '</span>';
const MB = s => '<div class="eq"><div class="eql"><span class="el">' + mj(s) + '</span></div></div>';
function ta(k, label, val, rows) {
  const v = PRESET[k] !== undefined ? PRESET[k] : val;
  return '<label class="field" style="flex:1 1 280px"><span>' + label + '</span><textarea class="inp wide" data-k="' + k + '" rows="' + (rows || 4) + '" spellcheck="false" autocomplete="off" style="width:100%;font-family:var(--f-mono)">' + esc(v) + '</textarea></label>';
}
const etape = (k, s, extra) => '<div class="gstep"><h5>' + k + (s.op ? ' · <span class="op">' + M_(s.op) + '</span>' : '') + '</h5>' + (s.note ? '<p class="muted" style="margin:0 0 6px">' + esc(s.note) + '</p>' : '') + extra + '</div>';

function toolGauss(root) {
  root.innerHTML = '<div class="tool"><p class="muted">Écris un système, une équation par ligne (coefficients numériques : <code>2x + 3y - z = 4</code>, fractions <code>1/2x</code> acceptées). Les étapes du pivot de Gauss s’affichent, avec la lecture des solutions.</p>' +
    '<div class="fields">' + ta('gsSys', 'Système', '2x + 3y + z = 4\nx + y - 2z = 1\nx + 4y + z = -5', 4) + '</div><div class="out"></div></div>';
  wire(root, ['gsSys'], () => {
    const { vars, M } = parseSysteme(K(root, 'gsSys').value), nv = vars.length;
    const res = gauss(M, nv);
    let h = '<p>' + M_('mat{' + M.map(r => r.map((x, j) => src(x) + (j === nv - 1 ? '|' : (j < nv ? ',' : ''))).join('')).join(';') + '}') + ' : matrice augmentée, inconnues ' + vars.map(v => M_(nomVar(v))).join(', ') + '.</p>';
    res.steps.slice(1).forEach((s, i) => { h += etape('Étape ' + (i + 1), s, MB(matSrc(s.M, nv))); });
    if (res.statut === 'impossible') {
      h += '<p class="err"><b>Système impossible.</b> La ligne ' + (res.ligneBad + 1) + ' s’écrit ' + M_('0 = ' + src(res.M[res.ligneBad][nv])) + ' : contradiction. ' + M_('S = ∅') + '.</p>';
    } else if (res.statut === 'unique') {
      h += '<p class="gok">Solution unique (autant de pivots que d’inconnues) :</p>' + MB(solutionSrc(res, vars).join('\n'));
      h += '<p class="muted">Vérification conseillée : remplace dans chaque équation de départ.</p>';
    } else {
      h += '<p class="gok">Infinité de solutions : ' + res.libres.length + ' variable' + (res.libres.length > 1 ? 's libres' : ' libre') + ' (' + res.libres.map(f => M_(nomVar(vars[f]))).join(', ') + '), colonne' + (res.libres.length > 1 ? 's' : '') + ' sans pivot.</p>' +
        MB(solutionSrc(res, vars).join('\n'));
    }
    $('.out', root).innerHTML = h;
  });
}

function toolProd(root) {
  root.innerHTML = '<div class="tool"><p class="muted">Matrices : lignes séparées par « ; », coefficients par des espaces. Exemple : <code>1 2 -1 ; 2 -2 0</code>. L’outil vérifie d’abord les formats <b>(n × p) × (p × q)</b>.</p>' +
    '<div class="fields">' + ta('pdA', 'Matrice A', '1 2 -1 2 ; 2 -2 0 1 ; 3 4 2 1', 3) + ta('pdB', 'Matrice B', '1 2 ; 2 1 ; 0 4 ; -1 3', 3) + '</div><div class="out"></div></div>';
  wire(root, ['pdA', 'pdB'], () => {
    const A = parseMat(K(root, 'pdA').value, 'A'), B = parseMat(K(root, 'pdB').value, 'B');
    const fm = M => M.length + ' × ' + M[0].length;
    let h = '<p>' + M_('A = ' + matSrc(A)) + ' de format <b>' + fm(A) + '</b> ; ' + M_('B = ' + matSrc(B)) + ' de format <b>' + fm(B) + '</b>.</p>';
    [['A', 'B', A, B], ['B', 'A', B, A]].forEach(([nx, ny, X, Y]) => {
      h += '<h4>' + M_(nx + ny) + '</h4>';
      const ok = X[0].length === Y.length;
      h += '<p class="muted">' + M_('(' + X.length + ' × ' + X[0].length + ')(' + Y.length + ' × ' + Y[0].length + ')') + ' : ' + (ok ? 'colonnes de ' + nx + ' = lignes de ' + ny + ' (' + X[0].length + '), le produit existe, de format <b>' + X.length + ' × ' + Y[0].length + '</b>.' : '<span class="err">' + X[0].length + ' ≠ ' + Y.length + ' : produit impossible.</span>') + '</p>';
      if (ok) {
        const P = mmul(X, Y);
        h += MB(nx + ny + ' = ' + matSrc(P));
        h += '<details><summary>Détail des coefficients (ligne i × colonne j)</summary><ul>' + P.map((r, i) => r.map((v, j) => '<li>' + M_('c_{' + (i + 1) + (j + 1) + '} = ' + X[i].map((x, k) => (k ? '+' : '') + '(' + src(x) + ')(' + src(Y[k][j]) + ')').join('') + ' = ' + src(v)) + '</li>').join('')).join('') + '</ul></details>';
      }
    });
    if (A.length === B.length && A.length === A[0].length && B.length === B[0].length) {
      const AB = mmul(A, B), BA = mmul(B, A);
      h += '<p>' + (AB.every((r, i) => r.every((x, j) => eqF(x, BA[i][j]))) ? 'Ici ' + M_('AB = BA') + ' (les matrices commutent).' : '<b>Ici ' + M_('AB ≠ BA') + '</b> : le produit n’est pas commutatif.') + '</p>';
    }
    $('.out', root).innerHTML = h;
  });
}

function toolPow(root) {
  root.innerHTML = '<div class="tool"><p class="muted">Calcule les puissances successives d’une matrice carrée (A², A³…) et repère une matrice <b>nilpotente</b> (A<sup>k</sup> = 0) ou une régularité à conjecturer.</p>' +
    '<div class="fields">' + ta('pwA', 'Matrice carrée A', '1 1 1 1 ; 0 1 2 1 ; 0 0 1 3 ; 0 0 0 1', 4) + fld('pwP', 'Puissance p (1 à 30)', '5') + '</div><div class="out"></div></div>';
  wire(root, ['pwA', 'pwP'], () => {
    const A = parseMat(K(root, 'pwA').value, 'A'), p = parseInt(K(root, 'pwP').value, 10);
    if (A.length !== A[0].length) throw new Error('A doit être une matrice carrée.');
    if (!(p >= 1 && p <= 30)) throw new Error('p doit être un entier entre 1 et 30.');
    let h = '<p>' + M_('A = ' + matSrc(A)) + '</p>', P = A, nil = 0;
    for (let k = 2; k <= Math.min(p, 6); k++) {
      P = mmul(P, A);
      h += MB('A^{' + k + '} = ' + matSrc(P));
      if (isNul(P)) { nil = k; h += '<p class="gok">A<sup>' + k + '</sup> = 0 : la matrice A est <b>nilpotente</b> d’indice ' + k + ' (si A<sup>' + (k - 1) + '</sup> ≠ 0). Toutes les puissances suivantes sont nulles.</p>'; break; }
    }
    if (p > 6 && !nil) h += '<h4>' + M_('A^{' + p + '}') + '</h4>' + MB('A^{' + p + '} = ' + matSrc(puissance(A, p)));
    else if (p > 6 && nil) h += '<p>' + M_('A^{' + p + '} = 0') + '.</p>';
    $('.out', root).innerHTML = h;
  });
}

function toolInv(root) {
  root.innerHTML = '<div class="tool"><p class="muted">Inverse par la méthode de Gauss-Jordan sur <b>(A | I)</b>, étape par étape. Facultatif : un second membre B pour résoudre <b>AX = B</b> avec <b>X = A<sup>-1</sup>B</b>.</p>' +
    '<div class="fields">' + ta('ivA', 'Matrice carrée A', '1 1 1 ; 2 3 2 ; 1 2 2', 3) + ta('ivB', 'Second membre B (colonne, facultatif)', '', 3) + '</div><div class="out"></div></div>';
  wire(root, ['ivA', 'ivB'], () => {
    const A = parseMat(K(root, 'ivA').value, 'A'); const txtB = K(root, 'ivB').value.trim();
    const n = A.length;
    let h = '<p>' + M_('A = ' + matSrc(A)) + '</p>';
    if (n === 2 && A[0].length === 2) {
      const dl = sub(mul(A[0][0], A[1][1]), mul(A[0][1], A[1][0]));
      h += '<p class="muted">Formule 2 × 2 : ' + M_('ad - bc = ' + src(A[0][0]) + ' × ' + (isZ(A[1][1]) || A[1][1].n < 0n ? '(' + src(A[1][1]) + ')' : src(A[1][1])) + ' - (' + src(A[0][1]) + ')(' + src(A[1][0]) + ') = ' + src(dl)) + (isZ(dl) ? ' = 0 : <b>non inversible</b>.' : ' ≠ 0 : inversible.') + '</p>';
    }
    const r = inverseJordan(A);
    r.steps.forEach((s, i) => { if (i) h += etape('Étape ' + i, s, MB(matSrc(s.M, n))); });
    if (!r.inversible) {
      h += '<p class="err"><b>Non inversible</b> : à la colonne ' + (r.colonne + 1) + ' il n’y a plus de pivot (ligne de zéros dans le bloc de gauche).</p>';
    } else {
      h += '<p class="gok">Le bloc de gauche est I : le bloc de droite est l’inverse.</p>' + MB('A^{-1} = ' + matSrc(r.inv)) +
        '<p class="muted">Contrôle : A × A<sup>-1</sup> ' + (r.verif ? '= I ✓' : '≠ I ✗') + '.</p>';
      if (txtB) {
        const B = parseMat(txtB, 'B');
        if (B.length !== n) throw new Error('B doit avoir autant de lignes que A.');
        h += '<h4>Résolution de AX = B</h4>' + MB('X = A^{-1}B = ' + matSrc(r.inv) + matSrc(B) + ' = ' + matSrc(mmul(r.inv, B)));
      }
    }
    $('.out', root).innerHTML = h;
  });
}

function toolBinom(root) {
  root.innerHTML = '<div class="tool"><p class="muted">Factorielle, coefficient binomial, triangle de Pascal et développement de <b>(a + b)<sup>n</sup></b>.</p>' +
    '<div class="fields">' + fld('bnN', 'n (0 à 20)', '5') + fld('bnK', 'k (0 à n)', '2') + '</div><div class="out"></div></div>';
  wire(root, ['bnN', 'bnK'], () => {
    const n = parseInt(K(root, 'bnN').value, 10), k = parseInt(K(root, 'bnK').value, 10);
    if (!(n >= 0 && n <= 20)) throw new Error('n doit être un entier entre 0 et 20.');
    if (!(k >= 0 && k <= n)) throw new Error('k doit être un entier entre 0 et n.');
    let h = '<p>' + M_(n + '! = ' + (n > 1 ? Array.from({ length: n }, (_, i) => n - i).join(' × ') + ' = ' : '') + fact(n)) + '</p>';
    h += MB('binom{' + n + '}{' + k + '} = frac{' + n + '!}{' + k + '! × ' + (n - k) + '!} = ' + binom(n, k));
    h += '<p>Symétrie : ' + M_('binom{' + n + '}{' + k + '} = binom{' + n + '}{' + (n - k) + '} = ' + binom(n, n - k)) + '.</p>';
    h += '<h4>Triangle de Pascal</h4><div class="scroll"><table class="tt plain"><tbody>';
    for (let i = 0; i <= Math.min(n, 12); i++) h += '<tr><th>n = ' + i + '</th>' + Array.from({ length: i + 1 }, (_, j) => '<td' + (i === n && j === k ? ' style="background:var(--surface-3);font-weight:700"' : '') + '>' + binom(i, j) + '</td>').join('') + '</tr>';
    h += '</tbody></table></div>';
    const ter = (j, sg) => { const c = binom(n, j); const pa = n - j, pb = j; return (j ? (sg && j % 2 ? ' - ' : ' + ') : '') + (c === 1n ? '' : c) + (pa ? 'a' + (pa > 1 ? '^{' + pa + '}' : '') : '') + (pb ? 'b' + (pb > 1 ? '^{' + pb + '}' : '') : '') + (c === 1n && !pa && !pb ? '1' : ''); };
    h += '<h4>Développements</h4>' + MB('(a + b)^{' + n + '} = ' + Array.from({ length: n + 1 }, (_, j) => ter(j, false)).join('')) + MB('(a - b)^{' + n + '} = ' + Array.from({ length: n + 1 }, (_, j) => ter(j, true)).join(''));
    $('.out', root).innerHTML = h;
  });
}



function toolDet(root) {
  root.innerHTML = '<div class="tool"><p class="muted">Déterminant exact d’une matrice <b>carrée 2 × 2, 3 × 3 ou 4 × 4</b> (lignes séparées par « ; », fractions <code>1/2</code> acceptées) : développement par <b>cofacteurs le long de la première ligne</b>, terme à terme, et règle de <b>Sarrus</b> en 3 × 3.</p>' +
    '<div class="fields">' + ta('dtA', 'Matrice carrée A', '1 2 3 ; 0 1 4 ; 5 6 0', 4) + '</div><div class="out"></div></div>';
  wire(root, ['dtA'], () => {
    const A = parseMat(K(root, 'dtA').value, 'A'), n = A.length;
    if (A[0].length !== n) throw new Error('A doit être carrée pour avoir un déterminant (ici ' + n + ' × ' + A[0].length + ').');
    if (n < 2 || n > 4) throw new Error('Cet outil traite les matrices 2 × 2, 3 × 3 et 4 × 4.');
    const termes = cofacteursLigne1(A), d = determinant(A);
    let h = '<p>' + M_('A = ' + matSrc(A)) + '</p>';
    h += '<h4>Développement le long de la première ligne</h4><ul>';
    termes.forEach(t => {
      h += '<li>' + M_('a_{1' + (t.j + 1) + '} = ' + src(t.a)) + ' ; cofacteur ' + M_('C_{1' + (t.j + 1) + '} = ' + (t.signe < 0 ? '-' : '+') + 'det(' + matSrc(t.mineur) + ') = ' + src(t.cofacteur)) +
        ' ; contribution ' + M_(src(t.a) + ' × (' + src(t.cofacteur) + ') = ' + src(t.contribution)) + '</li>';
    });
    h += '</ul>' + MB('det(A) = ' + termes.map(t => '(' + src(t.contribution) + ')').join(' + ') + ' = ' + src(d));
    if (n === 3) {
      const s = sarrus(A);
      h += '<h4>Vérification par la règle de Sarrus</h4><p>Diagonales descendantes : ' + s.descendantes.map(x => M_(src(x))).join(' + ') + ' = ' + M_(src(s.sommeDesc)) +
        ' ; diagonales montantes : ' + s.montantes.map(x => M_(src(x))).join(' + ') + ' = ' + M_(src(s.sommeMont)) + '.</p>' +
        MB('det(A) = ' + src(s.sommeDesc) + ' - (' + src(s.sommeMont) + ') = ' + src(s.valeur));
    }
    if (n === 2) h += '<p class="muted">Interprétation : l’aire du parallélogramme engendré par les colonnes vaut ' + M_('|det(A)| = ' + src(absF(d))) + (isZ(d) ? ' (colonnes colinéaires).' : ', avec une orientation ' + (d.n > 0n ? 'directe' : 'indirecte') + '.') + '</p>';
    h += isZ(d)
      ? '<p class="err"><b>det(A) = 0 : A n’est pas inversible</b> (pas d’inverse, pas de règle de Cramer : retour au pivot de Gauss).</p>'
      : '<p class="gok"><b>det(A) = ' + esc(txt(d)) + ' ≠ 0 : A est inversible.</b> On a aussi ' + M_('det(A^{-1}) = frac{1}{' + src(d) + '} = ' + src(div(UN, d))) + '.</p>';
    $('.out', root).innerHTML = h;
  });
}

function toolHill(root) {
  root.innerHTML = '<div class="tool"><p class="muted">Chiffrement de <b>Hill 2 × 2 modulo 26</b> (A = 0, …, Z = 25 ; blocs en colonnes). Le texte est nettoyé (majuscules, sans accents ni espaces) et complété par un <b>X</b> si besoin. La clé n’est acceptée que si <b>PGCD(det(K), 26) = 1</b>.</p>' +
    '<div class="fields">' + ta('hlK', 'Clé K (2 × 2, entiers)', '3 3 ; 2 5', 2) + fld('hlT', 'Texte (clair ou cryptogramme)', 'BONJOUR') + '</div><div class="out"></div></div>';
  wire(root, ['hlK', 'hlT'], () => {
    const brut = parseMat(K(root, 'hlK').value, 'K');
    if (brut.length !== 2 || brut[0].length !== 2 || brut.some(r => r.some(x => !isInt(x))))
      throw new Error('La clé K doit être une matrice 2 × 2 à coefficients entiers.');
    const Kmat = brut.map(r => r.map(x => Number(x.n)));
    const texte = K(root, 'hlT').value;
    let info;
    try { info = cleHillInverse(Kmat); } catch (e) {
      $('.out', root).innerHTML = '<p>' + M_('K = ' + matSrc(brut)) + '</p><p class="err"><b>' + esc(e.message) + '</b></p>';
      return;
    }
    const chiff = hillChiffrer(texte, Kmat), dechiff = hillDechiffrer(texte, Kmat);
    const matEnt = M => matSrc(M.map(r => r.map(x => Fr(x))));
    const blocLigne = (b, cle) => '<li><code>' + esc(b.entree) + '</code> = ' + M_(matSrc(b.nombres.map(x => [Fr(x)]))) + ' ; ' +
      M_(matEnt(cle) + matSrc(b.nombres.map(x => [Fr(x)])) + ' = ' + matSrc(b.produit.map(x => [Fr(x)])) + ' ≡ ' + matSrc(b.reste.map(x => [Fr(x)])) + ' mod 26') +
      ' → <code>' + esc(b.sortie) + '</code></li>';
    let h = '<p>' + M_('K = ' + matEnt(info.cle)) + ' ; ' + M_('det(K) = ' + info.det + ' ≡ ' + info.detMod + ' mod 26') +
      ' ; PGCD(' + info.det + ', 26) = ' + info.pgcd + ' : <b>clé valide</b>. Inverse de ' + info.detMod + ' modulo 26 : ' + info.detMod + ' × ' + info.invDet + ' ≡ 1, donc ' +
      M_('K^{-1} = ' + info.invDet + ' × ' + matEnt([[info.cle[1][1], -info.cle[0][1]], [-info.cle[1][0], info.cle[0][0]]]) + ' ≡ ' + matEnt(info.inverse) + ' mod 26') + '.</p>';
    h += '<h4>Chiffrement du texte saisi</h4><p>Texte nettoyé' + (chiff.bourrage ? ' (avec X de bourrage)' : '') + ' : <code>' + esc(chiff.clair) + '</code></p><ul>' +
      chiff.blocs.map(b => blocLigne(b, info.cle)).join('') + '</ul>' +
      '<p class="gok">Cryptogramme : <code>' + esc(chiff.chiffre) + '</code></p>';
    h += '<h4>Déchiffrement du texte saisi (interprété comme un cryptogramme)</h4><p>Cryptogramme nettoyé' + (dechiff.bourrage ? ' (longueur impaire : X ajouté, le cryptogramme semble incomplet)' : '') + ' : <code>' + esc(dechiff.chiffre) + '</code></p><ul>' +
      dechiff.blocs.map(b => blocLigne(b, info.inverse)).join('') + '</ul>' +
      '<p class="gok">Texte clair : <code>' + esc(dechiff.clair) + '</code>' + (dechiff.clair.endsWith('X') ? ' (le X final est peut-être le bourrage)' : '') + '</p>';
    $('.out', root).innerHTML = h;
  });
}

function toolNumpy(root) {
  root.innerHTML = '<div class="tool"><p class="muted">Simulateur <b>NumPy</b> en calcul <b>exact</b> : produit <code>A @ B</code> coefficient par coefficient, inverse par <b>Gauss-Jordan</b> comme <code>np.linalg.inv(A)</code> (qui, lui, donne des flottants approchés), avec le code Python équivalent.</p>' +
    '<div class="fields">' + ta('npA', 'Matrice A', '1 2 ; 3 4', 3) + ta('npB', 'Matrice B', '2 0 ; 1 3', 3) + '</div><div class="out"></div></div>';
  wire(root, ['npA', 'npB'], () => {
    const A = parseMat(K(root, 'npA').value, 'A'), B = parseMat(K(root, 'npB').value, 'B');
    const py = M => '[[' + M.map(r => r.map(txt).join(', ')).join('], [') + ']]';
    const approx = M => '[[' + M.map(r => r.map(x => { const v = Number(x.n) / Number(x.d); return (Math.round(v * 1e6) / 1e6).toString(); }).join(' ')).join('] [') + ']]';
    let h = '<p>' + M_('A = ' + matSrc(A)) + ' (' + A.length + ' × ' + A[0].length + ') ; ' + M_('B = ' + matSrc(B)) + ' (' + B.length + ' × ' + B[0].length + ').</p>';
    let code = 'import numpy as np\n\nA = np.array(' + py(A) + ', dtype=float)\nB = np.array(' + py(B) + ', dtype=float)\n';
    h += '<h4>Produit A @ B</h4>';
    if (A[0].length === B.length) {
      const P = mmul(A, B);
      h += MB('A @ B = ' + matSrc(P)) + '<details><summary>Détail des coefficients (ligne i × colonne j)</summary><ul>' +
        P.map((r, i) => r.map((v, j) => '<li>' + M_('c_{' + (i + 1) + (j + 1) + '} = ' + A[i].map((x, k) => (k ? '+' : '') + '(' + src(x) + ')(' + src(B[k][j]) + ')').join('') + ' = ' + src(v)) + '</li>').join('')).join('') + '</ul></details>';
      code += 'print(A @ B)   # ' + approx(P) + '\n';
    } else {
      h += '<p class="err">Produit impossible : A a ' + A[0].length + ' colonnes mais B a ' + B.length + ' lignes. NumPy lèverait une <code>ValueError</code> (formats incompatibles pour <code>@</code>).</p>';
      code += 'print(A @ B)   # ValueError : formats incompatibles\n';
    }
    h += '<h4>Inverse de A (Gauss-Jordan exact, comme np.linalg.inv)</h4>';
    if (A.length !== A[0].length) {
      h += '<p class="err">A n’est pas carrée : pas d’inverse. <code>np.linalg.inv(A)</code> lèverait une <code>LinAlgError</code>.</p>';
      code += 'print(np.linalg.inv(A))   # LinAlgError : matrice non carrée\n';
    } else {
      const r = inverseJordan(A), n = A.length;
      r.steps.forEach((s, i) => { if (i) h += etape('Étape ' + i, s, MB(matSrc(s.M, n))); });
      if (!r.inversible) {
        h += '<p class="err"><b>A n’est pas inversible</b> (déterminant nul) : <code>np.linalg.inv(A)</code> lèverait une <code>LinAlgError: Singular matrix</code>.</p>';
        code += 'print(np.linalg.inv(A))   # LinAlgError: Singular matrix\n';
      } else {
        h += '<p class="gok">Inverse exact :</p>' + MB('A^{-1} = ' + matSrc(r.inv)) +
          '<p class="muted">NumPy afficherait les mêmes valeurs en flottants approchés : <code>' + esc(approx(r.inv)) + '</code>. Contrôle : A × A<sup>-1</sup> ' + (r.verif ? '= I ✓' : '≠ I ✗') + '.</p>';
        code += 'print(np.linalg.inv(A))   # ' + approx(r.inv) + '\n';
      }
    }
    h += '<h4>Code Python équivalent</h4><pre class="f">' + esc(code) + '</pre>';
    $('.out', root).innerHTML = h;
  });
}

/* ---- démos graphiques : deux droites du plan ---- */
function dessinDroites(L, pt) {
  const W = 320, S = 15, o = W / 2, X = x => o + x * S, Y = y => o - y * S;
  let svg = '<svg viewBox="0 0 ' + W + ' ' + W + '" style="max-width:340px;width:100%;background:var(--surface);border:1px solid var(--line);border-radius:10px" role="img" aria-label="Deux droites du plan et leur intersection">';
  for (let k = -10; k <= 10; k++) svg += '<line x1="' + X(k) + '" y1="0" x2="' + X(k) + '" y2="' + W + '" stroke="var(--line)" stroke-width="' + (k ? .5 : 1.6) + '"/><line x1="0" y1="' + Y(k) + '" x2="' + W + '" y2="' + Y(k) + '" stroke="var(--line)" stroke-width="' + (k ? .5 : 1.6) + '"/>';
  const col = ['#d1432f', '#1f6fe0'];
  L.forEach((l, i) => {
    const [a, b, e] = l;
    if (a === 0 && b === 0) return;
    let p1, p2;
    if (b !== 0) { p1 = [-12, (e - a * -12) / b]; p2 = [12, (e - a * 12) / b]; } else { p1 = [e / a, -12]; p2 = [e / a, 12]; }
    svg += '<line x1="' + X(p1[0]) + '" y1="' + Y(p1[1]) + '" x2="' + X(p2[0]) + '" y2="' + Y(p2[1]) + '" stroke="' + col[i] + '" stroke-width="2.6" stroke-linecap="round" opacity="' + (i ? .85 : 1) + '"/>';
  });
  if (pt) svg += '<circle cx="' + X(pt[0]) + '" cy="' + Y(pt[1]) + '" r="5.5" fill="#111" stroke="#fff" stroke-width="2"/>';
  return svg + '</svg>';
}
function toolDroites(root) {
  root.innerHTML = '<div class="tool"><div class="fields">' + fld('drA', 'a', '1') + fld('drB', 'b', '-2') + fld('drE', 'e', '3') + '<span class="muted" style="align-self:center">droite D₁ : <b style="color:#d1432f">ax + by = e</b></span></div>' +
    '<div class="fields">' + fld('drC', 'c', '2') + fld('drD', 'd', '-1') + fld('drF', 'f', '3') + '<span class="muted" style="align-self:center">droite D₂ : <b style="color:#1f6fe0">cx + dy = f</b></span></div><div class="out"></div></div>';
  wire(root, ['drA', 'drB', 'drE', 'drC', 'drD', 'drF'], () => {
    const g = k => parseNum(K(root, k).value);
    const a = g('drA'), b = g('drB'), e = g('drE'), c = g('drC'), d = g('drD'), f = g('drF');
    if ((isZ(a) && isZ(b)) || (isZ(c) && isZ(d))) throw new Error('Pour une droite, (a, b) et (c, d) ne doivent pas être nuls tous les deux.');
    const dt = sub(mul(a, d), mul(b, c)), n = x => Number(x.n) / Number(x.d);
    let msg, pt = null;
    if (!isZ(dt)) {
      const x = div(sub(mul(e, d), mul(b, f)), dt), y = div(sub(mul(a, f), mul(e, c)), dt); pt = [n(x), n(y)];
      msg = '<b>Sécantes</b> : ' + M_('ad - bc = ' + src(dt) + ' ≠ 0') + '. Une solution unique : ' + M_('S = \\{(' + src(x) + ', ' + src(y) + ')\\}') + '.';
    } else {
      const prop = isZ(sub(mul(a, f), mul(c, e))) && isZ(sub(mul(b, f), mul(d, e)));
      msg = prop ? '<b>Confondues</b> : ' + M_('ad - bc = 0') + ' et seconds membres proportionnels. Une infinité de solutions (toute la droite).' : '<b>Strictement parallèles</b> : ' + M_('ad - bc = 0') + ' mais seconds membres non proportionnels. ' + M_('S = ∅') + '.';
    }
    $('.out', root).innerHTML = dessinDroites([[n(a), n(b), n(e)], [n(c), n(d), n(f)]], pt) + '<p>' + msg + '</p>';
  });
}
function toolParam(root) {
  root.innerHTML = '<div class="tool"><p class="muted">Système : <b>x + m·y = −3</b> et <b>m·x + 4y = 6</b>.</p><div class="fields"><label class="field"><span>m = <b class="mv">0</b></span><input type="range" min="-4" max="4" step="0.5" value="0" data-k="prM" style="width:min(100%,320px)"></label></div><div class="out"></div></div>';
  wire(root, ['prM'], () => {
    const m = parseFloat(K(root, 'prM').value); $('.mv', root).textContent = String(m).replace('-', '−');
    const dt = 4 - m * m; let msg, pt = null;
    if (Math.abs(dt) > 1e-9) { pt = [6 / (m - 2), -3 / (m - 2)]; msg = '<b>Sécantes</b> en un point : ' + M_('(frac{6}{m - 2}, frac{-3}{m - 2})') + ' ≈ (' + pt[0].toFixed(2).replace('-', '−') + ' ; ' + pt[1].toFixed(2).replace('-', '−') + ').'; }
    else if (m === 2) msg = '<b>m = 2</b> : <b>strictement parallèles</b>, ' + M_('0y = 12') + ', ' + M_('S = ∅') + '.';
    else msg = '<b>m = −2</b> : <b>confondues</b>, ' + M_('0y = 0') + ', une infinité de solutions ' + M_('x = 2y - 3') + '.';
    $('.out', root).innerHTML = dessinDroites([[1, m, -3], [m, 4, 6]], pt) + '<p>' + msg + '</p>';
  });
}

[
  { id: 'gauss', name: 'Pivot de Gauss', fn: toolGauss, desc: 'Résous un système linéaire : opérations sur les lignes, forme échelonnée, solutions ou contradiction.' },
  { id: 'prod', name: 'Produit de matrices', fn: toolProd, desc: 'Vérifie les formats puis calcule AB et BA, coefficient par coefficient.' },
  { id: 'puiss', name: 'Puissances', fn: toolPow, desc: 'A², A³… A^p, repérage d’une matrice nilpotente.' },
  { id: 'inv', name: 'Inverse (Gauss-Jordan)', fn: toolInv, desc: 'Inverse d’une matrice par (A | I), et résolution de AX = B.' },
  { id: 'droites', name: 'Deux droites', fn: toolDroites, desc: 'Deux droites ax + by = e et cx + dy = f.' },
  { id: 'param', name: 'Système avec paramètre', fn: toolParam, desc: 'Fais varier m.' },
  { id: 'binom', name: 'Factorielles et binôme', fn: toolBinom, desc: 'n!, coefficients binomiaux, triangle de Pascal, développement de (a + b)^n.' },
  { id: 'det', name: 'Déterminant et cofacteurs', fn: toolDet, desc: 'Déterminant exact 2 × 2, 3 × 3 ou 4 × 4 : développement par cofacteurs terme à terme, Sarrus en 3 × 3, inversibilité.' },
  { id: 'hill', name: 'Chiffrement de Hill', fn: toolHill, desc: 'Chiffrement et déchiffrement de Hill 2 × 2 modulo 26, bloc par bloc ; clé refusée si PGCD(det(K), 26) ≠ 1.' },
  { id: 'numpy', name: 'Simulateur NumPy', fn: toolNumpy, desc: 'Produit A @ B coefficient par coefficient et inverse exact par Gauss-Jordan, avec le code Python équivalent.' }
].forEach(t => TOOLS.push(t));
})();
