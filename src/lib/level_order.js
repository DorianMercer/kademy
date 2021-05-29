'use strict';
const ORDER = { beginner: 0, intermediate: 1, advanced: 2 };
function rank(level) { return ORDER[level] == null ? 99 : ORDER[level]; }
module.exports = { ORDER, rank };
