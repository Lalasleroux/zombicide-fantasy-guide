// node test.js : vérifie le contenu pour toutes les combinaisons de boîtes
require('./data.js');
const assert = require('node:assert');
const { products, sections, rules, zombies, resolve } = GUIDE;
const ids = products.map(p => p.id), secs = sections.map(s => s.id), cores = ['bp', 'gh', 'wd'];

rules.forEach(r => assert(secs.includes(r.s) && r.t && r.b.length, 'règle invalide : ' + r.t));
zombies.forEach(z => assert(z.p.every(i => ids.includes(i)) && z.r.length === 2, 'zombie invalide : ' + z.n));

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
assert(T('bp', ['gh', 'boss']).includes('La Horde') && T('bp', ['gh', 'boss']).includes('Carte Double apparition'));
assert(!T('bp', []).includes('La Horde') && !T('gh', []).includes('Carte Double apparition'));
assert(!T('wd', ['bp', 'gh']).includes('Ouvrir une porte'));
const order = b => resolve(b, []).zombies.map(z => z.n);
assert.deepStrictEqual(order('bp'), ['Walker', 'Fatty', 'Abomination', 'Runner', 'Nécromancien']);
assert.deepStrictEqual(order('wd').slice(-3), ['Walker', 'Runner', 'Defiler Necromancer']);
console.log(`OK : ${n} combinaisons, ${rules.length} règles, ${zombies.length} zombies`);
