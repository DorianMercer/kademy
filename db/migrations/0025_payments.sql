CREATE TABLE payments (
  id BIGSERIAL PRIMARY KEY,
  enrollment_id BIGINT NOT NULL REFERENCES enrollments(id),
  amount_cents BIGINT NOT NULL,
  coupon_id BIGINT REFERENCES coupons(id),
  status TEXT NOT NULL DEFAULT 'paid'
);
