'use strict';

// Repository for `assignment_categories`.
function create(store, data) {
  return store.insert('assignment_categories', {
    course_id: data.course_id,
    name: data.name,
    weight_pct: data.weight_pct,
    drop_lowest: data.drop_lowest,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('assignment_categories', id);
}

function list(store) {
  return store.all('assignment_categories');
}

function byCourse(store, courseId) {
  return store.find('assignment_categories', (c) => c.course_id === courseId);
}

function update(store, id, patch) {
  return store.update('assignment_categories', id, patch);
}

function remove(store, id) {
  return store.remove('assignment_categories', id);
}

module.exports = { create, get, list, byCourse, update, remove };
