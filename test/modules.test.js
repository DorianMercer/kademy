'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/modules');

const store = new Store();
const row = repo.create(store, { course_id: 1, title: 'sample', position: 'sample' });
check(repo.get(store, row.id).id === row.id, 'modules create/get');
check(repo.list(store).length === 1, 'modules list');
