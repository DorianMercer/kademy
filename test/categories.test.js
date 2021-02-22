'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/categories');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', slug: 'sample', color: 'sample' });
check(repo.get(store, row.id).id === row.id, 'categories create/get');
check(repo.list(store).length === 1, 'categories list');
