# keymeter

A dependency-free **password strength & entropy meter**. Character-pool entropy, penalties
for repeats and sequences, a 0-4 strength score and a crack-time estimate &mdash;
framework-free, runs in the browser and in Node.

```js
const { bits, score, label, seconds, human } = require('./src');
bits('Tr0ub4dour&3');       // ~72 bits
label('Tr0ub4dour&3');      // 'Strong'
human(seconds('Tr0ub4dour&3'));  // '5 months'
```

- **Entropy** &mdash; length x log2(pool), penalised for repeats/sequences
- **Score** &mdash; Very weak -> Very strong (0-4)
- **Crack time** &mdash; estimated against a 10B guesses/sec offline attack
- **Feedback** &mdash; concrete suggestions to improve a password
- Browser + Node, zero dependencies, unit tested

## Use

```
npm test
node bin/keymeter.js "correct horse battery staple"
```

## Screenshots

| Meter | Breakdown |
|-------|-----------|
| ![meter](docs/screenshots/meter.png) | ![breakdown](docs/screenshots/breakdown.png) |

| Compare | Policy |
|---------|--------|
| ![compare](docs/screenshots/compare.png) | ![policy](docs/screenshots/policy.png) |
