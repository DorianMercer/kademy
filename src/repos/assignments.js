'use strict';

// Repository for `assignments`.
function create(store, data) {
  return store.insert('assignments', {
    course_id: data.course_id,
    category_id: data.category_id,
    title: data.title,
    points: data.points,
    late_penalty_pct: data.late_penalty_pct,
    due_on: data.due_on,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('assignments', id);
}

function list(store) {
  return store.all('assignments');
}

function byCourse(store, courseId) {
  return store.find('assignments', (a) => a.course_id === courseId);
}

function byCategory(store, categoryId) {
  return store.find('assignments', (a) => a.category_id === categoryId);
}

function update(store, id, patch) {
  return store.update('assignments', id, patch);
}

function remove(store, id) {
  return store.remove('assignments', id);
}

module.exports = { create, get, list, byCourse, byCategory, update, remove };
