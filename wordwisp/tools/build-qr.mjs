// Draw the QR codes of the download card into assets/qr.svg.
//
//   npm install --no-save qrcode-generator && node wordwisp/tools/build-qr.mjs
//
// A code without a URL is left out. When the Google Play page is live, set its URL below, rebuild,
// and add a link with #play next to the GitHub one in both index.html files.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
const qrcode = createRequire(import.meta.url)('qrcode-generator');

const codes = {
  github: 'https://github.com/AntonMiklushov/wordwisp/releases/latest',
  play: null, // https://play.google.com/store/apps/details?id=com.miklushov.wordwisp
};
const quiet = 4;
const logo = [9, 7]; // modules cleared for the mark, within the 25% that level Q restores
const join = .36;    // fillet where three dark modules meet, as in the letter trail
const asset = name => new URL('../assets/' + name, import.meta.url);
const num = x => String(+x.toFixed(2));

// Round every free corner and fill every inner one, so that neighbours flow together.
function modules(dark) {
  const on = (x, y) => !!dark[y]?.[x];
  const corners = [[-1,-1], [1,-1], [1,1], [-1,1]];
  let path = '';
  dark.forEach((row, y) => row.forEach((filled, x) => {
    let shape = '';
    corners.forEach(([dx, dy], i) => {
      const px = x+.5+dx/2, py = y+.5+dy/2;
      if (!filled) {
        if (on(x+dx,y) && on(x,y+dy) && on(x+dx,y+dy))
          path += `M${num(px)} ${num(py)}L${num(px-dx*join)} ${num(py)}Q${num(px)} ${num(py)} ${num(px)} ${num(py-dy*join)}Z`;
        return;
      }
      const r = on(x+dx,y) || on(x,y+dy) ? 0 : .5;
      // Clockwise, so odd corners are entered along x and even ones along y.
      const ends = [[px, py-dy*r], [px-dx*r, py]];
      if (i%2) ends.reverse();
      shape += (shape ? 'L' : 'M') + ends[0].map(num).join(' ');
      if (r) shape += 'A.5 .5 0 0 1 ' + ends[1].map(num).join(' ');
    });
    if (shape) path += shape + 'Z';
  }));
  return path;
}

// A finder mark keeps the corner that points out of the code and the opposite one almost sharp.
// OpenCV aligns the grid by them and cannot read the code when all four are round.
function leaf(x, y, w, round, flip) {
  const sharp = Math.min(.4, round/4);
  const [a, b] = flip ? [round, sharp] : [sharp, round];
  const arc = (r, dx, dy) => `a${r} ${r} 0 0 1 ${num(dx)} ${num(dy)}`;
  const side = num(w-a-b);
  return `M${num(x+a)} ${y}h${side}${arc(b,b,b)}v${side}${arc(a,-a,a)}h-${side}${arc(b,-b,-b)}v-${side}${arc(a,a,-a)}z`;
}

function symbol(name, url) {
  const code = qrcode(0, 'Q');
  code.addData(url);
  code.make();
  const size = code.getModuleCount();
  const middle = (size-1)/2;
  const dark = Array.from({length:size}, (_, y) => Array.from({length:size}, (_, x) => {
    const eye = y<7 && (x<7 || x>=size-7) || x<7 && y>=size-7;
    const mark = Math.abs(x-middle)<=logo[0]/2 && Math.abs(y-middle)<=logo[1]/2;
    return !eye && !mark && code.isDark(y, x);
  }));
  const mark = readFileSync(asset('mark.svg'), 'utf8').match(/<svg[^>]*>(.*)<\/svg>/s)[1];
  const scale = 7.6/24, at = num(size/2-12*scale);
  const body = `<path fill="currentColor" d="${modules(dark)}"/><g style="fill:var(--eye)" transform="translate(${at} ${at}) scale(${scale.toFixed(4)})">${mark}</g>`;
  const eyes = [[0,0,0], [size-7,0,1], [0,size-7,1]].map(([x, y, flip]) =>
    `<path fill="currentColor" fill-rule="evenodd" d="${leaf(x, y, 7, 2.6, flip)}${leaf(x+1, y+1, 5, 1.6, flip)}"/>` +
    `<path style="fill:var(--eye)" d="${leaf(x+2, y+2, 3, 1.1, flip)}"/>`).join('');
  const box = size+2*quiet;
  return `<symbol id="${name}" viewBox="${-quiet} ${-quiet} ${box} ${box}">${eyes}${body}</symbol>`;
}

writeFileSync(asset('qr.svg'), '<svg xmlns="http://www.w3.org/2000/svg">\n' +
  Object.entries(codes).filter(([, url]) => url).map(code => symbol(...code)).join('\n') + '\n</svg>\n');
