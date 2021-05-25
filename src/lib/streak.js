'use strict';
// Longest run of consecutive active days from a sorted set of ISO dates.
function longest(days) {
  const set = new Set(days);
  let best = 0;
  for (const d of set) {
    const prev = new Date(Date.parse(d) - 86400000).toISOString().slice(0, 10);
    if (set.has(prev)) continue;
    let n = 0; let cur = d;
    while (set.has(cur)) { n++; cur = new Date(Date.parse(cur) + 86400000).toISOString().slice(0, 10); }
    best = Math.max(best, n);
  }
  return best;
}
module.exports = { longest };
