'use strict';

// Repository for `modules`.
function create(store, data) {
  return store.insert('modules', {
    course_id: data.course_id,
    title: data.title,
    position: data.position,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('modules', id);
}

function list(store) {
  return store.all('modules');
}

module.exports = { create, get, list };
