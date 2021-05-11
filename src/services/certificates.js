'use strict';

const { completion } = require('./progress');
const { courseGrade } = require('./gradebook');
const certificates = require('../repos/certificates');

const PASS = 0.7;

// Eligible once the course is fully completed AND the weighted grade passes.
function eligible(store, enrollment) {
  return completion(store, enrollment) >= 100
    && courseGrade(store, enrollment.course_id, enrollment.student_id) >= PASS;
}

// Issue a certificate (idempotent per enrollment); null when not yet eligible.
function issue(store, enrollment, issuedOn) {
  if (!eligible(store, enrollment)) return null;
  const existing = certificates.byEnrollment(store, enrollment.id)[0];
  if (existing) return existing;
  const grade = courseGrade(store, enrollment.course_id, enrollment.student_id);
  return certificates.create(store, {
    enrollment_id: enrollment.id,
    serial: 'CERT-' + enrollment.id,
    grade_pct: Math.round(grade * 100),
    issued_on: issuedOn || null,
  });
}

module.exports = { PASS, eligible, issue };
