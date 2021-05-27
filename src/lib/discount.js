'use strict';
function save(base, discounted) { return base ? Math.round(((base - discounted) / base) * 100) : 0; }
module.exports = { save };
