'use strict';

// Repository for `lesson_progress`.
function create(store, data) {
  return store.insert('lesson_progress', {
    enrollment_id: data.enrollment_id,
    lesson_id: data.lesson_id,
    completed: data.completed,
    seconds_watched: data.seconds_watched,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('lesson_progress', id);
}

function list(store) {
  return store.all('lesson_progress');
}

function byEnrollment(store, enrollmentId) {
  return store.find('lesson_progress', (p) => p.enrollment_id === enrollmentId);
}

function update(store, id, patch) {
  return store.update('lesson_progress', id, patch);
}

function remove(store, id) {
  return store.remove('lesson_progress', id);
}

module.exports = { create, get, list, byEnrollment, update, remove };
