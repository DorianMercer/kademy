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

module.exports = { create, get, list };
