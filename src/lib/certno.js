'use strict';
function serial(enrollmentId, year) { return 'KDM-' + (year || 2021) + '-' + String(enrollmentId).padStart(6, '0'); }
module.exports = { serial };
