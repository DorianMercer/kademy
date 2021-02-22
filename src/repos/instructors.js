'use strict';

// Repository for `instructors`.
function create(store, data) {
  return store.insert('instructors', {
    org_id: data.org_id,
    name: data.name,
    email: data.email,
    headline: data.headline,
    bio: data.bio,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('instructors', id);
}

function list(store) {
  return store.all('instructors');
}

function byOrg(store, orgId) {
  return store.find('instructors', (i) => i.org_id === orgId);
}

function byEmail(store, email) {
  return store.findOne('instructors', (i) => i.email === email);
}

function update(store, id, patch) {
  return store.update('instructors', id, patch);
}

function remove(store, id) {
  return store.remove('instructors', id);
}

module.exports = { create, get, list, byOrg, byEmail, update, remove };
