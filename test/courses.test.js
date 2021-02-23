'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/courses');

const store = new Store();
const row = repo.create(store, { org_id: 1, category_id: 1, instructor_id: 1, title: 'sample', slug: 'sample', level: 'sample', price_cents: 1000, status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'courses create/get');
check(repo.list(store).length === 1, 'courses list');
