'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/lesson_progress');

const store = new Store();
const row = repo.create(store, { enrollment_id: 1, lesson_id: 1, completed: 'sample', seconds_watched: 'sample' });
check(repo.get(store, row.id).id === row.id, 'lesson_progress create/get');
check(repo.list(store).length === 1, 'lesson_progress list');
