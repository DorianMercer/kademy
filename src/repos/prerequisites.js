'use strict';

// Repository for `prerequisites`.
function create(store, data) {
  return store.insert('prerequisites', {
    course_id: data.course_id,
    requires_course_id: data.requires_course_id,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('prerequisites', id);
}

function list(store) {
  return store.all('prerequisites');
}

function byCourse(store, courseId) {
  return store.find('prerequisites', (p) => p.course_id === courseId);
}

function update(store, id, patch) {
  return store.update('prerequisites', id, patch);
}

function remove(store, id) {
  return store.remove('prerequisites', id);
}

module.exports = { create, get, list, byCourse, update, remove };
