'use strict';

// Repository for `discussions`.
function create(store, data) {
  return store.insert('discussions', {
    lesson_id: data.lesson_id,
    title: data.title,
    resolved: data.resolved,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('discussions', id);
}

module.exports = { create, get };
