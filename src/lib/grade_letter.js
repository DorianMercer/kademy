'use strict';
// Map a 0..1 grade to a letter.
function letter(g) { const p = g * 100; if (p >= 90) return 'A'; if (p >= 80) return 'B'; if (p >= 70) return 'C'; if (p >= 60) return 'D'; return 'F'; }
module.exports = { letter };
