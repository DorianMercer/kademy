'use strict';

const questions = require('../repos/quiz_questions');
const options = require('../repos/quiz_options');

// Score a quiz attempt: fraction (percentage) of questions whose chosen option is
// the correct one. `answers` maps questionId -> chosen optionId.
function score(store, quizId, answers) {
  const qs = questions.byQuiz(store, quizId);
  if (!qs.length) return 0;
  let correct = 0;
  for (const q of qs) {
    const opt = options.get(store, answers[q.id]);
    if (opt && opt.question_id === q.id && opt.is_correct) correct += 1;
  }
  return Math.round((correct / qs.length) * 1000) / 10;
}

function passed(scorePct, passPct) {
  return Number(scorePct) >= Number(passPct);
}

module.exports = { score, passed };
