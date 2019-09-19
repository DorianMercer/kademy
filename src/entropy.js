'use strict';

const { poolSize } = require('./charset');
const { maxRepeat, maxSequence } = require('./patterns');

// Naive entropy: length x log2(pool). An upper bound before penalties.
function rawBits(pw) {
  const p = poolSize(pw);
  return p ? pw.length * Math.log2(p) : 0;
}

// Entropy after penalising repeats and sequences (which shrink the real search space).
function bits(pw) {
  let b = rawBits(pw);
  const rep = maxRepeat(pw);
  const seq = maxSequence(pw);
  if (rep >= 3) b *= 1 - Math.min(0.4, (rep - 2) * 0.12);
  if (seq >= 4) b *= 1 - Math.min(0.4, (seq - 3) * 0.12);
  return Math.round(b * 10) / 10;
}

module.exports = { rawBits, bits };
