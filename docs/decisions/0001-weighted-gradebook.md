# 0001 - Weighted gradebook with drop-lowest

## Status
Accepted

## Decision
Course grades are the weight-normalised sum of category grades; each category drops its
N lowest scores before averaging.

## Consequences
Instructors can weight categories and forgive a bad assignment without special cases.
