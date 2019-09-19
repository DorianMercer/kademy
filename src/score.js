'use strict';

const { bits } = require('./entropy');

const LABELS = ['Very weak', 'Weak', 'Fair', 'Strong', 'Very strong'];

// A 0-4 strength score from entropy bits.
function score(pw) {
  const b = bits(pw);
  if (b < 28) return 0;
  if (b < 36) return 1;
  if (b < 60) return 2;
  if (b < 128) return 3;
  return 4;
}

function label(pw) {
  return LABELS[score(pw)];
}

module.exports = { LABELS, score, label };
