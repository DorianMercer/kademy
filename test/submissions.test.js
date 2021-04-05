'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/submissions');

const store = new Store();
const row = repo.create(store, { assignment_id: 1, student_id: 1, points_awarded: 'sample', late: 'sample', submitted_on: 'sample' });
check(repo.get(store, row.id).id === row.id, 'submissions create/get');
check(repo.list(store).length === 1, 'submissions list');
