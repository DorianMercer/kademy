'use strict';
const assert = require('assert');
const { score, label, LABELS } = require('../src/score');
assert.strictEqual(score('a'), 0);
assert.strictEqual(label('a'), 'Very weak');
assert.strictEqual(score('correcthorsebatterystaple9!X'), 4);
assert.ok(score('Sh0rt!') <= 2, 'short mixed password is not strong');
assert.strictEqual(LABELS.length, 5);
console.log('  score ok');
