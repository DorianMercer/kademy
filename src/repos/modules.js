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

function byCourse(store, courseId) {
  return store.find('modules', (m) => m.course_id === courseId).sort((a,b)=> a.position - b.position);
}

function update(store, id, patch) {
  return store.update('modules', id, patch);
}

function remove(store, id) {
  return store.remove('modules', id);
}

module.exports = { create, get, list, byCourse, update, remove };
