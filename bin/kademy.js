#!/usr/bin/env node
'use strict';
const { Store } = require('../src/store');
const courses = require('../src/repos/courses');
const { popular } = require('../src/services/catalog');
function main(argv) {
  const store = new Store();
  if (argv[0] === 'popular') {
    console.log(JSON.stringify(popular(store, Number(argv[1]) || 1, 10)));
  } else if (argv[0] === 'course' && argv[1]) {
    console.log(JSON.stringify(courses.get(store, Number(argv[1]))));
  } else {
    console.log('usage: kademy popular <orgId> | course <id>');
  }
}
main(process.argv.slice(2));
