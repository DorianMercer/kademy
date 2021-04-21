'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/certificates');

const store = new Store();
const row = repo.create(store, { enrollment_id: 1, serial: 'sample', grade_pct: 'sample', issued_on: 'sample' });
check(repo.get(store, row.id).id === row.id, 'certificates create/get');
check(repo.list(store).length === 1, 'certificates list');
