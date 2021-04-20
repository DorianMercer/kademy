'use strict';

// Repository for `quiz_attempts`.
function create(store, data) {
  return store.insert('quiz_attempts', {
    quiz_id: data.quiz_id,
    student_id: data.student_id,
    score_pct: data.score_pct,
    passed: data.passed,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('quiz_attempts', id);
}

function list(store) {
  return store.all('quiz_attempts');
}

function byStudent(store, studentId) {
  return store.find('quiz_attempts', (a) => a.student_id === studentId);
}

function update(store, id, patch) {
  return store.update('quiz_attempts', id, patch);
}

function remove(store, id) {
  return store.remove('quiz_attempts', id);
}

module.exports = { create, get, list, byStudent, update, remove };
