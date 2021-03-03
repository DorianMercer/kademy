'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/lesson_resources');

const store = new Store();
const row = repo.create(store, { lesson_id: 1, name: 'sample', url: 'sample', kind: 'sample' });
check(repo.get(store, row.id).id === row.id, 'lesson_resources create/get');
check(repo.list(store).length === 1, 'lesson_resources list');
