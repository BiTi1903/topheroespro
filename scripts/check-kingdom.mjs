// node scripts/check-kingdom.mjs
// TopHeroes Tables, snapshot of the six sheets linked from KINGDOM_TABLES in src/data/site.ts.
// PNG names retain the zero-based sheet index and source anchor. Identical files share one path.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

function load(name) {
  const text = readFileSync(new URL(`../src/data/kingdom/${name}.json`, import.meta.url), "utf8");
  for (const [, id] of text.matchAll(/"(\d+-[A-Z]+\d+)"/g)) {
    assert(existsSync(new URL(`../public/images/kingdom/${id}.webp`, import.meta.url)), id);
  }
  return JSON.parse(text);
}

const sum = values => values.reduce((a,b) => a + b, 0);
const castle = load("castle");
assert.equal(castle.length, 71);
castle.forEach((r,i) => assert.equal(r.level, i+10));
assert.deepEqual(castle.filter(r => r.badge).map(r => r.level), [45,50,55,60,65,70,75,80]);
assert.deepEqual(castle.filter(r => r.boost).map(r => r.level), [50,60,70,75,80]);
const brilliance = castle.filter(r => r.level > 40);
assert.deepEqual(["wood","stone","ruby","dragon"].map(k => sum(brilliance.map(r => r[k]))),
  [7386800000,7386800000,2081100000,14800]);

const food = load("food");
assert.equal(food.length,340);
assert.deepEqual([10,120,340].map(n => sum(food.slice(0,n))),[225,794345,591440845]);

const troops = load("troops");
assert.deepEqual(troops.map(g => g.items.length),[8,5,2]);
troops.forEach(({costs,honor},i) => {
  assert.equal(costs.length,50);
  assert.equal(sum(costs.map(r=>r.copies)),13);
  // Row 10 has a conflicting cumulative value for level 7. Sum the individual costs instead.
  assert.equal(sum(costs.slice(0,7).map(r=>r.medals)),26400 / 2**i);
  assert.equal(sum(costs.map(r=>r.medals))+honor*150,[28345400,14172700,7086350][i]);
  costs.forEach(r=>assert.equal(sum(r.steps.map(s=>s.per*s.count)),r.medals));
});

const {items, price, sets} = load("relics");
assert.equal(items.length,29);
assert.deepEqual(sets.map((_,i) => items.filter(x=>x.set===i).length),[3,3,3]);
price.forEach((ranks,j) => {
  assert.equal(ranks.length,20);
  for (const [i,r] of ranks.entries()) {
    assert.equal(r.per*5,r.full);
    assert.equal(r.total,sum(ranks.slice(0,i+1).map(x=>x.full)));
    const start=Math.floor(i/5)*5;
    assert.equal(r.tier,sum(ranks.slice(start,start+5).map(x=>x.full)));
  }
  assert.equal(ranks.at(-1).total,[1800,3130,4810][j]);
});

const {levels,stars} = load("behemoth");
// Source totals cover known amounts only. Blank cells must not become free upgrades.
assert.equal(levels.length,200);
assert.equal(levels[121].magicite,null);
assert.equal(stars.length,151);
assert.equal(stars[102].seals,null);
assert.deepEqual([sum(levels.map(r=>r.magicite)),sum(levels.map(r=>r.core)),
  sum(stars.map(r=>r.seals)),sum(stars.map(r=>r.stones))],[4770680,78000,14426,30]);

const {people,buildings,translations} = load("village");
assert.equal(people.length,62);
assert.equal(buildings.length,36);
for (const person of people) {
  if (person.building) assert(buildings.some(b=>b.name===person.building),person.name);
}
for (const entry of [...people,...buildings]) {
  for (const skill of entry.skills) {
    assert(translations[skill.name],skill.name);
    assert.equal(skill.levels.length,"building" in entry?7:6);
  }
}
console.log("Kingdom tables and image references OK");
