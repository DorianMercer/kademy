'use strict';
// The first not-yet-completed lesson id, given ordered lessons and a done-set.
function next(lessons, doneIds) { const done = new Set(doneIds); const l = lessons.find((x) => !done.has(x.id)); return l ? l.id : null; }
module.exports = { next };
