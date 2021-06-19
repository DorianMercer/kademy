# Learning paths

`prerequisites(course, requires_course)` is a self-reference on courses. `allPrereqs`
walks it transitively (DFS, cycle-guarded); `canEnroll` requires every prerequisite to
be completed; `learningPath` returns a Kahn topological order (or null on a cycle).
