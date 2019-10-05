#!/usr/bin/env node
'use strict';
const { bits } = require('../src/entropy');
const { label } = require('../src/score');
const { seconds, human } = require('../src/crack');
const pw = process.argv[2];
if (!pw) { console.log('usage: keymeter <password>'); process.exit(1); }
console.log(label(pw) + '  ' + bits(pw) + ' bits  cracks in ' + human(seconds(pw)));
