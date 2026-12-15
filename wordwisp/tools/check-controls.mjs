// With playwright-core and the desired browser installed, serve the repo root,
// then run: node wordwisp/tools/check-controls.mjs http://localhost:8000 firefox
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

export async function checkControls(page) {
  await page.waitForSelector('.rail .knob');
  const clipped = await page.evaluate(() => {
    const input = document.querySelector('#tier');
    const rail = document.querySelector('.rail');
    const rect = rail.getBoundingClientRect();
    const bad = [];
    for (let step = 0; step <= 300; step++) {
      input.value = step / 100;
      input.dispatchEvent(new Event('input'));
      const box = rail.getBBox();
      if (box.x < 0 || box.y < 0 || box.x + box.width > rect.width ||
          box.y + box.height > rect.height || rail.innerHTML.includes('NaN')) bad.push(step);
      if (step === 0 && rail.querySelector('.join').getAttribute('d')) bad.push('left bridge');
    }
    input.dispatchEvent(new Event('change'));
    return bad;
  });
  assert.deepEqual(clipped, []);

  // Complete the whole cycle and the same word again, including repeated letters.
  let previous;
  for (let i = 0; i < 5; i++) {
    await page.waitForFunction(() => document.querySelectorAll('.demo .traced').length === 5);
    const word = await page.textContent('.answer');
    const glyphs = page.locator('.demo .glyph');
    const letters = await glyphs.allTextContents();
    assert.notEqual(letters.length, previous);
    previous = letters.length;
    for (const c of word) {
      const slot = letters.indexOf(c);
      assert.ok(slot >= 0);
      letters[slot] = null;
      await glyphs.nth(slot).tap();
    }
    await page.waitForFunction(old => document.querySelector('.answer').textContent !== old, word);
  }
  // Two consecutive visits to the same section must not replay a fixed layout.
  let last;
  for (let i = 0; i < 2; i++) {
    await page.click('.menu');
    await page.click('nav a[href="#modes"]');
    await page.waitForSelector('.ring span');
    const slots = await page.locator('.ring span').evaluateAll(nodes =>
      nodes.map(n => [n.style.left, n.style.top]));
    assert.ok(slots.length > 0);
    assert.notDeepEqual(slots, last);
    last = slots;
    await page.waitForSelector('.curtain', {state:'detached'});
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const pw = createRequire(import.meta.url)('playwright-core');
  const browser = await pw[process.argv[3] || 'chromium'].launch({executablePath:process.env.BROWSER_PATH});
  try {
    const page = await browser.newPage({viewport:{width:370,height:809},hasTouch:true,colorScheme:'dark',reducedMotion:'no-preference'});
    await page.goto(new URL('/ru/wordwisp/', process.argv[2]).href);
    await checkControls(page);
    console.log('Slider bounds, demo input and navigation layouts passed.');
  } finally { await browser.close(); }
}
