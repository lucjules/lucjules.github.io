/* Moteur SQL partagé par les pages de la matière Bases de données (sql/*.html).
   Mini-moteur (sous-ensemble de T-SQL) qui exécute des instructions sur des tables en mémoire.
   Une base est { tables: [{ name, cols, rows, ...contraintes optionnelles }] }.

   SQLE.run(base, requête)  -> { cols, rows, ordered }        (SELECT uniquement)
   SQLE.exec(base, instruction) :
     - SELECT            -> { type: 'select', cols, rows, ordered }
     - INSERT/UPDATE/DELETE -> { type: 'insert'|'update'|'delete', affected }
       La base passée est modifiée en place, mais seulement si l'instruction réussit
       entièrement : en cas d'erreur (SqlError, message en français), elle est inchangée
       (atomicité). Pour travailler sur une copie, voir SQLE.clone(base).
   SQLE.clone(base) -> copie profonde indépendante de la base.
   SQLE.compare(résultat, attendu, ordonné) -> [booléen, message].

   SELECT géré : [DISTINCT] [TOP n] ... FROM ... [INNER JOIN ... ON ...] [WHERE ...]
   [GROUP BY ...] [HAVING ...] [ORDER BY ...], agrégats COUNT/SUM/AVG/MIN/MAX,
   sous-requêtes : valeur scalaire (SELECT ...) dans SELECT/WHERE/HAVING/ORDER BY/SET,
   IN / NOT IN (SELECT ...), EXISTS / NOT EXISTS (SELECT ...), y compris corrélées
   (une colonne non trouvée dans la sous-requête est cherchée dans la requête externe ;
   à nom égal, la colonne interne masque la colonne externe, comme en SQL).
   Une sous-requête scalaire doit renvoyer au plus une ligne et une colonne (0 ligne = NULL).

   Mises à jour gérées :
     INSERT INTO t [(colonnes)] VALUES (...), (...)   (sans liste : toutes les colonnes,
                                                       sauf la colonne identité, comme SQL Server)
     UPDATE t [alias] SET colonne = expression, ... [WHERE condition]
     DELETE FROM t [alias] [WHERE condition]
   Les expressions de VALUES/SET/WHERE peuvent contenir une sous-requête scalaire
   (corrélée à la ligne en cours pour UPDATE/DELETE) ; elles sont évaluées sur l'état
   d'avant l'instruction, et les affectations SET lisent toutes l'ancienne ligne.

   Contraintes optionnelles déclarées dans la définition d'une table :
     pk: ['col', ...]                 clé primaire (unique et jamais NULL)
     unique: [['col', ...], ...]      unicité (un seul NULL accepté, comme SQL Server)
     notNull: ['col', ...]
     fk: [{ cols: [...], refTable: 'X', refCols: [...] }]
                                      clé étrangère : la valeur doit exister dans X,
                                      sauf si une colonne de la clé est NULL ;
                                      supprimer ou modifier une ligne encore référencée
                                      par une autre table est refusé
     identity: 'col'                  auto-incrément (max existant + 1) si la colonne est
                                      absente ou NULL à l'INSERT ; valeur explicite refusée
                                      et colonne non modifiable par UPDATE (défaut SQL Server)
     check: [{ nom: '...', expr: 'prix >= 0' }]
                                      condition vérifiée sur chaque ligne insérée/modifiée
                                      (NULL = inconnu = accepté, comme en SQL)
   Compatibilité avec les bases existantes : à défaut de pk, key: [...] vaut clé primaire ;
   à défaut de fk en tableau, fk: { colonne: 'Table' } vaut clé étrangère vers la clé
   primaire de la table visée. */
