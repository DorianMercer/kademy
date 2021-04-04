'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/assignments');

const store = new Store();
const row = repo.create(store, { course_id: 1, category_id: 1, title: 'sample', points: 'sample', late_penalty_pct: 'sample', due_on: 'sample' });
check(repo.get(store, row.id).id === row.id, 'assignments create/get');
check(repo.list(store).length === 1, 'assignments list');
