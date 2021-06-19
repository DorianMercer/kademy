# 0002 - Prerequisite topological ordering

## Status
Accepted

## Decision
Learning paths are ordered by a Kahn topological sort over prerequisite edges; cycles
return null.

## Consequences
Unlock order is deterministic and cycle-safe.
