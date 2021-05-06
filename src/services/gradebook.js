'use strict';

const categories = require('../repos/assignment_categories');
const assignments = require('../repos/assignments');
const submissions = require('../repos/submissions');

// One submission as a 0..1 fraction of the assignment's points, minus a flat late
// penalty (fraction of full credit) when it was handed in late.
function submissionScore(sub, assignment) {
  const raw = Number(assignment.points) ? Number(sub.points_awarded) / Number(assignment.points) : 0;
  const penalty = sub.late ? Number(assignment.late_penalty_pct || 0) / 100 : 0;
  return Math.max(0, Math.min(1, raw) - penalty);
}

// A category's grade: the mean of its assignment fractions AFTER dropping the N
// lowest (a missing submission counts as zero, so it is dropped first).
function categoryGrade(store, categoryId, studentId) {
  const cat = categories.get(store, categoryId);
  const scores = assignments.byCategory(store, categoryId).map((a) => {
    const sub = submissions.byAssignment(store, a.id).find((s) => s.student_id === studentId);
    return sub ? submissionScore(sub, a) : 0;
  });
  scores.sort((x, y) => x - y);
  const drop = Math.min(Number((cat && cat.drop_lowest) || 0), Math.max(0, scores.length - 1));
  const kept = scores.slice(drop);
  if (!kept.length) return 0;
  return kept.reduce((s, v) => s + v, 0) / kept.length;
}

// Course grade (0..1): the weight-normalised sum of category grades.
function courseGrade(store, courseId, studentId) {
  const cats = categories.byCourse(store, courseId);
  const total = cats.reduce((s, c) => s + Number(c.weight_pct), 0) || 1;
  let g = 0;
  for (const c of cats) g += categoryGrade(store, c.id, studentId) * (Number(c.weight_pct) / total);
  return Math.round(g * 10000) / 10000;
}

module.exports = { submissionScore, categoryGrade, courseGrade };
