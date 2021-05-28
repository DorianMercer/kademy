'use strict';
function badge(pct) { if (pct >= 100) return 'complete'; if (pct >= 50) return 'in-progress'; if (pct > 0) return 'started'; return 'not-started'; }
module.exports = { badge };