const SQLE = (() => {
  class F { constructor(v) { this.v = v; } }
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  class SqlError extends Error {}
  const KW = new Set(['select', 'distinct', 'top', 'from', 'where', 'order', 'by', 'asc', 'desc', 'inner', 'join', 'on', 'and', 'or', 'not', 'like', 'is', 'null', 'between', 'in', 'as', 'cross', 'left', 'right', 'group', 'having', 'insert', 'into', 'values', 'update', 'set', 'delete', 'exists']);

  function tokenize(src) {
    const t = []; let i = 0;
    while (i < src.length) {
      const ch = src[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (src.startsWith('--', i)) { while (i < src.length && src[i] !== '\n') i++; continue; }
      if (src.startsWith('/*', i)) { const e = src.indexOf('*/', i + 2); i = e < 0 ? src.length : e + 2; continue; }
      if (ch === "'") {
        let s = ''; i++;
        for (;;) {
          if (i >= src.length) throw new SqlError("Chaîne de caractères non terminée : il manque une apostrophe fermante (').");
          if (src[i] === "'") { if (src[i + 1] === "'") { s += "'"; i += 2; continue; } i++; break; }
          s += src[i++];
        }
        t.push({ k: 'str', v: s }); continue;
      }
      if (ch === '"' || ch === '[') {
        const close = ch === '[' ? ']' : '"'; const e = src.indexOf(close, i + 1);
        if (e < 0) throw new SqlError('Identifiant non terminé.');
        t.push({ k: 'id', v: src.slice(i + 1, e) }); i = e + 1; continue;
      }
      if (/[0-9]/.test(ch)) {
        const m = /^[0-9]+(\.[0-9]+)?/.exec(src.slice(i));
        t.push({ k: 'num', v: m[1] ? new F(parseFloat(m[0])) : parseInt(m[0], 10) }); i += m[0].length; continue;
      }
      if (/[A-Za-zÀ-ÿ_@#]/.test(ch)) {
        const m = /^[A-Za-zÀ-ÿ_@#][A-Za-zÀ-ÿ0-9_@#$]*/.exec(src.slice(i));
        const low = norm(m[0]);
        t.push(KW.has(low) ? { k: 'kw', v: low } : { k: 'id', v: m[0], bare: true }); i += m[0].length; continue;
      }
      const two = src.slice(i, i + 2);
      if (['<=', '>=', '<>', '!='].includes(two)) { t.push({ k: 'op', v: two === '!=' ? '<>' : two }); i += 2; continue; }
      if ('=<>+-*/%(),.;'.includes(ch)) { t.push({ k: 'op', v: ch }); i++; continue; }
      throw new SqlError(`Caractère inattendu : « ${ch} ».`);
    }
    return t;
  }

  /* ---------- analyse syntaxique ---------- */
  function analyseur(src) {
    const t = tokenize(src); let p = 0, dernierSelect = null;
    const peek = () => t[p], next = () => t[p++];
    const isKw = v => t[p] && t[p].k === 'kw' && t[p].v === v;
    const isOp = v => t[p] && t[p].k === 'op' && t[p].v === v;
    const eatKw = v => isKw(v) ? (p++, true) : false;
    const eatOp = v => isOp(v) ? (p++, true) : false;
    const where = () => { const x = t[p]; return x ? `près de « ${x.k === 'str' ? "'" + x.v + "'" : x.k === 'num' ? (x.v instanceof F ? x.v.v : x.v) : x.v} »` : 'à la fin de la requête'; };
    const need = (v, what) => { if (!eatKw(v)) throw new SqlError(`Syntaxe incorrecte ${where()} : ${what || 'il manque ' + v.toUpperCase()}.`); };
    const needId = what => { const n = next(); if (!n || n.k !== 'id') throw new SqlError(`${what} ${where()}.`); return n.v; };
    const fermeParen = () => { if (!eatOp(')')) throw new SqlError('Il manque une parenthèse fermante « ) ».'); };

    function primary() {
      const x = peek();
      if (!x) throw new SqlError('Syntaxe incorrecte : l\'expression est incomplète.');
      if (x.k === 'num') { p++; return { t: 'lit', v: x.v }; }
      if (x.k === 'str') { p++; return { t: 'lit', v: x.v }; }
      if (x.k === 'kw' && x.v === 'null') { p++; return { t: 'lit', v: null }; }
      if (x.k === 'kw' && x.v === 'exists') {
        p++;
        if (!eatOp('(') || !isKw('select')) throw new SqlError('EXISTS doit être suivi d\'une sous-requête entre parenthèses, par exemple EXISTS (SELECT * FROM Livre WHERE numAut = Auteur.numAut).');
        const q = parseSelect(); fermeParen();
        return { t: 'exists', q };
      }
      if (isOp('(')) {
        p++;
        if (isKw('select')) { const q = parseSelect(); fermeParen(); return { t: 'subq', q }; }
        const e = expr(); fermeParen(); return e;
      }
      if (isOp('-')) { p++; return { t: 'neg', e: primary() }; }
      if (isOp('+')) { p++; return primary(); }
      if (x.k === 'id') {
        p++;
        if (isOp('(')) {
          p++; const args = []; let distinct = false;
          if (eatKw('distinct')) distinct = true;
          if (isOp('*')) { p++; args.push({ t: 'star' }); }
          else if (!isOp(')')) { do { args.push(expr()); } while (eatOp(',')); }
          fermeParen();
          return { t: 'fn', n: norm(x.v), args, distinct };
        }
        if (isOp('.')) { p++; const y = next(); if (!y || y.k !== 'id') throw new SqlError('Nom de colonne attendu après le point.'); return { t: 'col', tbl: x.v, n: y.v }; }
        return { t: 'col', n: x.v };
      }
      throw new SqlError(`Syntaxe incorrecte ${where()}.`);
    }
    function mul() { let l = primary(); while (isOp('*') || isOp('/') || isOp('%')) { const o = next().v; l = { t: 'bin', o, l, r: primary() }; } return l; }
    function add() { let l = mul(); while (isOp('+') || isOp('-')) { const o = next().v; l = { t: 'bin', o, l, r: mul() }; } return l; }
    function cmp() {
      const l = add();
      if (t[p] && t[p].k === 'op' && ['=', '<>', '<', '>', '<=', '>='].includes(t[p].v)) { const o = next().v; return { t: 'cmp', o, l, r: add() }; }
      let neg = false; const save = p;
      if (isKw('not')) { p++; neg = true; }
      if (eatKw('like')) { return { t: 'like', neg, l, r: add() }; }
      if (eatKw('between')) { const a = add(); need('and', 'BETWEEN a AND b'); const b = add(); return { t: 'between', neg, l, a, b }; }
      if (eatKw('in')) {
        if (!eatOp('(')) throw new SqlError('IN doit être suivi d\'une liste ou d\'une sous-requête entre parenthèses.');
        if (isKw('select')) { const q = parseSelect(); fermeParen(); return { t: 'in', neg, l, sub: q }; }
        const list = []; do { list.push(add()); } while (eatOp(','));
        fermeParen();
        return { t: 'in', neg, l, list };
      }
      if (neg) p = save;
      if (eatKw('is')) { const n = eatKw('not'); need('null', 'IS [NOT] NULL'); return { t: 'isnull', neg: n, l }; }
      return l;
    }
    function not() { if (eatKw('not')) return { t: 'not', e: not() }; return cmp(); }
    function and() { let l = not(); while (eatKw('and')) l = { t: 'and', l, r: not() }; return l; }
    function expr() { let l = and(); while (eatKw('or')) l = { t: 'or', l, r: and() }; return l; }

    const tbl = () => {
      if (isOp('(')) throw new SqlError('Les sous-requêtes dans FROM ne sont pas gérées : une sous-requête se met dans SELECT, WHERE ou HAVING, par exemple WHERE prix = (SELECT MAX(prix) FROM Livre).');
      const n = needId('Nom de table attendu');
      let a = null;
      if (eatKw('as')) a = needId('Nom d\'alias attendu après AS');
      else if (t[p] && t[p].k === 'id') a = next().v;
      return { name: n, alias: a || n };
    };

    function parseSelect() {
      p++; /* SELECT */
      const q = { type: 'select', distinct: false, top: null, items: [], from: null, joins: [], where: null, group: [], having: null, order: [] };
      dernierSelect = q;
      if (eatKw('distinct')) q.distinct = true;
      if (eatKw('top')) { const n = next(); if (!n || n.k !== 'num') throw new SqlError('TOP doit être suivi d\'un nombre.'); q.top = n.v; }
      do {
        if (isOp('*')) { p++; q.items.push({ star: true }); continue; }
        if (t[p] && t[p].k === 'id' && t[p + 1] && t[p + 1].v === '.' && t[p + 2] && t[p + 2].v === '*') { q.items.push({ star: true, tbl: t[p].v }); p += 3; continue; }
        const e = expr(); let alias = null;
        if (eatKw('as')) { const a = next(); if (!a || (a.k !== 'id' && a.k !== 'str')) throw new SqlError('Nom attendu après AS.'); alias = a.v; }
        else if (t[p] && t[p].k === 'id') alias = next().v;
        q.items.push({ e, alias });
      } while (eatOp(','));
      if (eatKw('from')) {
        q.from = tbl();
        for (;;) {
          if (eatOp(',')) { q.joins.push({ ...tbl(), on: null }); continue; }
          if (isKw('inner') || isKw('join') || isKw('cross')) {
            const cross = isKw('cross'); if (!isKw('join')) p++; need('join', 'JOIN attendu');
            const tb = tbl(); let on = null;
            if (!cross) { need('on', 'une jointure INNER JOIN doit avoir une condition ON'); on = expr(); }
            q.joins.push({ ...tb, on }); continue;
          }
          break;
        }
      }
      if (eatKw('where')) q.where = expr();
      if (eatKw('group')) { need('by', 'GROUP doit être suivi de BY'); do { q.group.push(expr()); } while (eatOp(',')); }
      if (eatKw('having')) q.having = expr();
      if (eatKw('order')) { need('by', 'ORDER doit être suivi de BY'); do { const e = expr(); let d = false; if (eatKw('desc')) d = true; else eatKw('asc'); q.order.push({ e, d }); } while (eatOp(',')); }
      return q;
    }

    function parseInsert() {
      p++; /* INSERT */
      eatKw('into');
      const table = needId('Nom de table attendu après INSERT INTO');
      let cols = null;
      if (eatOp('(')) {
        cols = [];
        do { cols.push(needId('Nom de colonne attendu dans la liste des colonnes')); } while (eatOp(','));
        fermeParen();
      }
      if (!eatKw('values')) throw new SqlError(`Syntaxe incorrecte ${where()} : INSERT attend VALUES suivi des lignes à insérer, par exemple INSERT INTO Livre (titre, prix) VALUES ('Candide', 15).`);
      const values = [];
      do {
        if (!eatOp('(')) throw new SqlError(`Syntaxe incorrecte ${where()} : chaque ligne de VALUES est entre parenthèses, par exemple VALUES ('Candide', 15), ('Zadig', 12).`);
        const ligne = [];
        do { ligne.push(expr()); } while (eatOp(','));
        fermeParen();
        values.push(ligne);
      } while (eatOp(','));
      return { type: 'insert', table, cols, values };
    }

    function parseUpdate() {
      p++; /* UPDATE */
      const cible = tbl();
      if (!eatKw('set')) throw new SqlError(`Syntaxe incorrecte ${where()} : UPDATE attend SET colonne = valeur, par exemple UPDATE Livre SET prix = prix + 1 WHERE numLiv = 3.`);
      const sets = [];
      do {
        const premier = needId('Nom de colonne attendu dans SET');
        let colTbl = null, col = premier;
        if (eatOp('.')) { colTbl = premier; col = needId('Nom de colonne attendu après le point'); }
        if (!eatOp('=')) throw new SqlError(`Syntaxe incorrecte ${where()} : dans SET, on écrit colonne = valeur.`);
        sets.push({ tbl: colTbl, col, e: expr() });
      } while (eatOp(','));
      const whereE = eatKw('where') ? expr() : null;
      return { type: 'update', table: cible.name, alias: cible.alias, sets, where: whereE };
    }

    function parseDelete() {
      p++; /* DELETE */
      eatKw('from');
      const cible = tbl();
      const whereE = eatKw('where') ? expr() : null;
      return { type: 'delete', table: cible.name, alias: cible.alias, where: whereE };
    }

    function instruction() {
      if (isKw('select')) return parseSelect();
      if (isKw('insert')) return parseInsert();
      if (isKw('update')) return parseUpdate();
      if (isKw('delete')) return parseDelete();
      throw new SqlError(`Instruction non reconnue ${where()} : une instruction commence par SELECT, INSERT, UPDATE ou DELETE.`);
    }
    function fin() {
      const pointVirgule = eatOp(';');
      if (p < t.length) {
        if (pointVirgule) throw new SqlError('Une seule instruction à la fois : retire ce qui suit le point-virgule.');
        const h = (t[p].k === 'id' && dernierSelect && dernierSelect.items.length) ? ' Astuce : les attributs sont séparés par des virgules, et l\'ordre des clauses est SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.' : '';
        throw new SqlError(`Syntaxe incorrecte ${where()}.${h}`);
      }
    }
    return { instruction, expr, fin };
  }
  function parse(src) { const a = analyseur(src); const st = a.instruction(); a.fin(); return st; }
  function parseExpr(src) { const a = analyseur(src); const e = a.expr(); a.fin(); return e; }

  /* ---------- évaluation ---------- */
  const isF = x => x instanceof F, nv = x => isF(x) ? x.v : x;
  const isDateStr = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}/.test(s);
  function cmpVals(a, b) {
    if (typeof a === 'string' && typeof b === 'string') { const x = norm(a), y = norm(b); return x < y ? -1 : x > y ? 1 : 0; }
    if (typeof a === 'string' || typeof b === 'string') {
      const n = typeof a === 'string' ? a : b;
      if (!isNaN(parseFloat(n)) && isFinite(n)) { const x = parseFloat(nv(a)), y = parseFloat(nv(b)); return x < y ? -1 : x > y ? 1 : 0; }
      throw new SqlError(`Impossible de comparer du texte et un nombre (« ${n} »).`);
    }
    const x = nv(a), y = nv(b); return x < y ? -1 : x > y ? 1 : 0;
  }
  function like(s, pat) {
    const re = '^' + norm(pat).replace(/[.*+?^${}()|\\]/g, '\\$&').replace(/%/g, '[\\s\\S]*').replace(/_/g, '[\\s\\S]') + '$';
    return new RegExp(re).test(norm(s));
  }
  function arith(o, a, b) {
    if (a === null || b === null) return null;
    if (typeof a === 'string' || typeof b === 'string') {
      if (o === '+' && typeof a === 'string' && typeof b === 'string') return a + b;
      throw new SqlError('Opération arithmétique impossible sur du texte.');
    }
    const fl = isF(a) || isF(b), x = nv(a), y = nv(b);
    if ((o === '/' || o === '%') && y === 0) throw new SqlError('Division par zéro.');
    let r;
    if (o === '+') r = x + y; else if (o === '-') r = x - y; else if (o === '*') r = x * y;
    else if (o === '/') r = fl ? x / y : Math.trunc(x / y); else r = x % y;
    return fl ? new F(r) : r;
  }
  const dparts = s => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s); return m ? [+m[1], +m[2], +m[3]] : null; };
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  function callFn(n, a) {
    const need = k => { if (a.length !== k) throw new SqlError(`La fonction ${n.toUpperCase()} attend ${k} argument${k > 1 ? 's' : ''}.`); };
    if (n === 'getdate') { need(0); return today(); }
    if (n === 'datediff') {
      need(3); const part = norm(a[0] === null ? '' : String(a[0])); const x = dparts(a[1]), y = dparts(a[2]);
      if (!x || !y) return null;
      if (part === 'year' || part === 'yy' || part === 'yyyy') return y[0] - x[0];
      if (part === 'month' || part === 'mm') return (y[0] - x[0]) * 12 + y[1] - x[1];
      if (part === 'day' || part === 'dd') return Math.round((Date.UTC(...[y[0], y[1] - 1, y[2]]) - Date.UTC(x[0], x[1] - 1, x[2])) / 864e5);
      throw new SqlError('DATEDIFF : unité acceptée : year, month ou day.');
    }
    if (a.some(v => v === null)) return null;
    if (n === 'upper') { need(1); return String(a[0]).toUpperCase(); }
    if (n === 'lower') { need(1); return String(a[0]).toLowerCase(); }
    if (n === 'len') { need(1); return String(a[0]).length; }
    if (n === 'abs') { need(1); return isF(a[0]) ? new F(Math.abs(a[0].v)) : Math.abs(a[0]); }
    if (n === 'round') { const d = a.length > 1 ? nv(a[1]) : 0; const m = Math.pow(10, d); return new F(Math.round(nv(a[0]) * m) / m); }
    if (n === 'year' || n === 'month' || n === 'day') { need(1); const d = dparts(a[0]); return d ? d[n === 'year' ? 0 : n === 'month' ? 1 : 2] : null; }
    throw new SqlError(`Fonction inconnue : ${n.toUpperCase()}.`);
  }
  /* ---------- agrégation : COUNT, SUM, AVG, MIN, MAX ---------- */
  const AGG = new Set(['count', 'sum', 'avg', 'min', 'max']);
  /* plafonds de sécurité : une jointure sans condition sur de grosses tables ne doit pas geler la page */
  const MAX_LIGNES = 10000, MAX_COMBINAISONS = 1000000;
  const isAgg = e => e.t === 'fn' && AGG.has(e.n);
  /* parcourt une expression ; fn renvoie false pour ne pas descendre dans les enfants.
     Ne descend jamais dans une sous-requête : ses colonnes et agrégats sont les siens,
     validés séparément par preparer() sur la sous-requête elle-même. */
  function walk(e, fn) {
    if (!e || typeof e !== 'object' || fn(e) === false) return;
    for (const k of ['e', 'l', 'r', 'a', 'b']) if (e[k]) walk(e[k], fn);
    for (const k of ['args', 'list']) if (e[k]) e[k].forEach(x => walk(x, fn));
  }
  /* enfants directs d'une expression, sans descendre dans les sous-requêtes
     (l'unité de DATEDIFF(year, ...) n'est pas une colonne) */
  const enfants = e => e.t === 'fn' && e.n === 'datediff' ? e.args.slice(1)
    : ['e', 'l', 'r', 'a', 'b'].filter(k => e[k]).map(k => e[k]).concat(e.args || [], e.list || []);
  const containsAgg = e => { let oui = false; walk(e, x => { if (isAgg(x)) { oui = true; return false; } }); return oui; };
  /* forme canonique d'une expression, pour reconnaître « la même » dans GROUP BY et SELECT
     (casse et accents ignorés, comme partout dans le moteur) */
  function canon(e) {
    switch (e.t) {
      case 'lit': return ['lit', e.v === null ? null : typeof e.v === 'string' ? norm(e.v) : nv(e.v)];
      case 'col': return ['col', e.tbl ? norm(e.tbl) : '', norm(e.n)];
      case 'fn': return ['fn', e.n, e.distinct ? 1 : 0, e.args.map(canon)];
      case 'star': return ['star'];
      case 'subq': case 'exists': return [e.t, JSON.stringify(e.q, (k, v) => (k === '_plan' || k === '_cache' || k === '_cacheDb') ? undefined : v)];
      default: return [e.t, e.o || '', e.neg ? 1 : 0, ...['e', 'l', 'r', 'a', 'b'].filter(k => e[k]).map(k => canon(e[k])), ...(e.list ? [e.list.map(canon)] : []), ...(e.sub ? [JSON.stringify(e.sub, (k, v) => (k === '_plan' || k === '_cache' || k === '_cacheDb') ? undefined : v)] : [])];
    }
  }
  const memeExpr = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));
  function verifierAgg(e, clause) {
    walk(e, x => {
      if (x.t === 'fn' && x.distinct && !isAgg(x)) throw new SqlError(`DISTINCT n'est accepté que dans une fonction d'agrégation (COUNT(DISTINCT colonne), par exemple), pas dans ${x.n.toUpperCase()}.`);
      if (x.t === 'fn' && !isAgg(x) && x.args.some(a => a.t === 'star')) throw new SqlError(`${x.n.toUpperCase()}(*) n'existe pas : seul COUNT accepte * (COUNT(*) compte les lignes).`);
      if (!isAgg(x)) return;
      const nom = x.n.toUpperCase();
      if (clause === 'WHERE') throw new SqlError(`La fonction d'agrégation ${nom} n'est pas autorisée dans WHERE : WHERE filtre les lignes avant le regroupement, HAVING filtre les groupes après (par exemple HAVING COUNT(*) > 2). Pour comparer à un agrégat calculé sur toute la table, utilise une sous-requête : WHERE prix > (SELECT AVG(prix) FROM Livre).`);
      if (clause) throw new SqlError(`La fonction d'agrégation ${nom} n'est pas autorisée dans ${clause} : un agrégat se calcule dans SELECT ou HAVING, ou dans une sous-requête, par exemple (SELECT MAX(prix) FROM Livre).`);
      if (x.args.length !== 1) throw new SqlError(`${nom} attend exactement un argument${x.n === 'count' ? ' (ou * : COUNT(*))' : ''}.`);
      if (x.args[0].t === 'star' && x.n !== 'count') throw new SqlError(`${nom}(*) n'existe pas : seul COUNT accepte * (COUNT(*) compte les lignes).`);
      if (containsAgg(x.args[0])) throw new SqlError(`On ne peut pas imbriquer une fonction d'agrégation dans ${nom} : ${nom}(COUNT(...)) n'a pas de sens.`);
      return false;
    });
  }
  /* colonnes citées par une requête, sans descendre dans ses sous-requêtes */
  function colonnesCitees(q) {
    const cols = [];
    const visite = e => { if (e.t === 'col') cols.push(e); enfants(e).forEach(visite); };
    q.items.forEach(it => { if (!it.star) visite(it.e); });
    q.joins.forEach(j => { if (j.on) visite(j.on); });
    [q.where, q.having].forEach(e => { if (e) visite(e); });
    q.group.forEach(visite);
    q.order.forEach(o => visite(o.e));
    return cols;
  }
  /* En mode agrégé, toute colonne hors agrégat doit figurer dans le GROUP BY
     (sinon, quelle ligne du groupe fournirait sa valeur ?). Une sous-requête est
     acceptée telle quelle, sauf si elle est corrélée à une colonne externe non groupée. */
  function verifierGroupe(e, group, clause, srcs) {
    if (group.some(g => memeExpr(e, g))) return;
    if (isAgg(e) || e.t === 'lit') return;
    if (e.t === 'col') {
      /* même colonne écrite avec ou sans préfixe de table : comparer après résolution */
      if (srcs) {
        const h = resolveSoft(srcs, e);
        if (h.length === 1 && group.some(g => {
          if (g.t !== 'col') return false;
          const hg = resolveSoft(srcs, g);
          return hg.length === 1 && hg[0][0] === h[0][0] && hg[0][1] === h[0][1];
        })) return;
      }
      throw new SqlError(group.length
        ? `La colonne « ${e.n} » de ${clause} n'est ni dans le GROUP BY ni dans une fonction d'agrégation (COUNT, SUM, AVG, MIN, MAX) : ajoute-la au GROUP BY ou agrège-la.`
        : `La colonne « ${e.n} » de ${clause} est mélangée à une fonction d'agrégation sans GROUP BY : ajoute GROUP BY ${e.n}, ou retire la colonne.`);
    }
    if (e.t === 'subq' || e.t === 'exists' || (e.t === 'in' && e.sub)) {
      if (e.t === 'in') verifierGroupe(e.l, group, clause, srcs);
      const plan = e._plan;
      if (plan && srcs) colonnesCitees(plan.q)
        .filter(c => { const r = resoudrePortee(plan.srcs, [srcs], c); return r && r.niveau === 0; })
        .forEach(c => verifierGroupe(c, group, clause, srcs));
      return;
    }
    enfants(e).forEach(x => verifierGroupe(x, group, clause, srcs));
  }
  function aggVal(e, grp, ctx) {
    const nom = e.n.toUpperCase();
    if (!grp) throw new SqlError(`${nom} est une fonction d'agrégation : elle ne peut s'utiliser que dans SELECT, HAVING ou ORDER BY.`);
    if (e.args[0].t === 'star') return grp.length;
    let vals = grp.map(r => ev(e.args[0], r, ctx)).filter(v => v !== null);
    if (e.distinct) { const vus = new Set(); vals = vals.filter(v => { const k = JSON.stringify(typeof v === 'string' ? norm(v) : nv(v)); if (vus.has(k)) return false; vus.add(k); return true; }); }
    if (e.n === 'count') return vals.length;
    if (!vals.length) return null;
    if (e.n === 'min' || e.n === 'max') return vals.reduce((m, v) => (e.n === 'min' ? cmpVals(v, m) < 0 : cmpVals(v, m) > 0) ? v : m);
    if (vals.some(v => typeof v === 'string' || typeof nv(v) !== 'number')) throw new SqlError(`${nom} ne s'applique qu'à des nombres : la colonne contient du texte.`);
    const somme = vals.reduce((s, v) => s + nv(v), 0), flottant = vals.some(isF);
    if (e.n === 'avg') return new F(somme / vals.length);
    return flottant ? new F(somme) : somme;
  }
  /* exécute une sous-requête pour la ligne externe courante. Si l'exécution n'a lu
     aucune colonne externe (sous-requête non corrélée), le résultat est mis en cache
     sur le nœud : la base ne change pas pendant une instruction. */
  function executerSousRequete(node, row, ctx) {
    if (node._cache && node._cacheDb === ctx.db) return node._cache;
    const marque = { used: false };
    const chaine = [{ srcs: ctx.srcs, row, marque }, ...ctx.chaine];
    const res = executerPlan(ctx.db, node._plan, chaine);
    if (!marque.used) { node._cache = res; node._cacheDb = ctx.db; }
    return res;
  }
  /* logique à trois valeurs : true / false / null (inconnu) ; grp = lignes du groupe si agrégation */
  function ev(e, row, ctx, grp) {
    switch (e.t) {
      case 'lit': return e.v;
      case 'neg': { const v = ev(e.e, row, ctx, grp); return v === null ? null : isF(v) ? new F(-v.v) : -v; }
      case 'col': return ctx.lookup(row, e);
      case 'bin': return arith(e.o, ev(e.l, row, ctx, grp), ev(e.r, row, ctx, grp));
      case 'fn': return isAgg(e) ? aggVal(e, grp, ctx) : callFn(e.n, e.args.map((a, i) => (e.n === 'datediff' && i === 0 && a.t === 'col' && !a.tbl) ? a.n : ev(a, row, ctx, grp)));
      case 'subq': {
        const r = executerSousRequete(e, row, ctx);
        if (r.cols.length !== 1) throw new SqlError(`La sous-requête renvoie ${r.cols.length} colonnes : utilisée comme une valeur, elle doit renvoyer une seule colonne (par exemple (SELECT MAX(prix) FROM Livre)).`);
        if (r.rows.length > 1) throw new SqlError(`La sous-requête renvoie ${r.rows.length} lignes : utilisée comme une valeur, elle doit renvoyer une seule ligne. Ajoute une condition ou un agrégat (MAX, AVG, COUNT...), ou utilise IN (SELECT ...) pour tester l'appartenance à un ensemble.`);
        return r.rows.length ? r.rows[0][0] : null;
      }
      case 'exists': return executerSousRequete(e, row, ctx).rows.length > 0;
      case 'cmp': {
        const a = ev(e.l, row, ctx, grp), b = ev(e.r, row, ctx, grp); if (a === null || b === null) return null;
        const c = cmpVals(a, b);
        return { '=': c === 0, '<>': c !== 0, '<': c < 0, '>': c > 0, '<=': c <= 0, '>=': c >= 0 }[e.o];
      }
      case 'like': { const a = ev(e.l, row, ctx, grp), b = ev(e.r, row, ctx, grp); if (a === null || b === null) return null; const r = like(String(nv(a)), String(b)); return e.neg ? !r : r; }
      case 'between': { const a = ev(e.l, row, ctx, grp), lo = ev(e.a, row, ctx, grp), hi = ev(e.b, row, ctx, grp); if (a === null || lo === null || hi === null) return null; const r = cmpVals(a, lo) >= 0 && cmpVals(a, hi) <= 0; return e.neg ? !r : r; }
      case 'in': {
        const a = ev(e.l, row, ctx, grp); if (a === null) return null;
        let valeurs;
        if (e.sub) {
          const r = executerSousRequete(e, row, ctx);
          if (r.cols.length !== 1) throw new SqlError(`La sous-requête de IN renvoie ${r.cols.length} colonnes : elle doit renvoyer une seule colonne, celle des valeurs comparées.`);
          valeurs = r.rows.map(x => x[0]);
        } else valeurs = e.list.map(x => ev(x, row, ctx, grp));
        let unk = false, found = false;
        for (const v of valeurs) { if (v === null) unk = true; else if (cmpVals(a, v) === 0) { found = true; break; } }
        const r = found ? true : unk ? null : false;
        return r === null ? null : e.neg ? !r : r;
      }
      case 'isnull': { const a = ev(e.l, row, ctx, grp); const r = a === null; return e.neg ? !r : r; }
      case 'not': { const v = ev(e.e, row, ctx, grp); return v === null ? null : !v; }
      case 'and': { const a = ev(e.l, row, ctx, grp); if (a === false) return false; const b = ev(e.r, row, ctx, grp); if (b === false) return false; return a === null || b === null ? null : true; }
      case 'or': { const a = ev(e.l, row, ctx, grp); if (a === true) return true; const b = ev(e.r, row, ctx, grp); if (b === true) return true; return a === null || b === null ? null : false; }
    }
    throw new SqlError('Expression non gérée.');
  }
  const asBool = (v, what) => { if (v !== null && v !== true && v !== false) throw new SqlError(`Une condition ${what} doit être une expression booléenne (une comparaison, par exemple).`); return v === true; };

  /* ---------- résolution des colonnes, avec portée externe (corrélation) ----------
     sources : liste de { alias, table } ; une ligne est un tableau de tableaux de valeurs,
     un par source. La chaîne externe est la liste des niveaux englobants, du plus proche
     au plus lointain : { srcs, row, marque }. */
  const getTable = (db, n) => { const t = db.tables.find(x => norm(x.name) === norm(n)); if (!t) throw new SqlError(`Nom d'objet « ${n} » non valide : cette table n'existe pas dans la base.`); return t; };
  function resolveSoft(ss, e) {
    const hits = [];
    ss.forEach((s, si) => {
      if (e.tbl && norm(s.alias) !== norm(e.tbl) && norm(s.t.name) !== norm(e.tbl)) return;
      s.t.cols.forEach((c, ci) => { if (norm(c) === norm(e.n)) hits.push([si, ci]); });
    });
    return hits;
  }
  const erreurAmbigu = (ss, e, h) => new SqlError(`Nom de colonne « ${e.n} » ambigu : précise la table (par exemple ${ss[h[0][0]].alias}.${e.n}).`);
  /* Résolution avec portée : renvoie { niveau, ss, hits } (niveau -1 = requête elle-même,
     sinon indice dans la chaîne externe), ou null si la colonne est introuvable partout.
     Sans préfixe, la colonne interne masque l'externe. Avec préfixe, un alias exact
     (ou une table sans alias, dont l'alias vaut le nom) l'emporte sur une correspondance
     par simple nom de table : dans FROM Livre WHERE ... (SELECT ... FROM Livre l2
     WHERE l2.numAut = Livre.numAut), Livre désigne la requête externe, pas l2.
     À défaut de tout alias exact, la correspondance par nom de table reste acceptée
     (FROM Livre l, SELECT Livre.titre), comme avant les sous-requêtes. */
  function resoudrePortee(ss, chaineSrcs, e) {
    const exacts = s => resolveSoft(s, e).filter(([si]) => !e.tbl || norm(s[si].alias) === norm(e.tbl));
    if (!e.tbl) {
      const h = resolveSoft(ss, e);
      if (h.length) return { niveau: -1, ss, hits: h };
      for (let i = 0; i < chaineSrcs.length; i++) {
        const hi = resolveSoft(chaineSrcs[i], e);
        if (hi.length) return { niveau: i, ss: chaineSrcs[i], hits: hi };
      }
      return null;
    }
    let h = exacts(ss);
    if (h.length) return { niveau: -1, ss, hits: h };
    for (let i = 0; i < chaineSrcs.length; i++) {
      h = exacts(chaineSrcs[i]);
      if (h.length) return { niveau: i, ss: chaineSrcs[i], hits: h };
    }
    h = resolveSoft(ss, e);
    if (h.length) return { niveau: -1, ss, hits: h };
    for (let i = 0; i < chaineSrcs.length; i++) {
      h = resolveSoft(chaineSrcs[i], e);
      if (h.length) return { niveau: i, ss: chaineSrcs[i], hits: h };
    }
    return null;
  }
  function resolve(ss, e) {
    const hits = resolveSoft(ss, e);
    if (!hits.length) {
      if (e.tbl && !ss.some(s => norm(s.alias) === norm(e.tbl) || norm(s.t.name) === norm(e.tbl))) throw new SqlError(`Le préfixe « ${e.tbl} » ne correspond à aucune table de la clause FROM.`);
      throw new SqlError(`Nom de colonne « ${e.n} » non valide.${ss.length ? ' Colonnes disponibles : ' + ss.flatMap(s => s.t.cols).join(', ') + '.' : ''}`);
    }
    if (hits.length > 1) throw erreurAmbigu(ss, e, hits);
    return hits[0];
  }
  function mkctx(db, srcs, chaine) {
    return {
      db, srcs, chaine,
      lookup(row, e) {
        const r = resoudrePortee(this.srcs, this.chaine.map(n => n.srcs), e);
        if (!r) return resolve(this.srcs, e); /* lève l'erreur détaillée */
        if (r.hits.length > 1) throw erreurAmbigu(r.ss, e, r.hits);
        let ligne;
        if (r.niveau < 0) ligne = row[r.hits[0][0]];
        else {
          /* la valeur dépend des lignes externes jusqu'à ce niveau : pas de cache */
          for (let j = 0; j <= r.niveau; j++) if (this.chaine[j].marque) this.chaine[j].marque.used = true;
          ligne = this.chaine[r.niveau].row[r.hits[0][0]];
        }
        const v = ligne ? ligne[r.hits[0][1]] : null;
        return v === undefined ? null : v;
      }
    };
  }
  /* vérifie dès le départ que chaque colonne citée existe (même si la table est vide),
     dans la requête elle-même ou, pour une sous-requête corrélée, dans un niveau externe */
  function verifierColonnes(e, ss, chaineSrcs, aliasItems) {
    if (e.t === 'col') {
      if (aliasItems && !e.tbl && aliasItems.some(it => !it.star && it.alias && norm(it.alias) === norm(e.n))) return;
      const r = resoudrePortee(ss, chaineSrcs, e);
      if (r) {
        if (r.hits.length > 1) throw erreurAmbigu(r.ss, e, r.hits);
        return;
      }
      /* préfixe d'un niveau externe mais colonne absente : le dire, plutôt que
         de reprocher le préfixe à la sous-requête */
      if (e.tbl) {
        const externe = chaineSrcs.flat().find(s => norm(s.alias) === norm(e.tbl) || norm(s.t.name) === norm(e.tbl));
        if (externe) throw new SqlError(`Nom de colonne « ${e.n} » non valide dans la table ${externe.t.name}. Colonnes disponibles : ${externe.t.cols.join(', ')}.`);
      }
      resolve(ss, e); /* lève l'erreur détaillée */
      return;
    }
    enfants(e).forEach(x => verifierColonnes(x, ss, chaineSrcs, aliasItems));
  }
  /* prépare (valide) chaque sous-requête d'une expression, avec la chaîne externe donnée */
  function preparerSousRequetes(db, e, chaineSrcs) {
    if (!e) return;
    walk(e, x => {
      if (x.t === 'subq' || x.t === 'exists') x._plan = preparer(db, x.q, chaineSrcs);
      else if (x.t === 'in' && x.sub) x._plan = preparer(db, x.sub, chaineSrcs);
    });
  }
  /* valide une expression hors SELECT (VALUES, SET, WHERE d'UPDATE/DELETE, CHECK) */
  function preparerExpr(db, e, srcs, clauseAgg) {
    verifierAgg(e, clauseAgg);
    preparerSousRequetes(db, e, [srcs]);
    verifierColonnes(e, srcs, [], null);
  }

  /* valide une requête SELECT et renvoie son plan { q, srcs, agrege }.
     chaineSrcs : sources des niveaux externes, du plus proche au plus lointain. */
  function preparer(db, q, chaineSrcs) {
    if (chaineSrcs.length > 20) throw new SqlError('Sous-requêtes trop profondément imbriquées.');
    const srcs = q.from ? [{ alias: q.from.alias, t: getTable(db, q.from.name) }, ...q.joins.map(j => ({ alias: j.alias, t: getTable(db, j.name) }))] : [];
    /* ---- validations d'agrégation, avant toute exécution ---- */
    if (q.where) verifierAgg(q.where, 'WHERE');
    q.joins.forEach(j => { if (j.on) verifierAgg(j.on, 'la condition ON'); });
    q.group.forEach(g => verifierAgg(g, 'GROUP BY'));
    q.items.forEach(it => { if (!it.star) verifierAgg(it.e, null); });
    if (q.having) verifierAgg(q.having, null);
    q.order.forEach(o => verifierAgg(o.e, null));
    const agrege = q.group.length > 0 || !!q.having
      || q.items.some(it => !it.star && containsAgg(it.e)) || q.order.some(o => containsAgg(o.e));
    if (agrege && q.items.some(it => it.star)) throw new SqlError('SELECT * est incompatible avec GROUP BY ou une fonction d\'agrégation : cite les colonnes groupées et les agrégats un par un.');
    /* sous-requêtes : dans ON, seules les tables déjà jointes sont visibles de l'extérieur */
    q.joins.forEach((j, ji) => { if (j.on) preparerSousRequetes(db, j.on, [srcs.slice(0, ji + 2), ...chaineSrcs]); });
    [q.where, q.having].forEach(e => preparerSousRequetes(db, e, [srcs, ...chaineSrcs]));
    q.group.forEach(g => preparerSousRequetes(db, g, [srcs, ...chaineSrcs]));
    q.items.forEach(it => { if (!it.star) preparerSousRequetes(db, it.e, [srcs, ...chaineSrcs]); });
    q.order.forEach(o => preparerSousRequetes(db, o.e, [srcs, ...chaineSrcs]));
    if (agrege) {
      q.items.forEach(it => verifierGroupe(it.e, q.group, 'SELECT', srcs));
      if (q.having) verifierGroupe(q.having, q.group, 'HAVING', srcs);
      q.order.forEach(o => {
        if (o.e.t === 'col' && !o.e.tbl && q.items.some(it => !it.star && it.alias && norm(it.alias) === norm(o.e.n))) return;
        verifierGroupe(o.e, q.group, 'ORDER BY', srcs);
      });
    }
    q.joins.forEach((j, ji) => { if (j.on) verifierColonnes(j.on, srcs.slice(0, ji + 2), chaineSrcs, null); });
    if (q.where) verifierColonnes(q.where, srcs, chaineSrcs, null);
    q.group.forEach(g => verifierColonnes(g, srcs, chaineSrcs, null));
    if (q.having) verifierColonnes(q.having, srcs, chaineSrcs, null);
    q.items.forEach(it => {
      if (it.star) {
        if (it.tbl && !srcs.some(s => norm(s.alias) === norm(it.tbl) || norm(s.t.name) === norm(it.tbl)))
          throw new SqlError(`Le préfixe « ${it.tbl} » ne correspond à aucune table de la clause FROM.`);
      } else verifierColonnes(it.e, srcs, chaineSrcs, null);
    });
    q.order.forEach(o => verifierColonnes(o.e, srcs, chaineSrcs, q.items));
    return { q, srcs, agrege };
  }

  function executerPlan(db, plan, chaine) {
    const { q, srcs, agrege } = plan;
    /* ---- FROM et jointures, sous plafond ---- */
    let rows = [[]];
    if (q.from) {
      rows = srcs[0].t.rows.map(r => [r]);
      q.joins.forEach((j, ji) => {
        const tj = srcs[ji + 1].t, ctx0 = mkctx(db, srcs.slice(0, ji + 2), chaine), out = [];
        let combinaisons = 0;
        for (const r of rows) for (const rr of tj.rows) {
          if (++combinaisons > MAX_COMBINAISONS)
            throw new SqlError(`Requête trop volumineuse : la jointure examinerait plus de ${MAX_COMBINAISONS.toLocaleString('fr-FR')} combinaisons de lignes. Vérifie la condition ON de chaque jointure (il manque sans doute le lien entre les tables, par exemple ON a.id = b.a_id).`);
          const nr = [...r, rr];
          if (j.on && !asBool(ev(j.on, nr, ctx0), 'ON')) continue;
          if (out.length >= MAX_LIGNES)
            throw new SqlError(`Requête trop volumineuse : la jointure produirait plus de ${MAX_LIGNES.toLocaleString('fr-FR')} lignes intermédiaires. Vérifie la condition ON de chaque jointure (il manque sans doute le lien entre les tables, par exemple ON a.id = b.a_id).`);
          out.push(nr);
        }
        rows = out;
      });
    }
    const ctx = mkctx(db, srcs, chaine);
    if (q.where) rows = rows.filter(r => asBool(ev(q.where, r, ctx), 'WHERE'));
    /* regroupement : une unité par groupe (rep = ligne représentative, lignes = le groupe),
       ou une unité par ligne hors agrégation. Sans GROUP BY, un seul groupe, même vide :
       COUNT(*) vaut alors 0 et SUM/AVG/MIN/MAX valent NULL. */
    let unites;
    if (agrege) {
      const groupes = new Map();
      if (q.group.length) {
        for (const r of rows) {
          const cle = JSON.stringify(q.group.map(g => { const v = ev(g, r, ctx); return v === null ? null : typeof v === 'string' ? norm(v) : nv(v); }));
          if (!groupes.has(cle)) groupes.set(cle, { rep: r, lignes: [] });
          groupes.get(cle).lignes.push(r);
        }
      } else groupes.set('', { rep: rows[0] || srcs.map(() => []), lignes: rows });
      unites = [...groupes.values()];
      if (q.having) unites = unites.filter(u => asBool(ev(q.having, u.rep, ctx, u.lignes), 'HAVING'));
    } else unites = rows.map(r => ({ rep: r, lignes: null }));
    /* projection */
    const cols = [], projs = [];
    for (const it of q.items) {
      if (it.star) {
        if (!srcs.length) throw new SqlError('SELECT * n\'a pas de sens sans clause FROM.');
        srcs.forEach((s, si) => { if (it.tbl && norm(s.alias) !== norm(it.tbl) && norm(s.t.name) !== norm(it.tbl)) return; s.t.cols.forEach((c, ci) => { cols.push(c); projs.push(r => r[si][ci]); }); });
      } else {
        const nomAgg = isAgg(it.e) ? `${it.e.n.toUpperCase()}(${it.e.distinct ? 'DISTINCT ' : ''}${it.e.args[0].t === 'star' ? '*' : it.e.args[0].t === 'col' ? it.e.args[0].n : '…'})` : null;
        cols.push(it.alias || (it.e.t === 'col' ? it.e.n : nomAgg || '(Aucun nom de colonne)'));
        projs.push((r, grp) => ev(it.e, r, ctx, grp));
      }
    }
    let out = unites.map(u => ({ src: u.rep, grp: u.lignes, vals: projs.map(f => f(u.rep, u.lignes)) }));
    /* tri : alias de SELECT prioritaires, sinon colonnes des tables */
    if (q.order.length) {
      const keyOf = (o, rec) => {
        if (o.e.t === 'col' && !o.e.tbl) { const k = cols.findIndex(c => norm(c) === norm(o.e.n)); const isAlias = q.items.some(it => !it.star && it.alias && norm(it.alias) === norm(o.e.n)); if (isAlias) return rec.vals[k]; }
        if (o.e.t === 'lit' && typeof o.e.v === 'number') { if (o.e.v < 1 || o.e.v > cols.length) throw new SqlError('Position ORDER BY hors limites.'); return rec.vals[o.e.v - 1]; }
        return ev(o.e, rec.src, ctx, rec.grp);
      };
      const keyed = out.map((rec, i) => ({ rec, i, keys: q.order.map(o => keyOf(o, rec)) }));
      keyed.sort((a, b) => {
        for (let k = 0; k < q.order.length; k++) {
          const x = a.keys[k], y = b.keys[k]; let c;
          if (x === null && y === null) c = 0; else if (x === null) c = -1; else if (y === null) c = 1; else c = cmpVals(x, y);
          if (c) return q.order[k].d ? -c : c;
        }
        return a.i - b.i;
      });
      out = keyed.map(k => k.rec);
    }
    let res = out.map(r => r.vals);
    if (q.distinct) { const seen = new Set(); res = res.filter(r => { const k = JSON.stringify(r.map(v => v === null ? null : typeof v === 'string' ? norm(v) : nv(v))); if (seen.has(k)) return false; seen.add(k); return true; }); }
    if (q.top !== null) res = res.slice(0, q.top);
    return { cols, rows: res, ordered: q.order.length > 0 };
  }

  const fmt = v => v === null ? 'NULL' : isF(v) ? (Number.isInteger(v.v) ? v.v.toFixed(1) : String(+v.v.toFixed(6))) : String(v);
  /* valeur normalisée pour comparaison : texte sans accents ni casse, nombres arrondis
     à 10 chiffres significatifs pour absorber les erreurs de flottant (0,1 + 0,2) */
  const keyVal = v => v === null ? null : typeof v === 'string' ? norm(v) : typeof nv(v) === 'number' ? Number(nv(v).toPrecision(10)) : nv(v);
  const keyRow = r => JSON.stringify(r.map(keyVal));

  /* ---------- contraintes et mises à jour (INSERT / UPDATE / DELETE) ----------
     Principe d'atomicité : on calcule et on valide le nouvel état complet de la table
     visée, et on ne remplace t.rows qu'une fois toutes les vérifications passées.
     Toute SqlError laisse donc la base strictement inchangée. */
  const indiceCol = (t, nom) => t.cols.findIndex(c => norm(c) === norm(nom));
  function colContrainte(t, nom, quoi) {
    const i = indiceCol(t, nom);
    if (i < 0) throw new SqlError(`Définition de la table ${t.name} incohérente : ${quoi} cite la colonne « ${nom} », qui n'existe pas (${t.cols.join(', ')}).`);
    return i;
  }
  /* normalise les contraintes d'une table en indices de colonnes,
     avec compatibilité key / fk-objet des bases existantes */
  function contraintesDe(db, t) {
    const pkNoms = t.pk || t.key || [];
    const pk = pkNoms.map(n => colContrainte(t, n, 'la clé primaire'));
    const unique = (t.unique || []).map(cols => cols.map(n => colContrainte(t, n, 'une contrainte UNIQUE')));
    const notNull = (t.notNull || []).map(n => colContrainte(t, n, 'une contrainte NOT NULL'));
    const identity = t.identity ? colContrainte(t, t.identity, 'la colonne identité') : null;
    let fkBrutes = [];
    if (Array.isArray(t.fk)) fkBrutes = t.fk;
    else if (t.fk) fkBrutes = Object.entries(t.fk).map(([col, refTable]) => ({ cols: [col], refTable }));
    const fk = fkBrutes.map(f => {
      const ref = db.tables.find(x => norm(x.name) === norm(f.refTable));
      if (!ref) throw new SqlError(`Définition de la table ${t.name} incohérente : une clé étrangère vise la table « ${f.refTable} », qui n'existe pas dans la base.`);
      const refColsNoms = f.refCols || ref.pk || ref.key || [];
      if (refColsNoms.length !== f.cols.length)
        throw new SqlError(`Définition de la table ${t.name} incohérente : la clé étrangère (${f.cols.join(', ')}) vers ${ref.name} doit viser autant de colonnes qu'elle en contient.`);
      return {
        cols: f.cols.map(n => colContrainte(t, n, 'une clé étrangère')),
        ref,
        refCols: refColsNoms.map(n => colContrainte(ref, n, 'une clé étrangère'))
      };
    });
    const check = (t.check || []).map(c => ({ nom: c.nom || 'sans nom', expr: c.expr }));
    return { pk, unique, notNull, identity, fk, check };
  }
  const tupleDe = (row, indices) => indices.map(i => row[i]);
  const cleTuple = vals => JSON.stringify(vals.map(keyVal));
  const decrire = (t, indices, vals) => indices.map((ci, k) => `${t.cols[ci]} = ${fmt(vals[k])}`).join(', ');

  /* vérifie les lignes nouvelles/modifiées (aVerifier, références dans toutes)
     contre l'état prospectif complet de la table */
  function validerLignes(db, t, c, toutes, aVerifier) {
    for (const row of aVerifier) {
      for (const ci of c.pk)
        if (row[ci] === null) throw new SqlError(`Violation de la clé primaire de ${t.name} : la colonne « ${t.cols[ci]} » ne peut pas contenir NULL, une clé primaire identifie chaque ligne.`);
      for (const ci of c.notNull)
        if (row[ci] === null) throw new SqlError(`Violation de la contrainte NOT NULL : la colonne « ${t.cols[ci]} » de ${t.name} ne peut pas contenir NULL, il faut fournir une valeur.`);
    }
    const verifierUnicite = (indices, message) => {
      if (!indices.length) return;
      const comptes = new Map();
      for (const row of toutes) { const k = cleTuple(tupleDe(row, indices)); comptes.set(k, (comptes.get(k) || 0) + 1); }
      for (const row of aVerifier) {
        const vals = tupleDe(row, indices);
        if (comptes.get(cleTuple(vals)) > 1) throw new SqlError(message(vals));
      }
    };
    verifierUnicite(c.pk, vals => `Violation de la clé primaire de ${t.name} : une ligne avec ${decrire(t, c.pk, vals)} existe déjà, la clé primaire doit être unique.`);
    for (const indices of c.unique)
      verifierUnicite(indices, vals => `Violation de la contrainte d'unicité (UNIQUE) sur ${t.name} (${indices.map(i => t.cols[i]).join(', ')}) : une ligne avec ${decrire(t, indices, vals)} existe déjà.`);
    for (const f of c.fk) {
      const refRows = f.ref === t ? toutes : f.ref.rows;
      const existantes = new Set(refRows.map(r => cleTuple(tupleDe(r, f.refCols))));
      for (const row of aVerifier) {
        const vals = tupleDe(row, f.cols);
        if (vals.some(v => v === null)) continue; /* NULL : pas de référence, accepté si la colonne l'autorise */
        if (!existantes.has(cleTuple(vals)))
          throw new SqlError(`Violation de la clé étrangère de ${t.name} (${f.cols.map(i => t.cols[i]).join(', ')}) vers ${f.ref.name} (${f.refCols.map(i => f.ref.cols[i]).join(', ')}) : ${decrire(t, f.cols, vals)} ne correspond à aucune ligne de ${f.ref.name}. Ajoute d'abord la ligne correspondante dans ${f.ref.name}, ou mets NULL si la colonne l'autorise.`);
      }
    }
    if (c.check.length) {
      const srcs = [{ alias: t.name, t }];
      const ctx = mkctx(db, srcs, []);
      const checks = c.check.map(ch => {
        const e = parseExpr(ch.expr);
        preparerExpr(db, e, srcs, 'une contrainte CHECK');
        return { ...ch, e };
      });
      for (const row of aVerifier) for (const ch of checks) {
        const v = ev(ch.e, [row], ctx);
        if (v === false) throw new SqlError(`Violation de la contrainte CHECK « ${ch.nom} » sur ${t.name} : la condition ${ch.expr} n'est pas respectée par cette ligne.`);
        if (v !== null && v !== true) throw new SqlError(`Définition de la table ${t.name} incohérente : la contrainte CHECK « ${ch.nom} » (${ch.expr}) ne donne pas un booléen.`);
      }
    }
  }
  /* refuse de supprimer ou de modifier la clé d'une ligne encore référencée par
     une clé étrangère (y compris auto-référencée). paires : [{ avant, apres|null }] */
  function verifierReferences(db, t, nouvelles, paires, verbe) {
    for (const u of db.tables) {
      const cu = contraintesDe(db, u);
      for (const f of cu.fk) {
        if (f.ref !== t) continue;
        const uRows = u === t ? nouvelles : u.rows;
        const references = new Set(uRows.map(r => tupleDe(r, f.cols)).filter(vals => vals.every(v => v !== null)).map(cleTuple));
        for (const { avant, apres } of paires) {
          const vals = tupleDe(avant, f.refCols);
          if (vals.some(v => v === null)) continue;
          if (apres && cleTuple(tupleDe(apres, f.refCols)) === cleTuple(vals)) continue; /* clé inchangée */
          if (references.has(cleTuple(vals)))
            throw new SqlError(verbe === 'supprimer'
              ? `Impossible de supprimer la ligne de ${t.name} (${decrire(t, f.refCols, vals)}) : elle est encore référencée par la table ${u.name} via la clé étrangère (${f.cols.map(i => u.cols[i]).join(', ')}). Supprime d'abord les lignes correspondantes de ${u.name}.`
              : `Impossible de modifier la clé de la ligne de ${t.name} (${decrire(t, f.refCols, vals)}) : elle est encore référencée par la table ${u.name} via la clé étrangère (${f.cols.map(i => u.cols[i]).join(', ')}), qui pointerait dans le vide.`);
        }
      }
    }
  }

  function executerInsert(db, st) {
    const t = getTable(db, st.table), c = contraintesDe(db, t);
    /* colonnes visées, dans l'ordre des valeurs fournies */
    let cibles;
    if (st.cols) {
      cibles = st.cols.map(nom => {
        const i = indiceCol(t, nom);
        if (i < 0) throw new SqlError(`Colonne « ${nom} » inconnue dans la table ${t.name}. Colonnes de ${t.name} : ${t.cols.join(', ')}.`);
        return i;
      });
      const doublon = cibles.find((ci, k) => cibles.indexOf(ci) !== k);
      if (doublon !== undefined) throw new SqlError(`La colonne « ${t.cols[doublon]} » est citée deux fois dans la liste des colonnes de INSERT.`);
    }
    const sansIdentity = t.cols.map((_, i) => i).filter(i => i !== c.identity);
    for (const ligne of st.values) {
      const attendu = st.cols ? st.cols.length : null;
      if (attendu !== null && ligne.length !== attendu)
        throw new SqlError(`INSERT dans ${t.name} : ${attendu} colonne${attendu > 1 ? 's' : ''} citée${attendu > 1 ? 's' : ''} (${st.cols.join(', ')}), mais une ligne de VALUES donne ${ligne.length} valeur${ligne.length > 1 ? 's' : ''}. Il faut exactement une valeur par colonne citée.`);
      if (!st.cols && ligne.length !== t.cols.length && !(c.identity !== null && ligne.length === sansIdentity.length))
        throw new SqlError(c.identity !== null
          ? `INSERT dans ${t.name} sans liste de colonnes : il faut ${sansIdentity.length} valeurs (toutes les colonnes sauf la colonne identité « ${t.cols[c.identity]} », générée automatiquement : ${sansIdentity.map(i => t.cols[i]).join(', ')}), tu en donnes ${ligne.length}.`
          : `INSERT dans ${t.name} sans liste de colonnes : il faut ${t.cols.length} valeurs (une par colonne : ${t.cols.join(', ')}), tu en donnes ${ligne.length}.`);
    }
    st.values.flat().forEach(e => preparerExpr(db, e, [], 'la clause VALUES'));
    const ctx = mkctx(db, [], []);
    const nouvellesLignes = st.values.map(ligne => {
      const vals = ligne.map(e => ev(e, [], ctx));
      const colsLigne = st.cols ? cibles : (vals.length === t.cols.length ? t.cols.map((_, i) => i) : sansIdentity);
      const row = t.cols.map(() => null);
      colsLigne.forEach((ci, k) => { row[ci] = vals[k]; });
      return row;
    });
    if (c.identity !== null) {
      const nomId = t.cols[c.identity];
      if (nouvellesLignes.some(r => r[c.identity] !== null))
        throw new SqlError(`Impossible d'insérer une valeur explicite dans la colonne identité « ${nomId} » de ${t.name} : elle est générée automatiquement. Retire-la de la liste des colonnes (ou mets NULL) et laisse le moteur choisir la valeur.`);
      let prochain = 0;
      for (const r of t.rows) {
        const v = r[c.identity];
        if (v === null) continue;
        if (typeof nv(v) !== 'number') throw new SqlError(`Définition de la table ${t.name} incohérente : la colonne identité « ${nomId} » contient une valeur non numérique (${fmt(v)}).`);
        prochain = Math.max(prochain, Math.trunc(nv(v)));
      }
      for (const r of nouvellesLignes) r[c.identity] = ++prochain;
    }
    const toutes = [...t.rows, ...nouvellesLignes];
    validerLignes(db, t, c, toutes, nouvellesLignes);
    t.rows = toutes;
    return { type: 'insert', affected: nouvellesLignes.length };
  }

  function executerUpdate(db, st) {
    const t = getTable(db, st.table), c = contraintesDe(db, t);
    const srcs = [{ alias: st.alias, t }];
    const sets = st.sets.map(s => {
      if (s.tbl && norm(s.tbl) !== norm(st.alias) && norm(s.tbl) !== norm(t.name))
        throw new SqlError(`Le préfixe « ${s.tbl} » ne correspond pas à la table mise à jour (${t.name}).`);
      const i = indiceCol(t, s.col);
      if (i < 0) throw new SqlError(`Colonne « ${s.col} » inconnue dans la table ${t.name}. Colonnes de ${t.name} : ${t.cols.join(', ')}.`);
      return { ci: i, e: s.e };
    });
    const doublon = sets.find((s, k) => sets.findIndex(x => x.ci === s.ci) !== k);
    if (doublon) throw new SqlError(`La colonne « ${t.cols[doublon.ci]} » est affectée deux fois dans SET.`);
    if (c.identity !== null && sets.some(s => s.ci === c.identity))
      throw new SqlError(`Impossible de modifier la colonne identité « ${t.cols[c.identity]} » de ${t.name} : sa valeur est générée automatiquement et ne change jamais.`);
    sets.forEach(s => preparerExpr(db, s.e, srcs, 'la clause SET'));
    if (st.where) preparerExpr(db, st.where, srcs, 'la clause WHERE');
    const ctx = mkctx(db, srcs, []);
    const paires = [];
    const nouvelles = t.rows.map(row => {
      if (st.where && !asBool(ev(st.where, [row], ctx), 'WHERE')) return row;
      const apres = [...row];
      /* toutes les affectations lisent l'ancienne ligne, comme en SQL */
      const valeurs = sets.map(s => ev(s.e, [row], ctx));
      sets.forEach((s, k) => { apres[s.ci] = valeurs[k]; });
      paires.push({ avant: row, apres });
      return apres;
    });
    validerLignes(db, t, c, nouvelles, paires.map(p => p.apres));
    verifierReferences(db, t, nouvelles, paires, 'modifier');
    t.rows = nouvelles;
    return { type: 'update', affected: paires.length };
  }

  function executerDelete(db, st) {
    const t = getTable(db, st.table);
    const srcs = [{ alias: st.alias, t }];
    if (st.where) preparerExpr(db, st.where, srcs, 'la clause WHERE');
    const ctx = mkctx(db, srcs, []);
    const paires = [], nouvelles = [];
    for (const row of t.rows) {
      if (!st.where || asBool(ev(st.where, [row], ctx), 'WHERE')) paires.push({ avant: row, apres: null });
      else nouvelles.push(row);
    }
    verifierReferences(db, t, nouvelles, paires, 'supprimer');
    t.rows = nouvelles;
    return { type: 'delete', affected: paires.length };
  }

  /* copie profonde d'une base : tables, lignes, contraintes, valeurs flottantes */
  function clone(v) {
    if (v instanceof F) return new F(v.v);
    if (Array.isArray(v)) return v.map(clone);
    if (v && typeof v === 'object') {
      const o = {};
      for (const k of Object.keys(v)) o[k] = clone(v[k]);
      return o;
    }
    return v;
  }

  function run(db, src) {
    const st = parse(src);
    if (st.type !== 'select')
      throw new SqlError(`${st.type.toUpperCase()} modifie les données : ici, on n'exécute que des requêtes SELECT.`);
    return executerPlan(db, preparer(db, st, []), []);
  }
  function exec(db, src) {
    const st = parse(src);
    if (st.type === 'select') return { type: 'select', ...executerPlan(db, preparer(db, st, []), []) };
    if (st.type === 'insert') return executerInsert(db, st);
    if (st.type === 'update') return executerUpdate(db, st);
    return executerDelete(db, st);
  }

  /* compare le résultat d'un élève à celui de la requête de référence.
     L'ordre des colonnes ne compte pas : SELECT prénom, nom vaut SELECT nom, prénom.
     On cherche donc une permutation des colonnes de l'élève qui rende les lignes égales
     (en multi-ensemble, ou dans l'ordre si un tri est demandé). */
  function compare(got, exp, ordered) {
    if (got.cols.length !== exp.cols.length) return [false, `Ton résultat a ${got.cols.length} colonne${got.cols.length > 1 ? 's' : ''}, on en attend ${exp.cols.length}.`];
    if (got.rows.length !== exp.rows.length) {
      const diff = got.rows.length > exp.rows.length ? 'trop de lignes' : 'pas assez de lignes';
      return [false, `Ton résultat contient ${got.rows.length} ligne${got.rows.length > 1 ? 's' : ''} (${diff}) : on en attend ${exp.rows.length}.`];
    }
    const e = exp.rows.map(keyRow), se = [...e].sort();
    const n = exp.cols.length, perm = [], used = new Array(n).fill(false);
    let contenuOk = false, ordreOk = false;
    (function essayer() {
      if (ordreOk) return;
      if (perm.length === n) {
        const g = got.rows.map(r => keyRow(perm.map(j => r[j])));
        const sg = [...g].sort();
        if (sg.every((k, i) => k === se[i])) { contenuOk = true; if (!ordered || g.every((k, i) => k === e[i])) ordreOk = true; }
        return;
      }
      for (let j = 0; j < n; j++) if (!used[j]) { used[j] = true; perm.push(j); essayer(); perm.pop(); used[j] = false; if (ordreOk) return; }
    })();
    if (!contenuOk) return [false, 'Le nombre de lignes est bon, mais le contenu ne correspond pas : vérifie les colonnes choisies et ta condition.'];
    if (!ordreOk) return [false, 'Les bonnes lignes sont là, mais pas dans le bon ordre : vérifie ORDER BY (ASC ou DESC).'];
    return [true, 'Le résultat correspond exactement à celui attendu.'];
  }
  return { run, exec, clone, parse, fmt, compare, norm, SqlError, like, F, MAX_LIGNES };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = SQLE;
