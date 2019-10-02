'use strict';
const assert = require('assert');
const { seconds, human } = require('../src/crack');
assert.strictEqual(human(0.5), 'instantly');
assert.strictEqual(human(7200), '2 hours');
assert.strictEqual(human(1), '1 second');
assert.ok(seconds('correcthorsebatterystaple9!X') > seconds('abc'), 'stronger takes longer');
console.log('  crack ok');
