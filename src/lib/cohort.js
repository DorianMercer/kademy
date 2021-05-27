'use strict';
// Group enrolments into monthly cohorts by enrolment date.
function cohorts(enrollments) { const g = {}; for (const e of enrollments) { const k = (e.enrolled_on || '').slice(0, 7); if (k) g[k] = (g[k] || 0) + 1; } return g; }
module.exports = { cohorts };
