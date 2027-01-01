// node test.js : vérifie le contenu pour toutes les combinaisons de boîtes
require('./noms.js');
require('./data.js');
const assert = require('node:assert');
const { products, sections, rules, zombies, resolve, key } = GUIDE;
const ids = products.map(p => p.id), secs = sections.map(s => s.id), cores = ['bp', 'gh', 'wd'];

rules.forEach(r => assert(secs.includes(r.s) && r.t && r.b.length, 'règle invalide : ' + r.t));
zombies.forEach(z => assert(z.p.every(i => ids.includes(i)) && z.r.length === 2, 'zombie invalide : ' + z.n));

// Clés des invitations : uniques (une même règle peut exister en deux éditions)
const keys = new Map([['tabz', 'tableau']]);
rules.forEach(r => { const k = key(r), id = r.s + r.t; assert(/^[0-9a-z]{4}$/.test(k)); assert((keys.get(k) ?? id) === id, 'clé en double : ' + r.t); keys.set(k, id); });
rules.forEach(r => assert(!r.e || !r.x, 'essentielle et détail à la fois : ' + r.t));

let n = 0;
const seen = new Set();
for (const base of cores) {
  const others = ids.filter(i => i !== base);
  for (let m = 0; m < 1 << others.length; m++) {
    const extra = others.filter((_, i) => m >> i & 1);
    const d = resolve(base, extra), sel = [base, ...extra];
    const titles = new Set();
    for (const r of d.rules) {
      seen.add(r.s + r.t);
      if (!sel.includes(r.owner)) assert.fail(`${r.t} attribuée à ${r.owner}, absente de ${sel}`);
      if (titles.has(r.s + r.t)) assert.fail(`doublon ${r.s}/${r.t} pour ${sel}`);
      titles.add(r.s + r.t);
    }
    for (const s of ['but', 'prep', 'tour', 'actions', 'combat', 'bruit', 'zombies', 'spawn', 'necro', 'niveaux', 'terrain', 'modes'])
      if (!d.rules.some(r => r.s === s)) assert.fail(`section ${s} vide pour ${sel}`);
    n++;
  }
}
rules.forEach(r => assert(seen.has(r.s + r.t), 'règle jamais affichée : ' + r.t));

// Points sensibles
const T = (b, e) => resolve(b, e).rules.map(r => r.t);
assert(T('bp', ['gh', 'boss']).includes('La Horde') && T('bp', ['gh', 'boss']).includes('Carte Double invasion'));
assert(!T('bp', []).includes('La Horde') && !T('gh', []).includes('Carte Double invasion'));
assert(!T('wd', ['bp', 'gh']).includes('Ouvrir une porte'));
// Green Horde : terrain, Horde et trébuchet présents et cochés d'office dans une invitation, que la boîte soit la base ou un ajout
for (const [b, e] of [['gh', []], ['bp', ['gh', 'boss']]]) {
  const r = resolve(b, e).rules;
  for (const t of ['La Horde', 'Haies', 'Trous d’eau', 'Barrières', 'Trébuchet', 'Trébuchet : tirer']) assert(r.some(x => x.t === t && x.e), `${t} non essentielle pour ${b}`);
}
const order = b => resolve(b, []).zombies.map(z => z.n);
assert.deepStrictEqual(order('bp'), ['Walker', 'Fatty', 'Abomination', 'Runner', 'Nécromancien']);
assert.deepStrictEqual(order('wd').slice(-3), ['Walker', 'Runner', 'Nécromancien profanateur']);
// Survivants : toutes leurs compétences sont expliquées, et aucune n'est répétée au même niveau
require('./survivors.js');
assert.strictEqual(new Set(SURV.skills.map(s => s.n)).size, SURV.skills.length);
for (const s of SURV.survivors) {
  assert(s.n && s.i && s.k && SURV.boxes[s.box] && s.o.length === 2 && s.r.length === 3, s.n);
  assert(new Set(s.o).size === 2 && new Set(s.r).size === 3, s.n);
  for (const k of [s.b, ...s.o, ...s.r]) assert(!/[{\[]/.test(SURV.explain(k).d), s.n + ' ' + k);
}
console.log(`OK : ${n} combinaisons, ${rules.length} règles, ${zombies.length} zombies`);
// Édition française : aucun nom ni terme anglais affiché
const shown = [...SURV.skills.flatMap(s => [s.n, s.d]), ...SURV.survivors.flatMap(s => [s.k, ...[s.b, ...s.o, ...s.r].map(k => SURV.explain(k).n)]),
  ...GUIDE.skills.flatMap(s => [s.n, s.d]), ...rules.flatMap(r => [r.t, ...r.b]), ...zombies.map(z => z.n)].join('\n');
assert.strictEqual(shown.match(/\b(Melee|Ranged|Slippery|Jump|Shove|Taunt|Lucky|Orc|Enter the|Speed|Caveau\w*|Jumelé\w*|Nécromancier)\b/i), null);
