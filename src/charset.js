'use strict';

// The size of the character pool a password draws from (bigger = more entropy per char).
function poolSize(pw) {
  let p = 0;
  if (/[a-z]/.test(pw)) p += 26;
  if (/[A-Z]/.test(pw)) p += 26;
  if (/[0-9]/.test(pw)) p += 10;
  if (/[^a-zA-Z0-9\s]/.test(pw)) p += 33;
  if (/\s/.test(pw)) p += 1;
  return p;
}

// Which character classes are present.
function classes(pw) {
  return {
    lower: /[a-z]/.test(pw),
    upper: /[A-Z]/.test(pw),
    digit: /[0-9]/.test(pw),
    symbol: /[^a-zA-Z0-9\s]/.test(pw),
  };
}

module.exports = { poolSize, classes };
