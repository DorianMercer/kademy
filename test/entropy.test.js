'use strict';
const assert = require('assert');
const { rawBits, bits } = require('../src/entropy');
assert.ok(Math.abs(rawBits('abc') - 3 * Math.log2(26)) < 1e-9, 'raw = len*log2(pool)');
assert.strictEqual(rawBits(''), 0);
assert.ok(bits('aaaaaaaa') < rawBits('aaaaaaaa'), 'repeats are penalised');
assert.ok(bits('abcdefgh') < rawBits('abcdefgh'), 'sequences are penalised');
assert.ok(bits('Tr0ub4dour&3xtra') > bits('password'), 'a complex password scores higher');
console.log('  entropy ok');
