'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/payments');

const store = new Store();
const row = repo.create(store, { enrollment_id: 1, amount_cents: 1000, coupon_id: 1, status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'payments create/get');
check(repo.list(store).length === 1, 'payments list');
