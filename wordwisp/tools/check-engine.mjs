// Run with node wordwisp/tools/check-engine.mjs. No puzzles are shipped as fixtures.
// Compare the order, spelling, placement and wheel of each puzzle with the digest
// from Android Engine.daily(tier, day) at Wordwisp v0.7.2, over multiple root cycles.
// Later releases keep every Daily, so v0.7.4 must give the same digest.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

import '../assets/daily/engine.js';
const { BrowserEngine } = globalThis.engine.com.miklushov.wordwisp.engine;
const digest = createHash('sha256');
const dates = [0,1,7,10,15,28,63,100,333,365,833,1288,5000,35000,100000,1000000,20000000];
const worker = readFileSync(new URL('../assets/daily/worker.js', import.meta.url), 'utf8');
for (const lang of ['ru', 'en']) {
  const bytes = name => new Int8Array(readFileSync(new URL(`../assets/daily/${lang}-${name}.bin`, import.meta.url)));
  const game = new BrowserEngine(bytes('lexicon'), bytes('certified'));
  assert.ok(worker.includes(lang + ':' + bytes('lexicon').length), 'worker.js has an old dictionary size');
  for (const day of dates) {
    for (let tier = 0; tier < 4; tier++) {
      const { wheel, words } = game.daily(day, tier);
      const answers = words.map(w => w.word);
      const placements = words.map(w => w.word + w.r + w.c + w.dir);
      digest.update([lang, day, tier, wheel, ...placements].join(' ') + '\n');
      for (const word of answers) {
        assert.equal(game.classify(word, []), 'grid');
        assert.equal(game.classify(word.toUpperCase(), answers), 'found');
      }
      assert.equal(game.classify('!', []), 'none');
    }
  }
  if (lang === 'ru') {
    game.daily(15, 1);
    assert.equal(game.classify('гул', []), 'bonus');
    assert.equal(game.classify('гул', ['гул']), 'found');
    // Accepted since v0.7.3; checks that the dictionary is not older than the engine.
    game.daily(5, 2);
    assert.equal(game.classify('огр', []), 'bonus');
  }
}
assert.equal(digest.digest('hex'), '7a40436e01ccd5c2cbf210c29155633acc29b5761f5a0178c0303945f3c40594');
console.log('Android parity and word classification passed for ' + dates.length * 8 + ' puzzles.');
