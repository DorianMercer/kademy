CREATE TABLE enrollments (
  id BIGSERIAL PRIMARY KEY,
  course_id BIGINT NOT NULL REFERENCES courses(id),
  student_id BIGINT NOT NULL REFERENCES students(id),
  status TEXT NOT NULL DEFAULT 'active',
  enrolled_on DATE,
  UNIQUE (course_id, student_id)
);
