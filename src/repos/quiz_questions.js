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

module.exports = { create, get };
