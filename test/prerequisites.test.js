'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/prerequisites');

const store = new Store();
const row = repo.create(store, { course_id: 1, requires_course_id: 1 });
check(repo.get(store, row.id).id === row.id, 'prerequisites create/get');
check(repo.list(store).length === 1, 'prerequisites list');
