'use strict';

// Repository for `quiz_options`.
function create(store, data) {
  return store.insert('quiz_options', {
    question_id: data.question_id,
    label: data.label,
    is_correct: data.is_correct,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('quiz_options', id);
}

function list(store) {
  return store.all('quiz_options');
}

function byQuestion(store, questionId) {
  return store.find('quiz_options', (o) => o.question_id === questionId);
}

function update(store, id, patch) {
  return store.update('quiz_options', id, patch);
}

function remove(store, id) {
  return store.remove('quiz_options', id);
}

module.exports = { create, get, list, byQuestion, update, remove };
