# Architecture

`http` -> `services` -> `repos` -> `store`. The gradebook, progress, prerequisite,
certificate and quiz logic are pure functions unit-tested without a DB; the HTTP layer
and CLI are thin wrappers.
