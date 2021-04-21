'use strict';

// Repository for `reviews`.
function create(store, data) {
  return store.insert('reviews', {
    course_id: data.course_id,
    student_id: data.student_id,
    stars: data.stars,
    body: data.body,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('reviews', id);
}

function list(store) {
  return store.all('reviews');
}

function byCourse(store, courseId) {
  return store.find('reviews', (r) => r.course_id === courseId);
}

function update(store, id, patch) {
  return store.update('reviews', id, patch);
}

function remove(store, id) {
  return store.remove('reviews', id);
}

module.exports = { create, get, list, byCourse, update, remove };
