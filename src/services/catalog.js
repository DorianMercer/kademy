'use strict';

const reviews = require('../repos/reviews');
const enrollments = require('../repos/enrollments');
const courses = require('../repos/courses');

// Mean star rating for a course (0 when unreviewed).
function rating(store, courseId) {
  const rs = reviews.byCourse(store, courseId);
  if (!rs.length) return 0;
  return Math.round((rs.reduce((a, r) => a + Number(r.stars), 0) / rs.length) * 10) / 10;
}

function enrollmentCount(store, courseId) {
  return enrollments.byCourse(store, courseId).length;
}

// Rank an org's published courses by enrollment, then rating.
function popular(store, orgId, limit) {
  return courses.byOrg(store, orgId)
    .filter((c) => c.status === 'published')
    .map((c) => ({ course: c, enrollments: enrollmentCount(store, c.id), rating: rating(store, c.id) }))
    .sort((a, b) => b.enrollments - a.enrollments || b.rating - a.rating)
    .slice(0, limit || 10);
}

module.exports = { rating, enrollmentCount, popular };
