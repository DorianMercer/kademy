'use strict';
function price(cents) { return cents === 0 ? 'Free' : '$' + (cents / 100).toFixed(2); }
module.exports = { price };
