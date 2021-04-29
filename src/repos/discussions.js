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

function list(store) {
  return store.all('discussions');
}

function byLesson(store, lessonId) {
  return store.find('discussions', (d) => d.lesson_id === lessonId);
}

module.exports = { create, get, list, byLesson };
