CREATE TABLE quiz_questions (
  id BIGSERIAL PRIMARY KEY,
  quiz_id BIGINT NOT NULL REFERENCES quizzes(id),
  prompt TEXT NOT NULL,
  position INT NOT NULL DEFAULT 0
);
