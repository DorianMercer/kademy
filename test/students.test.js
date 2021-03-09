'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/students');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', email: 'sample', country: 'sample' });
check(repo.get(store, row.id).id === row.id, 'students create/get');
check(repo.list(store).length === 1, 'students list');
