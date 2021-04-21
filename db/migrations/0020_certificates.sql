CREATE TABLE certificates (
  id BIGSERIAL PRIMARY KEY,
  enrollment_id BIGINT NOT NULL REFERENCES enrollments(id),
  serial TEXT NOT NULL UNIQUE,
  grade_pct INT NOT NULL,
  issued_on DATE
);
