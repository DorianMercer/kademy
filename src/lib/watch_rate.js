'use strict';
// Fraction of a lesson watched.
function rate(secondsWatched, durationSeconds) { return durationSeconds ? Math.min(1, secondsWatched / durationSeconds) : 0; }
module.exports = { rate };
