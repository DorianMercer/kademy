'use strict';

// Repository for `categories`.
function create(store, data) {
  return store.insert('categories', {
    org_id: data.org_id,
    name: data.name,
    slug: data.slug,
    color: data.color,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('categories', id);
}

function list(store) {
  return store.all('categories');
}

function byOrg(store, orgId) {
  return store.find('categories', (c) => c.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('categories', id, patch);
}

function remove(store, id) {
  return store.remove('categories', id);
}

module.exports = { create, get, list, byOrg, update, remove };
