'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/assignment_categories');

const store = new Store();
const row = repo.create(store, { course_id: 1, name: 'sample', weight_pct: 'sample', drop_lowest: 'sample' });
check(repo.get(store, row.id).id === row.id, 'assignment_categories create/get');
check(repo.list(store).length === 1, 'assignment_categories list');
