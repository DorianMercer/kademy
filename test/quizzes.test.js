'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/quizzes');

const store = new Store();
const row = repo.create(store, { module_id: 1, title: 'sample', pass_pct: 'sample' });
check(repo.get(store, row.id).id === row.id, 'quizzes create/get');
check(repo.list(store).length === 1, 'quizzes list');
