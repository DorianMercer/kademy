'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/enrollments');

const store = new Store();
const row = repo.create(store, { course_id: 1, student_id: 1, status: 'sample', enrolled_on: 'sample' });
check(repo.get(store, row.id).id === row.id, 'enrollments create/get');
check(repo.list(store).length === 1, 'enrollments list');
