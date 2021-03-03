'use strict';

// Repository for `lesson_resources`.
function create(store, data) {
  return store.insert('lesson_resources', {
    lesson_id: data.lesson_id,
    name: data.name,
    url: data.url,
    kind: data.kind,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('lesson_resources', id);
}

function list(store) {
  return store.all('lesson_resources');
}

function byLesson(store, lessonId) {
  return store.find('lesson_resources', (r) => r.lesson_id === lessonId);
}

function update(store, id, patch) {
  return store.update('lesson_resources', id, patch);
}

function remove(store, id) {
  return store.remove('lesson_resources', id);
}

module.exports = { create, get, list, byLesson, update, remove };
