'use strict';

// Longest run of the same character in a row (e.g. 'aaaa' -> 4).
function maxRepeat(pw) {
  if (!pw.length) return 0;
  let best = 1;
  let run = 1;
  for (let i = 1; i < pw.length; i++) {
    if (pw[i] === pw[i - 1]) { run += 1; best = Math.max(best, run); } else { run = 1; }
  }
  return best;
}

// Longest ascending or descending character sequence (e.g. 'abcd' or '4321').
function maxSequence(pw) {
  if (!pw.length) return 0;
  let best = 1;
  let asc = 1;
  let desc = 1;
  for (let i = 1; i < pw.length; i++) {
    const d = pw.charCodeAt(i) - pw.charCodeAt(i - 1);
    if (d === 1) { asc += 1; desc = 1; } else if (d === -1) { desc += 1; asc = 1; } else { asc = 1; desc = 1; }
    best = Math.max(best, asc, desc);
  }
  return best;
}

// Human-readable weaknesses to surface as feedback.
function warnings(pw) {
  const w = [];
  if (pw.length < 12) w.push('Use at least 12 characters');
  if (maxRepeat(pw) >= 3) w.push('Avoid repeated characters');
  if (maxSequence(pw) >= 4) w.push('Avoid sequences like abcd or 1234');
  if (/^[0-9]+$/.test(pw)) w.push('Digits only is easy to guess');
  if (/^[a-z]+$/.test(pw)) w.push('Add capitals, digits or symbols');
  return w;
}

module.exports = { maxRepeat, maxSequence, warnings };
