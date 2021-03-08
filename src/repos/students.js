'use strict';

// Repository for `students`.
function create(store, data) {
  return store.insert('students', {
    org_id: data.org_id,
    name: data.name,
    email: data.email,
    country: data.country,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('students', id);
}

function list(store) {
  return store.all('students');
}

function byOrg(store, orgId) {
  return store.find('students', (s) => s.org_id === orgId);
}

function byEmail(store, email) {
  return store.findOne('students', (s) => s.email === email);
}

function update(store, id, patch) {
  return store.update('students', id, patch);
}

function remove(store, id) {
  return store.remove('students', id);
}

module.exports = { create, get, list, byOrg, byEmail, update, remove };
