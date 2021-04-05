'use strict';

// Repository for `quiz_questions`.
function create(store, data) {
  return store.insert('quiz_questions', {
    quiz_id: data.quiz_id,
    prompt: data.prompt,
    position: data.position,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('quiz_questions', id);
}

function list(store) {
  return store.all('quiz_questions');
}

function byQuiz(store, quizId) {
  return store.find('quiz_questions', (q) => q.quiz_id === quizId).sort((a,b)=> a.position - b.position);
}

function update(store, id, patch) {
  return store.update('quiz_questions', id, patch);
}

function remove(store, id) {
  return store.remove('quiz_questions', id);
}

module.exports = { create, get, list, byQuiz, update, remove };
