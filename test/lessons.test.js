'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/lessons');

const store = new Store();
const row = repo.create(store, { module_id: 1, title: 'sample', kind: 'sample', duration_seconds: 'sample', position: 'sample', published: 'sample' });
check(repo.get(store, row.id).id === row.id, 'lessons create/get');
check(repo.list(store).length === 1, 'lessons list');
