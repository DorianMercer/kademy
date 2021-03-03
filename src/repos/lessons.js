'use strict';

// Repository for `lessons`.
function create(store, data) {
  return store.insert('lessons', {
    module_id: data.module_id,
    title: data.title,
    kind: data.kind,
    duration_seconds: data.duration_seconds,
    position: data.position,
    published: data.published,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('lessons', id);
}

function list(store) {
  return store.all('lessons');
}

function byModule(store, moduleId) {
  return store.find('lessons', (l) => l.module_id === moduleId).sort((a,b)=> a.position - b.position);
}

function update(store, id, patch) {
  return store.update('lessons', id, patch);
}

function remove(store, id) {
  return store.remove('lessons', id);
}

module.exports = { create, get, list, byModule, update, remove };
