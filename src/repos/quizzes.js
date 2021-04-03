'use strict';

// Repository for `quizzes`.
function create(store, data) {
  return store.insert('quizzes', {
    module_id: data.module_id,
    title: data.title,
    pass_pct: data.pass_pct,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('quizzes', id);
}

function list(store) {
  return store.all('quizzes');
}

function byModule(store, moduleId) {
  return store.find('quizzes', (q) => q.module_id === moduleId);
}

function update(store, id, patch) {
  return store.update('quizzes', id, patch);
}

function remove(store, id) {
  return store.remove('quizzes', id);
}

module.exports = { create, get, list, byModule, update, remove };
