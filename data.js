/* Sample data shared by the three design directions.
   A fictional family. Names, villages and clans are placeholders. */
window.TP = (() => {
  'use strict';
  const CLANS = { dore: 'Doré', guwa: 'Guwa', bare: 'Baré', mbar: 'Mbarhay', gouy: 'Gouyouri', out: 'Not Toupouri' };

  const P = {};
  const person = (id, n, sex, b, d, clan, vil, x = {}) => { P[id] = Object.assign({ id, n, sex, b, d, clan, vil, aka: [] }, x); };
  // 1st generation
  person('kolandi', 'Kolandi', 'm', 1895, 1971, 'dore', 'Golonpoui', { ba: 1, bp: 'Golonpoui', res: 'Golonpoui', prof: 'Farmer and cattle keeper',
    bio: 'Remembered as the man who founded the family compound at Golonpoui. Elders say he came from the Doré side as a young man. Nobody knows his exact year of birth.' });
  person('maiwa', 'Maïwa', 'f', 1902, 1958, 'guwa', 'Touloum', { ba: 1, bp: 'Touloum', res: 'Golonpoui' });
  person('maikreo', 'Maïkréo', 'f', 1912, 1989, 'bare', 'Doukoula', { ba: 1, res: 'Golonpoui' });
  person('maidai', 'Maïdaï', 'f', 1926, 2004, 'mbar', 'Tchatibali', { ba: 1, res: 'Golonpoui' });
  // 2nd generation
  person('djaowe', 'Djaowé Kolandi', 'm', 1924, 1998, 'dore', 'Golonpoui', { bp: 'Golonpoui', res: 'Golonpoui', bapt: 'Pierre', aka: ['Pierre Djaowé'], prof: 'Catechist and farmer',
    bio: 'First of the family to be baptised, in 1947, when he took the name Pierre. He served as catechist for over thirty years while farming sorghum and cotton.' });
  person('mailaissou', 'Maïlaïssou', 'f', 1930, 1962, 'guwa', 'Touloum', { ba: 1 });
  person('maitale', 'Maïtalé', 'f', 1941, 2018, 'gouy', 'Datcheka', { res: 'Golonpoui' });
  person('maitchang', 'Maïtchang Kolandi', 'f', 1928, 2010, 'dore', 'Golonpoui', { bp: 'Golonpoui', res: 'Tchatibali', aka: ['Maman Laouna'],
    bio: 'Eldest daughter of Kolandi. She married into Tchatibali, where her children grew up in their father’s clan.' });
  person('houli', 'Houli', 'm', 1920, 1987, 'mbar', 'Tchatibali', { ba: 1, res: 'Tchatibali' });
  person('dina', 'Dina Kolandi', 'm', 1931, 2003, 'dore', 'Golonpoui', { bp: 'Golonpoui', res: 'Kaélé', prof: 'Trader' });
  person('maihoula', 'Maïhoula', 'f', 1938, 2011, 'bare', 'Doukoula', { ba: 1 });
  person('taiwe', 'Taïwé Kolandi', 'm', 1936, 2015, 'dore', 'Golonpoui', { bp: 'Golonpoui', res: 'Golonpoui', bn: 'Tao', bapt: 'Paul', aka: ['Kolandi Taïwé Paul'], prof: 'Soldier, then farmer',
    bio: 'Called Tao as a child. His papers read Kolandi Taïwé Paul, which is how he appears in school and army records.' });
  person('maisala', 'Maïsala', 'f', 1942, null, 'guwa', 'Touloum', { ba: 1, res: 'Golonpoui' });
  person('mailai', 'Maïlaï', 'f', 1950, null, 'gouy', 'Datcheka', { res: 'Golonpoui' });
  person('kolyang', 'Kolyang Kolandi', 'm', 1940, null, 'dore', 'Golonpoui', { bp: 'Golonpoui', res: 'Doukoula', prof: 'Retired nurse' });
  person('maidjoule', 'Maïdjoulé', 'f', 1947, 2019, 'bare', 'Doukoula');
  person('rebecca', 'Rebecca Vounsia', 'f', 1958, null, 'out', 'Yagoua', { out: 'Massa, from Yagoua', res: 'Doukoula' });
  person('maigoue', 'Maïgoué Kolandi', 'f', 1949, null, 'dore', 'Golonpoui', { bp: 'Golonpoui', res: 'Touloum' });
  person('wanyang', 'Wanyang', 'm', 1940, 2012, 'guwa', 'Touloum', { ba: 1 });
  // 3rd generation
  person('wangso', 'Wangso Djaowé', 'm', 1950, 2019, 'dore', 'Golonpoui', { bp: 'Golonpoui', res: 'Maroua', bapt: 'Jean', aka: ['Jean Wangso'], prof: 'Schoolteacher',
    bio: 'Primary school teacher in Doukoula, then headmaster in Maroua. He taught two generations of the family to read.' });
  person('maidandi', 'Maïdandi', 'f', 1956, null, 'mbar', 'Tchatibali', { res: 'Maroua' });
  person('maiyang', 'Maïyang Djaowé', 'f', 1953, null, 'dore', 'Golonpoui', { res: 'Doukoula' });
  person('gonondo', 'Gonondo', 'm', 1947, 2016, 'bare', 'Doukoula');
  person('daissala', 'Daïssala Djaowé', 'm', 1968, null, 'dore', 'Golonpoui', { bp: 'Golonpoui', res: 'Yaoundé', bapt: 'Emmanuel', aka: ['Emmanuel Daïssala'], prof: 'Civil engineer',
    bio: 'Left Golonpoui for secondary school in Garoua and has lived in Yaoundé since 1993.' });
  person('aissatou', 'Aïssatou Hamadou', 'f', 1972, null, 'out', 'Maroua', { out: 'Peule, from Maroua', res: 'Maroua' });
  person('claire', 'Claire Ngono', 'f', 1977, null, 'out', 'Mbalmayo', { out: 'Beti, from Mbalmayo', res: 'Yaoundé' });
  person('kaoga', 'Kaoga Djaowé', 'm', 1971, null, 'dore', 'Golonpoui', { res: 'Golonpoui', prof: 'Farmer' });
  person('maibine', 'Maïbiné Djaowé', 'f', 1975, null, 'dore', 'Golonpoui', { res: 'Garoua', bapt: 'Élisabeth', prof: 'Nurse' });
  person('gaston', 'Gaston Vounsoumna', 'm', 1970, null, 'out', 'Yagoua', { out: 'Massa, from Yagoua', res: 'Garoua' });
  person('laouna', 'Laouna Houli', 'm', 1949, 2020, 'mbar', 'Tchatibali');
  person('maidawa', 'Maïdawa Houli', 'f', 1955, null, 'mbar', 'Tchatibali', { res: 'Tchatibali' });
  person('kolandi_d', 'Kolandi Dina', 'm', 1958, null, 'dore', 'Golonpoui', { res: 'Kaélé' });
  person('maiwa_d', 'Maïwa Dina', 'f', 1962, null, 'dore', 'Golonpoui', { res: 'Maroua' });
  person('dourwe', 'Dourwé Taïwé', 'm', 1962, null, 'dore', 'Golonpoui', { res: 'Golonpoui' });
  person('maitchang_t', 'Maïtchang Taïwé', 'f', 1966, null, 'dore', 'Golonpoui', { res: 'Fianga, Chad' });
  person('kolyang_t', 'Kolyang Taïwé', 'm', 1973, null, 'dore', 'Golonpoui', { res: 'N’Djaména, Chad', prof: 'Mechanic' });
  person('djonyang', 'Djonyang Taïwé', 'm', 1978, null, 'dore', 'Golonpoui', { res: 'Maroua' });
  person('taiwe_k', 'Taïwé Kolyang', 'm', 1967, null, 'dore', 'Golonpoui', { res: 'Doukoula' });
  person('kada', 'Kada Wanyang', 'm', 1970, null, 'guwa', 'Touloum', { res: 'Touloum' });
  // 4th generation
  person('patrice', 'Patrice Wangso', 'm', 1978, null, 'dore', 'Golonpoui', { bp: 'Maroua', res: 'Lyon, France', prof: 'Hospital nurse',
    bio: 'Works at a hospital in Lyon. He comes home most years for the fête du coq.' });
  person('sophie', 'Sophie Martin', 'f', 1982, null, 'out', 'Lyon', { out: 'French, from Lyon', res: 'Lyon, France' });
  person('esther', 'Esther Wangso', 'f', 1981, null, 'dore', 'Golonpoui', { bp: 'Maroua', res: 'Maroua', prof: 'Teacher' });
  person('kolandi_w', 'Kolandi Wangso', 'm', 1985, null, 'dore', 'Golonpoui', { bp: 'Maroua', res: 'Yaoundé' });
  person('haiwa', 'Haïwa Gonondo', 'f', 1975, null, 'bare', 'Doukoula', { res: 'Doukoula' });
  person('djaowe_d', 'Djaowé Daïssala', 'm', 1996, null, 'dore', 'Golonpoui', { bp: 'Yaoundé', res: 'Douala' });
  person('nadege', 'Nadège Daïssala', 'f', 2005, null, 'dore', 'Golonpoui', { bp: 'Yaoundé', res: 'Yaoundé' });
  person('yann', 'Yann Daïssala', 'm', 2007, null, 'dore', 'Golonpoui', { bp: 'Yaoundé', res: 'Yaoundé' });
  person('carine', 'Carine Gaston', 'f', 2002, null, 'out', 'Yagoua', { out: 'Massa, through her father', res: 'Garoua' });

  const U = [];
  const union = (id, a, b, from, to, end, kids) => U.push({ id, a, b, from, to, end, kids });
  union('u1', 'kolandi', 'maiwa', 1921, 1958, 'death', ['djaowe', 'maitchang', 'dina']);
  union('u2', 'kolandi', 'maikreo', 1933, 1971, 'death', ['taiwe', 'kolyang']);
  union('u3', 'kolandi', 'maidai', 1946, 1971, 'death', ['maigoue']);
  union('u4', 'djaowe', 'mailaissou', 1948, 1962, 'death', ['wangso', 'maiyang']);
  union('u5', 'djaowe', 'maitale', 1964, 1998, 'death', ['daissala', 'kaoga', 'maibine']);
  union('u6', 'maitchang', 'houli', 1946, 1987, 'death', ['laouna', 'maidawa']);
  union('u7', 'dina', 'maihoula', 1956, 2003, 'death', ['kolandi_d', 'maiwa_d']);
  union('u8', 'taiwe', 'maisala', 1960, 2015, 'death', ['dourwe', 'maitchang_t']);
  union('u9', 'taiwe', 'mailai', 1970, 2015, 'death', ['kolyang_t', 'djonyang']);
  union('u10', 'kolyang', 'maidjoule', 1965, 2019, 'death', ['taiwe_k']);
  union('u11', 'kolyang', 'rebecca', 2021, null, null, []);
  union('u12', 'maigoue', 'wanyang', 1968, 2012, 'death', ['kada']);
  union('u13', 'wangso', 'maidandi', 1976, 2019, 'death', ['patrice', 'esther', 'kolandi_w']);
  union('u14', 'maiyang', 'gonondo', 1973, 2016, 'death', ['haiwa']);
  union('u15', 'daissala', 'aissatou', 1994, 2001, 'sep', ['djaowe_d']);
  union('u16', 'daissala', 'claire', 2004, null, null, ['nadege', 'yann']);
  union('u17', 'maibine', 'gaston', 2000, null, null, ['carine']);
  union('u18', 'patrice', 'sophie', 2009, null, null, []);

  /* ---------- words ---------- */
  const first = p => p.n.split(' ')[0];
  const he = (p, m, f) => (p.sex === 'm' ? m : f);
  const life = p => (!p.b ? (p.d ? `died ${p.d}` : '') : p.d ? `${p.ba ? 'c. ' : ''}${p.b} – ${p.d}` : `born ${p.ba ? 'c. ' : ''}${p.b}`);
  const lifeLong = p => (!p.b ? (p.d ? `Died ${p.d}` : 'Birth year not recorded') : p.d ? `${p.ba ? 'c. ' : ''}${p.b} – ${p.d}` : `Born ${p.ba ? 'around' : 'in'} ${p.b}`);
  const origin = p => (p.clan === 'out' ? (p.out || 'Not Toupouri') : p.clan === 'unk' ? CLANS.unk : p.vil ? `${CLANS[p.clan]}, ${p.vil}` : CLANS[p.clan]);
  const initials = n => { const w = n.trim().split(/\s+/); return w.length > 1 ? w[0][0] + w[1][0] : n.slice(0, 2); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const unionsOf = id => U.filter(u => u.a === id || u.b === id).sort((a, b) => (a.from || 9999) - (b.from || 9999));
  const partnerIn = (u, id) => P[u.a === id ? u.b : u.a] || null;
  const parentUnion = id => U.find(u => u.kids.includes(id)) || null;
  function when(u) {
    if (!u.from && u.end === 'death') { const dead = [P[u.a], P[u.b]].find(q => q && q.d === u.to); return dead ? `Until ${first(dead)}’s death in ${u.to}` : 'Dates not recorded'; }
    if (!u.from) return 'Dates not recorded';
    if (u.end === 'sep') return `${u.from} to ${u.to}, then separated`;
    if (u.end === 'death') { const dead = [P[u.a], P[u.b]].find(q => q && q.d === u.to) || P[u.a]; return `${u.from} to ${u.to}, until ${first(dead)}’s death`; }
    return `Since ${u.from}`;
  }

  /* ---------- tree: person -> unions -> children ---------- */
  function tree(rootId) {
    const nodes = {};
    const grow = (pid, parent, gen) => {
      const n = { key: 'p:' + pid, type: 'p', pid, parent, gen, kids: [] };
      nodes[n.key] = n;
      unionsOf(pid).forEach(u => {
        const un = { key: 'u:' + u.id, type: 'u', u, pid: u.a === pid ? u.b : u.a, parent: n, gen, kids: [] };
        nodes[un.key] = un; n.kids.push(un);
        u.kids.forEach(k => un.kids.push(grow(k, un, gen + 1)));
      });
      return n;
    };
    const root = grow(rootId, null, 0);
    const count = n => (n.leaves = n.kids.length ? n.kids.reduce((s, k) => s + count(k), 0) : 1);
    const desc = n => (n.size = (n.type === 'p' ? 1 : 0) + n.kids.reduce((s, k) => s + desc(k), 0));
    count(root); desc(root);
    const keyOf = pid => (nodes['p:' + pid] ? 'p:' + pid : (Object.values(nodes).find(n => n.type === 'u' && n.pid === pid) || {}).key);
    return { root, nodes, keyOf };
  }

  /* ---------- search: any name, old or new, accents optional ---------- */
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['’ʼ`]/g, '').toLowerCase().trim();
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  function search(q, limit = 6) {
    const nq = norm(q); if (nq.length < 2) return [];
    const out = [];
    for (const p of Object.values(P)) {
      const fields = [['', p.n], ['Birth name', p.bn], ['Baptism name', p.bapt], ...p.aka.map(a => ['Also called', a])].filter(f => f[1]);
      let best = 0, via = null;
      for (const [label, v] of fields) {
        const nv = norm(v), ws = nv.split(/\s+/); let s = 0;
        if (nv.startsWith(nq)) s = 4; else if (ws.some(w => w.startsWith(nq))) s = 3; else if (nv.includes(nq)) s = 2;
        else if (nq.length >= 4 && ws.some(w => lev(w, nq) <= (nq.length > 6 ? 2 : 1))) s = 1.5;
        if (s && label) s -= 0.4;
        if (s > best) { best = s; via = label ? `${label} ${v}` : null; }
      }
      if (best > 0) out.push({ p, via, score: best });
    }
    return out.sort((a, b) => b.score - a.score || a.p.b - b.p.b).slice(0, limit);
  }

  /* ---------- what a person's card shows ---------- */
  function card(id, signedIn) {
    const p = P[id], priv = !p.d && !signedIn;
    const rows = [];
    if (p.b) rows.push(['Born', `${p.ba ? 'Around ' : ''}${p.b}${!priv && p.bp ? `, in ${p.bp}` : ''}`]);
    if (p.d) rows.push(['Died', String(p.d)]);
    if (!priv && p.res) rows.push([p.d ? 'Lived in' : 'Lives in', p.res]);
    if (!priv && p.prof) rows.push(['Work', p.prof]);
    if (p.bn) rows.push(['Birth name', p.bn]);
    if (p.bapt) rows.push(['Baptism name', p.bapt]);
    if (p.aka.length) rows.push(['Also called', p.aka.join(', ')]);
    if (p.twin && P[p.twin]) rows.push(['Twin of', P[p.twin].n]);
    const pu = parentUnion(id);
    const parents = pu ? [P[pu.a], P[pu.b]].filter(Boolean).sort(a => (a.sex === 'm' ? -1 : 1)) : [];
    const unions = unionsOf(id).map(u => ({ u, partner: partnerIn(u, id), when: when(u), kids: u.kids.map(k => P[k]) }));
    return {
      p, rows, parents, unions, priv,
      clan: p.clan === 'out' || p.clan === 'unk' ? null : CLANS[p.clan], village: p.clan === 'out' ? null : p.vil, outside: p.clan === 'out' ? p.out : null,
      place: p.clan === 'out' ? (p.out || '') : p.clan === 'unk' ? CLANS.unk : `Clan ${CLANS[p.clan]}${p.vil ? `, from ${p.vil}` : ''}`,
      bio: priv ? null : p.bio || null,
      privText: `${first(p)} is living, so the rest is for members only: where ${he(p, 'he', 'she')} lives, ${he(p, 'his', 'her')} work and ${he(p, 'his', 'her')} story.`,
      noParents: `${he(p, 'His', 'Her')} own family line is not in the tree yet.`,
    };
  }

  return { CLANS, P, U, first, he, life, lifeLong, origin, initials, esc, unionsOf, partnerIn, parentUnion, when, tree, search, card, norm };
})();
