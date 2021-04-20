'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/quiz_attempts');

const store = new Store();
const row = repo.create(store, { quiz_id: 1, student_id: 1, score_pct: 'sample', passed: 'sample' });
check(repo.get(store, row.id).id === row.id, 'quiz_attempts create/get');
check(repo.list(store).length === 1, 'quiz_attempts list');
