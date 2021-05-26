'use strict';
function valid(email) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(email)); }
module.exports = { valid };
