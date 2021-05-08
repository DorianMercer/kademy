'use strict';

const modules = require('../repos/modules');
const lessons = require('../repos/lessons');
const progress = require('../repos/lesson_progress');

// Every published lesson in a course, module order then lesson order.
function courseLessons(store, courseId) {
  let out = [];
  for (const m of modules.byCourse(store, courseId)) {
    out = out.concat(lessons.byModule(store, m.id).filter((l) => l.published));
  }
  return out;
}

// Percentage of a course's published lessons an enrollment has completed.
function completion(store, enrollment) {
  const all = courseLessons(store, enrollment.course_id);
  if (!all.length) return 0;
  const lessonIds = new Set(all.map((l) => l.id));
  const done = progress.byEnrollment(store, enrollment.id)
    .filter((p) => p.completed && lessonIds.has(p.lesson_id)).length;
  return Math.round((done / all.length) * 1000) / 10;
}

module.exports = { courseLessons, completion };
