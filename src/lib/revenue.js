'use strict';
function total(payments) { return payments.filter((p) => p.status === 'paid').reduce((a, p) => a + Number(p.amount_cents), 0); }
module.exports = { total };
