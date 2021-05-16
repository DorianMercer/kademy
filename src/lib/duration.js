'use strict';
// Human duration from seconds: 3725 -> '1h 2m'.
function human(sec) { const h = Math.floor(sec / 3600); const m = Math.round((sec % 3600) / 60); return (h ? h + 'h ' : '') + m + 'm'; }
module.exports = { human };
