'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/quiz_questions');

const store = new Store();
const row = repo.create(store, { quiz_id: 1, prompt: 'sample', position: 'sample' });
check(repo.get(store, row.id).id === row.id, 'quiz_questions create/get');
check(repo.list(store).length === 1, 'quiz_questions list');
