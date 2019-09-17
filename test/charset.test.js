'use strict';
const assert = require('assert');
const { poolSize, classes } = require('../src/charset');
assert.strictEqual(poolSize('abc'), 26);
assert.strictEqual(poolSize('Abc1!'), 26 + 26 + 10 + 33);
assert.strictEqual(poolSize(''), 0);
assert.deepStrictEqual(classes('Ab1!'), { lower: true, upper: true, digit: true, symbol: true });
console.log('  charset ok');
