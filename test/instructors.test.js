'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/instructors');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', email: 'sample', headline: 'sample', bio: 'sample' });
check(repo.get(store, row.id).id === row.id, 'instructors create/get');
check(repo.list(store).length === 1, 'instructors list');
