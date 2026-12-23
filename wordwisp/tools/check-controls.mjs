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
    const palette = new MutationObserver(()=>{});
    palette.observe(document.documentElement, {attributes:true,attributeFilter:['style']});
    for (let step = 0; step <= 300; step++) {
      input.value = step / 100;
      input.dispatchEvent(new Event('input'));
      const box = rail.getBBox();
      const expected = 28 + (rect.width-56)*step/300;
      if (Math.abs(+rail.querySelector('.knob').getAttribute('cx')-expected) > .1) bad.push('thumb position');
      if (box.x < 0 || box.y < 0 || box.x + box.width > rect.width ||
          box.y + box.height > rect.height || rail.innerHTML.includes('NaN')) bad.push(step);
      if (step === 0 && rail.querySelector('.join').getAttribute('d')) bad.push('left bridge');
    }
    if (palette.takeRecords().length > 4) bad.push('page repainted between stops');
    palette.disconnect();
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
    const path = [];
    for (const c of word) {
      const slot = letters.indexOf(c);
      assert.ok(slot >= 0);
      letters[slot] = null;
      if (i < 4) await glyphs.nth(slot).tap();
      else {
        const box = await glyphs.nth(slot).boundingBox();
        path.push([box.x + box.width / 2, box.y + box.height / 2]);
      }
    }
    if (path.length) {
      // Drag past the last letter. Check the actual contour while the result is visible.
      const box = await page.locator('.demo .wheel').boundingBox();
      const [x,y] = path.at(-1);
      await page.mouse.move(...path[0]);
      await page.mouse.down();
      for (const point of path.slice(1)) await page.mouse.move(...point, {steps:4});
      await page.mouse.move(x + .75 * (x - box.x - box.width/2), y + .75 * (y - box.y - box.height/2));
      const radius = () => {
        const curve = document.querySelector('.demo .liquid path');
        const length = curve.getTotalLength();
        let far = 0;
        for (let k=0; k<96; k++) {
          const p = curve.getPointAtLength(length*k/96);
          far = Math.max(far, Math.hypot(p.x-150,p.y-150));
        }
        return far;
      };
      assert.ok(await page.evaluate(radius) > 155);
      await page.mouse.up();
      await page.waitForTimeout(220);
      assert.ok(await page.evaluate(radius) < 131);
      assert.equal(await page.locator('.demo .glyph[aria-pressed=true]').count(), 5);
    }
    await page.waitForFunction(old => document.querySelector('.answer').textContent !== old, word);
  }
  // Two consecutive visits to the same section must not replay a fixed layout.
  let last;
  for (let i = 0; i < 2; i++) {
    // On a phone the section links show only while the keyboard is on them.
    await page.focus('nav a[href="#modes"]');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.ring span');
    const slots = await page.locator('.ring span').evaluateAll(nodes =>
      nodes.map(n => [n.style.left, n.style.top]));
    assert.ok(slots.length > 0);
    assert.notDeepEqual(slots, last);
    last = slots;
    await page.waitForSelector('.curtain', {state:'detached'});
  }

  await page.emulateMedia({reducedMotion:'reduce'});
  const saves = () => page.evaluate(() => Object.entries(localStorage).filter(([key]) => key.startsWith('ww.player.')));
  const original = await saves();
  for (const mode of ['daily','endless','bloom','custom']) {
    await page.click('[data-preview=' + mode + ']');
    await page.waitForSelector('#preview[open]');
    assert.equal(await page.locator('#daily[open], #viewer[open]').count(), 0);
    if (mode === 'daily') {
      const seek = page.locator('.playback input');
      const box = await seek.boundingBox();
      await page.click('.playback .rewind');
      await page.mouse.move(box.x + box.width*.25, box.y + box.height/2);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width*.65, box.y + box.height/2, {steps:6});
      const held = await seek.inputValue();
      assert.ok(+held > .55 && +held < .75);
      await page.waitForTimeout(180);
      assert.equal(await seek.inputValue(), held);
      await page.mouse.up();
      await page.waitForFunction(v => document.querySelector('.playback input').valueAsNumber > v, +held);
      await page.click('.playback .toggle');
    }
    for (let i=0; i<4; i++) {
      await page.click('.preview-tiers [data-tier="' + i + '"]');
      const scores = await page.locator('.playback input').evaluate(seek => {
        const scores = [];
        for (const v of [0,.5,1]) {
          seek.value = v;
          seek.dispatchEvent(new Event('input'));
          scores.push(document.querySelector('.scene-score').textContent);
        }
        return scores;
      });
      assert.notEqual(scores[0], scores[2]);
      if (mode !== 'bloom') {
        const [done,total] = scores[2].split(' / ');
        assert.equal(done, total);
      }
    }
    await page.keyboard.press('Escape');
    await page.waitForSelector('#preview', {state:'hidden'});
    assert.deepEqual(await saves(), original);
  }

  // Back closes an overlay without leaving the page.
  const url = page.url();
  await page.click('[data-preview=bloom]');
  await page.waitForSelector('#preview[open]');
  await page.goBack();
  await page.waitForSelector('#preview', {state:'hidden'});
  assert.equal(page.url(), url);

  // A scroll swaps whole sections, one for each gesture, and the page itself never moves.
  const section = () => page.evaluate(() => {
    const shown = [...document.querySelectorAll('main > section')].filter(s => s.getClientRects().length);
    return shown.length + ' ' + shown[0].querySelector('h1,h2').id + ' ' + scrollY;
  });
  await page.keyboard.press('Home');
  await page.waitForFunction(() => !location.hash);
  await page.waitForTimeout(400);
  for (const id of ['modes','shots']) {
    await page.mouse.wheel(0, 120);
    await page.waitForTimeout(700);
    assert.equal(await section(), '1 ' + id + ' 0');
  }
  await page.keyboard.press('Home');
  await page.waitForFunction(() => !location.hash);
  await page.waitForTimeout(400);

  // The page slider and the Daily share one difficulty.
  await page.locator('#tier').press('End');
  await page.click('.daily-link');
  await page.waitForSelector('#daily .matrix');
  assert.equal(await page.getAttribute('#daily .tiers [data-tier="3"]', 'aria-pressed'), 'true');
  await page.click('#daily .tiers [data-tier="0"]');
  await page.click('#daily .close');
  await page.waitForSelector('#daily', {state:'hidden'});
  assert.equal(await page.inputValue('#tier'), '0');

  // Dark Reader marks the root element. The page answers with its own dark theme and the lock.
  await page.emulateMedia({colorScheme:'light', reducedMotion:'reduce'});
  const paper = () => page.evaluate(() => Number(getComputedStyle(document.body).backgroundColor.match(/[\d.]+/)[0]));
  assert.ok(await paper() > .9);
  await page.evaluate(() => document.documentElement.setAttribute('data-darkreader-mode', 'dynamic'));
  await page.waitForSelector('meta[name=darkreader-lock]', {state:'attached'});
  assert.ok(await paper() < .3);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const pw = createRequire(import.meta.url)('playwright-core');
  const browser = await pw[process.argv[3] || 'chromium'].launch({executablePath:process.env.BROWSER_PATH});
  try {
    const page = await browser.newPage({viewport:{width:370,height:809},hasTouch:true,colorScheme:'dark',reducedMotion:'no-preference'});
    await page.goto(new URL('/ru/wordwisp/', process.argv[2]).href);
    await checkControls(page);
    console.log('Slider bounds, wheel input, navigation, mode previews, section turns, Back, shared difficulty and Dark Reader passed.');
  } finally { await browser.close(); }
}
