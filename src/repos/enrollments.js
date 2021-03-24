'use strict';

// Repository for `enrollments`.
function create(store, data) {
  return store.insert('enrollments', {
    course_id: data.course_id,
    student_id: data.student_id,
    status: data.status,
    enrolled_on: data.enrolled_on,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('enrollments', id);
}

function list(store) {
  return store.all('enrollments');
}

function byCourse(store, courseId) {
  return store.find('enrollments', (e) => e.course_id === courseId);
}

function forStudent(store, studentId) {
  return store.find('enrollments', (e) => e.student_id === studentId);
}

function update(store, id, patch) {
  return store.update('enrollments', id, patch);
}

function remove(store, id) {
  return store.remove('enrollments', id);
}

module.exports = { create, get, list, byCourse, forStudent, update, remove };
