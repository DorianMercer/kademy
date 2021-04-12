CREATE TABLE reviews (
  id BIGSERIAL PRIMARY KEY,
  course_id BIGINT NOT NULL REFERENCES courses(id),
  student_id BIGINT NOT NULL REFERENCES students(id),
  stars INT NOT NULL,
  body TEXT
);
