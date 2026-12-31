/* Moteur SQL partagé par les pages de la matière Bases de données (sql/*.html).
   Mini-moteur (sous-ensemble de T-SQL) qui exécute des requêtes SELECT sur des tables en mémoire :
   SQLE.run(base, requête) -> { cols, rows, ordered }, et SQLE.compare(résultat, attendu, ordonné). */
/* Mini-moteur SQL (sous-ensemble de T-SQL) : SELECT [DISTINCT] [TOP n] ... FROM ... [INNER JOIN ... ON ...]
   [WHERE ...] [GROUP BY ...] [HAVING ...] [ORDER BY ...], agrégats COUNT/SUM/AVG/MIN/MAX. */
const SQLE = (() => {
  class F { constructor(v) { this.v = v; } }
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  class SqlError extends Error {}
  const KW = new Set(['select', 'distinct', 'top', 'from', 'where', 'order', 'by', 'asc', 'desc', 'inner', 'join', 'on', 'and', 'or', 'not', 'like', 'is', 'null', 'between', 'in', 'as', 'cross', 'left', 'right', 'group', 'having']);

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

  function parse(src) {
    const t = tokenize(src); let p = 0;
    const peek = () => t[p], next = () => t[p++];
    const isKw = v => t[p] && t[p].k === 'kw' && t[p].v === v;
    const isOp = v => t[p] && t[p].k === 'op' && t[p].v === v;
    const eatKw = v => isKw(v) ? (p++, true) : false;
    const eatOp = v => isOp(v) ? (p++, true) : false;
    const where = () => { const x = t[p]; return x ? `près de « ${x.k === 'str' ? "'" + x.v + "'" : x.k === 'num' ? (x.v instanceof F ? x.v.v : x.v) : x.v} »` : 'à la fin de la requête'; };
    const need = (v, what) => { if (!eatKw(v)) throw new SqlError(`Syntaxe incorrecte ${where()} : ${what || 'il manque ' + v.toUpperCase()}.`); };

    function primary() {
      const x = peek();
      if (!x) throw new SqlError('Syntaxe incorrecte : l\'expression est incomplète.');
      if (x.k === 'num') { p++; return { t: 'lit', v: x.v }; }
      if (x.k === 'str') { p++; return { t: 'lit', v: x.v }; }
      if (x.k === 'kw' && x.v === 'null') { p++; return { t: 'lit', v: null }; }
      if (isOp('(')) { p++; const e = expr(); if (!eatOp(')')) throw new SqlError('Il manque une parenthèse fermante « ) ».'); return e; }
      if (isOp('-')) { p++; return { t: 'neg', e: primary() }; }
      if (isOp('+')) { p++; return primary(); }
      if (x.k === 'id') {
        p++;
        if (isOp('(')) {
          p++; const args = []; let distinct = false;
          if (eatKw('distinct')) distinct = true;
          if (isOp('*')) { p++; args.push({ t: 'star' }); }
          else if (!isOp(')')) { do { args.push(expr()); } while (eatOp(',')); }
          if (!eatOp(')')) throw new SqlError('Il manque une parenthèse fermante « ) ».');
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
        if (!eatOp('(')) throw new SqlError('IN doit être suivi d\'une liste entre parenthèses.');
        const list = []; do { list.push(add()); } while (eatOp(','));
        if (!eatOp(')')) throw new SqlError('Il manque une parenthèse fermante « ) ».');
        return { t: 'in', neg, l, list };
      }
      if (neg) p = save;
      if (eatKw('is')) { const n = eatKw('not'); need('null', 'IS [NOT] NULL'); return { t: 'isnull', neg: n, l }; }
      return l;
    }
    function not() { if (eatKw('not')) return { t: 'not', e: not() }; return cmp(); }
    function and() { let l = not(); while (eatKw('and')) l = { t: 'and', l, r: not() }; return l; }
    function expr() { let l = and(); while (eatKw('or')) l = { t: 'or', l, r: and() }; return l; }

    if (!isKw('select')) throw new SqlError('Cette version ne comprend que des requêtes SELECT : la requête doit commencer par SELECT.');
    p++;
    const q = { distinct: false, top: null, items: [], from: null, joins: [], where: null, group: [], having: null, order: [] };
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
      const tbl = () => { const n = next(); if (!n || n.k !== 'id') throw new SqlError(`Nom de table attendu ${where()}.`); let a = null; if (eatKw('as')) a = next().v; else if (t[p] && t[p].k === 'id') a = next().v; return { name: n.v, alias: a || n.v }; };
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
    } else if (t[p] && t[p].k === 'id' && !t[p].bare === false && t[p + 1] === undefined) {
      /* ex. SELECT nom prénom : géré plus bas */
    }
    if (eatKw('where')) q.where = expr();
    if (eatKw('group')) { need('by', 'GROUP doit être suivi de BY'); do { q.group.push(expr()); } while (eatOp(',')); }
    if (eatKw('having')) q.having = expr();
    if (eatKw('order')) { need('by', 'ORDER doit être suivi de BY'); do { const e = expr(); let d = false; if (eatKw('desc')) d = true; else eatKw('asc'); q.order.push({ e, d }); } while (eatOp(',')); }
    eatOp(';');
    if (p < t.length) {
      const h = (t[p].k === 'id' && q.items.length) ? ' Astuce : les attributs sont séparés par des virgules, et l\'ordre des clauses est SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.' : '';
      throw new SqlError(`Syntaxe incorrecte ${where()}.${h}`);
    }
    return q;
  }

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
  /* parcourt une expression ; fn renvoie false pour ne pas descendre dans les enfants */
  function walk(e, fn) {
    if (!e || typeof e !== 'object' || fn(e) === false) return;
    for (const k of ['e', 'l', 'r', 'a', 'b']) if (e[k]) walk(e[k], fn);
    for (const k of ['args', 'list']) if (e[k]) e[k].forEach(x => walk(x, fn));
  }
  const containsAgg = e => { let oui = false; walk(e, x => { if (isAgg(x)) { oui = true; return false; } }); return oui; };
  /* forme canonique d'une expression, pour reconnaître « la même » dans GROUP BY et SELECT
     (casse et accents ignorés, comme partout dans le moteur) */
  function canon(e) {
    switch (e.t) {
      case 'lit': return ['lit', e.v === null ? null : typeof e.v === 'string' ? norm(e.v) : nv(e.v)];
      case 'col': return ['col', e.tbl ? norm(e.tbl) : '', norm(e.n)];
      case 'fn': return ['fn', e.n, e.distinct ? 1 : 0, e.args.map(canon)];
      case 'star': return ['star'];
      default: return [e.t, e.o || '', e.neg ? 1 : 0, ...['e', 'l', 'r', 'a', 'b'].filter(k => e[k]).map(k => canon(e[k])), ...(e.list ? [e.list.map(canon)] : [])];
    }
  }
  const memeExpr = (a, b) => JSON.stringify(canon(a)) === JSON.stringify(canon(b));
  function verifierAgg(e, clause) {
    walk(e, x => {
      if (x.t === 'fn' && x.distinct && !isAgg(x)) throw new SqlError(`DISTINCT n'est accepté que dans une fonction d'agrégation (COUNT(DISTINCT colonne), par exemple), pas dans ${x.n.toUpperCase()}.`);
      if (x.t === 'fn' && !isAgg(x) && x.args.some(a => a.t === 'star')) throw new SqlError(`${x.n.toUpperCase()}(*) n'existe pas : seul COUNT accepte * (COUNT(*) compte les lignes).`);
      if (!isAgg(x)) return;
      const nom = x.n.toUpperCase();
      if (clause) throw new SqlError(`La fonction d'agrégation ${nom} n'est pas autorisée dans ${clause} : WHERE filtre les lignes avant le regroupement, HAVING filtre les groupes après (par exemple HAVING COUNT(*) > 2).`);
      if (x.args.length !== 1) throw new SqlError(`${nom} attend exactement un argument${x.n === 'count' ? ' (ou * : COUNT(*))' : ''}.`);
      if (x.args[0].t === 'star' && x.n !== 'count') throw new SqlError(`${nom}(*) n'existe pas : seul COUNT accepte * (COUNT(*) compte les lignes).`);
      if (containsAgg(x.args[0])) throw new SqlError(`On ne peut pas imbriquer une fonction d'agrégation dans ${nom} : ${nom}(COUNT(...)) n'a pas de sens.`);
      return false;
    });
  }
  /* En mode agrégé, toute colonne hors agrégat doit figurer dans le GROUP BY
     (sinon, quelle ligne du groupe fournirait sa valeur ?). */
  function verifierGroupe(e, group, clause) {
    if (group.some(g => memeExpr(e, g))) return;
    if (isAgg(e) || e.t === 'lit') return;
    if (e.t === 'col') throw new SqlError(group.length
      ? `La colonne « ${e.n} » de ${clause} n'est ni dans le GROUP BY ni dans une fonction d'agrégation (COUNT, SUM, AVG, MIN, MAX) : ajoute-la au GROUP BY ou agrège-la.`
      : `La colonne « ${e.n} » de ${clause} est mélangée à une fonction d'agrégation sans GROUP BY : ajoute GROUP BY ${e.n}, ou retire la colonne.`);
    /* l'unité de DATEDIFF(year, ...) n'est pas une colonne */
    const enfants = e.t === 'fn' && e.n === 'datediff' ? e.args.slice(1)
      : ['e', 'l', 'r', 'a', 'b'].filter(k => e[k]).map(k => e[k]).concat(e.args || [], e.list || []);
    enfants.forEach(x => verifierGroupe(x, group, clause));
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
  /* logique à trois valeurs : true / false / null (inconnu) ; grp = lignes du groupe si agrégation */
  function ev(e, row, ctx, grp) {
    switch (e.t) {
      case 'lit': return e.v;
      case 'neg': { const v = ev(e.e, row, ctx, grp); return v === null ? null : isF(v) ? new F(-v.v) : -v; }
      case 'col': return ctx.lookup(row, e);
      case 'bin': return arith(e.o, ev(e.l, row, ctx, grp), ev(e.r, row, ctx, grp));
      case 'fn': return isAgg(e) ? aggVal(e, grp, ctx) : callFn(e.n, e.args.map((a, i) => (e.n === 'datediff' && i === 0 && a.t === 'col' && !a.tbl) ? a.n : ev(a, row, ctx, grp)));
      case 'cmp': {
        const a = ev(e.l, row, ctx, grp), b = ev(e.r, row, ctx, grp); if (a === null || b === null) return null;
        const c = cmpVals(a, b);
        return { '=': c === 0, '<>': c !== 0, '<': c < 0, '>': c > 0, '<=': c <= 0, '>=': c >= 0 }[e.o];
      }
      case 'like': { const a = ev(e.l, row, ctx, grp), b = ev(e.r, row, ctx, grp); if (a === null || b === null) return null; const r = like(String(nv(a)), String(b)); return e.neg ? !r : r; }
      case 'between': { const a = ev(e.l, row, ctx, grp), lo = ev(e.a, row, ctx, grp), hi = ev(e.b, row, ctx, grp); if (a === null || lo === null || hi === null) return null; const r = cmpVals(a, lo) >= 0 && cmpVals(a, hi) <= 0; return e.neg ? !r : r; }
      case 'in': { const a = ev(e.l, row, ctx, grp); if (a === null) return null; let unk = false, found = false; for (const x of e.list) { const v = ev(x, row, ctx, grp); if (v === null) unk = true; else if (cmpVals(a, v) === 0) { found = true; break; } } const r = found ? true : unk ? null : false; return r === null ? null : e.neg ? !r : r; }
      case 'isnull': { const a = ev(e.l, row, ctx, grp); const r = a === null; return e.neg ? !r : r; }
      case 'not': { const v = ev(e.e, row, ctx, grp); return v === null ? null : !v; }
      case 'and': { const a = ev(e.l, row, ctx, grp); if (a === false) return false; const b = ev(e.r, row, ctx, grp); if (b === false) return false; return a === null || b === null ? null : true; }
      case 'or': { const a = ev(e.l, row, ctx, grp); if (a === true) return true; const b = ev(e.r, row, ctx, grp); if (b === true) return true; return a === null || b === null ? null : false; }
    }
    throw new SqlError('Expression non gérée.');
  }
  const asBool = (v, what) => { if (v !== null && v !== true && v !== false) throw new SqlError(`Une condition ${what} doit être une expression booléenne (une comparaison, par exemple).`); return v === true; };

  function run(db, src) {
    const q = parse(src);
    const getTable = n => { const t = db.tables.find(x => norm(x.name) === norm(n)); if (!t) throw new SqlError(`Nom d'objet « ${n} » non valide : cette table n'existe pas dans la base.`); return t; };
    /* sources : liste de {alias, table} ; ligne = tableau de tableaux de valeurs */
    const srcs = q.from ? [{ alias: q.from.alias, t: getTable(q.from.name) }, ...q.joins.map(j => ({ alias: j.alias, t: getTable(j.name) }))] : [];
    function resolve(ss, e) {
      const hits = [];
      ss.forEach((s, si) => {
        if (e.tbl && norm(s.alias) !== norm(e.tbl) && norm(s.t.name) !== norm(e.tbl)) return;
        s.t.cols.forEach((c, ci) => { if (norm(c) === norm(e.n)) hits.push([si, ci]); });
      });
      if (!hits.length) {
        if (e.tbl && !ss.some(s => norm(s.alias) === norm(e.tbl) || norm(s.t.name) === norm(e.tbl))) throw new SqlError(`Le préfixe « ${e.tbl} » ne correspond à aucune table de la clause FROM.`);
        throw new SqlError(`Nom de colonne « ${e.n} » non valide.${ss.length ? ' Colonnes disponibles : ' + ss.flatMap(s => s.t.cols).join(', ') + '.' : ''}`);
      }
      if (hits.length > 1) throw new SqlError(`Nom de colonne « ${e.n} » ambigu : précise la table (par exemple ${ss[hits[0][0]].alias}.${e.n}).`);
      return hits[0];
    }
    const mkctx = ss => ({ lookup: (row, e) => { const h = resolve(ss, e); return row[h[0]][h[1]]; } });
    /* vérifie dès le départ que chaque colonne citée existe (même si la table est vide) */
    function verifierColonnes(e, ss, aliasOk) {
      if (e.t === 'col') { if (!(aliasOk && !e.tbl && q.items.some(it => !it.star && it.alias && norm(it.alias) === norm(e.n)))) resolve(ss, e); return; }
      const enfants = e.t === 'fn' && e.n === 'datediff' ? e.args.slice(1)
        : ['e', 'l', 'r', 'a', 'b'].filter(k => e[k]).map(k => e[k]).concat(e.args || [], e.list || []);
      enfants.forEach(x => verifierColonnes(x, ss, aliasOk));
    }
    /* ---- validations d'agrégation, avant toute exécution ---- */
    if (q.where) verifierAgg(q.where, 'WHERE');
    q.joins.forEach(j => { if (j.on) verifierAgg(j.on, 'la condition ON'); });
    q.group.forEach(g => verifierAgg(g, 'GROUP BY'));
    q.items.forEach(it => { if (!it.star) verifierAgg(it.e, null); });
    if (q.having) verifierAgg(q.having, null);
    q.order.forEach(o => verifierAgg(o.e, null));
    const agrege = q.group.length > 0 || !!q.having
      || q.items.some(it => !it.star && containsAgg(it.e)) || q.order.some(o => containsAgg(o.e));
    if (agrege) {
      if (q.items.some(it => it.star)) throw new SqlError('SELECT * est incompatible avec GROUP BY ou une fonction d\'agrégation : cite les colonnes groupées et les agrégats un par un.');
      q.items.forEach(it => verifierGroupe(it.e, q.group, 'SELECT'));
      if (q.having) verifierGroupe(q.having, q.group, 'HAVING');
      q.order.forEach(o => {
        if (o.e.t === 'col' && !o.e.tbl && q.items.some(it => !it.star && it.alias && norm(it.alias) === norm(o.e.n))) return;
        verifierGroupe(o.e, q.group, 'ORDER BY');
      });
    }
    q.joins.forEach((j, ji) => { if (j.on) verifierColonnes(j.on, srcs.slice(0, ji + 2)); });
    if (q.where) verifierColonnes(q.where, srcs);
    q.group.forEach(g => verifierColonnes(g, srcs));
    if (q.having) verifierColonnes(q.having, srcs);
    q.items.forEach(it => { if (!it.star) verifierColonnes(it.e, srcs); });
    q.order.forEach(o => verifierColonnes(o.e, srcs, true));
    /* ---- FROM et jointures, sous plafond ---- */
    let rows = [[]];
    if (q.from) {
      rows = srcs[0].t.rows.map(r => [r]);
      q.joins.forEach((j, ji) => {
        const tj = srcs[ji + 1].t, ctx0 = mkctx(srcs.slice(0, ji + 2)), out = [];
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
    const ctx = mkctx(srcs);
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
  return { run, parse, fmt, compare, norm, SqlError, like, F, MAX_LIGNES };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = SQLE;
