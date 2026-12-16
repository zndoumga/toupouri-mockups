/* "How are we related?" — works on the whole family graph (parents, children and marriages),
   not on one tree, so it can cross from one family into another through a marriage. */
(() => {
  'use strict';
  const { P, U, unionsOf, parentUnion, he } = TP;

  const parents = id => { const u = parentUnion(id); return u ? [u.a, u.b].filter(x => x && P[x]) : []; };
  const children = id => unionsOf(id).flatMap(u => u.kids);
  const spouses = id => unionsOf(id).map(u => (u.a === id ? u.b : u.a)).filter(x => x && P[x]);
  const unionOf = (a, b) => U.find(u => (u.a === a && u.b === b) || (u.a === b && u.b === a));
  const name = id => P[id].n;
  const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];
  const great = n => 'great-'.repeat(Math.max(0, n));

  // every ancestor with how many generations up, and the child we came through
  function ancestors(id) {
    const m = new Map([[id, { d: 0, from: null }]]), q = [id];
    while (q.length) { const x = q.shift(), d = m.get(x).d; parents(x).forEach(p => { if (!m.has(p)) { m.set(p, { d: d + 1, from: x }); q.push(p); } }); }
    return m;
  }
  const downFrom = (m, c) => { const out = [c]; let x = c; while (m.get(x).from) { x = m.get(x).from; out.push(x); } return out; };

  // what x is to y, when x is dx generations below the common ancestor and y is dy
  function term(x, dx, dy, full) {
    const p = P[x];
    if (dx === 0) return dy === 1 ? he(p, 'father', 'mother') : great(dy - 2) + he(p, 'grandfather', 'grandmother');
    if (dy === 0) return dx === 1 ? he(p, 'son', 'daughter') : great(dx - 2) + he(p, 'grandson', 'granddaughter');
    if (dx === 1 && dy === 1) return (full ? '' : 'half-') + he(p, 'brother', 'sister');
    if (dx === 1) return great(dy - 2) + he(p, 'uncle', 'aunt');
    if (dy === 1) return great(dx - 2) + he(p, 'nephew', 'niece');
    const deg = Math.min(dx, dy) - 1, rem = Math.abs(dx - dy);
    return `${ORD[deg - 1] || deg + 'th'} cousin${rem ? (rem === 1 ? ' once removed' : rem === 2 ? ' twice removed' : ` ${rem} times removed`) : ''}`;
  }
  const inLaw = t => ({ father: 'father-in-law', mother: 'mother-in-law', brother: 'brother-in-law', sister: 'sister-in-law',
    'half-brother': 'brother-in-law', 'half-sister': 'sister-in-law', son: 'stepson', daughter: 'stepdaughter',
    grandfather: 'grandfather-in-law', grandmother: 'grandmother-in-law' }[t] || `${t} by marriage`);

  // blood: the closest common ancestor
  function blood(a, b) {
    const A = ancestors(a), B = ancestors(b);
    let best = null;
    A.forEach((va, id) => { const vb = B.get(id); if (vb && (!best || va.d + vb.d < best.da + best.db)) best = { c: id, da: va.d, db: vb.d }; });
    if (!best) return null;
    const pa = parents(a), pb = parents(b), full = pa.length === 2 && pb.length === 2 && pa.every(x => pb.includes(x));
    const chain = downFrom(A, best.c).reverse().concat(downFrom(B, best.c).slice(1));
    const edges = chain.slice(1).map((_, i) => (i < best.da ? 'p' : 'c'));
    // the common ancestor and, when both descend from the couple, their partner too
    const partner = spouses(best.c).find(s => A.get(s) && B.get(s) && A.get(s).d === best.da && B.get(s).d === best.db);
    return { ...best, full, chain, edges, couple: partner ? [best.c, partner] : [best.c] };
  }

  // anything: shortest path over parents, children and marriages (marriage steps cost a little more)
  function anyPath(a, b) {
    const dist = new Map([[a, 0]]), prev = new Map(), done = new Set();
    while (true) {
      let x = null, dx = Infinity;
      dist.forEach((d, id) => { if (!done.has(id) && d < dx) { dx = d; x = id; } });
      if (x === null) return null;
      if (x === b) break;
      done.add(x);
      const step = (y, t, w) => { const nd = dx + w; if (!dist.has(y) || nd < dist.get(y)) { dist.set(y, nd); prev.set(y, { x, t }); } };
      parents(x).forEach(y => step(y, 'p', 1)); children(x).forEach(y => step(y, 'c', 1)); spouses(x).forEach(y => step(y, 's', 1.3));
    }
    const chain = [b], edges = [];
    for (let y = b; prev.has(y); y = prev.get(y).x) { edges.unshift(prev.get(y).t); chain.unshift(prev.get(y).x); }
    return { chain, edges };
  }

  const both = (a, b) => `${name(a)} and ${name(b)}`;
  function relate(a, b) {
    if (a === b) return { kind: 'same', head: 'That’s the same person.', lines: [], chain: [a], edges: [] };
    const bl = blood(a, b);
    if (bl) {
      const { da, db, full, couple } = bl;
      let head;
      if (da === 1 && db === 1) head = P[a].twin === b ? `${both(a, b)} are twins.` : `${both(a, b)} are ${full ? '' : 'half-'}siblings.`;
      else if (da >= 2 && db >= 2) head = `${both(a, b)} are ${term(a, da, db).replace('cousin', 'cousins')}.`;
      else head = `${name(a)} is ${name(b)}’s ${term(a, da, db, full)}.`;
      const lines = [];
      const who = couple.map(name).join(' and ');
      if (da === 1 && db === 1) lines.push(full ? `Both are children of ${who}.` : `They share ${he(P[couple[0]], 'the same father', 'the same mother')}, ${name(couple[0])}.`);
      else if (da > 0 && db > 0) {
        const gen = da === db ? (da === 2 ? 'grandparents' : great(da - 2) + 'grandparents') : 'ancestors';
        const near = da === db ? 'common' : 'closest common';
        lines.push(couple.length > 1 ? `Their ${near} ${gen} are ${who}.` : `Their ${near} ${gen.replace(/s$/, '')} is ${who}.`);
      }
      return { kind: 'blood', head, lines, chain: bl.chain, edges: bl.edges };
    }
    const path = anyPath(a, b);
    if (!path) return { kind: 'none', head: `${both(a, b)} are not connected in the tree yet.`, lines: ['A missing parent or marriage could link them later.'], chain: [a, b], edges: [] };
    const { chain, edges } = path, m = edges.filter(t => t === 's').length;
    if (chain.length === 2) {
      const u = unionOf(a, b);
      const head = u && u.end ? `${both(a, b)} were married.` : `${both(a, b)} are married.`;
      return { kind: 'marriage', head, lines: u && (u.from || u.to) ? [TP.when(u) + '.'] : [], chain, edges };
    }
    if (m === 1) {
      const i = edges.indexOf('s'), X = chain[i], Y = chain[i + 1];
      const rel = (x, y) => { const r = blood(x, y); return r ? term(x, r.da, r.db, r.full) : 'relative'; };
      const spouse = (s, of) => `${name(of)}’s ${he(P[s], 'husband', 'wife')}`;
      if (i === 0) { const t = rel(b, Y); return { kind: 'marriage', head: `${name(b)} is ${name(a)}’s ${inLaw(t)}.`, lines: [`${name(b)} is the ${t} of ${name(Y)}, ${spouse(Y, a)}.`], chain, edges }; }
      if (i === chain.length - 2) { const t = rel(a, X); return { kind: 'marriage', head: `${name(a)} is ${name(b)}’s ${inLaw(t)}.`, lines: [`${name(a)} is the ${t} of ${name(X)}, ${spouse(X, b)}.`], chain, edges }; }
      const tx = rel(X, a), ty = rel(Y, b), kids = /^(son|daughter)$/;
      const line = `${name(a)}’s ${tx}, ${name(X)}, is married to ${name(b)}’s ${ty}, ${name(Y)}.`;
      return { kind: 'marriage', head: kids.test(tx) && kids.test(ty) ? `${both(a, b)} are in-laws: their children are married to each other.` : `${both(a, b)} are related by marriage.`, lines: [line], chain, edges };
    }
    if (m === 2 && edges[0] === 's' && edges[edges.length - 1] === 's') {
      // married into two branches of the same family: "A's husband is the brother of B's wife"
      const X = chain[1], Y = chain[chain.length - 2], r = blood(X, Y), t = r ? term(X, r.da, r.db, r.full) : 'relative';
      return { kind: 'marriage', head: `${both(a, b)} are related by marriage.`, lines: [`${name(a)}’s ${he(P[X], 'husband', 'wife')}, ${name(X)}, is the ${t} of ${name(Y)}, ${name(b)}’s ${he(P[Y], 'husband', 'wife')}.`], chain, edges };
    }
    return { kind: 'marriage', head: `${both(a, b)} are connected through ${m} marriages.`, lines: [], chain, edges };
  }

  // how to say each step of the path: "her mother", "his wife"…
  const stepLabel = (x, y, t) => `${he(P[x], 'his', 'her')} ${t === 'p' ? he(P[y], 'father', 'mother') : t === 'c' ? he(P[y], 'son', 'daughter') : he(P[y], 'husband', 'wife')}`;

  Object.assign(TP, { relate, stepLabel, unionOf });
})();
