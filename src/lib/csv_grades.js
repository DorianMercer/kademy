'use strict';
// Export a gradebook to CSV rows.
function toCsv(rows) { return ['student,grade'].concat(rows.map((r) => r.student + ',' + r.grade)).join('\n'); }
module.exports = { toCsv };
