'use strict';
const { Store } = require('../src/store');
const organizations = require('../src/repos/organizations');
const categories = require('../src/repos/categories');
function seed(store) {
  store = store || new Store();
  const org = organizations.create(store, { name: 'Kademy Academy', slug: 'kademy', plan: 'team' });
  ['Development', 'Design', 'Data', 'Business', 'Marketing'].forEach((n, i) =>
    categories.create(store, { org_id: org.id, name: n, slug: n.toLowerCase(), color: ['#7c3aed', '#ec4899', '#0ea5e9', '#f59e0b', '#10b981'][i] }));
  return store;
}
module.exports = { seed };
if (require.main === module) { seed(); console.log('seeded demo academy'); }
