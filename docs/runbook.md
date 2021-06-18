# Runbook

## A grade looks wrong
Check the category `weight_pct` and `drop_lowest`, and each assignment's `points` and
`late_penalty_pct`; `courseGrade()` reproduces the maths deterministically.

## A certificate did not issue
`eligible()` requires completion === 100 and grade >= 0.70. Check lesson_progress and
the gradebook.
