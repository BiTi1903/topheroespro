// Node 22.18+ · node scripts/check-recruitment.mjs
import assert from "node:assert/strict";
import { groups, rate, recruit } from "../src/app/cong-cu/chieu-mo/pool.ts";

const counts = new Map();
const reached = new Set();
// Sweep the 1,000 group/item buckets and choose every possible hero within each group.
for (let bucket = 0; bucket < 1000; bucket++) {
  const group = groups[bucket < 30 ? 0 : bucket < 139 ? 1 : bucket < 769 ? 2 : 3];
  const choices = group.tier === "item" ? 1 : group.rewards.filter((r) => !r.locked).length;
  for (let i = 0; i < choices; i++) {
    const rolls = [(bucket + 0.5) / 1000, (i + 0.5) / choices];
    const reward = recruit(() => rolls.shift());
    assert(group.rewards.includes(reward));
    assert(!reward.locked);
    reached.add(reward.vi);
    if (!i) {
      const key = reward.faction ? group.tier : reward.vi;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
}
assert.equal(reached.size, 36);
assert.deepEqual([...counts.values()], [30, 109, 630, 60, 59, 112]);
assert.deepEqual(
  groups.flatMap((g) => [...new Set(g.rewards.filter((r) => !r.locked).map((r) => rate(g, r)))]),
  ["0.16%", "1.36%", "10.50%", "6.00%", "5.90%", "11.20%"],
);
