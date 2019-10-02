'use strict';

const { bits } = require('./entropy');

// Average guesses to crack = 2^(bits-1); time = guesses / attacker rate.
function seconds(pw, guessesPerSec) {
  const rate = guessesPerSec || 1e10; // 10B/s: a fast offline GPU attack
  return Math.pow(2, Math.max(0, bits(pw) - 1)) / rate;
}

const UNITS = [['second', 1], ['minute', 60], ['hour', 3600], ['day', 86400], ['month', 2629800], ['year', 31557600], ['century', 3155760000]];

// A friendly crack-time string.
function human(sec) {
  if (sec < 1) return 'instantly';
  for (let i = UNITS.length - 1; i >= 0; i--) {
    if (sec >= UNITS[i][1]) {
      const v = Math.round(sec / UNITS[i][1]);
      if (UNITS[i][0] === 'century' && v >= 100) return 'eons';
      return v + ' ' + UNITS[i][0] + (v === 1 ? '' : 's');
    }
  }
  return 'instantly';
}

module.exports = { seconds, human };
