'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/discussion_posts');

const store = new Store();
const row = repo.create(store, { discussion_id: 1, author: 'sample', body: 'sample' });
check(repo.get(store, row.id).id === row.id, 'discussion_posts create/get');
check(repo.list(store).length === 1, 'discussion_posts list');
