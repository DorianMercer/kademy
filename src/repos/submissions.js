'use strict';

// Repository for `submissions`.
function create(store, data) {
  return store.insert('submissions', {
    assignment_id: data.assignment_id,
    student_id: data.student_id,
    points_awarded: data.points_awarded,
    late: data.late,
    submitted_on: data.submitted_on,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('submissions', id);
}

function list(store) {
  return store.all('submissions');
}

function byAssignment(store, assignmentId) {
  return store.find('submissions', (s) => s.assignment_id === assignmentId);
}

function byStudent(store, studentId) {
  return store.find('submissions', (s) => s.student_id === studentId);
}

function update(store, id, patch) {
  return store.update('submissions', id, patch);
}

function remove(store, id) {
  return store.remove('submissions', id);
}

module.exports = { create, get, list, byAssignment, byStudent, update, remove };
