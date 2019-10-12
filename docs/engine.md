# Engine

- `charset` character pool + classes present
- `patterns` longest repeat / sequence + warnings
- `entropy` bits = length x log2(pool), penalised for patterns
- `score` 0-4 strength; `crack` guess-count time estimate

Pure and unit-tested with `node test/run.js`.
