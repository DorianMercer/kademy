CREATE TABLE coupons (
  id BIGSERIAL PRIMARY KEY,
  course_id BIGINT REFERENCES courses(id),
  code TEXT NOT NULL UNIQUE,
  percent_off INT NOT NULL DEFAULT 0,
  max_redemptions INT,
  times_redeemed INT NOT NULL DEFAULT 0
);
