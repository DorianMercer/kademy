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

module.exports = { create, get };
