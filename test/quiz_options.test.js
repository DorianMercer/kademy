'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/quiz_options');

const store = new Store();
const row = repo.create(store, { question_id: 1, label: 'sample', is_correct: 'sample' });
check(repo.get(store, row.id).id === row.id, 'quiz_options create/get');
check(repo.list(store).length === 1, 'quiz_options list');
