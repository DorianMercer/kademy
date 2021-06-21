# kademy

An **online-learning platform**: a course **marketplace**, a full **LMS** (modules,
lessons, progress), a **weighted gradebook**, quizzes, **prerequisite-gated learning
paths** and **completion certificates**.

## Architecture
Layered Node.js on a narrow in-memory `Store` (tests run with no DB). The gradebook,
progress, prerequisite and certificate logic is pure and unit-tested.

```
src/
  repos/       one repository per table (25 tables)
  services/    gradebook, progress, prerequisites, certificates, quiz, catalog, pricing
  lib/         durations, slugs, grades, streaks, cohorts, ...
  http/        Express API
web/            catalog, course player, gradebook, dashboard
```

## Highlights
- **Weighted gradebook**: category weights + drop-lowest + late penalties
- **Learning paths**: transitive prerequisites (DFS) + Kahn topological order
- **Progress & certificates**: completion % gates a passing-grade certificate
- **Quiz scoring**, catalog ranking, coupon pricing

## Run
```
npm install
node scripts/seed.js
npm test
```

## Screenshots

| Catalog | Course player |
|---------|---------------|
| ![catalog](docs/screenshots/catalog.png) | ![player](docs/screenshots/player.png) |

| Gradebook | Instructor dashboard |
|-----------|----------------------|
| ![gradebook](docs/screenshots/gradebook.png) | ![dashboard](docs/screenshots/dashboard.png) |
