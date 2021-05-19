'use strict';
// Round a rating to the nearest half-star for display.
function halfStar(r) { return Math.round(r * 2) / 2; }
module.exports = { halfStar };
