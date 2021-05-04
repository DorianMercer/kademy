'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/discussions');

const store = new Store();
const row = repo.create(store, { lesson_id: 1, title: 'sample', resolved: 'sample' });
check(repo.get(store, row.id).id === row.id, 'discussions create/get');
check(repo.list(store).length === 1, 'discussions list');
