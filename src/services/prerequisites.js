'use strict';

const prereqs = require('../repos/prerequisites');
const enrollments = require('../repos/enrollments');

// Every prerequisite course, transitively (depth-first, cycle-guarded).
function allPrereqs(store, courseId) {
  const out = [];
  const seen = new Set();
  const stack = prereqs.byCourse(store, courseId).map((p) => p.requires_course_id);
  while (stack.length) {
    const id = stack.pop();
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(id);
    for (const p of prereqs.byCourse(store, id)) stack.push(p.requires_course_id);
  }
  return out;
}

// A student may enrol only once every prerequisite course is completed.
function canEnroll(store, studentId, courseId) {
  const need = allPrereqs(store, courseId);
  const done = new Set(
    enrollments.forStudent(store, studentId)
      .filter((e) => e.status === 'completed')
      .map((e) => e.course_id),
  );
  const missing = need.filter((id) => !done.has(id));
  return { ok: missing.length === 0, missing };
}

// Kahn topological order over a set of courses by their prerequisite edges;
// returns null if the selection contains a cycle.
function learningPath(store, courseIds) {
  const set = new Set(courseIds);
  const indeg = {};
  const adj = {};
  courseIds.forEach((c) => { indeg[c] = 0; adj[c] = []; });
  for (const c of courseIds) {
    for (const p of prereqs.byCourse(store, c)) {
      if (set.has(p.requires_course_id)) { adj[p.requires_course_id].push(c); indeg[c] += 1; }
    }
  }
  const queue = courseIds.filter((c) => indeg[c] === 0);
  const order = [];
  while (queue.length) {
    const c = queue.shift();
    order.push(c);
    for (const n of adj[c]) if ((indeg[n] -= 1) === 0) queue.push(n);
  }
  return order.length === courseIds.length ? order : null;
}

module.exports = { allPrereqs, canEnroll, learningPath };
